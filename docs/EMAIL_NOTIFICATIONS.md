# Email Notifications for Existing Alerts

This document describes how Smart Expense Manager extends its existing in-app notification system with transactional email delivery.

## 1. Notification Classification

Defined authoritatively in `shared/contracts/src/constants/index.js` (`NOTIFICATION_EMAIL_POLICY`):

| Notification Type | Scope | Priority | Delivery |
| --- | --- | --- | --- |
| `BUDGET_EXCEEDED` | Budget (overall/category) | `CRITICAL` | In-app + Email |
| `BUDGET_90` | Budget (overall/category) | `IMPORTANT` | In-app + Email |
| `BUDGET_80` | Budget (overall/category) | `IMPORTANT` | In-app + Email |
| `GOAL_PROGRESS_100` | Savings goal | `CRITICAL` | In-app + Email |
| `GOAL_OVERDUE` | Savings goal | `CRITICAL` | In-app + Email |
| `GOAL_PROGRESS_75` | Savings goal | `IMPORTANT` | In-app + Email |
| `GOAL_PROGRESS_50` | Savings goal | `IMPORTANT` | In-app + Email |
| `GOAL_PROGRESS_25` | Savings goal | `IMPORTANT` | In-app + Email |
| `GOAL_UPCOMING_TARGET` | Savings goal | `IMPORTANT` | In-app + Email |
| `GOAL_CREATED` | Savings goal | `INFORMATIONAL` | In-app only |
| `GOAL_CONTRIBUTION_RECORDED` | Savings goal | `INFORMATIONAL` | In-app only |

Existing trigger conditions, thresholds, and deduplication keys are unchanged.

## 2. Architecture & Flow

1. Existing business logic (`notifications.service.js` for budgets, `savings-goals.service.js` for savings goals) detects an alert condition and persists the `Notification` record as before.
2. For newly created email-eligible notifications, the service calls `emailDeliveryService.enqueueForNotifications(...)`.
3. `email_delivery` acts as a persistent outbox linked to `notification.id` (unique) and `dedupeKey` (unique), keeping email delivery status independent from `notification.isRead`.
4. Delivery runs asynchronously (`setImmediate` flush + lightweight in-process retry worker in `server.js`) so financial API requests never block on email delivery.
5. Email enqueue or delivery errors are caught and logged with Pino; they never roll back transactions or prevent in-app notifications.

## 3. Provider Configuration

Email sending is abstracted behind `server/src/modules/notifications/email/email.provider.js`.

- `EMAIL_PROVIDER=disabled` (default for local dev/tests): skips outbound network calls and marks deliveries `SKIPPED` explicitly.
- `EMAIL_PROVIDER=smtp`: sends transactional emails via any standard SMTP server (including Gmail) using `nodemailer`. Returns `SENT` when the SMTP relay accepts the message (actual inbox delivery happens asynchronously).

### Gmail SMTP Setup

1. Enable 2-Step Verification on your Google account.
2. Create an App Password under **Google Account → Security → App passwords**.
3. Set these variables in `server/.env`:

```env
EMAIL_PROVIDER=smtp
EMAIL_FROM=Smart Expense Manager <your-account@gmail.com>
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-account@gmail.com
SMTP_PASS=your-16-char-app-password
```

### Environment Variables (server-side only)

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `EMAIL_PROVIDER` | No | `disabled` | `disabled` or `smtp` |
| `EMAIL_FROM` | No | `Smart Expense Manager <no-reply@smartexpense.local>` | Sender header |
| `SMTP_HOST` | When `EMAIL_PROVIDER=smtp` | — | SMTP host (e.g. `smtp.gmail.com`) |
| `SMTP_PORT` | No | `587` | SMTP port (`587` STARTTLS, `465` SSL/TLS) |
| `SMTP_SECURE` | No | `false` | `true` for port `465`, `false` for STARTTLS (`587`) |
| `SMTP_USER` | When `EMAIL_PROVIDER=smtp` | — | SMTP username / Gmail address |
| `SMTP_PASS` | When `EMAIL_PROVIDER=smtp` | — | SMTP password / Gmail App Password (redacted in logs) |
| `APP_URL` | No | First `CLIENT_ORIGIN` entry | Base URL used for links inside emails |
| `EMAIL_MAX_ATTEMPTS` | No | `3` | Max delivery attempts for temporary failures |
| `EMAIL_RETRY_BASE_DELAY_MS` | No | `1000` | Exponential backoff base delay in milliseconds |

Credentials are never exposed to the frontend.

## 4. Email Templates

Templates live in `server/src/modules/notifications/email/email.templates.js`:

- Provide both responsive HTML (matching Smart Expense Manager dark branding and `#C8DD8A` accent) and plain-text fallback.
- Escape all dynamic strings (`escapeHtml`) before injecting into HTML.
- Keep exact monetary amounts out of email subject lines.
- Include direct links to `/budgets`, `/savings-goals/:id`, and `/settings`.

## 5. User Preferences

- Stored on `User.emailNotificationsEnabled` (default `true`).
- Exposed via `GET /api/v1/account` and updated via `PATCH /api/v1/account` (authenticated session user only).
- Configurable in **Settings → Financial alert emails**.
- Disabling email alerts marks email deliveries `SKIPPED` without disabling in-app notifications.

## 6. Reliability, Deduplication & Retries

- **Deduplication**: `EmailDelivery.notificationId` and `EmailDelivery.dedupeKey` are both `@unique`; inserts use `skipDuplicates: true`.
- **Statuses**: `PENDING`, `PROCESSING`, `ACCEPTED`, `SENT`, `DELIVERED`, `FAILED`, `SKIPPED`.
- **Retries**: Temporary SMTP `4xx` deferrals and network/timeout errors (`ETIMEDOUT`, `ECONNECTION`, `ECONNRESET`, `ESOCKET`, `EDNS`, `EAI_AGAIN`) are retried with exponential backoff up to `EMAIL_MAX_ATTEMPTS`.
- **Permanent failures**: Invalid/missing email addresses, `EAUTH`, `EENVELOPE`, and SMTP `5xx` rejections are marked `FAILED` immediately with `nextRetryAt = null`.
- **Logging**: Uses Pino with credential redaction; logs delivery metadata and error summaries only.

## 7. Running Tests

```bash
pnpm test:contracts
pnpm test:server
pnpm test:client
pnpm lint
pnpm format:check
pnpm build
```
