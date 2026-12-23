export const budgetKeys = {
  root: ['budgets'],
  month: (monthKey) => ['budgets', monthKey],
};

// Downstream query roots invalidated when monthly or category budgets change.
export const DEPENDENT_BUDGET_QUERY_KEYS = [['dashboard'], ['analytics'], ['notifications']];
