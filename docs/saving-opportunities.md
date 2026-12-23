# Personalized Money-Saving Opportunities

## Purpose

The **Money-Saving Opportunities** feature analyses a user's recorded expenses, income, budgets, and active savings goals to surface deterministic, realistic, and explainable ways to save money.

> **Important distinction:** Potential savings are **estimates** derived from historical spending patterns—they are not guaranteed savings or money already set aside. **Observed reductions** on tracked opportunities are calculated strictly from subsequent actual transactions.

## Spending Analysis Methodology

The deterministic engine (`server/src/modules/financial-insights/saving-opportunities.engine.js`) inspects up to three months of expenses (`month`, `month - 1`, `month - 2`), current/previous month income totals, the monthly & category budget snapshot, and active savings goals.

All monetary calculations use exact `BigInt` paise arithmetic via `server/src/utils/money.js` and `Asia/Kolkata` period boundaries via `server/src/utils/dates.js`.

### Supported Opportunity Types

| Type | Trigger | Realistic Reduction |
|---|---|---|
| `REDUCE_FREQUENT_DISCRETIONARY` | ≥ 3 transactions matching food delivery, cafe/snacks, ride-hailing, or entertainment keywords (≥ ₹500) | 25%–30% |
| `REDUCE_REPEATED_EXPENSE` | ≥ 3 identical normalized descriptions in the same category (≥ ₹300) | 25% |
| `AVOID_EXCEEDING_BUDGET` | Category budget utilization ≥ 80% or exceeded | Overrun (capped at 50%) or 15% buffer |
| `IMPROVE_SPENDING_CONSISTENCY` | Current category ≥ 130% of prior 2-month average (≥ 3 transactions, ≥ ₹400 excess) | Half of excess (capped at 50%) |
| `REVIEW_UNUSUAL_INCREASE` | MoM category increase ≥ 25% and ≥ ₹400 (≥ 2 transactions) with income-growth context | Half of increase (capped at 35%) |
| `REDUCE_CATEGORY_SPENDING` | Category ≥ 20% of total expenses and ≥ ₹1,000 (≥ 3 transactions) | 15% |
| `REDIRECT_TO_SAVINGS_GOAL` | Remaining monthly budget ≥ ₹500 and at least one active savings goal | 50% of remaining budget (capped by goal remaining) |

## Calculation Formulas

- `estimatedMonthlySavings = roundHalfUp(currentSpendingPaise * suggestedReductionPercent / 100)`
- `targetSpending = currentSpending - estimatedMonthlySavings`
- `estimatedAnnualSavings = estimatedMonthlySavings * 12`

No category is ever suggested to be reduced to zero (reduction caps are 10%–50%).

## Confidence Levels & Prioritisation

- **High confidence (`HIGH`)**: ≥ 6 supporting transactions, ≥ 2 comparative months, or active budget context with ≥ 3 transactions.
- **Moderate confidence (`MODERATE`)**: 3–5 transactions, 1 comparative month, or active budget context.
- **Limited data (`LIMITED`)**: Sparse history (or MoM increase when income rose ≥ 20% simultaneously).

Recommendations are grouped into:
1. **High-impact opportunities** (requires `HIGH` confidence, never amount alone)
2. **Budget improvement**
3. **Savings goal opportunities**
4. **Quick wins**

Up to 8 prioritized opportunities are returned per period.

### Preventing Double-Counting

Each opportunity belongs to a `dedupeGroupKey` (e.g. `category:<categoryId>` or `budget:overall`). Only the highest-saving opportunity in each pool has `includedInTotal: true`. Overlapping suggestions remain visible with `includedInTotal: false` and an explicit `overlapReason`.

## Tracking Methodology

When a user accepts (`Track`) an opportunity:
- The baseline month, baseline amount, and target amount are persisted in `saving_opportunity`.
- For a later **completed month**, `observedReduction = baselineAmount - actualSpending`.
- For the **current incomplete month**, the baseline and target are prorated by `elapsedDays / totalDays`.
- Status transitions to `ACHIEVED` only when the comparison period is complete (or ≥ 90% elapsed) and actual spending reduction covers ≥ 50% of the suggested reduction.

## API Contracts

All endpoints require a valid Better Auth session and enforce strict user ownership.

### `GET /api/v1/financial-insights/saving-opportunities?month=YYYY-MM`

Returns `period`, `range`, `currency`, `timezone`, `isCompleteMonth`, `summary`, `metrics`, `opportunities`, and `trackedProgress`.

### `PATCH /api/v1/financial-insights/saving-opportunities/:id`

Body (Zod validated):
- `status`: `'SUGGESTED' | 'ACCEPTED' | 'DISMISSED'` (optional)
- `feedback`: `'HELPFUL' | 'NOT_RELEVANT' | null` (optional)

## Notifications

- `SAVING_OPPORTUNITY_HIGH_IMPACT`: Emitted once per deduplicated high-impact, high-confidence opportunity.
- `SAVING_OPPORTUNITY_ACHIEVED`: Emitted once when a tracked opportunity reaches verified achievement.
- Both respect user `emailNotificationsEnabled` preferences and existing deduplication keys.

## Known Limitations

- Keyword-based discretionary grouping depends on user-entered transaction descriptions.
- Tracking compares category-level totals for subsequent months and does not account for one-off seasonal expenses unless captured in transaction history.
- No AI/LLM dependency is used in this implementation; all insights are deterministic and auditable.
