import { z } from 'zod';
import { CATEGORY_TYPE_VALUES } from '../constants/index.js';
import { isoTimestampSchema, uuidSchema } from './common.js';

export const categoryTypeSchema = z.enum(CATEGORY_TYPE_VALUES);

export const categoryQuerySchema = z.object({
  type: categoryTypeSchema.optional(),
});

export const categorySchema = z.object({
  id: uuidSchema,
  userId: z.string().nullable(),
  name: z.string().min(1).max(80),
  type: categoryTypeSchema,
  isDefault: z.boolean(),
  createdAt: isoTimestampSchema,
});
