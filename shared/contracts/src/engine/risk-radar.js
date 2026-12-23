import {
  RISK_INSIGHT_SEVERITIES,
  RISK_INSIGHT_TYPES,
} from '../constants/index.js';
import { addDaysToDateOnly, diffDaysDateOnly } from './dates.js';
import {
  computePercentStringOrNull,
  formatMinorToMoney,
  medianMinor,
  parseMoneyToMinor,
} from './money.js';

function absMinor(val) {
  return val < 0n ? -val : val;
}

/**
 * Computes robust Median Absolute Deviation (MAD) and modified Z-score flag.
 * Returns null score when MAD === 0 (handled separately as specified).
 */
function evaluateDeviationFromMedian(amountMinor, historyMinors) {
  if (historyMinors.length < 4) {
    return { median: 0n, mad: 0n, isUnusual: false, method: 'insufficient_history' };
  }
  const med = medianMinor(historyMinors);
  const deviations = historyMinors.map((v) => absMinor(v - med));
  const mad = medianMinor(deviations);

  if (mad === 0n) {
    // Handle MAD === 0 separately: require amount >= 2.5x median and meaningful difference (> 100.00).
    const diff = amountMinor - med;
    const isUnusual = med > 0n && amountMinor * 2n >= med * 5n && diff >= 10000n;
    return { median: med, mad: 0n, isUnusual, method: 'zero_mad_ratio' };
  }

  // Modified Z-score: Zr = 0.6745 * (x - median) / MAD
  // Trigger when Zr >= 3.5 (i.e., 6745 * diff >= 35000 * mad) and diff >= 100.00.
  const diff = amountMinor - med;
  const isUnusual = diff > 0n && diff * 6745n >= mad * 35000n && diff >= 10000n;
  return { median: med, mad, isUnusual, method: 'modified_z_score' };
}

function normalizeMerchantKey(description) {
  return String(description || '')
    .toLowerCase()
    .replaceAll(/[^a-z0-9\s]/g, ' ')
    .replaceAll(/\s+/g, ' ')
    .trim()
    .slice(0, 40);
}

function inferFrequencyFromIntervals(intervals) {
  if (intervals.length === 0) return null;
  const sorted = [...intervals].toSorted((a, b) => a - b);
  const medianInterval = sorted[Math.floor(sorted.length / 2)];
  if (medianInterval >= 5 && medianInterval <= 9) return 'WEEKLY';
  if (medianInterval >= 12 && medianInterval <= 17) return 'FORTNIGHTLY';
  if (medianInterval >= 25 && medianInterval <= 35) return 'MONTHLY';
  if (medianInterval >= 80 && medianInterval <= 100) return 'QUARTERLY';
  if (medianInterval >= 350 && medianInterval <= 380) return 'ANNUALLY';
  return null;
}

/**
 * Pure, deterministic Personal Financial Risk Radar engine.
 * Consumes verified transactions + Financial Foresight projection output.
 * Never claims fraud; every insight carries evidence, explanation, and a neutral action.
 */
export function analyzeFinancialRisks({
  transactions = [],
  projection = null,
  confirmedObligations = [],
  dismissedKeys = new Set(),
  asOfDate,
  currency = 'INR',
  nowIso = new Date().toISOString(),
}) {
  if (!asOfDate) {
    throw new Error('asOfDate (YYYY-MM-DD) is required for risk analysis.');
  }

  const expenses = transactions
    .filter((tx) => String(tx.type).toUpperCase() === 'EXPENSE' && tx.date <= asOfDate)
    .map((tx) => ({ ...tx, amountMinor: parseMoneyToMinor(tx.amount) }))
    .filter((tx) => tx.amountMinor > 0n);

  const insights = [];
  const seenKeys = new Set();

  const pushInsight = (insight) => {
    if (seenKeys.has(insight.insightKey)) return;
    seenKeys.add(insight.insightKey);
    const isDismissed = dismissedKeys instanceof Set
      ? dismissedKeys.has(insight.insightKey)
      : Array.isArray(dismissedKeys) && dismissedKeys.includes(insight.insightKey);

    insights.push({
      ...insight,
      status: isDismissed ? 'dismissed' : 'active',
      createdAt: nowIso,
    });
  };

  // Distinct history span
  const dates = expenses.map((e) => e.date).toSorted();
  const historySpanDays = dates.length >= 2 ? diffDaysDateOnly(dates[0], asOfDate) + 1 : dates.length;
  const hasSufficientHistory = expenses.length >= 5 && historySpanDays >= 14;

  // 1. Spending drift detection (current 28d vs previous 28d baseline, by category)
  if (hasSufficientHistory) {
    const curStart = addDaysToDateOnly(asOfDate, -27);
    const prevEnd = addDaysToDateOnly(curStart, -1);
    const prevStart = addDaysToDateOnly(prevEnd, -27);

    const curByCat = new Map();
    const prevByCat = new Map();
    const catNames = new Map();

    for (const tx of expenses) {
      if (!tx.categoryId) continue;
      catNames.set(tx.categoryId, tx.categoryName || 'Category');
      if (tx.date >= curStart && tx.date <= asOfDate) {
        curByCat.set(tx.categoryId, (curByCat.get(tx.categoryId) ?? 0n) + tx.amountMinor);
      } else if (tx.date >= prevStart && tx.date <= prevEnd) {
        prevByCat.set(tx.categoryId, (prevByCat.get(tx.categoryId) ?? 0n) + tx.amountMinor);
      }
    }

    for (const [catId, curTotal] of curByCat.entries()) {
      const prevTotal = prevByCat.get(catId) ?? 0n;
      // Do not compute percentage change when baseline is zero.
      if (prevTotal <= 0n) continue;
      const diff = curTotal - prevTotal;
      // Meaningful change >= 25% and material amount >= 500.00
      if (diff >= 50000n && diff * 100n >= prevTotal * 25n) {
        const changePct = computePercentStringOrNull(diff, prevTotal);
        const catName = catNames.get(catId);
        pushInsight({
          insightKey: `drift:${catId}:${asOfDate.slice(0, 7)}`,
          type: RISK_INSIGHT_TYPES.SPENDING_DRIFT,
          severity: diff * 100n >= prevTotal * 50n ? RISK_INSIGHT_SEVERITIES.WARNING : RISK_INSIGHT_SEVERITIES.INFO,
          title: `${catName} spending increased`,
          explanation: `${catName} spending over the last 28 days is ${changePct}% higher than the preceding 28-day baseline.`,
          evidence: {
            categoryId: catId,
            categoryName: catName,
            current28Day: formatMinorToMoney(curTotal),
            previous28Day: formatMinorToMoney(prevTotal),
            difference: formatMinorToMoney(diff),
            changePercent: changePct,
            currency,
          },
          suggestedAction: {
            type: 'review_category',
            label: `Review ${catName.toLowerCase()} expenses`,
            href: '/expenses',
          },
          confidence: historySpanDays >= 56 ? 'strong' : 'reasonable',
        });
      }
    }
  }

  // 2. Unusual transaction detection (category-level MAD, never claiming fraud)
  if (hasSufficientHistory) {
    const recentStart = addDaysToDateOnly(asOfDate, -14);
    const byCategoryHistory = new Map();
    for (const tx of expenses) {
      if (!tx.categoryId) continue;
      if (!byCategoryHistory.has(tx.categoryId)) byCategoryHistory.set(tx.categoryId, []);
      byCategoryHistory.get(tx.categoryId).push(tx);
    }

    for (const [catId, catTxs] of byCategoryHistory.entries()) {
      for (const tx of catTxs) {
        if (tx.date < recentStart) continue;
        const baselineValues = catTxs.filter((other) => other.id !== tx.id).map((other) => other.amountMinor);
        const check = evaluateDeviationFromMedian(tx.amountMinor, baselineValues);
        if (check.isUnusual) {
          const catName = tx.categoryName || 'this category';
          pushInsight({
            insightKey: `unusual:${tx.id}`,
            type: RISK_INSIGHT_TYPES.UNUSUAL_TRANSACTION,
            severity: RISK_INSIGHT_SEVERITIES.INFO,
            title: `Higher-than-usual ${catName.toLowerCase()} transaction`,
            explanation: `This transaction of ${currency} ${formatMinorToMoney(tx.amountMinor)} is higher than your usual spending in ${catName} (median ${currency} ${formatMinorToMoney(check.median)}).`,
            evidence: {
              transactionId: tx.id,
              date: tx.date,
              amount: formatMinorToMoney(tx.amountMinor),
              categoryMedian: formatMinorToMoney(check.median),
              categoryName: catName,
              method: check.method,
              description: tx.description || '',
              currency,
            },
            suggestedAction: {
              type: 'review_transaction',
              label: 'Review transaction',
              href: '/expenses',
            },
            confidence: 'reasonable',
          });
        }
      }
    }
  }

  // 3. Recurring payment identification (suggestions ONLY — never auto-confirmed)
  const confirmedMerchantSet = new Set(
    confirmedObligations
      .filter((o) => String(o.status).toUpperCase() === 'CONFIRMED')
      .map((o) => normalizeMerchantKey(o.merchant))
      .filter(Boolean)
  );

  const merchantGroups = new Map();
  for (const tx of expenses) {
    const key = normalizeMerchantKey(tx.description);
    if (key.length < 3 || confirmedMerchantSet.has(key)) continue;
    if (!merchantGroups.has(key)) merchantGroups.set(key, []);
    merchantGroups.get(key).push(tx);
  }

  const detectedRecurringSuggestions = [];
  for (const [key, txs] of merchantGroups.entries()) {
    if (txs.length < 2) continue;
    const sorted = [...txs].toSorted((a, b) => a.date.localeCompare(b.date));
    const intervals = [];
    for (let i = 1; i < sorted.length; i += 1) {
      intervals.push(diffDaysDateOnly(sorted[i - 1].date, sorted[i].date));
    }
    const frequency = inferFrequencyFromIntervals(intervals);
    if (!frequency) continue;

    // Check amount similarity (within 15% of median)
    const med = medianMinor(sorted.map((t) => t.amountMinor));
    const allSimilar = sorted.every((t) => absMinor(t.amountMinor - med) * 100n <= med * 15n);
    if (!allSimilar) continue;

    const lastTx = sorted[sorted.length - 1];
    const nextSuggestedDate = addDaysToDateOnly(
      lastTx.date,
      frequency === 'WEEKLY'
        ? 7
        : frequency === 'FORTNIGHTLY'
          ? 14
          : frequency === 'MONTHLY'
            ? 30
            : frequency === 'QUARTERLY'
              ? 90
              : 365
    );

    detectedRecurringSuggestions.push({
      insightKey: `recurring:${key}`,
      merchant: lastTx.description || key,
      estimatedAmount: formatMinorToMoney(med),
      frequency,
      occurrences: sorted.length,
      lastDate: lastTx.date,
      nextSuggestedDate,
      categoryId: lastTx.categoryId ?? null,
      status: 'SUGGESTED',
      source: 'DETECTED_SUGGESTION',
    });

    pushInsight({
      insightKey: `recurring:${key}`,
      type: RISK_INSIGHT_TYPES.RECURRING_PAYMENT,
      severity: RISK_INSIGHT_SEVERITIES.INFO,
      title: `Possible recurring payment: ${lastTx.description || key}`,
      explanation: `Observed ${sorted.length} similar payments around ${currency} ${formatMinorToMoney(med)} on a roughly ${frequency.toLowerCase()} interval. Confirm to include it in projections.`,
      evidence: {
        merchant: lastTx.description || key,
        estimatedAmount: formatMinorToMoney(med),
        frequency,
        occurrences: sorted.length,
        lastDate: lastTx.date,
        currency,
      },
      suggestedAction: {
        type: 'confirm_obligation',
        label: 'Confirm as recurring obligation',
        payload: {
          merchant: lastTx.description || key,
          amount: formatMinorToMoney(med),
          frequency,
          nextDueDate: nextSuggestedDate,
          categoryId: lastTx.categoryId ?? null,
        },
      },
      confidence: sorted.length >= 3 ? 'reasonable' : 'preliminary',
    });
  }

  // 4. Confirmed obligation clustering (next 7 days from asOfDate)
  if (projection?.upcomingObligations) {
    const clusterEnd = addDaysToDateOnly(asOfDate, 7);
    const soonObligations = projection.upcomingObligations.filter(
      (ob) => ob.type === 'EXPENSE' && ob.dueDate >= asOfDate && ob.dueDate <= clusterEnd
    );
    if (soonObligations.length >= 2) {
      let totalClusterMinor = 0n;
      for (const ob of soonObligations) totalClusterMinor += parseMoneyToMinor(ob.amount);

      pushInsight({
        insightKey: `cluster:${asOfDate}:${soonObligations.length}`,
        type: RISK_INSIGHT_TYPES.OBLIGATION_CLUSTERING,
        severity: projection.summary?.reserveBreachDate
          ? RISK_INSIGHT_SEVERITIES.CRITICAL
          : RISK_INSIGHT_SEVERITIES.WARNING,
        title: `${soonObligations.length} confirmed payments due within 7 days`,
        explanation: `Upcoming confirmed obligations total ${currency} ${formatMinorToMoney(totalClusterMinor)} between ${asOfDate} and ${clusterEnd}.`,
        evidence: {
          count: soonObligations.length,
          totalAmount: formatMinorToMoney(totalClusterMinor),
          windowStart: asOfDate,
          windowEnd: clusterEnd,
          items: soonObligations.map((ob) => ({
            merchant: ob.merchant,
            amount: ob.amount,
            dueDate: ob.dueDate,
          })),
          reserveBreachDate: projection.summary?.reserveBreachDate ?? null,
          currency,
        },
        suggestedAction: {
          type: 'review_obligations',
          label: 'Review upcoming obligations',
          href: '/outlook?tab=obligations',
        },
        confidence: 'strong',
      });
    }
  }

  // 5. Budget overrun risk from shared projection engine
  if (projection?.budgetForecasts) {
    for (const bf of projection.budgetForecasts) {
      if (bf.status !== 'projected_overrun' && bf.status !== 'exceeded') continue;
      pushInsight({
        insightKey: `budget_risk:${bf.categoryId}:${asOfDate.slice(0, 7)}`,
        type: RISK_INSIGHT_TYPES.BUDGET_RISK,
        severity: bf.status === 'exceeded' ? RISK_INSIGHT_SEVERITIES.CRITICAL : RISK_INSIGHT_SEVERITIES.WARNING,
        title:
          bf.status === 'exceeded'
            ? `${bf.categoryName} budget exceeded`
            : `${bf.categoryName} budget may be exceeded`,
        explanation:
          bf.status === 'exceeded'
            ? `Actual spend of ${currency} ${bf.actualSpent} is above the ${currency} ${bf.limit} budget limit.`
            : `At the current pace (${currency} ${bf.dailyPace}/day), projected spend is ${currency} ${bf.projectedFinalSpend} against a ${currency} ${bf.limit} limit.`,
        evidence: {
          categoryId: bf.categoryId,
          categoryName: bf.categoryName,
          actualSpent: bf.actualSpent,
          budgetLimit: bf.limit,
          projectedSpent: bf.projectedFinalSpend,
          estimatedExhaustionDate: bf.estimatedExhaustionDate,
          currency,
        },
        suggestedAction: {
          type: 'review_budget',
          label: `Review ${bf.categoryName.toLowerCase()} budget`,
          href: '/budgets',
        },
        confidence: bf.confidence,
      });
    }
  }

  // 6. Reserve breach risk from shared projection engine
  if (projection?.openingBalance?.reliable && projection?.summary?.reserveBreachDate) {
    pushInsight({
      insightKey: `reserve_risk:${projection.summary.reserveBreachDate}`,
      type: RISK_INSIGHT_TYPES.RESERVE_RISK,
      severity: projection.summary.negativeBalanceDate
        ? RISK_INSIGHT_SEVERITIES.CRITICAL
        : RISK_INSIGHT_SEVERITIES.WARNING,
      title: projection.summary.negativeBalanceDate
        ? 'Projected balance may drop below zero'
        : 'Projected balance may dip below reserve',
      explanation: `Based on current spending pace and confirmed obligations, projected available funds fall below your minimum reserve (${currency} ${projection.minimumReserve}) on ${projection.summary.reserveBreachDate}.`,
      evidence: {
        minimumReserve: projection.minimumReserve,
        reserveBreachDate: projection.summary.reserveBreachDate,
        lowestProjectedBalance: projection.summary.lowestProjectedBalance,
        negativeBalanceDate: projection.summary.negativeBalanceDate,
        currency,
      },
      suggestedAction: {
        type: 'open_simulator',
        label: 'Test spending scenarios',
        href: '/outlook?tab=simulator',
      },
      confidence: projection.confidence?.level || 'preliminary',
    });
  }

  return {
    asOfDate,
    currency,
    insufficientHistory: !hasSufficientHistory,
    historySpanDays,
    expenseCountAnalyzed: expenses.length,
    insights,
    detectedRecurringSuggestions,
    generatedAt: nowIso,
  };
}
