# Identity & Account Module Contract

Module ID: `A-01`  
Owner: **Dev-A**  
Status: **Phase 1 Complete**  
Client location: `client/src/features/auth/**`, `client/src/features/settings/**`  
Server location: `server/src/modules/identity/**`  
Shared client utilities: `client/src/lib/auth-client.js`, `client/src/lib/api-client.js`

---

## 1. Architecture and Authentication Boundary

- **Better Auth** owns user registration, sign-in, sign-out, password hashing, credential verification, and session lifecycle under **`/api/auth/*`**.
- **No parallel auth system**: Do **not** create `/api/v1/auth/register`, `/api/v1/auth/login`, `/api/v1/auth/logout`, or `/api/v1/auth/me`.
- **Browser transport**:
  - Authentication requests use the Better Auth React client (`client/src/lib/auth-client.js`) with `credentials: 'include'`.
  - Financial API requests use Axios (`client/src/lib/api-client.js`) targeting `/api/v1` with `withCredentials: true`.
  - **No browser-stored tokens**: Session cookies are `HttpOnly` and `SameSite=Lax` (plus `Secure` in production). Nothing is stored in `localStorage` or `sessionStorage`.
  - On sign-out and session expiry, the client clears the TanStack Query cache (`queryClient.clear()`).

---

## 2. Backend Integration Interface for Dev-B (`server/src/app.js`)

Dev-B's Express 5 composition root consumes the public barrel:

```js
import {
  auth,
  mountBetterAuth,
  requireSession,
  optionalSession,
  getAuthenticatedUserId,
  getSessionFromHeaders,
  getSessionFromRequest,
  createIdentityRouter,
} from './modules/identity/index.js';
```

### Mandatory middleware order in Express 5

1. Security middleware (`helmet`, explicit `cors` allowlist with `credentials: true`), request logger (`pino-http`).
2. `GET /health`.
3. **Mount Better Auth BEFORE `express.json()`**:

   ```js
   mountBetterAuth(app, { rateLimiter: authRateLimiter });
   // Mounts Better Auth at /api/auth/*splat using toNodeHandler(auth).
   ```

4. `express.json({ limit: '1mb' })` and `express.urlencoded(...)`.
5. Mount `/api/v1` routes, including the Identity account preferences router:

   ```js
   apiV1Router.use('/account', createIdentityRouter({ requireSessionMiddleware: requireSession }));
   ```

### Authenticated Request Context

When `requireSession` succeeds, it attaches:

- `req.session`: Better Auth session record (`id`, `userId`, `expiresAt`, `token`, etc.).
- `req.user`: Better Auth user record.
- `req.auth`: Normalized context:

  ```json
  {
    "userId": "user_id_string",
    "user": {
      "id": "user_id_string",
      "name": "Asha Rao",
      "email": "asha@example.com",
      "emailVerified": false,
      "image": null,
      "currency": "INR",
      "timezone": "Asia/Kolkata"
    },
    "session": {}
  }
  ```

Modules should derive the authenticated owner ID using `getAuthenticatedUserId(req)` rather than reading `req.body.userId` or `req.params.userId`.

When unauthenticated or expired, `requireSession` forwards:

```json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authentication is required to access this resource.",
    "details": []
  }
}
```

with HTTP status `401`.

---

## 3. Better Auth Endpoints (`/api/auth/*`)

Managed directly by Better Auth (consumed via `authClient`):

| Action | Client call | Endpoint |
| --- | --- | --- |
| Register | `authClient.signUp.email({ name, email, password })` | `POST /api/auth/sign-up/email` |
| Sign in | `authClient.signIn.email({ email, password })` | `POST /api/auth/sign-in/email` |
| Sign out | `authClient.signOut()` | `POST /api/auth/sign-out` |
| Get session | `authClient.getSession()` / `authClient.useSession()` | `GET /api/auth/get-session` |

### Better Auth Configuration

- Adapter: `prismaAdapter(prisma, { provider: 'postgresql' })`
- Email/password: enabled, `autoSignIn: true`, `minPasswordLength: 8`, `maxPasswordLength: 128`
- Session: `expiresIn: 7 days`, `updateAge: 24 hours`
- Rate limiting: enabled in production; `sign-in/email` and `sign-up/email` capped at `5` requests / `60s`
- Additional user fields: `currency` (default `INR`, `input: false`), `timezone` (default `Asia/Kolkata`, `input: false`)
- Security: `disableCSRFCheck: false`, `httpOnly: true`, `sameSite: 'lax'`, `useSecureCookies: NODE_ENV === 'production'`, `trustedOrigins: env.TRUSTED_ORIGINS`

---

## 4. Application Account Endpoints (`/api/v1/account`)

Provided by `createIdentityRouter()`. All endpoints require a valid Better Auth session.

### `GET /api/v1/account`

Returns the authenticated user's safe account profile. Never returns password hashes or tokens.

Response `200 OK`:

```json
{
  "data": {
    "id": "user_id_string",
    "name": "Asha Rao",
    "email": "asha@example.com",
    "emailVerified": false,
    "image": null,
    "currency": "INR",
    "timezone": "Asia/Kolkata",
    "createdAt": "2026-12-23T04:50:00.000Z",
    "updatedAt": "2026-12-23T04:50:00.000Z"
  }
}
```

### `PATCH /api/v1/account`

Updates allowed profile/preference fields for the authenticated user. Rejects unknown keys (`.strict()`).

Request body (at least one field required):

```json
{
  "name": "Asha Rao",
  "currency": "INR",
  "timezone": "Asia/Kolkata"
}
```

Validation rules:
- `name`: string, trimmed, 2–80 chars
- `currency`: one of `INR`, `USD`, `EUR`, `GBP`
- `timezone`: valid IANA timezone identifier (max 64 chars)
- Unknown fields (`id`, `email`, `emailVerified`, `password`, etc.): rejected with `400 VALIDATION_ERROR`

Response `200 OK`: Same shape as `GET /api/v1/account`.

---

## 5. Error Codes

| HTTP | Code | When |
| --- | --- | --- |
| `400` | `VALIDATION_ERROR` | Invalid or empty preferences payload, or disallowed fields |
| `401` | `UNAUTHORIZED` | Missing, invalid, or expired Better Auth session |
| `404` | `NOT_FOUND` | Authenticated user record not found |

---

## 6. Frontend Integration Notes

- `RequireAuth` redirects unauthenticated users to `/auth/sign-in` preserving `state.from`. When an active session expires, it clears the TanStack Query cache and passes `state.reason: 'session-expired'`.
- `RequireGuest` redirects already-authenticated users to `state.from` or `/dashboard`.
- `UserMenu` and `SettingsPage` both call `signOut()` followed by `queryClient.clear()`.
- `SettingsPage` gracefully falls back to displaying the Better Auth session profile with an informational notice if `/api/v1/account` returns `404` (before Dev-B mounts it in `server/src/app.js`).
