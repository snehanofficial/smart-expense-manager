import {
  addDays,
  differenceInCalendarDays,
  endOfMonth,
  format,
  parseISO,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import {
  calculateUtilizationPercent,
  divideMinorByCount,
  formatMinorToMoney,
  getCategorySharePercent,
  parseMoneyToMinor,
} from '../money';
import { getCachedSavingsGoals } from './account-repository';
import { getBudgetSummaryLocal } from './budgets-repository';
import { listNotificationsLocal } from './notifications-repository';
import { getAllTransactionsInRangeLocal, listCategoriesLocal } from './transactions-repository';

function getMonthDateRange(monthKey) {
  const start = startOfMonth(parseISO(`${monthKey}-01`));
  const end = endOfMonth(start);
  return {
    from: format(start, 'yyyy-MM-dd'),
    to: format(end, 'yyyy-MM-dd'),
  };
}

function getWeekDateRange(weekStartInput) {
  const parsed = weekStartInput ? parseISO(weekStartInput) : new Date();
  const start = startOfWeek(parsed, { weekStartsOn: 1 });
  const end = addDays(start, 6);
  return {
    from: format(start, 'yyyy-MM-dd'),
    to: format(end, 'yyyy-MM-dd'),
  };
}

/**
 * Computes weekly or monthly expense analytics locally from IndexedDB using BigInt math.
 */
export async function computeExpenseAnalyticsLocal({
  userId,
  period = 'monthly',
  month,
  weekStart,
  currency = 'INR',
  timezone = 'Asia/Kolkata',
}) {
  const range = period === 'weekly' ? getWeekDateRange(weekStart) : getMonthDateRange(month);
  const [expenses, categories] = await Promise.all([
    getAllTransactionsInRangeLocal(userId, 'expense', range),
    listCategoriesLocal(userId, 'EXPENSE'),
  ]);

  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));
  const totalsByCategory = new Map();
  const totalsByDay = new Map();
  let totalMinor = 0n;

  for (const exp of expenses) {
    const minor = parseMoneyToMinor(exp.amount);
    totalMinor += minor;
    totalsByCategory.set(exp.categoryId, (totalsByCategory.get(exp.categoryId) ?? 0n) + minor);
    totalsByDay.set(exp.date, (totalsByDay.get(exp.date) ?? 0n) + minor);
  }

  const daysInRange =
    differenceInCalendarDays(parseISO(range.to), parseISO(range.from)) + 1;

  const categoryRows = [...totalsByCategory.entries()]
    .map(([categoryId, minor]) => ({
      categoryId,
      categoryName: categoryMap.get(categoryId) ?? 'Category',
      total: formatMinorToMoney(minor),
      percentage: getCategorySharePercent(minor, totalMinor),
    }))
    .toSorted((a, b) => {
      const ma = parseMoneyToMinor(a.total);
      const mb = parseMoneyToMinor(b.total);
      return ma < mb ? 1 : ma > mb ? -1 : a.categoryName.localeCompare(b.categoryName);
    });

  const series = [];
  for (let i = 0; i < daysInRange; i += 1) {
    const dayStr = format(addDays(parseISO(range.from), i), 'yyyy-MM-dd');
    const dayMinor = totalsByDay.get(dayStr) ?? 0n;
    series.push({
      date: dayStr,
      label: period === 'weekly' ? format(parseISO(dayStr), 'EEE') : dayStr.slice(8),
      total: formatMinorToMoney(dayMinor),
    });
  }

  const topCategory = categoryRows[0] ?? null;

  return {
    period,
    range,
    currency,
    timezone,
    totalExpense: formatMinorToMoney(totalMinor),
    transactionCount: expenses.length,
    averageDailyExpense: divideMinorByCount(totalMinor, daysInRange),
    highestSpendingCategory: topCategory
      ? {
          categoryId: topCategory.categoryId,
          categoryName: topCategory.categoryName,
          total: topCategory.total,
          percentage: topCategory.percentage,
        }
      : null,
    categories: categoryRows,
    trend: series,
    comparison: null,
    _localSource: true,
  };
}

/**
 * Computes the Dashboard summary locally from IndexedDB repositories using BigInt math.
 */
export async function computeDashboardSummaryLocal({
  userId,
  month,
  currency = 'INR',
  timezone = 'Asia/Kolkata',
}) {
  const range = getMonthDateRange(month);
  const [expenses, income, budget, notificationsResult, savingsGoals] = await Promise.all([
    getAllTransactionsInRangeLocal(userId, 'expense', range),
    getAllTransactionsInRangeLocal(userId, 'income', range),
    getBudgetSummaryLocal(userId, month, currency),
    listNotificationsLocal(userId, { page: 1, limit: 5 }),
    getCachedSavingsGoals(userId),
  ]);

  let expenseMinor = 0n;
  const catTotals = new Map();
  for (const exp of expenses) {
    const minor = parseMoneyToMinor(exp.amount);
    expenseMinor += minor;
    const key = exp.categoryId;
    const prev = catTotals.get(key) ?? {
      categoryId: key,
      categoryName: exp.categoryName ?? 'Category',
      totalMinor: 0n,
    };
    prev.totalMinor += minor;
    catTotals.set(key, prev);
  }

  let incomeMinor = 0n;
  for (const inc of income) {
    incomeMinor += parseMoneyToMinor(inc.amount);
  }

  const balanceMinor = incomeMinor - expenseMinor;
  const savingsMinor = balanceMinor > 0n ? balanceMinor : 0n;

  const categoryBreakdown = [...catTotals.values()]
    .map((entry) => ({
      categoryId: entry.categoryId,
      categoryName: entry.categoryName,
      total: formatMinorToMoney(entry.totalMinor),
      percentage: calculateUtilizationPercent(entry.totalMinor, expenseMinor),
    }))
    .toSorted((a, b) => {
      const ma = parseMoneyToMinor(a.total);
      const mb = parseMoneyToMinor(b.total);
      return ma < mb ? 1 : ma > mb ? -1 : a.categoryName.localeCompare(b.categoryName);
    });

  const combinedRecent = [
    ...expenses.map((item) => ({ ...item, type: 'EXPENSE' })),
    ...income.map((item) => ({ ...item, type: 'INCOME' })),
  ]
    .toSorted((a, b) => {
      const cmp = String(b.date).localeCompare(String(a.date));
      if (cmp !== 0) return cmp;
      return String(b.createdAt ?? '').localeCompare(String(a.createdAt ?? ''));
    })
    .slice(0, 6);

  const activeGoals = savingsGoals.filter((g) =>
    ['NOT_STARTED', 'IN_PROGRESS', 'OVERDUE'].includes(g.status)
  );
  let goalTargetMinor = 0n;
  let goalSavedMinor = 0n;
  for (const g of activeGoals) {
    goalTargetMinor += parseMoneyToMinor(g.targetAmount);
    goalSavedMinor += parseMoneyToMinor(g.savedAmount ?? '0.00');
  }

  return {
    month,
    range,
    currency,
    timezone,
    incomeTotal: formatMinorToMoney(incomeMinor),
    expenseTotal: formatMinorToMoney(expenseMinor),
    balance: formatMinorToMoney(balanceMinor),
    savings: formatMinorToMoney(savingsMinor),
    budget,
    categoryBreakdown,
    recentTransactions: combinedRecent,
    notifications: {
      items: notificationsResult.items,
      unreadCount: notificationsResult.meta.unreadCount,
    },
    savingsGoals: {
      activeCount: activeGoals.length,
      combinedTargetAmount: formatMinorToMoney(goalTargetMinor),
      combinedSavedAmount: formatMinorToMoney(goalSavedMinor),
      overallProgressPercent: calculateUtilizationPercent(goalSavedMinor, goalTargetMinor),
      upcoming: activeGoals
        .toSorted((a, b) => String(a.targetDate).localeCompare(String(b.targetDate)))
        .slice(0, 3),
    },
    degradedModules: [],
    _localSource: true,
  };
}
