import { parseDateOnlyUtc, formatDateOnlyUtc } from '../../utils/dates.js';
import { parseMoneyToPaise } from '../../utils/money.js';

/**
 * Temporary Prisma-backed transaction read adapter implementing the agreed
 * Dev-A public transaction read-service interface for Analytics.
 *
 * Replace with Dev-A's published `transactions.read-service.js` once merged.
 */
export function createPrismaTransactionReader(prismaClient) {
  return {
    async getExpenseAggregatesForRange({ userId, from, to }) {
      const fromDate = parseDateOnlyUtc(from);
      const toDate = parseDateOnlyUtc(to);

      const [categoryGroups, dateGroups] = await Promise.all([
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
          _count: {
            _all: true,
          },
        }),
        prismaClient.expense.groupBy({
          by: ['date'],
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

      const categoryIds = categoryGroups.map((group) => group.categoryId);
      const categories =
        categoryIds.length > 0
          ? await prismaClient.category.findMany({
              where: { id: { in: categoryIds } },
              select: { id: true, name: true },
            })
          : [];

      const categoryNameById = new Map(categories.map((cat) => [cat.id, cat.name]));

      let totalPaise = 0n;
      const byCategory = categoryGroups.map((group) => {
        const groupPaise = parseMoneyToPaise(group._sum?.amount ?? '0');
        totalPaise += groupPaise;
        return {
          categoryId: group.categoryId,
          categoryName: categoryNameById.get(group.categoryId) ?? 'Uncategorized',
          totalPaise: groupPaise,
          transactionCount: group._count?._all ?? 0,
        };
      });

      const byDate = dateGroups.map((group) => ({
        date: formatDateOnlyUtc(group.date),
        totalPaise: parseMoneyToPaise(group._sum?.amount ?? '0'),
      }));

      return {
        totalPaise,
        byCategory,
        byDate,
      };
    },

    async getExpenseTotalForRange({ userId, from, to }) {
      const fromDate = parseDateOnlyUtc(from);
      const toDate = parseDateOnlyUtc(to);

      const aggregate = await prismaClient.expense.aggregate({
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
      });

      return parseMoneyToPaise(aggregate._sum?.amount ?? '0');
    },
  };
}
