# client/AGENTS.md — Dev-A (Frontend) Instructions

Owner: **Dev-A**  
Allowed directory: `client/**`

Do not modify `server/**`, Prisma schema/migrations, root configs, or `shared/contracts/**` without coordination.

## Stack & conventions

- React + Vite (JavaScript/JSX only; no TypeScript).
- Tailwind CSS + shadcn/ui initialized with **Radix** base (`components.json` has `"tsx": false`).
- Routing: React Router using `createBrowserRouter` + `RouterProvider` (single instance created outside render).
- Server state: TanStack Query (`src/lib/query-client.js`).
- Business API client: Axios (`src/lib/api-client.js`, `withCredentials: true`).
- Auth client: Better Auth React client (`src/lib/auth-client.js`). Do not call `/api/auth/*` through Axios.
- Forms: React Hook Form + Zod (`@hookform/resolvers/zod`) reusing schemas from `@smart-expense-manager/contracts`.
- Toasts: Sonner for transient feedback only; persistent budget threshold alerts belong in `/notifications`.
- Design system: Follow `../DESIGN.md` (**Ledgerline Dark Finance**) and `../docs/DESIGN_SYSTEM.md`. Dark-only workspace; Inter font; tabular numerals for financial values; semantic colors never used alone.

## Required quality checks before commit

```bash
pnpm --filter @smart-expense-manager/client build
pnpm --filter @smart-expense-manager/client test
pnpm lint
pnpm format:check
```

## Contract & state rules

- Consume only endpoints and response fields documented in `../docs/API_CONTRACT.md`.
- Every data view must handle loading (skeleton), empty, error (with retry), and populated states.
- Use synthetic data only. Do not invent fake metrics or testimonials.
