# Development Tasks and Implementation Checklist

## 1. How to use this tracker

-   Work in the phase order below.
-   Complete and test a task before marking it done.
-   Keep the MVP scope aligned with `SPEC.md`.
-   Do not begin AI enhancements until all P0 tasks and acceptance
    criteria pass.

Status legend: `[ ]` Not started · `[x]` Completed · `[~]` In progress

## Phase 0 --- Project setup

### Repository and tooling

-   [ ] Create repository and `client/`, `server/`, and `docs/`
    directories.
-   [ ] Initialize React + Vite using the JavaScript template only.
-   [ ] Initialize Node.js + Express 5 backend using JavaScript ES modules (`"type": "module"`).
-   [ ] Configure Tailwind CSS.
-   [ ] Initialize shadcn/ui with `pnpm dlx shadcn@latest init -t vite -b radix` and set `tsx: false` in `components.json`.
-   [ ] Use Radix primitives through the generated shadcn/ui component layer.
-   [ ] Configure Oxlint and Prettier (do not add TypeScript or `tsconfig`).
-   [ ] Add root README and `.env.example`.
-   [ ] Add development scripts for client and server.
-   [ ] Configure environment-specific settings.

### Database

-   [ ] Create PostgreSQL database.
-   [ ] Install and configure Prisma for PostgreSQL.
-   [ ] Configure Better Auth with its Prisma adapter.
-   [ ] Generate Better Auth's required Prisma models with the Better Auth CLI, review them, and add a Prisma migration.
-   [ ] Add application models for categories, expenses, income, budgets, and notifications without duplicating Better Auth auth models.
-   [ ] Configure database connection through environment variables.
-   [ ] Run initial migration.
-   [ ] Add a development seed for default categories.
-   [ ] Verify database connectivity from the API.

**Phase exit:** Both applications start locally and the backend connects
to PostgreSQL.

## Phase 1 --- Authentication and foundation

### Backend

-   [ ] Create Express 5 app and server entry point using JavaScript ES modules.
-   [ ] Validate environment variables with Zod at startup.
-   [ ] Add Helmet, explicit CORS allowlist with credentials, and request-size limits.
-   [ ] Configure Better Auth using its Prisma adapter and the generated auth schema.
-   [ ] Mount `toNodeHandler(auth)` at `/api/auth/*splat` before `express.json()`.
-   [ ] Add centralized error handling and Zod request-validation middleware for `/api/v1`.
-   [ ] Add Pino and `pino-http` with redaction for cookies, authorization headers, passwords, tokens, secrets, and sensitive financial data.
-   [ ] Add authentication middleware using `auth.api.getSession({ headers: fromNodeHeaders(req.headers) })`.
-   [ ] Add ownership/access-control helpers that derive owner IDs from the verified session.
-   [ ] Configure Better Auth authentication rate limits and rate limiting for relevant business API routes.

### Frontend

-   [ ] Configure React Router.
-   [ ] Configure the Better Auth React client using the agreed auth base URL.
-   [ ] Build registration and login pages using shadcn/Radix components, React Hook Form, and Zod.
-   [ ] Use `authClient.signUp.email(...)`, `authClient.signIn.email(...)`, `authClient.useSession()` / `getSession()`, and `authClient.signOut()`.
-   [ ] Build protected route handling based on the Better Auth session.
-   [ ] Configure Axios with `withCredentials: true` for the `/api/v1` business API.
-   [ ] Add Sonner for transient success/error feedback; keep field validation errors inline.

### Tests

-   [ ] Test Better Auth sign-up, sign-in, session restoration, and sign-out.
-   [ ] Test duplicate email and invalid credentials through Better Auth.
-   [ ] Test protected business API access without a valid session.
-   [ ] Test that users cannot access another user's records.
-   [ ] Test that request logs redact secrets and sensitive fields.

**Phase exit:** Users can register, sign in, sign out, and access protected
financial endpoints securely through Better Auth.

## Phase 2 --- Categories and financial transactions

### Categories

-   [ ] Define default expense categories.
-   [ ] Define income source categories.
-   [ ] Seed default categories.
-   [ ] Implement category listing endpoint.
-   [ ] Validate category type and ownership.

### Expense API

-   [ ] Implement create expense.
-   [ ] Implement list expenses.
-   [ ] Implement get expense by ID.
-   [ ] Implement update expense.
-   [ ] Implement delete expense.
-   [ ] Add date-range filter.
-   [ ] Add category filter.
-   [ ] Add description search.
-   [ ] Add sorting and pagination.
-   [ ] Ensure every query is scoped to authenticated user.

### Income API

-   [ ] Implement create income.
-   [ ] Implement list income.
-   [ ] Implement get income by ID.
-   [ ] Implement update income.
-   [ ] Implement delete income.
-   [ ] Add date-range filter.
-   [ ] Ensure every query is scoped to authenticated user.

### Frontend

-   [ ] Build transaction list/history page.
-   [ ] Build add/edit expense form.
-   [ ] Build delete confirmation.
-   [ ] Build income history page.
-   [ ] Build add/edit income form.
-   [ ] Add category selectors.
-   [ ] Add date and category filters.
-   [ ] Add empty and loading states.
-   [ ] Add success/error feedback.

### Tests

-   [ ] Test expense CRUD.
-   [ ] Test income CRUD.
-   [ ] Test invalid and zero/negative amounts.
-   [ ] Test invalid dates and categories.
-   [ ] Test cross-user read/update/delete attempts.
-   [ ] Test filters and pagination.

**Phase exit:** Income and expense records can be managed reliably.

## Phase 3 --- Budget management

### Backend

-   [ ] Define monthly budget data model and unique constraint.
-   [ ] Define category budget data model and unique constraint.
-   [ ] Implement get budgets for a month.
-   [ ] Implement create/update monthly budget.
-   [ ] Implement create/update category budget.
-   [ ] Implement monthly spending aggregation.
-   [ ] Implement category spending aggregation.
-   [ ] Calculate utilization percentage.
-   [ ] Calculate remaining budget.
-   [ ] Handle missing budgets and zero budget safely.
-   [ ] Validate category allocations against overall budget policy.

### Frontend

-   [ ] Build budgets overview page.
-   [ ] Build monthly budget form.
-   [ ] Build category budget editor.
-   [ ] Display category utilization progress.
-   [ ] Display remaining budget and overspending state.
-   [ ] Add month selector.
-   [ ] Add empty state when no budget exists.

### Tests

-   [ ] Test create/update monthly budget.
-   [ ] Test category budget uniqueness.
-   [ ] Test utilization and remaining calculations.
-   [ ] Test month-specific budgets.
-   [ ] Test spending in one category does not affect another category's
    utilization.

**Phase exit:** Users can manage budgets and see accurate utilization.

## Phase 4 --- Analytics and financial calculations

### Backend

-   [ ] Create shared date-range utilities.
-   [ ] Define week start day and timezone policy.
-   [ ] Implement weekly expense summary.
-   [ ] Implement monthly expense summary.
-   [ ] Implement category-wise totals.
-   [ ] Implement category percentages.
-   [ ] Implement average daily spending.
-   [ ] Implement highest-spending category.
-   [ ] Implement previous-period comparison when data exists.
-   [ ] Add dashboard summary calculation service.
-   [ ] Ensure all analytics queries are user-scoped.

### Frontend

-   [ ] Build analytics page.
-   [ ] Add weekly/monthly period selector.
-   [ ] Add category doughnut chart.
-   [ ] Add weekly spending bar chart.
-   [ ] Add monthly trend chart.
-   [ ] Add textual totals and chart legends.
-   [ ] Add empty states for periods without transactions.

### Tests

-   [ ] Test weekly boundary dates.
-   [ ] Test month/year boundary dates.
-   [ ] Test category totals sum to overall expense total.
-   [ ] Test percentages and rounding.
-   [ ] Compare analytics results with manually calculated fixtures.

**Phase exit:** Weekly/monthly summaries and charts match stored
transactions.

## Phase 5 --- Budget alerts and notifications

### Backend

-   [ ] Define notification model.
-   [ ] Define alert thresholds (suggested defaults: 80%, 90%, over
    100%).
-   [ ] Implement overall budget threshold evaluation.
-   [ ] Implement category budget threshold evaluation.
-   [ ] Implement duplicate alert prevention.
-   [ ] Re-evaluate alerts after expense create.
-   [ ] Re-evaluate alerts after expense update, including old and new
    period/category.
-   [ ] Re-evaluate alerts after expense delete.
-   [ ] Implement list notifications.
-   [ ] Implement mark notification as read.
-   [ ] Implement mark all as read.

### Frontend

-   [ ] Add notification indicator/count.
-   [ ] Build notifications list or panel.
-   [ ] Display overall/category context in each alert.
-   [ ] Add mark-as-read action.
-   [ ] Display budget warnings on dashboard and budget page.

### Tests

-   [ ] Test crossing 80%, 90%, and 100% thresholds.
-   [ ] Test a transaction that jumps over multiple thresholds.
-   [ ] Test duplicate prevention.
-   [ ] Test alerts after editing/deleting expenses.
-   [ ] Test notification ownership and read state.

**Phase exit:** Users receive correct, non-duplicated in-app budget
warnings.

## Phase 6 --- Dashboard and end-to-end integration

### Backend

-   [ ] Finalize dashboard summary endpoint.
-   [ ] Return total income, expenses, balance, and savings.
-   [ ] Return current month budget progress.
-   [ ] Return recent transactions.
-   [ ] Return category summary and latest alerts.
-   [ ] Support a selected period where appropriate.

### Frontend

-   [ ] Build dashboard layout.
-   [ ] Add income summary card.
-   [ ] Add expense summary card.
-   [ ] Add balance summary card.
-   [ ] Add savings summary card.
-   [ ] Add budget progress component.
-   [ ] Add category spending chart.
-   [ ] Add recent transactions list.
-   [ ] Add latest alerts.
-   [ ] Add quick-add expense action.
-   [ ] Add responsive navigation and mobile layout.
-   [ ] Add skeleton/loading, empty, and error states.

### Integration

-   [ ] Connect all screens to real API data.
-   [ ] Invalidate relevant cached data after mutations.
-   [ ] Verify dashboard values update after adding/editing/deleting
    transactions.
-   [ ] Verify selected month/period is consistent across pages.

**Phase exit:** The complete student workflow works from registration
through dashboard and analytics.

## Phase 7 --- Quality assurance and release

### Functional QA

-   [ ] Verify every FR-01 through FR-07 acceptance criterion in
    `SPEC.md`.
-   [ ] Test a new user with no transactions.
-   [ ] Test a user with multiple months of data.
-   [ ] Test large but valid amounts.
-   [ ] Test invalid payloads and missing fields.
-   [ ] Test transaction edits that move records between
    months/categories.
-   [ ] Test alert behavior after edits and deletions.

### Security QA

-   [ ] Verify ownership checks on every private endpoint.
-   [ ] Verify Better Auth owns credential hashing and session persistence; no custom password/session implementation exists.
-   [ ] Verify secrets are not committed.
-   [ ] Verify production Better Auth cookie, trusted-origin, HTTPS, and CORS settings.
-   [ ] Verify Better Auth authentication rate limits and business API rate limiting.
-   [ ] Verify Pino redaction for auth and financial fields.
-   [ ] Verify error responses do not leak internals.

### UI and deployment

-   [ ] Test mobile, tablet, and desktop breakpoints.
-   [ ] Check keyboard navigation and form labels.
-   [ ] Check chart labels and color contrast.
-   [ ] Configure production database and environment variables.
-   [ ] Run migrations in deployment environment.
-   [ ] Configure HTTPS.
-   [ ] Create backup and restore procedure.
-   [ ] Add setup, test, and deployment instructions to README.
-   [ ] Prepare demo account/data without using real personal financial
    information.

**MVP release gate:** All P0 tasks are complete, tests pass, and all 18
checks in the source requirements checklist are satisfied.

## Phase 8 --- Release 2 enhancements (after MVP)

-   [ ] Savings goals with target amount and target date.
-   [ ] Savings goal progress tracking.
-   [ ] CSV export for transactions and reports.
-   [ ] PDF monthly report.
-   [ ] Recurring transaction support.
-   [ ] Pocket-money weekly allowance planner.
-   [ ] PWA installability.
-   [ ] Optional offline transaction draft and later synchronization.
-   [ ] Tamil and English interface support.
-   [ ] Dark mode.

## Phase 9 --- Release 3 intelligence features (after Release 2)

-   [ ] Receipt image upload and OCR extraction.
-   [ ] Show extracted amount/date/merchant for user confirmation.
-   [ ] Smart expense category suggestion.
-   [ ] End-of-month expenditure forecast.
-   [ ] Unusual spending detection.
-   [ ] Financial assistant grounded in the user's own records.
-   [ ] Voice-based expense entry with confirmation.
-   [ ] What-if budget simulator.
-   [ ] No-spend challenges and savings nudges.
-   [ ] Explainable financial habit score, if validated and useful.

## Cross-cutting engineering checklist

-   [ ] Monetary values use Decimal/Numeric storage and safe
    calculations.
-   [ ] All private records are user-scoped.
-   [ ] Date/time behavior is consistent.
-   [ ] API validation is enforced server-side.
-   [ ] Errors are handled consistently.
-   [ ] Tests cover core calculations and access control.
-   [ ] No AI feature can silently create or alter a transaction.
