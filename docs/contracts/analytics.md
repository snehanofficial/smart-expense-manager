# Analytics & Reporting Module Contract

Status: **Integration-Ready (Dev-B Phase 4)**  
Owner: **Dev-B**  
Shared Zod Schemas: `@smart-expense-manager/contracts` (`analyticsQuerySchema`, `expenseAnalyticsSchema`)

---

## 1. Endpoint and Authentication

- **Method & Path**: `GET /api/v1/analytics/expenses`
- **Authentication**: Required. Protected by Dev-A's `requireSession` middleware (`auth.api.getSession`).
- **Owner Scope**: `userId` is derived exclusively from `req.user.id` on the server. Client-supplied user IDs are never accepted.
- **Currency & Timezone**: Uses `req.user.currency` (default `INR`) and `req.user.timezone` (default `Asia/Kolkata`).

---

## 2. Query Parameters & Validation

Validated against `analyticsQuerySchema` via shared `validate({ query: analyticsQuerySchema })` middleware:

| Parameter | Type | Required | Default | Rules |
| --- | --- | --- | --- | --- |
| `period` | `'weekly' \| 'monthly'` | No | `'monthly'` | Selects weekly or monthly aggregation |
| `month` | `YYYY-MM` | No | Current month in `Asia/Kolkata` | Valid only when `period=monthly` |
| `weekStart` | `YYYY-MM-DD` | No | Current week's Monday in `Asia/Kolkata` | Valid only when `period=weekly`; any date in a week resolves to that week's Monday–Sunday range |

Cross-parameter validation:
- Passing `weekStart` when `period=monthly` returns `400 VALIDATION_ERROR`.
- Passing `month` when `period=weekly` returns `400 VALIDATION_ERROR`.

---

## 3. Response Structure

Success envelope (`200 OK`):

```json
{
  "data": {
    "period": "monthly",
    "range": {
      "from": "2026-12-01",
      "to": "2026-12-31"
    },
    "currency": "INR",
    "timezone": "Asia/Kolkata",
    "totalExpense": "1250.50",
    "averageDailyExpense": "40.34",
    "highestCategory": {
      "categoryId": "11111111-1111-4111-8111-111111111111",
      "categoryName": "Food",
      "total": "800.50",
      "percentage": "64.01",
      "transactionCount": 5
    },
    "previousPeriodTotal": "1000.00",
    "categories": [
      {
        "categoryId": "11111111-1111-4111-8111-111111111111",
        "categoryName": "Food",
        "total": "800.50",
        "percentage": "64.01",
        "transactionCount": 5
      }
    ],
    "series": [
      {
        "label": "01",
        "date": "2026-12-01",
        "total": "800.50"
      }
    ]
  },
  "meta": {
    "generatedAt": "2026-12-23T05:40:00.000Z"
  }
}
```

---

## 4. Date Semantics, Timezone, and Aggregation Rules

- **Timezone**: `Asia/Kolkata` (`DEFAULT_TIMEZONE`).
- **Weekly boundaries**: Monday (`WEEK_STARTS_ON = 1`) through Sunday (7 daily buckets labeled `Mon`–`Sun`). Previous period is the immediately preceding 7-day Monday–Sunday week.
- **Monthly boundaries**: 1st calendar day through the last calendar day of the month (28, 29, 30, or 31 daily buckets labeled `01`–`31`). Previous period is the immediately preceding calendar month (handling `YYYY-01` → `(YYYY-1)-12`).
- **Decimal precision**: All monetary sums, averages, and percentages are computed in integer paise (`BigInt`) without binary floating-point arithmetic, and serialized as fixed 2-decimal strings (`"0.00"`).
- **Rounding**: `averageDailyExpense` (`totalExpense / daysInPeriod`) and `categories[].percentage` (`(categoryTotal / totalExpense) * 100`) use half-up rounding to 2 decimal places.
- **Reconciliation**:
  - `sum(categories[].total) === totalExpense`
  - `sum(series[].total) === totalExpense`
  - `highestCategory` is `categories[0]` (sorted by total descending, then category name ascending), or `null` when no expenses exist.
- **Empty periods**: Returns `totalExpense: "0.00"`, `averageDailyExpense: "0.00"`, `highestCategory: null`, `categories: []`, and zero-filled `series[]` for every day in the range.

---

## 5. Error Responses

Uses the standard API error envelope:

- `400 VALIDATION_ERROR`: Invalid `period`, `month`, `weekStart`, or mismatched `month`/`weekStart` combination.
- `401 UNAUTHORIZED`: Missing or invalid Better Auth session.
- `429 RATE_LIMITED`: API rate limit exceeded.
- `500 INTERNAL_ERROR`: Unexpected server error (stack traces omitted in production).

---

## 6. Transaction Service Dependencies & Known Limitations

### Expected Dev-A Transaction Read Interface

`analytics.service.js` consumes a `transactionReader` dependency with two methods:

- `getExpenseAggregatesForRange({ userId, from, to })` → `{ totalPaise, byCategory: [{ categoryId, categoryName, totalPaise, transactionCount }], byDate: [{ date, totalPaise }] }`
- `getExpenseTotalForRange({ userId, from, to })` → `BigInt` (`totalPaise`)

### Temporary Dependency Status (Phase 4)

- Dev-A's `server/src/modules/transactions/` read service is not yet merged on `dev-b/implementation`.
- `server/src/modules/analytics/transaction-reader.js` provides a temporary Prisma-backed adapter (`createPrismaTransactionReader`) using `prisma.expense.groupBy`, `prisma.expense.aggregate`, and `prisma.category.findMany` scoped by `userId`.
- Unit, API, and cross-module integration tests (`server/tests/analytics.test.js`, `server/tests/integration.test.js`) verify compatibility against the agreed `transactionReader` contract using synthetic fixtures; live PostgreSQL integration against Dev-A's published `transactions` service remains an external integration dependency once Dev-A's branch is merged.

### Public Service Interface

Exported from `server/src/modules/analytics/analytics.service.js`:

- `createAnalyticsService({ transactionReader })` → `{ getExpenseAnalytics({ userId, currency, timezone, period, month, weekStart, now }) }`

---

## 7. Frontend Integration

- Feature folder: `client/src/features/analytics/`
- Route export: `analyticsRoutes` in `client/src/features/analytics/analytics.routes.jsx`
- Page component: `AnalyticsPage` in `client/src/features/analytics/AnalyticsPage.jsx`
