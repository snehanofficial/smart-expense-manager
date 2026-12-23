import { FORECAST_CONFIDENCE_LEVELS } from '../constants/index.js';
import {
  addDaysToDateOnly,
  diffDaysDateOnly,
  expandObligationDates,
  getMonthBounds,
} from './dates.js';
import {
  computePercentStringOrNull,
  divideMinorHalfUp,
  formatMinorToMoney,
  medianMinor,
  parseMoneyToMinor,
} from './money.js';

const NON_ORDINARY_KEYWORDS = [
  'self transfer',
  'own account',
  'internal transfer',
  'transfer to self',
  'transfer between accounts',
];

function isExcludedTransfer(tx) {
  if (tx.kind === 'TRANSFER' || tx.isTransfer === true) {
    return true;
  }
  const desc = String(tx.description || '').toLowerCase();
  return NON_ORDINARY_KEYWORDS.some((kw) => desc.includes(kw));
}

function isRefund(tx) {
  if (tx.kind === 'REFUND' || tx.isRefund === true) {
    return true;
  }
  const desc = String(tx.description || '').toLowerCase();
  return desc.includes('refund') || desc.includes('cashback reversal');
}

function isConfirmedObligation(obligation) {
  const status = String(obligation?.status || '').toUpperCase();
  return status === 'CONFIRMED';
}

function determineConfidenceLevel({ observedHistoryDays, confirmedCount, hasOpeningBalance }) {
  if (observedHistoryDays < 7 && confirmedCount === 0) {
    return FORECAST_CONFIDENCE_LEVELS.INSUFFICIENT;
  }
  if (observedHistoryDays < 14 || !hasOpeningBalance) {
    return FORECAST_CONFIDENCE_LEVELS.PRELIMINARY;
  }
  if (observedHistoryDays < 28) {
    return FORECAST_CONFIDENCE_LEVELS.REASONABLE;
  }
  return FORECAST_CONFIDENCE_LEVELS.STRONG;
}

/**
 * Pure, deterministic Financial Foresight Engine.
 * Performs zero network or database I/O and uses BigInt minor-unit arithmetic.
 *
 * Distinguishes:
 * - Opening balance (user-confirmed only; never fabricated from historical net cash flow)
 * - Confirmed obligations (scheduled recurring/one-off items with status CONFIRMED)
 * - Estimated variable expenditure (derived from historical observation window, trimmed/median safe)
 * - Transfers & refunds (excluded from ordinary expenses and not double-counted as income)
 */
export function calculateFinancialProjection({
  openingBalance = null,
  openingBalanceSource = null,
  transactions = [],
  obligations = [],
  expectedIncome = [],
  budgets = null,
  startDate,
  horizonDays = 30,
  historyDays = 28,
  reserveAmount = null,
  currency = 'INR',
  monthlySavingsTarget = null,
  nowIso = new Date().toISOString(),
}) {
  if (!startDate) {
    throw new Error('startDate (YYYY-MM-DD) is required for financial projection.');
  }

  const safeHorizon = Math.max(1, Math.min(90, Number(horizonDays) || 30));
  const safeHistoryWindow = Math.max(7, Math.min(90, Number(historyDays) || 28));
  const windowEnd = addDaysToDateOnly(startDate, safeHorizon - 1);
  const historyEnd = addDaysToDateOnly(startDate, -1);
  const historyStart = addDaysToDateOnly(startDate, -safeHistoryWindow);

  const hasOpeningBalance =
    openingBalance !== null && openingBalance !== undefined && String(openingBalance).trim() !== '';
  const openingMinor = hasOpeningBalance ? parseMoneyToMinor(openingBalance) : null;
  const reserveMinor =
    reserveAmount !== null && reserveAmount !== undefined && String(reserveAmount).trim() !== ''
      ? parseMoneyToMinor(reserveAmount)
      : null;

  // 1. Filter eligible historical transactions (exclude transfers and refunds from ordinary spend/income).
  const eligibleExpenses = [];
  const eligibleIncome = [];
  let excludedTransferCount = 0;
  let excludedRefundCount = 0;

  for (const tx of transactions) {
    if (isExcludedTransfer(tx)) {
      excludedTransferCount += 1;
      continue;
    }
    if (isRefund(tx)) {
      excludedRefundCount += 1;
      continue;
    }
    if (tx.date < historyStart || tx.date > historyEnd) {
      continue;
    }
    const txType = String(tx.type || '').toUpperCase();
    const amountMinor = parseMoneyToMinor(tx.amount);
    if (amountMinor <= 0n) continue;

    if (txType === 'EXPENSE') {
      eligibleExpenses.push({ ...tx, amountMinor });
    } else if (txType === 'INCOME') {
      eligibleIncome.push({ ...tx, amountMinor });
    }
  }

  // Distinct active days with any recorded transaction in observation window
  const observedDaysSet = new Set();
  for (const tx of eligibleExpenses) observedDaysSet.add(tx.date);
  for (const tx of eligibleIncome) observedDaysSet.add(tx.date);
  const observedHistoryDays = observedDaysSet.size;

  // Daily expense totals across the observation window for robust average / median check.
  const dailyExpenseTotals = new Map();
  const categoryHistoryMinor = new Map();
  let totalHistoricalExpenseMinor = 0n;
  let totalHistoricalIncomeMinor = 0n;

  for (const tx of eligibleExpenses) {
    totalHistoricalExpenseMinor += tx.amountMinor;
    dailyExpenseTotals.set(tx.date, (dailyExpenseTotals.get(tx.date) ?? 0n) + tx.amountMinor);
    if (tx.categoryId) {
      categoryHistoryMinor.set(
        tx.categoryId,
        (categoryHistoryMinor.get(tx.categoryId) ?? 0n) + tx.amountMinor
      );
    }
  }

  for (const tx of eligibleIncome) {
    totalHistoricalIncomeMinor += tx.amountMinor;
  }

  // Use confirmed obligations to identify recurring expense merchants so we avoid double-counting them in variable spend.
  const confirmedObligations = obligations.filter(isConfirmedObligation);
  const confirmedMerchants = new Set(
    confirmedObligations
      .filter((ob) => String(ob.type || 'EXPENSE').toUpperCase() === 'EXPENSE')
      .map((ob) => String(ob.merchant || '').trim().toLowerCase())
      .filter(Boolean)
  );

  // Build variable-only expense total (excluding transactions matching confirmed obligations).
  let variableHistoryTotalMinor = 0n;
  for (const tx of eligibleExpenses) {
    const desc = String(tx.description || '').toLowerCase();
    const isLikelyCoveredByObligation = [...confirmedMerchants].some(
      (merchant) => merchant.length >= 3 && desc.includes(merchant)
    );
    if (!isLikelyCoveredByObligation) {
      variableHistoryTotalMinor += tx.amountMinor;
    }
  }

  // Robust daily variable spending estimate:
  // If we have sufficient days (>= 14) and there's an extreme spike (> 3x median of non-zero days), blend/cap.
  const rawDailyAvgMinor =
    safeHistoryWindow > 0 ? divideMinorHalfUp(variableHistoryTotalMinor, safeHistoryWindow) : 0n;

  let estimatedDailyVariableMinor = rawDailyAvgMinor;
  const nonZeroDays = [...dailyExpenseTotals.values()].filter((v) => v > 0n);
  if (nonZeroDays.length >= 5) {
    const med = medianMinor(nonZeroDays);
    // Cap daily estimate at the raw average unless an extreme outlier skews it.
    if (med > 0n && rawDailyAvgMinor > med * 3n) {
      // Winsorize daily values at 3x median to avoid one-off purchases inflating daily projections.
      let winsorizedTotal = 0n;
      const cap = med * 3n;
      for (const tx of eligibleExpenses) {
        const desc = String(tx.description || '').toLowerCase();
        const covered = [...confirmedMerchants].some((m) => m.length >= 3 && desc.includes(m));
        if (!covered) {
          winsorizedTotal += tx.amountMinor > cap ? cap : tx.amountMinor;
        }
      }
      estimatedDailyVariableMinor = divideMinorHalfUp(winsorizedTotal, safeHistoryWindow);
    }
  }

  // 2. Map confirmed obligations and explicit expected income onto exact calendar dates in [startDate, windowEnd].
  const scheduledExpenseByDate = new Map();
  const scheduledIncomeByDate = new Map();
  const upcomingObligations = [];

  for (const ob of confirmedObligations) {
    const obType = String(ob.type || 'EXPENSE').toUpperCase();
    const amountMinor = parseMoneyToMinor(ob.amount);
    if (amountMinor <= 0n) continue;

    const occurrenceDates = expandObligationDates({
      nextDueDate: ob.nextDueDate,
      frequency: ob.frequency,
      windowStart: startDate,
      windowEnd,
    });

    for (const occDate of occurrenceDates) {
      upcomingObligations.push({
        id: ob.id,
        merchant: ob.merchant,
        type: obType,
        amount: formatMinorToMoney(amountMinor),
        dueDate: occDate,
        frequency: ob.frequency,
        source: ob.source ?? 'USER_CONFIRMED',
        categoryId: ob.categoryId ?? null,
      });

      if (obType === 'INCOME') {
        scheduledIncomeByDate.set(occDate, (scheduledIncomeByDate.get(occDate) ?? 0n) + amountMinor);
      } else {
        scheduledExpenseByDate.set(occDate, (scheduledExpenseByDate.get(occDate) ?? 0n) + amountMinor);
      }
    }
  }

  for (const inc of expectedIncome) {
    const amountMinor = parseMoneyToMinor(inc.amount);
    if (amountMinor <= 0n) continue;
    if (inc.date && inc.date >= startDate && inc.date <= windowEnd) {
      scheduledIncomeByDate.set(inc.date, (scheduledIncomeByDate.get(inc.date) ?? 0n) + amountMinor);
    }
  }

  upcomingObligations.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.merchant.localeCompare(b.merchant));

  // 3. Build day-by-day cash-flow projection.
  const dailyProjections = [];
  let runningBalanceMinor = hasOpeningBalance ? openingMinor : 0n;
  let totalExpectedIncomeMinor = 0n;
  let totalConfirmedObligationsMinor = 0n;
  let totalEstimatedVariableMinor = 0n;
  let reserveBreachDate = null;
  let negativeBalanceDate = null;
  let lowestProjectedBalanceMinor = runningBalanceMinor;

  for (let i = 0; i < safeHorizon; i += 1) {
    const date = addDaysToDateOnly(startDate, i);
    const dayOpeningMinor = runningBalanceMinor;
    const dayIncomeMinor = scheduledIncomeByDate.get(date) ?? 0n;
    const dayConfirmedMinor = scheduledExpenseByDate.get(date) ?? 0n;
    const dayVariableMinor = estimatedDailyVariableMinor;
    const dayClosingMinor = dayOpeningMinor + dayIncomeMinor - dayConfirmedMinor - dayVariableMinor;

    totalExpectedIncomeMinor += dayIncomeMinor;
    totalConfirmedObligationsMinor += dayConfirmedMinor;
    totalEstimatedVariableMinor += dayVariableMinor;

    if (dayClosingMinor < lowestProjectedBalanceMinor) {
      lowestProjectedBalanceMinor = dayClosingMinor;
    }

    if (hasOpeningBalance && reserveMinor !== null && reserveBreachDate === null && dayClosingMinor < reserveMinor) {
      reserveBreachDate = date;
    }
    if (hasOpeningBalance && negativeBalanceDate === null && dayClosingMinor < 0n) {
      negativeBalanceDate = date;
    }

    dailyProjections.push({
      date,
      openingBalance: hasOpeningBalance ? formatMinorToMoney(dayOpeningMinor) : null,
      cumulativeNetCashFlow: !hasOpeningBalance ? formatMinorToMoney(dayOpeningMinor) : null,
      expectedIncome: formatMinorToMoney(dayIncomeMinor),
      confirmedObligations: formatMinorToMoney(dayConfirmedMinor),
      estimatedVariableExpenses: formatMinorToMoney(dayVariableMinor),
      projectedClosingBalance: hasOpeningBalance ? formatMinorToMoney(dayClosingMinor) : null,
      projectedCumulativeNetCashFlow: !hasOpeningBalance ? formatMinorToMoney(dayClosingMinor) : null,
      isBelowReserve: hasOpeningBalance && reserveMinor !== null ? dayClosingMinor < reserveMinor : false,
    });

    runningBalanceMinor = dayClosingMinor;
  }

  // 4. Financial runway (only calculated when opening balance is reliable and net daily outflow > 0).
  const totalOutflowMinor = totalConfirmedObligationsMinor + totalEstimatedVariableMinor;
  const totalNetFlowMinor = totalExpectedIncomeMinor - totalOutflowMinor;
  const avgDailyNetOutflowMinor =
    totalNetFlowMinor < 0n ? divideMinorHalfUp(-totalNetFlowMinor, safeHorizon) : 0n;

  let runwayDays = null;
  let runwayBasis = 'not_applicable';
  if (!hasOpeningBalance) {
    runwayBasis = 'missing_opening_balance';
  } else if (openingMinor <= 0n) {
    runwayDays = 0;
    runwayBasis = 'non_positive_balance';
  } else if (avgDailyNetOutflowMinor > 0n) {
    // Walk forward up to 365 days using confirmed obligations/income cadence rather than blind division.
    let simBalance = openingMinor;
    let daysUntilDepleted = null;
    for (let dayOffset = 0; dayOffset < 365; dayOffset += 1) {
      const d = addDaysToDateOnly(startDate, dayOffset);
      const dayInc = scheduledIncomeByDate.get(d) ?? 0n;
      const dayConf = scheduledExpenseByDate.get(d) ?? 0n;
      simBalance = simBalance + dayInc - dayConf - estimatedDailyVariableMinor;
      if (simBalance <= 0n) {
        daysUntilDepleted = dayOffset + 1;
        break;
      }
    }
    if (daysUntilDepleted !== null) {
      runwayDays = daysUntilDepleted;
      runwayBasis = 'cash_flow_model';
    } else {
      // Fallback: project beyond horizon using average daily net outflow.
      runwayDays = Number(openingMinor / avgDailyNetOutflowMinor);
      runwayBasis = 'average_net_outflow';
    }
  } else {
    runwayBasis = 'positive_or_neutral_cash_flow';
  }

  // 5. Budget exhaustion forecasts.
  const budgetForecasts = [];
  if (budgets && budgets.month) {
    const { from: monthFrom, to: monthTo, daysInMonth } = getMonthBounds(budgets.month);
    const daysElapsed = Math.max(1, Math.min(daysInMonth, diffDaysDateOnly(monthFrom, startDate) + 1));
    const daysRemaining = Math.max(0, diffDaysDateOnly(startDate, monthTo));

    const categoryItems = Array.isArray(budgets.categories) ? budgets.categories : [];
    for (const cat of categoryItems) {
      const limitMinor = parseMoneyToMinor(cat.limit);
      const spentMinor = parseMoneyToMinor(cat.spent);
      const remainingMinor = limitMinor - spentMinor;

      // Daily spend pace: prefer historical category window if available, else month-to-date pace.
      const histMinor = categoryHistoryMinor.get(cat.categoryId) ?? 0n;
      const histDailyMinor = histMinor > 0n ? divideMinorHalfUp(histMinor, safeHistoryWindow) : 0n;
      const mtdDailyMinor = divideMinorHalfUp(spentMinor, daysElapsed);
      const dailyPaceMinor = histDailyMinor > 0n ? histDailyMinor : mtdDailyMinor;

      const projectedRemainingMinor = dailyPaceMinor * BigInt(daysRemaining);
      const projectedFinalMinor = spentMinor + projectedRemainingMinor;
      const varianceMinor = limitMinor - projectedFinalMinor;

      let estimatedExhaustionDate = null;
      let status = 'on_track';
      if (spentMinor > limitMinor) {
        status = 'exceeded';
      } else if (remainingMinor > 0n && dailyPaceMinor > 0n) {
        const daysToExhaust = Number(divideMinorHalfUp(remainingMinor, dailyPaceMinor));
        if (daysToExhaust <= daysRemaining) {
          estimatedExhaustionDate = addDaysToDateOnly(startDate, Math.max(0, daysToExhaust));
          status = 'projected_overrun';
        } else if (projectedFinalMinor * 100n >= limitMinor * 85n) {
          status = 'tight';
        }
      }

      const categoryConfidence =
        histMinor > 0n && observedHistoryDays >= 14
          ? FORECAST_CONFIDENCE_LEVELS.REASONABLE
          : observedHistoryDays >= 7
            ? FORECAST_CONFIDENCE_LEVELS.PRELIMINARY
            : FORECAST_CONFIDENCE_LEVELS.INSUFFICIENT;

      budgetForecasts.push({
        categoryId: cat.categoryId,
        categoryName: cat.categoryName,
        limit: formatMinorToMoney(limitMinor),
        actualSpent: formatMinorToMoney(spentMinor),
        remaining: formatMinorToMoney(remainingMinor),
        dailyPace: formatMinorToMoney(dailyPaceMinor),
        projectedFinalSpend: formatMinorToMoney(projectedFinalMinor),
        projectedVariance: formatMinorToMoney(varianceMinor),
        estimatedExhaustionDate,
        status,
        confidence: categoryConfidence,
        explanation:
          dailyPaceMinor > 0n
            ? `Projected using ${formatMinorToMoney(dailyPaceMinor)}/day pace over ${daysRemaining} remaining days in ${budgets.month}.`
            : `No recent spending recorded in this category for the current forecast window.`,
      });
    }
  }

  // 6. Savings projection.
  const currentRecordedSavingsMinor = totalHistoricalIncomeMinor - totalHistoricalExpenseMinor;
  const savingsRatePercent = computePercentStringOrNull(
    currentRecordedSavingsMinor,
    totalHistoricalIncomeMinor
  );
  const projectedMonthlySavingsMinor =
    safeHorizon === 30
      ? totalNetFlowMinor
      : divideMinorHalfUp(totalNetFlowMinor * 30n, BigInt(safeHorizon));
  const targetMinor =
    monthlySavingsTarget !== null && monthlySavingsTarget !== undefined && String(monthlySavingsTarget).trim() !== ''
      ? parseMoneyToMinor(monthlySavingsTarget)
      : null;

  const savingsProjection = {
    currentWindowIncome: formatMinorToMoney(totalHistoricalIncomeMinor),
    currentWindowExpenses: formatMinorToMoney(totalHistoricalExpenseMinor),
    currentWindowNetSavings: formatMinorToMoney(currentRecordedSavingsMinor),
    savingsRatePercent,
    estimatedMonthlySavings: formatMinorToMoney(projectedMonthlySavingsMinor),
    projectedHorizonNetChange: formatMinorToMoney(totalNetFlowMinor),
    monthlyTarget: targetMinor !== null ? formatMinorToMoney(targetMinor) : null,
    targetDifference: targetMinor !== null ? formatMinorToMoney(projectedMonthlySavingsMinor - targetMinor) : null,
  };

  // 7. Confidence and transparent assumptions.
  const confidenceLevel = determineConfidenceLevel({
    observedHistoryDays,
    confirmedCount: upcomingObligations.length,
    hasOpeningBalance,
  });

  const assumptions = [
    `Based on ${observedHistoryDays} active days within the last ${safeHistoryWindow} days and ${upcomingObligations.length} confirmed upcoming obligation${upcomingObligations.length === 1 ? '' : 's'}.`,
    `Estimated variable daily spending is ${currency} ${formatMinorToMoney(estimatedDailyVariableMinor)}/day (confirmed obligations are excluded to prevent double-counting).`,
  ];

  if (!hasOpeningBalance) {
    assumptions.push(
      'No opening balance has been provided, so absolute available bank balance is not claimed. Net cash-flow change is shown instead.'
    );
  }
  if (excludedTransferCount > 0) {
    assumptions.push(`Excluded ${excludedTransferCount} internal transfer record${excludedTransferCount === 1 ? '' : 's'} from spending.`);
  }
  if (excludedRefundCount > 0) {
    assumptions.push(`Excluded ${excludedRefundCount} refund record${excludedRefundCount === 1 ? '' : 's'} from ordinary expenses.`);
  }
  if (upcomingObligations.filter((o) => o.type === 'INCOME').length === 0 && expectedIncome.length === 0) {
    assumptions.push('No confirmed future income is scheduled inside this forecast horizon.');
  }

  return {
    currency,
    startDate,
    endDate: windowEnd,
    horizonDays: safeHorizon,
    historyDays: safeHistoryWindow,
    openingBalance: {
      amount: hasOpeningBalance ? formatMinorToMoney(openingMinor) : null,
      source: hasOpeningBalance ? (openingBalanceSource || 'user_confirmed') : 'missing',
      reliable: hasOpeningBalance,
    },
    minimumReserve: reserveMinor !== null ? formatMinorToMoney(reserveMinor) : null,
    summary: {
      projectedClosingBalance: hasOpeningBalance ? formatMinorToMoney(runningBalanceMinor) : null,
      projectedNetCashFlow: formatMinorToMoney(totalNetFlowMinor),
      lowestProjectedBalance: hasOpeningBalance ? formatMinorToMoney(lowestProjectedBalanceMinor) : null,
      totalExpectedIncome: formatMinorToMoney(totalExpectedIncomeMinor),
      totalConfirmedObligations: formatMinorToMoney(totalConfirmedObligationsMinor),
      totalEstimatedVariableExpenses: formatMinorToMoney(totalEstimatedVariableMinor),
      estimatedDailyVariableExpense: formatMinorToMoney(estimatedDailyVariableMinor),
      reserveBreachDate,
      negativeBalanceDate,
    },
    runway: {
      days: runwayDays,
      basis: runwayBasis,
      nextExpectedIncomeDate:
        upcomingObligations.find((o) => o.type === 'INCOME')?.dueDate ?? null,
      minimumReserve: reserveMinor !== null ? formatMinorToMoney(reserveMinor) : null,
      reserveBreachDate,
    },
    savingsProjection,
    budgetForecasts,
    upcomingObligations,
    dailyProjections,
    confidence: {
      level: confidenceLevel,
      observedHistoryDays,
      historyWindowDays: safeHistoryWindow,
      confirmedObligationCount: upcomingObligations.length,
      assumptions,
    },
    generatedAt: nowIso,
  };
}
