import { z } from 'zod';
import {
  CATEGORY_TYPE_VALUES,
  OBLIGATION_FREQUENCY_VALUES,
  OBLIGATION_SOURCE_VALUES,
  OBLIGATION_STATUS_VALUES,
  RISK_INSIGHT_STATUS_VALUES,
  SCENARIO_RECURRENCE_TYPE_VALUES,
  SCENARIO_TYPE_VALUES,
} from '../constants/index.js';
import {
  dateOnlySchema,
  nonNegativeMoneyStringSchema,
  positiveMoneyStringSchema,
  signedMoneyStringSchema,
  uuidSchema,
} from './common.js';

export const foresightSettingsSchema = z
  .object({
    openingBalance: signedMoneyStringSchema.nullable().optional(),
    openingBalanceDate: dateOnlySchema.nullable().optional(),
    minimumReserve: nonNegativeMoneyStringSchema.nullable().optional(),
  })
  .strict();

export const projectionQuerySchema = z.object({
  startDate: dateOnlySchema.optional(),
  horizonDays: z.coerce.number().int().min(7).max(90).default(30),
  historyDays: z.coerce.number().int().min(7).max(90).default(28),
  monthlySavingsTarget: nonNegativeMoneyStringSchema.optional(),
});

export const createObligationSchema = z
  .object({
    merchant: z.string().trim().min(1, 'Name or merchant is required.').max(120),
    type: z.enum(CATEGORY_TYPE_VALUES).default('EXPENSE'),
    amount: positiveMoneyStringSchema,
    categoryId: uuidSchema.nullable().optional(),
    frequency: z.enum(OBLIGATION_FREQUENCY_VALUES).default('MONTHLY'),
    nextDueDate: dateOnlySchema,
    status: z.enum(OBLIGATION_STATUS_VALUES).default('CONFIRMED'),
    source: z.enum(OBLIGATION_SOURCE_VALUES).default('USER_CONFIRMED'),
    notes: z.string().trim().max(280).default(''),
  })
  .strict();

export const updateObligationSchema = z
  .object({
    merchant: z.string().trim().min(1).max(120).optional(),
    type: z.enum(CATEGORY_TYPE_VALUES).optional(),
    amount: positiveMoneyStringSchema.optional(),
    categoryId: uuidSchema.nullable().optional(),
    frequency: z.enum(OBLIGATION_FREQUENCY_VALUES).optional(),
    nextDueDate: dateOnlySchema.optional(),
    status: z.enum(OBLIGATION_STATUS_VALUES).optional(),
    source: z.enum(OBLIGATION_SOURCE_VALUES).optional(),
    notes: z.string().trim().max(280).optional(),
  })
  .strict()
  .refine((val) => Object.keys(val).length > 0, {
    message: 'At least one field must be provided for update.',
  });

export const obligationParamsSchema = z.object({
  id: uuidSchema,
});

export const scenarioInputSchema = z
  .object({
    scenarioId: uuidSchema.optional(),
    type: z.enum(SCENARIO_TYPE_VALUES).default('purchase'),
    description: z.string().trim().min(1, 'Description is required.').max(160),
    amount: nonNegativeMoneyStringSchema.default('0.00'),
    effectiveDate: dateOnlySchema.optional(),
    delayDays: z.coerce.number().int().min(0).max(90).default(0),
    categoryId: uuidSchema.nullable().optional(),
    recurrence: z
      .object({
        type: z.enum(SCENARIO_RECURRENCE_TYPE_VALUES).default('none'),
      })
      .default({ type: 'none' }),
    monthlySavingsIncrease: nonNegativeMoneyStringSchema.optional(),
    categoryReductionPercent: z.coerce.number().min(0).max(100).optional(),
    budgetLimitAdjustment: signedMoneyStringSchema.optional(),
    targetDate: dateOnlySchema.optional(),
    horizonDays: z.coerce.number().int().min(7).max(90).default(30),
    startDate: dateOnlySchema.optional(),
  })
  .strict();

export const riskRadarQuerySchema = z.object({
  asOfDate: dateOnlySchema.optional(),
  includeDismissed: z.coerce.boolean().default(false),
});

export const dismissInsightSchema = z
  .object({
    insightKey: z.string().trim().min(1).max(180),
    status: z.enum(RISK_INSIGHT_STATUS_VALUES).default('dismissed'),
    suppressDays: z.coerce.number().int().min(1).max(365).default(30),
  })
  .strict();
