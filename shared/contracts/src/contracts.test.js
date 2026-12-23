import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CURRENCY,
  DEFAULT_TIMEZONE,
  createExpenseSchema,
  createSavingsContributionSchema,
  createSavingsGoalSchema,
  dateOnlySchema,
  monthKeySchema,
  positiveMoneyStringSchema,
  upsertMonthlyBudgetSchema,
} from '../src/index.js';

describe('shared contracts', () => {
  it('uses agreed application defaults', () => {
    expect(DEFAULT_TIMEZONE).toBe('Asia/Kolkata');
    expect(DEFAULT_CURRENCY).toBe('INR');
  });

  it('accepts valid positive money decimal strings and rejects invalid values', () => {
    expect(positiveMoneyStringSchema.parse('1250.50')).toBe('1250.50');
    expect(positiveMoneyStringSchema.parse('42')).toBe('42');
    expect(positiveMoneyStringSchema.safeParse('0').success).toBe(false);
    expect(positiveMoneyStringSchema.safeParse('-10.00').success).toBe(false);
    expect(positiveMoneyStringSchema.safeParse('10.123').success).toBe(false);
    expect(positiveMoneyStringSchema.safeParse(10.5).success).toBe(false);
  });

  it('validates calendar date-only and month keys', () => {
    expect(dateOnlySchema.parse('2026-12-23')).toBe('2026-12-23');
    expect(dateOnlySchema.safeParse('2026-02-30').success).toBe(false);
    expect(monthKeySchema.parse('2026-12')).toBe('2026-12');
    expect(monthKeySchema.safeParse('2026-13').success).toBe(false);
  });

  it('validates expense creation payloads', () => {
    const valid = createExpenseSchema.safeParse({
      categoryId: '11111111-1111-4111-8111-111111111111',
      amount: '245.00',
      date: '2026-12-23',
      description: 'Lunch at canteen',
    });
    expect(valid.success).toBe(true);
  });

  it('validates monthly budget payloads with optional category allocations', () => {
    const valid = upsertMonthlyBudgetSchema.safeParse({
      amount: '15000.00',
      categoryBudgets: [
        {
          categoryId: '11111111-1111-4111-8111-111111111111',
          amount: '5000.00',
        },
      ],
    });
    expect(valid.success).toBe(true);
  });

  it('validates savings goal and contribution payloads', () => {
    expect(
      createSavingsGoalSchema.safeParse({
        name: 'Buy a laptop',
        category: 'ELECTRONICS',
        targetAmount: '30000.00',
        initialSavedAmount: '6000.00',
        startDate: '2026-12-23',
        targetDate: '2027-06-23',
      }).success
    ).toBe(true);

    // targetDate <= startDate rejected
    expect(
      createSavingsGoalSchema.safeParse({
        name: 'Bad dates',
        category: 'OTHER',
        targetAmount: '1000.00',
        startDate: '2026-12-23',
        targetDate: '2026-12-23',
      }).success
    ).toBe(false);

    // initialSavedAmount > targetAmount rejected
    expect(
      createSavingsGoalSchema.safeParse({
        name: 'Over initial',
        category: 'PERSONAL',
        targetAmount: '1000.00',
        initialSavedAmount: '1500.00',
        startDate: '2026-12-23',
        targetDate: '2027-01-23',
      }).success
    ).toBe(false);

    expect(
      createSavingsContributionSchema.safeParse({
        amount: '500.00',
        contributionDate: '2026-12-23',
        note: 'Monthly saving',
      }).success
    ).toBe(true);
  });
});
