import { z } from 'zod';
import { SAVINGS_GOAL_CATEGORY_VALUES, SAVINGS_GOAL_STATUS_VALUES } from '../constants/index.js';
import {
  dateOnlySchema,
  isoTimestampSchema,
  nonNegativeMoneyStringSchema,
  paginationQuerySchema,
  positiveMoneyStringSchema,
  uuidSchema,
} from './common.js';

function moneyStringToMinorUnits(value) {
  const [whole, fraction = ''] = String(value).trim().split('.');
  return BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0'));
}

export const savingsGoalCategorySchema = z.enum(SAVINGS_GOAL_CATEGORY_VALUES);
export const savingsGoalStatusSchema = z.enum(SAVINGS_GOAL_STATUS_VALUES);

export const savingsGoalParamsSchema = z.object({
  id: uuidSchema,
});

export const savingsContributionParamsSchema = z.object({
  id: uuidSchema,
  contributionId: uuidSchema,
});

export const createSavingsGoalSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, 'Goal name is required.')
      .max(120, 'Goal name must be 120 characters or fewer.'),
    description: z
      .string()
      .trim()
      .max(500, 'Description must be 500 characters or fewer.')
      .optional()
      .default(''),
    category: savingsGoalCategorySchema,
    targetAmount: positiveMoneyStringSchema,
    initialSavedAmount: nonNegativeMoneyStringSchema.optional(),
    startDate: dateOnlySchema,
    targetDate: dateOnlySchema,
  })
  .superRefine((data, ctx) => {
    if (data.targetDate <= data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['targetDate'],
        message: 'Target date must be after start date.',
      });
    }

    if (data.initialSavedAmount !== undefined && data.initialSavedAmount !== '') {
      try {
        const initialMinor = moneyStringToMinorUnits(data.initialSavedAmount);
        const targetMinor = moneyStringToMinorUnits(data.targetAmount);
        if (initialMinor > targetMinor) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['initialSavedAmount'],
            message: 'Initial saved amount cannot exceed target amount.',
          });
        }
      } catch {
        // Regex validation already emits an error for malformed decimal strings.
      }
    }
  });

export const updateSavingsGoalSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, 'Goal name is required.')
      .max(120, 'Goal name must be 120 characters or fewer.')
      .optional(),
    description: z
      .string()
      .trim()
      .max(500, 'Description must be 500 characters or fewer.')
      .optional(),
    category: savingsGoalCategorySchema.optional(),
    targetAmount: positiveMoneyStringSchema.optional(),
    targetDate: dateOnlySchema.optional(),
  })
  .refine(
    (data) =>
      data.name !== undefined ||
      data.description !== undefined ||
      data.category !== undefined ||
      data.targetAmount !== undefined ||
      data.targetDate !== undefined,
    { message: 'At least one field must be provided to update a savings goal.' }
  );

export const updateSavingsGoalStatusSchema = z.object({
  action: z.enum(['pause', 'resume', 'cancel']),
});

export const listSavingsGoalsQuerySchema = paginationQuerySchema.extend({
  status: savingsGoalStatusSchema.optional(),
  category: savingsGoalCategorySchema.optional(),
});

export const createSavingsContributionSchema = z.object({
  amount: positiveMoneyStringSchema,
  contributionDate: dateOnlySchema,
  note: z.string().trim().max(280, 'Note must be 280 characters or fewer.').optional().default(''),
});

export const updateSavingsContributionSchema = z
  .object({
    amount: positiveMoneyStringSchema.optional(),
    contributionDate: dateOnlySchema.optional(),
    note: z.string().trim().max(280, 'Note must be 280 characters or fewer.').optional(),
  })
  .refine(
    (data) =>
      data.amount !== undefined || data.contributionDate !== undefined || data.note !== undefined,
    { message: 'At least one field must be provided to update a contribution.' }
  );

export const listSavingsContributionsQuerySchema = paginationQuerySchema;

export const savingsContributionSchema = z.object({
  id: uuidSchema,
  savingsGoalId: uuidSchema,
  amount: positiveMoneyStringSchema,
  contributionDate: dateOnlySchema,
  note: z.string(),
  createdAt: isoTimestampSchema,
  updatedAt: isoTimestampSchema,
});

export const savingsGoalInsightsSchema = z.object({
  savedAmount: nonNegativeMoneyStringSchema,
  progressSinceLastMonth: nonNegativeMoneyStringSchema,
  completionPercent: nonNegativeMoneyStringSchema,
  requiredMonthlyAmount: nonNegativeMoneyStringSchema.nullable(),
  onTrack: z.boolean().nullable(),
  estimatedCompletionDate: dateOnlySchema.nullable(),
  estimatedCompletionIsEstimate: z.literal(true),
  summaryMessage: z.string(),
});

export const savingsGoalCalculationsSchema = z.object({
  savedAmount: nonNegativeMoneyStringSchema,
  remainingAmount: nonNegativeMoneyStringSchema,
  progressPercent: nonNegativeMoneyStringSchema,
  daysRemaining: z.number().int().min(0),
  isOverdue: z.boolean(),
  requiredDailyAmount: nonNegativeMoneyStringSchema.nullable(),
  requiredWeeklyAmount: nonNegativeMoneyStringSchema.nullable(),
  requiredMonthlyAmount: nonNegativeMoneyStringSchema.nullable(),
  calculationBasis: z.literal('calendar_estimate'),
});

export const savingsGoalSchema = z.object({
  id: uuidSchema,
  userId: z.string(),
  name: z.string(),
  description: z.string(),
  category: savingsGoalCategorySchema,
  targetAmount: positiveMoneyStringSchema,
  startDate: dateOnlySchema,
  targetDate: dateOnlySchema,
  status: savingsGoalStatusSchema,
  savedAmount: nonNegativeMoneyStringSchema,
  remainingAmount: nonNegativeMoneyStringSchema,
  progressPercent: nonNegativeMoneyStringSchema,
  daysRemaining: z.number().int().min(0),
  isOverdue: z.boolean(),
  requiredDailyAmount: nonNegativeMoneyStringSchema.nullable(),
  requiredWeeklyAmount: nonNegativeMoneyStringSchema.nullable(),
  requiredMonthlyAmount: nonNegativeMoneyStringSchema.nullable(),
  contributionCount: z.number().int().min(0),
  insights: savingsGoalInsightsSchema,
  createdAt: isoTimestampSchema,
  updatedAt: isoTimestampSchema,
});
