# Budget Management Module Contract

Module ID: `A-03`  
Owner: **Dev-A**  
Status: **Phase 3 Complete**  
Client location: `client/src/features/budgets/**`  
Server location: `server/src/modules/budgets/**`  
Shared Zod schemas: `@smart-expense-manager/contracts`

---

## 1. Responsibility and Ownership

The Budget Management module owns:
- One overall monthly spending limit per user per calendar month (`MonthlyBudget`)
- Per-category spending allocations linked to a monthly budget (`CategoryBudget`)
- Decimal-safe actual spending, remaining amount, utilization percentage, status threshold, and overallocation calculations
- Historical month independence
- Public read-only `getBudgetSnapshot` service for Dashboard and Budget Alerts

### Prisma schema ownership

Models already present in `server/prisma/schema.prisma` (migration `20261223052313_init`):
- `MonthlyBudget` (`@@map("monthly_budget")`): `id` (UUID), `userId`, `month` (`Date`, stored as `YYYY-MM-01`), `amount` (`Decimal(14, 2)`), `@@unique([userId, month])`
- `CategoryBudget` (`@@map("category_budget")`): `id` (UUID), `userId`, `monthlyBudgetId` (FK Cascade), `categoryId` (FK Restrict), `amount` (`Decimal(14, 2)`), `@@unique([monthlyBudgetId, categoryId])`

No schema modifications or new migrations were required in Phase 3.

---

## 2. Cross-Module Dependencies

- **Identity (`A-01`)**: Uses `requireSession` and `getAuthenticatedUserId(req)` from `server/src/modules/identity/index.js`.
- **Transactions (`A-02`)**: Consumes **only** the public read service exported from `server/src/modules/transactions/index.js` (`getExpenseTotals`, `getExpenseTotalsByCategory`, `getCategoryMetadata`, `getMonthDateRange`, `dateOnlyToUtcDate`, money helpers). Never imports `transactions.repository.js` or queries `Expense`/`Category` tables directly.
- **Notifications (Dev-B)**: Accepts optional `recalculateForFinancialChange` hook via `createBudgetsService({ recalculateForFinancialChange })` / `createBudgetsRouter({ recalculateForFinancialChange })`. Calls it after successful commits with:

```js
{
  userId,
  affectedMonths: ['2026-12'],
  affectedCategoryIds: ['uuid-1', 'uuid-2'],
  reason: 'MONTHLY_BUDGET_UPSERTED' | 'CATEGORY_BUDGET_UPSERTED' | 'CATEGORY_BUDGET_DELETED',
}
```

Does **not** create notification records or implement alert threshold deduplication.

---

## 3. Express Mounting Interface for Dev-B (`server/src/routes/index.js`)

```js
import { createBudgetsRouter } from '../modules/budgets/index.js';

apiV1Router.use(
  '/budgets',
  createBudgetsRouter({
    // Pass Dev-B's Notifications integration hook when ready
    // recalculateForFinancialChange,
  })
);
```

Status: Mounted in `server/src/routes/index.js` (`fe688a2`) using the shared `requireSession` middleware. Pending Dev-B dependency: pass `recalculateForFinancialChange` once Notifications is implemented.

---

## 4. HTTP Endpoints (`/api/v1/budgets`)

All endpoints require a valid Better Auth session.

| Method | Path | Description | Status |
| --- | --- | --- | --- |
| `GET` | `/api/v1/budgets?month=YYYY-MM` | Get budget snapshot for the selected (or current) month | `200 OK` |
| `PUT` | `/api/v1/budgets/:month` | Create/update overall monthly limit (and optional `categoryBudgets[]` in one transaction) | `200 OK` |
| `PUT` | `/api/v1/budgets/:month/categories/:categoryId` | Create/update one category allocation under an existing monthly budget | `200 OK` |
| `DELETE` | `/api/v1/budgets/:month/categories/:categoryId` | Remove a category allocation | `204 No Content` |

### `PUT /api/v1/budgets/:month` request body

```json
{
  "amount": "6000.00",
  "categoryBudgets": [
    { "categoryId": "11111111-1111-4111-8111-111111111111", "amount": "4000.00" },
    { "categoryId": "11111111-1111-4111-8111-111111111112", "amount": "2500.00" }
  ]
}
```

`categoryBudgets` is optional. Duplicate `categoryId` entries or non-`EXPENSE` categories are rejected with `400 VALIDATION_ERROR`.

### Budget snapshot response (`200 OK`)

Matches `budgetSummarySchema` from `@smart-expense-manager/contracts`:

```json
{
  "data": {
    "month": "2026-12",
    "currency": "INR",
    "overallLimit": "6000.00",
    "totalSpent": "5700.50",
    "remaining": "299.50",
    "utilizationPercent": "95.01",
    "status": "warning",
    "allocatedTotal": "6500.00",
    "allocationExceedsOverall": true,
    "categories": [
      {
        "id": "cccccccc-cccc-4ccc-8ccc-cccccccccccc",
        "categoryId": "11111111-1111-4111-8111-111111111111",
        "categoryName": "Food",
        "limit": "4000.00",
        "spent": "4500.50",
        "remaining": "-500.50",
        "utilizationPercent": "112.51",
        "status": "danger"
      }
    ]
  }
}
```

---

## 5. Allocation Policy & Threshold Rules

- **Overallocation**: Allowed, never silently blocked. `allocationExceedsOverall` is `true` whenever `allocatedTotal > overallLimit`, and the UI surfaces an explicit warning banner.
- **Historical independence**: Each `YYYY-MM` record is stored and queried separately; updating a month never alters other months.
- **Category budget prerequisite**: `PUT /api/v1/budgets/:month/categories/:categoryId` returns `404 NOT_FOUND` if no `MonthlyBudget` exists for that month yet.
- **Threshold status rules** (exact `BigInt` math in `budgets.calc.js`):
  - No overall limit: `unset`
  - `< 80%`: `normal`
  - `>= 80%` and `<= 100%`: `warning`
  - `> 100%`: `danger`

---

## 6. Public Read-Only Service Export

Exported from `server/src/modules/budgets/index.js`:

```js
import { getBudgetSnapshot } from './modules/budgets/index.js';

const snapshot = await getBudgetSnapshot({
  userId: 'user_id_from_better_auth',
  month: '2026-12', // optional; defaults to current month in Asia/Kolkata
  currency: 'INR',  // optional; defaults to INR
});
```

Returns the exact `budgetSummarySchema` structure shown above. Never exposes internal Prisma records.

---

## 7. Frontend Query Keys & Invalidation Contract

Exported from `client/src/features/budgets/budgets-keys.js`:
- `['budgets']`
- `['budgets', monthKey]`

Successful budget mutations update the cached month snapshot and invalidate:
- `['budgets', monthKey]`
- `['dashboard']`
- `['analytics']`
- `['notifications']`
