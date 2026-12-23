# Savings Goals Contract

This document defines the data model, API contract, calculation rules, status lifecycle, notification behaviour, security boundaries, and dashboard integration for the **Goal-Based Savings Planner** feature.

## 1. Data Models

### `SavingsGoal` (`savings_goal`)

| Field | Type | Notes |
|---|---|---|
| `id` | `UUID` | Primary key |
| `userId` | `String` | Foreign key to `user.id` (`ON DELETE CASCADE`) |
| `name` | `VarChar(120)` | Required goal title |
| `description` | `VarChar(500)` | Optional description, defaults to `""` |
| `category` | `SavingsGoalCategory` | `EDUCATION`, `ELECTRONICS`, `TRAVEL`, `EMERGENCY`, `PERSONAL`, `OTHER` |
| `targetAmount` | `Decimal(14,2)` | Positive target amount |
| `startDate` | `Date` | Calendar date (`YYYY-MM-DD`) |
| `targetDate` | `Date` | Must be strictly after `startDate` |
| `status` | `SavingsGoalStatus` | `NOT_STARTED`, `IN_PROGRESS`, `COMPLETED`, `OVERDUE`, `PAUSED`, `CANCELLED` |
| `createdAt` | `Timestamp` | Creation timestamp |
| `updatedAt` | `Timestamp` | Last modification timestamp |

Indexes: `(userId, status)`, `(userId, category)`, `(userId, targetDate)`.

### `SavingsContribution` (`savings_contribution`)

| Field | Type | Notes |
|---|---|---|
| `id` | `UUID` | Primary key |
| `savingsGoalId` | `UUID` | Foreign key to `savings_goal.id` (`ON DELETE CASCADE`) |
| `amount` | `Decimal(14,2)` | Positive allocated amount |
| `contributionDate` | `Date` | Calendar date (`YYYY-MM-DD`) |
| `note` | `VarChar(280)` | Optional note, defaults to `""` |
| `createdAt` | `Timestamp` | Creation timestamp |
| `updatedAt` | `Timestamp` | Last modification timestamp |

Index: `(savingsGoalId, contributionDate)`.

**Derived Saved Amount**: `savedAmount` is never stored independently; it is always derived from the sum of valid `SavingsContribution` rows.

**Deletion Policy**: Deleting a `SavingsGoal` cascades and removes its `SavingsContribution` rows. Associated `Notification` records use `ON DELETE SET NULL` so notification history is preserved.

**Transaction Isolation**: Contributions do not create `Expense` or `Income` records.

### Notification Extensions

Backward-compatible additions to `notification`:
- `NotificationScope`: added `SAVINGS_GOAL`.
- `NotificationType`: added `GOAL_CREATED`, `GOAL_CONTRIBUTION_RECORDED`, `GOAL_PROGRESS_25`, `GOAL_PROGRESS_50`, `GOAL_PROGRESS_75`, `GOAL_PROGRESS_100`, `GOAL_UPCOMING_TARGET`, `GOAL_OVERDUE`.
- `budgetPeriod`: changed to nullable (`VarChar(7)?`) for non-budget notifications.
- `savingsGoalId`: nullable `UUID` foreign key to `savings_goal.id` (`ON DELETE SET NULL`).
- Index: `(userId, savingsGoalId)`.

## 2. Migration

Migration: `server/prisma/migrations/20261223063703_add_savings_goals/migration.sql`.
Strictly additive and backward compatible with existing rows.

## 3. API Endpoints (`/api/v1/savings-goals`)

All endpoints require an authenticated Better Auth session (`requireSession`). `userId` is always derived from `req.user.id`.

| Method | Path | Purpose | Status |
|---|---|---|---|
| `GET` | `/` | List goals (`?status=&category=`) with active summary in `meta.summary` | `200` |
| `POST` | `/` | Create goal with optional `initialSavedAmount` | `201` |
| `GET` | `/:id` | Retrieve single goal with calculations & insights | `200` |
| `PATCH` | `/:id` | Update name, description, category, targetAmount, targetDate | `200` |
| `PATCH` | `/:id/status` | Transition status via `{ action: "pause" \| "resume" \| "cancel" }` | `200` |
| `DELETE` | `/:id` | Delete goal and its contribution history | `200` |
| `GET` | `/:id/contributions` | Paginated contribution history (`?page=&limit=`) | `200` |
| `POST` | `/:id/contributions` | Record a contribution (transaction-safe) | `201` |
| `PATCH` | `/:id/contributions/:contributionId` | Edit a contribution (transaction-safe) | `200` |
| `DELETE` | `/:id/contributions/:contributionId` | Delete a contribution and recalculate totals | `200` |

## 4. Validation & Concurrency Rules

Shared Zod schemas live in `shared/contracts/src/schemas/savings-goals.js`.
- `targetAmount` and contribution `amount` must be positive decimal strings with up to 2 decimal places (`Decimal(14,2)`).
- `initialSavedAmount` must be non-negative and `<= targetAmount`.
- `targetDate` must be strictly after `startDate`.
- Updating `targetAmount` below already saved amount is rejected with `400 VALIDATION_ERROR`.
- Adding or updating a contribution acquires a row lock (`SELECT ... FOR UPDATE`) on the parent `savings_goal` inside a Prisma interactive transaction before validating the new sum against `targetAmount`.
- Adding a contribution to a `CANCELLED` goal returns `409 CONFLICT`.

## 5. Calculation Rules

All monetary math uses integer paise (`BigInt`) via `server/src/utils/money.js`. Date math uses UTC calendar dates anchored to the user timezone (`Asia/Kolkata` by default).

- `remainingAmount = max(0, targetAmount - savedAmount)`
- `progressPercent = (savedAmount / targetAmount) * 100` (2 decimal places, half-up rounding)
- `daysRemaining = max(0, targetDate - today)` (calendar days)
- `weeksRemaining = daysRemaining > 0 ? ceil(daysRemaining / 7) : 0`
- `monthsRemaining`:
  - `0` when `targetDate <= today`
  - `(targetYear - todayYear) * 12 + (targetMonth - todayMonth)`
  - clamped to minimum `1` when `targetDate > today` within the same calendar month (avoids division by zero)
- Required daily / weekly / monthly savings:
  - `COMPLETED`: `0.00`
  - `PAUSED`, `CANCELLED`, or `OVERDUE`: `null`
  - Due today (`today === targetDate`, `remaining > 0`): full `remainingAmount`
  - Otherwise: half-up division of `remainingAmount` by remaining days / weeks / calendar months.
- Estimated completion date:
  - Based on historical pace `elapsedDays = max(1, today - min(startDate, earliestContributionDate))`.
  - `daysNeeded = ceil((remainingPaise * elapsedDays) / savedPaise)` capped at 10 years.
  - Always labelled as an **estimate** (`estimatedCompletionIsEstimate: true`), never a guarantee.

## 6. Status Precedence

1. `CANCELLED` (user action)
2. `PAUSED` (user action)
3. `COMPLETED` (`savedAmount >= targetAmount`)
4. `OVERDUE` (`today > targetDate` and not completed)
5. `IN_PROGRESS` (`savedAmount > 0`)
6. `NOT_STARTED` (`savedAmount === 0`)

Resuming a paused or cancelled goal recalculates status using steps 3–6.

## 7. Notifications

Reuses the existing `notification` table and repository with deterministic `dedupeKey` values and `createMany({ skipDuplicates: true })`:
- `goal:{goalId}:created`
- `goal:{goalId}:contribution:{contributionId}`
- `goal:{goalId}:milestone:25|50|75|100`
- `goal:{goalId}:upcoming:{targetDate}` (within 7 days of target date)
- `goal:{goalId}:overdue:{targetDate}`

`deleteStaleForMonth` in `notifications.repository.js` is scoped to budget alerts (`savingsGoalId: null` and `scope IN ('OVERALL', 'CATEGORY')`), so budget recalculations never delete goal notifications.

## 8. Dashboard Integration

`GET /api/v1/dashboard/summary` includes a `savingsGoals` object fetched inside `Promise.allSettled` (degrades gracefully into `degradedModules: ['savingsGoals']` if unavailable):
- `activeCount`, `completedCount`, `totalCount`
- `combinedTargetAmount`, `combinedSavedAmount`, `combinedRemainingAmount`, `overallProgressPercent` (active goals only: `NOT_STARTED`, `IN_PROGRESS`, `OVERDUE`)
- `goalsPreview` (up to 3 active goals)
- `upcomingTargets` (up to 5 active non-overdue goals sorted by `targetDate`)

## 9. Ownership & Security

- Every read, update, delete, status change, and contribution operation verifies `goal.userId === req.user.id` and returns `403 FORBIDDEN` for cross-user access or `404 NOT_FOUND` when missing.
- Request bodies are validated with Zod; client-supplied `userId` is ignored.
- Internal database errors are never exposed to clients.
