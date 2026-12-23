import { DEFAULT_CURRENCY, DEFAULT_TIMEZONE } from '@smart-expense-manager/contracts';
import { resolveMonthlyRange } from '../../utils/dates.js';
import {
  computePercentageString,
  formatPaiseToMoney,
  parseMoneyToPaise,
} from '../../utils/money.js';

const RECENT_TRANSACTIONS_LIMIT = 5;
const LATEST_NOTIFICATIONS_LIMIT = 3;

function deriveBudgetStatus(spentPaise, limitPaise) {
  if (limitPaise === null || limitPaise <= 0n) {
    return 'unset';
  }
  if (spentPaise > limitPaise) {
    return 'danger';
  }
  if (spentPaise * 100n >= limitPaise * 80n) {
    return 'warning';
  }
  return 'normal';
}

function buildBudgetSummary(snapshot, month, fallbackSpentPaise) {
  if (!snapshot) {
    return {
      budgetStatus: 'unset',
      budgetUtilizationPercent: null,
      budget: {
        month,
        overallLimit: null,
        totalSpent: formatPaiseToMoney(fallbackSpentPaise),
        remaining: null,
        utilizationPercent: null,
        status: 'unset',
        categories: [],
      },
    };
  }

  const totalSpentPaise = parseMoneyToPaise(snapshot.totalSpent ?? '0');
  const overallLimitPaise =
    snapshot.overallLimit !== null && snapshot.overallLimit !== undefined
      ? parseMoneyToPaise(snapshot.overallLimit)
      : null;

  const overallStatus = deriveBudgetStatus(totalSpentPaise, overallLimitPaise);
  const overallUtilization =
    overallLimitPaise !== null && overallLimitPaise > 0n
      ? computePercentageString(totalSpentPaise, overallLimitPaise)
      : null;
  const overallRemaining =
    overallLimitPaise !== null ? formatPaiseToMoney(overallLimitPaise - totalSpentPaise) : null;

  const categories = (snapshot.categories ?? []).map((cat) => {
    const limitPaise = parseMoneyToPaise(cat.limit ?? '0');
    const spentPaise = parseMoneyToPaise(cat.spent ?? '0');
    const status = deriveBudgetStatus(spentPaise, limitPaise);
    return {
      categoryId: cat.categoryId,
      categoryName: cat.categoryName,
      limit: formatPaiseToMoney(limitPaise),
      spent: formatPaiseToMoney(spentPaise),
      remaining: formatPaiseToMoney(limitPaise - spentPaise),
      utilizationPercent: computePercentageString(spentPaise, limitPaise),
      status: status === 'unset' ? 'normal' : status,
    };
  });

  return {
    budgetStatus: overallStatus,
    budgetUtilizationPercent: overallUtilization,
    budget: {
      month,
      overallLimit: overallLimitPaise !== null ? formatPaiseToMoney(overallLimitPaise) : null,
      totalSpent: formatPaiseToMoney(totalSpentPaise),
      remaining: overallRemaining,
      utilizationPercent: overallUtilization,
      status: overallStatus,
      categories,
    },
  };
}

export function createDashboardService({
  dashboardTransactionReader,
  budgetSnapshotReader,
  analyticsService,
  notificationsService,
  savingsGoalsService = null,
}) {
  if (
    !dashboardTransactionReader ||
    !budgetSnapshotReader ||
    !analyticsService ||
    !notificationsService
  ) {
    throw new Error(
      'createDashboardService requires dashboardTransactionReader, budgetSnapshotReader, analyticsService, and notificationsService.'
    );
  }

  return {
    async getDashboardSummary({
      userId,
      currency = DEFAULT_CURRENCY,
      timezone = DEFAULT_TIMEZONE,
      month,
      now = new Date(),
    }) {
      const effectiveTimezone = timezone || DEFAULT_TIMEZONE;
      const effectiveCurrency = currency || DEFAULT_CURRENCY;
      const resolved = resolveMonthlyRange(month, effectiveTimezone, now);

      // Core financial totals are required for the primary dashboard figures.
      const totals = await dashboardTransactionReader.getMonthlyTotals({
        userId,
        from: resolved.from,
        to: resolved.to,
      });

      const incomePaise = totals.incomeTotalPaise ?? 0n;
      const expensePaise = totals.expenseTotalPaise ?? 0n;
      const balancePaise = incomePaise - expensePaise;
      const savingsPaise = balancePaise;

      const [recentResult, budgetResult, analyticsResult, notificationsResult, savingsGoalsResult] =
        await Promise.allSettled([
          dashboardTransactionReader.getRecentTransactions({
            userId,
            from: resolved.from,
            to: resolved.to,
            limit: RECENT_TRANSACTIONS_LIMIT,
          }),
          budgetSnapshotReader.getBudgetSnapshotForMonth({
            userId,
            month: resolved.month,
          }),
          analyticsService.getExpenseAnalytics({
            userId,
            currency: effectiveCurrency,
            timezone: effectiveTimezone,
            period: 'monthly',
            month: resolved.month,
            now,
          }),
          notificationsService.listNotifications({
            userId,
            page: 1,
            limit: LATEST_NOTIFICATIONS_LIMIT,
            unreadOnly: false,
          }),
          savingsGoalsService
            ? savingsGoalsService.getDashboardSummary({
                userId,
                currency: effectiveCurrency,
                timezone: effectiveTimezone,
                now,
              })
            : Promise.resolve(null),
        ]);

      const degradedModules = [];

      const recentTransactions = recentResult.status === 'fulfilled' ? recentResult.value : [];
      if (recentResult.status === 'rejected') {
        degradedModules.push('recentTransactions');
      }

      const budgetSnapshot = budgetResult.status === 'fulfilled' ? budgetResult.value : null;
      if (budgetResult.status === 'rejected') {
        degradedModules.push('budgets');
      }
      const { budgetStatus, budgetUtilizationPercent, budget } = buildBudgetSummary(
        budgetSnapshot,
        resolved.month,
        expensePaise
      );

      let categoryBreakdown = [];
      let analyticsSummary = null;
      if (analyticsResult.status === 'fulfilled') {
        categoryBreakdown = analyticsResult.value.categories ?? [];
        analyticsSummary = {
          averageDailyExpense: analyticsResult.value.averageDailyExpense,
          highestCategory: analyticsResult.value.highestCategory,
          previousPeriodTotal: analyticsResult.value.previousPeriodTotal,
        };
      } else {
        degradedModules.push('analytics');
      }

      let unreadNotificationCount = 0;
      let latestNotifications = [];
      if (notificationsResult.status === 'fulfilled') {
        unreadNotificationCount = notificationsResult.value.meta?.unreadCount ?? 0;
        latestNotifications = notificationsResult.value.items ?? [];
      } else {
        degradedModules.push('notifications');
      }

      let savingsGoals = null;
      if (savingsGoalsResult.status === 'fulfilled') {
        savingsGoals = savingsGoalsResult.value;
      } else {
        degradedModules.push('savingsGoals');
      }

      return {
        month: resolved.month,
        range: {
          from: resolved.from,
          to: resolved.to,
        },
        currency: effectiveCurrency,
        timezone: effectiveTimezone,
        incomeTotal: formatPaiseToMoney(incomePaise),
        expenseTotal: formatPaiseToMoney(expensePaise),
        balance: formatPaiseToMoney(balancePaise),
        savings: formatPaiseToMoney(savingsPaise),
        budgetStatus,
        budgetUtilizationPercent,
        unreadNotificationCount,
        budget,
        recentTransactions,
        categoryBreakdown,
        analyticsSummary,
        notifications: {
          unreadCount: unreadNotificationCount,
          latest: latestNotifications,
        },
        savingsGoals,
        degradedModules,
      };
    },
  };
}
