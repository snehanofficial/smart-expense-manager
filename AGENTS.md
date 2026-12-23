# AGENTS.md — Repository Routing and Ownership Rules

This repository implements **Smart Personal Expense and Budget Management System** using a fixed JavaScript-only stack.

## Authoritative references

- Design direction (UI work): [DESIGN.md](DESIGN.md) (**Ledgerline Dark Finance** — dark-only workspace).
- Component usage rules: [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).
- Shared API contract: [docs/API_CONTRACT.md](docs/API_CONTRACT.md).
- Shared Zod contracts: `shared/contracts/` (`@smart-expense-manager/contracts`).
- Foundation handoff: [docs/FOUNDATION_HANDOFF.md](docs/FOUNDATION_HANDOFF.md).

For UI work, read `DESIGN.md` for direction and `docs/DESIGN_SYSTEM.md` for component conventions, and apply the anti-slop filter during implementation.

## Strict ownership boundaries

| Area              | Owner           | Allowed paths                                                           |
| ----------------- | --------------- | ----------------------------------------------------------------------- |
| Frontend          | **Dev-A**       | `client/**` only                                                        |
| Backend           | **Dev-B**       | `server/**` only                                                        |
| Shared foundation | **Foundations** | Root config, `shared/contracts/**`, `docs/**`, `AGENTS.md`, `DESIGN.md` |

- Dev-A must **never** edit `server/**`, Prisma schema, or migrations.
- Dev-B must **never** edit `client/**`.
- Neither developer may unilaterally modify `shared/contracts/**` or `docs/API_CONTRACT.md`. Propose contract changes first, obtain agreement, and apply in a coordinated commit.

## Non-negotiable technical rules

1. **JavaScript and JSX only** (`.js` / `.jsx`). No `.ts`, `.tsx`, `tsconfig.json`, or TypeScript tooling.
2. **Backend ES modules** (`"type": "module"`). Express 5 + Better Auth + Prisma adapter + PostgreSQL.
3. **Authentication ownership**: Better Auth owns `/api/auth/*` (`toNodeHandler(auth)` mounted at `/api/auth/*splat` before `express.json()`). Never create custom `/api/v1/auth/*` endpoints or store session tokens in `localStorage`.
4. **Money handling**: Persist as PostgreSQL `Decimal(14, 2)`. Serialize as decimal strings in JSON. Never use binary floating-point arithmetic for financial aggregation.
5. **Dates & timezone**: Default timezone `Asia/Kolkata`, week starts Monday (`1`), date-only strings `YYYY-MM-DD`, month keys `YYYY-MM`, timestamps ISO 8601.
6. **UI stack**: Tailwind CSS + shadcn/ui with **Radix** base (`"tsx": false`). Do not introduce Base UI, Redux, or Zustand.
7. **Secrets & data**: Keep secrets in `.env` files (never committed). Use synthetic data only for development and tests.

## Git workflow and worktrees

Integration branch: `main`. Each developer branches from the completed foundation commit:

- Dev-A branch pattern: `dev-a/<feature>` (e.g. `dev-a/mvp`)
- Dev-B branch pattern: `dev-b/<feature>` (e.g. `dev-b/mvp`)

Recommended concurrent worktrees:

```bash
git worktree add ../sem-dev-a -b dev-a/mvp HEAD
git worktree add ../sem-dev-b -b dev-b/mvp HEAD
```

Commit rules:

- Use conventional commits (e.g. `feat(dev-a): ...`, `feat(dev-b): ...`, `chore(foundation): ...`).
- Run `pnpm lint`, `pnpm format:check`, `pnpm test`, and `pnpm build` (for frontend changes) before committing.
- Never push, force-push, amend, or rewrite history automatically without explicit user approval.
- Resolve merge conflicts by preserving both developers' changes inside their ownership boundaries; never overwrite another developer's files.
