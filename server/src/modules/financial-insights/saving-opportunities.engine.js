import {
  DEFAULT_CURRENCY,
  SAVING_OPPORTUNITY_CONFIDENCE,
  SAVING_OPPORTUNITY_GROUPS,
  SAVING_OPPORTUNITY_TYPES,
} from '@smart-expense-manager/contracts';
import {
  computePercentageString,
  dividePaiseHalfUp,
  formatPaiseToMoney,
  parseMoneyToPaise,
} from '../../utils/money.js';

const CURRENCY_SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

const CONFIDENCE_LABELS = {
  [SAVING_OPPORTUNITY_CONFIDENCE.HIGH]: 'High confidence',
  [SAVING_OPPORTUNITY_CONFIDENCE.MODERATE]: 'Moderate confidence',
  [SAVING_OPPORTUNITY_CONFIDENCE.LIMITED]: 'Limited data',
};

const CONFIDENCE_RANK = {
  [SAVING_OPPORTUNITY_CONFIDENCE.HIGH]: 3,
  [SAVING_OPPORTUNITY_CONFIDENCE.MODERATE]: 2,
  [SAVING_OPPORTUNITY_CONFIDENCE.LIMITED]: 1,
};

const MAX_ACTIVE_RECOMMENDATIONS = 8;

// Discretionary keyword patterns used only to group existing transactions by description.
const DISCRETIONARY_PATTERNS = [
  {
    key: 'food-delivery',
    label: 'Food delivery',
    categoryHints: ['food', 'dining', 'eat'],
    keywords: [
      'swiggy',
      'zomato',
      'ubereats',
      'uber eats',
      'foodpanda',
      'dominos',
      'domino',
      'pizza',
      'burger',
      'delivery',
      'takeaway',
      'instamart',
      'blinkit',
      'zepto',
      'kfc',
      'mcdonald',
    ],
    suggestedReductionPercent: 30,
  },
  {
    key: 'coffee-snacks',
    label: 'Cafe & snacks',
    categoryHints: ['food', 'dining', 'personal'],
    keywords: ['coffee', 'cafe', 'starbucks', 'chai', 'tea', 'bakery', 'snack', 'dessert', 'juice'],
    suggestedReductionPercent: 30,
  },
  {
    key: 'ride-hailing',
    label: 'On-demand rides',
    categoryHints: ['transport', 'commute', 'travel'],
    keywords: ['uber', 'ola', 'rapido', 'cab', 'taxi', 'auto', 'rickshaw'],
    suggestedReductionPercent: 25,
  },
  {
    key: 'entertainment-streaming',
    label: 'Entertainment & outings',
    categoryHints: ['entertainment', 'leisure', 'misc'],
    keywords: [
      'movie',
      'cinema',
      'pvr',
      'inox',
      'netflix',
      'spotify',
      'prime',
      'hotstar',
      'game',
      'concert',
      'event',
    ],
    suggestedReductionPercent: 25,
  },
];

// Minimum thresholds in paise (₹1 = 100 paise)
const MIN_CATEGORY_SPEND_PAISE = 100000n; // ₹1,000
const MIN_PATTERN_SPEND_PAISE = 50000n; // ₹500
const MIN_REPEATED_SPEND_PAISE = 30000n; // ₹300
const MIN_MOM_INCREASE_PAISE = 40000n; // ₹400
const MIN_REMAINING_BUDGET_PAISE = 50000n; // ₹500
const MIN_SAVINGS_PAISE = 10000n; // ₹100/month minimum meaningful saving

/**
 * Formats integer paise for human-readable explanation text (e.g. "₹1,200" or "₹1,250.50").
 */
export function formatDisplayAmount(paise, currency = DEFAULT_CURRENCY) {
  const symbol = CURRENCY_SYMBOLS[currency] ?? `${currency} `;
  const isNegative = paise < 0n;
  const abs = isNegative ? -paise : paise;
  const whole = abs / 100n;
  const frac = abs % 100n;
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  const wholeText = Number(whole).toLocaleString(locale);
  const body = frac === 0n ? wholeText : `${wholeText}.${String(frac).padStart(2, '0')}`;
  return `${isNegative ? '-' : ''}${symbol}${body}`;
}

/**
 * Applies an integer percentage (0..100) to paise using half-up rounding.
 */
export function applyPercentagePaise(amountPaise, percent) {
  if (amountPaise <= 0n || percent <= 0) return 0n;
  const clamped = Math.min(100, Math.max(0, Math.round(percent)));
  const scaled = amountPaise * BigInt(clamped);
  return dividePaiseHalfUp(scaled, 100);
}

/**
 * Computes signed percentage change from previous to current with 2 decimal places.
 */
export function computeSignedChangePercent(currentPaise, previousPaise) {
  if (previousPaise <= 0n) return null;
  const diff = currentPaise - previousPaise;
  const isNegative = diff < 0n;
  const absDiff = isNegative ? -diff : diff;
  const pct = computePercentageString(absDiff, previousPaise);
  return isNegative && pct !== '0.00' ? `-${pct}` : pct;
}

function normalizeDescription(desc) {
  return String(desc ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickSampleTransactions(expenses, limit = 5) {
  return expenses
    .toSorted((a, b) => {
      if (b.amountPaise > a.amountPaise) return 1;
      if (b.amountPaise < a.amountPaise) return -1;
      return b.date.localeCompare(a.date);
    })
    .slice(0, limit)
    .map((tx) => ({
      id: tx.id,
      date: tx.date,
      amount: formatPaiseToMoney(tx.amountPaise),
      description: tx.description || tx.categoryName || 'Expense',
    }));
}

function selectPriorityGoal(activeGoals = []) {
  if (!activeGoals.length) return null;
  return [...activeGoals].toSorted((a, b) => {
    const aOverdue = a.status === 'OVERDUE' ? 0 : 1;
    const bOverdue = b.status === 'OVERDUE' ? 0 : 1;
    if (aOverdue !== bOverdue) return aOverdue - bOverdue;
    return String(a.targetDate).localeCompare(String(b.targetDate));
  })[0];
}

function buildGoalLink(goal) {
  if (!goal) return null;
  return {
    id: goal.id,
    name: goal.name,
    targetAmount: goal.targetAmount,
    savedAmount: goal.savedAmount,
    remainingAmount: goal.remainingAmount,
    targetDate: goal.targetDate,
  };
}

function makeConfidence(txCount, comparativeMonths = 0, hasBudgetContext = false) {
  if (txCount >= 6 || comparativeMonths >= 2 || (hasBudgetContext && txCount >= 3)) {
    return SAVING_OPPORTUNITY_CONFIDENCE.HIGH;
  }
  if (txCount >= 3 || comparativeMonths >= 1 || hasBudgetContext) {
    return SAVING_OPPORTUNITY_CONFIDENCE.MODERATE;
  }
  return SAVING_OPPORTUNITY_CONFIDENCE.LIMITED;
}

function groupExpensesByCategory(expenses) {
  const map = new Map();
  for (const tx of expenses) {
    const existing = map.get(tx.categoryId) ?? {
      categoryId: tx.categoryId,
      categoryName: tx.categoryName,
      totalPaise: 0n,
      transactions: [],
    };
    existing.totalPaise += tx.amountPaise;
    existing.transactions.push(tx);
    map.set(tx.categoryId, existing);
  }
  return map;
}

function buildGoalSuffix(goal, monthlyPaise, currency) {
  if (!goal || monthlyPaise <= 0n) return '';
  return ` Redirecting ${formatDisplayAmount(monthlyPaise, currency)}/month could help move your "${goal.name}" savings goal closer to its target.`;
}

function classifyOpportunityGroup({
  type,
  estimatedMonthlyPaise,
  confidence,
  relatedGoal,
  totalExpensePaise,
}) {
  if (type === SAVING_OPPORTUNITY_TYPES.AVOID_EXCEEDING_BUDGET) {
    return SAVING_OPPORTUNITY_GROUPS.BUDGET_IMPROVEMENT;
  }
  if (type === SAVING_OPPORTUNITY_TYPES.REDIRECT_TO_SAVINGS_GOAL) {
    return SAVING_OPPORTUNITY_GROUPS.SAVINGS_GOAL;
  }

  // Do not label high-impact solely because the raw amount is large — require HIGH confidence.
  const shareThresholdPaise =
    totalExpensePaise > 0n ? dividePaiseHalfUp(totalExpensePaise, 10) : 100000n;
  const isHighSavings =
    estimatedMonthlyPaise >= 100000n ||
    (totalExpensePaise > 0n && estimatedMonthlyPaise >= shareThresholdPaise);

  if (confidence === SAVING_OPPORTUNITY_CONFIDENCE.HIGH && isHighSavings) {
    return SAVING_OPPORTUNITY_GROUPS.HIGH_IMPACT;
  }
  if (
    relatedGoal &&
    type === SAVING_OPPORTUNITY_TYPES.REDUCE_FREQUENT_DISCRETIONARY &&
    estimatedMonthlyPaise >= 50000n
  ) {
    return SAVING_OPPORTUNITY_GROUPS.SAVINGS_GOAL;
  }
  if (
    type === SAVING_OPPORTUNITY_TYPES.REDUCE_REPEATED_EXPENSE ||
    type === SAVING_OPPORTUNITY_TYPES.REDUCE_FREQUENT_DISCRETIONARY ||
    estimatedMonthlyPaise < 80000n
  ) {
    return SAVING_OPPORTUNITY_GROUPS.QUICK_WIN;
  }
  return SAVING_OPPORTUNITY_GROUPS.HIGH_IMPACT;
}

function scoreOpportunity(opp) {
  const confScore = (CONFIDENCE_RANK[opp.confidence] ?? 1) * 1000;
  const savingsPaise = parseMoneyToPaise(opp.estimatedMonthlySavings);
  // Cap raw money contribution so evidence quality & practicality remain dominant.
  const moneyScore = Math.min(800, Number(savingsPaise / 500n));
  const budgetBoost = opp.type === SAVING_OPPORTUNITY_TYPES.AVOID_EXCEEDING_BUDGET ? 350 : 0;
  const goalBoost = opp.relatedSavingsGoal ? 150 : 0;
  const patternBoost =
    opp.type === SAVING_OPPORTUNITY_TYPES.REDUCE_FREQUENT_DISCRETIONARY ? 250 : 0;
  return confScore + moneyScore + budgetBoost + goalBoost + patternBoost;
}

/**
 * Generates deterministic, explainable money-saving opportunities from real user records.
 *
 * All monetary math runs in BigInt paise.
 */
export function generateSavingOpportunities({
  month,
  currency = DEFAULT_CURRENCY,
  currentExpenses = [],
  previousMonthExpenses = [],
  twoMonthsAgoExpenses = [],
  currentIncomeTotalPaise = 0n,
  previousIncomeTotalPaise = 0n,
  budgetSnapshot = null,
  activeSavingsGoals = [],
}) {
  const normalizedCurrent = currentExpenses.map((tx) => ({
    ...tx,
    amountPaise: tx.amountPaise ?? parseMoneyToPaise(tx.amount),
  }));
  const normalizedPrev = previousMonthExpenses.map((tx) => ({
    ...tx,
    amountPaise: tx.amountPaise ?? parseMoneyToPaise(tx.amount),
  }));
  const normalizedPrev2 = twoMonthsAgoExpenses.map((tx) => ({
    ...tx,
    amountPaise: tx.amountPaise ?? parseMoneyToPaise(tx.amount),
  }));

  const totalExpensePaise = normalizedCurrent.reduce((sum, tx) => sum + tx.amountPaise, 0n);
  const currentByCategory = groupExpensesByCategory(normalizedCurrent);
  const prevByCategory = groupExpensesByCategory(normalizedPrev);
  const prev2ByCategory = groupExpensesByCategory(normalizedPrev2);
  const priorityGoal = selectPriorityGoal(activeSavingsGoals);
  const incomeChangePctStr = computeSignedChangePercent(
    currentIncomeTotalPaise,
    previousIncomeTotalPaise
  );
  const incomeIncreasedSignificantly =
    previousIncomeTotalPaise > 0n &&
    (currentIncomeTotalPaise - previousIncomeTotalPaise) * 100n >= previousIncomeTotalPaise * 20n;

  const candidates = [];

  // 1. Frequent discretionary pattern analysis (food delivery, coffee, ride-hailing, entertainment)
  for (const pattern of DISCRETIONARY_PATTERNS) {
    const matched = normalizedCurrent.filter((tx) => {
      const desc = normalizeDescription(tx.description);
      if (!desc) return false;
      return pattern.keywords.some((kw) => desc.includes(kw));
    });

    if (matched.length < 3) continue;
    const totalPaise = matched.reduce((sum, tx) => sum + tx.amountPaise, 0n);
    if (totalPaise < MIN_PATTERN_SPEND_PAISE) continue;

    const monthlySavingsPaise = applyPercentagePaise(totalPaise, pattern.suggestedReductionPercent);
    if (monthlySavingsPaise < MIN_SAVINGS_PAISE) continue;

    const annualSavingsPaise = monthlySavingsPaise * 12n;
    const targetPaise = totalPaise - monthlySavingsPaise;
    const weeklyReductionPaise = dividePaiseHalfUp(monthlySavingsPaise, 4);

    const dominantCat = [...groupExpensesByCategory(matched).values()].toSorted((a, b) =>
      b.totalPaise > a.totalPaise ? 1 : -1
    )[0];

    const confidence = makeConfidence(matched.length, 0, false);
    const goalLink = buildGoalLink(priorityGoal);

    const prevMatched = normalizedPrev.filter((tx) => {
      const desc = normalizeDescription(tx.description);
      return desc && pattern.keywords.some((kw) => desc.includes(kw));
    });
    const prevMatchedTotalPaise = prevMatched.reduce((sum, tx) => sum + tx.amountPaise, 0n);
    const momChange =
      prevMatchedTotalPaise > 0n
        ? computeSignedChangePercent(totalPaise, prevMatchedTotalPaise)
        : null;

    const type = SAVING_OPPORTUNITY_TYPES.REDUCE_FREQUENT_DISCRETIONARY;
    candidates.push({
      opportunityKey: `pattern:${pattern.key}:${month}`,
      dedupeGroupKey: `category:${dominantCat.categoryId}`,
      type,
      group: classifyOpportunityGroup({
        type,
        estimatedMonthlyPaise: monthlySavingsPaise,
        confidence,
        relatedGoal: goalLink,
        totalExpensePaise,
      }),
      title: `Reduce ${pattern.label} Spending`,
      explanation: `You spent ${formatDisplayAmount(totalPaise, currency)} on ${pattern.label.toLowerCase()} across ${matched.length} transactions in ${month}. Reducing this by about ${formatDisplayAmount(weeklyReductionPaise, currency)} per week (~${pattern.suggestedReductionPercent}%) could save approximately ${formatDisplayAmount(monthlySavingsPaise, currency)} per month.${buildGoalSuffix(goalLink, monthlySavingsPaise, currency)}`,
      suggestedAction: `Trim ${pattern.label.toLowerCase()} spending by ${pattern.suggestedReductionPercent}% (about ${formatDisplayAmount(weeklyReductionPaise, currency)}/week).`,
      whyThisRecommendation: `${pattern.label} appears across ${matched.length} separate transactions this month, indicating a repeated discretionary pattern where a moderate adjustment frees up cash without eliminating the category.`,
      categoryId: dominantCat.categoryId,
      categoryName: dominantCat.categoryName,
      period: month,
      currentSpending: formatPaiseToMoney(totalPaise),
      targetSpending: formatPaiseToMoney(targetPaise),
      suggestedReductionAmount: formatPaiseToMoney(monthlySavingsPaise),
      suggestedReductionPercent: pattern.suggestedReductionPercent,
      estimatedMonthlySavings: formatPaiseToMoney(monthlySavingsPaise),
      estimatedAnnualSavings: formatPaiseToMoney(annualSavingsPaise),
      calculationMethodology: `${formatDisplayAmount(totalPaise, currency)} × ${pattern.suggestedReductionPercent}% = ${formatDisplayAmount(monthlySavingsPaise, currency)}/month (${formatDisplayAmount(annualSavingsPaise, currency)}/year).`,
      confidence,
      confidenceLabel: CONFIDENCE_LABELS[confidence],
      evidenceSummary: `${matched.length} transactions totaling ${formatDisplayAmount(totalPaise, currency)} in ${month}.`,
      transactionCount: matched.length,
      previousMonthSpending:
        prevMatchedTotalPaise > 0n ? formatPaiseToMoney(prevMatchedTotalPaise) : null,
      monthOverMonthChangePercent: momChange,
      sampleTransactions: pickSampleTransactions(matched),
      relatedSavingsGoal: goalLink,
    });
  }

  // 2. Repeated identical description clusters within the same category
  const descriptionGroups = new Map();
  for (const tx of normalizedCurrent) {
    const normDesc = normalizeDescription(tx.description);
    if (!normDesc || normDesc.length < 3) continue;
    const key = `${tx.categoryId}::${normDesc}`;
    const existing = descriptionGroups.get(key) ?? {
      categoryId: tx.categoryId,
      categoryName: tx.categoryName,
      normDesc,
      displayLabel: tx.description.trim(),
      totalPaise: 0n,
      transactions: [],
    };
    existing.totalPaise += tx.amountPaise;
    existing.transactions.push(tx);
    descriptionGroups.set(key, existing);
  }

  const coveredPatternCategories = new Set(candidates.map((c) => c.categoryId));
  for (const cluster of descriptionGroups.values()) {
    if (cluster.transactions.length < 3) continue;
    if (cluster.totalPaise < MIN_REPEATED_SPEND_PAISE) continue;
    // Skip if already caught by a broader discretionary pattern in this category with higher savings
    const alreadyCoveredByPattern = candidates.some(
      (c) =>
        c.type === SAVING_OPPORTUNITY_TYPES.REDUCE_FREQUENT_DISCRETIONARY &&
        c.categoryId === cluster.categoryId &&
        parseMoneyToPaise(c.currentSpending) >= cluster.totalPaise
    );
    if (alreadyCoveredByPattern) continue;

    const reductionPct = 25;
    const monthlySavingsPaise = applyPercentagePaise(cluster.totalPaise, reductionPct);
    if (monthlySavingsPaise < MIN_SAVINGS_PAISE) continue;

    const annualSavingsPaise = monthlySavingsPaise * 12n;
    const targetPaise = cluster.totalPaise - monthlySavingsPaise;
    const confidence = makeConfidence(cluster.transactions.length, 0, false);
    const goalLink = buildGoalLink(priorityGoal);
    const type = SAVING_OPPORTUNITY_TYPES.REDUCE_REPEATED_EXPENSE;

    candidates.push({
      opportunityKey: `repeated:${cluster.categoryId}:${cluster.normDesc.slice(0, 40).replace(/\s+/g, '-')}:${month}`,
      dedupeGroupKey: `category:${cluster.categoryId}`,
      type,
      group: classifyOpportunityGroup({
        type,
        estimatedMonthlyPaise: monthlySavingsPaise,
        confidence,
        relatedGoal: goalLink,
        totalExpensePaise,
      }),
      title: `Review Repeated "${cluster.displayLabel}" Expenses`,
      explanation: `You recorded "${cluster.displayLabel}" ${cluster.transactions.length} times in ${cluster.categoryName}, totaling ${formatDisplayAmount(cluster.totalPaise, currency)}. Cutting back by ${reductionPct}% could save roughly ${formatDisplayAmount(monthlySavingsPaise, currency)} per month.`,
      suggestedAction: `Cut back on "${cluster.displayLabel}" by ${reductionPct}% or look for a lower-cost alternative.`,
      whyThisRecommendation: `This exact expense repeated ${cluster.transactions.length} times in ${month}, making it a predictable place to trim small recurring costs.`,
      categoryId: cluster.categoryId,
      categoryName: cluster.categoryName,
      period: month,
      currentSpending: formatPaiseToMoney(cluster.totalPaise),
      targetSpending: formatPaiseToMoney(targetPaise),
      suggestedReductionAmount: formatPaiseToMoney(monthlySavingsPaise),
      suggestedReductionPercent: reductionPct,
      estimatedMonthlySavings: formatPaiseToMoney(monthlySavingsPaise),
      estimatedAnnualSavings: formatPaiseToMoney(annualSavingsPaise),
      calculationMethodology: `${formatDisplayAmount(cluster.totalPaise, currency)} × ${reductionPct}% = ${formatDisplayAmount(monthlySavingsPaise, currency)}/month (${formatDisplayAmount(annualSavingsPaise, currency)}/year).`,
      confidence,
      confidenceLabel: CONFIDENCE_LABELS[confidence],
      evidenceSummary: `${cluster.transactions.length} repeated transactions in ${cluster.categoryName}.`,
      transactionCount: cluster.transactions.length,
      previousMonthSpending: null,
      monthOverMonthChangePercent: null,
      sampleTransactions: pickSampleTransactions(cluster.transactions),
      relatedSavingsGoal: goalLink,
    });
  }

  // 3. Budget-based opportunities (categories >= 80% used or exceeded)
  const budgetCategoryIds = new Set();
  if (budgetSnapshot?.categories?.length) {
    for (const catBudget of budgetSnapshot.categories) {
      const limitPaise = parseMoneyToPaise(catBudget.limit);
      const spentPaise = parseMoneyToPaise(catBudget.spent);
      if (limitPaise <= 0n || spentPaise * 100n < limitPaise * 80n) continue;

      budgetCategoryIds.add(catBudget.categoryId);
      const catData = currentByCategory.get(catBudget.categoryId);
      const catTxs = catData?.transactions ?? [];
      const isExceeded = spentPaise > limitPaise;

      let monthlySavingsPaise;
      let reductionPct;
      let title;
      let explanation;
      let action;

      if (isExceeded) {
        const overrunPaise = spentPaise - limitPaise;
        monthlySavingsPaise = overrunPaise;
        reductionPct = Math.min(
          50,
          Math.max(10, Math.round(Number((overrunPaise * 100n) / spentPaise)))
        );
        // Ensure displayed reduction percent aligns cleanly with savings cap
        if (monthlySavingsPaise * 2n > spentPaise) {
          monthlySavingsPaise = applyPercentagePaise(spentPaise, 50);
          reductionPct = 50;
        }
        title = `Bring ${catBudget.categoryName} Back Within Budget`;
        explanation = `Your ${catBudget.categoryName} spending (${formatDisplayAmount(spentPaise, currency)}) exceeded your ${formatDisplayAmount(limitPaise, currency)} budget by ${formatDisplayAmount(overrunPaise, currency)}. Bringing it down by ${formatDisplayAmount(monthlySavingsPaise, currency)} helps align spending with your plan.`;
        action = `Reduce ${catBudget.categoryName} spending by ${formatDisplayAmount(monthlySavingsPaise, currency)} to move back toward your ${formatDisplayAmount(limitPaise, currency)} budget.`;
      } else {
        monthlySavingsPaise = applyPercentagePaise(spentPaise, 15);
        reductionPct = 15;
        const utilPct = computePercentageString(spentPaise, limitPaise);
        title = `Keep ${catBudget.categoryName} Within Budget`;
        explanation = `You have used ${utilPct}% of your ${catBudget.categoryName} budget (${formatDisplayAmount(spentPaise, currency)} of ${formatDisplayAmount(limitPaise, currency)}). Trimming ${formatDisplayAmount(monthlySavingsPaise, currency)} (~${reductionPct}%) gives you breathing room to stay under budget.`;
        action = `Slow down ${catBudget.categoryName} spending by ${reductionPct}% (${formatDisplayAmount(monthlySavingsPaise, currency)}/month) to avoid exceeding your limit.`;
      }

      if (monthlySavingsPaise < MIN_SAVINGS_PAISE) continue;
      const annualSavingsPaise = monthlySavingsPaise * 12n;
      const targetPaise = spentPaise - monthlySavingsPaise;
      const confidence = makeConfidence(catTxs.length, 0, true);
      const type = SAVING_OPPORTUNITY_TYPES.AVOID_EXCEEDING_BUDGET;

      candidates.push({
        opportunityKey: `budget:${catBudget.categoryId}:${month}`,
        dedupeGroupKey: `category:${catBudget.categoryId}`,
        type,
        group: SAVING_OPPORTUNITY_GROUPS.BUDGET_IMPROVEMENT,
        title,
        explanation,
        suggestedAction: action,
        whyThisRecommendation: `Based on your configured ${catBudget.categoryName} budget of ${formatDisplayAmount(limitPaise, currency)} and ${catTxs.length} recorded transactions.`,
        categoryId: catBudget.categoryId,
        categoryName: catBudget.categoryName,
        period: month,
        currentSpending: formatPaiseToMoney(spentPaise),
        targetSpending: formatPaiseToMoney(targetPaise),
        suggestedReductionAmount: formatPaiseToMoney(monthlySavingsPaise),
        suggestedReductionPercent: reductionPct,
        estimatedMonthlySavings: formatPaiseToMoney(monthlySavingsPaise),
        estimatedAnnualSavings: formatPaiseToMoney(annualSavingsPaise),
        calculationMethodology: isExceeded
          ? `Overrun capped at 50%: min(${formatDisplayAmount(spentPaise - limitPaise, currency)}, 50% of ${formatDisplayAmount(spentPaise, currency)}) = ${formatDisplayAmount(monthlySavingsPaise, currency)}/month.`
          : `${formatDisplayAmount(spentPaise, currency)} × ${reductionPct}% = ${formatDisplayAmount(monthlySavingsPaise, currency)}/month (${formatDisplayAmount(annualSavingsPaise, currency)}/year).`,
        confidence,
        confidenceLabel: CONFIDENCE_LABELS[confidence],
        evidenceSummary: `${formatDisplayAmount(spentPaise, currency)} spent against ${formatDisplayAmount(limitPaise, currency)} budget across ${catTxs.length} transactions.`,
        transactionCount: catTxs.length,
        previousMonthSpending: prevByCategory.has(catBudget.categoryId)
          ? formatPaiseToMoney(prevByCategory.get(catBudget.categoryId).totalPaise)
          : null,
        monthOverMonthChangePercent: prevByCategory.has(catBudget.categoryId)
          ? computeSignedChangePercent(
              spentPaise,
              prevByCategory.get(catBudget.categoryId).totalPaise
            )
          : null,
        sampleTransactions: pickSampleTransactions(catTxs),
        relatedSavingsGoal: buildGoalLink(priorityGoal),
      });
    }
  }

  // 4. Month-over-month unusual spending increases & consistency checks
  for (const cat of currentByCategory.values()) {
    if (cat.transactions.length < 2) continue;
    const prev = prevByCategory.get(cat.categoryId);
    const prev2 = prev2ByCategory.get(cat.categoryId);

    const prevPaise = prev?.totalPaise ?? 0n;
    const prev2Paise = prev2?.totalPaise ?? 0n;

    // 4a. Multi-month consistency (needs 2 previous months)
    if (prevPaise > 0n && prev2Paise > 0n && cat.transactions.length >= 3) {
      const avgPaise = dividePaiseHalfUp(prevPaise + prev2Paise, 2);
      if (avgPaise > 0n && cat.totalPaise * 100n >= avgPaise * 130n) {
        const excessPaise = cat.totalPaise - avgPaise;
        if (excessPaise >= MIN_MOM_INCREASE_PAISE) {
          const cappedSavings =
            excessPaise * 2n > cat.totalPaise
              ? applyPercentagePaise(cat.totalPaise, 50)
              : dividePaiseHalfUp(excessPaise, 2);
          if (cappedSavings >= MIN_SAVINGS_PAISE) {
            const pct = Math.min(
              50,
              Math.max(10, Math.round(Number((cappedSavings * 100n) / cat.totalPaise)))
            );
            const monthlySavingsPaise = applyPercentagePaise(cat.totalPaise, pct);
            const annualSavingsPaise = monthlySavingsPaise * 12n;
            const targetPaise = cat.totalPaise - monthlySavingsPaise;
            const momChange = computeSignedChangePercent(cat.totalPaise, prevPaise);
            const type = SAVING_OPPORTUNITY_TYPES.IMPROVE_SPENDING_CONSISTENCY;
            const confidence = makeConfidence(cat.transactions.length, 2, false);
            const goalLink = buildGoalLink(priorityGoal);

            candidates.push({
              opportunityKey: `consistency:${cat.categoryId}:${month}`,
              dedupeGroupKey: `category:${cat.categoryId}`,
              type,
              group: classifyOpportunityGroup({
                type,
                estimatedMonthlyPaise: monthlySavingsPaise,
                confidence,
                relatedGoal: goalLink,
                totalExpensePaise,
              }),
              title: `Stabilize ${cat.categoryName} Spending`,
              explanation: `Your ${cat.categoryName} spending (${formatDisplayAmount(cat.totalPaise, currency)}) is well above your 2-month average of ${formatDisplayAmount(avgPaise, currency)}. Bringing it ${pct}% closer to your usual level could save about ${formatDisplayAmount(monthlySavingsPaise, currency)}/month.`,
              suggestedAction: `Target ${formatDisplayAmount(targetPaise, currency)}/month in ${cat.categoryName} to stay closer to your ${formatDisplayAmount(avgPaise, currency)} historical average.`,
              whyThisRecommendation: `Current spending exceeds your prior 2-month average by ${formatDisplayAmount(excessPaise, currency)}. Even trimming half of that gap meaningfully improves consistency.`,
              categoryId: cat.categoryId,
              categoryName: cat.categoryName,
              period: month,
              currentSpending: formatPaiseToMoney(cat.totalPaise),
              targetSpending: formatPaiseToMoney(targetPaise),
              suggestedReductionAmount: formatPaiseToMoney(monthlySavingsPaise),
              suggestedReductionPercent: pct,
              estimatedMonthlySavings: formatPaiseToMoney(monthlySavingsPaise),
              estimatedAnnualSavings: formatPaiseToMoney(annualSavingsPaise),
              calculationMethodology: `2-month avg = ${formatDisplayAmount(avgPaise, currency)}. Trimming ${pct}% of ${formatDisplayAmount(cat.totalPaise, currency)} = ${formatDisplayAmount(monthlySavingsPaise, currency)}/month.`,
              confidence,
              confidenceLabel: CONFIDENCE_LABELS[confidence],
              evidenceSummary: `Compared against 2 prior months (avg ${formatDisplayAmount(avgPaise, currency)}) across ${cat.transactions.length} transactions.`,
              transactionCount: cat.transactions.length,
              previousMonthSpending: formatPaiseToMoney(prevPaise),
              monthOverMonthChangePercent: momChange,
              sampleTransactions: pickSampleTransactions(cat.transactions),
              relatedSavingsGoal: goalLink,
            });
            continue;
          }
        }
      }
    }

    // 4b. Month-over-month unusual increase
    if (prevPaise > 0n && !budgetCategoryIds.has(cat.categoryId)) {
      const increasePaise = cat.totalPaise - prevPaise;
      if (increasePaise >= MIN_MOM_INCREASE_PAISE && increasePaise * 100n >= prevPaise * 25n) {
        const momPct = computeSignedChangePercent(cat.totalPaise, prevPaise);
        // Suggest recovering 50% of the increase, capped at 35% of current spending.
        let reductionPaise = dividePaiseHalfUp(increasePaise, 2);
        const maxCapPaise = applyPercentagePaise(cat.totalPaise, 35);
        if (reductionPaise > maxCapPaise) reductionPaise = maxCapPaise;

        if (reductionPaise >= MIN_SAVINGS_PAISE) {
          const reductionPct = Math.min(
            35,
            Math.max(10, Math.round(Number((reductionPaise * 100n) / cat.totalPaise)))
          );
          const monthlySavingsPaise = applyPercentagePaise(cat.totalPaise, reductionPct);
          const annualSavingsPaise = monthlySavingsPaise * 12n;
          const targetPaise = cat.totalPaise - monthlySavingsPaise;

          const baseConfidence = makeConfidence(cat.transactions.length, 1, false);
          // Lower confidence if income grew significantly alongside spending.
          const confidence = incomeIncreasedSignificantly
            ? SAVING_OPPORTUNITY_CONFIDENCE.LIMITED
            : baseConfidence;

          const incomeContext = incomeIncreasedSignificantly
            ? ` Note: your income also increased by ${incomeChangePctStr ?? 'over 20%'} compared to last month, so verify whether this higher spending was intentional.`
            : '';

          const type = SAVING_OPPORTUNITY_TYPES.REVIEW_UNUSUAL_INCREASE;
          const goalLink = buildGoalLink(priorityGoal);

          candidates.push({
            opportunityKey: `mom-increase:${cat.categoryId}:${month}`,
            dedupeGroupKey: `category:${cat.categoryId}`,
            type,
            group: classifyOpportunityGroup({
              type,
              estimatedMonthlyPaise: monthlySavingsPaise,
              confidence,
              relatedGoal: goalLink,
              totalExpensePaise,
            }),
            title: `Review ${cat.categoryName} Spending Increase`,
            explanation: `Your ${cat.categoryName} spending rose from ${formatDisplayAmount(prevPaise, currency)} last month to ${formatDisplayAmount(cat.totalPaise, currency)} (${momPct}%). Rolling back about ${reductionPct}% (${formatDisplayAmount(monthlySavingsPaise, currency)}) could keep spending in check.${incomeContext}`,
            suggestedAction: `Review recent ${cat.categoryName} purchases and aim to cut back by ${formatDisplayAmount(monthlySavingsPaise, currency)} (~${reductionPct}%).`,
            whyThisRecommendation: `Month-over-month increase of ${formatDisplayAmount(increasePaise, currency)} (+${momPct}%) exceeds the 25% threshold across ${cat.transactions.length} transactions.`,
            categoryId: cat.categoryId,
            categoryName: cat.categoryName,
            period: month,
            currentSpending: formatPaiseToMoney(cat.totalPaise),
            targetSpending: formatPaiseToMoney(targetPaise),
            suggestedReductionAmount: formatPaiseToMoney(monthlySavingsPaise),
            suggestedReductionPercent: reductionPct,
            estimatedMonthlySavings: formatPaiseToMoney(monthlySavingsPaise),
            estimatedAnnualSavings: formatPaiseToMoney(annualSavingsPaise),
            calculationMethodology: `${formatDisplayAmount(cat.totalPaise, currency)} × ${reductionPct}% = ${formatDisplayAmount(monthlySavingsPaise, currency)}/month (${formatDisplayAmount(annualSavingsPaise, currency)}/year).`,
            confidence,
            confidenceLabel: CONFIDENCE_LABELS[confidence],
            evidenceSummary: `Up from ${formatDisplayAmount(prevPaise, currency)} to ${formatDisplayAmount(cat.totalPaise, currency)} (+${momPct}%) across ${cat.transactions.length} transactions.`,
            transactionCount: cat.transactions.length,
            previousMonthSpending: formatPaiseToMoney(prevPaise),
            monthOverMonthChangePercent: momPct,
            sampleTransactions: pickSampleTransactions(cat.transactions),
            relatedSavingsGoal: goalLink,
          });
        }
      }
    }
  }

  // 5. High-share category spending reduction
  for (const cat of currentByCategory.values()) {
    if (cat.transactions.length < 3 || cat.totalPaise < MIN_CATEGORY_SPEND_PAISE) continue;
    if (totalExpensePaise <= 0n || cat.totalPaise * 100n < totalExpensePaise * 20n) continue;
    // Skip if already covered by budget/pattern/mom opportunity in the same category
    if (coveredPatternCategories.has(cat.categoryId) || budgetCategoryIds.has(cat.categoryId)) {
      continue;
    }
    const alreadyHasCategoryOpp = candidates.some((c) => c.categoryId === cat.categoryId);
    if (alreadyHasCategoryOpp) continue;

    const sharePct = computePercentageString(cat.totalPaise, totalExpensePaise);
    const reductionPct = 15;
    const monthlySavingsPaise = applyPercentagePaise(cat.totalPaise, reductionPct);
    if (monthlySavingsPaise < MIN_SAVINGS_PAISE) continue;

    const annualSavingsPaise = monthlySavingsPaise * 12n;
    const targetPaise = cat.totalPaise - monthlySavingsPaise;
    const confidence = makeConfidence(
      cat.transactions.length,
      prevByCategory.has(cat.categoryId) ? 1 : 0,
      false
    );
    const type = SAVING_OPPORTUNITY_TYPES.REDUCE_CATEGORY_SPENDING;
    const goalLink = buildGoalLink(priorityGoal);

    candidates.push({
      opportunityKey: `cat-share:${cat.categoryId}:${month}`,
      dedupeGroupKey: `category:${cat.categoryId}`,
      type,
      group: classifyOpportunityGroup({
        type,
        estimatedMonthlyPaise: monthlySavingsPaise,
        confidence,
        relatedGoal: goalLink,
        totalExpensePaise,
      }),
      title: `Optimize ${cat.categoryName} Expenses`,
      explanation: `${cat.categoryName} accounts for ${sharePct}% of your monthly expenses (${formatDisplayAmount(cat.totalPaise, currency)} across ${cat.transactions.length} transactions). A realistic ${reductionPct}% reduction could save about ${formatDisplayAmount(monthlySavingsPaise, currency)} per month.${buildGoalSuffix(goalLink, monthlySavingsPaise, currency)}`,
      suggestedAction: `Aim to reduce ${cat.categoryName} spending by ${reductionPct}% (${formatDisplayAmount(monthlySavingsPaise, currency)}/month).`,
      whyThisRecommendation: `Categories representing 20%+ of total spending offer the biggest leverage from small, sustainable adjustments.`,
      categoryId: cat.categoryId,
      categoryName: cat.categoryName,
      period: month,
      currentSpending: formatPaiseToMoney(cat.totalPaise),
      targetSpending: formatPaiseToMoney(targetPaise),
      suggestedReductionAmount: formatPaiseToMoney(monthlySavingsPaise),
      suggestedReductionPercent: reductionPct,
      estimatedMonthlySavings: formatPaiseToMoney(monthlySavingsPaise),
      estimatedAnnualSavings: formatPaiseToMoney(annualSavingsPaise),
      calculationMethodology: `${formatDisplayAmount(cat.totalPaise, currency)} × ${reductionPct}% = ${formatDisplayAmount(monthlySavingsPaise, currency)}/month (${formatDisplayAmount(annualSavingsPaise, currency)}/year).`,
      confidence,
      confidenceLabel: CONFIDENCE_LABELS[confidence],
      evidenceSummary: `${sharePct}% of total spending across ${cat.transactions.length} transactions.`,
      transactionCount: cat.transactions.length,
      previousMonthSpending: prevByCategory.has(cat.categoryId)
        ? formatPaiseToMoney(prevByCategory.get(cat.categoryId).totalPaise)
        : null,
      monthOverMonthChangePercent: prevByCategory.has(cat.categoryId)
        ? computeSignedChangePercent(cat.totalPaise, prevByCategory.get(cat.categoryId).totalPaise)
        : null,
      sampleTransactions: pickSampleTransactions(cat.transactions),
      relatedSavingsGoal: goalLink,
    });
  }

  // 6. Redirect a portion of remaining monthly budget toward an active savings goal
  if (budgetSnapshot?.overallLimit !== null && budgetSnapshot?.remaining !== null && priorityGoal) {
    const remainingPaise = parseMoneyToPaise(budgetSnapshot.remaining);
    if (remainingPaise >= MIN_REMAINING_BUDGET_PAISE) {
      // Never suggest allocating 100% of remaining budget — recommend 50%.
      const allocPercent = 50;
      const allocPaise = applyPercentagePaise(remainingPaise, allocPercent);
      const goalRemainingPaise = parseMoneyToPaise(priorityGoal.remainingAmount);
      const suggestedAllocPaise =
        goalRemainingPaise > 0n && allocPaise > goalRemainingPaise
          ? goalRemainingPaise
          : allocPaise;

      if (suggestedAllocPaise >= MIN_SAVINGS_PAISE) {
        const annualPaise = suggestedAllocPaise * 12n;
        const type = SAVING_OPPORTUNITY_TYPES.REDIRECT_TO_SAVINGS_GOAL;
        candidates.push({
          opportunityKey: `goal-redirect:${priorityGoal.id}:${month}`,
          dedupeGroupKey: `budget:overall`,
          type,
          group: SAVING_OPPORTUNITY_GROUPS.SAVINGS_GOAL,
          title: `Allocate Remaining Budget to "${priorityGoal.name}"`,
          explanation: `You have ${formatDisplayAmount(remainingPaise, currency)} remaining in your monthly budget. Setting aside a portion (${formatDisplayAmount(suggestedAllocPaise, currency)}) toward your "${priorityGoal.name}" savings goal keeps a buffer while accelerating your progress.`,
          suggestedAction: `Consider transferring ${formatDisplayAmount(suggestedAllocPaise, currency)} to "${priorityGoal.name}" while keeping the rest as a monthly buffer.`,
          whyThisRecommendation: `Based on your remaining budget of ${formatDisplayAmount(remainingPaise, currency)} and active goal "${priorityGoal.name}" (${formatDisplayAmount(goalRemainingPaise, currency)} left to save). No funds are moved automatically.`,
          categoryId: null,
          categoryName: null,
          period: month,
          currentSpending: formatPaiseToMoney(remainingPaise),
          targetSpending: formatPaiseToMoney(remainingPaise - suggestedAllocPaise),
          suggestedReductionAmount: formatPaiseToMoney(suggestedAllocPaise),
          suggestedReductionPercent: allocPercent,
          estimatedMonthlySavings: formatPaiseToMoney(suggestedAllocPaise),
          estimatedAnnualSavings: formatPaiseToMoney(annualPaise),
          calculationMethodology: `50% of remaining budget (${formatDisplayAmount(remainingPaise, currency)}) = ${formatDisplayAmount(allocPaise, currency)}, capped by goal remaining amount (${formatDisplayAmount(goalRemainingPaise, currency)}).`,
          confidence: SAVING_OPPORTUNITY_CONFIDENCE.HIGH,
          confidenceLabel: CONFIDENCE_LABELS[SAVING_OPPORTUNITY_CONFIDENCE.HIGH],
          evidenceSummary: `${formatDisplayAmount(remainingPaise, currency)} remaining budget; "${priorityGoal.name}" needs ${formatDisplayAmount(goalRemainingPaise, currency)}.`,
          transactionCount: normalizedCurrent.length,
          previousMonthSpending: null,
          monthOverMonthChangePercent: null,
          sampleTransactions: [],
          relatedSavingsGoal: buildGoalLink(priorityGoal),
        });
      }
    }
  }

  // Prioritise and cap total count
  const prioritized = candidates
    .toSorted((a, b) => scoreOpportunity(b) - scoreOpportunity(a))
    .slice(0, MAX_ACTIVE_RECOMMENDATIONS);

  // Deduplicate savings totals so overlapping recommendations on the same spending pool aren't double-counted.
  const claimedGroupWinner = new Map();
  for (const opp of prioritized) {
    const existing = claimedGroupWinner.get(opp.dedupeGroupKey);
    const currentSavings = parseMoneyToPaise(opp.estimatedMonthlySavings);
    if (!existing || currentSavings > existing.savingsPaise) {
      claimedGroupWinner.set(opp.dedupeGroupKey, {
        opportunityKey: opp.opportunityKey,
        title: opp.title,
        savingsPaise: currentSavings,
      });
    }
  }

  return prioritized.map((opp) => {
    const winner = claimedGroupWinner.get(opp.dedupeGroupKey);
    const includedInTotal = winner?.opportunityKey === opp.opportunityKey;
    return {
      ...opp,
      includedInTotal,
      overlapReason: includedInTotal
        ? null
        : `Overlaps with "${winner.title}" on the same spending pool; excluded from summary total to prevent double-counting.`,
    };
  });
}

/**
 * Evaluates actual spending reduction for an accepted opportunity in a subsequent period.
 * Accounts for incomplete current months using elapsedDays / totalDays proration.
 */
export function evaluateOpportunityTracking({
  baselineMonth,
  comparisonMonth,
  baselineAmountPaise,
  targetAmountPaise,
  actualSpendingPaise,
  elapsedDays,
  totalDays,
  isCompletePeriod,
  currency = DEFAULT_CURRENCY,
}) {
  const effectiveBaselinePaise = isCompletePeriod
    ? baselineAmountPaise
    : dividePaiseHalfUp(baselineAmountPaise * BigInt(elapsedDays), totalDays);

  const effectiveTargetPaise = isCompletePeriod
    ? targetAmountPaise
    : dividePaiseHalfUp(targetAmountPaise * BigInt(elapsedDays), totalDays);

  const observedReductionPaise = effectiveBaselinePaise - actualSpendingPaise;
  const expectedReductionPaise = effectiveBaselinePaise - effectiveTargetPaise;

  // Only confirm ACHIEVED in a completed period (or >= 90% elapsed) when real spending reduction is meaningful.
  const meetsCompletionThreshold = isCompletePeriod || elapsedDays * 10 >= totalDays * 9;
  const achievedMeaningfulReduction =
    expectedReductionPaise > 0n
      ? observedReductionPaise * 2n >= expectedReductionPaise
      : observedReductionPaise > 0n;

  const shouldMarkAchieved = meetsCompletionThreshold && achievedMeaningfulReduction;

  let statusMessage;
  if (!isCompletePeriod) {
    if (observedReductionPaise > 0n) {
      statusMessage = `Tracking in progress (${elapsedDays}/${totalDays} days): currently ${formatDisplayAmount(observedReductionPaise, currency)} below your prorated baseline of ${formatDisplayAmount(effectiveBaselinePaise, currency)}.`;
    } else {
      statusMessage = `Tracking in progress (${elapsedDays}/${totalDays} days): currently ${formatDisplayAmount(-observedReductionPaise, currency)} above your prorated baseline of ${formatDisplayAmount(effectiveBaselinePaise, currency)}.`;
    }
  } else if (observedReductionPaise > 0n) {
    statusMessage = `You reduced spending by ${formatDisplayAmount(observedReductionPaise, currency)} compared to your ${baselineMonth} baseline.`;
  } else if (observedReductionPaise === 0n) {
    statusMessage = `Spending matched your ${baselineMonth} baseline of ${formatDisplayAmount(baselineAmountPaise, currency)}.`;
  } else {
    statusMessage = `Spending was ${formatDisplayAmount(-observedReductionPaise, currency)} higher than your ${baselineMonth} baseline.`;
  }

  return {
    tracking: {
      baselineMonth,
      comparisonMonth,
      baselineAmount: formatPaiseToMoney(effectiveBaselinePaise),
      targetAmount: formatPaiseToMoney(effectiveTargetPaise),
      actualSpending: formatPaiseToMoney(actualSpendingPaise),
      observedReduction: formatPaiseToMoney(observedReductionPaise),
      isCompletePeriod,
      elapsedDays,
      totalDays,
      statusMessage,
    },
    observedReductionPaise,
    shouldMarkAchieved,
  };
}
