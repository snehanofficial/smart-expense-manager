# CD05 Agent Instructions

## 1. Project authority

1. Read `foundations.md`, `PROJECT_PLAN.md`, `SPEC.md`, `ARCHITECTURE.md`, `TASKS.md`, and the relevant developer plan before making changes.
2. Treat `SPEC.md` as the product-requirements source of truth; treat `ARCHITECTURE.md` as the technology/architecture source of truth; treat `foundations.md` as the integration-contract source of truth.
3. Follow an explicit user decision over older documentation. When documents conflict, identify the conflict and update the relevant source document; never silently choose an interpretation that changes product scope.
4. Build the MVP first. Do not implement OCR, voice entry, AI advice, prediction, anomaly detection, shared wallets, or other later-release features unless explicitly requested.
5. Inspect the repository, current branch, and `git status` before editing. Preserve unrelated work and existing working code.

## 2. Fixed stack and language rules

- Frontend: React + Vite, JavaScript/JSX, Tailwind CSS, shadcn/ui with **Radix** base, React Router (`createBrowserRouter`), TanStack Query, Axios, React Hook Form, Zod, Sonner, Lucide React, and Recharts.
- Backend: Node.js ES modules, Express 5, Better Auth, Prisma, PostgreSQL, Pino, and `pino-http`.
- Quality: pnpm, Oxlint, Prettier, Vitest, Supertest, and Playwright.
- Use JavaScript only: `.js` and `.jsx`. Do not introduce TypeScript, `.ts`, `.tsx`, `tsconfig`, interfaces, or type-checking steps.
- Do not change the selected stack or add a competing library without explicit approval and a documented reason.
- Check the installed package version and its current official documentation before using version-sensitive APIs. Do not copy examples written for another major version.

## 3. Architecture boundaries

- `client/**`: Dev-A owns frontend implementation. Dev-B must not edit it.
- `server/**`: Dev-B owns backend, database, migrations, and server tests. Dev-A must not edit it.
- `shared/contracts/**`: shared JavaScript/Zod contracts. Changes require coordination and agreement from both developers.
- Root configuration, `AGENTS.md`, design tokens, and shared docs require coordination. Keep changes small and explain why they are needed.
- Better Auth owns registration, sign-in, sign-out, and session lifecycle under `/api/auth/*`. Do not create a parallel `/api/v1/auth/*` system.
- `/api/v1/*` is the financial/business API. Private routes must validate a Better Auth session and derive the owner ID from that session, never from request input.
- Keep route/controller, validation, service/business logic, and Prisma responsibilities separated. Avoid speculative layers and duplicate helpers.

## 4. Frontend engineering rules

- Use one `createBrowserRouter` instance with `RouterProvider`; do not wrap it in another `BrowserRouter`.
- Keep providers centralized and minimal. TanStack Query owns remote/server state; React state owns local view state.
- Use Axios for `/api/v1` only, with `withCredentials: true`. Use the Better Auth React client for authentication.
- Use React Hook Form + `zodResolver` for forms. Client validation improves UX; server validation remains authoritative.
- Prefer existing shadcn/Radix components and their variants over custom replacements. Check `components.json` and installed components before generating UI.
- Use semantic design tokens. No arbitrary colors, inconsistent radii, one-off spacing, emoji icons, decorative gradients, glassmorphism, or placeholder UI presented as finished work.
- Every interaction needs complete states: default, hover, focus-visible, active, disabled, loading, validation error, empty, success, and failure where applicable.
- Meet WCAG 2.2 AA, keyboard access, visible focus, accessible names, reduced motion, responsive layouts, and touch-target requirements.
- Never invent design-token values when `DESIGN.md` or a design specification defines them. Update the canonical tokens, not isolated component overrides.

## 5. Backend, data, and security rules

- Validate environment variables at startup with Zod. Keep secrets in environment variables; never commit `.env` files or credentials.
- Mount the Better Auth Express 5 handler before body-parsing middleware as required by the installed Better Auth integration. Verify the exact current integration instructions.
- Use explicit CORS origin allowlists with credentials, Helmet, request-size limits, and appropriate rate limiting.
- Use Pino structured logs with redaction for passwords, cookies, authorization headers, tokens, secrets, and sensitive financial data. Never log full financial request bodies.
- Persist money as PostgreSQL numeric/Prisma Decimal and serialize API money as decimal strings. Do not calculate financial totals with binary floating-point arithmetic.
- Enforce ownership in every query, including read, update, delete, analytics, and notification operations. Prevent IDOR and mass-assignment vulnerabilities.
- Use database constraints and transactions where needed. Review migration impact before applying destructive changes.
- Define date-only, timestamp, timezone, week-start, and month-boundary rules once and reuse them.
- Return the shared API error/success format. Do not expose stack traces, secrets, SQL details, or internal errors to clients.

## 6. Testing and verification

- Add tests for observable behavior and failure paths, not implementation trivia.
- Frontend: test components and hooks with user-facing queries and interactions; test protected routing, loading/error/empty states, and form validation.
- Backend: test validation, auth/session handling, ownership isolation, CRUD behavior, date boundaries, decimal calculations, and error serialization.
- Use Playwright for critical cross-page journeys. Prefer role/label locators and web-first assertions; avoid fixed sleeps and brittle CSS selectors.
- Run the narrowest relevant tests first, then lint, formatting checks, full tests, and production build as appropriate.
- Never weaken assertions, skip failing tests, suppress lint errors, or claim a check passed when it was not run.
- Verify the rendered UI at mobile and desktop sizes when frontend layout changes. Check console errors, keyboard behavior, and horizontal overflow.

## 7. Skills: discover, load, and apply selectively

Use installed skills as focused references, not as a replacement for reading project docs. Find the installed `SKILL.md` using the actual agent skill directory (`.agents/skills/`, `.claude/skills/`, `.cursor/skills/`, or the active runtime's configured path). Load the full skill only when its trigger matches the task.

| Skill | Use it for |
|---|---|
| `shadcn` (`shadcn-ui/ui`, `.agents/skills/shadcn/`) | shadcn CLI, Radix-base component APIs, composition, theming, and applying `DESIGN.md` (note: translate TSX examples to `.jsx`) |
| `impeccable` (`pbakaus/impeccable`, `.agents/skills/impeccable/`) | New UI direction, critique, layout/typography/color refinement, responsive and accessibility polish |
| `unslop` (`heydamir/unslop`, `.agents/skills/unslop/`) | Audit and improve generic/AI-looking UI while preserving product requirements and existing content |
| `web-design-guidelines` (`vercel-labs/agent-skills`, `.agents/skills/web-design-guidelines/`) | Independent UI/accessibility/UX review after implementation |
| `vercel-react-best-practices` (`vercel-labs/agent-skills`, `.agents/skills/vercel-react-best-practices/`) | React component, rendering, data-fetching, and bundle-performance work (skip Next.js/RSC rules for this Vite SPA) |
| `better-auth-best-practices` (`better-auth/skills`, `.agents/skills/better-auth-best-practices/`) | Better Auth server/client setup, Prisma adapter, sessions, and configuration (use `.js`/ESM, match installed `1.3.x`) |
| `better-auth-security-best-practices` (`better-auth/skills`, `.agents/skills/better-auth-security-best-practices/`) | Auth secrets, cookies, CSRF, trusted origins, rate limits, and session hardening |
| `prisma-orm-setup` (`prisma/skills`, `.agents/skills/prisma-orm-setup/`) | Prisma ORM version-aware setup/connection guidance (project runs **Prisma 6.19.3**; do not copy v7/v8 adapter examples; `prisma-cli` and `prisma-client-api` skipped as v7-only) |
| `prisma-upgrade-v7` (`prisma/skills`, `.agents/skills/prisma-upgrade-v7/`) | Prisma ORM v6 → v7 migration guide (reference only if upgrading from **Prisma 6.19.3**; do not apply v7 patterns while on v6) |
| `prisma-postgres` (`prisma/skills`, `.agents/skills/prisma-postgres/`) | Deprecated compatibility stub pointing to `prisma-postgres-setup` (contains no setup recipes) |
| `find-skills` (`vercel-labs/skills`, `.agents/skills/find-skills/`) | Discover and vet installable agent skills via `npx skills` and `skills.sh` before recommending or installing them |
| `agent-browser` (`vercel-labs/agent-browser`, `.agents/skills/agent-browser/`) | Browser automation CLI stub for UI testing, QA, and screenshots (run `agent-browser skills get core` before using CLI commands) |
| `ui-ux-engineering` (manual, `.agents/skills/ui-ux-engineering/`) | End-to-end UI/UX engineering, IA, interaction selection, WCAG 2.2 AA, and task-based usability verification (follow as the final UI/UX check) |
| `zod` (`pproenca/dot-skills`, `.agents/skills/zod/`) | Zod schema definition, parsing, error handling, and composition (skip TypeScript-only `z.infer` patterns; project is JS-only and runs **Zod `^3.25.76`**) |
| TanStack Query guidance | Installed `@tanstack/react-query` (`^5.90.2`) does not ship TanStack Intent skills; do not enable transitive `@reduxjs/toolkit` Intent skills (Redux is forbidden) |

When relevant, read the skill's linked references and scripts before executing them. Prefer official maintainer skills and version-matched library guidance. Do not install every skill in a repository, use deprecated skills, or trust a skill merely because it exists in the registry. Do not bypass skill security audits. Do not run a skill's destructive or networked scripts without understanding their effects.

If a skill conflicts with this file, the approved design spec, the installed package's official documentation, or the user's explicit decisions, follow the project source of truth and report the conflict. Do not load several overlapping design skills for the same change: choose `impeccable` for directed design work, `unslop` for cleanup of visibly generic UI, and `web-design-guidelines` for the final independent audit; run `ui-ux-engineering` last for end-to-end UI/UX and task-based usability verification when requested.

## 8. Workflow and delivery

1. State the scope and files you intend to change for substantial tasks.
2. Inspect nearby code and reuse established patterns before adding abstractions.
3. Implement the smallest complete change that satisfies the acceptance criteria.
4. Update tests and documentation alongside behavior changes.
5. Review the complete diff for ownership violations, regressions, secrets, generated clutter, and unrelated edits.
6. Stage only intended files. Never push automatically.
7. Commit only when the current phase's checks pass and repository instructions authorize the commit.
8. Report changed files, checks actually run, commit hash if created, and any unresolved limitation.
9. Stop at the phase boundary and request approval when the developer plan requires a permission gate.

## 9. Financial product-specific rules

- Use realistic synthetic data only; never use real personal financial records in tests, fixtures, screenshots, or logs.
- Make amounts, currency, transaction dates, selected periods, and budget thresholds explicit in the UI.
- Keep totals consistent across dashboard, history, budgets, and analytics by consuming the same backend definitions.
- Distinguish balance/savings calculations from a bank account balance. Do not imply bank/UPI integrations that are out of MVP scope.
- Destructive transaction actions require confirmation. Prevent duplicate submissions and communicate API failures clearly.
