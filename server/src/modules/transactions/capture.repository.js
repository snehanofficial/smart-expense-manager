import { prisma as defaultPrisma } from '../../lib/prisma.js';
import { dateOnlyToUtcDate } from './transactions.dates.js';

export function createCaptureRepository(prismaClient = defaultPrisma) {
  return {
    async listMerchantPreferences(userId) {
      return prismaClient.merchantPreference.findMany({
        where: { userId },
        orderBy: [{ displayName: 'asc' }],
      });
    },

    async upsertMerchantPreference(userId, { normalizedMerchant, displayName, categoryId, categoryType }) {
      return prismaClient.merchantPreference.upsert({
        where: {
          userId_normalizedMerchant: { userId, normalizedMerchant },
        },
        update: {
          displayName,
          categoryId,
          categoryType,
        },
        create: {
          userId,
          normalizedMerchant,
          displayName,
          categoryId,
          categoryType,
        },
      });
    },

    async deleteMerchantPreference(userId, id) {
      return prismaClient.merchantPreference.delete({
        where: { id, userId },
      });
    },

    async findImportBatchByFingerprint(userId, fingerprint) {
      return prismaClient.importBatch.findFirst({
        where: { userId, fingerprint, reversedAt: null },
      });
    },

    async listImportBatches(userId) {
      return prismaClient.importBatch.findMany({
        where: { userId },
        orderBy: [{ createdAt: 'desc' }],
        take: 25,
      });
    },

    async findImportBatchByIdForUser(userId, id) {
      return prismaClient.importBatch.findFirst({
        where: { id, userId },
      });
    },

    async commitImportBatchTransaction({ userId, source, filename, fingerprint, rows, merchantPreferences = [] }) {
      return prismaClient.$transaction(async (tx) => {
        const importedExpenseIds = [];
        const importedIncomeIds = [];

        for (const row of rows) {
          const data = {
            userId,
            categoryId: row.categoryId,
            amount: row.amount,
            date: dateOnlyToUtcDate(row.date),
            description: (row.description || row.originalDescription || '').slice(0, 280),
          };
          if (row.type === 'INCOME') {
            const created = await tx.income.create({ data, select: { id: true } });
            importedIncomeIds.push(created.id);
          } else {
            const created = await tx.expense.create({ data, select: { id: true } });
            importedExpenseIds.push(created.id);
          }
        }

        for (const pref of merchantPreferences) {
          await tx.merchantPreference.upsert({
            where: {
              userId_normalizedMerchant: {
                userId,
                normalizedMerchant: pref.normalizedMerchant,
              },
            },
            update: {
              displayName: pref.displayName,
              categoryId: pref.categoryId,
              categoryType: pref.categoryType,
            },
            create: {
              userId,
              normalizedMerchant: pref.normalizedMerchant,
              displayName: pref.displayName,
              categoryId: pref.categoryId,
              categoryType: pref.categoryType,
            },
          });
        }

        return tx.importBatch.create({
          data: {
            userId,
            source,
            filename: filename ?? null,
            fingerprint,
            rowCount: rows.length,
            importedExpenseIds,
            importedIncomeIds,
          },
        });
      });
    },

    async reverseImportBatchTransaction({ userId, batchId, expenseIds, incomeIds }) {
      return prismaClient.$transaction(async (tx) => {
        let deletedExpenses = 0;
        let deletedIncome = 0;

        if (expenseIds.length > 0) {
          const result = await tx.expense.deleteMany({
            where: { userId, id: { in: expenseIds } },
          });
          deletedExpenses = result.count;
        }
        if (incomeIds.length > 0) {
          const result = await tx.income.deleteMany({
            where: { userId, id: { in: incomeIds } },
          });
          deletedIncome = result.count;
        }

        const updatedBatch = await tx.importBatch.update({
          where: { id: batchId, userId },
          data: { reversedAt: new Date() },
        });

        return { updatedBatch, deletedExpenses, deletedIncome };
      });
    },
  };
}

export const captureRepository = createCaptureRepository();
