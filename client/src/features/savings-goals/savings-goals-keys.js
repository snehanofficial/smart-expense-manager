export const savingsGoalKeys = {
  root: ['savings-goals'],
  list: (filters = {}) => ['savings-goals', 'list', filters],
  detail: (id) => ['savings-goals', 'detail', id],
  contributions: (id, params = {}) => ['savings-goals', 'contributions', id, params],
};

export const DEPENDENT_SAVINGS_GOAL_QUERY_KEYS = [['dashboard'], ['notifications']];
