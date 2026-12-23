import { DEFAULT_CURRENCY, DEFAULT_TIMEZONE, ERROR_CODES } from '@smart-expense-manager/contracts';
import { AppError } from '../../utils/app-error.js';
import { resolveMonthlyRange, resolveWeeklyRange } from '../../utils/dates.js';
import {
  computePercentageString,
  dividePaiseHalfUp,
  formatPaiseToMoney,
} from '../../utils/money.js';

export function createAnalyticsService({ transactionReader }) {
  if (!transactionReader) {
    throw new Error('createAnalyticsService requires a transactionReader implementation.');
  }

  return {
    async getExpenseAnalytics({
      userId,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      period = 'monthly',
      month,
      weekStart,
      now = new Date(),
    }) {
      if (period === 'monthly' && weekStart) {
        throw new AppError(
          400,
          ERROR_CODES.VALIDATION_ERROR,
          'The request contains invalid data.',
          [
            {
              field: 'query.weekStart',
              message: 'weekStart is only supported when period is weekly.',
            },
          ]
        );
      }

      if (period === 'weekly' && month) {
        throw new AppError(
          400,
          ERROR_CODES.VALIDATION_ERROR,
          'The request contains invalid data.',
          [
            {
              field: 'query.month',
              message: 'month is only supported when period is monthly.',
            },
          ]
        );
      }

      const effectiveTimezone = timezone || DEFAULT_TIMEZONE;
      const effectiveCurrency = currency || DEFAULT_CURRENCY;

      const resolved =
        period === 'weekly'
          ? resolveWeeklyRange(weekStart, effectiveTimezone, now)
          : resolveMonthlyRange(month, effectiveTimezone, now);

      const [currentAggregates, previousTotalPaise] = await Promise.all([
        transactionReader.getExpenseAggregatesForRange({
          userId,
          from: resolved.from,
          to: resolved.to,
        }),
        transactionReader.getExpenseTotalForRange({
          userId,
          from: resolved.previousFrom,
          to: resolved.previousTo,
        }),
      ]);

      const totalPaise = currentAggregates.totalPaise ?? 0n;
      const avgDailyPaise = dividePaiseHalfUp(totalPaise, resolved.days.length);

      const sortedCategories = (currentAggregates.byCategory ?? []).toSorted((a, b) => {
        if (b.totalPaise > a.totalPaise) return 1;
        if (b.totalPaise < a.totalPaise) return -1;
        return a.categoryName.localeCompare(b.categoryName);
      });

      const categories = sortedCategories.map((cat) => ({
        categoryId: cat.categoryId,
        categoryName: cat.categoryName,
        total: formatPaiseToMoney(cat.totalPaise),
        percentage: computePercentageString(cat.totalPaise, totalPaise),
        transactionCount: cat.transactionCount,
      }));

      const dateTotals = new Map();
      for (const entry of currentAggregates.byDate ?? []) {
        const existing = dateTotals.get(entry.date) ?? 0n;
        dateTotals.set(entry.date, existing + entry.totalPaise);
      }

      const series = resolved.days.map((day) => ({
        label: day.label,
        date: day.date,
        total: formatPaiseToMoney(dateTotals.get(day.date) ?? 0n),
      }));

      return {
        period,
        range: {
          from: resolved.from,
          to: resolved.to,
        },
        currency: effectiveCurrency,
        timezone: effectiveTimezone,
        totalExpense: formatPaiseToMoney(totalPaise),
        averageDailyExpense: formatPaiseToMoney(avgDailyPaise),
        highestCategory: categories[0] ?? null,
        previousPeriodTotal: formatPaiseToMoney(previousTotalPaise ?? 0n),
        categories,
        series,
      };
    },
  };
}
