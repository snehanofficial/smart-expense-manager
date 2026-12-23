import { z } from 'zod';
import {
  SAVING_OPPORTUNITY_CONFIDENCE_VALUES,
  SAVING_OPPORTUNITY_FEEDBACK_VALUES,
  SAVING_OPPORTUNITY_GROUP_VALUES,
  SAVING_OPPORTUNITY_STATUS_VALUES,
  SAVING_OPPORTUNITY_TYPE_VALUES,
} from '../constants/index.js';
import {
  dateOnlySchema,
  isoTimestampSchema,
  monthKeySchema,
  nonNegativeMoneyStringSchema,
  signedMoneyStringSchema,
  uuidSchema,
} from './common.js';

export const savingOpportunityTypeSchema = z.enum(SAVING_OPPORTUNITY_TYPE_VALUES);
export const savingOpportunityGroupSchema = z.enum(SAVING_OPPORTUNITY_GROUP_VALUES);
export const savingOpportunityConfidenceSchema = z.enum(SAVING_OPPORTUNITY_CONFIDENCE_VALUES);
export const savingOpportunityStatusSchema = z.enum(SAVING_OPPORTUNITY_STATUS_VALUES);
export const savingOpportunityFeedbackSchema = z.enum(SAVING_OPPORTUNITY_FEEDBACK_VALUES);

export const savingOpportunitiesQuerySchema = z.object({
  month: monthKeySchema.optional(),
});

export const savingOpportunityParamsSchema = z.object({
  id: uuidSchema,
});

export const updateSavingOpportunitySchema = z
  .object({
    status: z.enum(['SUGGESTED', 'ACCEPTED', 'DISMISSED']).optional(),
    feedback: savingOpportunityFeedbackSchema.nullable().optional(),
  })
  .refine((data) => data.status !== undefined || data.feedback !== undefined, {
    message: 'Provide at least one field to update (status or feedback).',
  });

export const savingOpportunitySampleTransactionSchema = z.object({
  id: uuidSchema,
  date: dateOnlySchema,
  amount: nonNegativeMoneyStringSchema,
  description: z.string(),
});

export const savingOpportunityTrackingSchema = z.object({
  baselineMonth: monthKeySchema,
  comparisonMonth: monthKeySchema,
  baselineAmount: nonNegativeMoneyStringSchema,
  targetAmount: nonNegativeMoneyStringSchema,
  actualSpending: nonNegativeMoneyStringSchema,
  observedReduction: signedMoneyStringSchema,
  isCompletePeriod: z.boolean(),
  elapsedDays: z.number().int().min(1),
  totalDays: z.number().int().min(28).max(31),
  statusMessage: z.string(),
});

export const savingOpportunityGoalLinkSchema = z.object({
  id: uuidSchema,
  name: z.string(),
  targetAmount: nonNegativeMoneyStringSchema,
  savedAmount: nonNegativeMoneyStringSchema,
  remainingAmount: nonNegativeMoneyStringSchema,
  targetDate: dateOnlySchema,
});

export const savingOpportunitySchema = z.object({
  id: uuidSchema,
  opportunityKey: z.string(),
  type: savingOpportunityTypeSchema,
  group: savingOpportunityGroupSchema,
  title: z.string(),
  explanation: z.string(),
  suggestedAction: z.string(),
  whyThisRecommendation: z.string(),
  categoryId: uuidSchema.nullable(),
  categoryName: z.string().nullable(),
  period: monthKeySchema,
  currentSpending: nonNegativeMoneyStringSchema,
  targetSpending: nonNegativeMoneyStringSchema,
  suggestedReductionAmount: nonNegativeMoneyStringSchema,
  suggestedReductionPercent: z.number().int().min(0).max(100),
  estimatedMonthlySavings: nonNegativeMoneyStringSchema,
  estimatedAnnualSavings: nonNegativeMoneyStringSchema,
  includedInTotal: z.boolean(),
  overlapReason: z.string().nullable(),
  calculationMethodology: z.string(),
  confidence: savingOpportunityConfidenceSchema,
  confidenceLabel: z.string(),
  evidenceSummary: z.string(),
  transactionCount: z.number().int().min(0),
  previousMonthSpending: nonNegativeMoneyStringSchema.nullable(),
  monthOverMonthChangePercent: signedMoneyStringSchema.nullable(),
  sampleTransactions: z.array(savingOpportunitySampleTransactionSchema),
  relatedSavingsGoal: savingOpportunityGoalLinkSchema.nullable(),
  status: savingOpportunityStatusSchema,
  feedback: savingOpportunityFeedbackSchema.nullable(),
  tracking: savingOpportunityTrackingSchema.nullable(),
  acceptedAt: isoTimestampSchema.nullable(),
  dismissedAt: isoTimestampSchema.nullable(),
  achievedAt: isoTimestampSchema.nullable(),
});
