import {
  ACTIVE_SAVINGS_GOAL_STATUSES,
  DEFAULT_CURRENCY,
  DEFAULT_TIMEZONE,
  SAVINGS_GOAL_MILESTONES,
  SAVINGS_GOAL_STATUSES,
  SAVINGS_GOAL_UPCOMING_DAYS,
} from '@smart-expense-manager/contracts';
import {
  formatDateOnlyUtc,
  getCurrentPeriodInTimezone,
  parseDateOnlyUtc,
} from '../../utils/dates.js';
import {
  computePercentageString,
  dividePaiseHalfUp,
  formatPaiseToMoney,
  parseMoneyToPaise,
} from '../../utils/money.js';

const MS_PER_DAY = 86400000;
const MAX_ESTIMATE_DAYS = 3650; // 10 years cap to avoid absurd projected dates

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function formatMonthYear(dateOnly) {
  const [year, month] = dateOnly.split('-').map(Number);
  return `${MONTH_NAMES[month - 1]} ${year}`;
}

function getPreviousMonthEndDateOnly(todayDateOnly) {
  const [year, month] = todayDateOnly.split('-').map(Number);
  const firstOfCurrentMonth = new Date(Date.UTC(year, month - 1, 1));
  const lastOfPrevMonth = new Date(firstOfCurrentMonth.getTime() - MS_PER_DAY);
  return formatDateOnlyUtc(lastOfPrevMonth);
}

/**
 * Signed calendar day difference (targetDate - fromDate) using UTC midnight dates.
 */
export function diffCalendarDays(fromDateOnly, toDateOnly) {
  const fromMs = parseDateOnlyUtc(fromDateOnly).getTime();
  const toMs = parseDateOnlyUtc(toDateOnly).getTime();
  return Math.round((toMs - fromMs) / MS_PER_DAY);
}

/**
 * Adds integer calendar days to a YYYY-MM-DD string using UTC arithmetic.
 */
export function addCalendarDays(dateOnly, days) {
  const baseMs = parseDateOnlyUtc(dateOnly).getTime();
  return formatDateOnlyUtc(new Date(baseMs + days * MS_PER_DAY));
}

/**
 * Computes remaining calendar days (>= 0).
 */
export function computeRemainingCalendarDays(todayDateOnly, targetDateOnly) {
  const diff = diffCalendarDays(todayDateOnly, targetDateOnly);
  return diff > 0 ? diff : 0;
}

/**
 * Computes remaining weeks from remaining calendar days using ceil(days / 7).
 */
export function computeRemainingWeeks(remainingDays) {
  if (remainingDays <= 0) {
    return 0;
  }
  return Math.ceil(remainingDays / 7);
}

/**
 * Computes remaining calendar months between today and targetDate.
 * Rule:
 * - If targetDate <= today: 0.
 * - Otherwise, monthDiff = (targetYear - todayYear) * 12 + (targetMonth - todayMonth).
 * - If today and target are in the same calendar month (monthDiff === 0) with remainingDays > 0,
 *   returns 1 so division never hits zero and the monthly target equals the remaining amount.
 */
export function computeRemainingCalendarMonths(todayDateOnly, targetDateOnly) {
  if (targetDateOnly <= todayDateOnly) {
    return 0;
  }
  const [todayYear, todayMonth] = todayDateOnly.split('-').map(Number);
  const [targetYear, targetMonth] = targetDateOnly.split('-').map(Number);
  const monthDiff = (targetYear - todayYear) * 12 + (targetMonth - todayMonth);
  return monthDiff <= 0 ? 1 : monthDiff;
}

/**
 * Derives the authoritative goal status using strict precedence:
 * 1. CANCELLED (persisted user action)
 * 2. PAUSED (persisted user action)
 * 3. COMPLETED (saved >= target)
 * 4. OVERDUE (target date passed without reaching target)
 * 5. IN_PROGRESS (saved > 0)
 * 6. NOT_STARTED (no contributions)
 */
export function deriveGoalStatus({
  savedPaise,
  targetPaise,
  targetDate,
  persistedStatus,
  todayDateOnly,
}) {
  if (persistedStatus === SAVINGS_GOAL_STATUSES.CANCELLED) {
    return SAVINGS_GOAL_STATUSES.CANCELLED;
  }
  if (persistedStatus === SAVINGS_GOAL_STATUSES.PAUSED) {
    return SAVINGS_GOAL_STATUSES.PAUSED;
  }
  if (targetPaise > 0n && savedPaise >= targetPaise) {
    return SAVINGS_GOAL_STATUSES.COMPLETED;
  }
  if (todayDateOnly > targetDate) {
    return SAVINGS_GOAL_STATUSES.OVERDUE;
  }
  if (savedPaise > 0n) {
    return SAVINGS_GOAL_STATUSES.IN_PROGRESS;
  }
  return SAVINGS_GOAL_STATUSES.NOT_STARTED;
}

/**
 * Evaluates which progress milestones (25, 50, 75, 100) have been reached using exact BigInt math.
 */
export function evaluateReachedMilestones(savedPaise, targetPaise) {
  if (targetPaise <= 0n || savedPaise <= 0n) {
    return [];
  }
  return SAVINGS_GOAL_MILESTONES.filter(
    (milestone) => savedPaise * 100n >= targetPaise * BigInt(milestone.percent)
  );
}

/**
 * Returns true if the goal is active and its target date is within the upcoming warning window.
 */
export function isUpcomingTarget({
  status,
  todayDateOnly,
  targetDate,
  windowDays = SAVINGS_GOAL_UPCOMING_DAYS,
}) {
  if (
    status === SAVINGS_GOAL_STATUSES.COMPLETED ||
    status === SAVINGS_GOAL_STATUSES.PAUSED ||
    status === SAVINGS_GOAL_STATUSES.CANCELLED ||
    status === SAVINGS_GOAL_STATUSES.OVERDUE
  ) {
    return false;
  }
  const days = diffCalendarDays(todayDateOnly, targetDate);
  return days >= 0 && days <= windowDays;
}

/**
 * Estimates completion date from historical contribution pace (BigInt-safe).
 * Requires at least one contribution and at least 1 elapsed calendar day to compute a meaningful pace.
 */
export function computeEstimatedCompletionDate({
  savedPaise,
  remainingPaise,
  contributions,
  startDate,
  todayDateOnly,
}) {
  if (remainingPaise <= 0n || savedPaise <= 0n || !contributions || contributions.length === 0) {
    return null;
  }

  let earliestDate = startDate;
  for (const item of contributions) {
    const d =
      item.contributionDate instanceof Date
        ? formatDateOnlyUtc(item.contributionDate)
        : String(item.contributionDate);
    if (d < earliestDate) {
      earliestDate = d;
    }
  }

  const elapsedDays = diffCalendarDays(earliestDate, todayDateOnly);
  if (elapsedDays < 1) {
    return null;
  }

  // daysNeeded = ceil((remainingPaise * elapsedDays) / savedPaise)
  const numerator = remainingPaise * BigInt(elapsedDays);
  const daysNeededBig = (numerator + savedPaise - 1n) / savedPaise;
  if (daysNeededBig > BigInt(MAX_ESTIMATE_DAYS)) {
    return null;
  }

  return addCalendarDays(todayDateOnly, Number(daysNeededBig));
}

function buildSummaryMessage({
  status,
  savedFormatted,
  targetFormatted,
  remainingFormatted,
  targetDate,
  requiredMonthlyFormatted,
  currency,
}) {
  const prefix = `${currency} `;
  if (status === SAVINGS_GOAL_STATUSES.COMPLETED) {
    return `Goal reached with ${prefix}${savedFormatted} saved toward your ${prefix}${targetFormatted} target.`;
  }
  if (status === SAVINGS_GOAL_STATUSES.PAUSED) {
    return `This goal is paused with ${prefix}${savedFormatted} saved so far. Resume whenever you are ready.`;
  }
  if (status === SAVINGS_GOAL_STATUSES.CANCELLED) {
    return `This goal is cancelled. ${prefix}${savedFormatted} in recorded contributions remains in history.`;
  }
  if (status === SAVINGS_GOAL_STATUSES.OVERDUE) {
    return `Target date ${targetDate} has passed with ${prefix}${remainingFormatted} remaining. Update the target date or add a contribution to continue.`;
  }
  if (requiredMonthlyFormatted) {
    return `You have saved ${prefix}${savedFormatted} so far. To reach your target by ${formatMonthYear(targetDate)}, aim to save approximately ${prefix}${requiredMonthlyFormatted} per month.`;
  }
  return `You have saved ${prefix}${savedFormatted} of ${prefix}${targetFormatted}. ${prefix}${remainingFormatted} remaining.`;
}

/**
 * Computes all derived figures, savings plan amounts, status, and insights for a savings goal.
 */
export function computeGoalMetrics({
  targetAmount,
  startDate,
  targetDate,
  persistedStatus,
  contributions = [],
  currency = DEFAULT_CURRENCY,
  timezone = DEFAULT_TIMEZONE,
  now = new Date(),
}) {
  const todayDateOnly = getCurrentPeriodInTimezone(timezone, now).dateOnly;
  const startDateOnly =
    startDate instanceof Date ? formatDateOnlyUtc(startDate) : String(startDate);
  const targetDateOnly =
    targetDate instanceof Date ? formatDateOnlyUtc(targetDate) : String(targetDate);

  const targetPaise = parseMoneyToPaise(targetAmount);
  let savedPaise = 0n;
  const prevMonthEnd = getPreviousMonthEndDateOnly(todayDateOnly);
  let savedAtPrevMonthEndPaise = 0n;

  for (const item of contributions) {
    const amountPaise = parseMoneyToPaise(item.amount);
    savedPaise += amountPaise;
    const contribDateOnly =
      item.contributionDate instanceof Date
        ? formatDateOnlyUtc(item.contributionDate)
        : String(item.contributionDate);
    if (contribDateOnly <= prevMonthEnd) {
      savedAtPrevMonthEndPaise += amountPaise;
    }
  }

  const remainingPaise = targetPaise > savedPaise ? targetPaise - savedPaise : 0n;
  const progressSinceLastMonthPaise = savedPaise - savedAtPrevMonthEndPaise;

  const progressPercent = computePercentageString(savedPaise, targetPaise);
  const status = deriveGoalStatus({
    savedPaise,
    targetPaise,
    targetDate: targetDateOnly,
    persistedStatus,
    todayDateOnly,
  });

  const daysRemaining = computeRemainingCalendarDays(todayDateOnly, targetDateOnly);
  const isOverdue = status === SAVINGS_GOAL_STATUSES.OVERDUE;
  const isInactive =
    status === SAVINGS_GOAL_STATUSES.PAUSED || status === SAVINGS_GOAL_STATUSES.CANCELLED;

  let requiredDailyPaise = null;
  let requiredWeeklyPaise = null;
  let requiredMonthlyPaise = null;

  if (status === SAVINGS_GOAL_STATUSES.COMPLETED) {
    requiredDailyPaise = 0n;
    requiredWeeklyPaise = 0n;
    requiredMonthlyPaise = 0n;
  } else if (!isInactive && !isOverdue) {
    if (daysRemaining === 0 && todayDateOnly === targetDateOnly) {
      requiredDailyPaise = remainingPaise;
      requiredWeeklyPaise = remainingPaise;
      requiredMonthlyPaise = remainingPaise;
    } else if (daysRemaining > 0) {
      const weeksRemaining = computeRemainingWeeks(daysRemaining);
      const monthsRemaining = computeRemainingCalendarMonths(todayDateOnly, targetDateOnly);
      requiredDailyPaise = dividePaiseHalfUp(remainingPaise, daysRemaining);
      requiredWeeklyPaise = dividePaiseHalfUp(remainingPaise, weeksRemaining);
      requiredMonthlyPaise = dividePaiseHalfUp(remainingPaise, monthsRemaining);
    }
  }

  const estimatedCompletionDate =
    !isInactive && status !== SAVINGS_GOAL_STATUSES.COMPLETED
      ? computeEstimatedCompletionDate({
          savedPaise,
          remainingPaise,
          contributions,
          startDate: startDateOnly,
          todayDateOnly,
        })
      : null;

  const onTrack =
    status === SAVINGS_GOAL_STATUSES.COMPLETED
      ? true
      : estimatedCompletionDate !== null
        ? estimatedCompletionDate <= targetDateOnly
        : null;

  const savedAmount = formatPaiseToMoney(savedPaise);
  const targetAmountFormatted = formatPaiseToMoney(targetPaise);
  const remainingAmount = formatPaiseToMoney(remainingPaise);
  const requiredDailyAmount =
    requiredDailyPaise !== null ? formatPaiseToMoney(requiredDailyPaise) : null;
  const requiredWeeklyAmount =
    requiredWeeklyPaise !== null ? formatPaiseToMoney(requiredWeeklyPaise) : null;
  const requiredMonthlyAmount =
    requiredMonthlyPaise !== null ? formatPaiseToMoney(requiredMonthlyPaise) : null;
  const progressSinceLastMonth = formatPaiseToMoney(
    progressSinceLastMonthPaise > 0n ? progressSinceLastMonthPaise : 0n
  );

  const summaryMessage = buildSummaryMessage({
    status,
    savedFormatted: savedAmount,
    targetFormatted: targetAmountFormatted,
    remainingFormatted: remainingAmount,
    targetDate: targetDateOnly,
    requiredMonthlyFormatted: requiredMonthlyAmount,
    currency,
  });

  return {
    todayDateOnly,
    startDate: startDateOnly,
    targetDate: targetDateOnly,
    targetAmount: targetAmountFormatted,
    savedAmount,
    remainingAmount,
    progressPercent,
    daysRemaining,
    isOverdue,
    status,
    requiredDailyAmount,
    requiredWeeklyAmount,
    requiredMonthlyAmount,
    savedPaise,
    targetPaise,
    remainingPaise,
    contributionCount: contributions.length,
    insights: {
      savedAmount,
      progressSinceLastMonth,
      completionPercent: progressPercent,
      requiredMonthlyAmount,
      onTrack,
      estimatedCompletionDate,
      estimatedCompletionIsEstimate: true,
      summaryMessage,
    },
  };
}

/**
 * Computes aggregate summary for active savings goals (excludes COMPLETED, PAUSED, CANCELLED).
 */
export function computeActiveGoalsAggregate(goalViewModels = []) {
  const activeSet = new Set(ACTIVE_SAVINGS_GOAL_STATUSES);
  const activeGoals = goalViewModels.filter((goal) => activeSet.has(goal.status));
  const completedGoals = goalViewModels.filter(
    (goal) => goal.status === SAVINGS_GOAL_STATUSES.COMPLETED
  );

  let combinedTargetPaise = 0n;
  let combinedSavedPaise = 0n;
  for (const goal of activeGoals) {
    combinedTargetPaise += parseMoneyToPaise(goal.targetAmount);
    combinedSavedPaise += parseMoneyToPaise(goal.savedAmount);
  }

  return {
    activeCount: activeGoals.length,
    completedCount: completedGoals.length,
    totalCount: goalViewModels.length,
    combinedTargetAmount: formatPaiseToMoney(combinedTargetPaise),
    combinedSavedAmount: formatPaiseToMoney(combinedSavedPaise),
    combinedRemainingAmount: formatPaiseToMoney(
      combinedTargetPaise > combinedSavedPaise ? combinedTargetPaise - combinedSavedPaise : 0n
    ),
    overallProgressPercent: computePercentageString(combinedSavedPaise, combinedTargetPaise),
    activeGoals,
    completedGoals,
  };
}
