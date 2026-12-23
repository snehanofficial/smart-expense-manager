# Transactions Module Contract

Module ID: `A-02`  
Owner: **Dev-A**  
Status: **Phase 2 Complete**  
Client location: `client/src/features/transactions/**` (mounted via `client/src/features/expenses/ExpensesPage.jsx` and `client/src/features/income/IncomePage.jsx`)  
Server location: `server/src/modules/transactions/**`  
Shared Zod schemas: `@smart-expense-manager/contracts`

---

## 1. Responsibility and Ownership

The Transactions module owns end-to-end management of:
- Accessible category and income-source listing (`Category`)
- Expense CRUD, filtering, searching, sorting, and pagination (`Expense`)
- Income CRUD, filtering, searching, sorting, and pagination (`Income`)
- Exact decimal-string money handling (no binary floating-point persistence or aggregation)
- Public read-only transaction service interfaces for Analytics, Dashboard, and Budget Management

### Prisma schema ownership

Models already present in `server/prisma/schema.prisma` (migration `20261223052313_init`):
- `Category` (`@@map("category")`): `id` (UUID), `userId` (nullable), `name` (VarChar 80), `type` (`EXPENSE` | `INCOME`), `isDefault` (Boolean), `createdAt`
- `Expense` (`@@map("expense")`): `id` (UUID), `userId`, `categoryId` (FK Restrict), `amount` (`Decimal(14, 2)`), `date` (`Date`), `description` (VarChar 280), `createdAt`, `updatedAt`
- `Income` (`@@map("income")`): `id` (UUID), `userId`, `categoryId` (FK Restrict), `amount` (`Decimal(14, 2)`), `date` (`Date`), `description` (VarChar 280), `createdAt`, `updatedAt`

No schema modifications or new migrations were required in Phase 2. Default categories are seeded idempotently via `pnpm db:seed`.

---

## 2. Authentication and Ownership

- All routes require a valid Better Auth session via `requireSession` from `server/src/modules/identity/index.js`.
- Owner identity is derived strictly via `getAuthenticatedUserId(req)`.
- Client-supplied `userId` or unknown fields are rejected with `400 VALIDATION_ERROR` (`.strict()`).
- Every query and mutation scopes records by `userId`.
- Missing records and records owned by another user both return `404 NOT_FOUND` to avoid leaking record existence.
- Category references must exist, match the expected type (`EXPENSE` or `INCOME`), and be either a system default (`isDefault: true, userId: null`) or owned by the authenticated user.

---

## 3. Express Mounting Interface for Dev-B (`server/src/routes/index.js`)

```js
import { createTransactionsRouters } from '../modules/transactions/index.js';

const { categoriesRouter, expensesRouter, incomeRouter } = createTransactionsRouters({
  // Optional: pass notification recalculation hook after commit
  // onExpenseChange: recalculateForFinancialChange,
});

apiV1Router.use('/categories', categoriesRouter);
apiV1Router.use('/expenses', expensesRouter);
apiV1Router.use('/income', incomeRouter);
```

Individual router factories are also exported: `createCategoriesRouter`, `createExpensesRouter`, and `createIncomeRouter`.

---

## 4. HTTP Endpoints (`/api/v1`)

### 4.1 Categories

#### `GET /api/v1/categories`

Query params:
- `type` (optional): `EXPENSE` | `INCOME`

Response `200 OK`:

```json
{
  "data": [
    {
      "id": "11111111-1111-4111-8111-111111111111",
      "userId": null,
      "name": "Food",
      "type": "EXPENSE",
      "isDefault": true,
      "createdAt": "2026-12-01T00:00:00.000Z"
    }
  ]
}
```

### 4.2 Expenses

| Method | Path | Description | Status |
| --- | --- | --- | --- |
| `GET` | `/api/v1/expenses` | List expenses with filters, search, sorting, pagination | `200 OK` |
| `POST` | `/api/v1/expenses` | Create an expense | `201 Created` |
| `GET` | `/api/v1/expenses/:id` | Get a single expense owned by the current user | `200 OK` |
| `PATCH` | `/api/v1/expenses/:id` | Update one or more fields on an expense | `200 OK` |
| `DELETE` | `/api/v1/expenses/:id` | Delete an expense | `204 No Content` |

Create request body:

```json
{
  "categoryId": "11111111-1111-4111-8111-111111111111",
  "amount": "245.50",
  "date": "2026-12-23",
  "description": "Lunch at canteen"
}
```

Single response `201 Created` / `200 OK`:

```json
{
  "data": {
    "id": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
    "userId": "user_id_from_better_auth",
    "categoryId": "11111111-1111-4111-8111-111111111111",
    "categoryName": "Food",
    "amount": "245.50",
    "date": "2026-12-23",
    "description": "Lunch at canteen",
    "createdAt": "2026-12-23T06:00:00.000Z",
    "updatedAt": "2026-12-23T06:00:00.000Z"
  }
}
```

List query parameters (`GET /api/v1/expenses` and `GET /api/v1/income`):
- `page`: integer >= 1 (default `1`)
- `limit`: integer 1..100 (default `20`)
- `from`: `YYYY-MM-DD` (inclusive)
- `to`: `YYYY-MM-DD` (inclusive; must be >= `from`)
- `month`: `YYYY-MM` (intersected with `from`/`to` if both supplied)
- `categoryId`: UUID
- `search`: case-insensitive substring match against `description` (max 120 chars)
- `sortBy`: `date` | `amount` | `createdAt` (default `date`)
- `sortOrder`: `asc` | `desc` (default `desc`)

List response `200 OK`:

```json
{
  "data": [],
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 42,
    "totalPages": 3
  }
}
```

### 4.3 Income

| Method | Path | Description | Status |
| --- | --- | --- | --- |
| `GET` | `/api/v1/income` | List income with filters, search, sorting, pagination | `200 OK` |
| `POST` | `/api/v1/income` | Create an income record | `201 Created` |
| `GET` | `/api/v1/income/:id` | Get a single income record owned by the current user | `200 OK` |
| `PATCH` | `/api/v1/income/:id` | Update one or more fields on an income record | `200 OK` |
| `DELETE` | `/api/v1/income/:id` | Delete an income record | `204 No Content` |

Request and response shapes mirror expenses, except `categoryId` must reference an `INCOME` category.

---

## 5. Money, Dates, Validation, and Errors

- **Money**: PostgreSQL `DECIMAL(14, 2)`. API values are serialized as fixed 2-decimal strings (`"245.50"`). Positive amounts must match `DECIMAL_MONEY_REGEX` (up to 12 integer digits, up to 2 fractional digits, strictly > 0). Server calculations use exact `BigInt` minor-unit arithmetic (`transactions.money.js`).
- **Dates**: Date-only strings (`YYYY-MM-DD`) are stored in PostgreSQL `DATE` columns via UTC midnight conversion. Week buckets start on **Monday** (`WEEK_STARTS_ON = 1`). Timestamps are ISO 8601 UTC strings.
- **Validation**: All write payloads, params, and query strings are validated with Zod. Empty `PATCH` payloads and non-overlapping `month`/`from`/`to` filters return `400 VALIDATION_ERROR`.
- **Errors**: Standard `{ error: { code, message, details } }` envelope (`VALIDATION_ERROR` 400, `UNAUTHORIZED` 401, `NOT_FOUND` 404).

---

## 6. Public Read-Only Transaction Services

Exported from `server/src/modules/transactions/index.js`:

```js
import {
  getExpenseTotals,
  getExpenseTotalsByCategory,
  getExpenseTotalsByPeriod,
  getIncomeTotals,
  getRecentTransactions,
  getCategoryMetadata,
} from './modules/transactions/index.js';
```

All functions validate inputs with Zod, scope queries internally by `userId`, return decimal-safe strings, and never expose raw Prisma records.

### `getExpenseTotals({ userId, from, to })`

Returns:

```json
{ "from": "2026-12-01", "to": "2026-12-31", "total": "100.30", "transactionCount": 3 }
```

### `getExpenseTotalsByCategory({ userId, from, to })`

Returns categories sorted by descending total, then name:

```json
{
  "from": "2026-12-01",
  "to": "2026-12-31",
  "total": "100.30",
  "categories": [
    {
      "categoryId": "11111111-1111-4111-8111-111111111112",
      "categoryName": "Transportation",
      "total": "100.00",
      "transactionCount": 1
    }
  ]
}
```

### `getExpenseTotalsByPeriod({ userId, from, to, groupBy })`

`groupBy`: `'day' | 'week' | 'month'` (default `'day'`). Week buckets use Monday start.

```json
{
  "from": "2026-12-01",
  "to": "2026-12-31",
  "groupBy": "week",
  "total": "100.30",
  "series": [
    {
      "period": "2026-12-21",
      "date": "2026-12-21",
      "label": "Week of 2026-12-21",
      "total": "0.30",
      "transactionCount": 2
    }
  ]
}
```

### `getIncomeTotals({ userId, from, to })`

Returns:

```json
{ "from": "2026-12-01", "to": "2026-12-31", "total": "2500.00", "transactionCount": 1 }
```

### `getRecentTransactions({ userId, limit = 10 })`

Combines expenses and income (max `limit`: `50`), sorted by `date DESC, createdAt DESC, id DESC`:

```json
{
  "items": [
    {
      "id": "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
      "type": "EXPENSE",
      "categoryId": "11111111-1111-4111-8111-111111111112",
      "categoryName": "Transportation",
      "amount": "100.00",
      "date": "2026-12-28",
      "description": "Bus pass",
      "createdAt": "2026-12-23T10:00:03.000Z",
      "updatedAt": "2026-12-23T10:00:03.000Z"
    }
  ]
}
```

### `getCategoryMetadata({ userId, type })`

Returns accessible categories for labels/grouping:

```json
[{ "id": "11111111-1111-4111-8111-111111111111", "name": "Food", "type": "EXPENSE", "isDefault": true }]
```

---

## 7. Frontend Query Keys & Invalidation Contract

Exported from `client/src/features/transactions/transactions-keys.js`:

- `['categories', type]`
- `['expenses']`, `['expenses', 'list', filters]`, `['expenses', 'detail', id]`
- `['income']`, `['income', 'list', filters]`, `['income', 'detail', id]`

On any successful create, update, or delete mutation, the Transactions module invalidates its own root key plus:

- `['budgets']`
- `['analytics']`
- `['dashboard']`
- `['notifications']`

---

## 8. Budget and Notification Integration Dependencies

- Expense mutations accept an optional `onExpenseChange` callback via `createTransactionsService({ onExpenseChange })` (and `createTransactionsRouters({ onExpenseChange })`).
- After commit, the callback receives:

```js
{
  userId,
  affectedMonths: ['2026-11', '2026-12'], // sorted unique YYYY-MM (includes both old & new on edits)
  affectedCategoryIds: ['cat-old', 'cat-new'], // sorted unique UUIDs (includes both old & new on edits)
  reason: 'EXPENSE_CREATED' | 'EXPENSE_UPDATED' | 'EXPENSE_DELETED',
}
```

- The Transactions module does **not** create notification records or evaluate alert thresholds.
- Routes are mounted in `server/src/routes/index.js` (`fe688a2`) using the shared `requireSession` middleware.
- Pending Dev-B dependency: supply `recalculateForFinancialChange` as `onExpenseChange` when the Notifications module is implemented.
