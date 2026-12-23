import { describe, expect, it } from 'vitest';
import { SAVINGS_GOAL_STATUSES } from '@smart-expense-manager/contracts';
import {
  computeActiveGoalsAggregate,
  computeEstimatedCompletionDate,
  computeGoalMetrics,
  computeRemainingCalendarDays,
  computeRemainingCalendarMonths,
  computeRemainingWeeks,
  deriveGoalStatus,
  evaluateReachedMilestones,
  isUpcomingTarget,
} from './savings-goals.calc.js';

describe('savings-goals.calc', () => {
  const fixedNow = new Date('2026-12-23T06:00:00.000Z'); // 2026-12-23 11:30 IST

  it('computes laptop example accurately (₹30,000 target, ₹6,000 saved, 6 months)', () => {
    const metrics = computeGoalMetrics({
      targetAmount: '30000.00',
      startDate: '2026-12-23',
      targetDate: '2027-06-23',
      persistedStatus: SAVINGS_GOAL_STATUSES.IN_PROGRESS,
      contributions: [{ amount: '6000.00', contributionDate: '2026-12-23' }],
      currency: 'INR',
      timezone: 'Asia/Kolkata',
      now: fixedNow,
    });

    expect(metrics.targetAmount).toBe('30000.00');
    expect(metrics.savedAmount).toBe('6000.00');
    expect(metrics.remainingAmount).toBe('24000.00');
    expect(metrics.progressPercent).toBe('20.00');
    expect(metrics.status).toBe(SAVINGS_GOAL_STATUSES.IN_PROGRESS);
    expect(metrics.daysRemaining).toBe(182);
    expect(metrics.isOverdue).toBe(false);
    // 24000 / 182 = 131.868... -> 131.87
    expect(metrics.requiredDailyAmount).toBe('131.87');
    // ceil(182 / 7) = 26 weeks -> 24000 / 26 = 923.0769... -> 923.08
    expect(metrics.requiredWeeklyAmount).toBe('923.08');
    // 6 calendar months -> 24000 / 6 = 4000.00
    expect(metrics.requiredMonthlyAmount).toBe('4000.00');
    expect(metrics.insights.summaryMessage).toContain('INR 6000.00');
    expect(metrics.insights.summaryMessage).toContain('INR 4000.00');
  });

  it('handles zero contributions as NOT_STARTED', () => {
    const metrics = computeGoalMetrics({
      targetAmount: '10000.00',
      startDate: '2026-12-01',
      targetDate: '2027-02-01',
      persistedStatus: SAVINGS_GOAL_STATUSES.NOT_STARTED,
      contributions: [],
      now: fixedNow,
    });

    expect(metrics.status).toBe(SAVINGS_GOAL_STATUSES.NOT_STARTED);
    expect(metrics.savedAmount).toBe('0.00');
    expect(metrics.remainingAmount).toBe('10000.00');
    expect(metrics.progressPercent).toBe('0.00');
    expect(metrics.insights.estimatedCompletionDate).toBeNull();
    expect(metrics.insights.onTrack).toBeNull();
  });

  it('handles fully completed goal with zero remaining and zero required savings', () => {
    const metrics = computeGoalMetrics({
      targetAmount: '5000.00',
      startDate: '2026-12-01',
      targetDate: '2026-12-10', // past target date, but completed takes precedence!
      persistedStatus: SAVINGS_GOAL_STATUSES.IN_PROGRESS,
      contributions: [
        { amount: '2000.00', contributionDate: '2026-12-01' },
        { amount: '3000.00', contributionDate: '2026-12-05' },
      ],
      now: fixedNow,
    });

    expect(metrics.status).toBe(SAVINGS_GOAL_STATUSES.COMPLETED);
    expect(metrics.remainingAmount).toBe('0.00');
    expect(metrics.progressPercent).toBe('100.00');
    expect(metrics.isOverdue).toBe(false);
    expect(metrics.requiredDailyAmount).toBe('0.00');
    expect(metrics.requiredWeeklyAmount).toBe('0.00');
    expect(metrics.requiredMonthlyAmount).toBe('0.00');
    expect(metrics.insights.onTrack).toBe(true);
  });

  it('handles target date today without dividing by zero', () => {
    const metrics = computeGoalMetrics({
      targetAmount: '1000.00',
      startDate: '2026-12-01',
      targetDate: '2026-12-23',
      persistedStatus: SAVINGS_GOAL_STATUSES.IN_PROGRESS,
      contributions: [{ amount: '400.00', contributionDate: '2026-12-10' }],
      now: fixedNow,
    });

    expect(metrics.status).toBe(SAVINGS_GOAL_STATUSES.IN_PROGRESS);
    expect(metrics.daysRemaining).toBe(0);
    expect(metrics.isOverdue).toBe(false);
    expect(metrics.requiredDailyAmount).toBe('600.00');
    expect(metrics.requiredWeeklyAmount).toBe('600.00');
    expect(metrics.requiredMonthlyAmount).toBe('600.00');
  });

  it('handles overdue goal with null required rates (no division by zero)', () => {
    const metrics = computeGoalMetrics({
      targetAmount: '5000.00',
      startDate: '2026-11-01',
      targetDate: '2026-12-20',
      persistedStatus: SAVINGS_GOAL_STATUSES.IN_PROGRESS,
      contributions: [{ amount: '1500.00', contributionDate: '2026-11-10' }],
      now: fixedNow,
    });

    expect(metrics.status).toBe(SAVINGS_GOAL_STATUSES.OVERDUE);
    expect(metrics.isOverdue).toBe(true);
    expect(metrics.daysRemaining).toBe(0);
    expect(metrics.requiredDailyAmount).toBeNull();
    expect(metrics.requiredWeeklyAmount).toBeNull();
    expect(metrics.requiredMonthlyAmount).toBeNull();
  });

  it('respects strict status precedence for PAUSED and CANCELLED', () => {
    expect(
      deriveGoalStatus({
        savedPaise: 500000n,
        targetPaise: 500000n,
        targetDate: '2026-12-01',
        persistedStatus: SAVINGS_GOAL_STATUSES.CANCELLED,
        todayDateOnly: '2026-12-23',
      })
    ).toBe(SAVINGS_GOAL_STATUSES.CANCELLED);

    expect(
      deriveGoalStatus({
        savedPaise: 100000n,
        targetPaise: 500000n,
        targetDate: '2026-12-01',
        persistedStatus: SAVINGS_GOAL_STATUSES.PAUSED,
        todayDateOnly: '2026-12-23',
      })
    ).toBe(SAVINGS_GOAL_STATUSES.PAUSED);

    expect(
      deriveGoalStatus({
        savedPaise: 500000n,
        targetPaise: 500000n,
        targetDate: '2026-12-01',
        persistedStatus: SAVINGS_GOAL_STATUSES.NOT_STARTED,
        todayDateOnly: '2026-12-23',
      })
    ).toBe(SAVINGS_GOAL_STATUSES.COMPLETED);
  });

  it('handles calendar date helpers including same-month targets', () => {
    expect(computeRemainingCalendarDays('2026-12-23', '2026-12-30')).toBe(7);
    expect(computeRemainingCalendarDays('2026-12-23', '2026-12-20')).toBe(0);
    expect(computeRemainingWeeks(7)).toBe(1);
    expect(computeRemainingWeeks(8)).toBe(2);
    expect(computeRemainingCalendarMonths('2026-12-23', '2026-12-30')).toBe(1);
    expect(computeRemainingCalendarMonths('2026-12-23', '2027-06-23')).toBe(6);
    expect(computeRemainingCalendarMonths('2026-12-23', '2026-12-23')).toBe(0);
  });

  it('avoids floating-point drift on fractional decimal contributions', () => {
    const metrics = computeGoalMetrics({
      targetAmount: '0.30',
      startDate: '2026-12-01',
      targetDate: '2027-01-01',
      persistedStatus: SAVINGS_GOAL_STATUSES.IN_PROGRESS,
      contributions: [
        { amount: '0.10', contributionDate: '2026-12-02' },
        { amount: '0.20', contributionDate: '2026-12-03' },
      ],
      now: fixedNow,
    });

    expect(metrics.savedAmount).toBe('0.30');
    expect(metrics.remainingAmount).toBe('0.00');
    expect(metrics.progressPercent).toBe('100.00');
    expect(metrics.status).toBe(SAVINGS_GOAL_STATUSES.COMPLETED);
  });

  it('evaluates exact milestone thresholds and upcoming target window', () => {
    expect(evaluateReachedMilestones(2499n, 10000n).map((m) => m.percent)).toEqual([]);
    expect(evaluateReachedMilestones(2500n, 10000n).map((m) => m.percent)).toEqual([25]);
    expect(evaluateReachedMilestones(7500n, 10000n).map((m) => m.percent)).toEqual([25, 50, 75]);
    expect(evaluateReachedMilestones(10000n, 10000n).map((m) => m.percent)).toEqual([
      25, 50, 75, 100,
    ]);

    expect(
      isUpcomingTarget({
        status: SAVINGS_GOAL_STATUSES.IN_PROGRESS,
        todayDateOnly: '2026-12-23',
        targetDate: '2026-12-29',
      })
    ).toBe(true);
    expect(
      isUpcomingTarget({
        status: SAVINGS_GOAL_STATUSES.COMPLETED,
        todayDateOnly: '2026-12-23',
        targetDate: '2026-12-29',
      })
    ).toBe(false);
    expect(
      isUpcomingTarget({
        status: SAVINGS_GOAL_STATUSES.PAUSED,
        todayDateOnly: '2026-12-23',
        targetDate: '2026-12-29',
      })
    ).toBe(false);
  });

  it('estimates completion date based on contribution pace', () => {
    // 1000 saved over 10 elapsed days -> 100/day -> 2000 remaining -> 20 days from 2026-12-23 -> 2027-01-12
    const estimate = computeEstimatedCompletionDate({
      savedPaise: 100000n,
      remainingPaise: 200000n,
      contributions: [{ amount: '1000.00', contributionDate: '2026-12-13' }],
      startDate: '2026-12-13',
      todayDateOnly: '2026-12-23',
    });

    expect(estimate).toBe('2027-01-12');
  });

  it('excludes completed, paused, and cancelled goals from active aggregate totals', () => {
    const aggregate = computeActiveGoalsAggregate([
      {
        status: SAVINGS_GOAL_STATUSES.IN_PROGRESS,
        targetAmount: '10000.00',
        savedAmount: '2500.00',
      },
      { status: SAVINGS_GOAL_STATUSES.NOT_STARTED, targetAmount: '5000.00', savedAmount: '0.00' },
      { status: SAVINGS_GOAL_STATUSES.COMPLETED, targetAmount: '2000.00', savedAmount: '2000.00' },
      { status: SAVINGS_GOAL_STATUSES.PAUSED, targetAmount: '8000.00', savedAmount: '1000.00' },
      { status: SAVINGS_GOAL_STATUSES.CANCELLED, targetAmount: '4000.00', savedAmount: '500.00' },
    ]);

    expect(aggregate.activeCount).toBe(2);
    expect(aggregate.completedCount).toBe(1);
    expect(aggregate.totalCount).toBe(5);
    expect(aggregate.combinedTargetAmount).toBe('15000.00');
    expect(aggregate.combinedSavedAmount).toBe('2500.00');
    expect(aggregate.combinedRemainingAmount).toBe('12500.00');
    expect(aggregate.overallProgressPercent).toBe('16.67');
  });
});
