# Dev-B Implementation Plan (Backend)

## Role and ownership

**Developer:** Dev-B\
**Responsibility:** Backend API, business logic, database, and
server-side tests.\
**Owned directories:** `server/**`

Dev-B builds the secure REST API and financial calculation services
consumed by Dev-A.

## Mandatory instructions

1.  Read `PROJECT_PLAN.md`, `SPEC.md`, `ARCHITECTURE.md`, `TASKS.md`,
    and `foundations.md` before starting.
2.  Complete the four phases in order. Do not skip ahead.
3.  Work only inside `server/**`. Do not edit `client/**`.
4.  Publish and maintain the authoritative API contract for Dev-A.
5.  Do not invent or silently change shared conventions. Propose
    contract changes and get agreement first.
6.  Do not implement AI, OCR, voice, prediction, or future-release
    features in the MVP.
7.  Enforce authentication and user ownership in every private endpoint.
8.  Store money using Decimal/Numeric and serialize monetary API values
    as decimal strings.
9.  Use synthetic development data only.
10. Never commit `.env`, secrets, credentials, tokens, or real financial
    data.
11. Use JavaScript ES modules only: `.js` files, no TypeScript, `.ts`,
    `.tsx`, `tsconfig`, or type-checking workflow.
12. Use Better Auth with its Prisma adapter for authentication. Do not
    implement custom password hashing, session tables, or parallel
    register/login/logout endpoints.
13. Use Zod for environment and request validation; use Pino and
    `pino-http` for structured, redacted logging.

## Git and phase execution protocol

For every phase:

1.  Check the current branch and `git status`.
2.  Confirm there are no unrelated changes. Do not overwrite uncommitted
    work.
3.  Implement only the current phase tasks.
4.  Run server linting, tests, and relevant database checks.
5.  Review the diff and confirm all changed files are inside
    `server/**`.
6.  Stage only intended files.
7.  Automatically create a local commit after the phase passes.
8.  Report commit hash, changed files, checks, and known limitations.
9.  Ask the user for permission to proceed to the next phase.
10. Wait for explicit approval before continuing.

Commit messages: -
`feat(dev-b): establish database and API foundation` -
`feat(dev-b): implement authentication and transaction APIs` -
`feat(dev-b): implement budgets analytics and alerts` -
`feat(dev-b): complete dashboard API and backend hardening`

Do not push automatically. Do not create empty commits. If checks fail,
fix the phase or report the blocker; do not mark it complete. Never
amend or rewrite existing commits without permission.

At the end of each phase, use this exact gate:

**"Dev-B Phase \[number\] is complete and committed as `[commit hash]`.
Checks passed: \[checks\]. Do you approve proceeding to Dev-B Phase
\[next number\]?"**

## Phase 1 --- Backend foundation, database, and API conventions

### Project setup

-   [ ] Inspect the existing `server/` project and preserve useful work.
-   [ ] Set up Node.js and Express if not already configured.
-   [ ] Configure Node.js ES modules (`"type": "module"`) and JavaScript `.js` source files only.
-   [ ] Set up Express 5 and the documented server entry point.
-   [ ] Validate environment variables at startup with Zod (including `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, and the allowed frontend origin).
-   [ ] Add centralized error handling.
-   [ ] Configure Helmet, CORS with an explicit origin allowlist and credentials, and appropriate request-size limits.
-   [ ] Configure Better Auth and mount `toNodeHandler(auth)` at `/api/auth/*splat` before `express.json()`; follow the Better Auth Express integration order.
-   [ ] Add health-check endpoint.
-   [ ] Configure Pino and `pino-http` for structured request/application logs, with redaction for cookies, authorization headers, passwords, tokens, secrets, and sensitive financial fields.

### Database setup

-   [ ] Configure Prisma.
-   [ ] Configure PostgreSQL connection through environment variables.
-   [ ] Configure Better Auth's Prisma adapter for PostgreSQL.
-   [ ] Generate the Better Auth `User`, `Session`, `Account`, and `Verification` schema with the Better Auth CLI; review the generated schema before applying migrations.
-   [ ] Extend the Better Auth user model only for application-specific fields such as `currency`; do not add a separate `passwordHash` field or duplicate auth user table.
-   [ ] Define Expense, Income, Category, MonthlyBudget, CategoryBudget, and Notification models.
-   [ ] Use identifier types compatible with the generated Better Auth user ID and the agreed application schema.
-   [ ] Use Decimal/Numeric for monetary fields.
-   [ ] Add ownership relations and appropriate indexes.
-   [ ] Add unique constraints for budget period uniqueness and category allocations; Better Auth owns email uniqueness in its user schema.
-   [ ] Create and verify Prisma migrations, then regenerate Prisma Client.
-   [ ] Add seed script for predefined categories using
    synthetic/default data.

### API contract

-   [ ] Implement a consistent API version prefix `/api/v1`.
-   [ ] Define success and error response shapes.
-   [ ] Define validation error response details.
-   [ ] Define date and money serialization rules.
-   [ ] Document request/response schemas for the endpoints Dev-A needs.
-   [ ] Confirm Better Auth base path, React client methods, session contract, cookie attributes, trusted origins, CORS, and credentials behavior with Foundations and Dev-A.
-   [ ] Keep API documentation aligned with actual implementation.

### Acceptance criteria

-   Server starts and connects to PostgreSQL.
-   Prisma migrations run successfully.
-   Health endpoint responds.
-   Error handling and validation conventions are established.
-   Database money fields use Decimal/Numeric.
-   API contract is documented and shared.
-   No frontend files are modified.

### Checks and commit

-   Run server lint/tests.
-   Run Prisma schema validation and migration checks.
-   Verify database connection and health endpoint.
-   Review migrations and indexes.
-   Review `git diff` and ownership boundary.
-   Commit: `feat(dev-b): establish database and API foundation`.
-   Stop and ask permission before Phase 2.

## Phase 2 --- Authentication, authorization, expenses, and income APIs

### Authentication

-   [ ] Configure Better Auth with email/password enabled and the Prisma adapter.
-   [ ] Configure `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, trusted origins, and production cookie settings through validated environment variables.
-   [ ] Mount the Better Auth Express 5 catch-all handler at `/api/auth/*splat` before `express.json()`.
-   [ ] Use the Better Auth Prisma schema and migrations; do not hand-create password/session/account/verification persistence.
-   [ ] Do not implement custom `/api/v1/auth/register`, `/login`, `/logout`, or `/me` handlers. Better Auth owns the authentication transport and session endpoints.
-   [ ] Add server-side session middleware using `auth.api.getSession({ headers: fromNodeHeaders(req.headers) })`.
-   [ ] Set the authenticated session/user context on the request for downstream authorization; derive owner IDs only from this context.
-   [ ] Configure Better Auth's rate limits for sign-up/sign-in and generic abuse protection for relevant application API routes.
-   [ ] Ensure authentication failures do not expose whether a password or account detail was correct unnecessarily.

### Authorization

-   [ ] Derive user ID from authenticated server context.
-   [ ] Add ownership checks to every expense and income query.
-   [ ] Prevent client-supplied `userId` from controlling record
    ownership.
-   [ ] Return appropriate not-found/forbidden behavior without leaking
    another user's records.

### Expense APIs

-   [ ] Implement create expense.
-   [ ] Implement list expenses.
-   [ ] Implement get expense by ID.
-   [ ] Implement update expense.
-   [ ] Implement delete expense.
-   [ ] Validate amount, date, category, and description.
-   [ ] Implement date/category filters.
-   [ ] Implement search/sorting/pagination where agreed.
-   [ ] Validate that selected category is an expense category available
    to the user.

### Income APIs

-   [ ] Implement create income.
-   [ ] Implement list income.
-   [ ] Implement get income by ID.
-   [ ] Implement update income.
-   [ ] Implement delete income.
-   [ ] Support allowance and other income sources.
-   [ ] Validate amount, date, source/category, and description.
-   [ ] Implement date filters.
-   [ ] Validate that selected category/source is valid.

### Acceptance criteria

-   Better Auth sign-up, sign-in, sign-out, and server-side session retrieval work.
-   Private business API routes accept only a valid Better Auth session.
-   Expense and income CRUD endpoints work.
-   All private queries are scoped to the authenticated user.
-   Server validation rejects invalid financial input.
-   API responses follow the agreed contract.
-   No frontend files are modified.

### Checks and commit

-   Test Better Auth sign-up/sign-in success and failure cases, session retrieval, and sign-out.
-   Test expense and income CRUD.
-   Test invalid amount/date/category values.
-   Test cross-user access attempts for read, update, and delete.
-   Run lint, unit tests, API tests, and migration checks.
-   Commit:
    `feat(dev-b): implement authentication and transaction APIs`.
-   Stop and ask permission before Phase 3.

## Phase 3 --- Budgets, analytics, and alert engine

### Budget service

-   [ ] Implement create/update monthly budget.
-   [ ] Implement create/update category budget.
-   [ ] Implement retrieval of budgets for a selected month.
-   [ ] Enforce unique monthly budget per user and month.
-   [ ] Enforce unique category budget per monthly budget and category.
-   [ ] Validate category ownership/type.
-   [ ] Calculate overall and category utilization.
-   [ ] Calculate remaining budget.
-   [ ] Define and implement behavior when category allocations exceed
    overall budget.
-   [ ] Ensure historical budgets remain separate by month.

### Financial calculations

-   [ ] Centralize monetary calculations in service/util functions.
-   [ ] Use decimal-safe operations.
-   [ ] Define shared week and month boundary functions.
-   [ ] Document timezone policy.
-   [ ] Ensure edits that move an expense between dates/categories
    recalculate both affected scopes.

### Analytics service

-   [ ] Implement weekly expense summary.
-   [ ] Implement monthly expense summary.
-   [ ] Implement category-wise totals and percentages.
-   [ ] Implement average daily expenditure.
-   [ ] Implement highest-spending category.
-   [ ] Implement previous-period comparison when sufficient data
    exists.
-   [ ] Ensure all analytics are scoped to the authenticated user.
-   [ ] Return data in the documented API contract.

### Budget alert service

-   [ ] Implement suggested thresholds: 80%, 90%, and over 100%.
-   [ ] Evaluate overall monthly budget utilization.
-   [ ] Evaluate category budget utilization.
-   [ ] Trigger evaluation after expense creation.
-   [ ] Trigger evaluation after expense update, covering old and new
    month/category.
-   [ ] Trigger evaluation after expense deletion.
-   [ ] Prevent duplicate alerts for the same user, period, scope,
    category, and threshold.
-   [ ] Handle transactions that cross multiple thresholds in one
    operation.
-   [ ] Implement notification list endpoint.
-   [ ] Implement mark-as-read and mark-all-as-read endpoints.

### Acceptance criteria

-   Monthly and category budgets are correct.
-   Weekly/monthly analytics match source transactions.
-   Budget utilization and remaining amounts are correct.
-   Alerts are created at configured thresholds and are not duplicated.
-   Notification access is user-scoped.
-   No frontend files are modified.

### Checks and commit

-   Test month/year and week boundary calculations.
-   Test Decimal calculations and rounding.
-   Test category aggregation and percentages.
-   Test budget create/update and uniqueness.
-   Test alert threshold crossing, multiple threshold jumps, duplicate
    prevention, expense edits, and deletion.
-   Run lint, unit tests, API tests, and migration checks.
-   Commit: `feat(dev-b): implement budgets analytics and alerts`.
-   Stop and ask permission before Phase 4.

## Phase 4 --- Dashboard API, integration support, and backend hardening

### Dashboard API

-   [ ] Implement `GET /api/v1/dashboard/summary`.
-   [ ] Return total income for the selected period.
-   [ ] Return total expenses for the selected period.
-   [ ] Return balance = income minus expenses.
-   [ ] Return MVP savings = income minus expenses.
-   [ ] Return monthly budget utilization and remaining budget.
-   [ ] Return recent transactions.
-   [ ] Return category-wise expenditure summary.
-   [ ] Return latest budget alerts or notification summary.
-   [ ] Clearly define period defaults and response currency.
-   [ ] Ensure dashboard values agree with analytics and transaction
    endpoints.

### Integration support

-   [ ] Compare every endpoint with the shared API contract.
-   [ ] Publish accurate request/response examples for Dev-A.
-   [ ] Resolve API mismatches through an agreed contract change.
-   [ ] Support frontend integration testing.
-   [ ] Ensure transaction mutations update all affected dashboard and
    budget calculations.
-   [ ] Remove temporary development-only routes from production
    configuration.

### Backend hardening

-   [ ] Add appropriate database indexes.
-   [ ] Review transaction boundaries for multi-step updates.
-   [ ] Review Better Auth rate limits, Express rate limiting, and security middleware.
-   [ ] Review CORS allowlists, Better Auth trusted origins, and cookie settings.
-   [ ] Ensure production errors do not expose stack traces or secrets.
-   [ ] Verify Pino redaction prevents logging credentials, cookies, tokens, secrets, and unnecessary financial details.
-   [ ] Add tests for empty accounts and months with no activity.
-   [ ] Add tests for large valid amounts and malformed requests.
-   [ ] Document migration, seed, test, and startup commands.
-   [ ] Verify backup and restore guidance is documented.

### Acceptance criteria

-   Dashboard returns all four required financial figures.
-   Dashboard values agree with the transaction and analytics services.
-   All MVP API endpoints are implemented and documented.
-   Authorization and validation tests pass.
-   Production build/start configuration is documented.
-   No frontend files are modified.

### Checks and commit

-   Run all backend unit and integration tests.
-   Run Prisma validation and migration checks.
-   Run security and ownership test suite.
-   Run API smoke tests for the complete student workflow.
-   Review `git diff`, secrets, and ownership boundaries.
-   Commit: `feat(dev-b): complete dashboard API and backend hardening`.
-   Report commit hash, endpoint coverage, test results, and integration
    notes.
-   Ask the user whether Dev-B work is approved for integration/review.

## Dev-B completion definition

Dev-B is complete when all four phases are committed, the database
migrations are valid, all MVP endpoints are implemented, ownership
checks are enforced, financial calculations are tested, and the API
contract is ready for frontend integration.
