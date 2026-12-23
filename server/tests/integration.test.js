import express from 'express';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { API_PREFIX } from '@smart-expense-manager/contracts';

process.env.NODE_ENV = 'test';
process.env.PORT = '4000';
process.env.LOG_LEVEL = 'silent';
process.env.APP_TIMEZONE = 'Asia/Kolkata';
process.env.DEFAULT_CURRENCY = 'INR';
process.env.DATABASE_URL =
  'postgresql://postgres:postgres@localhost:5432/smart_expense_manager_test?schema=public';
process.env.BETTER_AUTH_SECRET = 'test-only-secret-key-with-at-least-32-characters';
process.env.BETTER_AUTH_URL = 'http://localhost:4000';
process.env.CLIENT_ORIGIN = 'http://localhost:5173';
process.env.TRUSTED_ORIGINS = 'http://localhost:5173';

const mockGetSession = vi.fn();

vi.mock('../src/lib/auth.js', () => ({
  auth: {
    api: {
      getSession: mockGetSession,
    },
  },
}));

vi.mock('better-auth/node', () => ({
  fromNodeHeaders: vi.fn((headers) => headers),
  toNodeHandler: vi.fn(() => (_req, res) => res.status(200).end()),
}));

const { errorHandler } = await import('../src/middleware/error-handler.js');
const { createAnalyticsRouter } = await import('../src/modules/analytics/analytics.router.js');
const { createAnalyticsService } = await import('../src/modules/analytics/analytics.service.js');
const { createDashboardRouter } = await import('../src/modules/dashboard/dashboard.router.js');
const { createDashboardService } = await import('../src/modules/dashboard/dashboard.service.js');
const { createNotificationsRouter } =
  await import('../src/modules/notifications/notifications.router.js');
const { createNotificationsService } =
  await import('../src/modules/notifications/notifications.service.js');
const { formatPaiseToMoney, parseMoneyToPaise } = await import('../src/utils/money.js');

const FOOD_CATEGORY_ID = '11111111-1111-4111-8111-111111111111';
const TRANSPORT_CATEGORY_ID = '22222222-2222-4222-8222-222222222222';
const SALARY_CATEGORY_ID = '33333333-3333-4333-8333-333333333333';

function createSyntheticIntegrationHarness() {
  const expenses = [];
  const incomeRecords = [];
  const budgetsByUserMonth = new Map();
  const notifications = [];
  let notifSeq = 1;

  function makeNotifId() {
    const hex = String(notifSeq).padStart(12, '0');
    notifSeq += 1;
    return `aaaaaaaa-aaaa-4aaa-8aaa-${hex}`;
  }

  const transactionReader = {
    async getExpenseAggregatesForRange({ userId, from, to }) {
      const matching = expenses.filter(
        (item) => item.userId === userId && item.date >= from && item.date <= to
      );

      let totalPaise = 0n;
      const byCategoryMap = new Map();
      const byDateMap = new Map();

      for (const item of matching) {
        const paise = parseMoneyToPaise(item.amount);
        totalPaise += paise;

        const existingCat = byCategoryMap.get(item.categoryId) ?? {
          categoryId: item.categoryId,
          categoryName: item.categoryName,
          totalPaise: 0n,
          transactionCount: 0,
        };
        existingCat.totalPaise += paise;
        existingCat.transactionCount += 1;
        byCategoryMap.set(item.categoryId, existingCat);

        byDateMap.set(item.date, (byDateMap.get(item.date) ?? 0n) + paise);
      }

      return {
        totalPaise,
        byCategory: [...byCategoryMap.values()],
        byDate: [...byDateMap.entries()].map(([date, paise]) => ({ date, totalPaise: paise })),
      };
    },

    async getExpenseTotalForRange({ userId, from, to }) {
      const matching = expenses.filter(
        (item) => item.userId === userId && item.date >= from && item.date <= to
      );
      return matching.reduce((sum, item) => sum + parseMoneyToPaise(item.amount), 0n);
    },
  };

  const dashboardTransactionReader = {
    async getMonthlyTotals({ userId, from, to }) {
      const incomeTotalPaise = incomeRecords
        .filter((item) => item.userId === userId && item.date >= from && item.date <= to)
        .reduce((sum, item) => sum + parseMoneyToPaise(item.amount), 0n);

      const expenseTotalPaise = expenses
        .filter((item) => item.userId === userId && item.date >= from && item.date <= to)
        .reduce((sum, item) => sum + parseMoneyToPaise(item.amount), 0n);

      return { incomeTotalPaise, expenseTotalPaise };
    },

    async getRecentTransactions({ userId, from, to, limit = 5 }) {
      const combined = [
        ...expenses
          .filter((item) => item.userId === userId && item.date >= from && item.date <= to)
          .map((item) => ({ ...item, type: 'expense' })),
        ...incomeRecords
          .filter((item) => item.userId === userId && item.date >= from && item.date <= to)
          .map((item) => ({ ...item, type: 'income' })),
      ];

      combined.sort((a, b) => {
        if (b.date !== a.date) return b.date.localeCompare(a.date);
        return b.createdAt.localeCompare(a.createdAt);
      });

      return combined.slice(0, limit);
    },
  };

  const budgetSnapshotReader = {
    async getBudgetSnapshotForMonth({ userId, month }) {
      const budget = budgetsByUserMonth.get(`${userId}:${month}`) ?? null;
      const from = `${month}-01`;
      const to = `${month}-31`;
      const monthExpenses = expenses.filter(
        (item) => item.userId === userId && item.date >= from && item.date <= to
      );

      let totalSpentPaise = 0n;
      const spentByCategory = new Map();
      for (const item of monthExpenses) {
        const paise = parseMoneyToPaise(item.amount);
        totalSpentPaise += paise;
        spentByCategory.set(item.categoryId, (spentByCategory.get(item.categoryId) ?? 0n) + paise);
      }

      return {
        month,
        currency: 'INR',
        overallLimit: budget?.overallLimit ?? null,
        totalSpent: formatPaiseToMoney(totalSpentPaise),
        categories: (budget?.categories ?? []).map((cat) => ({
          categoryId: cat.categoryId,
          categoryName: cat.categoryName,
          limit: cat.limit,
          spent: formatPaiseToMoney(spentByCategory.get(cat.categoryId) ?? 0n),
        })),
      };
    },
  };

  const notificationRepo = {
    async listByUser({ userId, page, limit, unreadOnly }) {
      const allUser = notifications
        .filter((n) => n.userId === userId)
        .toSorted((a, b) => b.createdAt.localeCompare(a.createdAt));
      const filtered = unreadOnly ? allUser.filter((n) => !n.isRead) : allUser;
      const start = (page - 1) * limit;
      return {
        items: filtered.slice(start, start + limit),
        total: filtered.length,
        unreadCount: allUser.filter((n) => !n.isRead).length,
      };
    },

    async findById(id) {
      return notifications.find((n) => n.id === id) ?? null;
    },

    async markReadById(id) {
      const found = notifications.find((n) => n.id === id);
      if (found) found.isRead = true;
      return found;
    },

    async markAllReadByUser(userId) {
      let count = 0;
      for (const item of notifications) {
        if (item.userId === userId && !item.isRead) {
          item.isRead = true;
          count += 1;
        }
      }
      return count;
    },

    async createManyIgnoreDuplicates(records) {
      let created = 0;
      for (const record of records) {
        if (!notifications.some((n) => n.dedupeKey === record.dedupeKey)) {
          notifications.push({
            id: makeNotifId(),
            ...record,
            categoryName:
              record.categoryId === FOOD_CATEGORY_ID
                ? 'Food'
                : record.categoryId === TRANSPORT_CATEGORY_ID
                  ? 'Transport'
                  : null,
            isRead: false,
            createdAt: new Date(Date.UTC(2026, 11, 23, 6, 0, notifSeq)).toISOString(),
          });
          created += 1;
        }
      }
      return created;
    },

    async deleteStaleForMonth({ userId, budgetPeriod, keepDedupeKeys }) {
      let removed = 0;
      for (let i = notifications.length - 1; i >= 0; i -= 1) {
        const item = notifications[i];
        if (
          item.userId === userId &&
          item.budgetPeriod === budgetPeriod &&
          !keepDedupeKeys.includes(item.dedupeKey)
        ) {
          notifications.splice(i, 1);
          removed += 1;
        }
      }
      return removed;
    },
  };

  const analyticsService = createAnalyticsService({ transactionReader });
  const notificationsService = createNotificationsService({
    notificationRepo,
    budgetSnapshotReader,
  });
  const dashboardService = createDashboardService({
    dashboardTransactionReader,
    budgetSnapshotReader,
    analyticsService,
    notificationsService,
  });

  const app = express();
  app.use(express.json());
  app.use(`${API_PREFIX}/analytics`, createAnalyticsRouter({ analyticsService }));
  app.use(`${API_PREFIX}/notifications`, createNotificationsRouter({ notificationsService }));
  app.use(`${API_PREFIX}/dashboard`, createDashboardRouter({ dashboardService }));
  app.use(errorHandler);

  return {
    app,
    expenses,
    incomeRecords,
    budgetsByUserMonth,
    notifications,
    budgetSnapshotReader,
    recalculateForFinancialChange: notificationsService.recalculateForFinancialChange,
  };
}

describe('Phase 4 cross-module integration (contract-level suite)', () => {
  let harness;

  beforeEach(() => {
    mockGetSession.mockReset();
    harness = createSyntheticIntegrationHarness();
  });

  it('propagates financial mutations through budget recalculation, notifications, analytics, and dashboard', async () => {
    mockGetSession.mockResolvedValue({
      session: { id: 'sess-a' },
      user: { id: 'user-a', currency: 'INR', timezone: 'Asia/Kolkata' },
    });

    harness.budgetsByUserMonth.set('user-a:2026-12', {
      overallLimit: '1000.00',
      categories: [{ categoryId: FOOD_CATEGORY_ID, categoryName: 'Food', limit: '500.00' }],
    });

    harness.incomeRecords.push({
      id: 'inc-1',
      userId: 'user-a',
      amount: '5000.00',
      date: '2026-12-01',
      description: 'Monthly salary',
      categoryId: SALARY_CATEGORY_ID,
      categoryName: 'Salary',
      createdAt: '2026-12-01T09:00:00.000Z',
    });

    harness.expenses.push({
      id: 'exp-1',
      userId: 'user-a',
      amount: '425.00',
      date: '2026-12-10',
      description: 'Groceries',
      categoryId: FOOD_CATEGORY_ID,
      categoryName: 'Food',
      createdAt: '2026-12-10T10:00:00.000Z',
    });

    await harness.recalculateForFinancialChange({
      userId: 'user-a',
      affectedMonths: ['2026-12'],
      affectedCategoryIds: [FOOD_CATEGORY_ID],
      reason: 'expense.created',
    });

    // 1. Notifications reflect Food 80% alert
    const notifRes1 = await request(harness.app).get('/api/v1/notifications');
    expect(notifRes1.status).toBe(200);
    expect(notifRes1.body.meta.unreadCount).toBe(1);
    expect(notifRes1.body.data[0].type).toBe('BUDGET_80');
    expect(notifRes1.body.data[0].scope).toBe('CATEGORY');

    // 2. Dashboard reflects unread count & exact financial totals
    const dashRes1 = await request(harness.app).get('/api/v1/dashboard/summary?month=2026-12');
    expect(dashRes1.status).toBe(200);
    expect(dashRes1.body.data.incomeTotal).toBe('5000.00');
    expect(dashRes1.body.data.expenseTotal).toBe('425.00');
    expect(dashRes1.body.data.balance).toBe('4575.00');
    expect(dashRes1.body.data.savings).toBe('4575.00');
    expect(dashRes1.body.data.unreadNotificationCount).toBe(1);
    expect(dashRes1.body.data.notifications.unreadCount).toBe(1);

    // 3. Second expense pushes overall spend over 100%
    harness.expenses.push({
      id: 'exp-2',
      userId: 'user-a',
      amount: '600.00',
      date: '2026-12-15',
      description: 'Flight ticket',
      categoryId: TRANSPORT_CATEGORY_ID,
      categoryName: 'Transport',
      createdAt: '2026-12-15T12:00:00.000Z',
    });

    await harness.recalculateForFinancialChange({
      userId: 'user-a',
      affectedMonths: ['2026-12'],
      affectedCategoryIds: [TRANSPORT_CATEGORY_ID],
      reason: 'expense.created',
    });

    const notifRes2 = await request(harness.app).get('/api/v1/notifications');
    expect(notifRes2.body.meta.unreadCount).toBe(4);

    // 4. Marking one notification read updates Dashboard unread count
    const firstNotifId = notifRes2.body.data[0].id;
    const markOneRes = await request(harness.app).patch(
      `/api/v1/notifications/${firstNotifId}/read`
    );
    expect(markOneRes.status).toBe(200);
    expect(markOneRes.body.data.isRead).toBe(true);

    const dashRes2 = await request(harness.app).get('/api/v1/dashboard/summary?month=2026-12');
    expect(dashRes2.body.data.unreadNotificationCount).toBe(3);

    // 5. Mark all read zeroes Dashboard unread count
    const markAllRes = await request(harness.app).post('/api/v1/notifications/read-all');
    expect(markAllRes.status).toBe(200);
    expect(markAllRes.body.data.updatedCount).toBe(3);

    const dashRes3 = await request(harness.app).get('/api/v1/dashboard/summary?month=2026-12');
    expect(dashRes3.body.data.unreadNotificationCount).toBe(0);

    // 6. Analytics & Dashboard reconcile exactly on expense totals & categories
    const analyticsRes = await request(harness.app).get(
      '/api/v1/analytics/expenses?period=monthly&month=2026-12'
    );
    expect(analyticsRes.status).toBe(200);
    expect(analyticsRes.body.data.totalExpense).toBe(dashRes3.body.data.expenseTotal);
    expect(analyticsRes.body.data.categories).toEqual(dashRes3.body.data.categoryBreakdown);
    expect(analyticsRes.body.data.highestCategory).toEqual(
      dashRes3.body.data.analyticsSummary.highestCategory
    );

    // 7. Deleting exp-2 re-arms OVERALL thresholds while preserving Food BUDGET_80
    harness.expenses.splice(1, 1);
    await harness.recalculateForFinancialChange({
      userId: 'user-a',
      affectedMonths: ['2026-12'],
      affectedCategoryIds: [TRANSPORT_CATEGORY_ID],
      reason: 'expense.deleted',
    });

    const notifRes3 = await request(harness.app).get('/api/v1/notifications');
    expect(notifRes3.body.meta.total).toBe(1);
    expect(notifRes3.body.data[0].scope).toBe('CATEGORY');
  });

  it('enforces strict user isolation across analytics, notifications, and dashboard', async () => {
    harness.budgetsByUserMonth.set('user-a:2026-12', {
      overallLimit: '500.00',
      categories: [],
    });
    harness.expenses.push({
      id: 'exp-a1',
      userId: 'user-a',
      amount: '450.00',
      date: '2026-12-10',
      description: 'Private expense',
      categoryId: FOOD_CATEGORY_ID,
      categoryName: 'Food',
      createdAt: '2026-12-10T10:00:00.000Z',
    });

    await harness.recalculateForFinancialChange({
      userId: 'user-a',
      affectedMonths: ['2026-12'],
      reason: 'expense.created',
    });
    const userANotifId = harness.notifications[0].id;

    // Switch session to User B
    mockGetSession.mockResolvedValue({
      session: { id: 'sess-b' },
      user: { id: 'user-b', currency: 'INR', timezone: 'Asia/Kolkata' },
    });

    const [analyticsB, notificationsB, dashboardB, forbiddenPatch] = await Promise.all([
      request(harness.app).get('/api/v1/analytics/expenses?period=monthly&month=2026-12'),
      request(harness.app).get('/api/v1/notifications'),
      request(harness.app).get('/api/v1/dashboard/summary?month=2026-12'),
      request(harness.app).patch(`/api/v1/notifications/${userANotifId}/read`),
    ]);

    expect(analyticsB.status).toBe(200);
    expect(analyticsB.body.data.totalExpense).toBe('0.00');
    expect(analyticsB.body.data.categories).toEqual([]);

    expect(notificationsB.status).toBe(200);
    expect(notificationsB.body.data).toEqual([]);
    expect(notificationsB.body.meta.unreadCount).toBe(0);

    expect(dashboardB.status).toBe(200);
    expect(dashboardB.body.data.incomeTotal).toBe('0.00');
    expect(dashboardB.body.data.expenseTotal).toBe('0.00');
    expect(dashboardB.body.data.budgetStatus).toBe('unset');
    expect(dashboardB.body.data.unreadNotificationCount).toBe(0);

    expect(forbiddenPatch.status).toBe(403);
    expect(forbiddenPatch.body.error.code).toBe('FORBIDDEN');
  });

  it('handles year-rollover monthly boundaries, Monday-Sunday weekly boundaries, and degraded modules', async () => {
    mockGetSession.mockResolvedValue({
      session: { id: 'sess-a' },
      user: { id: 'user-a', currency: 'INR', timezone: 'Asia/Kolkata' },
    });

    harness.expenses.push(
      {
        id: 'exp-dec',
        userId: 'user-a',
        amount: '300.00',
        date: '2025-12-31',
        description: 'New Year Eve dinner',
        categoryId: FOOD_CATEGORY_ID,
        categoryName: 'Food',
        createdAt: '2025-12-31T20:00:00.000Z',
      },
      {
        id: 'exp-jan',
        userId: 'user-a',
        amount: '150.00',
        date: '2026-01-01',
        description: 'Metro pass',
        categoryId: TRANSPORT_CATEGORY_ID,
        categoryName: 'Transport',
        createdAt: '2026-01-01T08:00:00.000Z',
      }
    );

    const janRes = await request(harness.app).get(
      '/api/v1/analytics/expenses?period=monthly&month=2026-01'
    );
    expect(janRes.status).toBe(200);
    expect(janRes.body.data.range).toEqual({ from: '2026-01-01', to: '2026-01-31' });
    expect(janRes.body.data.totalExpense).toBe('150.00');
    expect(janRes.body.data.previousPeriodTotal).toBe('300.00');

    // Wednesday 2026-12-23 -> Monday 2026-12-21 to Sunday 2026-12-27
    const weeklyRes = await request(harness.app).get(
      '/api/v1/analytics/expenses?period=weekly&weekStart=2026-12-23'
    );
    expect(weeklyRes.status).toBe(200);
    expect(weeklyRes.body.data.range).toEqual({ from: '2026-12-21', to: '2026-12-27' });
    expect(weeklyRes.body.data.series.map((d) => d.label)).toEqual([
      'Mon',
      'Tue',
      'Wed',
      'Thu',
      'Fri',
      'Sat',
      'Sun',
    ]);

    // Partial failure: budget service unavailable -> Dashboard degrades gracefully
    vi.spyOn(harness.budgetSnapshotReader, 'getBudgetSnapshotForMonth').mockRejectedValueOnce(
      new Error('Budget service timeout')
    );

    const degradedDash = await request(harness.app).get('/api/v1/dashboard/summary?month=2026-01');
    expect(degradedDash.status).toBe(200);
    expect(degradedDash.body.data.expenseTotal).toBe('150.00');
    expect(degradedDash.body.data.budgetStatus).toBe('unset');
    expect(degradedDash.body.data.degradedModules).toContain('budgets');
    expect(degradedDash.body.meta.degradedModules).toContain('budgets');
  });
});
