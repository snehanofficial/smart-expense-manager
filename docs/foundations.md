# Foundations and Integration Plan

## Purpose

This document defines the shared foundation for Smart Personal
Expense and Budget Management System. It is the source of truth for
repository conventions, architecture boundaries, shared contracts,
integration rules, and the four foundation phases.

The work in this file must be completed before Dev-A and Dev-B begin
their feature phases. Dev-A and Dev-B have separate ownership areas so
their tasks can be developed independently after the foundation is
ready.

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

  -----------------------------------------------------------------------
  Area                    Owner                   Files / responsibility
  ----------------------- ----------------------- -----------------------
  Shared project          Foundations             Root configuration,
  foundation                                      documentation,
                                                  repository conventions,
                                                  shared contracts,
                                                  integration policy

  Frontend                Dev-A                   `client/**` only

  Backend                 Dev-B                   `server/**` only

  Cross-boundary changes  Both developers,        API contract changes
                          coordinated             require agreement;
                                                  Foundations resolves
                                                  conflicts
  -----------------------------------------------------------------------

### Strict boundaries

-   Dev-A must not edit `server/**` or Prisma schema/migrations.
-   Dev-B must not edit `client/**`.
-   Neither developer may edit the other developer's feature files.
-   Shared contract changes must be proposed first and agreed by both
    developers.
-   If a task appears to require editing another owner's files, stop and
    report the dependency instead of making the change.
-   Each developer must work on a separate branch created from the
    agreed integration branch.

## Git and phase-gate protocol

This protocol applies to all four phases in this file and all four
phases in `dev-A.md` and `dev-B.md`.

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
    -   `feat(dev-a): implement authentication and app shell`
    -   `feat(dev-b): implement authentication and database foundation`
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
expense-manager/
├── client/                 # Dev-A ownership; React/Vite JavaScript only
├── server/                 # Dev-B ownership; Express 5 JavaScript ES modules
├── docs/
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
| Expenses | `/api/v1/expenses` |
| Income | `/api/v1/income` |
| Budgets | `/api/v1/budgets` |
| Analytics | `/api/v1/analytics` |
| Dashboard | `GET /api/v1/dashboard/summary` |
| Notifications | `/api/v1/notifications` |

Dev-B owns the authoritative business API documentation. Dev-A must
consume the published contract and must not invent response fields.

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
-   [ ] Record the agreed endpoint list and ownership in
    `ARCHITECTURE.md` or a shared API contract document.
-   [ ] Define how Dev-A and Dev-B report a proposed contract change.
-   [ ] Ensure Dev-A and Dev-B can proceed without editing each other's
    code.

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
-   [ ] Verify `dev-A.md` and `dev-B.md` respect the ownership
    boundaries.
-   [ ] Verify both plans have exactly four phases.
-   [ ] Verify each phase has acceptance criteria, checks, a commit, and
    a permission gate.
-   [ ] Verify all shared API assumptions are documented.
-   [ ] Verify no business feature has been duplicated between Dev-A and
    Dev-B.
-   [ ] Prepare a handoff summary with setup commands, branches,
    environment variables, and known decisions.
-   [ ] Do not begin Dev-A or Dev-B feature implementation unless the
    user authorizes it.

### Acceptance criteria

-   Foundation documents are complete.
-   Dev-A and Dev-B can work independently after handoff.
-   Shared contracts and boundaries are clear.
-   No unresolved critical setup blocker remains.

### Verification and commit

-   Perform a final documentation and repository review.
-   Commit: `chore(foundation): complete developer handoff`.
-   Report the commit hash and handoff details.
-   Ask: **"Foundation is complete. Do you approve starting Dev-A Phase
    1 and Dev-B Phase 1?"**

## Handoff checklist

-   [ ] Foundation Phase 1 committed.
-   [ ] Foundation Phase 2 committed.
-   [ ] Foundation Phase 3 committed.
-   [ ] Foundation Phase 4 committed.
-   [ ] Dev-A ownership confirmed.
-   [ ] Dev-B ownership confirmed.
-   [ ] API contract confirmed.
-   [ ] User approved developer work.
