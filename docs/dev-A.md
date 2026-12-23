# Smart Expense Manager ---Dev-A End-to-End Module Ownership Plan

## 1. Role and ownership

**Developer:** Dev-A  
**Ownership model:** End-to-end feature/module ownership.  
**Owned feature modules:** Identity & Account, Transactions, and Budget Management.

Dev-A owns each assigned module from the user interface through the API, business rules, persistence, validation, tests, and module documentation. Dev-A is not a frontend-only developer.

### 1.1 Assigned modules

| Module ID | Module | Functional requirements | End-to-end responsibility |
|---|---|---|---|
| A-01 | Identity & Account | FR-01 | Registration, sign-in/out, session state, protected access, account profile/preferences, Better Auth integration |
| A-02 | Transactions | FR-02, FR-03 | Expense, income, categories, transaction history, filters, CRUD and transaction read services |
| A-03 | Budget Management | FR-04 | Overall monthly budgets, category budgets, utilization, remaining amount, budget history and budget read services |

### 1.2 Owned code areas

- `client/src/features/auth/**`
- `client/src/features/transactions/**` (including expense, income, category and history subfeatures)
- `client/src/features/budgets/**`
- `server/src/modules/identity/**`
- `server/src/modules/transactions/**`
- `server/src/modules/budgets/**`
- Tests belonging to the above modules in the agreed client/server test locations.
- Module contract documentation for Identity, Transactions and Budgets under `docs/contracts/`.

### 1.3 Shared frontend platform ownership

Dev-A also maintains the frontend platform required by all feature owners:

- `client/src/app/**` (providers, route registry, layouts, authenticated shell and navigation).
- `client/src/components/ui/**` (shadcn/ui components using the Radix base).
- `client/src/components/common/**` (shared, domain-neutral UI components).
- `client/src/lib/api-client.js`, `client/src/lib/auth-client.js`, and shared frontend utilities.
- Tailwind tokens, global styles, React Router setup, TanStack Query provider, React Hook Form/Zod setup, and the global Sonner toaster.

Dev-B consumes these shared components and providers. Dev-B owns its feature-specific pages, components, hooks and query definitions.

### 1.4 Data and schema ownership

Dev-A owns the application model definitions and business rules for:

- Better Auth configuration and the application-specific extension of the Better Auth user model.
- Better Auth `User`, `Session`, `Account` and `Verification` integration (do not create a parallel password or session system).
- `Category`, `Expense`, `Income`, `MonthlyBudget` and `CategoryBudget` models and their module-level relations.

The Prisma schema file is shared. Dev-A may edit only the model blocks and relation fields belonging to the modules listed above. Migration generation/application is serialized by the Foundation/Integration owner according to `foundations.md`; do not independently create competing migration histories.

## 2. Mandatory engineering rules

1. Read `PROJECT_PLAN.md`, `SPEC.md`, `ARCHITECTURE.md`, `TASKS.md`, `foundations.md`, and the current module contracts before implementation.
2. Work end-to-end inside the assigned module boundaries. Do not restrict work to `client/**`.
3. Do not edit Dev-B-owned feature modules: Analytics, Notifications/Budget Alerts, or Dashboard.
4. Do not edit Dev-B-owned server platform files such as the Express composition root, global middleware, logger, environment loader, or Prisma client setup. Request a change through the shared integration process when required.
5. Use public module contracts for cross-module reads and writes. Do not import another module's private repository or access its tables directly.
6. Dev-A owns the authoritative contracts for Identity, Transactions and Budgets. Publish request/response examples, validation rules, service interfaces and error behavior before Dev-B integrates against them.
7. Keep authentication in Better Auth. Do not implement custom password hashing, session persistence, duplicate `/api/v1/auth/*` endpoints, or browser-stored tokens.
8. Use JavaScript only (`.js` and `.jsx`). Do not add TypeScript, `.ts`, `.tsx`, `tsconfig`, interfaces or type-only abstractions.
9. Use the selected stack: React, Vite, shadcn/ui with Radix, React Router, TanStack Query, Axios, React Hook Form, Zod, Sonner, Express 5, Prisma and PostgreSQL.
10. Validate writes in the UI and again on the server with Zod. Client validation is not a security boundary.
11. Persist money using Decimal/Numeric and return monetary API values as decimal strings. Do not use binary floating-point for persisted money calculations.
12. Enforce ownership using the verified Better Auth session. Never trust a client-provided `userId`.
13. Use synthetic development data only. Never commit `.env`, credentials, tokens, secrets or real financial data.
14. Do not implement Release 2/3 AI, OCR, voice, prediction or other deferred features in the MVP.

## 3. Cross-module interfaces Dev-A must provide

### 3.1 Transaction read interface

Dev-A must expose documented read-only service functions for Dev-B's Analytics and Dashboard modules. The exact function names may be finalized during Foundations, but the interface must support:

- Expense totals for a user and date range.
- Expense totals grouped by category and date period.
- Income totals for a user and date range.
- Recent transactions for a user, with a safe result limit.
- Category labels/types needed to present summaries.

The functions must enforce user scope internally and return decimal-safe values. Dev-B must not query Dev-A-owned tables through private repositories.

### 3.2 Budget read interface

Dev-A must expose a read-only budget snapshot for a user and selected month, including overall limit, category limits, actual eligible spend, utilization and remaining amounts. Dev-B's Dashboard and Budget Alerts modules consume this interface.

### 3.3 Budget-alert integration hook

After an expense or budget mutation commits successfully, Dev-A must call the agreed public integration interface owned by Dev-B's Notifications module:

`recalculateForFinancialChange({ userId, affectedMonths, affectedCategoryIds, reason })`

The call must include both old and new affected periods/categories for edits. Dev-A must not create notification records or duplicate threshold rules. The payload and failure/retry behavior are agreed in `foundations.md` before integration.

## 4. Phase execution plan

Dev-A and Dev-B work on different module folders and may progress in parallel after the shared contracts are approved. Do not wait for another developer to finish an entire layer. Use fixtures/mocks that match the agreed module contract while a dependency is still being implemented.

### Phase 1 --- Frontend platform and Identity & Account module (A-01)

#### Platform tasks

- [ ] Inspect existing files and preserve useful implementation.
- [ ] Set up React + Vite with the JavaScript template if needed.
- [ ] Configure Tailwind CSS and global design tokens.
- [ ] Initialize shadcn/ui with the Radix base and set `tsx: false` in `components.json`.
- [ ] Configure React Router, TanStack Query, Axios, React Hook Form + Zod, and Sonner.
- [ ] Build the shared app shell, navigation, layouts, common loading/empty/error states and responsive page container.
- [ ] Create the shared Axios client for `/api/v1` with credentials enabled; keep Better Auth requests on its own client.
- [ ] Create the Better Auth React client in `client/src/lib/auth-client.js`.

#### Identity module tasks

- [ ] Implement registration, sign-in and sign-out screens using shadcn/Radix components.
- [ ] Integrate `authClient.signUp.email(...)`, `authClient.signIn.email(...)`, `authClient.signOut()`, and session helpers/hooks.
- [ ] Implement session-aware authenticated routes and loading/expired-session states.
- [ ] Configure the Better Auth server integration in `server/src/modules/identity/**` using the Prisma adapter.
- [ ] Export the Better Auth mount function and session middleware for the Express composition root; coordinate mount order with Dev-B.
- [ ] Support the agreed account profile/preferences fields, including currency only where included in the accepted contract.
- [ ] Add module-level Zod validation where application-owned profile endpoints exist.
- [ ] Add tests for registration, login, logout, session restoration, invalid credentials, protected routes and user isolation.
- [ ] Publish `docs/contracts/identity.md`.

#### Acceptance criteria

- [ ] A user can register, sign in, restore a session, access protected pages and sign out using Better Auth.
- [ ] No duplicate custom authentication endpoints or client-managed tokens exist.
- [ ] Auth cookies, trusted origins and server-side session validation work in the agreed local environment.
- [ ] Shared frontend platform is usable by both developers.
- [ ] Identity tests pass.

### Phase 2 --- Transactions module (A-02)

#### End-to-end tasks

- [ ] Define/maintain Category, Expense and Income model blocks and relations in the agreed Prisma schema.
- [ ] Implement default expense categories and income sources; support the category contract agreed for MVP.
- [ ] Implement category listing and type/ownership validation.
- [ ] Implement expense create, list, get, update and delete endpoints.
- [ ] Implement income create, list, get, update and delete endpoints.
- [ ] Implement amount/date/category/description Zod schemas on the server and matching React Hook Form schemas in the UI.
- [ ] Enforce authenticated user ownership in every query and mutation.
- [ ] Implement date range, category and description filters; add sorting/pagination according to the agreed API contract.
- [ ] Build expense and income list/history pages, add/edit forms, delete confirmations and category selectors.
- [ ] Implement loading, empty, validation, server-error and success states using Sonner only for transient feedback.
- [ ] Expose the transaction read interface defined in Section 3 for Analytics and Dashboard.
- [ ] Publish `docs/contracts/transactions.md` with endpoints, payloads, responses, filters and read-service interfaces.

#### Acceptance criteria

- [ ] Expense and income CRUD work from the UI through PostgreSQL and back.
- [ ] Invalid amounts, dates, categories and malformed payloads are rejected by the server.
- [ ] Cross-user read/update/delete attempts cannot access another user's data.
- [ ] Editing/deleting transactions updates persisted records and the read-service results.
- [ ] All transaction module tests pass.

### Phase 3 --- Budget Management module (A-03)

#### End-to-end tasks

- [ ] Define/maintain MonthlyBudget and CategoryBudget model blocks and constraints.
- [ ] Implement get, create and update operations for one overall monthly budget per user/month.
- [ ] Implement create/update/retrieval of category budgets linked to the selected month.
- [ ] Validate category ownership/type and the agreed rule when category allocations exceed the overall budget.
- [ ] Calculate actual spend, utilization and remaining budget using decimal-safe operations and transaction read services.
- [ ] Keep historical month budgets independent.
- [ ] Build monthly budget overview, month selector, overall budget form and category budget editor.
- [ ] Display category utilization, remaining budget, overspending and no-budget states.
- [ ] Expose the budget snapshot interface defined in Section 3.2.
- [ ] Call the agreed Notifications integration hook after successful budget changes; do not implement alert threshold logic in this module.
- [ ] Publish `docs/contracts/budgets.md`.

#### Acceptance criteria

- [ ] Monthly and category budgets work end-to-end.
- [ ] Utilization and remaining amounts match the underlying transactions.
- [ ] Historical month budgets remain separate.
- [ ] Budget allocation policy is enforced consistently.
- [ ] Dashboard/Alerts can consume the published budget snapshot without private database access.
- [ ] All budget module tests pass.

### Phase 4 --- Dev-A integration and release readiness

- [ ] Integrate the three owned modules with the shared app and server composition roots through the agreed registration interfaces.
- [ ] Verify authentication protects all private module endpoints.
- [ ] Verify transaction mutations refresh transaction, budget, analytics and dashboard queries through agreed invalidation events/contracts.
- [ ] Verify expense create/update/delete and budget edits invoke the notification recalculation hook with all affected periods/categories.
- [ ] Remove temporary mock data from production paths.
- [ ] Run unit, API/integration and module end-to-end tests.
- [ ] Verify responsive layouts, keyboard access, labels, focus states and all loading/empty/error/success states.
- [ ] Run Oxlint, Prettier check and production builds for all owned client/server workspaces.
- [ ] Review all changed files and confirm no Dev-B-owned feature files were modified.
- [ ] Update module contracts and known limitations.

#### Acceptance criteria

- [ ] Identity, Transactions and Budgets each pass their own end-to-end acceptance criteria.
- [ ] Dev-B can integrate using only the public contracts and interfaces.
- [ ] No cross-module private repository/table access has been introduced.
- [ ] All checks pass and the full Dev-A-owned modules are ready for integration review.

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

- `feat(dev-a): establish frontend platform and identity module`
- `feat(dev-a): deliver end-to-end transactions module`
- `feat(dev-a): deliver end-to-end budget management module`
- `test(dev-a): complete owned module integration and hardening`

At each gate use:

**"Dev-A Phase [number] is complete and committed as `[commit hash]`. Modules delivered: [modules]. Checks passed: [checks]. Do you approve proceeding to Dev-A Phase [next number]?"**

## 6. Dev-A completion definition

Dev-A is complete when Identity & Account, Transactions, and Budget Management work end-to-end; their UI, API, business rules, data models, validation, tests and contracts are complete; the public read/integration interfaces are available to Dev-B; and the shared frontend platform is stable for all modules.
