# Smart Expense Manager ---Development Tasks and Module Ownership Tracker

## 1. How to use this tracker

- Work by end-to-end module ownership, not by separating all frontend work from all backend work.
- Dev-A owns Identity & Account, Transactions, and Budget Management.
- Dev-B owns Analytics & Reporting, Budget Alerts & Notifications, and Dashboard.
- A module is complete only when its UI, API, business rules, persistence, validation, tests and contract are complete.
- Read `foundations.md`, `ARCHITECTURE.md`, `PROJECT_PLAN.md`, and `SPEC.md` before changing shared conventions.
- Do not begin Release 2/3 features until every P0 module and acceptance criterion passes.

Status legend: `[ ]` Not started · `[x]` Completed · `[~]` In progress

## 2. Shared foundation tasks

**Owner:** Foundations / Integration owner, with Dev-A and Dev-B supplying their platform/module inputs.

- [ ] Confirm two-developer vertical ownership and publish the module matrix.
- [ ] Initialize/normalize root repository, `client/`, `server/`, and `docs/`.
- [ ] Confirm JavaScript-only configuration (`.js`, `.jsx`, no TypeScript files/configuration).
- [ ] Confirm pnpm workspace/scripts and safe `.env.example` placeholders.
- [ ] Confirm shadcn/ui Radix base and `tsx: false`.
- [ ] Agree Better Auth base path, client methods, Express 5 handler order, Prisma adapter and session contract.
- [ ] Agree common API response/error format, date/time policy and decimal-string money serialization.
- [ ] Agree module public interfaces and API contract locations under `docs/contracts/`.
- [ ] Agree cross-module boundary rules and the budget-alert recalculation interface.
- [ ] Agree serialized Prisma schema/migration workflow; do not generate competing migrations on parallel branches.
- [ ] Agree branch, commit, test, review and integration gates.

### Dev-A shared frontend platform

- [ ] Initialize React + Vite using the JavaScript template.
- [ ] Configure Tailwind CSS and shadcn/ui with the Radix base (`tsx: false`).
- [ ] Configure React Router, shared app shell, responsive navigation and route registry.
- [ ] Configure Axios for `/api/v1`, Better Auth React client, TanStack Query, React Hook Form + Zod and Sonner.
- [ ] Provide shared shadcn/Radix UI components and domain-neutral common components.

### Dev-B shared backend platform

- [ ] Initialize Node.js ES modules and Express 5 application/server entry points.
- [ ] Configure Zod environment validation, PostgreSQL and Prisma client.
- [ ] Configure Pino/pino-http with redaction, Helmet, CORS allowlist, rate limiting and request-size limits.
- [ ] Provide common error handling, validation middleware, health endpoint and router composition.
- [ ] Mount Dev-A's exported Better Auth handler before `express.json()` and consume Dev-A's session middleware; do not implement custom authentication.

**Foundation exit:** Both developers can work in their own shared-platform or feature-module paths without editing each other's feature code; the public interfaces and migration workflow are documented.

## 3. Dev-A --- Identity & Account (A-01 / FR-01)

**End-to-end owner:** Dev-A  
**Client:** `client/src/features/auth/**`  
**Server:** `server/src/modules/identity/**`  
**Contract:** `docs/contracts/identity.md`

### UI and client integration

- [ ] Configure Better Auth React client.
- [ ] Build registration and login pages using shadcn/Radix components.
- [ ] Validate form fields using React Hook Form + Zod.
- [ ] Implement sign-up, sign-in, sign-out and current-session loading.
- [ ] Implement authenticated route behavior, session restoration and expired-session handling.
- [ ] Add accessible loading, error and success states.

### Server and data

- [ ] Configure Better Auth with the Prisma adapter.
- [ ] Generate/review the Better Auth auth schema; do not create duplicate password/session models.
- [ ] Export Better Auth handler mounting and server-side session middleware for the shared Express composition root.
- [ ] Configure trusted origins and cookie/session behavior through the agreed deployment contract.
- [ ] Extend the Better Auth user record only for approved application-specific profile fields.
- [ ] Ensure every private route can derive the authenticated user from verified server context.

### Tests and acceptance

- [ ] Test registration, duplicate email, login success/failure, session restoration and logout.
- [ ] Test protected route behavior and unauthenticated business API access.
- [ ] Test that authentication secrets/cookies are not exposed in logs.
- [ ] Publish the identity contract and integration instructions.

**Exit:** Better Auth works end-to-end; no custom parallel auth implementation exists.

## 4. Dev-A --- Transactions (A-02 / FR-02 and FR-03)

**End-to-end owner:** Dev-A  
**Client:** `client/src/features/transactions/**`  
**Server:** `server/src/modules/transactions/**`  
**Models:** Category, Expense, Income  
**Contract:** `docs/contracts/transactions.md`

### UI and client integration

- [ ] Build expense history/list page.
- [ ] Build add/edit expense form and delete confirmation.
- [ ] Build income history/list page and add/edit forms.
- [ ] Add category selectors and date/category/type filters.
- [ ] Add description search, sorting and pagination where agreed.
- [ ] Implement loading, empty, validation, network-error and success states.
- [ ] Connect all forms and lists to the real `/api/v1` endpoints using Axios and TanStack Query.

### Server, data and business rules

- [ ] Define category, expense and income model blocks, relations and indexes.
- [ ] Seed default expense categories and income sources using synthetic/default data.
- [ ] Implement category listing and category type/availability validation.
- [ ] Implement expense create/list/get/update/delete endpoints.
- [ ] Implement income create/list/get/update/delete endpoints.
- [ ] Add date range, category and description filters, sorting and pagination as agreed.
- [ ] Validate amount, date, category/source and description with server-side Zod.
- [ ] Enforce user ownership on every read/update/delete query.
- [ ] Store amounts as Decimal/Numeric and serialize as decimal strings.
- [ ] Expose read-only transaction aggregate and recent-transaction services for Analytics and Dashboard.
- [ ] Invoke the agreed budget-alert recalculation interface after successful expense mutations, passing both old/new affected scopes on edits.

### Tests and acceptance

- [ ] Test expense and income CRUD end-to-end.
- [ ] Test invalid, zero, negative and high-precision amounts.
- [ ] Test invalid dates, categories, and cross-user record IDs.
- [ ] Test filters, sorting, pagination and empty history.
- [ ] Test transaction read services against known fixtures.
- [ ] Verify edits/deletions change totals and downstream budget snapshots.
- [ ] Publish the transaction API and service contract.

**Exit:** Expense and income workflows work end-to-end and provide stable read interfaces to Dev-B.

## 5. Dev-A --- Budget Management (A-03 / FR-04)

**End-to-end owner:** Dev-A  
**Client:** `client/src/features/budgets/**`  
**Server:** `server/src/modules/budgets/**`  
**Models:** MonthlyBudget, CategoryBudget  
**Contract:** `docs/contracts/budgets.md`

### UI and client integration

- [ ] Build monthly budget overview and month selector.
- [ ] Build overall monthly budget create/edit form.
- [ ] Build category budget editor.
- [ ] Display actual spend, utilization, remaining amount and overspending states.
- [ ] Warn when category allocations exceed the overall budget according to the agreed product policy.
- [ ] Implement no-budget, loading, validation and error states.

### Server, data and business rules

- [ ] Define monthly/category budget model blocks and unique constraints.
- [ ] Implement create/update/retrieve monthly and category budgets.
- [ ] Enforce one overall budget per user/month and one category budget per budget/category.
- [ ] Calculate eligible spend, utilization and remaining amount using decimal-safe operations.
- [ ] Keep historical month budgets independent.
- [ ] Define safe behavior for absent/zero budgets and category allocation overflow.
- [ ] Expose a read-only budget snapshot service for Dashboard and Notifications.
- [ ] Invoke Dev-B's budget-alert recalculation hook after successful budget changes.

### Tests and acceptance

- [ ] Test budget creation/update and uniqueness constraints.
- [ ] Test month/year boundaries and historical months.
- [ ] Test overall/category utilization and remaining amounts.
- [ ] Test zero/missing budgets and category allocation policy.
- [ ] Test that category spending affects only the correct category budget.
- [ ] Publish the budget API and read-service contract.

**Exit:** Budget management works end-to-end and exposes a stable snapshot to Dev-B.

## 6. Dev-B --- Analytics & Reporting (B-01 / FR-05)

**End-to-end owner:** Dev-B  
**Client:** `client/src/features/analytics/**`  
**Server:** `server/src/modules/analytics/**`  
**Contract:** `docs/contracts/analytics.md`

### UI and client integration

- [ ] Build weekly/monthly analytics page and period selector.
- [ ] Build category-wise doughnut/pie chart.
- [ ] Build weekly spending bar chart.
- [ ] Build monthly trend chart.
- [ ] Display textual totals, percentages, average daily spend and highest category where data exists.
- [ ] Provide accessible chart legends and empty/partial-history states.
- [ ] Connect the page to analytics endpoints using TanStack Query.

### Server and calculations

- [ ] Consume Dev-A's published transaction read services; do not query private transaction repositories.
- [ ] Implement weekly and monthly expense summary APIs.
- [ ] Implement category totals and percentages.
- [ ] Implement average daily expense and highest-spending category.
- [ ] Implement previous-period comparisons when data exists.
- [ ] Enforce the shared timezone, week-start and month-boundary policy.
- [ ] Ensure queries are user-scoped and monetary values are decimal-safe.

### Tests and acceptance

- [ ] Test empty and populated periods.
- [ ] Test week/year/month boundaries and timezone behavior.
- [ ] Test category totals reconcile to the overall total.
- [ ] Test percentages, rounding and previous-period comparisons.
- [ ] Test charts using small and larger datasets.
- [ ] Publish analytics endpoint and aggregation contract.

**Exit:** Analytics UI and API reconcile with underlying transactions and pass end-to-end tests.

## 7. Dev-B --- Budget Alerts & Notifications (B-02 / FR-06)

**End-to-end owner:** Dev-B  
**Client:** `client/src/features/notifications/**`  
**Server:** `server/src/modules/notifications/**`  
**Model:** Notification  
**Contract:** `docs/contracts/notifications.md`

### UI and client integration

- [ ] Build notification list/panel.
- [ ] Display overall/category alert context and read/unread states.
- [ ] Add unread notification count/indicator.
- [ ] Implement mark-as-read and mark-all-as-read actions.
- [ ] Use Sonner only for transient action feedback; persistent alerts must come from the Notifications API.

### Server, data and business rules

- [ ] Define Notification model, ownership, indexes and deduplication key.
- [ ] Consume Dev-A's budget snapshot and expose `recalculateForFinancialChange(...)`.
- [ ] Implement overall and category threshold evaluation (suggested defaults 80%, 90%, over 100%).
- [ ] Recalculate after expense/income and budget changes using authoritative server data.
- [ ] Handle threshold jumps, edits moving periods/categories, and deletions reducing utilization.
- [ ] Prevent duplicate alerts for the same user/period/scope/category/threshold.
- [ ] Implement list, mark-read and mark-all-read endpoints.
- [ ] Enforce notification ownership.

### Tests and acceptance

- [ ] Test 80%, 90% and over-100% threshold crossings.
- [ ] Test a mutation that crosses multiple thresholds.
- [ ] Test duplicate prevention and idempotent recalculation.
- [ ] Test expense create/update/delete and budget update integration.
- [ ] Test user isolation and notification read state.
- [ ] Publish the alert recalculation and notification API contracts.

**Exit:** Correct, non-duplicated alerts are persisted and visible end-to-end.

## 8. Dev-B --- Dashboard (B-03 / FR-07)

**End-to-end owner:** Dev-B  
**Client:** `client/src/features/dashboard/**`  
**Server:** `server/src/modules/dashboard/**`  
**Contract:** `docs/contracts/dashboard.md`

### UI and client integration

- [ ] Build dashboard layout and financial summary cards.
- [ ] Display total income, total expenses, balance and savings.
- [ ] Display monthly budget progress and remaining budget.
- [ ] Display recent transactions.
- [ ] Display category-wise spending visualization.
- [ ] Display latest budget alerts/notifications.
- [ ] Add quick-add expense navigation/action.
- [ ] Clearly label selected period and currency.
- [ ] Implement skeleton/loading, empty, error and no-budget states.

### Server and aggregation

- [ ] Implement `GET /api/v1/dashboard/summary`.
- [ ] Compose from public transaction, budget, analytics and notification services.
- [ ] Do not duplicate calculations or query another module's private tables.
- [ ] Return income, expenses, balance and MVP savings for the selected period.
- [ ] Return budget progress, recent transactions, category summary and latest alerts.
- [ ] Enforce session ownership and decimal-string money serialization.

### Tests and acceptance

- [ ] Test a new account with no transactions or budgets.
- [ ] Test multiple months of data and selected periods.
- [ ] Reconcile dashboard totals against Transactions and Analytics.
- [ ] Reconcile budget progress against Budget Management.
- [ ] Verify latest alerts against Notifications.
- [ ] Publish dashboard response contract.

**Exit:** Dashboard works end-to-end and shows all mandatory financial figures accurately.

## 9. Shared integration and release checklist

- [ ] Confirm every module contract is published and version-aligned.
- [ ] Confirm all private endpoints use Better Auth session context.
- [ ] Confirm no module directly reads/writes another module's private repositories or data.
- [ ] Confirm transaction/budget mutations trigger alert recalculation.
- [ ] Confirm mutations invalidate/refetch affected TanStack Query data.
- [ ] Run module unit tests, API/integration tests and full Playwright user journey.
- [ ] Test mobile, tablet and desktop layouts, keyboard access, labels and focus states.
- [ ] Test empty accounts, malformed requests, high-precision money and date boundaries.
- [ ] Run Oxlint, Prettier and production builds.
- [ ] Verify Pino redaction, CORS, Better Auth cookies/trusted origins, rate limits and error handling.
- [ ] Verify migrations are sequential and reproducible from a clean database.
- [ ] Verify `.env`, secrets, credentials and real financial data are not committed.
- [ ] Confirm all FR-01 through FR-07 acceptance criteria in `SPEC.md` pass.

**MVP release gate:** Every assigned module passes its end-to-end acceptance criteria and all original P0 requirements pass together.

## 10. Later releases (not part of MVP)

### Release 2

- [ ] Savings goals and progress tracking.
- [ ] CSV/PDF report export.
- [ ] Recurring transactions.
- [ ] Pocket-money weekly allowance planner.
- [ ] PWA installability and optional offline drafts/synchronization.
- [ ] Tamil/English interface and dark mode.

### Release 3

- [ ] Receipt image upload and OCR extraction with user confirmation.
- [ ] Smart expense category suggestion.
- [ ] End-of-month spending forecast.
- [ ] Unusual spending detection.
- [ ] Financial assistant grounded in the user's own data.
- [ ] Voice-based expense entry with confirmation.
- [ ] What-if budget simulator.
- [ ] No-spend challenges and savings nudges.
- [ ] Explainable financial habit score, if validated and useful.

Later-release tasks must be assigned to the same module owners unless the project owner explicitly changes the ownership matrix.
