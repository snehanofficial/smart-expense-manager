# server/AGENTS.md — Dev-B (Backend) Instructions

Owner: **Dev-B**  
Allowed directory: `server/**`

Do not modify `client/**`, root configs, or `shared/contracts/**` without coordination.

## Stack & conventions

- Node.js + Express 5 + JavaScript ES modules (`"type": "module"`, `.js` only).
- Authentication: Better Auth + Prisma adapter mounted at `/api/auth/*splat` via `toNodeHandler(auth)` **before** `express.json()`.
- Session lookup: `auth.api.getSession({ headers: fromNodeHeaders(req.headers) })` via `src/middleware/require-session.js`.
- Database: Prisma ORM + PostgreSQL (`prisma/schema.prisma`).
- Validation: Zod middleware (`src/middleware/validate.js`) using schemas from `@smart-expense-manager/contracts`.
- Logging: Pino + `pino-http` (`src/config/logger.js`) with redaction enabled. Never log passwords, cookies, tokens, auth headers, secrets, or full financial payloads.
- Security: Helmet, explicit CORS allowlist with `credentials: true`, rate limiting, and centralized error handling that hides stack traces in production.

## Architecture layering

`Route -> requireSession -> validate -> Controller -> Service -> Prisma`

- Derive `userId` only from `req.user.id` (from validated Better Auth session).
- Persist money as `Decimal(14, 2)` and serialize as decimal strings.
- Enforce ownership on every private read, update, and delete.
- On expense create/update/delete, recalculate affected budget summaries and evaluate alert thresholds with deduplication.

## Required quality checks before commit

```bash
pnpm --filter @smart-expense-manager/server db:validate
pnpm --filter @smart-expense-manager/server test
pnpm lint
pnpm format:check
```
