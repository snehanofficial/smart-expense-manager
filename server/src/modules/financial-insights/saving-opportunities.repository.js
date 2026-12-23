import { formatDateOnlyUtc, parseDateOnlyUtc } from '../../utils/dates.js';
import { parseMoneyToPaise } from '../../utils/money.js';

export function createPrismaSavingOpportunitiesRepository(prisma) {
  return {
    async listExpensesForRange({ userId, from, to }) {
      const records = await prisma.expense.findMany({
        where: {
          userId,
          date: {
            gte: parseDateOnlyUtc(from),
            lte: parseDateOnlyUtc(to),
          },
        },
        select: {
          id: true,
          categoryId: true,
          amount: true,
          date: true,
          description: true,
          category: {
            select: { name: true },
          },
        },
        orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
      });

      return records.map((row) => ({
        id: row.id,
        categoryId: row.categoryId,
        categoryName: row.category?.name ?? 'Uncategorized',
        amount: row.amount.toString(),
        amountPaise: parseMoneyToPaise(row.amount),
        date:
          row.date instanceof Date ? formatDateOnlyUtc(row.date) : String(row.date).slice(0, 10),
        description: row.description ?? '',
      }));
    },

    async getIncomeTotalForRange({ userId, from, to }) {
      const agg = await prisma.income.aggregate({
        where: {
          userId,
          date: {
            gte: parseDateOnlyUtc(from),
            lte: parseDateOnlyUtc(to),
          },
        },
        _sum: { amount: true },
      });
      return parseMoneyToPaise(agg._sum?.amount ?? '0');
    },

    async syncOpportunities({ userId, opportunities }) {
      if (!opportunities.length) {
        return new Map();
      }

      const data = opportunities.map((opp) => ({
        userId,
        opportunityKey: opp.opportunityKey,
        periodMonth: opp.period,
        type: opp.type,
        group: opp.group,
        categoryId: opp.categoryId,
        savingsGoalId: opp.relatedSavingsGoal?.id ?? null,
        title: opp.title.slice(0, 160),
        status: 'SUGGESTED',
        baselineAmount: opp.currentSpending,
        targetAmount: opp.targetSpending,
        estimatedMonthlySavings: opp.estimatedMonthlySavings,
      }));

      await prisma.savingOpportunity.createMany({
        data,
        skipDuplicates: true,
      });

      const keys = opportunities.map((opp) => opp.opportunityKey);
      const rows = await prisma.savingOpportunity.findMany({
        where: {
          userId,
          opportunityKey: { in: keys },
        },
      });

      return new Map(rows.map((row) => [row.opportunityKey, row]));
    },

    async findById(id) {
      return prisma.savingOpportunity.findUnique({
        where: { id },
      });
    },

    async listAcceptedByUser({ userId }) {
      return prisma.savingOpportunity.findMany({
        where: {
          userId,
          status: 'ACCEPTED',
        },
        orderBy: { acceptedAt: 'desc' },
      });
    },

    async updateOpportunity({ id, userId, data }) {
      const existing = await prisma.savingOpportunity.findUnique({
        where: { id },
      });
      if (!existing) {
        const err = new Error('Saving opportunity not found.');
        err.kind = 'NOT_FOUND';
        throw err;
      }
      if (existing.userId !== userId) {
        const err = new Error('You do not have permission to access this saving opportunity.');
        err.kind = 'FORBIDDEN';
        throw err;
      }

      return prisma.savingOpportunity.update({
        where: { id },
        data,
      });
    },
  };
}
