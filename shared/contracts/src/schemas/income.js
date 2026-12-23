import { z } from 'zod';
import {
  dateOnlySchema,
  isoTimestampSchema,
  paginationQuerySchema,
  positiveMoneyStringSchema,
  sortOrderSchema,
  uuidSchema,
} from './common.js';

export const createIncomeSchema = z.object({
  categoryId: uuidSchema,
  amount: positiveMoneyStringSchema,
  date: dateOnlySchema,
  description: z.string().trim().max(280).optional().default(''),
});

export const updateIncomeSchema = z
  .object({
    categoryId: uuidSchema.optional(),
    amount: positiveMoneyStringSchema.optional(),
    date: dateOnlySchema.optional(),
    description: z.string().trim().max(280).optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: 'At least one field must be provided for update.',
  });

export const incomeListQuerySchema = paginationQuerySchema.extend({
  from: dateOnlySchema.optional(),
  to: dateOnlySchema.optional(),
  month: z
    .string()
    .regex(/^\d{4}-(0[1-9]|1[0-2])$/)
    .optional(),
  categoryId: uuidSchema.optional(),
  search: z.string().trim().max(120).optional(),
  sortBy: z.enum(['date', 'amount', 'createdAt']).default('date'),
  sortOrder: sortOrderSchema,
});

export const incomeParamsSchema = z.object({
  id: uuidSchema,
});

export const incomeSchema = z.object({
  id: uuidSchema,
  userId: z.string(),
  categoryId: uuidSchema,
  categoryName: z.string().optional(),
  amount: positiveMoneyStringSchema,
  date: dateOnlySchema,
  description: z.string(),
  createdAt: isoTimestampSchema,
  updatedAt: isoTimestampSchema,
});
