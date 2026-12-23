import 'dotenv/config';
import { createHash } from 'node:crypto';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { hashPassword } from 'better-auth/crypto';
import {
  CATEGORY_TYPES,
  DEFAULT_CURRENCY,
  DEFAULT_EXPENSE_CATEGORIES,
  DEFAULT_INCOME_CATEGORIES,
  DEFAULT_TIMEZONE,
  EMAIL_DELIVERY_STATUSES,
  NOTIFICATION_SCOPES,
  NOTIFICATION_TYPES,
  SAVINGS_GOAL_CATEGORIES,
  SAVINGS_GOAL_STATUSES,
} from '@smart-expense-manager/contracts';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is required to run the seed script.');
}

const DEMO_PASSWORD = process.env.DEMO_SEED_PASSWORD || 'DemoUser123!';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

/**
 * Generates a deterministic RFC 4122-style UUID v4 from a stable seed key
 * so re-running the seed script is strictly idempotent without deleting data.
 */
function stableUuid(key) {
  const hex = createHash('sha256').update(`smart-expense-seed:${key}`).digest('hex');
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    `4${hex.slice(13, 16)}`,
    `${((parseInt(hex.slice(16, 17), 16) & 0x3) | 0x8).toString(16)}${hex.slice(17, 20)}`,
    hex.slice(20, 32),
  ].join('-');
}

function utcDate(dateOnly) {
  const [year, month, day] = dateOnly.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function utcTimestamp(iso) {
  return new Date(iso);
}

const DEMO_USERS = [
  {
    id: 'demo-user-arjun',
    accountId: 'demo-account-arjun',
    name: 'Arjun Mehta',
    email: 'arjun.demo@smartexpense.local',
    emailVerified: true,
    currency: DEFAULT_CURRENCY,
    timezone: DEFAULT_TIMEZONE,
    emailNotificationsEnabled: true,
  },
  {
    id: 'demo-user-maya',
    accountId: 'demo-account-maya',
    name: 'Maya Nair',
    email: 'maya.demo@smartexpense.local',
    emailVerified: true,
    currency: DEFAULT_CURRENCY,
    timezone: DEFAULT_TIMEZONE,
    emailNotificationsEnabled: false,
  },
];

async function seedDefaultCategories() {
  const defaults = [...DEFAULT_EXPENSE_CATEGORIES, ...DEFAULT_INCOME_CATEGORIES];
  const categoryMap = new Map();

  for (const category of defaults) {
    let record = await prisma.category.findFirst({
      where: {
        userId: null,
        isDefault: true,
        name: category.name,
        type: category.type,
      },
    });

    if (!record) {
      record = await prisma.category.create({
        data: {
          userId: null,
          isDefault: true,
          name: category.name,
          type: category.type,
        },
      });
    }

    categoryMap.set(`${category.type}:${category.name}`, record.id);
  }

  return categoryMap;
}

async function seedDemoUsers() {
  const hashedPassword = await hashPassword(DEMO_PASSWORD);
  const userMap = new Map();

  for (const demo of DEMO_USERS) {
    let user = await prisma.user.findUnique({ where: { email: demo.email } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          id: demo.id,
          name: demo.name,
          email: demo.email,
          emailVerified: demo.emailVerified,
          currency: demo.currency,
          timezone: demo.timezone,
          emailNotificationsEnabled: demo.emailNotificationsEnabled,
        },
      });
    }

    const existingAccount = await prisma.account.findFirst({
      where: {
        userId: user.id,
        providerId: 'credential',
      },
    });

    if (!existingAccount) {
      await prisma.account.create({
        data: {
          id: demo.accountId,
          accountId: user.id,
          providerId: 'credential',
          userId: user.id,
          password: hashedPassword,
        },
      });
    }

    userMap.set(demo.email, user);
  }

  return userMap;
}

async function seedCustomCategories(userMap) {
  const customDefs = [
    { email: 'arjun.demo@smartexpense.local', name: 'Subscriptions', type: CATEGORY_TYPES.EXPENSE },
    { email: 'arjun.demo@smartexpense.local', name: 'Fitness', type: CATEGORY_TYPES.EXPENSE },
    { email: 'arjun.demo@smartexpense.local', name: 'Tutoring', type: CATEGORY_TYPES.INCOME },
    { email: 'maya.demo@smartexpense.local', name: 'Hostel & Rent', type: CATEGORY_TYPES.EXPENSE },
  ];

  const customMap = new Map();
  for (const def of customDefs) {
    const user = userMap.get(def.email);
    let existing = await prisma.category.findFirst({
      where: {
        userId: user.id,
        name: def.name,
        type: def.type,
      },
    });

    if (!existing) {
      existing = await prisma.category.create({
        data: {
          id: stableUuid(`cat:${user.id}:${def.type}:${def.name}`),
          userId: user.id,
          name: def.name,
          type: def.type,
          isDefault: false,
        },
      });
    }

    customMap.set(`${user.id}:${def.type}:${def.name}`, existing.id);
  }

  return customMap;
}

function resolveCategoryId(defaultMap, customMap, userId, type, name) {
  const customKey = `${userId}:${type}:${name}`;
  if (customMap.has(customKey)) {
    return customMap.get(customKey);
  }
  const defaultId = defaultMap.get(`${type}:${name}`);
  if (!defaultId) {
    throw new Error(`Category not found for ${type}:${name}`);
  }
  return defaultId;
}

async function seedIncomeRecords(records, defaultMap, customMap) {
  for (const entry of records) {
    const id = stableUuid(`income:${entry.key}`);
    const categoryId = resolveCategoryId(
      defaultMap,
      customMap,
      entry.userId,
      CATEGORY_TYPES.INCOME,
      entry.category
    );

    await prisma.income.upsert({
      where: { id },
      update: {},
      create: {
        id,
        userId: entry.userId,
        categoryId,
        amount: entry.amount,
        date: utcDate(entry.date),
        description: entry.description,
      },
    });
  }
}

async function seedExpenseRecords(records, defaultMap, customMap) {
  for (const entry of records) {
    const id = stableUuid(`expense:${entry.key}`);
    const categoryId = resolveCategoryId(
      defaultMap,
      customMap,
      entry.userId,
      CATEGORY_TYPES.EXPENSE,
      entry.category
    );

    await prisma.expense.upsert({
      where: { id },
      update: {},
      create: {
        id,
        userId: entry.userId,
        categoryId,
        amount: entry.amount,
        date: utcDate(entry.date),
        description: entry.description,
      },
    });
  }
}

async function seedBudgets(budgetDefs, defaultMap, customMap) {
  for (const def of budgetDefs) {
    const monthDate = utcDate(`${def.month}-01`);
    const monthlyBudget = await prisma.monthlyBudget.upsert({
      where: {
        userId_month: {
          userId: def.userId,
          month: monthDate,
        },
      },
      update: {},
      create: {
        id: stableUuid(`monthly-budget:${def.userId}:${def.month}`),
        userId: def.userId,
        month: monthDate,
        amount: def.amount,
      },
    });

    for (const catBudget of def.categories ?? []) {
      const categoryId = resolveCategoryId(
        defaultMap,
        customMap,
        def.userId,
        CATEGORY_TYPES.EXPENSE,
        catBudget.category
      );

      await prisma.categoryBudget.upsert({
        where: {
          monthlyBudgetId_categoryId: {
            monthlyBudgetId: monthlyBudget.id,
            categoryId,
          },
        },
        update: {},
        create: {
          id: stableUuid(`category-budget:${def.userId}:${def.month}:${catBudget.category}`),
          userId: def.userId,
          monthlyBudgetId: monthlyBudget.id,
          categoryId,
          amount: catBudget.amount,
        },
      });
    }
  }
}

async function seedSavingsGoals(goalDefs) {
  const goalMap = new Map();

  for (const def of goalDefs) {
    const goalId = stableUuid(`goal:${def.key}`);
    const goal = await prisma.savingsGoal.upsert({
      where: { id: goalId },
      update: {},
      create: {
        id: goalId,
        userId: def.userId,
        name: def.name,
        description: def.description,
        category: def.category,
        targetAmount: def.targetAmount,
        startDate: utcDate(def.startDate),
        targetDate: utcDate(def.targetDate),
        status: def.status,
      },
    });

    goalMap.set(def.key, goal);

    for (const [idx, contrib] of (def.contributions ?? []).entries()) {
      const contribId = stableUuid(`goal-contrib:${def.key}:${idx + 1}`);
      await prisma.savingsContribution.upsert({
        where: { id: contribId },
        update: {},
        create: {
          id: contribId,
          savingsGoalId: goal.id,
          amount: contrib.amount,
          contributionDate: utcDate(contrib.date),
          note: contrib.note,
        },
      });
    }
  }

  return goalMap;
}

async function seedNotificationsAndEmails(notificationDefs) {
  for (const def of notificationDefs) {
    const notificationId = stableUuid(`notif:${def.dedupeKey}`);
    const notification = await prisma.notification.upsert({
      where: { dedupeKey: def.dedupeKey },
      update: {},
      create: {
        id: notificationId,
        userId: def.userId,
        type: def.type,
        scope: def.scope,
        budgetPeriod: def.budgetPeriod ?? null,
        categoryId: def.categoryId ?? null,
        savingsGoalId: def.savingsGoalId ?? null,
        dedupeKey: def.dedupeKey,
        message: def.message,
        isRead: def.isRead ?? false,
        createdAt: utcTimestamp(def.createdAt),
      },
    });

    if (def.email) {
      const emailDedupeKey = `email:${def.dedupeKey}`;
      await prisma.emailDelivery.upsert({
        where: { notificationId: notification.id },
        update: {},
        create: {
          id: stableUuid(`email-delivery:${def.dedupeKey}`),
          notificationId: notification.id,
          userId: def.userId,
          recipientEmail: def.email.recipientEmail,
          dedupeKey: emailDedupeKey,
          notificationType: def.type,
          status: def.email.status,
          provider: 'smtp',
          providerMessageId: def.email.providerMessageId ?? null,
          attemptCount: def.email.attemptCount ?? 0,
          maxAttempts: 3,
          nextRetryAt: def.email.nextRetryAt ? utcTimestamp(def.email.nextRetryAt) : null,
          lastError: def.email.lastError ?? null,
          failedAt: def.email.failedAt ? utcTimestamp(def.email.failedAt) : null,
          sentAt: def.email.sentAt ? utcTimestamp(def.email.sentAt) : null,
          acceptedAt: def.email.acceptedAt ? utcTimestamp(def.email.acceptedAt) : null,
          deliveredAt: def.email.deliveredAt ? utcTimestamp(def.email.deliveredAt) : null,
          payload: def.email.payload ?? { message: def.message },
        },
      });
    }
  }
}

function buildArjunData(userId) {
  const incomes = [
    // 2026-07
    { key: 'arjun-2026-07-allowance', userId, category: 'Allowance', amount: '12000.00', date: '2026-07-02', description: 'Monthly family allowance' },
    { key: 'arjun-2026-07-stipend', userId, category: 'Internship stipend', amount: '15000.00', date: '2026-07-28', description: 'Backend engineering internship stipend' },
    // 2026-08
    { key: 'arjun-2026-08-allowance', userId, category: 'Allowance', amount: '12000.00', date: '2026-08-03', description: 'Monthly family allowance' },
    { key: 'arjun-2026-08-freelance', userId, category: 'Freelancing', amount: '8500.00', date: '2026-08-19', description: 'Portfolio website build for local studio' },
    { key: 'arjun-2026-08-stipend', userId, category: 'Internship stipend', amount: '15000.00', date: '2026-08-29', description: 'Backend engineering internship stipend' },
    // 2026-09
    { key: 'arjun-2026-09-allowance', userId, category: 'Allowance', amount: '12000.00', date: '2026-09-02', description: 'Monthly family allowance' },
    { key: 'arjun-2026-09-scholarship', userId, category: 'Scholarship', amount: '18000.00', date: '2026-09-14', description: 'Semester merit scholarship disbursement' },
    { key: 'arjun-2026-09-tutoring', userId, category: 'Tutoring', amount: '3500.00', date: '2026-09-26', description: 'Data structures weekend tutoring' },
    // 2026-10
    { key: 'arjun-2026-10-allowance', userId, category: 'Allowance', amount: '12000.00', date: '2026-10-02', description: 'Monthly family allowance' },
    { key: 'arjun-2026-10-freelance', userId, category: 'Freelancing', amount: '9500.00', date: '2026-10-18', description: 'React dashboard bug-fix sprint' },
    { key: 'arjun-2026-10-tutoring', userId, category: 'Tutoring', amount: '4000.00', date: '2026-10-25', description: 'Algorithms exam prep sessions' },
    // 2026-11
    { key: 'arjun-2026-11-allowance', userId, category: 'Allowance', amount: '12000.00', date: '2026-11-02', description: 'Monthly family allowance' },
    { key: 'arjun-2026-11-parttime', userId, category: 'Part-time employment', amount: '9000.00', date: '2026-11-16', description: 'Campus lab teaching assistant pay' },
    { key: 'arjun-2026-11-gift', userId, category: 'Gift', amount: '5000.00', date: '2026-11-22', description: 'Diwali gift from grandparents' },
    // 2026-12
    { key: 'arjun-2026-12-allowance', userId, category: 'Allowance', amount: '12000.00', date: '2026-12-01', description: 'Monthly family allowance' },
    { key: 'arjun-2026-12-parttime', userId, category: 'Part-time employment', amount: '9500.00', date: '2026-12-10', description: 'Campus lab teaching assistant pay' },
    { key: 'arjun-2026-12-freelance', userId, category: 'Freelancing', amount: '11000.00', date: '2026-12-17', description: 'REST API integration project' },
    { key: 'arjun-2026-12-tutoring', userId, category: 'Tutoring', amount: '3000.00', date: '2026-12-21', description: 'JavaScript crash course session' },
  ];

  const expenses = [
    // 2026-07 (total: 15,850.00 / budget: 20,000.00)
    { key: 'arjun-2026-07-food-1', userId, category: 'Food', amount: '3200.00', date: '2026-07-05', description: 'Weekly groceries and mess top-up' },
    { key: 'arjun-2026-07-food-2', userId, category: 'Food', amount: '2150.00', date: '2026-07-18', description: 'Dinner with hostel friends' },
    { key: 'arjun-2026-07-trans-1', userId, category: 'Transportation', amount: '1400.00', date: '2026-07-08', description: 'Metro smart card recharge' },
    { key: 'arjun-2026-07-acad-1', userId, category: 'Academic', amount: '3600.00', date: '2026-07-12', description: 'Semester reference textbooks' },
    { key: 'arjun-2026-07-sub-1', userId, category: 'Subscriptions', amount: '899.00', date: '2026-07-15', description: 'Cloud hosting and music plan' },
    { key: 'arjun-2026-07-fit-1', userId, category: 'Fitness', amount: '1500.00', date: '2026-07-03', description: 'Campus gym monthly fee' },
    { key: 'arjun-2026-07-ent-1', userId, category: 'Entertainment', amount: '1100.00', date: '2026-07-22', description: 'Weekend movie and bowling' },
    { key: 'arjun-2026-07-shop-1', userId, category: 'Shopping', amount: '2001.00', date: '2026-07-27', description: 'USB-C hub and laptop sleeve' },

    // 2026-08 (total: 17,920.00 / budget: 20,000.00)
    { key: 'arjun-2026-08-food-1', userId, category: 'Food', amount: '3450.00', date: '2026-08-06', description: 'Monthly staples and dairy' },
    { key: 'arjun-2026-08-food-2', userId, category: 'Food', amount: '1980.00', date: '2026-08-21', description: 'Cafe lunches during sprint week' },
    { key: 'arjun-2026-08-trans-1', userId, category: 'Transportation', amount: '1650.00', date: '2026-08-10', description: 'Auto rides and metro pass' },
    { key: 'arjun-2026-08-health-1', userId, category: 'Healthcare', amount: '1240.00', date: '2026-08-14', description: 'Dental checkup and pharmacy' },
    { key: 'arjun-2026-08-sub-1', userId, category: 'Subscriptions', amount: '899.00', date: '2026-08-15', description: 'Cloud hosting and music plan' },
    { key: 'arjun-2026-08-fit-1', userId, category: 'Fitness', amount: '1500.00', date: '2026-08-03', description: 'Campus gym monthly fee' },
    { key: 'arjun-2026-08-shop-1', userId, category: 'Shopping', amount: '4200.00', date: '2026-08-24', description: 'Running shoes and workout tees' },
    { key: 'arjun-2026-08-ent-1', userId, category: 'Entertainment', amount: '1450.00', date: '2026-08-28', description: 'Indie music night tickets' },
    { key: 'arjun-2026-08-care-1', userId, category: 'Personal care', amount: '750.00', date: '2026-08-11', description: 'Haircut and toiletries' },
    { key: 'arjun-2026-08-misc-1', userId, category: 'Miscellaneous', amount: '801.00', date: '2026-08-30', description: 'Printing and courier charges' },

    // 2026-09 (total: 19,200.00 / budget: 22,000.00)
    { key: 'arjun-2026-09-food-1', userId, category: 'Food', amount: '3900.00', date: '2026-09-05', description: 'Groceries and hostel snacks' },
    { key: 'arjun-2026-09-food-2', userId, category: 'Food', amount: '2400.00', date: '2026-09-19', description: 'Hackathon team meals' },
    { key: 'arjun-2026-09-acad-1', userId, category: 'Academic', amount: '4800.00', date: '2026-09-09', description: 'Online course bundle and lab kit' },
    { key: 'arjun-2026-09-trans-1', userId, category: 'Transportation', amount: '1800.00', date: '2026-09-15', description: 'Intercity bus ticket home' },
    { key: 'arjun-2026-09-sub-1', userId, category: 'Subscriptions', amount: '899.00', date: '2026-09-15', description: 'Cloud hosting and music plan' },
    { key: 'arjun-2026-09-fit-1', userId, category: 'Fitness', amount: '1500.00', date: '2026-09-02', description: 'Campus gym monthly fee' },
    { key: 'arjun-2026-09-shop-1', userId, category: 'Shopping', amount: '2150.00', date: '2026-09-22', description: 'Mechanical keyboard keycaps' },
    { key: 'arjun-2026-09-ent-1', userId, category: 'Entertainment', amount: '1151.00', date: '2026-09-27', description: 'Movie marathon and snacks' },
    { key: 'arjun-2026-09-care-1', userId, category: 'Personal care', amount: '600.00', date: '2026-09-12', description: 'Skincare essentials' },

    // 2026-10 (total: 16,640.00 / budget: 22,000.00)
    { key: 'arjun-2026-10-food-1', userId, category: 'Food', amount: '3600.00', date: '2026-10-04', description: 'Monthly pantry restock' },
    { key: 'arjun-2026-10-food-2', userId, category: 'Food', amount: '1840.00', date: '2026-10-20', description: 'Late-night study delivery orders' },
    { key: 'arjun-2026-10-trans-1', userId, category: 'Transportation', amount: '1550.00', date: '2026-10-08', description: 'Metro card and cab split' },
    { key: 'arjun-2026-10-acad-1', userId, category: 'Academic', amount: '1900.00', date: '2026-10-12', description: 'Printed notes and stationery' },
    { key: 'arjun-2026-10-sub-1', userId, category: 'Subscriptions', amount: '899.00', date: '2026-10-15', description: 'Cloud hosting and music plan' },
    { key: 'arjun-2026-10-fit-1', userId, category: 'Fitness', amount: '1500.00', date: '2026-10-02', description: 'Campus gym monthly fee' },
    { key: 'arjun-2026-10-shop-1', userId, category: 'Shopping', amount: '3100.00', date: '2026-10-24', description: 'Festive kurta and accessories' },
    { key: 'arjun-2026-10-ent-1', userId, category: 'Entertainment', amount: '1451.00', date: '2026-10-28', description: 'Concert screening and dinner' },
    { key: 'arjun-2026-10-health-1', userId, category: 'Healthcare', amount: '800.00', date: '2026-10-17', description: 'Cold medicines and vitamins' },

    // 2026-11 (total: 18,450.00 / budget: 22,000.00; Shopping exceeds 2,500.00 limit at 3,200.00)
    { key: 'arjun-2026-11-food-1', userId, category: 'Food', amount: '3800.00', date: '2026-11-03', description: 'Groceries and meal prep' },
    { key: 'arjun-2026-11-food-2', userId, category: 'Food', amount: '2150.00', date: '2026-11-18', description: 'Family dinner outing' },
    { key: 'arjun-2026-11-trans-1', userId, category: 'Transportation', amount: '1900.00', date: '2026-11-07', description: 'Diwali return train ticket' },
    { key: 'arjun-2026-11-acad-1', userId, category: 'Academic', amount: '2200.00', date: '2026-11-12', description: 'Project hardware sensors' },
    { key: 'arjun-2026-11-sub-1', userId, category: 'Subscriptions', amount: '899.00', date: '2026-11-15', description: 'Cloud hosting and music plan' },
    { key: 'arjun-2026-11-fit-1', userId, category: 'Fitness', amount: '1500.00', date: '2026-11-02', description: 'Campus gym monthly fee' },
    { key: 'arjun-2026-11-shop-1', userId, category: 'Shopping', amount: '3200.00', date: '2026-11-21', description: 'Winter hoodie and boots' },
    { key: 'arjun-2026-11-ent-1', userId, category: 'Entertainment', amount: '1650.00', date: '2026-11-25', description: 'Escape room with classmates' },
    { key: 'arjun-2026-11-care-1', userId, category: 'Personal care', amount: '651.00', date: '2026-11-14', description: 'Haircut and grooming kit' },
    { key: 'arjun-2026-11-misc-1', userId, category: 'Miscellaneous', amount: '500.00', date: '2026-11-29', description: 'Club membership renewal' },

    // 2026-12 (current month! Overall budget 24,000.00, spent = 22,120.00 -> 92.17% warning!)
    // Food limit 6,000.00 -> spent 6,420.00 (107% EXCEEDED)
    // Entertainment limit 2,500.00 -> spent 2,150.00 (86% WARNING)
    // Dense entries in current week (2026-12-21..23) and previous week (2026-12-14..20)
    { key: 'arjun-2026-12-fit-1', userId, category: 'Fitness', amount: '1500.00', date: '2026-12-01', description: 'Campus gym monthly fee' },
    { key: 'arjun-2026-12-food-1', userId, category: 'Food', amount: '2450.00', date: '2026-12-03', description: 'Monthly groceries and coffee beans' },
    { key: 'arjun-2026-12-trans-1', userId, category: 'Transportation', amount: '1250.00', date: '2026-12-05', description: 'Metro card monthly top-up' },
    { key: 'arjun-2026-12-acad-1', userId, category: 'Academic', amount: '2800.00', date: '2026-12-07', description: 'Cloud exam prep voucher' },
    { key: 'arjun-2026-12-food-2', userId, category: 'Food', amount: '1180.00', date: '2026-12-09', description: 'Group lunch after presentation' },
    { key: 'arjun-2026-12-shop-1', userId, category: 'Shopping', amount: '2600.00', date: '2026-12-11', description: 'Thermal jacket for winter break' },
    { key: 'arjun-2026-12-ent-1', userId, category: 'Entertainment', amount: '950.00', date: '2026-12-12', description: 'Stand-up comedy show ticket' },
    { key: 'arjun-2026-12-care-1', userId, category: 'Personal care', amount: '700.00', date: '2026-12-13', description: 'Haircut and essentials' },
    { key: 'arjun-2026-12-food-3', userId, category: 'Food', amount: '920.00', date: '2026-12-14', description: 'Fresh produce and bakery run' },
    { key: 'arjun-2026-12-sub-1', userId, category: 'Subscriptions', amount: '899.00', date: '2026-12-15', description: 'Cloud hosting and music plan' },
    { key: 'arjun-2026-12-trans-2', userId, category: 'Transportation', amount: '640.00', date: '2026-12-16', description: 'Cab to coworking space' },
    { key: 'arjun-2026-12-health-1', userId, category: 'Healthcare', amount: '1150.00', date: '2026-12-17', description: 'Eye checkup and prescription drops' },
    { key: 'arjun-2026-12-ent-2', userId, category: 'Entertainment', amount: '1200.00', date: '2026-12-18', description: 'IMAX movie and dinner combo' },
    { key: 'arjun-2026-12-food-4', userId, category: 'Food', amount: '1140.00', date: '2026-12-19', description: 'Weekend pizza night with roommates' },
    { key: 'arjun-2026-12-misc-1', userId, category: 'Miscellaneous', amount: '651.00', date: '2026-12-20', description: 'Secret Santa gift wrap and postage' },
    { key: 'arjun-2026-12-food-5', userId, category: 'Food', amount: '410.00', date: '2026-12-21', description: 'South Indian breakfast and filter coffee' },
    { key: 'arjun-2026-12-trans-3', userId, category: 'Transportation', amount: '360.00', date: '2026-12-22', description: 'Auto rides to campus library' },
    { key: 'arjun-2026-12-food-6', userId, category: 'Food', amount: '320.00', date: '2026-12-22', description: 'Evening snacks and smoothies' },
    { key: 'arjun-2026-12-shop-2', userId, category: 'Shopping', amount: '1000.00', date: '2026-12-23', description: 'Desk lamp and notebook set' },
  ];

  const budgets = [
    {
      userId,
      month: '2026-07',
      amount: '20000.00',
      categories: [
        { category: 'Food', amount: '6000.00' },
        { category: 'Transportation', amount: '2000.00' },
        { category: 'Academic', amount: '4000.00' },
      ],
    },
    {
      userId,
      month: '2026-08',
      amount: '20000.00',
      categories: [
        { category: 'Food', amount: '6000.00' },
        { category: 'Transportation', amount: '2000.00' },
        { category: 'Shopping', amount: '4500.00' },
      ],
    },
    {
      userId,
      month: '2026-09',
      amount: '22000.00',
      categories: [
        { category: 'Food', amount: '6500.00' },
        { category: 'Academic', amount: '5000.00' },
        { category: 'Entertainment', amount: '2000.00' },
      ],
    },
    {
      userId,
      month: '2026-10',
      amount: '22000.00',
      categories: [
        { category: 'Food', amount: '6000.00' },
        { category: 'Shopping', amount: '3500.00' },
        { category: 'Entertainment', amount: '2000.00' },
      ],
    },
    {
      userId,
      month: '2026-11',
      amount: '22000.00',
      categories: [
        { category: 'Food', amount: '6000.00' },
        { category: 'Shopping', amount: '2500.00' },
        { category: 'Transportation', amount: '2500.00' },
        { category: 'Entertainment', amount: '2500.00' },
      ],
    },
    {
      userId,
      month: '2026-12',
      amount: '24000.00',
      categories: [
        { category: 'Food', amount: '6000.00' },
        { category: 'Transportation', amount: '2500.00' },
        { category: 'Entertainment', amount: '2500.00' },
        { category: 'Shopping', amount: '4500.00' },
        { category: 'Academic', amount: '3500.00' },
        { category: 'Fitness', amount: '1500.00' },
      ],
    },
  ];

  const goals = [
    {
      key: 'arjun-laptop',
      userId,
      name: 'Laptop Upgrade Fund',
      description: 'Saving for a lightweight Linux-friendly laptop for final-year projects.',
      category: SAVINGS_GOAL_CATEGORIES.ELECTRONICS,
      targetAmount: '60000.00',
      startDate: '2026-07-01',
      targetDate: '2027-03-31',
      status: SAVINGS_GOAL_STATUSES.IN_PROGRESS,
      contributions: [
        { amount: '12000.00', date: '2026-07-30', note: 'July internship savings' },
        { amount: '15000.00', date: '2026-08-31', note: 'August internship + freelance' },
        { amount: '10000.00', date: '2026-09-28', note: 'Scholarship allocation' },
        { amount: '8000.00', date: '2026-11-24', note: 'Diwali gift + TA pay' },
        { amount: '3500.00', date: '2026-12-18', note: 'December freelance transfer' },
      ],
    },
    {
      key: 'arjun-textbooks',
      userId,
      name: 'Next Semester Textbooks',
      description: 'Reserve for January semester books and lab manuals.',
      category: SAVINGS_GOAL_CATEGORIES.EDUCATION,
      targetAmount: '5000.00',
      startDate: '2026-11-15',
      targetDate: '2026-12-28',
      status: SAVINGS_GOAL_STATUSES.IN_PROGRESS,
      contributions: [
        { amount: '2000.00', date: '2026-11-20', note: 'Initial set-aside' },
        { amount: '1500.00', date: '2026-12-12', note: 'Tutoring payout' },
      ],
    },
    {
      key: 'arjun-emergency',
      userId,
      name: 'Emergency Reserve',
      description: 'Three months of essential living expenses in case of unexpected costs.',
      category: SAVINGS_GOAL_CATEGORIES.EMERGENCY,
      targetAmount: '25000.00',
      startDate: '2026-06-01',
      targetDate: '2026-11-30',
      status: SAVINGS_GOAL_STATUSES.COMPLETED,
      contributions: [
        { amount: '10000.00', date: '2026-06-15', note: 'Starting emergency fund' },
        { amount: '7500.00', date: '2026-08-10', note: 'Mid-summer contribution' },
        { amount: '7500.00', date: '2026-10-20', note: 'Completed reserve target' },
      ],
    },
    {
      key: 'arjun-goa-trip',
      userId,
      name: 'Winter Goa Trip',
      description: 'Group rail travel and hostel stay after semester exams.',
      category: SAVINGS_GOAL_CATEGORIES.TRAVEL,
      targetAmount: '15000.00',
      startDate: '2026-08-01',
      targetDate: '2026-11-30',
      status: SAVINGS_GOAL_STATUSES.OVERDUE,
      contributions: [
        { amount: '5000.00', date: '2026-08-25', note: 'Train deposit reserve' },
        { amount: '3000.00', date: '2026-10-05', note: 'October savings' },
      ],
    },
    {
      key: 'arjun-camera',
      userId,
      name: 'Mirrorless Camera Gear',
      description: 'Paused while prioritizing laptop upgrade and semester fees.',
      category: SAVINGS_GOAL_CATEGORIES.PERSONAL,
      targetAmount: '35000.00',
      startDate: '2026-07-10',
      targetDate: '2027-06-30',
      status: SAVINGS_GOAL_STATUSES.PAUSED,
      contributions: [
        { amount: '4000.00', date: '2026-07-20', note: 'First deposit' },
        { amount: '2500.00', date: '2026-09-05', note: 'September top-up' },
      ],
    },
    {
      key: 'arjun-cloud-cert',
      userId,
      name: 'Cloud Associate Certification',
      description: 'Exam fee and official practice test bundle.',
      category: SAVINGS_GOAL_CATEGORIES.EDUCATION,
      targetAmount: '12000.00',
      startDate: '2026-12-20',
      targetDate: '2027-04-30',
      status: SAVINGS_GOAL_STATUSES.NOT_STARTED,
      contributions: [],
    },
    {
      key: 'arjun-concert',
      userId,
      name: 'Festival Pass',
      description: 'Cancelled after exam schedule conflict.',
      category: SAVINGS_GOAL_CATEGORIES.OTHER,
      targetAmount: '6000.00',
      startDate: '2026-09-01',
      targetDate: '2026-12-15',
      status: SAVINGS_GOAL_STATUSES.CANCELLED,
      contributions: [
        { amount: '1200.00', date: '2026-09-12', note: 'Early savings before cancellation' },
      ],
    },
  ];

  return { incomes, expenses, budgets, goals };
}

function buildMayaData(userId) {
  const incomes = [
    { key: 'maya-2026-11-stipend', userId, category: 'Internship stipend', amount: '22000.00', date: '2026-11-05', description: 'UX design internship stipend' },
    { key: 'maya-2026-11-freelance', userId, category: 'Freelancing', amount: '6000.00', date: '2026-11-20', description: 'Design system audit' },
    { key: 'maya-2026-12-stipend', userId, category: 'Internship stipend', amount: '22000.00', date: '2026-12-05', description: 'UX design internship stipend' },
    { key: 'maya-2026-12-allowance', userId, category: 'Allowance', amount: '8000.00', date: '2026-12-02', description: 'Monthly allowance' },
  ];

  const expenses = [
    { key: 'maya-2026-11-rent', userId, category: 'Hostel & Rent', amount: '9500.00', date: '2026-11-03', description: 'Monthly hostel rent' },
    { key: 'maya-2026-11-food', userId, category: 'Food', amount: '4200.00', date: '2026-11-12', description: 'Groceries and cafes' },
    { key: 'maya-2026-11-trans', userId, category: 'Transportation', amount: '1800.00', date: '2026-11-19', description: 'Metro and auto rides' },
    { key: 'maya-2026-12-rent', userId, category: 'Hostel & Rent', amount: '9500.00', date: '2026-12-02', description: 'Monthly hostel rent' },
    { key: 'maya-2026-12-food', userId, category: 'Food', amount: '3900.00', date: '2026-12-10', description: 'Groceries and meal delivery' },
    { key: 'maya-2026-12-shop', userId, category: 'Shopping', amount: '3400.00', date: '2026-12-16', description: 'Winter sweater and art supplies' },
    { key: 'maya-2026-12-ent', userId, category: 'Entertainment', amount: '1500.00', date: '2026-12-20', description: 'Design meetup and cinema' },
  ];

  const budgets = [
    {
      userId,
      month: '2026-11',
      amount: '20000.00',
      categories: [
        { category: 'Hostel & Rent', amount: '9500.00' },
        { category: 'Food', amount: '5000.00' },
      ],
    },
    {
      userId,
      month: '2026-12',
      amount: '20000.00',
      categories: [
        { category: 'Hostel & Rent', amount: '9500.00' },
        { category: 'Food', amount: '5000.00' },
        { category: 'Shopping', amount: '3500.00' },
      ],
    },
  ];

  const goals = [
    {
      key: 'maya-tablet',
      userId,
      name: 'Drawing Tablet Upgrade',
      description: 'Stylus display for illustration and prototyping work.',
      category: SAVINGS_GOAL_CATEGORIES.ELECTRONICS,
      targetAmount: '28000.00',
      startDate: '2026-09-01',
      targetDate: '2027-02-28',
      status: SAVINGS_GOAL_STATUSES.IN_PROGRESS,
      contributions: [
        { amount: '8000.00', date: '2026-09-25', note: 'September savings' },
        { amount: '7000.00', date: '2026-11-22', note: 'Freelance audit payout' },
      ],
    },
    {
      key: 'maya-workshop',
      userId,
      name: 'Typography Workshop',
      description: 'Weekend hands-on lettering workshop registration.',
      category: SAVINGS_GOAL_CATEGORIES.EDUCATION,
      targetAmount: '4500.00',
      startDate: '2026-10-01',
      targetDate: '2026-12-01',
      status: SAVINGS_GOAL_STATUSES.COMPLETED,
      contributions: [{ amount: '4500.00', date: '2026-11-10', note: 'Paid in full' }],
    },
  ];

  return { incomes, expenses, budgets, goals };
}

function buildNotifications(userMap, defaultMap, goalMap) {
  const arjun = userMap.get('arjun.demo@smartexpense.local');
  const maya = userMap.get('maya.demo@smartexpense.local');
  const foodId = defaultMap.get(`${CATEGORY_TYPES.EXPENSE}:Food`);
  const entId = defaultMap.get(`${CATEGORY_TYPES.EXPENSE}:Entertainment`);
  const shoppingId = defaultMap.get(`${CATEGORY_TYPES.EXPENSE}:Shopping`);

  const laptopGoal = goalMap.get('arjun-laptop');
  const textbookGoal = goalMap.get('arjun-textbooks');
  const emergencyGoal = goalMap.get('arjun-emergency');
  const goaGoal = goalMap.get('arjun-goa-trip');

  return [
    {
      userId: arjun.id,
      type: NOTIFICATION_TYPES.BUDGET_EXCEEDED,
      scope: NOTIFICATION_SCOPES.CATEGORY,
      budgetPeriod: '2026-11',
      categoryId: shoppingId,
      dedupeKey: `${arjun.id}:2026-11:${NOTIFICATION_SCOPES.CATEGORY}:${shoppingId}:${NOTIFICATION_TYPES.BUDGET_EXCEEDED}`,
      message: 'Shopping budget for 2026-11 exceeded (INR 3200.00 spent of INR 2500.00 limit).',
      isRead: true,
      createdAt: '2026-11-21T14:30:00.000Z',
      email: {
        recipientEmail: arjun.email,
        status: EMAIL_DELIVERY_STATUSES.DELIVERED,
        providerMessageId: 'demo-msg-202611-shopping',
        attemptCount: 1,
        sentAt: '2026-11-21T14:30:05.000Z',
        acceptedAt: '2026-11-21T14:30:06.000Z',
        deliveredAt: '2026-11-21T14:30:10.000Z',
        payload: { scope: 'CATEGORY', categoryName: 'Shopping', budgetPeriod: '2026-11', spent: '3200.00', limit: '2500.00', currency: 'INR' },
      },
    },
    {
      userId: arjun.id,
      type: NOTIFICATION_TYPES.BUDGET_80,
      scope: NOTIFICATION_SCOPES.OVERALL,
      budgetPeriod: '2026-12',
      dedupeKey: `${arjun.id}:2026-12:${NOTIFICATION_SCOPES.OVERALL}:OVERALL:${NOTIFICATION_TYPES.BUDGET_80}`,
      message: 'Overall monthly budget for 2026-12 reached 80% (INR 19890.00 spent of INR 24000.00 limit).',
      isRead: true,
      createdAt: '2026-12-19T18:15:00.000Z',
      email: {
        recipientEmail: arjun.email,
        status: EMAIL_DELIVERY_STATUSES.DELIVERED,
        providerMessageId: 'demo-msg-202612-overall-80',
        attemptCount: 1,
        sentAt: '2026-12-19T18:15:05.000Z',
        acceptedAt: '2026-12-19T18:15:06.000Z',
        deliveredAt: '2026-12-19T18:15:09.000Z',
        payload: { scope: 'OVERALL', budgetPeriod: '2026-12', spent: '19890.00', limit: '24000.00', currency: 'INR' },
      },
    },
    {
      userId: arjun.id,
      type: NOTIFICATION_TYPES.BUDGET_90,
      scope: NOTIFICATION_SCOPES.OVERALL,
      budgetPeriod: '2026-12',
      dedupeKey: `${arjun.id}:2026-12:${NOTIFICATION_SCOPES.OVERALL}:OVERALL:${NOTIFICATION_TYPES.BUDGET_90}`,
      message: 'Overall monthly budget for 2026-12 reached 90% (INR 22120.00 spent of INR 24000.00 limit).',
      isRead: false,
      createdAt: '2026-12-23T06:40:00.000Z',
      email: {
        recipientEmail: arjun.email,
        status: EMAIL_DELIVERY_STATUSES.SENT,
        providerMessageId: 'demo-msg-202612-overall-90',
        attemptCount: 1,
        sentAt: '2026-12-23T06:40:04.000Z',
        acceptedAt: '2026-12-23T06:40:05.000Z',
        payload: { scope: 'OVERALL', budgetPeriod: '2026-12', spent: '22120.00', limit: '24000.00', currency: 'INR' },
      },
    },
    {
      userId: arjun.id,
      type: NOTIFICATION_TYPES.BUDGET_EXCEEDED,
      scope: NOTIFICATION_SCOPES.CATEGORY,
      budgetPeriod: '2026-12',
      categoryId: foodId,
      dedupeKey: `${arjun.id}:2026-12:${NOTIFICATION_SCOPES.CATEGORY}:${foodId}:${NOTIFICATION_TYPES.BUDGET_EXCEEDED}`,
      message: 'Food budget for 2026-12 exceeded (INR 6420.00 spent of INR 6000.00 limit).',
      isRead: false,
      createdAt: '2026-12-22T15:10:00.000Z',
      email: {
        recipientEmail: arjun.email,
        status: EMAIL_DELIVERY_STATUSES.PENDING,
        attemptCount: 0,
        nextRetryAt: '2026-12-23T09:00:00.000Z',
        payload: { scope: 'CATEGORY', categoryName: 'Food', budgetPeriod: '2026-12', spent: '6420.00', limit: '6000.00', currency: 'INR' },
      },
    },
    {
      userId: arjun.id,
      type: NOTIFICATION_TYPES.BUDGET_80,
      scope: NOTIFICATION_SCOPES.CATEGORY,
      budgetPeriod: '2026-12',
      categoryId: entId,
      dedupeKey: `${arjun.id}:2026-12:${NOTIFICATION_SCOPES.CATEGORY}:${entId}:${NOTIFICATION_TYPES.BUDGET_80}`,
      message: 'Entertainment budget for 2026-12 reached 80% (INR 2150.00 spent of INR 2500.00 limit).',
      isRead: false,
      createdAt: '2026-12-18T17:45:00.000Z',
      email: {
        recipientEmail: arjun.email,
        status: EMAIL_DELIVERY_STATUSES.FAILED,
        attemptCount: 3,
        lastError: 'Simulated SMTP temporary connection timeout',
        failedAt: '2026-12-18T17:52:00.000Z',
        payload: { scope: 'CATEGORY', categoryName: 'Entertainment', budgetPeriod: '2026-12', spent: '2150.00', limit: '2500.00', currency: 'INR' },
      },
    },
    {
      userId: arjun.id,
      type: NOTIFICATION_TYPES.GOAL_PROGRESS_75,
      scope: NOTIFICATION_SCOPES.SAVINGS_GOAL,
      savingsGoalId: laptopGoal.id,
      dedupeKey: `${arjun.id}:GOAL:${laptopGoal.id}:${NOTIFICATION_TYPES.GOAL_PROGRESS_75}`,
      message: 'Laptop Upgrade Fund reached 75% progress (INR 48500.00 of INR 60000.00 saved).',
      isRead: false,
      createdAt: '2026-12-18T10:00:00.000Z',
      email: {
        recipientEmail: arjun.email,
        status: EMAIL_DELIVERY_STATUSES.DELIVERED,
        providerMessageId: 'demo-msg-goal-laptop-75',
        attemptCount: 1,
        sentAt: '2026-12-18T10:00:03.000Z',
        deliveredAt: '2026-12-18T10:00:08.000Z',
        payload: { scope: 'SAVINGS_GOAL', savingsGoalName: 'Laptop Upgrade Fund', progressPercent: '80.83' },
      },
    },
    {
      userId: arjun.id,
      type: NOTIFICATION_TYPES.GOAL_UPCOMING_TARGET,
      scope: NOTIFICATION_SCOPES.SAVINGS_GOAL,
      savingsGoalId: textbookGoal.id,
      dedupeKey: `${arjun.id}:GOAL:${textbookGoal.id}:${NOTIFICATION_TYPES.GOAL_UPCOMING_TARGET}`,
      message: 'Next Semester Textbooks target date (2026-12-28) is 5 days away with INR 1500.00 remaining.',
      isRead: false,
      createdAt: '2026-12-23T04:00:00.000Z',
    },
    {
      userId: arjun.id,
      type: NOTIFICATION_TYPES.GOAL_PROGRESS_100,
      scope: NOTIFICATION_SCOPES.SAVINGS_GOAL,
      savingsGoalId: emergencyGoal.id,
      dedupeKey: `${arjun.id}:GOAL:${emergencyGoal.id}:${NOTIFICATION_TYPES.GOAL_PROGRESS_100}`,
      message: 'Emergency Reserve completed! INR 25000.00 saved of INR 25000.00 target.',
      isRead: true,
      createdAt: '2026-10-20T12:00:00.000Z',
    },
    {
      userId: arjun.id,
      type: NOTIFICATION_TYPES.GOAL_OVERDUE,
      scope: NOTIFICATION_SCOPES.SAVINGS_GOAL,
      savingsGoalId: goaGoal.id,
      dedupeKey: `${arjun.id}:GOAL:${goaGoal.id}:${NOTIFICATION_TYPES.GOAL_OVERDUE}`,
      message: 'Winter Goa Trip is overdue (target date 2026-11-30) with INR 7000.00 remaining.',
      isRead: false,
      createdAt: '2026-12-01T06:00:00.000Z',
    },
    {
      userId: maya.id,
      type: NOTIFICATION_TYPES.BUDGET_90,
      scope: NOTIFICATION_SCOPES.OVERALL,
      budgetPeriod: '2026-12',
      dedupeKey: `${maya.id}:2026-12:${NOTIFICATION_SCOPES.OVERALL}:OVERALL:${NOTIFICATION_TYPES.BUDGET_90}`,
      message: 'Overall monthly budget for 2026-12 reached 90% (INR 18300.00 spent of INR 20000.00 limit).',
      isRead: false,
      createdAt: '2026-12-20T16:20:00.000Z',
      email: {
        recipientEmail: maya.email,
        status: EMAIL_DELIVERY_STATUSES.SKIPPED,
        attemptCount: 0,
        lastError: 'Email notifications disabled by user preference.',
        payload: { scope: 'OVERALL', budgetPeriod: '2026-12', spent: '18300.00', limit: '20000.00', currency: 'INR' },
      },
    },
  ];
}

async function runSeed() {
  const defaultMap = await seedDefaultCategories();
  const userMap = await seedDemoUsers();
  const customMap = await seedCustomCategories(userMap);

  const arjun = userMap.get('arjun.demo@smartexpense.local');
  const maya = userMap.get('maya.demo@smartexpense.local');

  const arjunData = buildArjunData(arjun.id);
  const mayaData = buildMayaData(maya.id);

  await seedIncomeRecords([...arjunData.incomes, ...mayaData.incomes], defaultMap, customMap);
  await seedExpenseRecords([...arjunData.expenses, ...mayaData.expenses], defaultMap, customMap);
  await seedBudgets([...arjunData.budgets, ...mayaData.budgets], defaultMap, customMap);
  const goalMap = await seedSavingsGoals([...arjunData.goals, ...mayaData.goals]);
  const notifications = buildNotifications(userMap, defaultMap, goalMap);
  await seedNotificationsAndEmails(notifications);

  console.log('Seed completed successfully.');
  console.log('Demo accounts (password:', DEMO_PASSWORD, '):');
  for (const demo of DEMO_USERS) {
    console.log(`  - ${demo.email} (${demo.name})`);
  }
}

runSeed()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error('Failed to seed database:', error);
    await prisma.$disconnect();
    process.exit(1);
  });
