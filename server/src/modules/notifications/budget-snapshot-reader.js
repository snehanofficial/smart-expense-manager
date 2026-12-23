import { DEFAULT_CURRENCY } from '@smart-expense-manager/contracts';
import { parseDateOnlyUtc, resolveMonthlyRange } from '../../utils/dates.js';
import { formatPaiseToMoney, parseMoneyToPaise } from '../../utils/money.js';

/**
 * Temporary Prisma-backed budget snapshot adapter implementing the agreed
 * Dev-A public budget snapshot interface for Notifications.
 *
 * Replace with Dev-A's published `budgets.read-service.js` once merged.
 */
export function createPrismaBudgetSnapshotReader(prismaClient) {
  return {
    async getBudgetSnapshotForMonth({ userId, month }) {
      const { from, to } = resolveMonthlyRange(month);
      const monthDate = parseDateOnlyUtc(`${month}-01`);
      const fromDate = parseDateOnlyUtc(from);
      const toDate = parseDateOnlyUtc(to);

      const [user, monthlyBudget, expenseGroups] = await Promise.all([
        prismaClient.user?.findUnique
          ? prismaClient.user.findUnique({
              where: { id: userId },
              select: { currency: true },
            })
          : Promise.resolve(null),
        prismaClient.monthlyBudget.findUnique({
          where: {
            userId_month: {
              userId,
              month: monthDate,
            },
          },
          include: {
            categoryBudgets: {
              include: {
                category: {
                  select: { id: true, name: true },
                },
              },
            },
          },
        }),
        prismaClient.expense.groupBy({
          by: ['categoryId'],
          where: {
            userId,
            date: {
              gte: fromDate,
              lte: toDate,
            },
          },
          _sum: {
            amount: true,
          },
        }),
      ]);

      const spentByCategory = new Map();
      let totalSpentPaise = 0n;

      for (const group of expenseGroups) {
        const spentPaise = parseMoneyToPaise(group._sum?.amount ?? '0');
        totalSpentPaise += spentPaise;
        spentByCategory.set(group.categoryId, spentPaise);
      }

      const categoryBudgets = (monthlyBudget?.categoryBudgets ?? []).map((cb) => {
        const limitPaise = parseMoneyToPaise(cb.amount);
        const spentPaise = spentByCategory.get(cb.categoryId) ?? 0n;
        return {
          categoryId: cb.categoryId,
          categoryName: cb.category?.name ?? 'Category',
          limit: formatPaiseToMoney(limitPaise),
          spent: formatPaiseToMoney(spentPaise),
        };
      });

      return {
        month,
        currency: user?.currency ?? DEFAULT_CURRENCY,
        overallLimit: monthlyBudget
          ? formatPaiseToMoney(parseMoneyToPaise(monthlyBudget.amount))
          : null,
        totalSpent: formatPaiseToMoney(totalSpentPaise),
        categories: categoryBudgets,
      };
    },
  };
}
