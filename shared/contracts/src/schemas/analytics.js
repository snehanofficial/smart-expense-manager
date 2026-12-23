import { z } from 'zod';
import {
  dateOnlySchema,
  monthKeySchema,
  nonNegativeMoneyStringSchema,
  signedMoneyStringSchema,
  uuidSchema,
} from './common.js';

export const analyticsQuerySchema = z.object({
  period: z.enum(['weekly', 'monthly']).default('monthly'),
  month: monthKeySchema.optional(),
  weekStart: dateOnlySchema.optional(),
});

export const categoryBreakdownItemSchema = z.object({
  categoryId: uuidSchema,
  categoryName: z.string(),
  total: nonNegativeMoneyStringSchema,
  percentage: z.string(),
  transactionCount: z.number().int().min(0),
});

export const expenseAnalyticsBucketSchema = z.object({
  label: z.string(),
  date: dateOnlySchema,
  total: nonNegativeMoneyStringSchema,
});

export const expenseAnalyticsSchema = z.object({
  period: z.enum(['weekly', 'monthly']),
  range: z.object({
    from: dateOnlySchema,
    to: dateOnlySchema,
  }),
  currency: z.string().length(3),
  timezone: z.string(),
  totalExpense: nonNegativeMoneyStringSchema,
  averageDailyExpense: nonNegativeMoneyStringSchema,
  highestCategory: categoryBreakdownItemSchema.nullable(),
  previousPeriodTotal: nonNegativeMoneyStringSchema.nullable(),
  categories: z.array(categoryBreakdownItemSchema),
  series: z.array(expenseAnalyticsBucketSchema),
});

export const dashboardQuerySchema = z.object({
  month: monthKeySchema.optional(),
});

export const dashboardSummarySchema = z.object({
  month: monthKeySchema,
  range: z.object({
    from: dateOnlySchema,
    to: dateOnlySchema,
  }),
  currency: z.string().length(3),
  timezone: z.string(),
  incomeTotal: nonNegativeMoneyStringSchema,
  expenseTotal: nonNegativeMoneyStringSchema,
  balance: signedMoneyStringSchema,
  savings: signedMoneyStringSchema,
  budgetStatus: z.enum(['unset', 'normal', 'warning', 'danger']),
  budgetUtilizationPercent: z.string().nullable(),
  unreadNotificationCount: z.number().int().min(0),
});
