# Dashboard Module Contract

Status: **Implemented (Dev-B Phase 3)**  
Owner: **Dev-B**  
Shared Zod Schemas: `@smart-expense-manager/contracts` (`dashboardQuerySchema`, `dashboardSummarySchema`)

---

## 1. Endpoint and Authentication

- **Method & Path**: `GET /api/v1/dashboard/summary`
- **Authentication**: Required. Protected by Dev-A's `requireSession` middleware (`auth.api.getSession`).
- **Owner Scope**: `userId` is derived exclusively from `req.user.id` on the server. Client-supplied user IDs are never accepted.
- **Currency & Timezone**: Uses `req.user.currency` (default `INR`) and `req.user.timezone` (default `Asia/Kolkata`).

---

## 2. Query Parameters & Validation

Validated against `dashboardQuerySchema` via shared `validate({ query: dashboardQuerySchema })` middleware:

| Parameter | Type | Required | Default | Rules |
| --- | --- | --- | --- | --- |
| `month` | `YYYY-MM` | No | Current month in `Asia/Kolkata` | Must match `^\d{4}-(0[1-9]|1[0-2])$` |

Invalid `month` values return `400 VALIDATION_ERROR`.

---

## 3. Response Structure

Success envelope (`200 OK`):

```json
{
  "data": {
    "month": "2026-12",
    "range": {
      "from": "2026-12-01",
      "to": "2026-12-31"
    },
    "currency": "INR",
    "timezone": "Asia/Kolkata",
    "incomeTotal": "5000.00",
    "expenseTotal": "1800.00",
    "balance": "3200.00",
    "savings": "3200.00",
    "budgetStatus": "warning",
    "budgetUtilizationPercent": "90.00",
    "unreadNotificationCount": 1,
    "budget": {
      "month": "2026-12",
      "overallLimit": "2000.00",
      "totalSpent": "1800.00",
      "remaining": "200.00",
      "utilizationPercent": "90.00",
      "status": "warning",
      "categories": [
        {
          "categoryId": "11111111-1111-4111-8111-111111111111",
          "categoryName": "Food",
          "limit": "1000.00",
          "spent": "950.00",
          "remaining": "50.00",
          "utilizationPercent": "95.00",
          "status": "warning"
        }
      ]
    },
    "recentTransactions": [
      {
        "id": "tx-1",
        "type": "expense",
        "amount": "450.00",
        "date": "2026-12-22",
        "description": "Weekly groceries",
        "categoryId": "11111111-1111-4111-8111-111111111111",
        "categoryName": "Food",
        "createdAt": "2026-12-22T12:00:00.000Z"
      }
    ],
    "categoryBreakdown": [
      {
        "categoryId": "11111111-1111-4111-8111-111111111111",
        "categoryName": "Food",
        "total": "1200.00",
        "percentage": "66.67",
        "transactionCount": 4
      }
    ],
    "analyticsSummary": {
      "averageDailyExpense": "58.06",
      "highestCategory": {
        "categoryId": "11111111-1111-4111-8111-111111111111",
        "categoryName": "Food",
        "total": "1200.00",
        "percentage": "66.67",
        "transactionCount": 4
      },
      "previousPeriodTotal": "1500.00"
    },
    "notifications": {
      "unreadCount": 1,
      "latest": []
    },
    "degradedModules": []
  },
  "meta": {
    "generatedAt": "2026-12-23T06:00:00.000Z"
  }
}
```

### Backward Compatibility & Contract Extension Proposal

- Every field in `@smart-expense-manager/contracts` `dashboardSummarySchema` (`month`, `range`, `currency`, `timezone`, `incomeTotal`, `expenseTotal`, `balance`, `savings`, `budgetStatus`, `budgetUtilizationPercent`, `unreadNotificationCount`) is preserved with its exact type and semantics.
- The additional fields (`budget`, `recentTransactions`, `categoryBreakdown`, `analyticsSummary`, `notifications`, `degradedModules`) satisfy the richer `SPEC.md` FR-07 and `dev-B.md` Phase 3 UI requirements without modifying the shared `shared/contracts` package unilaterally.
- **Phase 4 Action**: Propose adding these extension fields to `dashboardSummarySchema` in `shared/contracts/src/schemas/analytics.js` during Phase 4 integration with Dev-A.

---

## 4. Data Sources and Public Interfaces Consumed

`dashboard.service.js` composes data from public module interfaces and does not query private module repositories directly:

1. **Transactions** (`dashboardTransactionReader`):
   - `getMonthlyTotals({ userId, from, to })` → `{ incomeTotalPaise, expenseTotalPaise }` (aggregated in PostgreSQL; never loads all historical rows)
   - `getRecentTransactions({ userId, from, to, limit: 5 })` → bounded list of up to 5 most recent expenses and income records in `[from, to]`, ordered by `date desc, createdAt desc`
2. **Budgets** (`budgetSnapshotReader`):
   - `getBudgetSnapshotForMonth({ userId, month })` → overall and category budget limits and actual spend
3. **Analytics** (`analyticsService`):
   - `getExpenseAnalytics({ userId, currency, timezone, period: 'monthly', month })` → category breakdown, `averageDailyExpense`, `highestCategory`, `previousPeriodTotal`
4. **Notifications** (`notificationsService`):
   - `listNotifications({ userId, page: 1, limit: 3, unreadOnly: false })` → `meta.unreadCount` and latest 3 notifications

---

## 5. Financial Calculation Rules

- **Precision**: All sums, differences, and utilization percentages are computed in integer paise (`BigInt`) via `server/src/utils/money.js` and serialized as fixed 2-decimal strings (`"0.00"`).
- **Balance & Savings**:
  - `incomeTotal = sum(income.amount)` for the selected calendar month
  - `expenseTotal = sum(expense.amount)` for the selected calendar month
  - `balance = incomeTotal - expenseTotal` (signed decimal string)
  - `savings = incomeTotal - expenseTotal` (MVP definition per `SPEC.md` FR-07; calculated period surplus, not a bank account balance)
- **Budget Status & Utilization**:
  - When `overallLimit` is `null` or `<= 0`: `status = "unset"`, `budgetUtilizationPercent = null`, `remaining = null`
  - `< 80%`: `"normal"`
  - `>= 80%` and `<= 100%`: `"warning"`
  - `> 100%`: `"danger"`

---

## 6. Date and Timezone Rules

- Default timezone: `Asia/Kolkata` (`DEFAULT_TIMEZONE`).
- Calendar month resolution uses `resolveMonthlyRange(month, timezone, now)` from `server/src/utils/dates.js`.
- `range.from` is `${month}-01` and `range.to` is the last calendar day of `month`.

---

## 7. Empty Account & Partial-Data Behaviour

- **Empty account / no transactions**: Returns `"0.00"` for `incomeTotal`, `expenseTotal`, `balance`, `savings`; `budgetStatus: "unset"`, `budgetUtilizationPercent: null`, `unreadNotificationCount: 0`, and empty arrays for `recentTransactions`, `categoryBreakdown`, `budget.categories`, and `notifications.latest`.
- **Partial integration failures**:
  - `getMonthlyTotals` is required for the core financial figures; if it fails, the endpoint returns `500 INTERNAL_ERROR`.
  - Secondary modules (`recentTransactions`, `budgets`, `analytics`, `notifications`) are executed with `Promise.allSettled`. If any secondary module fails, the endpoint still returns `200 OK` with safe fallbacks for that section and lists the affected module name(s) in `data.degradedModules` and `meta.degradedModules`.

---

## 8. Integration Dependencies (Phase 4)

- `server/src/modules/dashboard/dashboard-transaction-reader.js` is a temporary Prisma-backed adapter implementing `getMonthlyTotals` and `getRecentTransactions`. Replace with Dev-A's published `transactions` read service in Phase 4.
- `budgetSnapshotReader` uses `server/src/modules/notifications/budget-snapshot-reader.js`. Replace with Dev-A's published `budgets` snapshot service in Phase 4.

---

## 9. Frontend Integration

- Feature folder: `client/src/features/dashboard/`
- Route export: `dashboardRoutes` in `client/src/features/dashboard/dashboard.routes.jsx`
- Page component: `DashboardPage` in `client/src/features/dashboard/DashboardPage.jsx`
- Query key: `['dashboard', 'summary', { month }]` (invalidated automatically when notifications are marked as read via `['dashboard']` prefix).
