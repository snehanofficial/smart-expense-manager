# CD05 Offline-First PWA Test Plan

---

## 1. Unit & Integration Tests (Vitest)

### Local Database & Money (`client/src/offline/`)
- BigInt decimal-safe arithmetic: addition, subtraction, utilization percentage, negative remaining balances, rounding consistency, zero division.
- IndexedDB initialization, versioned schema, and all object stores/indexes.
- Account isolation: records stored under `user-a` are invisible to `user-b`.
- Local CRUD for expenses, income, categories, monthly budgets, category budgets.
- Local filtering, search, sorting, pagination.
- Atomic write + outbox enqueueing.
- Local budget threshold evaluation (80%, 90%, >100%) with deterministic `dedupeKey` preventing duplicate alerts.

### Outbox & Sync Engine
- Outbox persistence and recovery of interrupted `syncing` ops.
- Operation coalescing (`CREATE`+`UPDATE`, `CREATE`+`DELETE`, `UPDATE`+`UPDATE`, `UPSERT`+`UPSERT`).
- Idempotency key stability across retries.
- Pull reconciliation preserving pending local changes and open conflicts.
- Error classification: `401` pauses, `400`/`422`/`403` fails without infinite retry, `409` creates conflict, `5xx`/network applies backoff.
- Cross-tab lock lease acquisition and expiry.
- Sign-out guard detecting pending outbox items.

### Backend Idempotency (`server/`)
- Repeated `POST /api/v1/expenses` with same `Idempotency-Key` and payload returns original record without creating a duplicate.
- Repeated request with same `Idempotency-Key` and different payload returns `409 Conflict`.
- Different users using the same `Idempotency-Key` remain completely isolated.

### Granular Refresh (Section 26)
- `BudgetsPage`: changing month keeps header & period navigator mounted; previous data remains visible during background refresh.
- `DashboardPage`: changing month keeps shell, header, and summary structure mounted without full-page spinner.
- `AnalyticsPage`: switching weekly/monthly or stepping period keeps tabs & period controls mounted.
- `NotificationsPage`: switching All/Unread keeps header & tabs mounted.
- `TransactionsPageView`: changing filters keeps filter bar mounted and preserves previous rows.

---

## 2. End-to-End Browser Journeys (Playwright)

| Journey | Steps | Key Assertions |
|---|---|---|
| A — Offline reopening | Sign in online → bootstrap → close → disconnect → reopen | App shell loads, cached routes & data render offline |
| B — Offline expense | Online bootstrap → disconnect → create expense → reload offline → reconnect → sync | Immediate local display, pending badge, survives reload, single server record after sync |
| C — Offline income | Same as B for income | Same assertions for income |
| D — Offline budget update | Load budget online → disconnect → edit limit → reload offline → reconnect → sync | Immediate local recalculation, persists offline, syncs cleanly |
| E — Duplicate request | Simulate lost response on `POST /api/v1/expenses` → retry with same `Idempotency-Key` | Exactly one record created |
| F — Concurrent update | Modify record server-side and locally → sync | Conflict recorded; neither value silently lost |
| G — Account isolation | Cache data as user A → switch to user B | User B cannot view or sync user A records |
| H — SW update safety | Pending outbox op exists during SW update | Update waits safely; zero data loss |

---

## 3. Security & Compatibility Checks

- Verify Cache Storage contains **zero** `/api/v1/*` or `/api/auth/*` responses.
- Verify IndexedDB and `localStorage` contain **zero** passwords or session tokens.
- Verify production build emits valid `manifest.webmanifest`, service worker (`sw.js`), and icons.
- Document browser differences for Chrome/Edge desktop & Android, Firefox, and Safari macOS/iOS.
