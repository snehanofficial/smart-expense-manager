import { formatDateOnlyUtc, parseDateOnlyUtc } from '../../utils/dates.js';
import { formatPaiseToMoney, parseMoneyToPaise } from '../../utils/money.js';

/**
 * Temporary Prisma-backed transaction read adapter implementing the agreed
 * Dev-A public transaction read-service interface for Dashboard.
 *
 * Replace with Dev-A's published `transactions.read-service.js` once merged.
 */
export function createPrismaDashboardTransactionReader(prismaClient) {
  return {
    async getMonthlyTotals({ userId, from, to }) {
      const fromDate = parseDateOnlyUtc(from);
      const toDate = parseDateOnlyUtc(to);

      const [incomeAgg, expenseAgg] = await Promise.all([
        prismaClient.income.aggregate({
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
        prismaClient.expense.aggregate({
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

      return {
        incomeTotalPaise: parseMoneyToPaise(incomeAgg._sum?.amount ?? '0'),
        expenseTotalPaise: parseMoneyToPaise(expenseAgg._sum?.amount ?? '0'),
      };
    },

    async getRecentTransactions({ userId, from, to, limit = 5 }) {
      const fromDate = parseDateOnlyUtc(from);
      const toDate = parseDateOnlyUtc(to);
      const safeLimit = Math.max(1, Math.min(20, limit));

      const [expenses, incomeRecords] = await Promise.all([
        prismaClient.expense.findMany({
          where: {
            userId,
            date: {
              gte: fromDate,
              lte: toDate,
            },
          },
          orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
          take: safeLimit,
          include: {
            category: {
              select: { name: true },
            },
          },
        }),
        prismaClient.income.findMany({
          where: {
            userId,
            date: {
              gte: fromDate,
              lte: toDate,
            },
          },
          orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
          take: safeLimit,
          include: {
            category: {
              select: { name: true },
            },
          },
        }),
      ]);

      const combined = [
        ...expenses.map((item) => ({
          id: item.id,
          type: 'expense',
          amount: formatPaiseToMoney(parseMoneyToPaise(item.amount)),
          date: formatDateOnlyUtc(item.date),
          description: item.description ?? '',
          categoryId: item.categoryId,
          categoryName: item.category?.name ?? 'Uncategorized',
          createdAt:
            item.createdAt instanceof Date ? item.createdAt.toISOString() : String(item.createdAt),
        })),
        ...incomeRecords.map((item) => ({
          id: item.id,
          type: 'income',
          amount: formatPaiseToMoney(parseMoneyToPaise(item.amount)),
          date: formatDateOnlyUtc(item.date),
          description: item.description ?? '',
          categoryId: item.categoryId,
          categoryName: item.category?.name ?? 'Uncategorized',
          createdAt:
            item.createdAt instanceof Date ? item.createdAt.toISOString() : String(item.createdAt),
        })),
      ];

      combined.sort((a, b) => {
        if (b.date !== a.date) {
          return b.date.localeCompare(a.date);
        }
        return b.createdAt.localeCompare(a.createdAt);
      });

      return combined.slice(0, safeLimit);
    },
  };
}
