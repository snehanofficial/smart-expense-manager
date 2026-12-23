# Smart Personal Expense and Budget Management System

A responsive personal expense, income, budget, analytics, and in-app alert application built with React, Vite, Tailwind CSS, shadcn/ui (Radix), Express 5, Better Auth, Prisma, and PostgreSQL.

This repository is JavaScript and JSX only (`.js` / `.jsx`). TypeScript is not used.

## Workspace layout

- `client/` (`@smart-expense-manager/client`): React + Vite frontend (owned by **Dev-A**).
- `server/` (`@smart-expense-manager/server`): Express 5 + Prisma + Better Auth backend (owned by **Dev-B**).
- `shared/contracts/` (`@smart-expense-manager/contracts`): Shared Zod schemas and API constants (Foundation-owned).
- `docs/`: Architecture, specifications, API contract, design system usage guide, and developer handoff.
- `DESIGN.md`: Authoritative **Ledgerline Dark Finance** design tokens.

## Prerequisites

- Node.js `>= 22`
- pnpm `>= 10`
- PostgreSQL `>= 14`

## Local setup

1. Install dependencies from the repository root:

   ```bash
   pnpm install
   ```

2. Create local environment files from the templates:

   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

   Update `DATABASE_URL` and generate a strong `BETTER_AUTH_SECRET` (at least 32 characters) in `server/.env`.

3. Prepare the database (requires a running PostgreSQL database matching `DATABASE_URL`):

   ```bash
   pnpm db:generate
   pnpm db:validate
   pnpm db:migrate
   pnpm db:seed
   ```

4. Start both applications concurrently:

   ```bash
   pnpm dev
   ```

   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:4000`
   - Health check: `http://localhost:4000/health`
   - Better Auth routes: `http://localhost:4000/api/auth/*`
   - Versioned business API: `http://localhost:4000/api/v1`

## Common scripts

| Command             | Purpose                                    |
| ------------------- | ------------------------------------------ |
| `pnpm dev`          | Run client and server concurrently         |
| `pnpm dev:client`   | Run only the frontend dev server           |
| `pnpm dev:server`   | Run only the backend dev server            |
| `pnpm build`        | Build the frontend production bundle       |
| `pnpm lint`         | Run Oxlint across the workspace            |
| `pnpm format`       | Format files with Prettier                 |
| `pnpm format:check` | Check formatting without writing           |
| `pnpm test`         | Run contracts, server, and client tests    |
| `pnpm db:generate`  | Generate Prisma Client                     |
| `pnpm db:validate`  | Validate `server/prisma/schema.prisma`     |
| `pnpm db:migrate`   | Run Prisma development migrations          |
| `pnpm db:seed`      | Seed default expense and income categories |

## Documentation

- [docs/API_CONTRACT.md](docs/API_CONTRACT.md) — Shared HTTP and JSON contract
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) — Component usage rules for Ledgerline Dark Finance
- [docs/FOUNDATION_HANDOFF.md](docs/FOUNDATION_HANDOFF.md) — Handoff guide, worktree setup, and next tasks
- [AGENTS.md](AGENTS.md) — Ownership rules and integration workflow
