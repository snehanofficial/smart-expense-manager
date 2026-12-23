import { addDaysToDateOnly } from './dates.js';
import { calculateFinancialProjection } from './financial-projection.js';
import { formatMinorToMoney, multiplyMinorByPercent, parseMoneyToMinor } from './money.js';

function cloneInput(input) {
  return {
    ...input,
    transactions: Array.isArray(input.transactions)
      ? input.transactions.map((t) => ({ ...t }))
      : [],
    obligations: Array.isArray(input.obligations)
      ? input.obligations.map((o) => ({ ...o }))
      : [],
    expectedIncome: Array.isArray(input.expectedIncome)
      ? input.expectedIncome.map((i) => ({ ...i }))
      : [],
    budgets: input.budgets
      ? {
          ...input.budgets,
          categories: Array.isArray(input.budgets.categories)
            ? input.budgets.categories.map((c) => ({ ...c }))
            : [],
        }
      : null,
  };
}

function mapRecurrenceToFrequency(recurrenceType) {
  const value = String(recurrenceType || 'none').toLowerCase();
  if (value === 'weekly') return 'WEEKLY';
  if (value === 'fortnightly') return 'FORTNIGHTLY';
  if (value === 'monthly') return 'MONTHLY';
  if (value === 'quarterly') return 'QUARTERLY';
  if (value === 'annually') return 'ANNUALLY';
  return 'ONCE';
}

function deriveNeutralOutcome({ hasOpeningBalance, reserveBreached, negativeBalance, insufficientData }) {
  if (insufficientData && !hasOpeningBalance) {
    return {
      code: 'insufficient_data',
      label: 'Insufficient financial information to evaluate',
      detail:
        'Add an opening balance and recent transactions to evaluate whether this decision fits your reserve and upcoming commitments.',
    };
  }
  if (negativeBalance) {
    return {
      code: 'affects_obligations',
      label: 'Could affect upcoming obligations',
      detail:
        'Under the current forecast assumptions, the projected balance drops below zero within this horizon.',
    };
  }
  if (reserveBreached) {
    return {
      code: 'reduces_reserve',
      label: 'May reduce your reserve',
      detail:
        'The projected balance remains positive but dips below your configured minimum reserve during this horizon.',
    };
  }
  if (!hasOpeningBalance) {
    return {
      code: 'cash_flow_only',
      label: 'Cash-flow impact calculated (no opening balance)',
      detail:
        'Showing the change in projected net cash flow only. Add your opening balance to check against your reserve.',
    };
  }
  return {
    code: 'fits_plan',
    label: 'Fits within the defined financial plan',
    detail:
      'Under the current assumptions, the projected balance remains above zero and your configured reserve.',
  };
}

/**
 * Pure scenario simulator reusing calculateFinancialProjection on an isolated copy of inputs.
 * Never mutates real transactions, budgets, or obligations.
 */
export function simulateFinancialScenario({
  baselineInput,
  scenario,
  horizonDays,
  userReserve,
  nowIso = new Date().toISOString(),
}) {
  if (!baselineInput || !baselineInput.startDate) {
    throw new Error('baselineInput with startDate is required for scenario simulation.');
  }

  const effectiveHorizon = horizonDays ?? scenario?.horizonDays ?? baselineInput.horizonDays ?? 30;
  const effectiveReserve = userReserve !== undefined ? userReserve : baselineInput.reserveAmount;

  const baseCopy = cloneInput({
    ...baselineInput,
    horizonDays: effectiveHorizon,
    reserveAmount: effectiveReserve,
    nowIso,
  });
  const scenarioCopy = cloneInput({
    ...baselineInput,
    horizonDays: effectiveHorizon,
    reserveAmount: effectiveReserve,
    nowIso,
  });

  const scenarioType = String(scenario?.type || 'purchase').toLowerCase();
  const baseEffectiveDate = scenario?.effectiveDate || baseCopy.startDate;
  const delayDays = Math.max(0, Number(scenario?.delayDays) || 0);
  const effectiveDate = delayDays > 0 ? addDaysToDateOnly(baseEffectiveDate, delayDays) : baseEffectiveDate;
  const amountMinor = parseMoneyToMinor(scenario?.amount || '0');
  const frequency = mapRecurrenceToFrequency(scenario?.recurrence?.type);

  const scenarioAssumptions = [];

  if (scenarioType === 'purchase' && amountMinor > 0n) {
    scenarioCopy.obligations.push({
      id: `sim-${scenario?.scenarioId || 'hypothetical'}`,
      merchant: scenario?.description || 'Hypothetical purchase',
      type: 'EXPENSE',
      amount: formatMinorToMoney(amountMinor),
      categoryId: scenario?.categoryId ?? null,
      frequency,
      nextDueDate: effectiveDate,
      status: 'CONFIRMED',
      source: 'HYPOTHETICAL_SCENARIO',
    });

    // If category budget exists, reflect hypothetical spend for comparison only.
    if (scenario?.categoryId && scenarioCopy.budgets?.categories) {
      scenarioCopy.budgets.categories = scenarioCopy.budgets.categories.map((cat) => {
        if (cat.categoryId !== scenario.categoryId) return cat;
        const nextSpent = parseMoneyToMinor(cat.spent) + amountMinor;
        return { ...cat, spent: formatMinorToMoney(nextSpent) };
      });
    }

    scenarioAssumptions.push(
      `Includes hypothetical ${frequency === 'ONCE' ? 'one-time' : frequency.toLowerCase()} purchase of ${baseCopy.currency || 'INR'} ${formatMinorToMoney(amountMinor)} starting ${effectiveDate}.`
    );
  } else if (scenarioType === 'savings_adjustment') {
    const reductionPct = Math.max(0, Math.min(100, Number(scenario?.categoryReductionPercent) || 0));
    const monthlyIncreaseMinor = parseMoneyToMinor(scenario?.monthlySavingsIncrease || '0');

    if (reductionPct > 0) {
      scenarioCopy.transactions = scenarioCopy.transactions.map((tx) => {
        if (String(tx.type).toUpperCase() !== 'EXPENSE') return tx;
        if (scenario?.categoryId && tx.categoryId !== scenario.categoryId) return tx;
        const original = parseMoneyToMinor(tx.amount);
        const reduced = original - multiplyMinorByPercent(original, reductionPct);
        return { ...tx, amount: formatMinorToMoney(reduced < 0n ? 0n : reduced) };
      });
      scenarioAssumptions.push(
        `Simulates reducing ${scenario?.categoryId ? 'selected category' : 'all variable'} spending by ${reductionPct}%.`
      );
    }

    if (monthlyIncreaseMinor > 0n) {
      scenarioCopy.monthlySavingsTarget = formatMinorToMoney(
        parseMoneyToMinor(scenarioCopy.monthlySavingsTarget || '0') + monthlyIncreaseMinor
      );
      scenarioAssumptions.push(
        `Increases monthly savings target by ${baseCopy.currency || 'INR'} ${formatMinorToMoney(monthlyIncreaseMinor)}.`
      );
    }
  } else if (scenarioType === 'budget_adjustment' && scenarioCopy.budgets?.categories) {
    const adjMinor = parseMoneyToMinor(scenario?.budgetLimitAdjustment || '0');
    scenarioCopy.budgets.categories = scenarioCopy.budgets.categories.map((cat) => {
      if (scenario?.categoryId && cat.categoryId !== scenario.categoryId) return cat;
      const nextLimit = parseMoneyToMinor(cat.limit) + adjMinor;
      return { ...cat, limit: formatMinorToMoney(nextLimit < 0n ? 0n : nextLimit) };
    });
    scenarioAssumptions.push(
      `Simulates adjusting ${scenario?.categoryId ? 'selected category' : 'category'} budget limit by ${baseCopy.currency || 'INR'} ${formatMinorToMoney(adjMinor)}.`
    );
  }

  const baselineProjection = calculateFinancialProjection(baseCopy);
  const scenarioProjection = calculateFinancialProjection(scenarioCopy);

  const hasOpeningBalance = baselineProjection.openingBalance.reliable;
  const baselineEndMinor = hasOpeningBalance
    ? parseMoneyToMinor(baselineProjection.summary.projectedClosingBalance)
    : parseMoneyToMinor(baselineProjection.summary.projectedNetCashFlow);
  const scenarioEndMinor = hasOpeningBalance
    ? parseMoneyToMinor(scenarioProjection.summary.projectedClosingBalance)
    : parseMoneyToMinor(scenarioProjection.summary.projectedNetCashFlow);

  const balanceDiffMinor = scenarioEndMinor - baselineEndMinor;
  const reserveBreached = hasOpeningBalance && scenarioProjection.summary.reserveBreachDate !== null;
  const newlyBreachesReserve =
    reserveBreached && baselineProjection.summary.reserveBreachDate === null;
  const negativeBalance = hasOpeningBalance && scenarioProjection.summary.negativeBalanceDate !== null;

  const outcome = deriveNeutralOutcome({
    hasOpeningBalance,
    reserveBreached,
    negativeBalance,
    insufficientData: baselineProjection.confidence.level === 'insufficient',
  });

  // Daily delta series for side-by-side comparison charts.
  const comparisonSeries = baselineProjection.dailyProjections.map((baseDay, idx) => {
    const scenDay = scenarioProjection.dailyProjections[idx];
    return {
      date: baseDay.date,
      baselineBalance: hasOpeningBalance
        ? baseDay.projectedClosingBalance
        : baseDay.projectedCumulativeNetCashFlow,
      scenarioBalance: hasOpeningBalance
        ? scenDay.projectedClosingBalance
        : scenDay.projectedCumulativeNetCashFlow,
      difference: formatMinorToMoney(
        parseMoneyToMinor(
          hasOpeningBalance ? scenDay.projectedClosingBalance : scenDay.projectedCumulativeNetCashFlow
        ) -
          parseMoneyToMinor(
            hasOpeningBalance ? baseDay.projectedClosingBalance : baseDay.projectedCumulativeNetCashFlow
          )
      ),
    };
  });

  return {
    scenarioId: scenario?.scenarioId ?? null,
    type: scenarioType,
    description: scenario?.description ?? '',
    effectiveDate,
    delayDays,
    currency: baselineProjection.currency,
    horizonDays: effectiveHorizon,
    hasOpeningBalance,
    outcome,
    baseline: {
      projectedBalance: baselineProjection.summary.projectedClosingBalance,
      projectedNetCashFlow: baselineProjection.summary.projectedNetCashFlow,
      lowestProjectedBalance: baselineProjection.summary.lowestProjectedBalance,
      reserveBreachDate: baselineProjection.summary.reserveBreachDate,
      runwayDays: baselineProjection.runway.days,
      estimatedMonthlySavings: baselineProjection.savingsProjection.estimatedMonthlySavings,
    },
    scenario: {
      projectedBalance: scenarioProjection.summary.projectedClosingBalance,
      projectedNetCashFlow: scenarioProjection.summary.projectedNetCashFlow,
      lowestProjectedBalance: scenarioProjection.summary.lowestProjectedBalance,
      reserveBreachDate: scenarioProjection.summary.reserveBreachDate,
      runwayDays: scenarioProjection.runway.days,
      estimatedMonthlySavings: scenarioProjection.savingsProjection.estimatedMonthlySavings,
    },
    impact: {
      balanceDifference: formatMinorToMoney(balanceDiffMinor),
      reserveBreached,
      newlyBreachesReserve,
      negativeBalance,
      budgetForecasts: scenarioProjection.budgetForecasts,
    },
    comparisonSeries,
    assumptions: [...scenarioAssumptions, ...scenarioProjection.confidence.assumptions],
    generatedAt: nowIso,
  };
}

/**
 * Compares buying today vs delaying by 7, 15, or custom days.
 */
export function compareDelayedPurchases({
  baselineInput,
  scenario,
  delayOptions = [0, 7, 15],
  horizonDays,
  userReserve,
  nowIso = new Date().toISOString(),
}) {
  return delayOptions.map((days) => {
    const result = simulateFinancialScenario({
      baselineInput,
      scenario: {
        ...scenario,
        delayDays: days,
      },
      horizonDays,
      userReserve,
      nowIso,
    });
    return {
      delayDays: days,
      effectiveDate: result.effectiveDate,
      projectedBalance: result.scenario.projectedBalance,
      projectedNetCashFlow: result.scenario.projectedNetCashFlow,
      lowestProjectedBalance: result.scenario.lowestProjectedBalance,
      reserveBreached: result.impact.reserveBreached,
      outcome: result.outcome,
    };
  });
}
