import { CATEGORY_TYPES, ERROR_CODES } from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import {
  resolveEffectiveDateRange,
  toDateOnlyString,
  toIsoTimestamp,
  toMonthKey,
} from './transactions.dates.js';
import { formatMinorToMoney, parsePositiveMoneyToMinor } from './transactions.money.js';
import { transactionsRepository as defaultRepository } from './transactions.repository.js';

function mapCategory(record) {
  return {
    id: record.id,
    userId: record.userId ?? null,
    name: record.name,
    type: record.type,
    isDefault: Boolean(record.isDefault),
    createdAt: toIsoTimestamp(record.createdAt),
  };
}

function mapTransaction(record) {
  return {
    id: record.id,
    userId: record.userId,
    categoryId: record.categoryId,
    categoryName: record.category?.name ?? undefined,
    amount: formatMinorToMoney(parsePositiveMoneyToMinor(record.amount.toString())),
    date: toDateOnlyString(record.date),
    description: record.description ?? '',
    createdAt: toIsoTimestamp(record.createdAt),
    updatedAt: toIsoTimestamp(record.updatedAt),
  };
}

function normalizePositiveMoneyInput(amount) {
  return formatMinorToMoney(parsePositiveMoneyToMinor(amount));
}

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].toSorted();
}

export function createTransactionsService(options = {}) {
  const { repository = defaultRepository, onExpenseChange = null } = options;

  async function requireValidCategory({ userId, categoryId, expectedType }) {
    const category = await repository.findAccessibleCategoryById({ userId, categoryId });

    if (!category) {
      throw new AppError(
        400,
        ERROR_CODES.VALIDATION_ERROR,
        'Selected category does not exist or is not accessible.',
        [{ field: 'categoryId', message: 'Select a valid category.' }]
      );
    }

    if (category.type !== expectedType) {
      const label = expectedType === CATEGORY_TYPES.EXPENSE ? 'expense' : 'income';
      throw new AppError(
        400,
        ERROR_CODES.VALIDATION_ERROR,
        `Selected category cannot be used for ${label} transactions.`,
        [{ field: 'categoryId', message: `Category must be of type ${expectedType}.` }]
      );
    }

    return category;
  }

  async function notifyExpenseChange(payload) {
    if (typeof onExpenseChange !== 'function') {
      return;
    }

    try {
      await onExpenseChange(payload);
    } catch {
      // Notification recalculation hook failures are owned by the integration listener
      // and must not roll back an already committed expense mutation.
    }
  }

  return {
    async listCategories({ userId, type } = {}) {
      const records = await repository.listAvailableCategories({ userId, type });
      return records.map(mapCategory);
    },

    async createExpense({ userId, data }) {
      await requireValidCategory({
        userId,
        categoryId: data.categoryId,
        expectedType: CATEGORY_TYPES.EXPENSE,
      });

      const normalizedAmount = normalizePositiveMoneyInput(data.amount);
      const created = await repository.createExpense({
        userId,
        categoryId: data.categoryId,
        amount: normalizedAmount,
        date: data.date,
        description: data.description ?? '',
      });

      const mapped = mapTransaction(created);
      await notifyExpenseChange({
        userId,
        affectedMonths: [toMonthKey(mapped.date)],
        affectedCategoryIds: [mapped.categoryId],
        reason: 'EXPENSE_CREATED',
      });

      return mapped;
    },

    async listExpenses({ userId, query }) {
      const { from, to } = resolveEffectiveDateRange({
        from: query.from,
        to: query.to,
        month: query.month,
      });

      const { items, total } = await repository.listExpenses({
        userId,
        from,
        to,
        categoryId: query.categoryId,
        search: query.search,
        sortBy: query.sortBy,
        sortOrder: query.sortOrder,
        page: query.page,
        limit: query.limit,
      });

      return {
        items: items.map(mapTransaction),
        meta: {
          page: query.page,
          limit: query.limit,
          total,
          totalPages: total === 0 ? 0 : Math.ceil(total / query.limit),
        },
      };
    },

    async getExpenseById({ userId, id }) {
      const record = await repository.findExpenseByIdForUser({ userId, id });
      if (!record) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Expense not found.');
      }
      return mapTransaction(record);
    },

    async updateExpense({ userId, id, data }) {
      const existing = await repository.findExpenseByIdForUser({ userId, id });
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Expense not found.');
      }

      const updatePayload = {};
      if (data.categoryId !== undefined) {
        await requireValidCategory({
          userId,
          categoryId: data.categoryId,
          expectedType: CATEGORY_TYPES.EXPENSE,
        });
        updatePayload.categoryId = data.categoryId;
      }

      if (data.amount !== undefined) {
        updatePayload.amount = normalizePositiveMoneyInput(data.amount);
      }

      if (data.date !== undefined) {
        updatePayload.date = data.date;
      }

      if (data.description !== undefined) {
        updatePayload.description = data.description;
      }

      const updated = await repository.updateExpenseByIdForUser({
        userId,
        id,
        data: updatePayload,
      });

      const mapped = mapTransaction(updated);
      await notifyExpenseChange({
        userId,
        affectedMonths: uniqueSorted([toMonthKey(existing.date), toMonthKey(mapped.date)]),
        affectedCategoryIds: uniqueSorted([existing.categoryId, mapped.categoryId]),
        reason: 'EXPENSE_UPDATED',
      });

      return mapped;
    },

    async deleteExpense({ userId, id }) {
      const existing = await repository.findExpenseByIdForUser({ userId, id });
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Expense not found.');
      }

      await repository.deleteExpenseByIdForUser({ userId, id });

      await notifyExpenseChange({
        userId,
        affectedMonths: [toMonthKey(existing.date)],
        affectedCategoryIds: [existing.categoryId],
        reason: 'EXPENSE_DELETED',
      });
    },

    async createIncome({ userId, data }) {
      await requireValidCategory({
        userId,
        categoryId: data.categoryId,
        expectedType: CATEGORY_TYPES.INCOME,
      });

      const normalizedAmount = normalizePositiveMoneyInput(data.amount);
      const created = await repository.createIncome({
        userId,
        categoryId: data.categoryId,
        amount: normalizedAmount,
        date: data.date,
        description: data.description ?? '',
      });

      return mapTransaction(created);
    },

    async listIncome({ userId, query }) {
      const { from, to } = resolveEffectiveDateRange({
        from: query.from,
        to: query.to,
        month: query.month,
      });

      const { items, total } = await repository.listIncome({
        userId,
        from,
        to,
        categoryId: query.categoryId,
        search: query.search,
        sortBy: query.sortBy,
        sortOrder: query.sortOrder,
        page: query.page,
        limit: query.limit,
      });

      return {
        items: items.map(mapTransaction),
        meta: {
          page: query.page,
          limit: query.limit,
          total,
          totalPages: total === 0 ? 0 : Math.ceil(total / query.limit),
        },
      };
    },

    async getIncomeById({ userId, id }) {
      const record = await repository.findIncomeByIdForUser({ userId, id });
      if (!record) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Income record not found.');
      }
      return mapTransaction(record);
    },

    async updateIncome({ userId, id, data }) {
      const existing = await repository.findIncomeByIdForUser({ userId, id });
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Income record not found.');
      }

      const updatePayload = {};
      if (data.categoryId !== undefined) {
        await requireValidCategory({
          userId,
          categoryId: data.categoryId,
          expectedType: CATEGORY_TYPES.INCOME,
        });
        updatePayload.categoryId = data.categoryId;
      }

      if (data.amount !== undefined) {
        updatePayload.amount = normalizePositiveMoneyInput(data.amount);
      }

      if (data.date !== undefined) {
        updatePayload.date = data.date;
      }

      if (data.description !== undefined) {
        updatePayload.description = data.description;
      }

      const updated = await repository.updateIncomeByIdForUser({
        userId,
        id,
        data: updatePayload,
      });

      return mapTransaction(updated);
    },

    async deleteIncome({ userId, id }) {
      const existing = await repository.findIncomeByIdForUser({ userId, id });
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Income record not found.');
      }

      await repository.deleteIncomeByIdForUser({ userId, id });
    },
  };
}

export const transactionsService = createTransactionsService();
