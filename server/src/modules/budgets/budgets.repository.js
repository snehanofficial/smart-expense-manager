import { prisma as defaultPrisma } from '../../lib/prisma.js';
import { dateOnlyToUtcDate } from '../transactions/index.js';

const MONTHLY_BUDGET_SELECT = {
  id: true,
  userId: true,
  month: true,
  amount: true,
  createdAt: true,
  updatedAt: true,
  categoryBudgets: {
    select: {
      id: true,
      userId: true,
      monthlyBudgetId: true,
      categoryId: true,
      amount: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: [{ categoryId: 'asc' }],
  },
};

const CATEGORY_BUDGET_SELECT = {
  id: true,
  userId: true,
  monthlyBudgetId: true,
  categoryId: true,
  amount: true,
  createdAt: true,
  updatedAt: true,
};

function monthKeyToUtcDate(monthKey) {
  return dateOnlyToUtcDate(`${monthKey}-01`);
}

export function createBudgetsRepository(prismaClient = defaultPrisma) {
  return {
    async findMonthlyBudgetByMonth({ userId, month }) {
      return prismaClient.monthlyBudget.findUnique({
        where: {
          userId_month: {
            userId,
            month: monthKeyToUtcDate(month),
          },
        },
        select: MONTHLY_BUDGET_SELECT,
      });
    },

    async upsertMonthlyBudgetWithAllocations({ userId, month, amount, categoryBudgets }) {
      const monthDate = monthKeyToUtcDate(month);

      return prismaClient.$transaction(async (tx) => {
        const monthly = await tx.monthlyBudget.upsert({
          where: {
            userId_month: {
              userId,
              month: monthDate,
            },
          },
          create: {
            userId,
            month: monthDate,
            amount,
          },
          update: {
            amount,
          },
          select: {
            id: true,
            userId: true,
            month: true,
            amount: true,
          },
        });

        if (Array.isArray(categoryBudgets)) {
          for (const item of categoryBudgets) {
            await tx.categoryBudget.upsert({
              where: {
                monthlyBudgetId_categoryId: {
                  monthlyBudgetId: monthly.id,
                  categoryId: item.categoryId,
                },
              },
              create: {
                userId,
                monthlyBudgetId: monthly.id,
                categoryId: item.categoryId,
                amount: item.amount,
              },
              update: {
                amount: item.amount,
              },
              select: CATEGORY_BUDGET_SELECT,
            });
          }
        }

        return tx.monthlyBudget.findUnique({
          where: { id: monthly.id },
          select: MONTHLY_BUDGET_SELECT,
        });
      });
    },

    async upsertCategoryBudget({ userId, monthlyBudgetId, categoryId, amount }) {
      return prismaClient.categoryBudget.upsert({
        where: {
          monthlyBudgetId_categoryId: {
            monthlyBudgetId,
            categoryId,
          },
        },
        create: {
          userId,
          monthlyBudgetId,
          categoryId,
          amount,
        },
        update: {
          amount,
        },
        select: CATEGORY_BUDGET_SELECT,
      });
    },

    async findCategoryBudget({ userId, monthlyBudgetId, categoryId }) {
      return prismaClient.categoryBudget.findFirst({
        where: {
          userId,
          monthlyBudgetId,
          categoryId,
        },
        select: CATEGORY_BUDGET_SELECT,
      });
    },

    async deleteCategoryBudget({ userId, monthlyBudgetId, categoryId }) {
      const result = await prismaClient.categoryBudget.deleteMany({
        where: {
          userId,
          monthlyBudgetId,
          categoryId,
        },
      });
      return result.count;
    },
  };
}

export const budgetsRepository = createBudgetsRepository();
