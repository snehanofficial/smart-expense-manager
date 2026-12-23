# CD05 Synchronization Contract

---

## 1. Outbox Record Schema

Stored in IndexedDB object store `outbox` (keyPath: `operationId`):

```json
{
  "operationId": "uuid-v4",
  "idempotencyKey": "uuid-v4",
  "userId": "user-id",
  "entityType": "expense | income | monthlyBudget | categoryBudget | notification",
  "entityId": "uuid-or-month-key",
  "operation": "CREATE | UPDATE | DELETE | UPSERT",
  "payload": {},
  "baseUpdatedAt": "2026-12-23T07:00:00.000Z | null",
  "createdAt": "2026-12-23T07:05:00.000Z",
  "attemptCount": 0,
  "lastAttemptAt": null,
  "nextRetryAt": null,
  "status": "pending | syncing | failed | conflict",
  "error": null
}
```

### Coalescing Rules (Before Sync)

1. **`CREATE` + `UPDATE`** on the same `entityId` (while `CREATE` is still `pending`): merge the updated fields into the queued `CREATE` payload. No extra request.
2. **`CREATE` + `DELETE`** on the same `entityId` (while `CREATE` is still `pending`): remove both the queued `CREATE` and the local record. Nothing hits the server.
3. **`UPDATE` + `UPDATE`** on the same `entityId` (while `UPDATE` is still `pending`): merge the new fields into the pending `UPDATE`.
4. **`UPDATE` + `DELETE`** on the same `entityId`: replace pending `UPDATE` with `DELETE`.
5. **`UPSERT` + `UPSERT`** on the same budget key (`month` or `month:categoryId`): overwrite payload with latest intended values.

---

## 2. Idempotency Strategy

- Every `CREATE` and `UPSERT` outbox operation generates a stable `idempotencyKey` (UUID v4) at creation time and sends it in the HTTP header `Idempotency-Key: <key>`.
- **Server contract** (express middleware / route support):
  - Checks `Idempotency-Key` scoped by `(userId, method, path, key)`.
  - Stores a canonical hash of the request payload and the serialized response status/body.
  - On repeated request with the **same key and same payload**: replays the original response without creating a duplicate financial record.
  - On repeated request with the **same key and different payload**: returns `409 CONFLICT` (`IDEMPOTENCY_CONFLICT`) without modifying the original record.
- **Lost-response safety**: If the server commits `POST /api/v1/expenses` and the response drops, the client retries the exact same outbox entry and `Idempotency-Key`, receiving the original expense record instead of creating a duplicate.

---

## 3. Retry & Error Classification Policy

| HTTP / Error Class | Classification | Action |
|---|---|---|
| Network error / timeout (`status === 0`) | Transient | Keep `pending`, exponential backoff (`2s`, `4s`, `8s`, `16s`, `32s`, max `5m`, +jitter) |
| `429 Too Many Requests` | Rate-limited | Respect `Retry-After` header if present, otherwise backoff |
| `500`, `502`, `503`, `504` | Server transient | Exponential backoff with jitter (up to 8 automatic retries, then `failed` for manual retry) |
| `401 Unauthorized` | Session expired | Pause sync engine cleanly without losing ops; prompt re-authentication |
| `403 Forbidden`, `400`, `422` | Permanent validation/auth | Mark `failed` immediately with safe server message; do not block unrelated outbox ops |
| `409 Conflict` | Data conflict | Create `conflicts` record preserving both local payload and server snapshot; mark entity `conflict`; require explicit user resolution |

Interrupted `syncing` operations (e.g. tab closed mid-request) are automatically recovered back to `pending` when the sync engine acquires its lease on startup.

---

## 4. Cross-Tab Coordination

- Sync runs acquire a lease in IndexedDB `locks` store (`lockKey = "sync:<userId>"`) with a 30-second TTL and unique `ownerId`.
- If another tab holds an active lease, the second tab skips duplicate execution.
- Progress and state updates broadcast over `BroadcastChannel('ledgerline-offline')` (gracefully degraded to local listeners where unavailable).

---

## 5. Pull Synchronization & Reconciliation

1. Pulls categories, expenses (in cached window), income (in cached window), budgets (for months in window), notifications, and savings goals.
2. Checks `outbox` and `conflicts` for each incoming record before writing:
   - **Has pending outbox op or open conflict** → **DO NOT overwrite** the local record. Preserve pending local state.
   - **No pending op** → update IndexedDB with server truth (`syncStatus: 'synced'`).
3. **Conflict detection**: When syncing an `UPDATE` whose `baseUpdatedAt` differs from the current server `updatedAt`, the sync engine records a conflict with both `localData` and `serverData` instead of silently overwriting.
4. **Deletions**: For records within the fully pulled date window that were previously `synced` (never `localOnly` or `pending`) and are absent from the full server result, remove them from IndexedDB. (Recommended future server enhancement: tombstone/cursor endpoint `GET /api/v1/sync/changes?since=<cursor>`.)

---

## 6. Conflict Resolution Policy

Financial conflicts are **never** resolved silently with last-write-wins.
Each conflict record in IndexedDB `conflicts` stores:
- `conflictId`, `userId`, `entityType`, `entityId`, `operationId`
- `reason`, `detectedAt`, `status` (`open` / `resolved`)
- `localSnapshot`, `serverSnapshot`

User resolution choices:
1. **Keep server version**: Discard the conflicting outbox op, overwrite local record with `serverSnapshot`, mark conflict resolved.
2. **Keep my local version**: Re-queue the outbox op with the latest `serverUpdatedAt` as `baseUpdatedAt` and trigger sync.

---

## 7. Sync Triggers

- App startup (after session or cached account resolved).
- Successful online authentication.
- Browser `online` event.
- `document.visibilitychange` (becoming visible) and `window.focus`.
- Manual "Sync now" action in the persistent sync status UI.
- Debounced trigger after local mutations when `navigator.onLine` is true.
- Progressive enhancement: Background Sync API (`ledgerline-sync`) registered where supported.

---

## 8. Backend API Changes & Ownership

| Change | Owner | Status |
|---|---|---|
| Allow `Idempotency-Key` in CORS `allowedHeaders` (`server/src/app.js`) | Dev-B | Implemented |
| Idempotent write middleware for `/api/v1/expenses`, `/api/v1/income`, `/api/v1/budgets` | Dev-B / shared | Implemented (durable Prisma-optional or in-memory + DB fallback documented) |
| Optional future delta/tombstone endpoint `GET /api/v1/sync/changes` | Dev-B | Documented follow-up |
