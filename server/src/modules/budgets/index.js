// Public integration interface for the Budget Management module (Dev-A, A-03).
// Dev-B mounts createBudgetsRouter at /api/v1/budgets and consumes getBudgetSnapshot
// for Dashboard and Budget Alerts without querying MonthlyBudget/CategoryBudget directly.

export { createBudgetsRouter } from './budgets.routes.js';

export {
  budgetsService,
  createBudgetsService,
  getBudgetSnapshot,
  getCurrentMonthKey,
} from './budgets.service.js';

export {
  computeBudgetStatus,
  computeRemainingMoney,
  computeUtilizationPercent,
  decimalToMinor,
} from './budgets.calc.js';

export {
  budgetSnapshotInputSchema,
  validatedBudgetMonthParamsSchema,
  validatedBudgetQuerySchema,
  validatedCategoryBudgetParamsSchema,
  validatedUpsertCategoryBudgetBodySchema,
  validatedUpsertMonthlyBudgetSchema,
} from './budgets.schemas.js';
