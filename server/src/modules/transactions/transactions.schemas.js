import { z } from 'zod';
import {
  categoryQuerySchema,
  categoryTypeSchema,
  createExpenseSchema,
  createIncomeSchema,
  dateOnlySchema,
  expenseListQuerySchema,
  expenseParamsSchema,
  incomeListQuerySchema,
  incomeParamsSchema,
  positiveMoneyStringSchema,
  uuidSchema,
} from '@smart-expense-manager/contracts';
import { resolveEffectiveDateRange } from './transactions.dates.js';

function validateDateRange(query, ctx) {
  if (query.from && query.to && query.from > query.to) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['from'],
      message: 'Start date (from) cannot be after end date (to).',
    });
  }

  if (query.month && (query.from || query.to)) {
    const effective = resolveEffectiveDateRange(query);
    if (effective.from && effective.to && effective.from > effective.to) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['month'],
        message: 'Selected date range does not overlap with the specified month.',
      });
    }
  }
}

const strictUpdateFieldsSchema = z
  .object({
    categoryId: uuidSchema.optional(),
    amount: positiveMoneyStringSchema.optional(),
    date: dateOnlySchema.optional(),
    description: z.string().trim().max(280).optional(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: 'At least one field must be provided for update.',
  });

export const validatedCreateExpenseSchema = createExpenseSchema.strict();
export const validatedUpdateExpenseSchema = strictUpdateFieldsSchema;
export const validatedExpenseListQuerySchema =
  expenseListQuerySchema.superRefine(validateDateRange);
export const validatedExpenseParamsSchema = expenseParamsSchema;

export const validatedCreateIncomeSchema = createIncomeSchema.strict();
export const validatedUpdateIncomeSchema = strictUpdateFieldsSchema;
export const validatedIncomeListQuerySchema = incomeListQuerySchema.superRefine(validateDateRange);
export const validatedIncomeParamsSchema = incomeParamsSchema;

export const validatedCategoryQuerySchema = categoryQuerySchema;

export const transactionOwnerIdSchema = z.string().trim().min(1, 'userId is required.');

export const totalsRangeQuerySchema = z
  .object({
    userId: transactionOwnerIdSchema,
    from: dateOnlySchema,
    to: dateOnlySchema,
  })
  .superRefine((value, ctx) => {
    if (value.from > value.to) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['from'],
        message: 'Start date (from) cannot be after end date (to).',
      });
    }
  });

export const groupedByPeriodQuerySchema = totalsRangeQuerySchema.and(
  z.object({
    groupBy: z.enum(['day', 'week', 'month']).default('day'),
  })
);

export const recentTransactionsQuerySchema = z.object({
  userId: transactionOwnerIdSchema,
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const categoryMetadataQuerySchema = z.object({
  userId: transactionOwnerIdSchema,
  type: categoryTypeSchema.optional(),
});
