export const OPPORTUNITY_GROUP_META = {
  HIGH_IMPACT: {
    id: 'HIGH_IMPACT',
    label: 'High-impact opportunities',
    description: 'Larger estimated savings supported by strong transaction evidence.',
    badgeVariant: 'success',
  },
  QUICK_WIN: {
    id: 'QUICK_WIN',
    label: 'Quick wins',
    description: 'Small, practical adjustments you can try right away.',
    badgeVariant: 'info',
  },
  BUDGET_IMPROVEMENT: {
    id: 'BUDGET_IMPROVEMENT',
    label: 'Budget improvement',
    description: 'Actions to stay within or recover your configured budgets.',
    badgeVariant: 'warning',
  },
  SAVINGS_GOAL: {
    id: 'SAVINGS_GOAL',
    label: 'Savings goal opportunities',
    description: 'Suggestions linked to your active savings goals.',
    badgeVariant: 'info',
  },
};

export const OPPORTUNITY_GROUP_ORDER = [
  'HIGH_IMPACT',
  'BUDGET_IMPROVEMENT',
  'SAVINGS_GOAL',
  'QUICK_WIN',
];

export const CONFIDENCE_BADGE_VARIANT = {
  HIGH: 'success',
  MODERATE: 'warning',
  LIMITED: 'info',
};

export const STATUS_META = {
  SUGGESTED: { label: 'Suggested', variant: 'info' },
  ACCEPTED: { label: 'Tracking', variant: 'warning' },
  DISMISSED: { label: 'Dismissed', variant: 'info' },
  ACHIEVED: { label: 'Achieved', variant: 'success' },
  EXPIRED: { label: 'Expired', variant: 'info' },
};

export function getGroupMeta(group) {
  return OPPORTUNITY_GROUP_META[group] ?? OPPORTUNITY_GROUP_META.QUICK_WIN;
}

export function getStatusMeta(status) {
  return STATUS_META[status] ?? STATUS_META.SUGGESTED;
}

export function getConfidenceVariant(confidence) {
  return CONFIDENCE_BADGE_VARIANT[confidence] ?? 'info';
}

export function groupOpportunities(opportunities = []) {
  const buckets = new Map();
  for (const key of OPPORTUNITY_GROUP_ORDER) {
    buckets.set(key, []);
  }
  for (const opp of opportunities) {
    const key = buckets.has(opp.group) ? opp.group : 'QUICK_WIN';
    buckets.get(key).push(opp);
  }
  return OPPORTUNITY_GROUP_ORDER.map((key) => ({
    ...OPPORTUNITY_GROUP_META[key],
    items: buckets.get(key),
  })).filter((section) => section.items.length > 0);
}
