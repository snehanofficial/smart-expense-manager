import {
  CATEGORY_TYPES,
  DEFAULT_CURRENCY,
  DEFAULT_TIMEZONE,
  ERROR_CODES,
} from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import {
  formatMinorToMoney,
  getMonthDateRange,
  parsePositiveMoneyToMinor,
  transactionsReadService as defaultTransactionsReadService,
} from '../transactions/index.js';
import {
  computeBudgetStatus,
  computeRemainingMoney,
  computeUtilizationPercent,
  decimalToMinor,
} from './budgets.calc.js';
import { budgetsRepository as defaultRepository } from './budgets.repository.js';
import { budgetSnapshotInputSchema } from './budgets.schemas.js';

export function getCurrentMonthKey(timezone = DEFAULT_TIMEZONE, now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
  }).formatToParts(now);

  const year = parts.find((part) => part.type === 'year')?.value;
  const month = parts.find((part) => part.type === 'month')?.value;
  return `${year}-${month}`;
}

function normalizePositiveAmount(amount) {
  return formatMinorToMoney(parsePositiveMoneyToMinor(amount));
}

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].toSorted();
}

export function createBudgetsService(options = {}) {
  const {
    repository = defaultRepository,
    transactionsReadService = defaultTransactionsReadService,
    recalculateForFinancialChange = null,
    defaultTimezone = DEFAULT_TIMEZONE,
    defaultCurrency = DEFAULT_CURRENCY,
  } = options;

  async function notifyBudgetChange(payload) {
    if (typeof recalculateForFinancialChange !== 'function') {
      return;
    }

    try {
      await recalculateForFinancialChange(payload);
    } catch {
      // Notification recalculation hook failures are owned by the integration listener
      // and must not roll back an already committed budget mutation.
    }
  }

  async function getAccessibleExpenseCategoryMap(userId) {
    const categories = await transactionsReadService.getCategoryMetadata({
      userId,
      type: CATEGORY_TYPES.EXPENSE,
    });
    return new Map(categories.map((category) => [category.id, category]));
  }

  async function assertValidExpenseCategories(userId, categoryIds) {
    if (!categoryIds.length) return;
    const categoryMap = await getAccessibleExpenseCategoryMap(userId);

    for (const categoryId of categoryIds) {
      if (!categoryMap.has(categoryId)) {
        throw new AppError(
          400,
          ERROR_CODES.VALIDATION_ERROR,
          'Category does not exist, is not accessible, or is not an expense category.',
          [{ field: 'categoryId', message: 'Select a valid expense category.' }]
        );
      }
    }
  }

  async function buildBudgetSnapshot({ userId, month, currency }) {
    const effectiveMonth = month || getCurrentMonthKey(defaultTimezone);
    const effectiveCurrency = currency || defaultCurrency;
    const { from, to } = getMonthDateRange(effectiveMonth);

    const [monthlyBudget, expenseTotals, spentByCategory, expenseCategoryMap] = await Promise.all([
      repository.findMonthlyBudgetByMonth({ userId, month: effectiveMonth }),
      transactionsReadService.getExpenseTotals({ userId, from, to }),
      transactionsReadService.getExpenseTotalsByCategory({ userId, from, to }),
      getAccessibleExpenseCategoryMap(userId),
    ]);

    const totalSpentMinor = decimalToMinor(expenseTotals.total);
    const overallLimitMinor = monthlyBudget ? decimalToMinor(monthlyBudget.amount) : null;

    const spentMap = new Map(
      spentByCategory.categories.map((entry) => [entry.categoryId, decimalToMinor(entry.total)])
    );

    const categoryAllocations = monthlyBudget?.categoryBudgets ?? [];
    let allocatedTotalMinor = 0n;

    const categories = categoryAllocations
      .map((allocation) => {
        const limitMinor = decimalToMinor(allocation.amount);
        const spentMinor = spentMap.get(allocation.categoryId) ?? 0n;
        allocatedTotalMinor += limitMinor;

        const categoryName =
          expenseCategoryMap.get(allocation.categoryId)?.name ??
          spentByCategory.categories.find((entry) => entry.categoryId === allocation.categoryId)
            ?.categoryName ??
          'Unknown';

        return {
          id: allocation.id,
          categoryId: allocation.categoryId,
          categoryName,
          limit: formatMinorToMoney(limitMinor),
          spent: formatMinorToMoney(spentMinor),
          remaining: computeRemainingMoney(limitMinor, spentMinor),
          utilizationPercent: computeUtilizationPercent(spentMinor, limitMinor) ?? '0.00',
          status: computeBudgetStatus(spentMinor, limitMinor),
        };
      })
      .toSorted((a, b) => a.categoryName.localeCompare(b.categoryName));

    return {
      month: effectiveMonth,
      currency: effectiveCurrency,
      overallLimit: overallLimitMinor !== null ? formatMinorToMoney(overallLimitMinor) : null,
      totalSpent: formatMinorToMoney(totalSpentMinor),
      remaining:
        overallLimitMinor !== null
          ? computeRemainingMoney(overallLimitMinor, totalSpentMinor)
          : null,
      utilizationPercent:
        overallLimitMinor !== null
          ? computeUtilizationPercent(totalSpentMinor, overallLimitMinor)
          : null,
      status: computeBudgetStatus(totalSpentMinor, overallLimitMinor),
      allocatedTotal: formatMinorToMoney(allocatedTotalMinor),
      allocationExceedsOverall:
        overallLimitMinor !== null && allocatedTotalMinor > overallLimitMinor,
      categories,
    };
  }

  return {
    async getBudgetSnapshot(input) {
      const parsed = budgetSnapshotInputSchema.safeParse(input);
      if (!parsed.success) {
        throw new AppError(
          400,
          ERROR_CODES.VALIDATION_ERROR,
          'Invalid budget snapshot input.',
          parsed.error.issues.map((issue) => ({
            field: issue.path.join('.') || 'input',
            message: issue.message,
          }))
        );
      }

      return buildBudgetSnapshot(parsed.data);
    },

    async getMonthlyBudgetSummary({ userId, month, currency }) {
      return buildBudgetSnapshot({ userId, month, currency });
    },

    async upsertMonthlyBudget({ userId, month, data, currency }) {
      const normalizedAmount = normalizePositiveAmount(data.amount);
      const rawAllocations = data.categoryBudgets;

      let normalizedAllocations;
      if (Array.isArray(rawAllocations)) {
        const categoryIds = rawAllocations.map((item) => item.categoryId);
        await assertValidExpenseCategories(userId, categoryIds);
        normalizedAllocations = rawAllocations.map((item) => ({
          categoryId: item.categoryId,
          amount: normalizePositiveAmount(item.amount),
        }));
      }

      const previous = await repository.findMonthlyBudgetByMonth({ userId, month });

      await repository.upsertMonthlyBudgetWithAllocations({
        userId,
        month,
        amount: normalizedAmount,
        categoryBudgets: normalizedAllocations,
      });

      const affectedCategoryIds = uniqueSorted([
        ...(previous?.categoryBudgets?.map((item) => item.categoryId) ?? []),
        ...(normalizedAllocations?.map((item) => item.categoryId) ?? []),
      ]);

      await notifyBudgetChange({
        userId,
        affectedMonths: [month],
        affectedCategoryIds,
        reason: 'MONTHLY_BUDGET_UPSERTED',
      });

      return buildBudgetSnapshot({ userId, month, currency });
    },

    async upsertCategoryBudget({ userId, month, categoryId, data, currency }) {
      await assertValidExpenseCategories(userId, [categoryId]);

      const monthlyBudget = await repository.findMonthlyBudgetByMonth({ userId, month });
      if (!monthlyBudget) {
        throw new AppError(
          404,
          ERROR_CODES.NOT_FOUND,
          'Set an overall monthly budget for this month before adding category allocations.'
        );
      }

      const normalizedAmount = normalizePositiveAmount(data.amount);
      await repository.upsertCategoryBudget({
        userId,
        monthlyBudgetId: monthlyBudget.id,
        categoryId,
        amount: normalizedAmount,
      });

      await notifyBudgetChange({
        userId,
        affectedMonths: [month],
        affectedCategoryIds: [categoryId],
        reason: 'CATEGORY_BUDGET_UPSERTED',
      });

      return buildBudgetSnapshot({ userId, month, currency });
    },

    async deleteCategoryBudget({ userId, month, categoryId }) {
      const monthlyBudget = await repository.findMonthlyBudgetByMonth({ userId, month });
      if (!monthlyBudget) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Category budget not found.');
      }

      const deletedCount = await repository.deleteCategoryBudget({
        userId,
        monthlyBudgetId: monthlyBudget.id,
        categoryId,
      });

      if (deletedCount === 0) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Category budget not found.');
      }

      await notifyBudgetChange({
        userId,
        affectedMonths: [month],
        affectedCategoryIds: [categoryId],
        reason: 'CATEGORY_BUDGET_DELETED',
      });
    },
  };
}

export const budgetsService = createBudgetsService();
export const getBudgetSnapshot = (input) => budgetsService.getBudgetSnapshot(input);
