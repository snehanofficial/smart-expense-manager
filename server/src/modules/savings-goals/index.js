export {
  createSavingsGoalsRouter,
  defaultSavingsGoalsService,
  savingsGoalsRouter,
} from './savings-goals.router.js';
export { createSavingsGoalsService } from './savings-goals.service.js';
export { createPrismaSavingsGoalsRepository } from './savings-goals.repository.js';
export {
  computeActiveGoalsAggregate,
  computeEstimatedCompletionDate,
  computeGoalMetrics,
  computeRemainingCalendarDays,
  computeRemainingCalendarMonths,
  computeRemainingWeeks,
  deriveGoalStatus,
  evaluateReachedMilestones,
  isUpcomingTarget,
} from './savings-goals.calc.js';
