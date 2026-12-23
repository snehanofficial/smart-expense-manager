# CD05 Offline Readiness Audit

**Date:** 2026-12-23  
**Application:** Ledgerline — Smart Personal Expense and Budget Management System (CD05)  
**Baseline commit:** `5bf1305` (`feat(notifications): add SMTP email delivery via nodemailer and user preferences`)

---

## 1. Executive Summary

Prior to this conversion, Ledgerline was a strictly online React + Vite SPA backed by Express 5, Better Auth, Prisma, and PostgreSQL. It had:

- No web app manifest, icons, or service worker.
- No IndexedDB or local domain database.
- No offline mutation queue (outbox), idempotency key handling, or conflict resolution.
- Auth gating (`RequireAuth`) that blocked all application routes whenever `useSession()` failed with a network error.
- Multiple views (`BudgetsPage`, `DashboardPage`, `AnalyticsPage`, `NotificationsPage`, `SavingsGoalsPage`) that replaced entire page content with full-page loading states whenever a month, period, filter, or page changed.

Baseline verification passed:
- `shared/contracts`: 6/6 Vitest tests passing.
- `client`: 10/10 Vitest test files passing.
- `client` production build: succeeded (`index-Dccg8z3Z.js` ~950 kB, charting chunks lazy-loaded).

---

## 2. Existing Online Dependencies & Gaps

### 2.1 API Queries (All previously network-dependent)

| Feature | Hook / File | Endpoint | Prior Offline Behavior | Prior Filter-Refresh Behavior |
|---|---|---|---|---|
| Session | `useSession` (`lib/auth-client.js`) | `GET /api/auth/get-session` | Blocked route in `RequireAuth` with error screen | N/A |
| Account profile | `useAccountProfile` (`features/auth/use-account.js`) | `GET /api/v1/account` | Fell back to `session.user` if available; blocked if no session | N/A |
| Categories | `useCategories` (`features/transactions/use-transactions.js`) | `GET /api/v1/categories` | Failed; dropdowns empty | 5m `staleTime` |
| Expenses | `useExpenses` (`features/transactions/use-transactions.js`) | `GET /api/v1/expenses` | Failed; list replaced by `ErrorState` | Used `keepPreviousData` + `isPending` (good) |
| Income | `useIncome` (`features/transactions/use-transactions.js`) | `GET /api/v1/income` | Failed; list replaced by `ErrorState` | Used `keepPreviousData` + `isPending` (good) |
| Budgets | `useBudgetSummary` (`features/budgets/use-budgets.js`) | `GET /api/v1/budgets?month=YYYY-MM` | Failed; full-page `ErrorState` | No `keepPreviousData`; replaced entire page with skeleton |
| Dashboard | `useDashboardSummary` (`features/dashboard/useDashboardSummary.js`) | `GET /api/v1/dashboard/summary?month=YYYY-MM` | Failed; full-page `ErrorState` | Used `isLoading` + no `keepPreviousData`; hid entire page |
| Analytics | `useExpenseAnalytics` (`features/analytics/useExpenseAnalytics.js`) | `GET /api/v1/analytics/expenses` | Failed; full-page `ErrorState` | Used `isLoading` + no `keepPreviousData`; hid entire page |
| Notifications | `useNotifications` (`features/notifications/useNotifications.js`) | `GET /api/v1/notifications` | Failed; full-page `ErrorState` | Used `isLoading` + no `keepPreviousData`; hid entire page |
| Savings goals | `useSavingsGoals` (`features/savings-goals/use-savings-goals.js`) | `GET /api/v1/savings-goals` | Failed; full-page `ErrorState` | Used `isLoading` + no `keepPreviousData`; hid entire page |

### 2.2 API Mutations (All previously online-only)

| Feature | Mutation | Endpoint | Offline Need |
|---|---|---|---|
| Expenses | Create / Update / Delete | `POST/PATCH/DELETE /api/v1/expenses` | Full offline CRUD via outbox + idempotency |
| Income | Create / Update / Delete | `POST/PATCH/DELETE /api/v1/income` | Full offline CRUD via outbox + idempotency |
| Budgets | Upsert monthly / Upsert category / Delete category | `PUT/DELETE /api/v1/budgets/:month...` | Full offline upsert/delete via outbox |
| Notifications | Mark read / Mark all read | `PATCH /api/v1/notifications/:id/read`, `POST .../read-all` | Local update + deferred sync |
| Account preferences | Update profile/currency/timezone/email toggle | `PATCH /api/v1/account` | Read cached; edits require online confirmation or queued sync |
| Savings goals | Create / Update / Status / Delete / Contributions | `/api/v1/savings-goals...` | Read cached offline; mutations deferred / online-first unless queued |
| Better Auth | Sign in, Sign up, Sign out, password changes | `/api/auth/*` | Network-only (first-time auth requires network) |

---

## 3. Feature-Level Offline Capability Matrix

| Feature | Offline Requirement | Data Source | Local Calculation | Status Target |
|---|---|---|---|---|
| Application shell | Load offline after first successful online visit | Service Worker precache | N/A | Full offline |
| Authentication | Safe offline access for previously authorized trusted device | IndexedDB `accounts` metadata (no passwords/tokens) | N/A | Safe local fallback; first login online-only |
| Account settings | Read cached preferences; edit online-only (or clearly indicate network required) | IndexedDB `accounts` | N/A | Read offline; edits online-only |
| Categories | Read cached expense & income categories | IndexedDB `categories` | N/A | Full offline read |
| Expenses | Read, filter, search, sort, paginate, create, edit, delete | IndexedDB `expenses` + `outbox` | BigInt minor-unit totals | Full offline CRUD |
| Income | Read, filter, search, sort, paginate, create, edit, delete | IndexedDB `income` + `outbox` | BigInt minor-unit totals | Full offline CRUD |
| Budgets | Read monthly/category budgets, set/edit overall & category allocations, delete allocations | IndexedDB `monthlyBudgets`, `categoryBudgets`, `expenses` + `outbox` | Utilization, remaining, status via BigInt | Full offline CRUD |
| Dashboard | Income, expense, balance, savings, budget progress, category breakdown, recent activity, latest alerts | Derived from IndexedDB repositories | All figures via BigInt | Full offline read (with data-range badge) |
| Analytics | Weekly/monthly spending totals, category breakdown, daily average, trend chart | Derived from IndexedDB `expenses` + `categories` | All figures via BigInt | Full offline read (with data-range badge) |
| Notifications | Read cached alerts; evaluate 80%/90%/100% budget thresholds locally with `dedupeKey`; mark read | IndexedDB `notifications` + local budget snapshot | Threshold evaluation | Full offline read & local alert generation |
| Savings goals | Read cached goals | IndexedDB `savingsGoals` | Progress from cached payload | Read cached offline; writes online-only |
| Navigation | All routes load and stay usable offline | React Router SPA fallback + SW | N/A | Full offline |
| Synchronization | Push outbox + pull remote changes + conflict detection + cross-tab lock | Sync engine + Axios + Express | N/A | Full offline-to-online reconciliation |
| Exports | Export locally cached transactions/budgets to CSV | IndexedDB repositories | Pure client-side CSV | Offline-capable |

---

## 4. Missing API Capabilities Identified

1. **Idempotency keys on financial writes**: `POST /api/v1/expenses` and `POST /api/v1/income` did not accept or persist an `Idempotency-Key` header. A lost response on retry could create duplicate financial records.
2. **CORS allowed headers**: `server/src/app.js` only allowed `Content-Type` and `Authorization`; it must also allow `Idempotency-Key`.
3. **Pull sync & deletion propagation**: Existing list endpoints use hard deletes and pagination without tombstones. For full multi-device delete propagation, the client reconciles fetched windows conservatively (never overwriting local pending ops or conflicts). A future server revision/tombstone feed (`GET /api/v1/sync/changes?cursor=...`) is documented in `SYNC_CONTRACT.md` as the recommended follow-up for Dev-B.

---

## 5. Security, Account Isolation & Existing Conflicts

- **Existing SW / storage**: None found. No conflicting `sw.js`, `manifest.webmanifest`, or `localStorage` databases exist.
- **No secrets in client storage**: Better Auth session tokens and passwords are never written to IndexedDB, `localStorage`, or Cache Storage.
- **Account partitioning**: Every domain store in IndexedDB uses composite keys scoped by `userId` (`[userId, id]`, `[userId, month]`, `[userId, month, categoryId]`).
- **Sensitive API caching prohibition**: Service Worker explicitly excludes `/api/v1/*` and `/api/auth/*` from Cache Storage.
- **Browser compatibility**: IndexedDB is Baseline Widely Available; Background Sync and `beforeinstallprompt` are Chromium-only progressive enhancements; `navigator.storage.persist()` varies by browser (Safari applies 7-day eviction unless installed to Home Screen).

---

## 6. Module Ownership Notes

Per `docs/dev-A.md` and `docs/dev-B.md`:
- **Dev-A owns**: Identity, Transactions, Budgets, shared frontend platform (`client/src/app/**`, `client/src/components/**`, `client/src/lib/**`).
- **Dev-B owns**: Dashboard, Analytics, Notifications, Express composition root (`server/src/app.js`, middleware, Prisma setup).
- **Coordination required** for any server-side changes outside Dev-A modules (`server/src/app.js` CORS header, idempotency persistence table/middleware, future tombstone sync endpoint).
