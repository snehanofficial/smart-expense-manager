import { z } from 'zod';
import {
  monthKeySchema,
  nonNegativeMoneyStringSchema,
  positiveMoneyStringSchema,
  signedMoneyStringSchema,
  uuidSchema,
} from './common.js';

export const budgetQuerySchema = z.object({
  month: monthKeySchema.optional(),
});

export const budgetMonthParamsSchema = z.object({
  month: monthKeySchema,
});

export const categoryBudgetParamsSchema = z.object({
  month: monthKeySchema,
  categoryId: uuidSchema,
});

export const upsertCategoryBudgetInputSchema = z.object({
  categoryId: uuidSchema,
  amount: positiveMoneyStringSchema,
});

export const upsertMonthlyBudgetSchema = z.object({
  amount: positiveMoneyStringSchema,
  categoryBudgets: z.array(upsertCategoryBudgetInputSchema).optional(),
});

export const upsertCategoryBudgetBodySchema = z.object({
  amount: positiveMoneyStringSchema,
});

export const categoryBudgetSummarySchema = z.object({
  id: uuidSchema.optional(),
  categoryId: uuidSchema,
  categoryName: z.string(),
  limit: nonNegativeMoneyStringSchema,
  spent: nonNegativeMoneyStringSchema,
  remaining: signedMoneyStringSchema,
  utilizationPercent: z.string(),
  status: z.enum(['normal', 'warning', 'danger']),
});

export const budgetSummarySchema = z.object({
  month: monthKeySchema,
  currency: z.string().length(3),
  overallLimit: nonNegativeMoneyStringSchema.nullable(),
  totalSpent: nonNegativeMoneyStringSchema,
  remaining: signedMoneyStringSchema.nullable(),
  utilizationPercent: z.string().nullable(),
  status: z.enum(['unset', 'normal', 'warning', 'danger']),
  allocatedTotal: nonNegativeMoneyStringSchema,
  allocationExceedsOverall: z.boolean(),
  categories: z.array(categoryBudgetSummarySchema),
});
