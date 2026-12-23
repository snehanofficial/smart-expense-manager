import { z } from 'zod';
import { ERROR_CODES, PAGINATION_DEFAULTS } from '../constants/index.js';

export const DATE_ONLY_REGEX = /^\d{4}-\d{2}-\d{2}$/;
export const MONTH_KEY_REGEX = /^\d{4}-(0[1-9]|1[0-2])$/;
export const DECIMAL_MONEY_REGEX = /^(?!0+(?:\.0{1,2})?$)\d{1,12}(?:\.\d{1,2})?$/;
export const NON_NEGATIVE_DECIMAL_MONEY_REGEX = /^\d{1,12}(?:\.\d{1,2})?$/;
export const SIGNED_DECIMAL_MONEY_REGEX = /^-?\d{1,12}(?:\.\d{1,2})?$/;

export const uuidSchema = z.string().uuid('Must be a valid UUID.');

export const dateOnlySchema = z
  .string()
  .regex(DATE_ONLY_REGEX, 'Date must use YYYY-MM-DD format.')
  .refine((val) => {
    const [year, month, day] = val.split('-').map(Number);
    const parsed = new Date(Date.UTC(year, month - 1, day));
    return (
      parsed.getUTCFullYear() === year &&
      parsed.getUTCMonth() === month - 1 &&
      parsed.getUTCDate() === day
    );
  }, 'Date must be a valid calendar date.');

export const monthKeySchema = z.string().regex(MONTH_KEY_REGEX, 'Month must use YYYY-MM format.');

export const isoTimestampSchema = z.string().datetime({ offset: true });

export const positiveMoneyStringSchema = z
  .string()
  .trim()
  .regex(
    DECIMAL_MONEY_REGEX,
    'Amount must be a positive decimal string with up to 2 decimal places.'
  );

export const nonNegativeMoneyStringSchema = z
  .string()
  .trim()
  .regex(
    NON_NEGATIVE_DECIMAL_MONEY_REGEX,
    'Amount must be a non-negative decimal string with up to 2 decimal places.'
  );

export const signedMoneyStringSchema = z
  .string()
  .trim()
  .regex(
    SIGNED_DECIMAL_MONEY_REGEX,
    'Amount must be a valid decimal string with up to 2 decimal places.'
  );

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(PAGINATION_DEFAULTS.page),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(PAGINATION_DEFAULTS.maxLimit)
    .default(PAGINATION_DEFAULTS.limit),
});

export const paginationMetaSchema = z.object({
  page: z.number().int().min(1),
  limit: z.number().int().min(1),
  total: z.number().int().min(0),
  totalPages: z.number().int().min(0),
});

export const apiErrorDetailSchema = z.object({
  field: z.string().optional(),
  message: z.string(),
  code: z.string().optional(),
});

export const apiErrorResponseSchema = z.object({
  error: z.object({
    code: z.enum(Object.values(ERROR_CODES)),
    message: z.string(),
    details: z.array(apiErrorDetailSchema).default([]),
  }),
});

export function createSuccessResponseSchema(dataSchema, metaSchema = z.record(z.unknown())) {
  return z.object({
    data: dataSchema,
    meta: metaSchema.optional(),
  });
}

export const sortOrderSchema = z.enum(['asc', 'desc']).default('desc');
