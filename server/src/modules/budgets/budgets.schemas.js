import { z } from 'zod';
import {
  budgetMonthParamsSchema,
  budgetQuerySchema,
  categoryBudgetParamsSchema,
  monthKeySchema,
  positiveMoneyStringSchema,
  uuidSchema,
} from '@smart-expense-manager/contracts';

const strictCategoryBudgetItemSchema = z
  .object({
    categoryId: uuidSchema,
    amount: positiveMoneyStringSchema,
  })
  .strict();

export const validatedBudgetQuerySchema = budgetQuerySchema;
export const validatedBudgetMonthParamsSchema = budgetMonthParamsSchema;
export const validatedCategoryBudgetParamsSchema = categoryBudgetParamsSchema;

export const validatedUpsertMonthlyBudgetSchema = z
  .object({
    amount: positiveMoneyStringSchema,
    categoryBudgets: z
      .array(strictCategoryBudgetItemSchema)
      .superRefine((items, ctx) => {
        const seen = new Set();
        for (let i = 0; i < items.length; i += 1) {
          const id = items[i].categoryId;
          if (seen.has(id)) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              path: [i, 'categoryId'],
              message: 'Duplicate categoryId in categoryBudgets allocation list.',
            });
          }
          seen.add(id);
        }
      })
      .optional(),
  })
  .strict();

export const validatedUpsertCategoryBudgetBodySchema = z
  .object({
    amount: positiveMoneyStringSchema,
  })
  .strict();

export const budgetSnapshotInputSchema = z.object({
  userId: z.string().trim().min(1, 'userId is required.'),
  month: monthKeySchema.optional(),
  currency: z.string().trim().length(3).optional(),
});
