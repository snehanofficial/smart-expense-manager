import { z } from 'zod';
import { CAPTURE_SOURCE_VALUES, CATEGORY_TYPE_VALUES } from '../constants/index.js';
import { dateOnlySchema, positiveMoneyStringSchema, uuidSchema } from './common.js';

export const merchantPreferenceSchema = z
  .object({
    merchant: z.string().trim().min(1, 'Merchant name is required.').max(120),
    categoryId: uuidSchema,
    categoryType: z.enum(CATEGORY_TYPE_VALUES).default('EXPENSE'),
  })
  .strict();

export const importRowSchema = z
  .object({
    type: z.enum(CATEGORY_TYPE_VALUES),
    categoryId: uuidSchema,
    amount: positiveMoneyStringSchema,
    date: dateOnlySchema,
    description: z.string().trim().max(280).default(''),
    originalDescription: z.string().trim().max(280).optional(),
    merchant: z.string().trim().max(120).nullable().optional(),
  })
  .strict();

export const commitImportBatchSchema = z
  .object({
    source: z.enum(CAPTURE_SOURCE_VALUES),
    filename: z.string().trim().max(200).nullable().optional(),
    fingerprint: z.string().trim().min(8).max(128),
    rows: z.array(importRowSchema).min(1, 'At least one transaction row is required.').max(500),
    merchantPreferences: z.array(merchantPreferenceSchema).max(100).optional(),
  })
  .strict();

export const importBatchParamsSchema = z.object({
  id: uuidSchema,
});

export const checkDuplicatesSchema = z
  .object({
    candidates: z
      .array(
        z.object({
          clientRowId: z.string().min(1).max(64),
          type: z.enum(CATEGORY_TYPE_VALUES),
          amount: positiveMoneyStringSchema,
          date: dateOnlySchema,
          description: z.string().max(280).default(''),
        })
      )
      .min(1)
      .max(500),
  })
  .strict();
