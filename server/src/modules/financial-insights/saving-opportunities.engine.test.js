import { describe, expect, it } from 'vitest';
import {
  SAVING_OPPORTUNITY_CONFIDENCE,
  SAVING_OPPORTUNITY_GROUPS,
  SAVING_OPPORTUNITY_TYPES,
} from '@smart-expense-manager/contracts';
import {
  applyPercentagePaise,
  computeSignedChangePercent,
  evaluateOpportunityTracking,
  generateSavingOpportunities,
} from './saving-opportunities.engine.js';

function makeExpense(overrides = {}) {
  return {
    id: overrides.id ?? '00000000-0000-4000-8000-000000000001',
    categoryId: overrides.categoryId ?? '11111111-1111-4111-8111-111111111111',
    categoryName: overrides.categoryName ?? 'Food',
    amount: overrides.amount ?? '400.00',
    date: overrides.date ?? '2026-12-10',
    description: overrides.description ?? 'Expense',
  };
}

describe('saving-opportunities.engine', () => {
  describe('money helpers', () => {
    it('applies percentage with half-up rounding in integer paise', () => {
      expect(applyPercentagePaise(240000n, 30)).toBe(72000n);
      expect(applyPercentagePaise(100000n, 15)).toBe(15000n);
      expect(applyPercentagePaise(333n, 50)).toBe(167n);
    });

    it('computes signed month-over-month percentage change', () => {
      expect(computeSignedChangePercent(240000n, 150000n)).toBe('60.00');
      expect(computeSignedChangePercent(120000n, 150000n)).toBe('-20.00');
      expect(computeSignedChangePercent(100000n, 0n)).toBeNull();
    });
  });

  describe('generateSavingOpportunities', () => {
    it('returns an empty list when transaction history is empty', () => {
      const result = generateSavingOpportunities({
        month: '2026-12',
        currency: 'INR',
        currentExpenses: [],
      });
      expect(result).toEqual([]);
    });

    it('does not generate category recommendations from a single isolated transaction', () => {
      const result = generateSavingOpportunities({
        month: '2026-12',
        currency: 'INR',
        currentExpenses: [makeExpense({ amount: '5000.00', description: 'Swiggy party order' })],
      });
      expect(result).toEqual([]);
    });

    it('identifies frequent food delivery patterns with realistic reduction and exact annual math', () => {
      const expenses = [
        makeExpense({
          id: '10000000-0000-4000-8000-000000000001',
          amount: '400.00',
          description: 'Swiggy dinner',
        }),
        makeExpense({
          id: '10000000-0000-4000-8000-000000000002',
          amount: '400.00',
          description: 'Zomato lunch',
        }),
        makeExpense({
          id: '10000000-0000-4000-8000-000000000003',
          amount: '400.00',
          description: 'Swiggy order',
        }),
        makeExpense({
          id: '10000000-0000-4000-8000-000000000004',
          amount: '400.00',
          description: 'Zomato dinner',
        }),
        makeExpense({
          id: '10000000-0000-4000-8000-000000000005',
          amount: '400.00',
          description: 'Swiggy snacks',
        }),
        makeExpense({
          id: '10000000-0000-4000-8000-000000000006',
          amount: '400.00',
          description: 'Zomato weekend',
        }),
      ];

      const result = generateSavingOpportunities({
        month: '2026-12',
        currency: 'INR',
        currentExpenses: expenses,
      });

      const foodOpp = result.find(
        (opp) => opp.type === SAVING_OPPORTUNITY_TYPES.REDUCE_FREQUENT_DISCRETIONARY
      );
      expect(foodOpp).toBeDefined();
      expect(foodOpp.currentSpending).toBe('2400.00');
      expect(foodOpp.suggestedReductionPercent).toBe(30);
      expect(foodOpp.suggestedReductionPercent).toBeLessThanOrEqual(50);
      expect(foodOpp.estimatedMonthlySavings).toBe('720.00');
      expect(foodOpp.estimatedAnnualSavings).toBe('8640.00');
      expect(foodOpp.targetSpending).toBe('1680.00');
      expect(foodOpp.confidence).toBe(SAVING_OPPORTUNITY_CONFIDENCE.HIGH);
      expect(foodOpp.includedInTotal).toBe(true);
    });

    it('detects repeated identical expenses inside a category', () => {
      const expenses = [
        makeExpense({
          id: '20000000-0000-4000-8000-000000000001',
          categoryName: 'Shopping',
          amount: '200.00',
          description: 'Stationery refill',
        }),
        makeExpense({
          id: '20000000-0000-4000-8000-000000000002',
          categoryName: 'Shopping',
          amount: '200.00',
          description: 'Stationery refill',
        }),
        makeExpense({
          id: '20000000-0000-4000-8000-000000000003',
          categoryName: 'Shopping',
          amount: '200.00',
          description: 'Stationery refill',
        }),
      ];

      const result = generateSavingOpportunities({
        month: '2026-12',
        currency: 'INR',
        currentExpenses: expenses,
      });

      const repeated = result.find(
        (opp) => opp.type === SAVING_OPPORTUNITY_TYPES.REDUCE_REPEATED_EXPENSE
      );
      expect(repeated).toBeDefined();
      expect(repeated.currentSpending).toBe('600.00');
      expect(repeated.estimatedMonthlySavings).toBe('150.00');
      expect(repeated.confidence).toBe(SAVING_OPPORTUNITY_CONFIDENCE.MODERATE);
    });

    it('detects budget-based opportunities and avoids double-counting overlapping category rules', () => {
      const catId = '33333333-3333-4333-8333-333333333333';
      const expenses = Array.from({ length: 6 }, (_, i) =>
        makeExpense({
          id: `30000000-0000-4000-8000-00000000000${i + 1}`,
          categoryId: catId,
          categoryName: 'Food',
          amount: '500.00',
          description: 'Swiggy meal',
        })
      );

      const result = generateSavingOpportunities({
        month: '2026-12',
        currency: 'INR',
        currentExpenses: expenses,
        budgetSnapshot: {
          overallLimit: '5000.00',
          remaining: '2000.00',
          categories: [
            {
              categoryId: catId,
              categoryName: 'Food',
              limit: '2500.00',
              spent: '3000.00',
            },
          ],
        },
      });

      const sameCategoryOpps = result.filter((opp) => opp.categoryId === catId);
      expect(sameCategoryOpps.length).toBeGreaterThanOrEqual(2);

      const includedCount = sameCategoryOpps.filter((opp) => opp.includedInTotal).length;
      expect(includedCount).toBe(1);

      const excluded = sameCategoryOpps.find((opp) => !opp.includedInTotal);
      expect(excluded.overlapReason).toContain('Overlaps');
    });

    it('lowers confidence on month-over-month increase when income also rose significantly', () => {
      const catId = '44444444-4444-4444-8444-444444444444';
      const result = generateSavingOpportunities({
        month: '2026-12',
        currency: 'INR',
        currentExpenses: [
          makeExpense({
            id: '40000000-0000-4000-8000-000000000001',
            categoryId: catId,
            categoryName: 'Entertainment',
            amount: '1200.00',
            description: 'Weekend outing',
          }),
          makeExpense({
            id: '40000000-0000-4000-8000-000000000002',
            categoryId: catId,
            categoryName: 'Entertainment',
            amount: '1200.00',
            description: 'Theater tickets',
          }),
        ],
        previousMonthExpenses: [
          makeExpense({
            id: '40000000-0000-4000-8000-000000000003',
            categoryId: catId,
            categoryName: 'Entertainment',
            amount: '1500.00',
            date: '2026-11-10',
            description: 'Show',
          }),
        ],
        currentIncomeTotalPaise: 3000000n,
        previousIncomeTotalPaise: 2000000n,
      });

      const momOpp = result.find(
        (opp) => opp.type === SAVING_OPPORTUNITY_TYPES.REVIEW_UNUSUAL_INCREASE
      );
      expect(momOpp).toBeDefined();
      expect(momOpp.monthOverMonthChangePercent).toBe('60.00');
      expect(momOpp.confidence).toBe(SAVING_OPPORTUNITY_CONFIDENCE.LIMITED);
      expect(momOpp.explanation).toContain('income also increased');
    });

    it('does not generate an unusual increase recommendation for decreasing spending', () => {
      const catId = '55555555-5555-4555-8555-555555555555';
      const result = generateSavingOpportunities({
        month: '2026-12',
        currency: 'INR',
        currentExpenses: [
          makeExpense({
            id: '50000000-0000-4000-8000-000000000001',
            categoryId: catId,
            categoryName: 'Entertainment',
            amount: '400.00',
            description: 'Book',
          }),
          makeExpense({
            id: '50000000-0000-4000-8000-000000000002',
            categoryId: catId,
            categoryName: 'Entertainment',
            amount: '400.00',
            description: 'Game',
          }),
        ],
        previousMonthExpenses: [
          makeExpense({
            id: '50000000-0000-4000-8000-000000000003',
            categoryId: catId,
            categoryName: 'Entertainment',
            amount: '2000.00',
            date: '2026-11-10',
            description: 'Festival',
          }),
        ],
      });

      const momOpp = result.find(
        (opp) => opp.type === SAVING_OPPORTUNITY_TYPES.REVIEW_UNUSUAL_INCREASE
      );
      expect(momOpp).toBeUndefined();
    });

    it('suggests redirecting only a portion (50%) of remaining budget to an active savings goal', () => {
      const result = generateSavingOpportunities({
        month: '2026-12',
        currency: 'INR',
        currentExpenses: [],
        budgetSnapshot: {
          overallLimit: '10000.00',
          remaining: '2000.00',
          categories: [],
        },
        activeSavingsGoals: [
          {
            id: '66666666-6666-4666-8666-666666666666',
            name: 'Laptop',
            status: 'IN_PROGRESS',
            targetAmount: '50000.00',
            savedAmount: '10000.00',
            remainingAmount: '40000.00',
            targetDate: '2027-06-01',
          },
        ],
      });

      const goalOpp = result.find(
        (opp) => opp.type === SAVING_OPPORTUNITY_TYPES.REDIRECT_TO_SAVINGS_GOAL
      );
      expect(goalOpp).toBeDefined();
      expect(goalOpp.group).toBe(SAVING_OPPORTUNITY_GROUPS.SAVINGS_GOAL);
      expect(goalOpp.estimatedMonthlySavings).toBe('1000.00');
      expect(goalOpp.suggestedReductionPercent).toBe(50);
      expect(goalOpp.relatedSavingsGoal.name).toBe('Laptop');
    });
  });

  describe('evaluateOpportunityTracking', () => {
    it('marks an opportunity achieved in a completed period when real spending reduction is verified', () => {
      const result = evaluateOpportunityTracking({
        baselineMonth: '2026-11',
        comparisonMonth: '2026-12',
        baselineAmountPaise: 240000n,
        targetAmountPaise: 120000n,
        actualSpendingPaise: 140000n,
        elapsedDays: 31,
        totalDays: 31,
        isCompletePeriod: true,
        currency: 'INR',
      });

      expect(result.shouldMarkAchieved).toBe(true);
      expect(result.tracking.observedReduction).toBe('1000.00');
      expect(result.tracking.statusMessage).toContain('reduced spending by ₹1,000');
    });

    it('does not prematurely mark an opportunity achieved early in an incomplete month', () => {
      const result = evaluateOpportunityTracking({
        baselineMonth: '2026-11',
        comparisonMonth: '2026-12',
        baselineAmountPaise: 240000n,
        targetAmountPaise: 120000n,
        actualSpendingPaise: 20000n,
        elapsedDays: 10,
        totalDays: 30,
        isCompletePeriod: false,
        currency: 'INR',
      });

      expect(result.shouldMarkAchieved).toBe(false);
      expect(result.tracking.isCompletePeriod).toBe(false);
      expect(result.tracking.baselineAmount).toBe('800.00');
      expect(result.tracking.statusMessage).toContain('Tracking in progress');
    });
  });
});
