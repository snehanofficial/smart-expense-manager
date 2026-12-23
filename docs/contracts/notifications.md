# Budget Alerts & Notifications Module Contract

Status: **Integration-Ready (Dev-B Phase 4)**  
Owner: **Dev-B**  
Shared Zod Schemas: `@smart-expense-manager/contracts` (`notificationListQuerySchema`, `notificationParamsSchema`, `notificationSchema`)

---

## 1. Endpoints and Authentication

All endpoints require a valid Better Auth session (`requireSession`). `userId` is derived exclusively from `req.user.id`.

| Method | Path | Query / Params | Response |
| --- | --- | --- | --- |
| `GET` | `/api/v1/notifications` | `notificationListQuerySchema` (`page`, `limit`, `unreadOnly`) | `{ data: Notification[], meta: { page, limit, total, totalPages, unreadCount } }` |
| `PATCH` | `/api/v1/notifications/:id/read` | `notificationParamsSchema` (`id`: UUID) | `{ data: Notification, meta: {} }` |
| `POST` | `/api/v1/notifications/read-all` | None | `{ data: { updatedCount }, meta: {} }` |

Ownership rules:
- `GET /api/v1/notifications` returns only notifications belonging to `req.user.id`.
- `PATCH /api/v1/notifications/:id/read` returns `404 NOT_FOUND` if missing and `403 FORBIDDEN` if owned by another user.
- `POST /api/v1/notifications/read-all` updates only `req.user.id`'s unread notifications.

---

## 2. Threshold Rules and Deduplication

Evaluated using exact integer paise (`BigInt`) arithmetic against authoritative budget snapshots:

| Threshold | Condition | `NotificationType` |
| --- | --- | --- |
| 80% | `spent * 100 >= limit * 80` | `BUDGET_80` |
| 90% | `spent * 100 >= limit * 90` | `BUDGET_90` |
| >100% | `spent > limit` | `BUDGET_EXCEEDED` |

- **Multiple thresholds**: A single transaction jumping utilization from `0%` to `>100%` creates all crossed threshold alerts (`BUDGET_80`, `BUDGET_90`, `BUDGET_EXCEEDED`).
- **Scopes**: Evaluated independently for `OVERALL` monthly budget and each `CATEGORY` budget in the month.
- **Deduplication and Re-arm Lifecycle**:
  - Deterministic `dedupeKey` = `${userId}:${budgetPeriod}:${scope}:${categoryId ?? 'OVERALL'}:${type}` enforced by a database `@unique` constraint.
  - Repeated recalculations while a threshold remains crossed use `skipDuplicates: true`, preserving existing `isRead` state and preventing duplicate alerts.
  - When utilization drops below a threshold (due to expense edit, deletion, month move, or budget limit increase), stale alerts for thresholds no longer crossed in that month are deleted. This keeps notification state consistent with current budget utilization and **re-arms** the threshold so a legitimate future crossing generates a new alert.
  - Concurrent recalculation calls for the same `(userId, month)` are serialized via an in-process per-month mutex and backed by the database unique constraint.

---

## 3. Public Recalculation Integration Hook

Exported from `server/src/modules/notifications/notifications.router.js`:

```js
recalculateForFinancialChange({
  userId,
  affectedMonths,       // string[] of 'YYYY-MM'
  affectedCategoryIds,  // optional string[] of UUIDs
  reason,               // e.g. 'expense.created' | 'expense.updated' | 'expense.deleted' | 'budget.upserted'
})
```

### Required Dev-A Integration Points

Dev-A's Transactions and Budgets modules must invoke `recalculateForFinancialChange` **after** the source database write commits:
- `POST /api/v1/expenses` -> `affectedMonths: [expenseMonth]`
- `PATCH /api/v1/expenses/:id` -> `affectedMonths: [oldMonth, newMonth]` (deduplicated)
- `DELETE /api/v1/expenses/:id` -> `affectedMonths: [deletedExpenseMonth]`
- `PUT /api/v1/budgets/:month` & `PUT /api/v1/budgets/:month/categories/:categoryId` -> `affectedMonths: [month]`

### Error and Retry Behaviour

- Invalid input (`userId` missing, invalid `YYYY-MM` month format) rejects with `AppError(400, VALIDATION_ERROR)`.
- Snapshot read or repository errors propagate to the caller without partial silent corruption; because recalculation is idempotent, retrying the same `recalculateForFinancialChange` call after a transient failure safely converges to the exact desired alert state.

---

## 4. Budget Snapshot Dependency & Known Limitations (Phase 4)

- `notifications.service.js` consumes a `budgetSnapshotReader` interface (`getBudgetSnapshotForMonth({ userId, month })`).
- Because Dev-A's `server/src/modules/budgets/` is not yet merged on `dev-b/implementation`, `budget-snapshot-reader.js` provides a temporary Prisma-backed adapter (`createPrismaBudgetSnapshotReader`).
- Unit, API, and cross-module integration tests (`server/tests/notifications.test.js`, `server/tests/integration.test.js`) verify threshold evaluation, concurrency locking, deduplication, re-arming, and ownership isolation against synthetic fixtures; wiring Dev-A's live transaction/budget mutations to call `recalculateForFinancialChange` remains an external integration dependency on the integration branch.

---

## 5. Frontend Integration

- Feature folder: `client/src/features/notifications/`
- Route export: `notificationsRoutes` in `client/src/features/notifications/notifications.routes.jsx`
- Page component: `NotificationsPage` in `client/src/features/notifications/NotificationsPage.jsx`
- Uses `Sonner` only for transient feedback on mark-as-read mutations; persistent alerts are stored in PostgreSQL and retrieved via `/api/v1/notifications`.
