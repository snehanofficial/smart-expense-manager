# Smart Expense Manager ---Dev-B End-to-End Module Ownership Plan

## 1. Role and ownership

**Developer:** Dev-B  
**Ownership model:** End-to-end feature/module ownership.  
**Owned feature modules:** Analytics & Reporting, Budget Alerts & Notifications, and Dashboard.

Dev-B owns each assigned module from its UI through the API, domain logic, persistence, validation, tests and module documentation. Dev-B is not a backend-only developer.

### 1.1 Assigned modules

| Module ID | Module | Functional requirements | End-to-end responsibility |
|---|---|---|---|
| B-01 | Analytics & Reporting | FR-05 | Weekly/monthly summaries, category breakdowns, trend metrics, chart UI, period filters and analytics APIs |
| B-02 | Budget Alerts & Notifications | FR-06 | Threshold evaluation, durable notification records, notification APIs, in-app notification UI, read/unread state |
| B-03 | Dashboard | FR-07 | Financial summary aggregation, dashboard API, summary cards, budget progress, recent activity, category chart and latest alerts |

### 1.2 Owned code areas

- `client/src/features/analytics/**`
- `client/src/features/notifications/**`
- `client/src/features/dashboard/**`
- `server/src/modules/analytics/**`
- `server/src/modules/notifications/**`
- `server/src/modules/dashboard/**`
- Tests belonging to the above modules in the agreed client/server test locations.
- Module contract documentation for Analytics, Notifications and Dashboard under `docs/contracts/`.

### 1.3 Shared backend platform ownership

Dev-B maintains the backend platform used by all feature modules:

- `server/src/app.js` and `server/src/server.js` (Express composition root and server startup).
- `server/src/config/**` (environment loading/validation and configuration).
- `server/src/lib/prisma.js`, shared logger setup and domain-neutral utilities.
- `server/src/middleware/**` for common error handling, request validation plumbing, security and request context. The Better Auth session implementation itself remains owned by Dev-A's Identity module.
- Express router composition, health endpoint, Helmet, CORS allowlist, rate limiting and Pino/pino-http setup.

Dev-B must mount Dev-A's exported Better Auth handler before body-parsing middleware as required by the approved Express 5 integration contract. Dev-B must consume Dev-A's session middleware and must not implement a second authentication system.

### 1.4 Data and schema ownership

Dev-B owns the `Notification` model, notification persistence rules, indexes, uniqueness/deduplication strategy and module-level relations. Analytics and Dashboard are read/aggregation modules and must not take ownership of `Expense`, `Income`, `Category`, or budget records.

The Prisma schema file is shared. Dev-B may edit only the Notification model block and its relation fields. Migration generation/application is serialized by the Foundation/Integration owner according to `foundations.md`.

## 2. Mandatory engineering rules

1. Read `PROJECT_PLAN.md`, `SPEC.md`, `ARCHITECTURE.md`, `TASKS.md`, `foundations.md`, and the current module contracts before implementation.
2. Work end-to-end inside assigned modules. Do not restrict work to `server/**`.
3. Do not edit Dev-A-owned feature modules: Identity, Transactions or Budget Management.
4. Dev-B owns the backend platform files listed in Section 1.3, but must not move business rules out of the feature modules into global middleware.
5. Consume Dev-A's published transaction and budget read interfaces. Do not access Dev-A-owned tables through private repositories or directly write their records.
6. Dev-B owns the authoritative contracts for Analytics, Notifications and Dashboard. Publish endpoint, request/response, aggregation, threshold and integration-event contracts before Dev-A integrates with them.
7. Use JavaScript ES modules only (`.js` and `.jsx`); no TypeScript, `.ts`, `.tsx`, `tsconfig` or type-checking workflow.
8. Use Zod for environment and request validation; validate every private API request server-side.
9. Enforce authenticated user scope using the middleware exported by Dev-A's Identity module. Never trust a client-supplied `userId`.
10. Use Decimal/Numeric-safe calculations and decimal-string monetary API values. Do not use binary floating-point for persisted money calculations.
11. Use Pino and `pino-http` with redaction for passwords, cookies, authorization headers, tokens, secrets and sensitive financial fields. Do not log full financial payloads.
12. Use the selected stack: React, Vite, shadcn/ui with Radix, React Router, TanStack Query, Axios, React Hook Form, Zod, Sonner, Express 5, Prisma and PostgreSQL.
13. Use synthetic development data only. Never commit `.env`, credentials, tokens, secrets or real financial data.
14. Do not implement Release 2/3 AI, OCR, voice, prediction or other deferred features in the MVP.

## 3. Cross-module interfaces Dev-B must consume and provide

### 3.1 Read interfaces consumed from Dev-A

- Transaction read services for expense/income totals, category breakdown inputs and recent transaction records.
- Budget snapshot services for overall/category limits, actual spend, utilization and remaining amounts.

These interfaces are documented by Dev-A in `docs/contracts/transactions.md` and `docs/contracts/budgets.md`. Dev-B may use contract-matching fixtures while the implementations are in progress.

### 3.2 Budget-alert recalculation interface owned by Dev-B

Dev-B must expose the internal public function:

`recalculateForFinancialChange({ userId, affectedMonths, affectedCategoryIds, reason })`

Dev-A calls this function after successful expense/income or budget mutations when those changes can affect budget thresholds. Dev-B owns threshold evaluation, notification creation, deduplication and notification persistence. Dev-A must never write Notification records directly.

The handler must re-read the authoritative budget snapshot after the source transaction commits. It must be idempotent for repeated calls and must handle both old and new month/category scopes when a transaction is edited.

### 3.3 Dashboard composition interface

Dashboard consumes public read services from Transactions, Budgets, Analytics and Notifications. It must not reach into private module repositories or duplicate calculations. The Dashboard contract must define the selected-period behavior and all returned values.

## 4. Phase execution plan

Dev-A and Dev-B work on different module folders and may progress in parallel after the shared contracts are approved. Use contract fixtures for dependencies that are not yet merged. A module is not complete merely because its API or screen exists; it must pass its end-to-end acceptance criteria.

### Phase 1 --- Backend platform and Analytics & Reporting module (B-01)

#### Backend platform tasks

- [ ] Inspect the existing server and preserve useful work.
- [ ] Configure Node.js ES modules (`"type": "module"`) and JavaScript `.js` files only.
- [ ] Set up Express 5 application and server entry points.
- [ ] Validate environment variables at startup with Zod, including `DATABASE_URL`, Better Auth settings and allowed frontend origin.
- [ ] Configure PostgreSQL and Prisma client; keep Prisma schema model ownership as defined in Foundations and Architecture.
- [ ] Configure Helmet, explicit CORS origin allowlist with credentials, request-size limits and appropriate rate limiting.
- [ ] Configure Pino and `pino-http` with required redaction.
- [ ] Add centralized error handling, request validation plumbing and health endpoint.
- [ ] Mount Dev-A's exported Better Auth handler at `/api/auth/*splat` before `express.json()` and use Dev-A's session middleware for private business routes.
- [ ] Establish router composition so each feature owner exports a module router and Dev-B mounts it in the shared composition root; module owners must not edit `server/src/app.js` directly.
- [ ] Agree with Dev-A that Dev-B feature folders export route definitions for Dev-A's shared frontend route registry; Dev-B does not edit the shared route registry directly.

#### Analytics module tasks

- [ ] Agree the transaction read-service interface with Dev-A and publish/consume a fixture matching it.
- [ ] Implement weekly expense summary endpoint.
- [ ] Implement monthly expense summary endpoint.
- [ ] Implement category-wise totals and percentages.
- [ ] Implement average daily expenditure and highest-spending category where data exists.
- [ ] Implement previous-period comparison where a valid comparison period exists.
- [ ] Use a single documented week-start, timezone and month-boundary policy.
- [ ] Ensure analytics are user-scoped and money values remain decimal-safe.
- [ ] Build analytics page with weekly/monthly period controls, category doughnut/pie chart, weekly bar chart, monthly trend chart, textual summaries and accessible legends.
- [ ] Implement loading, empty, error and partial-history states.
- [ ] Add unit, API/integration and UI tests.
- [ ] Publish `docs/contracts/analytics.md`.

#### Acceptance criteria

- [ ] Backend platform starts, connects to PostgreSQL and exposes a health endpoint.
- [ ] Logs redact secrets and sensitive financial fields.
- [ ] Analytics UI and API work end-to-end against the accepted transaction read interface.
- [ ] Chart values reconcile with the returned summary totals.
- [ ] Analytics tests pass for empty periods, week/year boundaries, rounding and multiple categories.

### Phase 2 --- Budget Alerts & Notifications module (B-02)

#### End-to-end tasks

- [ ] Define/maintain Notification model, ownership relation, indexes and a unique/deduplication key.
- [ ] Agree the budget snapshot and recalculation interface with Dev-A.
- [ ] Implement the overall and category threshold rules (MVP defaults: 80%, 90%, and over 100%, unless the approved product contract changes them).
- [ ] Implement `recalculateForFinancialChange(...)` as the single public integration hook.
- [ ] Re-read authoritative budget snapshots after each source mutation; do not trust percentages supplied by the client.
- [ ] Handle transactions that cross multiple thresholds in one operation.
- [ ] Handle edits that move an expense between months/categories and deletions that reduce utilization.
- [ ] Prevent duplicate notifications for the same user, period, scope, category and threshold.
- [ ] Implement list notifications, mark-as-read and mark-all-as-read endpoints.
- [ ] Enforce notification ownership on reads and writes.
- [ ] Build notification list/panel, unread count, read/unread indicators and clear overall/category context.
- [ ] Use Sonner only for short-lived feedback; persistent budget alerts must be stored and retrievable.
- [ ] Add unit, API/integration and UI tests for threshold crossing, duplicate prevention, edits, deletes and user isolation.
- [ ] Publish `docs/contracts/notifications.md` including the recalculation interface and error/retry behavior.

#### Acceptance criteria

- [ ] Alerts are generated for configured overall and category thresholds.
- [ ] Repeated recalculation does not create duplicate alerts.
- [ ] Expense and budget edits/deletions leave notification/budget status consistent with the agreed policy.
- [ ] Users can list and mark only their own notifications as read.
- [ ] Notification UI and API pass end-to-end tests.

### Phase 3 --- Dashboard module (B-03)

#### End-to-end tasks

- [ ] Agree the public data-service contracts with Dev-A and the Analytics/Notifications modules.
- [ ] Implement `GET /api/v1/dashboard/summary`.
- [ ] Return total income, total expenses, balance and MVP savings for the selected period.
- [ ] Return current month overall/category budget progress and remaining amounts.
- [ ] Return recent transactions, category expenditure summary and latest notification summary.
- [ ] Ensure all data is scoped to the authenticated user and currency/period metadata is explicit.
- [ ] Compose from public module services; do not duplicate financial calculations or query private module repositories.
- [ ] Build dashboard summary cards, budget progress, category chart, recent transactions, latest alerts and quick-add navigation/action.
- [ ] Clearly identify period and currency; format decimal-string values without precision loss.
- [ ] Implement loading, empty, error and no-budget states.
- [ ] Add dashboard API/service/UI tests, including a new user with no transactions and a user with multiple months of records.
- [ ] Publish `docs/contracts/dashboard.md`.

#### Acceptance criteria

- [ ] Dashboard displays all four mandatory financial figures.
- [ ] Dashboard values match transaction, budget and analytics module results.
- [ ] All additional dashboard sections use real API data.
- [ ] Dashboard works for empty accounts and selected periods.
- [ ] Dashboard UI and API pass end-to-end tests.

### Phase 4 --- Dev-B integration and backend release readiness

- [ ] Integrate owned module routers and public interfaces through the agreed composition root.
- [ ] Verify every private route uses Dev-A's Better Auth session middleware.
- [ ] Verify Analytics and Dashboard use only public read interfaces from Dev-A modules.
- [ ] Verify expense/income/budget mutations invoke `recalculateForFinancialChange` with the complete affected scopes.
- [ ] Verify notification updates are reflected in Dashboard and notification queries.
- [ ] Run unit, API/integration and module end-to-end tests for all Dev-B-owned modules.
- [ ] Run Oxlint, Prettier check and production builds for owned workspaces.
- [ ] Review Pino redaction, security middleware, ownership checks, database indexes and error responses.
- [ ] Document startup, migration, seed, test and deployment commands for the shared backend platform.
- [ ] Review changed files and confirm no Dev-A-owned feature modules were modified.
- [ ] Update module contracts and known limitations.

#### Acceptance criteria

- [ ] Analytics, Notifications and Dashboard each pass their end-to-end acceptance criteria.
- [ ] No cross-module private repository/table access exists.
- [ ] Shared backend platform and all Dev-B modules pass required checks.
- [ ] Dev-A's modules can integrate using the published public interfaces.

## 5. Git, commits and phase gates

For each phase:

1. Check the branch and `git status`; preserve unrelated changes.
2. Implement only the current owned module/platform scope.
3. Run Oxlint, Prettier, production build, unit tests and relevant integration tests.
4. Review the diff for ownership boundaries, secrets and generated clutter.
5. Stage only intended files and create a local commit after checks pass.
6. Do not push, amend, rebase, reset or rewrite history without permission.
7. Report commit hash, module(s), changed files, tests, contracts published and blockers.
8. Stop at the phase gate and obtain approval before starting the next phase.

Suggested commits:

- `feat(dev-b): establish backend platform and analytics module`
- `feat(dev-b): deliver end-to-end budget alerts and notifications`
- `feat(dev-b): deliver end-to-end dashboard module`
- `test(dev-b): complete owned module integration and hardening`

At each gate use:

**"Dev-B Phase [number] is complete and committed as `[commit hash]`. Modules delivered: [modules]. Checks passed: [checks]. Do you approve proceeding to Dev-B Phase [next number]?"**

## 6. Dev-B completion definition

Dev-B is complete when Analytics & Reporting, Budget Alerts & Notifications, and Dashboard work end-to-end; their UI, API, business rules, data model where applicable, validation, tests and contracts are complete; the budget-alert integration hook and read-service consumption are verified; and the shared backend platform is stable for all modules.
