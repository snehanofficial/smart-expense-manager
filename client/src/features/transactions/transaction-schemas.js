import { z } from 'zod';
import {
  dateOnlySchema,
  positiveMoneyStringSchema,
  uuidSchema,
} from '@smart-expense-manager/contracts';

export const transactionFormSchema = z.object({
  categoryId: uuidSchema.min(1, 'Please select a category.'),
  amount: positiveMoneyStringSchema,
  date: dateOnlySchema,
  description: z
    .string()
    .trim()
    .max(280, 'Description must be 280 characters or fewer.')
    .default(''),
});
