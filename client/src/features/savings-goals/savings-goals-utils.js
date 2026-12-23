import { SAVINGS_GOAL_CATEGORIES, SAVINGS_GOAL_STATUSES } from '@smart-expense-manager/contracts';

export const SAVINGS_GOAL_CATEGORY_META = {
  [SAVINGS_GOAL_CATEGORIES.EDUCATION]: { label: 'Education' },
  [SAVINGS_GOAL_CATEGORIES.ELECTRONICS]: { label: 'Electronics' },
  [SAVINGS_GOAL_CATEGORIES.TRAVEL]: { label: 'Travel' },
  [SAVINGS_GOAL_CATEGORIES.EMERGENCY]: { label: 'Emergency' },
  [SAVINGS_GOAL_CATEGORIES.PERSONAL]: { label: 'Personal' },
  [SAVINGS_GOAL_CATEGORIES.OTHER]: { label: 'Other' },
};

export const SAVINGS_GOAL_STATUS_META = {
  [SAVINGS_GOAL_STATUSES.NOT_STARTED]: {
    label: 'Not started',
    badgeVariant: 'info',
    goalItemStatus: 'not_started',
    progressStatus: 'normal',
  },
  [SAVINGS_GOAL_STATUSES.IN_PROGRESS]: {
    label: 'In progress',
    badgeVariant: 'info',
    goalItemStatus: 'in_progress',
    progressStatus: 'normal',
  },
  [SAVINGS_GOAL_STATUSES.COMPLETED]: {
    label: 'Completed',
    badgeVariant: 'success',
    goalItemStatus: 'completed',
    progressStatus: 'normal',
  },
  [SAVINGS_GOAL_STATUSES.OVERDUE]: {
    label: 'Overdue',
    badgeVariant: 'danger',
    goalItemStatus: 'overdue',
    progressStatus: 'over',
  },
  [SAVINGS_GOAL_STATUSES.PAUSED]: {
    label: 'Paused',
    badgeVariant: 'warning',
    goalItemStatus: 'paused',
    progressStatus: 'warning',
  },
  [SAVINGS_GOAL_STATUSES.CANCELLED]: {
    label: 'Cancelled',
    badgeVariant: 'info',
    goalItemStatus: 'paused',
    progressStatus: 'normal',
  },
};

export function getGoalCategoryLabel(category) {
  return SAVINGS_GOAL_CATEGORY_META[category]?.label ?? category;
}

export function getGoalStatusMeta(status) {
  return (
    SAVINGS_GOAL_STATUS_META[status] ?? {
      label: status,
      badgeVariant: 'info',
      goalItemStatus: 'in_progress',
      progressStatus: 'normal',
    }
  );
}

export function formatDaysRemainingLabel(goal) {
  if (goal.status === SAVINGS_GOAL_STATUSES.COMPLETED) {
    return 'Goal reached';
  }
  if (goal.status === SAVINGS_GOAL_STATUSES.CANCELLED) {
    return 'Cancelled';
  }
  if (goal.status === SAVINGS_GOAL_STATUSES.PAUSED) {
    return 'Paused';
  }
  if (goal.status === SAVINGS_GOAL_STATUSES.OVERDUE) {
    return 'Target date passed';
  }
  if (goal.daysRemaining === 0) {
    return 'Due today';
  }
  return `${goal.daysRemaining} ${goal.daysRemaining === 1 ? 'day' : 'days'} left`;
}
