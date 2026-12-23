import { ERROR_CODES } from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import { getPeriodBucket, toDateOnlyString, toIsoTimestamp } from './transactions.dates.js';
import { formatMinorToMoney, parseNonNegativeMoneyToMinor } from './transactions.money.js';
import { transactionsRepository as defaultRepository } from './transactions.repository.js';
import {
  categoryMetadataQuerySchema,
  groupedByPeriodQuerySchema,
  recentTransactionsQuerySchema,
  totalsRangeQuerySchema,
} from './transactions.schemas.js';

function parseOrThrow(schema, input) {
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    throw new AppError(
      400,
      ERROR_CODES.VALIDATION_ERROR,
      'Invalid transaction read-service input.',
      parsed.error.issues.map((issue) => ({
        field: issue.path.join('.') || 'input',
        message: issue.message,
      }))
    );
  }
  return parsed.data;
}

function recordAmountMinor(record) {
  return parseNonNegativeMoneyToMinor(record.amount.toString());
}

/**
 * Creates the read-only public transaction service interfaces consumed by
 * Dev-B's Analytics and Dashboard modules and Dev-A's Budget Management module.
 * Enforces user scope internally and returns decimal-safe application objects.
 */
export function createTransactionsReadService(options = {}) {
  const { repository = defaultRepository } = options;

  return {
    async getExpenseTotals(input) {
      const { userId, from, to } = parseOrThrow(totalsRangeQuerySchema, input);
      const records = await repository.findExpensesInRange({ userId, from, to });

      let totalMinor = 0n;
      for (const record of records) {
        totalMinor += recordAmountMinor(record);
      }

      return {
        from,
        to,
        total: formatMinorToMoney(totalMinor),
        transactionCount: records.length,
      };
    },

    async getExpenseTotalsByCategory(input) {
      const { userId, from, to } = parseOrThrow(totalsRangeQuerySchema, input);
      const records = await repository.findExpensesInRange({ userId, from, to });

      let totalMinor = 0n;
      const byCategory = new Map();

      for (const record of records) {
        const amountMinor = recordAmountMinor(record);
        totalMinor += amountMinor;

        const existing = byCategory.get(record.categoryId);
        if (existing) {
          existing.totalMinor += amountMinor;
          existing.transactionCount += 1;
        } else {
          byCategory.set(record.categoryId, {
            categoryId: record.categoryId,
            categoryName: record.category?.name ?? 'Unknown',
            totalMinor: amountMinor,
            transactionCount: 1,
          });
        }
      }

      const categories = [...byCategory.values()]
        .toSorted((a, b) => {
          if (b.totalMinor > a.totalMinor) return 1;
          if (b.totalMinor < a.totalMinor) return -1;
          return a.categoryName.localeCompare(b.categoryName);
        })
        .map((entry) => ({
          categoryId: entry.categoryId,
          categoryName: entry.categoryName,
          total: formatMinorToMoney(entry.totalMinor),
          transactionCount: entry.transactionCount,
        }));

      return {
        from,
        to,
        total: formatMinorToMoney(totalMinor),
        categories,
      };
    },

    async getExpenseTotalsByPeriod(input) {
      const { userId, from, to, groupBy } = parseOrThrow(groupedByPeriodQuerySchema, input);
      const records = await repository.findExpensesInRange({ userId, from, to });

      let totalMinor = 0n;
      const buckets = new Map();

      for (const record of records) {
        const amountMinor = recordAmountMinor(record);
        totalMinor += amountMinor;

        const dateOnly = toDateOnlyString(record.date);
        const bucketMeta = getPeriodBucket(dateOnly, groupBy);
        const existing = buckets.get(bucketMeta.period);

        if (existing) {
          existing.totalMinor += amountMinor;
          existing.transactionCount += 1;
        } else {
          buckets.set(bucketMeta.period, {
            ...bucketMeta,
            totalMinor: amountMinor,
            transactionCount: 1,
          });
        }
      }

      const series = [...buckets.values()]
        .toSorted((a, b) => a.date.localeCompare(b.date))
        .map((entry) => ({
          period: entry.period,
          date: entry.date,
          label: entry.label,
          total: formatMinorToMoney(entry.totalMinor),
          transactionCount: entry.transactionCount,
        }));

      return {
        from,
        to,
        groupBy,
        total: formatMinorToMoney(totalMinor),
        series,
      };
    },

    async getIncomeTotals(input) {
      const { userId, from, to } = parseOrThrow(totalsRangeQuerySchema, input);
      const records = await repository.findIncomeInRange({ userId, from, to });

      let totalMinor = 0n;
      for (const record of records) {
        totalMinor += recordAmountMinor(record);
      }

      return {
        from,
        to,
        total: formatMinorToMoney(totalMinor),
        transactionCount: records.length,
      };
    },

    async getRecentTransactions(input) {
      const { userId, limit } = parseOrThrow(recentTransactionsQuerySchema, input);

      const [expenses, incomeRecords] = await Promise.all([
        repository.findRecentExpenses({ userId, limit }),
        repository.findRecentIncome({ userId, limit }),
      ]);

      const combined = [
        ...expenses.map((record) => ({
          id: record.id,
          type: 'EXPENSE',
          categoryId: record.categoryId,
          categoryName: record.category?.name ?? 'Unknown',
          amount: formatMinorToMoney(recordAmountMinor(record)),
          date: toDateOnlyString(record.date),
          description: record.description ?? '',
          createdAt: toIsoTimestamp(record.createdAt),
          updatedAt: toIsoTimestamp(record.updatedAt),
        })),
        ...incomeRecords.map((record) => ({
          id: record.id,
          type: 'INCOME',
          categoryId: record.categoryId,
          categoryName: record.category?.name ?? 'Unknown',
          amount: formatMinorToMoney(recordAmountMinor(record)),
          date: toDateOnlyString(record.date),
          description: record.description ?? '',
          createdAt: toIsoTimestamp(record.createdAt),
          updatedAt: toIsoTimestamp(record.updatedAt),
        })),
      ];

      combined.sort((a, b) => {
        const dateCmp = b.date.localeCompare(a.date);
        if (dateCmp !== 0) return dateCmp;
        const createdCmp = b.createdAt.localeCompare(a.createdAt);
        if (createdCmp !== 0) return createdCmp;
        return b.id.localeCompare(a.id);
      });

      return {
        items: combined.slice(0, limit),
      };
    },

    async getCategoryMetadata(input) {
      const { userId, type } = parseOrThrow(categoryMetadataQuerySchema, input);
      const records = await repository.listAvailableCategories({ userId, type });

      return records.map((record) => ({
        id: record.id,
        name: record.name,
        type: record.type,
        isDefault: Boolean(record.isDefault),
      }));
    },

    async getTransactionsForAnalytics(input) {
      const { userId, from, to } = parseOrThrow(totalsRangeQuerySchema, input);

      const [expenses, incomeRecords] = await Promise.all([
        repository.findExpensesInRange({ userId, from, to }),
        repository.findIncomeInRange({ userId, from, to }),
      ]);

      const mapRecord = (record, type) => ({
        id: record.id,
        type,
        categoryId: record.categoryId,
        categoryName: record.category?.name ?? 'Unknown',
        amount: formatMinorToMoney(recordAmountMinor(record)),
        date: toDateOnlyString(record.date),
        description: record.description ?? '',
        createdAt: toIsoTimestamp(record.createdAt),
        updatedAt: toIsoTimestamp(record.updatedAt),
      });

      const items = [
        ...expenses.map((record) => mapRecord(record, 'EXPENSE')),
        ...incomeRecords.map((record) => mapRecord(record, 'INCOME')),
      ].toSorted((a, b) => {
        const dateCmp = a.date.localeCompare(b.date);
        if (dateCmp !== 0) return dateCmp;
        const createdCmp = a.createdAt.localeCompare(b.createdAt);
        if (createdCmp !== 0) return createdCmp;
        return a.id.localeCompare(b.id);
      });

      return { from, to, items };
    },
  };
}

export const transactionsReadService = createTransactionsReadService();

export const getExpenseTotals = (input) => transactionsReadService.getExpenseTotals(input);
export const getExpenseTotalsByCategory = (input) =>
  transactionsReadService.getExpenseTotalsByCategory(input);
export const getExpenseTotalsByPeriod = (input) =>
  transactionsReadService.getExpenseTotalsByPeriod(input);
export const getIncomeTotals = (input) => transactionsReadService.getIncomeTotals(input);
export const getRecentTransactions = (input) =>
  transactionsReadService.getRecentTransactions(input);
export const getCategoryMetadata = (input) => transactionsReadService.getCategoryMetadata(input);
export const getTransactionsForAnalytics = (input) =>
  transactionsReadService.getTransactionsForAnalytics(input);
