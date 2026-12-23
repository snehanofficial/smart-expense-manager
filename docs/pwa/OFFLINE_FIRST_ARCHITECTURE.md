# CD05 Offline-First Architecture

**Application:** Ledgerline (CD05)  
**Principle:** Local-first experience. Server-backed reliability. Safe synchronization.

---

## 1. Layered Architecture

```text
                        React UI (Routes & Components)
                                     |
                     Feature Hooks (TanStack Query + local-first reads)
                                     |
                      Domain Repositories (client/src/offline/repositories/)
                                     |
                   IndexedDB (ledgerline-offline-db v1 via `idb`)
                                     |
                   +-----------------+-----------------+
                   |                                   |
           Local Read Path                     Local Write Path
                   |                                   |
     BigInt decimal-safe selectors           Atomic IDB transaction:
     (Dashboard, Analytics, Budgets,         1. Write domain record (syncStatus='pending')
      Transactions, Notifications)           2. Append durable outbox operation
                   |                                   |
                   +-----------------+-----------------+
                                     |
                         Sync Engine (cross-tab lease)
                                     |
                        Axios (/api/v1, withCredentials)
                                     |
                     Express 5 + Better Auth + Idempotency
                                     |
                            Prisma + PostgreSQL
```

---

## 2. Local Database Schema (`ledgerline-offline-db` v1)

Library chosen: **`idb`** (lightweight promise wrapper around native IndexedDB; zero competing wrappers).

| Object Store | Key Path | Indexes | Purpose |
|---|---|---|---|
| `accounts` | `userId` | — | Cached account identity/preferences (`name`, `email`, `currency`, `timezone`, `emailVerified`, `emailNotificationsEnabled`, `lastOnlineAuthAt`, `offlineEnabled`). No passwords or session tokens. |
| `categories` | `[userId, id]` | `byUser`, `byUserType` | Default and user expense/income categories. |
| `expenses` | `[userId, id]` | `byUser`, `byUserDate`, `byUserCategory`, `byUserSyncStatus` | Expense records with `syncStatus` (`synced`/`pending`/`failed`/`conflict`), `localOnly`, `updatedAt`, `serverUpdatedAt`. |
| `income` | `[userId, id]` | `byUser`, `byUserDate`, `byUserCategory`, `byUserSyncStatus` | Income records with same sync metadata. |
| `monthlyBudgets` | `[userId, month]` | `byUser`, `byUserSyncStatus` | Overall monthly budget (`amount`, `syncStatus`, `serverUpdatedAt`). |
| `categoryBudgets` | `[userId, month, categoryId]` | `byUser`, `byUserMonth`, `byUserSyncStatus` | Category allocation amounts per month. |
| `notifications` | `[userId, id]` | `byUser`, `byUserRead`, `byUserDedupeKey` | Cached server notifications + locally evaluated budget threshold alerts. |
| `savingsGoals` | `[userId, id]` | `byUser`, `byUserStatus` | Cached savings goals for offline read access. |
| `syncMeta` | `userId` | — | `lastSuccessfulSyncAt`, `lastBootstrapAt`, `historyFrom`, `historyTo`, `windowMonths`, `storageWarning`, `lastError`. |
| `outbox` | `operationId` | `byUser`, `byUserStatus`, `byUserCreatedAt`, `byEntity` | Durable FIFO mutation queue for offline-capable writes. |
| `conflicts` | `conflictId` | `byUser`, `byUserStatus`, `byEntity` | Preserved local vs. server snapshots requiring explicit user resolution. |
| `locks` | `lockKey` | — | Cross-tab sync lease (`ownerId`, `expiresAt`). |

All domain stores partition data by `userId` so switching accounts never exposes another account's cached records.

---

## 3. Service Worker & Caching Strategy

Implemented with **`vite-plugin-pwa`** (Workbox `generateSW`, `registerType: 'prompt'`).

| Resource Type | Strategy | Cache Name / Notes |
|---|---|---|
| `index.html`, JS/CSS bundles (content-hashed) | Precache | Managed by Workbox with `cleanupOutdatedCaches: true` |
| App icons (`icon-192.png`, `icon-512.png`, `maskable-512.png`, `favicon.svg`) | Precache | Always available offline |
| Essential Latin fonts (`inter-latin-*-normal.woff2`) | Precache / Cache-first | Keeps precache compact while keeping typography crisp offline |
| Static images | Cache-first (max 60 entries, 30 days) | `ledgerline-static-assets` |
| SPA navigation | `navigateFallback: '/index.html'` | `navigateFallbackDenylist: [/^\/api\//]` |
| `/api/auth/*` | Network-only | Never cached in Cache Storage |
| `/api/v1/*` | Network-only (managed by IndexedDB repositories) | Never cached in Cache Storage |

**Update safety**: `registerType: 'prompt'` ensures the new service worker waits until the user confirms an update and no form submission or sync write is in progress. Updating the service worker cleans outdated static caches without touching IndexedDB domain data or pending outbox entries.

---

## 4. Data Bootstrap & Retention Policy

After successful online authentication:
- **Default sync window**: 6 full calendar months (current month plus the previous 5 months).
- **Bootstrap payloads**: Account profile, expense & income categories, expenses & income within the window, monthly budgets (with category allocations) for each month in the window, latest notifications (up to 100), and savings goals.
- **Historical expansion**: Users can download additional 6-month blocks from Settings → Offline Storage.
- **Honest range reporting**: Dashboard, Analytics, and Transactions display the cached data window when offline or operating on partial history so a 6-month window is never misrepresented as lifetime history.

---

## 5. Authentication & Local Data Security

- **First-time login**: Strictly online (Better Auth).
- **Previously authorized device**: On successful online auth, non-secret identity metadata (`userId`, `name`, `email`, `currency`, `timezone`, `lastOnlineAuthAt`) is saved in IndexedDB `accounts`.
- **No secrets stored**: Passwords and Better Auth session cookies/tokens are never stored in IndexedDB, `localStorage`, or Cache Storage.
- **Offline route guard (`RequireAuth`)**:
  - Online & valid session → normal access + background bootstrap/sync.
  - Explicit HTTP `401` → redirect to sign-in (session expired).
  - Network failure (`status === 0` or offline) with cached trusted-device account → grant local-only read/write access with persistent offline status indicator.
  - No cached account → show retry / online-required sign-in prompt.
- **Sign-out protection**: Before clearing local session state, check `outbox` for pending/failed/conflict operations for that account. Never silently drop unsynchronized writes; warn the user and offer to cancel, keep local data encrypted/isolated for next sign-in, or explicitly discard.

---

## 6. Storage Reliability & Quota Management

Uses `navigator.storage` where supported:
- `estimate()` reports usage and quota in Settings → Offline Storage.
- `persisted()` / `persist()` requests durable storage on supported browsers when requested or after initial bootstrap.
- Every IndexedDB write catches `QuotaExceededError`, surfaces a persistent storage warning, and never evicts `outbox` or `conflicts` records.
- Uses no `localStorage` for domain data or queues; uses no deprecated WebSQL or AppCache APIs.

---

## 7. Granular Refresh & Persistent UI

All routes keep the app shell, header, page header, filters, month pickers, and tabs mounted across filter changes:
- Query keys are scoped by `userId` and the exact filter parameters (`month`, `period`, `weekStart`, `categoryId`, `search`, `sortBy`, `sortOrder`, `page`).
- `placeholderData: keepPreviousData` preserves existing values while fetching updated selections.
- Only section-level indicators (`isFetching && !isPending`) show subtle refresh feedback.
- Local-first `queryFn` reads from IndexedDB immediately and refreshes from the backend in the background when online.
