# Smart Expense Manager ---Foundations and Integration Plan

## Purpose

This document defines the shared foundation for Smart Expense Manager ---Smart Personal
Expense and Budget Management System. It is the source of truth for
repository conventions, architecture boundaries, shared contracts,
integration rules, and the four foundation phases.

The work in this file must be completed before Dev-A and Dev-B begin
their feature phases. Dev-A and Dev-B own independent end-to-end feature
modules across the frontend and backend; they do not split ownership by
client versus server layers.

## Project rules

1.  Read `PROJECT_PLAN.md`, `SPEC.md`, `ARCHITECTURE.md`, and `TASKS.md`
    before implementation.
2.  Follow the requirements in `SPEC.md`. Do not silently remove or
    reinterpret an MVP requirement.
3.  Use the stack selected in `ARCHITECTURE.md`, unless the project
    owner explicitly approves a change.
4.  Build the complete MVP before implementing AI or other Release 2/3
    features.
5.  Do not overwrite another developer's files or work.
6.  Do not change shared API contracts unilaterally. Propose the change
    and wait for approval.
7.  Keep secrets in environment variables. Never commit `.env` files,
    credentials, tokens, or real financial data.
8.  Use Decimal/Numeric-safe money handling. Do not use binary
    floating-point for persisted financial amounts.
9.  Enforce user ownership in the backend for every private record.
10. All dates, month boundaries, and week boundaries must follow one
    documented policy.
11. Use JavaScript ES modules only (`.js` / `.jsx`). TypeScript, `.ts`,
    `.tsx`, and `tsconfig` files are not allowed.
12. Use Better Auth + its Prisma adapter for authentication; do not build
    a parallel auth implementation.
13. Use the agreed frontend/backend stack: shadcn/ui with Radix primitives,
    TanStack Query, Axios, React Hook Form, Zod, Sonner, Express 5, Pino,
    Prisma, and PostgreSQL.

## Developer ownership and independence

### End-to-end module ownership

| Owner | Module | Scope / requirements | Client ownership | Server ownership |
|---|---|---|---|---|
| Dev-A | Identity & Account | FR-01 | `client/src/features/auth/**` | `server/src/modules/identity/**`; Better Auth configuration, Prisma adapter, handler export and session middleware |
| Dev-A | Transactions | FR-02, FR-03 | `client/src/features/transactions/**` | `server/src/modules/transactions/**`; expenses, income, categories and transaction read services |
| Dev-A | Budget Management | FR-04 | `client/src/features/budgets/**` | `server/src/modules/budgets/**`; monthly/category budgets and budget snapshot service |
| Dev-B | Analytics & Reporting | FR-05 | `client/src/features/analytics/**` | `server/src/modules/analytics/**`; weekly/monthly summaries and category aggregation |
| Dev-B | Budget Alerts & Notifications | FR-06 | `client/src/features/notifications/**` | `server/src/modules/notifications/**`; threshold evaluation, notification persistence and APIs |
| Dev-B | Dashboard | FR-07 | `client/src/features/dashboard/**` | `server/src/modules/dashboard/**`; dashboard aggregation endpoint and UI |

Each module owner is accountable for its UI, API routes, controllers/services, validation, data model where applicable, tests, module documentation, loading/empty/error states and end-to-end acceptance criteria. A screen-only or API-only implementation does not complete a module.

### Shared platform ownership

| Shared area | Owner | Responsibility |
|---|---|---|
| Frontend platform | Dev-A | React/Vite app shell, router registry, providers, shared shadcn/Radix components, Axios client, Better Auth client, shared form/query/toast setup and domain-neutral UI utilities |
| Backend platform | Dev-B | Express app/server composition, environment validation, Prisma client bootstrap, Pino/pino-http, security middleware, common error/validation plumbing, health endpoint and router registration |
| Foundation and integration | Foundations / designated project integrator | Root configuration, shared conventions/contracts, migration sequencing, cross-module conflict resolution, integration gates and docs consistency; does not take over feature business logic |

Shared platform work enables module owners; it does not change the vertical ownership model. Dev-A and Dev-B must expose module routers/components through agreed registration interfaces instead of editing another owner's feature files.

### Module dependency and public-interface rules

- Dev-A owns and publishes the Identity, Transactions and Budgets contracts.
- Dev-A exposes read-only transaction aggregate/recent-transaction services and a budget snapshot service for Dev-B.
- Dev-B owns and publishes the Analytics, Notifications and Dashboard contracts.
- Dev-B exposes `recalculateForFinancialChange({ userId, affectedMonths, affectedCategoryIds, reason })` from the Notifications module. Dev-A invokes it after relevant transaction/budget writes have committed; Dev-B owns all threshold logic and Notification writes.
- Dashboard and Analytics must consume public read services. They must not access another module's private repository or table directly.
- Shared service signatures and event payloads must be agreed in Foundations before implementation. Contract changes require both module owners' agreement.

### Schema and migration ownership

The Prisma schema is a shared file, but model ownership remains module-specific:

- Dev-A owns Better Auth integration/user extension, Category, Expense, Income, MonthlyBudget and CategoryBudget model definitions and module relations.
- Dev-B owns Notification model definition, indexes, deduplication constraints and its module relations.
- Analytics and Dashboard do not own the financial source models.
- A module owner may change only its model blocks and relation fields. Do not reformat/rewrite unrelated schema sections.
- The Foundation/Integration owner serializes migration generation and application on the integration branch. Never generate parallel migrations from diverged schema histories. The owning developer supplies the schema change, migration intent and validation evidence; the integrator merges and runs migrations sequentially.

### Strict boundaries

- Dev-A may work in both `client/**` and `server/src/modules/identity|transactions|budgets/**`, plus the explicitly assigned shared frontend platform files. Dev-A must not edit Dev-B-owned feature modules or the shared backend platform.
- Dev-B may work in both `client/**` and `server/src/modules/analytics|notifications|dashboard/**`, plus the explicitly assigned shared backend platform files. Dev-B must not edit Dev-A-owned feature modules or the shared frontend platform.
- Neither developer may modify another owner's module to make integration convenient. Request a contract change or expose a public service instead.
- Changes to shared composition roots, schema/migrations, API conventions or cross-module service contracts must follow the integration process.
- Each developer works on a separate feature branch from the agreed integration branch. Merge/integrate completed modules through review.

## Git and phase-gate protocol

This protocol applies to all four Foundations phases and to the end-to-end module phases in `dev-A.md` and `dev-B.md`. A phase may span both client and server files when those files belong to the same assigned module.

### Mandatory sequence for every phase

1.  Read the phase scope and its acceptance criteria.
2.  Inspect `git status` and the current branch before editing.
3.  Implement only the tasks assigned to that phase.
4.  Run the checks and tests relevant to the changed files.
5.  Review the diff. Check for secrets, unrelated changes, generated
    clutter, and accidental edits outside the ownership boundary.
6.  Stage only the intended files.
7.  Create a local Git commit automatically after the phase passes.
8.  Report the commit hash, changed files, checks run, and any known
    limitations.
9.  Ask the user for explicit permission to begin the next phase.
10. Do not start the next phase until the user clearly approves.

### Commit rules

-   Commit after every successfully completed phase; do not wait until
    all four phases are finished.
-   Use clear commit messages, for example:
    -   `chore(foundation): initialize project structure`
    -   `chore(foundation): define shared contracts`
    -   `feat(dev-a): deliver end-to-end identity and account module`
    -   `feat(dev-a): deliver end-to-end transactions module`
    -   `feat(dev-b): deliver end-to-end analytics module`
    -   `feat(dev-b): deliver end-to-end notifications module`
-   Do not create empty commits.
-   Do not amend, reset, rebase, force-push, or rewrite existing history
    unless the user explicitly authorizes it.
-   Do not push to a remote automatically. A local commit is the
    required action; pushing requires separate permission.
-   Never stage `.env`, secrets, private keys, credentials, user
    financial records, or unrelated files.
-   If checks fail, do not claim the phase is complete and do not create
    a success commit. Fix the issue within the phase scope or report the
    blocker.
-   If Git identity or repository permissions prevent committing, stop
    and explain the exact issue. Do not claim that auto-commit
    succeeded.

### Permission gate wording

At the end of each completed phase, stop and ask:

**"Phase \[number\] is complete and committed as `[commit hash]`. The
checks passed: \[checks\]. Do you approve proceeding to Phase \[next
number\]?"**

For Phase 4, ask whether the user approves handing the completed
foundation to Dev-A and Dev-B / starting their plans. Never assume
permission from silence.

## Shared implementation contract

### Proposed repository layout

``` text
smart-expense-manager/
├── client/                 # Shared platform by Dev-A; feature folders owned by module owner
├── server/                 # Shared platform by Dev-B; feature folders owned by module owner
├── docs/
│   ├── contracts/           # Per-module API and service contracts, maintained by module owner
│   ├── PROJECT_PLAN.md
│   ├── SPEC.md
│   ├── ARCHITECTURE.md
│   ├── TASKS.md
│   ├── foundations.md
│   ├── dev-A.md
│   └── dev-B.md
├── .gitignore
├── .env.example            # Includes safe placeholders for Better Auth settings
├── package.json            # Root scripts only; Foundations ownership
└── README.md
```

### Shared API conventions

-   Financial/business API base URL: `/api/v1`.
-   Better Auth owns the separate `/api/auth/*` authentication base path. Do not create custom `/api/v1/auth/register`, `/login`, `/logout`, or `/me` endpoints.
-   The frontend uses the Better Auth React client for sign-up, sign-in, sign-out, and session state. The server uses `auth.api.getSession({ headers: fromNodeHeaders(req.headers) })` to authenticate private Express routes.
-   The Better Auth handler is mounted in Express 5 at `/api/auth/*splat` before `express.json()`.
-   JSON request and response bodies for the `/api/v1` business API.
-   Resource names are plural where appropriate.
-   Use HTTP status codes consistently.
-   Private endpoints require authentication.
-   The authenticated user ID comes from server-side authentication
    context, never from a client-provided owner ID.
-   Use ISO 8601 dates in API payloads.
-   Represent money as decimal strings in JSON to avoid precision loss.
-   Use a consistent error shape:

``` json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request contains invalid data.",
    "details": []
  }
}
```

-   Use a consistent success shape where useful:

``` json
{
  "data": {},
  "meta": {}
}
```

### Core API contract

Better Auth endpoints are supplied by the Better Auth handler and are
not duplicated in the business API table:

| Authentication concern | Agreed implementation |
|---|---|
| Register | Better Auth React client `authClient.signUp.email(...)` |
| Sign in | Better Auth React client `authClient.signIn.email(...)` |
| Sign out | Better Auth React client `authClient.signOut()` |
| Current session | `authClient.useSession()` / `authClient.getSession()` |
| Server session | `auth.api.getSession(...)` using request headers converted by `fromNodeHeaders` |
| Auth transport | Better Auth handler under `/api/auth/*` |

The versioned business API includes:

| Feature | Endpoint |
|---|---|
| Categories | `/api/v1/categories` |
| Expenses | `/api/v1/expenses` |
| Income | `/api/v1/income` |
| Budgets | `/api/v1/budgets` |
| Analytics | `/api/v1/analytics` |
| Dashboard | `GET /api/v1/dashboard/summary` |
| Notifications | `/api/v1/notifications` |

Each module owner owns the authoritative API and service contract for their module. Dev-A owns Identity, Transactions and Budgets; Dev-B owns Analytics, Notifications and Dashboard. Consumers must use published response fields and must not invent contract details.

## Four foundation phases

## Phase 1 --- Repository and development environment

### Tasks

-   [ ] Inspect the existing repository before changing anything.
-   [ ] Confirm the current branch, Git status, and existing project
    files.
-   [ ] Preserve useful existing code and configuration.
-   [ ] Create or normalize the agreed `client/`, `server/`, and `docs/`
    structure.
-   [ ] Create root `.gitignore` covering dependencies, build output,
    local environment files, logs, coverage, and editor artifacts.
-   [ ] Create `.env.example` with variable names and safe placeholders
    only.
-   [ ] Add root README with project purpose, prerequisites, and initial
    setup outline.
-   [ ] Add root scripts only if needed to run client and server
    consistently.
-   [ ] Confirm both developers can install dependencies using
    documented commands.
-   [ ] Do not implement business features in this phase.

### Acceptance criteria

-   Repository structure is clear and ownership boundaries are
    documented.
-   Existing work is preserved.
-   Secrets and generated files are ignored.
-   Setup instructions are accurate.
-   Client and server directories are ready for their respective owners.

### Verification and commit

-   Inspect `git status` and `git diff`.
-   Verify `.env` and secret files are ignored.
-   Run available install/configuration checks.
-   Commit: `chore(foundation): initialize repository structure`.
-   Stop and ask permission before Phase 2.

## Phase 2 --- Shared conventions and contracts

### Tasks

-   [ ] Confirm naming conventions for files, variables, components,
    routes, and database models.
-   [ ] Confirm API base path and JSON conventions.
-   [ ] Confirm standard success and error response formats.
-   [ ] Confirm Better Auth route base path, client methods, Prisma schema, session lookup, trusted origins, cookie attributes, and CORS/credentials behavior.
-   [ ] Confirm date serialization and timezone policy.
-   [ ] Confirm money representation: decimal strings in API responses
    and Decimal/Numeric in storage.
-   [ ] Confirm pagination and filtering conventions.
-   [ ] Confirm Zod validation/error behavior and Pino redaction policy.
-   [ ] Confirm JavaScript-only file/config conventions and shadcn Radix base (`tsx: false`).
-   [ ] Record the end-to-end module owner matrix in `ARCHITECTURE.md`, `PROJECT_PLAN.md`, `SPEC.md` and `TASKS.md`.
-   [ ] Create `docs/contracts/` and define one authoritative contract file per module.
-   [ ] Agree Dev-A transaction/budget read-service interfaces consumed by Analytics and Dashboard.
-   [ ] Agree Dev-B notification recalculation interface invoked by Transactions and Budgets.
-   [ ] Define router/component registration interfaces so neither owner edits the other owner's feature files.
-   [ ] Record the agreed endpoint list and ownership in `ARCHITECTURE.md` and the module contract files.
-   [ ] Define how Dev-A and Dev-B report a proposed contract change.
-   [ ] Ensure Dev-A and Dev-B can proceed without editing each other's
    code.
-   [ ] Confirm the frontend route-registration interface: Dev-B exports feature routes; Dev-A owns the shared route registry and integrates approved route entries.
-   [ ] Confirm the server router-registration interface: module owners export routers; Dev-B owns the Express composition root and mounts them.
-   [ ] Confirm the migration integrator and the rule that migrations are generated/applied sequentially on the integration branch.

### Acceptance criteria

-   The API contract is sufficiently clear for frontend and backend work
    to proceed independently.
-   Date and money representations are unambiguous.
-   Better Auth's auth transport is clearly separated from `/api/v1`.
-   Authentication behavior, session ownership, and cookie/CORS settings are documented.
-   The project is JavaScript-only and all selected frontend/backend libraries are agreed.
-   Ownership boundaries are understood by both developers.

### Verification and commit

-   Review contract documentation for contradictions.
-   Confirm all listed MVP endpoints have an owner.
-   Commit: `chore(foundation): define shared implementation contracts`.
-   Stop and ask permission before Phase 3.

## Phase 3 --- Integration workflow and quality gates

### Tasks

-   [ ] Define branch naming: `dev-a/<feature>` and `dev-b/<feature>`.
-   [ ] Define the agreed integration branch and merge procedure.
-   [ ] Define pull request / merge review expectations, even if working
    solo.
-   [ ] Define required checks for frontend and backend.
-   [ ] Define how API contract mismatches are reported and resolved.
-   [ ] Define shared test data policy using synthetic data only.
-   [ ] Define environment variable ownership and names.
-   [ ] Confirm no developer pushes automatically.
-   [ ] Document phase commit and permission-gate protocol in this file.
-   [ ] Define how integration conflicts are resolved without
    overwriting work.

### Acceptance criteria

-   Both developers have an unambiguous branch and commit workflow.
-   Each phase has a test and commit gate.
-   Integration and contract changes require coordination.
-   No automatic remote push is configured.

### Verification and commit

-   Review the workflow with both developer plans.
-   Check branch and commit naming consistency.
-   Commit:
    `chore(foundation): establish integration and quality workflow`.
-   Stop and ask permission before Phase 4.

## Phase 4 --- Foundation readiness and handoff

### Tasks

-   [ ] Verify `PROJECT_PLAN.md`, `SPEC.md`, `ARCHITECTURE.md`, and
    `TASKS.md` are present and consistent.
-   [ ] Verify `dev-A.md` and `dev-B.md` assign full UI-to-database ownership for each module.
-   [ ] Verify shared client/server platform files have one named owner.
-   [ ] Verify Prisma model ownership and serialized migration sequencing are explicit.
-   [ ] Verify all cross-module read and notification recalculation interfaces are documented.
-   [ ] Verify both plans have exactly four phases.
-   [ ] Verify each phase has acceptance criteria, checks, a commit, and
    a permission gate.
-   [ ] Verify all shared API assumptions are documented.
-   [ ] Verify no business feature has been duplicated between Dev-A and
    Dev-B.
-   [ ] Verify no developer plan is limited to frontend-only or backend-only delivery.
-   [ ] Prepare a handoff summary with setup commands, branches,
    environment variables, and known decisions.
-   [ ] Do not begin Dev-A or Dev-B feature implementation unless the
    user authorizes it.

### Acceptance criteria

-   Foundation documents are complete.
-   Dev-A and Dev-B can work independently on their assigned end-to-end modules after handoff.
-   Shared contracts and boundaries are clear.
-   No unresolved critical setup blocker remains.

### Verification and commit

-   Perform a final documentation and repository review.
-   Commit: `chore(foundation): complete developer handoff`.
-   Report the commit hash and handoff details.
-   Ask: **"Foundation is complete. Do you approve starting Dev-A Identity & Account and Dev-B Analytics & Reporting, alongside the assigned shared-platform tasks?"**

## Handoff checklist

-   [ ] Foundation Phase 1 committed.
-   [ ] Foundation Phase 2 committed.
-   [ ] Foundation Phase 3 committed.
-   [ ] Foundation Phase 4 committed.
-   [ ] Dev-A end-to-end module ownership confirmed (Identity, Transactions, Budgets).
-   [ ] Dev-B end-to-end module ownership confirmed (Analytics, Notifications, Dashboard).
-   [ ] Shared frontend and backend platform owners confirmed.
-   [ ] Module public interfaces and serialized migration process confirmed.
-   [ ] API contract confirmed.
-   [ ] User approved developer work.
