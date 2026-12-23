# Dev-A Implementation Plan (Frontend)

## Role and ownership

**Developer:** Dev-A\
**Responsibility:** React frontend only.\
**Owned directory:** `client/**`

Dev-A builds the complete user interface and connects it to the API
contract agreed in `foundations.md`.

## Mandatory instructions

1.  Read `PROJECT_PLAN.md`, `SPEC.md`, `ARCHITECTURE.md`, `TASKS.md`,
    and `foundations.md` before starting.
2.  Complete the four phases in order. Do not skip ahead.
3.  Work only inside `client/**`. Do not edit `server/**`, Prisma
    schema, backend migrations, or backend implementation.
4.  Do not invent API response fields. Use the contract documented by
    Dev-B and agreed in `foundations.md`.
5.  If an endpoint or response field is missing, create a clear
    integration note and ask for the contract to be agreed. Do not make
    assumptions that will break integration.
6.  Do not implement AI, OCR, voice, prediction, or other future-release
    features in the MVP.
7.  Use synthetic development data only.
8.  Keep forms accessible, responsive, and validated.
9.  Use decimal-safe handling for money. Do not introduce floating-point
    rounding errors in financial displays or calculations.
10. Do not commit `.env`, secrets, credentials, or real financial data.
11. Use JavaScript only: `.js` and `.jsx` files. Do not create TypeScript,
    `.ts`, `.tsx`, `tsconfig` files, interfaces, or type-only abstractions.
12. Use shadcn/ui configured with the Radix base (`--base radix` and
    `components.json` with `"tsx": false`). Do not mix Base UI components
    into this project.
13. Use the Better Auth React client for registration, login, logout, and
    session state. Do not create custom authentication HTTP requests or
    store session tokens in browser storage.
14. Use TanStack Query for server state, Axios for the `/api/v1` API,
    React Hook Form + Zod for forms, and Sonner for transient feedback.

## Git and phase execution protocol

For every phase:

1.  Check the current branch and `git status`.
2.  Confirm there are no unrelated changes. Do not overwrite uncommitted
    work.
3.  Implement only the current phase tasks.
4.  Run Oxlint, Prettier checks, the production build, and relevant tests.
    There is no TypeScript or type-checking step.
5.  Review the diff and confirm all changed files are inside
    `client/**`.
6.  Stage only intended files.
7.  Automatically create a local commit after the phase passes.
8.  Report commit hash, changed files, checks, and known limitations.
9.  Ask the user for permission to proceed to the next phase.
10. Wait for explicit approval before continuing.

Commit messages: -
`feat(dev-a): build frontend foundation and app shell` -
`feat(dev-a): implement authentication and transaction screens` -
`feat(dev-a): implement budgets and analytics UI` -
`feat(dev-a): complete dashboard and frontend integration`

Do not push automatically. Do not create empty commits. If tests fail,
fix the phase or report the blocker; do not mark it complete. Never
amend or rewrite existing commits without permission.

At the end of each phase, use this exact gate:

**"Dev-A Phase \[number\] is complete and committed as `[commit hash]`.
Checks passed: \[checks\]. Do you approve proceeding to Dev-A Phase
\[next number\]?"**

## Phase 1 --- Frontend foundation and application shell

### Tasks

-   [ ] Inspect the existing `client/` project and preserve useful work.
-   [ ] Set up React + Vite with the JavaScript template only if not already configured.
-   [ ] Configure Tailwind CSS and global styles.
-   [ ] Initialize shadcn/ui with the Radix base (`pnpm dlx shadcn@latest init -t vite -b radix`); set `tsx: false` in `components.json`.
-   [ ] Use the generated shadcn/ui components as the primary component system and Radix primitives as their accessible interaction foundation.
-   [ ] Configure React Router.
-   [ ] Create the agreed feature-oriented folder structure.
-   [ ] Create reusable layout components: app shell, navigation,
    header, page container.
-   [ ] Add the required shadcn/ui components (button, input, select, dialog, alert dialog, card, badge, table, skeleton, progress, dropdown, sheet, form/field, and tooltip) rather than re-creating them from scratch.
-   [ ] Add Lucide React icons where icons improve clarity; do not use emoji as interface icons.
-   [ ] Create a shared Axios client for `/api/v1`, configured with the agreed API base URL and `withCredentials: true`.
-   [ ] Create the Better Auth React client in `client/src/lib/auth-client.js`; keep auth requests separate from the Axios business API client.
-   [ ] Configure a consistent API error-handling approach.
-   [ ] Configure TanStack Query (`QueryClientProvider`) for server state, caching, mutations, and query invalidation.
-   [ ] Configure React Hook Form with `zodResolver` for forms.
-   [ ] Add a global Sonner toaster for transient success/error feedback; persistent budget alerts remain in the notifications module.
-   [ ] Create responsive public and authenticated layout shells.
-   [ ] Add placeholder route pages for dashboard, transactions, income,
    budgets, analytics, and notifications.
-   [ ] Add a consistent design system for spacing, typography, colors,
    and form states.
-   [ ] Do not build backend code or mock a permanent API
    implementation.

### Acceptance criteria

-   Frontend starts locally.
-   Routes render inside the common application shell.
-   Navigation adapts to mobile and desktop.
-   Reusable UI components are available.
-   API client reads configuration from environment variables.
-   No files outside `client/**` are modified.

### Checks and commit

-   Run Oxlint, Prettier check, and the frontend production build.
-   Run available component tests.
-   Inspect responsive layouts at narrow and wide widths.
-   Review `git diff` and ownership boundary.
-   Commit: `feat(dev-a): build frontend foundation and app shell`.
-   Stop and ask permission before Phase 2.

## Phase 2 --- Authentication and transaction management UI

### Authentication tasks

-   [ ] Configure the Better Auth React client using the agreed API base URL.
-   [ ] Build registration page with name, email, and password fields.
-   [ ] Build login page.
-   [ ] Validate auth form inputs with Zod and React Hook Form.
-   [ ] Register with `authClient.signUp.email(...)`.
-   [ ] Sign in with `authClient.signIn.email(...)`.
-   [ ] Read the current session/user through `authClient.useSession()` or `authClient.getSession()`.
-   [ ] Implement protected route behavior based on Better Auth session state.
-   [ ] Implement logout with `authClient.signOut()`.
-   [ ] Handle loading, expired sessions, and unauthorized API responses.
-   [ ] Keep cookies/session credentials managed by Better Auth; do not store tokens in localStorage, sessionStorage, or custom client state.

### Expense tasks

-   [ ] Build expense list/history page.
-   [ ] Build add expense form.
-   [ ] Build edit expense form.
-   [ ] Build delete confirmation.
-   [ ] Include amount, date, category, and description.
-   [ ] Add category and date-range filters.
-   [ ] Add description search if supported by the API.
-   [ ] Add sorting and pagination if supported by the API.
-   [ ] Show validation and server error messages.

### Income tasks

-   [ ] Build income history page.
-   [ ] Build add/edit income forms.
-   [ ] Support monthly allowance and other income sources.
-   [ ] Display amount, date, source/category, and description according
    to the API contract.
-   [ ] Add date filtering if supported.

### Acceptance criteria

-   A user can register, log in, and log out through the Better Auth React client and Express handler.
-   The current session is read from Better Auth; protected pages require a valid session.
-   No duplicate `/api/v1/auth/*` authentication endpoints or client-managed tokens are introduced.
-   Expense and income screens support all agreed CRUD operations.
-   Forms display server validation errors clearly.
-   Loading, empty, and error states are implemented.
-   No backend files are modified.

### Checks and commit

-   Run lint, build, and frontend tests.
-   Test Better Auth registration, login, session restoration, logout, and expired-session handling against the available backend or agreed API test environment.
-   Test expense and income forms with valid and invalid data.
-   Review changed files.
-   Commit:
    `feat(dev-a): implement authentication and transaction screens`.
-   Stop and ask permission before Phase 3.

## Phase 3 --- Budget and analytics experience

### Budget UI tasks

-   [ ] Build monthly budget overview.
-   [ ] Build overall monthly budget create/edit form.
-   [ ] Build category budget create/edit controls.
-   [ ] Add month selector.
-   [ ] Display category budget utilization.
-   [ ] Display remaining budget and overspending states.
-   [ ] Warn visually when category allocations exceed the overall
    budget, based on API data or agreed rules.
-   [ ] Handle months with no budget configured.

### Analytics UI tasks

-   [ ] Build weekly/monthly analytics page.
-   [ ] Add period selector.
-   [ ] Display weekly and monthly spending summaries.
-   [ ] Build category-wise doughnut/pie chart.
-   [ ] Build weekly spending bar chart.
-   [ ] Build monthly trend chart if the API provides the required data.
-   [ ] Display textual chart legends and accessible summaries.
-   [ ] Display highest-spending category and average daily spend if
    provided.
-   [ ] Handle empty periods and incomplete historical data.

### Notifications UI tasks

-   [ ] Build in-app notification list/panel.
-   [ ] Display overall and category budget alerts.
-   [ ] Show read/unread states.
-   [ ] Implement mark-as-read actions using the agreed endpoints.
-   [ ] Add notification count/indicator.

### Acceptance criteria

-   Budget forms use the agreed API payloads.
-   Utilization values shown in the UI match backend values.
-   Analytics charts match the returned summary data.
-   Alerts are understandable and can be marked as read.
-   Empty and error states are present.
-   No backend files are modified.

### Checks and commit

-   Run lint, build, and frontend tests.
-   Test chart rendering with empty, small, and larger datasets.
-   Test budget and notification flows against the API.
-   Check keyboard navigation and responsive behavior.
-   Commit: `feat(dev-a): implement budgets and analytics UI`.
-   Stop and ask permission before Phase 4.

## Phase 4 --- Dashboard, integration, and frontend release readiness

### Dashboard tasks

-   [ ] Build the dashboard using the agreed dashboard endpoint.
-   [ ] Display total income.
-   [ ] Display total expenses.
-   [ ] Display balance.
-   [ ] Display savings.
-   [ ] Display monthly budget progress.
-   [ ] Display recent transactions.
-   [ ] Display category-wise spending visualization.
-   [ ] Display latest budget alerts.
-   [ ] Add a quick-add expense action.
-   [ ] Clearly label the period and currency for financial totals.

### Integration tasks

-   [ ] Connect all frontend pages to the real API.
-   [ ] Remove temporary mock data from production paths.
-   [ ] Ensure mutations refresh affected dashboard, history, budget,
    and analytics data.
-   [ ] Handle network failures and expired sessions.
-   [ ] Verify consistent navigation and route behavior.
-   [ ] Check all API request and response fields against the agreed
    contract.
-   [ ] Add accessible labels, focus states, and useful empty states.
-   [ ] Verify mobile, tablet, and desktop layouts.

### Acceptance criteria

-   A student can complete the full frontend journey: register, sign in,
    add income, set budgets, record expenses, review analytics, and view
    dashboard.
-   The dashboard displays all four required financial figures.
-   UI values agree with the backend responses.
-   No feature depends on hard-coded sample data.
-   Frontend production build passes.
-   No files outside `client/**` are modified.

### Checks and commit

-   Run lint, all frontend tests, and production build.
-   Perform end-to-end smoke tests against the integrated backend.
-   Review accessibility and responsive behavior.
-   Review `git diff` and confirm no secrets or unrelated files.
-   Commit: `feat(dev-a): complete dashboard and frontend integration`.
-   Report known integration gaps and the commit hash.
-   Ask the user whether Dev-A work is approved for integration/review.

## Dev-A completion definition

Dev-A is complete when all four phases are committed, the frontend
builds successfully, all seven MVP functional areas are represented in
the UI, and the full primary user journey works against the agreed API.
