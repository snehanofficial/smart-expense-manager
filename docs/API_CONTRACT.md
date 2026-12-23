# API Contract

Status: **Foundation baseline v1**  
Owner: **Foundations** (post-handoff modifications require agreement between Dev-A and Dev-B)  
Shared Zod package: `@smart-expense-manager/contracts` (`shared/contracts/`)

This document is the single source of truth for HTTP methods, paths, validation rules, payload shapes, money/date conventions, and authentication boundaries between the React frontend (`client/`) and Express 5 backend (`server/`).

---

## 1. Base URLs and authentication boundary

| Surface | Base path | Owner | Transport |
| --- | --- | --- | --- |
| Health check | `GET /health` | Server foundation | Public JSON |
| Authentication | `/api/auth/*` | Better Auth (`toNodeHandler(auth)` at `/api/auth/*splat`) | Better Auth React client (`authClient`) |
| Business API | `/api/v1` | Dev-B (backend) / Dev-A (frontend consumer) | Axios (`withCredentials: true`) |

### Better Auth rules

- Do **not** create custom `/api/v1/auth/register`, `/login`, `/logout`, or `/me` endpoints.
- Frontend uses `authClient.signUp.email()`, `authClient.signIn.email()`, `authClient.signOut()`, `authClient.useSession()`, and `authClient.getSession()`.
- Server mounts `toNodeHandler(auth)` at `/api/auth/*splat` **before** `express.json()`.
- Private `/api/v1` routes resolve the session with `auth.api.getSession({ headers: fromNodeHeaders(req.headers) })`.
- The authenticated `userId` is derived **only** from the server-side session. Never trust a client-supplied `userId`.
- Session cookies are HttpOnly and managed by Better Auth. Local dev uses explicit CORS `CLIENT_ORIGIN` and `TRUSTED_ORIGINS` with `credentials: true`. Production requires HTTPS and `Secure` cookies.

---

## 2. Global conventions

### Envelopes

Success response:

```json
{
  "data": {},
  "meta": {}
}
```

Error response:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request contains invalid data.",
    "details": [
      {
        "field": "amount",
        "message": "Amount must be a positive decimal string with up to 2 decimal places."
      }
    ]
  }
}
```

### Standard error codes

| Code | HTTP status | Meaning |
| --- | --- | --- |
| `VALIDATION_ERROR` | 400 | Request params, query, or body failed Zod validation |
| `UNAUTHORIZED` | 401 | Missing, invalid, or expired Better Auth session |
| `FORBIDDEN` | 403 | Authenticated user does not own the requested resource |
| `NOT_FOUND` | 404 | Route or record not found |
| `CONFLICT` | 409 | Unique constraint or state conflict |
| `RATE_LIMITED` | 429 | Request rate limit exceeded |
| `INTERNAL_ERROR` | 500 | Unexpected server error (never leaks stack trace in production) |

### Money serialization and arithmetic

- Persist monetary values in PostgreSQL as `Decimal(14, 2)`.
- Serialize all monetary fields in JSON as **decimal strings** (e.g. `"1250.50"`), never floating-point JSON numbers.
- Positive transaction/budget amounts must match `DECIMAL_MONEY_REGEX` (greater than zero, up to 2 decimal places).
- Never perform financial aggregation with JavaScript binary floating-point arithmetic.
- Default currency is `INR`.

### Dates, months, and timezone policy

- Default application timezone: `Asia/Kolkata`.
- Timestamps (`createdAt`, `updatedAt`): ISO 8601 strings with offset (UTC `...Z` preferred).
- Transaction dates (`date`, `from`, `to`, `weekStart`): date-only strings `YYYY-MM-DD`.
- Budget periods (`month`, `budgetPeriod`): `YYYY-MM` (stored in PostgreSQL as the first calendar day of that month).
- Week boundary: Monday (`WEEK_STARTS_ON = 1`) through Sunday in the configured timezone.

### Pagination, sorting, and filtering

- Query params: `page` (default `1`, min `1`), `limit` (default `20`, min `1`, max `100`).
- Response `meta` for paginated lists:

```json
{
  "page": 1,
  "limit": 20,
  "total": 42,
  "totalPages": 3
}
```

- Sorting: `sortBy` (`date` | `amount` | `createdAt`, default `date`), `sortOrder` (`asc` | `desc`, default `desc`).
- Date filtering: `from`, `to` (`YYYY-MM-DD`), or `month` (`YYYY-MM`).
- Category filtering: `categoryId` (UUID).
- Text search: `search` (max 120 chars, matches description).

---

## 3. Health endpoint

### `GET /health`

- Auth: Public
- Response `200 OK`:

```json
{
  "status": "ok",
  "service": "smart-expense-manager-api",
  "timestamp": "2026-12-23T04:50:00.000Z"
}
```

---

## 4. Resource endpoints (`/api/v1`)

All `/api/v1` endpoints require a valid Better Auth session unless explicitly marked public.

### 4.1 Categories

#### `GET /api/v1/categories`

- Query: `type` (optional: `EXPENSE` | `INCOME`)
- Returns system default categories and categories owned by the current user.
- Response `200 OK`:

```json
{
  "data": [
    {
      "id": "11111111-1111-4111-8111-111111111111",
      "userId": null,
      "name": "Food",
      "type": "EXPENSE",
      "isDefault": true,
      "createdAt": "2026-12-23T04:50:00.000Z"
    }
  ]
}
```

### 4.2 Expenses

| Method | Path | Body / Query schema | Status |
| --- | --- | --- | --- |
| `GET` | `/api/v1/expenses` | `expenseListQuerySchema` | `200 OK` |
| `POST` | `/api/v1/expenses` | `createExpenseSchema` | `201 Created` |
| `GET` | `/api/v1/expenses/:id` | `expenseParamsSchema` | `200 OK` |
| `PATCH` | `/api/v1/expenses/:id` | `expenseParamsSchema`, `updateExpenseSchema` | `200 OK` |
| `DELETE` | `/api/v1/expenses/:id` | `expenseParamsSchema` | `204 No Content` |

Expense payload (`expenseSchema`):

```json
{
  "data": {
    "id": "22222222-2222-4222-8222-222222222222",
    "userId": "user_id_from_better_auth",
    "categoryId": "11111111-1111-4111-8111-111111111111",
    "categoryName": "Food",
    "amount": "245.00",
    "date": "2026-12-23",
    "description": "Lunch at canteen",
    "createdAt": "2026-12-23T04:50:00.000Z",
    "updatedAt": "2026-12-23T04:50:00.000Z"
  }
}
```

Server requirements:
- Verify the referenced `categoryId` exists, has `type === 'EXPENSE'`, and is either a default category or owned by the session user.
- On create, update, or delete, recalculate affected budgets and evaluate alert thresholds. On update, evaluate both the old and new `(month, categoryId)` when changed.

### 4.3 Income

| Method | Path | Body / Query schema | Status |
| --- | --- | --- | --- |
| `GET` | `/api/v1/income` | `incomeListQuerySchema` | `200 OK` |
| `POST` | `/api/v1/income` | `createIncomeSchema` | `201 Created` |
| `GET` | `/api/v1/income/:id` | `incomeParamsSchema` | `200 OK` |
| `PATCH` | `/api/v1/income/:id` | `incomeParamsSchema`, `updateIncomeSchema` | `200 OK` |
| `DELETE` | `/api/v1/income/:id` | `incomeParamsSchema` | `204 No Content` |

Income payload (`incomeSchema`) mirrors expense with an `INCOME` category.

### 4.4 Budgets

| Method | Path | Body / Query schema | Status |
| --- | --- | --- | --- |
| `GET` | `/api/v1/budgets` | `budgetQuerySchema` (`?month=YYYY-MM`) | `200 OK` |
| `PUT` | `/api/v1/budgets/:month` | `budgetMonthParamsSchema`, `upsertMonthlyBudgetSchema` | `200 OK` |
| `PUT` | `/api/v1/budgets/:month/categories/:categoryId` | `categoryBudgetParamsSchema`, `upsertCategoryBudgetBodySchema` | `200 OK` |
| `DELETE` | `/api/v1/budgets/:month/categories/:categoryId` | `categoryBudgetParamsSchema` | `204 No Content` |

- `PUT /api/v1/budgets/:month` creates or updates the overall monthly budget and may optionally include a `categoryBudgets` array to upsert category limits in one transaction.
- `PUT /api/v1/budgets/:month/categories/:categoryId` creates or updates a single category budget allocation under the month.
- Response for `GET /api/v1/budgets` and `PUT /api/v1/budgets/:month` matches `budgetSummarySchema`:
  - `overallLimit`, `totalSpent`, `remaining`, `utilizationPercent`, `status` (`unset` | `normal` | `warning` | `danger`)
  - `allocatedTotal`, `allocationExceedsOverall`
  - `categories[]` with per-category `limit`, `spent`, `remaining`, `utilizationPercent`, `status`

Threshold rules (aligned with `DESIGN.md`):
- `< 80%`: `normal`
- `>= 80%` and `<= 100%`: `warning`
- `> 100%`: `danger`

Note: Older `docs/ARCHITECTURE.md` mentions `/budgets/monthly`, `/budgets/categories/:categoryId`, and `/budgets/summary`. The canonical paths for this codebase are `/budgets`, `/budgets/:month`, and `/budgets/:month/categories/:categoryId`.

### 4.5 Analytics

#### `GET /api/v1/analytics/expenses`

- Query: `analyticsQuerySchema` (`period=weekly|monthly`, `month=YYYY-MM`, `weekStart=YYYY-MM-DD`)
- Response `200 OK` matches `expenseAnalyticsSchema`:
  - `period`, `range` (`from`, `to`), `currency`, `timezone`
  - `totalExpense`, `averageDailyExpense`, `highestCategory`, `previousPeriodTotal`
  - `categories[]` (`categoryId`, `categoryName`, `total`, `percentage`, `transactionCount`)
  - `series[]` (`label`, `date`, `total`)

### 4.6 Dashboard

#### `GET /api/v1/dashboard/summary`

- Query: `dashboardQuerySchema` (`?month=YYYY-MM`)
- Response `200 OK` matches `dashboardSummarySchema`:
  - `month`, `range`, `currency`, `timezone`
  - `incomeTotal`, `expenseTotal`, `balance`, `savings`
  - `budgetStatus`, `budgetUtilizationPercent`, `unreadNotificationCount`

### 4.7 Notifications

| Method | Path | Body / Query schema | Status |
| --- | --- | --- | --- |
| `GET` | `/api/v1/notifications` | `notificationListQuerySchema` | `200 OK` |
| `PATCH` | `/api/v1/notifications/:id/read` | `notificationParamsSchema` | `200 OK` |
| `POST` | `/api/v1/notifications/read-all` | none | `200 OK` |

- Deduplication: Server stores a unique `dedupeKey` representing `(userId, budgetPeriod, scope, categoryId, type)` so re-evaluations after edits do not create duplicate alerts.
- `PATCH /api/v1/notifications/:id/read` returns the updated `notificationSchema`.
- `POST /api/v1/notifications/read-all` returns `{ "data": { "updatedCount": 3 } }`.

---

## 5. Contract change protocol

1. `shared/contracts/**` and `docs/API_CONTRACT.md` are **Foundation-owned** after handoff.
2. Neither Dev-A nor Dev-B may unilaterally rename endpoints, change response envelopes, or change money/date formats.
3. To propose a change: document the endpoint, old shape, proposed shape, and reason; obtain agreement from both developers; update `shared/contracts/**`, `docs/API_CONTRACT.md`, and relevant tests together in one coordinated commit.
