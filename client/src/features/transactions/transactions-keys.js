export const transactionKeys = {
  categories: (type = 'ALL') => ['categories', type],
  expensesRoot: ['expenses'],
  expenseList: (filters = {}) => ['expenses', 'list', filters],
  expenseDetail: (id) => ['expenses', 'detail', id],
  incomeRoot: ['income'],
  incomeList: (filters = {}) => ['income', 'list', filters],
  incomeDetail: (id) => ['income', 'detail', id],
};

// Downstream query roots owned by Budgets, Analytics, Dashboard, and Notifications.
// Invalidating these after successful transaction mutations keeps cross-module views fresh.
export const DEPENDENT_FINANCIAL_QUERY_KEYS = [
  ['budgets'],
  ['analytics'],
  ['dashboard'],
  ['notifications'],
];
