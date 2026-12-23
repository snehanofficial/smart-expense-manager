# Foundation Handoff

Status: **Foundation Phases 1–4 complete**  
Integration branch: `main`  
JavaScript-only workspace (`.js` / `.jsx`; no TypeScript).

This document hands off the completed development foundation so **Dev-A** (frontend) and **Dev-B** (backend) can start feature development immediately and independently from the same commit.

---

## 1. Completed foundation phases

1. **Phase 1 — Repository and development environment** (`chore(foundation): initialize repository structure`, commit `9c3a47b`)
   - pnpm workspace (`pnpm-workspace.yaml`), root `package.json`, `.gitignore`, `.env.example`, `.oxlintrc.json`, `.prettierrc`, `.prettierignore`, `README.md`, and `client/` / `server/` / `shared/contracts/` layout.
2. **Phase 2 — Shared conventions and contracts** (`chore(foundation): define shared implementation contracts`, commit `14b7ef9`)
   - `@smart-expense-manager/contracts` shared Zod schemas and constants, `docs/API_CONTRACT.md`, and `docs/DESIGN_SYSTEM.md`.
3. **Phase 3 — Integration workflow and quality gates** (`chore(foundation): establish integration and quality workflow`, commit `679b776`)
   - `AGENTS.md`, `client/AGENTS.md`, `server/AGENTS.md`, branch/worktree strategy, and contract change protocol.
4. **Phase 4 — Foundation readiness and handoff** (this commit)
   - Complete backend Express 5 + Better Auth + Prisma foundation (`server/`).
   - Complete frontend React + Vite + Tailwind v4 + shadcn/ui (Radix) + Ledgerline Dark Finance + React Router (`createBrowserRouter`) + AppShell + TanStack Query + Axios + Better Auth client foundation (`client/`).
   - Baseline tests, lint, format, build, and Prisma validation passing.

---

## 2. Final repository tree

```text
smart-expense-tracker/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── layouts/            # AppShell, AuthLayout re-exports
│   │   │   ├── providers/          # AppProviders (QueryClient, Tooltip, Sonner)
│   │   │   └── router/             # createBrowserRouter, RequireAuth, RequireGuest, errors, tests
│   │   ├── components/
│   │   │   ├── ui/                 # 25 Radix-based shadcn/ui .jsx components
│   │   │   ├── common/             # PageHeader, PageContainer, Loading/Empty/ErrorState, ConfirmDialog, SectionHeading
│   │   │   └── layout/             # AppShell, AppSidebar, AppHeader, MobileNavigation, UserMenu, AuthLayout
│   │   ├── features/
│   │   │   ├── auth/               # Minimal working SignInPage & SignUpPage (Better Auth + RHF + Zod)
│   │   │   ├── dashboard/          # DashboardPage placeholder
│   │   │   ├── expenses/           # ExpensesPage placeholder
│   │   │   ├── income/             # IncomePage placeholder
│   │   │   ├── budgets/            # BudgetsPage placeholder
│   │   │   ├── analytics/          # AnalyticsPage placeholder
│   │   │   ├── notifications/      # NotificationsPage placeholder
│   │   │   └── settings/           # SettingsPage placeholder
│   │   ├── hooks/
│   │   ├── lib/                    # api-client.js, auth-client.js, query-client.js, utils.js
│   │   ├── services/
│   │   ├── styles/                 # tokens.css, globals.css (Ledgerline Dark Finance)
│   │   ├── test/                   # setup.js (jsdom + Request AbortSignal alignment)
│   │   └── main.jsx
│   ├── AGENTS.md
│   ├── components.json             # tsx: false, base: radix
│   ├── index.html
│   ├── jsconfig.json
│   ├── package.json
│   ├── vite.config.js
│   └── .env.example
├── server/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma           # Better Auth + domain models (Decimal(14, 2))
│   │   └── seed.js                 # Idempotent default expense/income category seed
│   ├── src/
│   │   ├── config/                 # env.js (Zod), logger.js (Pino + redaction)
│   │   ├── lib/                    # auth.js (Better Auth + Prisma adapter), prisma.js
│   │   ├── middleware/             # require-session, validate, rate-limit, error-handler, not-found
│   │   ├── modules/
│   │   ├── routes/                 # index.js (/api/v1 router + /session-check smoke route)
│   │   ├── utils/                  # app-error.js
│   │   ├── app.js                  # Express 5 app factory (Supertest-friendly)
│   │   └── server.js               # Listener + graceful shutdown
│   ├── tests/                      # app.test.js (Vitest + Supertest)
│   ├── AGENTS.md
│   ├── package.json
│   └── .env.example
├── shared/
│   └── contracts/
│       ├── src/
│       │   ├── constants/index.js
│       │   ├── schemas/            # common, categories, expenses, income, budgets, analytics, notifications
│       │   ├── contracts.test.js
│       │   └── index.js
│       └── package.json
├── docs/
│   ├── API_CONTRACT.md
│   ├── DESIGN_SYSTEM.md
│   ├── FOUNDATION_HANDOFF.md
│   └── (existing project docs preserved)
├── AGENTS.md
├── DESIGN.md                       # Authoritative Ledgerline Dark Finance tokens
├── .env.example
├── .gitignore
├── .oxlintrc.json
├── .prettierrc
├── .prettierignore
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
└── README.md
```

---

## 3. Technology stack and key versions

- **Runtime & workspace**: Node.js `v22.22.1`, pnpm `12.18.0`
- **Frontend (`client/`)**: React `19.x`, Vite `7.3.8`, Tailwind CSS `4.1.x` (`@tailwindcss/vite`), Radix UI primitives (shadcn/ui `tsx: false`), React Router DOM `7.x`, TanStack Query `5.x`, Axios `1.x`, React Hook Form `7.x` + `@hookform/resolvers`, Zod `3.25.x`, Sonner `2.x`, Lucide React `0.544.x`, Recharts `3.x`, `@fontsource/inter`, Better Auth client, `date-fns` + `date-fns-tz`, Vitest `3.2.7`, Testing Library, Playwright `1.56.x`
- **Backend (`server/`)**: Express `5.1.x`, Better Auth (Prisma adapter), Prisma `6.19.3` + PostgreSQL, Pino `9.x` + `pino-http` `10.x`, Helmet `8.x`, CORS `2.8.x`, `express-rate-limit` `8.x`, Zod `3.25.x`, `date-fns` + `date-fns-tz`, `dotenv`, Vitest `3.2.7`, Supertest `7.x`
- **Quality**: Oxlint `1.99.0`, Prettier `3.10.3`

---

## 4. Setup and run commands

### Root

```bash
pnpm install
pnpm dev            # starts client (5173) and server (4000) concurrently
pnpm build          # builds client production bundle
pnpm lint           # Oxlint
pnpm format:check   # Prettier check
pnpm test           # contracts + server + client tests
```

### Client (Dev-A)

```bash
cp client/.env.example client/.env
pnpm dev:client
pnpm --filter @smart-expense-manager/client build
pnpm --filter @smart-expense-manager/client test
```

### Server (Dev-B)

```bash
cp server/.env.example server/.env
# Edit DATABASE_URL and set BETTER_AUTH_SECRET (>= 32 chars)
pnpm db:generate
pnpm db:validate
pnpm db:migrate
pnpm db:seed
pnpm dev:server
pnpm --filter @smart-expense-manager/server test
```

---

## 5. Environment variables

- `server/.env` (template: `server/.env.example`):
  - `NODE_ENV`, `PORT`, `LOG_LEVEL`, `APP_TIMEZONE` (`Asia/Kolkata`), `DEFAULT_CURRENCY` (`INR`)
  - `DATABASE_URL` (PostgreSQL URL)
  - `BETTER_AUTH_SECRET` (min 32 chars, required — startup fails loudly if missing)
  - `BETTER_AUTH_URL` (`http://localhost:4000`)
  - `CLIENT_ORIGIN` (comma-separated CORS allowlist)
  - `TRUSTED_ORIGINS` (comma-separated Better Auth trusted origins)
- `client/.env` (template: `client/.env.example`):
  - `VITE_API_BASE_URL` (`http://localhost:4000`)

---

## 6. Architecture highlights

- **Better Auth boundary**: Mounted at `/api/auth/*splat` via `toNodeHandler(auth)` **before** `express.json()`. Client uses `client/src/lib/auth-client.js`. Session checks on `/api/v1` use `requireSession` (`auth.api.getSession({ headers: fromNodeHeaders(req.headers) })`).
- **Router & AppShell**: Single `createBrowserRouter` instance rendered through `<RouterProvider router={router} />`. Public routes under `RequireGuest` (`/auth/sign-in`, `/auth/sign-up`); authenticated routes under `RequireAuth` + `AppShell` (`/`, `/dashboard`, `/expenses`, `/income`, `/budgets`, `/analytics`, `/notifications`, `/settings`); fallback not-found route and `RouteErrorBoundary`.
- **Design system**: Authoritative tokens in [DESIGN.md](../DESIGN.md), implemented in `client/src/styles/tokens.css` and `client/src/styles/globals.css`, usage rules in [docs/DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md). Dark-only workspace with Inter bundled locally via `@fontsource/inter`.
- **Shared API contract**: [docs/API_CONTRACT.md](./API_CONTRACT.md) and `@smart-expense-manager/contracts` (`shared/contracts/`).
- **Ownership rules**: [AGENTS.md](../AGENTS.md), [client/AGENTS.md](../client/AGENTS.md), [server/AGENTS.md](../server/AGENTS.md).

---

## 7. Independent developer worktrees

Both developers branch from the completed foundation commit on `main`:

```bash
git worktree add ../sem-dev-a -b dev-a/mvp HEAD
git worktree add ../sem-dev-b -b dev-b/mvp HEAD
```

---

## 8. Verification results

| Check | Result |
| --- | --- |
| `pnpm install` (with approved Prisma/esbuild builds) | Passed |
| `pnpm db:generate` | Passed (Prisma Client `v6.19.3`) |
| `pnpm db:validate` | Passed (`prisma/schema.prisma` is valid) |
| `pnpm lint` (Oxlint) | Passed (0 warnings, 0 errors, 67 files) |
| `pnpm format:check` (Prettier) | Passed |
| `pnpm test:contracts` (Vitest) | Passed (5/5 tests) |
| `pnpm test:server` (Vitest + Supertest) | Passed (8/8 tests) |
| `pnpm test:client` (Vitest + Testing Library) | Passed (6/6 tests) |
| `pnpm build` (Vite production build) | Passed (`dist/` built in 5.47s) |
| TypeScript file scan (`.ts`, `.tsx`, `tsconfig*.json`) | Passed (0 files found) |
| Secret file ignore check (`.env`, `client/.env`, `server/.env`) | Passed (all ignored) |

---

## 9. Known limitations / blockers

- **PostgreSQL database migration not executed yet**: Local PostgreSQL service is accepting connections on `localhost:5432`, but no local role/database matching `DATABASE_URL` (`postgres` or `snehan`) was accessible without a password during this run. Once `server/.env` has valid `DATABASE_URL` credentials and the target database exists, run:
  ```bash
  pnpm db:migrate
  pnpm db:seed
  ```
- **Better Auth CLI schema generation**: Models in `server/prisma/schema.prisma` follow the Better Auth `User`/`Session`/`Account`/`Verification` Prisma schema (`currency` and `timezone` added as optional additional fields). After database credentials are configured, Dev-B may cross-check with `pnpm --filter @smart-expense-manager/server exec npx @better-auth/cli generate` if desired before the initial migration.
- **Bundle chunk warning**: Vite production build emits a standard warning that the main chunk is ~685 kB minified. Route-level lazy loading (`lazy()` / `React.lazy`) can be added during Dev-A feature work.

---

## 10. Exact first tasks for Dev-A and Dev-B

- **Dev-A (`client/**`)**:
  1. Copy `client/.env.example` to `client/.env`.
  2. Begin `docs/dev-A.md` Phase 1/2: refine auth flows against a running backend and implement `services/` + TanStack Query hooks for categories, expenses, income, budgets, analytics, dashboard, and notifications using `@smart-expense-manager/contracts`.
- **Dev-B (`server/**`)**:
  1. Copy `server/.env.example` to `server/.env` with valid PostgreSQL credentials and a strong `BETTER_AUTH_SECRET`.
  2. Create the database, run `pnpm db:migrate && pnpm db:seed`, and verify `GET /health` + `/api/auth/*` end-to-end.
  3. Begin `docs/dev-B.md`: implement `server/src/modules/` for categories, expenses, income, budgets, analytics, dashboard summary, and notifications (with Decimal-safe aggregation and deduplicated budget threshold alerts).
