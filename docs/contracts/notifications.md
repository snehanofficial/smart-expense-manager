# Budget Alerts & Notifications Module Contract

Status: **Implemented (Dev-B Phase 2)**  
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
- **Deduplication**: Deterministic `dedupeKey` = `${userId}:${budgetPeriod}:${scope}:${categoryId ?? 'OVERALL'}:${type}`. Repeated recalculations ignore duplicates (`skipDuplicates: true`) and preserve `isRead` on existing alerts.
- **Edits & deletions**: When utilization drops below a threshold (e.g., expense edited, deleted, or moved to another month), stale alerts for that month whose thresholds are no longer crossed are removed so notification state remains consistent with budget status.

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

Dev-A's Transactions and Budgets modules must invoke this function **after** the source database write commits. On expense edits that change the date or category, pass both old and new months in `affectedMonths`.

---

## 4. Budget Snapshot Dependency & Known Limitations

- `notifications.service.js` consumes a `budgetSnapshotReader` interface (`getBudgetSnapshotForMonth({ userId, month })`).
- Because Dev-A's `server/src/modules/budgets/` is not yet merged on `dev-b/implementation`, `budget-snapshot-reader.js` provides a temporary Prisma-backed adapter.
- Unit and API integration tests use synthetic in-memory fixtures; live PostgreSQL integration with Dev-A's Transactions and Budgets mutations remains to be verified in Phase 4.

---

## 5. Frontend Integration

- Feature folder: `client/src/features/notifications/`
- Route export: `notificationsRoutes` in `client/src/features/notifications/notifications.routes.jsx`
- Page component: `NotificationsPage` in `client/src/features/notifications/NotificationsPage.jsx`
- Uses `Sonner` only for transient feedback on mark-as-read mutations; persistent alerts are stored in PostgreSQL and retrieved via `/api/v1/notifications`.
