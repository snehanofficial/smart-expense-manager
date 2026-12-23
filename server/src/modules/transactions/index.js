// Public integration interface for the Transactions module (Dev-A, A-02).
// Dev-B's Express composition root (server/src/routes/index.js) mounts the routers,
// and Analytics/Dashboard/Budgets consume the read-only service functions without
// importing private repository files or querying Category/Expense/Income tables directly.

export {
  createCategoriesRouter,
  createExpensesRouter,
  createIncomeRouter,
  createTransactionsRouters,
} from './transactions.routes.js';

export { createCaptureRouter } from './capture.routes.js';
export { createCaptureService } from './capture.service.js';

export { createTransactionsService, transactionsService } from './transactions.service.js';

export {
  createTransactionsReadService,
  getCategoryMetadata,
  getExpenseTotals,
  getExpenseTotalsByCategory,
  getExpenseTotalsByPeriod,
  getIncomeTotals,
  getRecentTransactions,
  getTransactionsForAnalytics,
  transactionsReadService,
} from './transactions.read-service.js';

export {
  categoryMetadataQuerySchema,
  groupedByPeriodQuerySchema,
  recentTransactionsQuerySchema,
  totalsRangeQuerySchema,
  validatedCategoryQuerySchema,
  validatedCreateExpenseSchema,
  validatedCreateIncomeSchema,
  validatedExpenseListQuerySchema,
  validatedExpenseParamsSchema,
  validatedIncomeListQuerySchema,
  validatedIncomeParamsSchema,
  validatedUpdateExpenseSchema,
  validatedUpdateIncomeSchema,
} from './transactions.schemas.js';

export {
  compareMoney,
  formatMinorToMoney,
  parseNonNegativeMoneyToMinor,
  parsePositiveMoneyToMinor,
  sumMoneyValues,
  toDecimalString,
} from './transactions.money.js';

export {
  dateOnlyToUtcDate,
  getMonthDateRange,
  getPeriodBucket,
  getWeekStartDateOnly,
  resolveEffectiveDateRange,
  toDateOnlyString,
  toIsoTimestamp,
  toMonthKey,
} from './transactions.dates.js';
