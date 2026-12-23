export const API_PREFIX = '/api/v1';
export const AUTH_BASE_PATH = '/api/auth';

export const DEFAULT_TIMEZONE = 'Asia/Kolkata';
export const DEFAULT_CURRENCY = 'INR';
export const WEEK_STARTS_ON = 1; // Monday

export const PAGINATION_DEFAULTS = {
  page: 1,
  limit: 20,
  maxLimit: 100,
};

export const CATEGORY_TYPES = {
  EXPENSE: 'EXPENSE',
  INCOME: 'INCOME',
};

export const CATEGORY_TYPE_VALUES = Object.values(CATEGORY_TYPES);

export const BUDGET_THRESHOLDS = {
  APPROACHING: 80,
  NEAR_LIMIT: 90,
  EXCEEDED: 100,
};

export const NOTIFICATION_TYPES = {
  BUDGET_80: 'BUDGET_80',
  BUDGET_90: 'BUDGET_90',
  BUDGET_EXCEEDED: 'BUDGET_EXCEEDED',
};

export const NOTIFICATION_TYPE_VALUES = Object.values(NOTIFICATION_TYPES);

export const NOTIFICATION_SCOPES = {
  OVERALL: 'OVERALL',
  CATEGORY: 'CATEGORY',
};

export const NOTIFICATION_SCOPE_VALUES = Object.values(NOTIFICATION_SCOPES);

export const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  RATE_LIMITED: 'RATE_LIMITED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
};

export const DEFAULT_EXPENSE_CATEGORIES = [
  { name: 'Food', type: CATEGORY_TYPES.EXPENSE },
  { name: 'Transportation', type: CATEGORY_TYPES.EXPENSE },
  { name: 'Entertainment', type: CATEGORY_TYPES.EXPENSE },
  { name: 'Shopping', type: CATEGORY_TYPES.EXPENSE },
  { name: 'Academic', type: CATEGORY_TYPES.EXPENSE },
  { name: 'Healthcare', type: CATEGORY_TYPES.EXPENSE },
  { name: 'Personal care', type: CATEGORY_TYPES.EXPENSE },
  { name: 'Miscellaneous', type: CATEGORY_TYPES.EXPENSE },
];

export const DEFAULT_INCOME_CATEGORIES = [
  { name: 'Allowance', type: CATEGORY_TYPES.INCOME },
  { name: 'Part-time employment', type: CATEGORY_TYPES.INCOME },
  { name: 'Freelancing', type: CATEGORY_TYPES.INCOME },
  { name: 'Scholarship', type: CATEGORY_TYPES.INCOME },
  { name: 'Internship stipend', type: CATEGORY_TYPES.INCOME },
  { name: 'Gift', type: CATEGORY_TYPES.INCOME },
  { name: 'Other', type: CATEGORY_TYPES.INCOME },
];
