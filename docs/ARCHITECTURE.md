# Smart Expense Manager ---System Architecture

## 1. Architecture overview

The application uses a modular client-server architecture. The frontend
communicates with a REST API. The API authenticates the user, validates
requests, executes business rules, and accesses PostgreSQL through
Prisma.

The core financial system must work independently of any future AI
services.

``` mermaid
flowchart TB
    U[Student] --> UI[React Web App]
    UI --> BA[Better Auth React Client]
    BA --> BH[Better Auth Handler /api/auth/*]
    BH --> ORM[Prisma ORM]
    UI --> API[Express REST API /api/v1]
    API --> AUTH[Better Auth Session Middleware]
    API --> VAL[Zod Request Validation]
    API --> SVC[Application Services]
    SVC --> EXP[Expense Service]
    SVC --> INC[Income Service]
    SVC --> BUD[Budget Service]
    SVC --> ANA[Analytics Service]
    SVC --> ALT[Alert Service]
    EXP --> ORM[Prisma ORM]
    INC --> ORM
    BUD --> ORM
    ANA --> ORM
    ALT --> ORM
    ORM --> DB[(PostgreSQL)]
    AI[Future Intelligence Services] -. later .-> ANA
```

## 2. Selected technology stack and conventions

The implementation stack is fixed for this project. Do not introduce a
second library for the same responsibility without approval.

| Layer | Selected technology | Responsibility |
|---|---|---|
| Frontend | React + Vite | Responsive JavaScript/JSX web application |
| Language | JavaScript only (ES modules) | Use `.js` and `.jsx`; no TypeScript, `.ts`, `.tsx`, or `tsconfig` files |
| Styling | Tailwind CSS | Layout, responsive styles, and design tokens |
| Component system | shadcn/ui with the **Radix** base | Reusable, accessible UI components copied into the project |
| Primitives | Radix UI primitives | Dialogs, dropdowns, popovers, selects, tabs, and other accessible interactions through shadcn components |
| Routing | React Router | Client-side routes and protected page layouts |
| Forms | React Hook Form + `@hookform/resolvers` | Form state, submission, and field-level validation |
| Validation | Zod | Shared validation rules on the client and server; validate server inputs independently |
| Server state | TanStack Query | Fetching, caching, mutations, and targeted invalidation |
| API client | Axios | Shared REST client with credentials enabled and centralized error handling |
| UI feedback | Sonner | Transient success/error feedback; persistent budget alerts remain database-backed notifications |
| Charts | Recharts | Weekly/monthly and category-wise visualizations |
| Backend | Node.js + Express 5 | JavaScript REST API and application services |
| Authentication | Better Auth + Prisma adapter | Email/password authentication, sessions, cookies, and authentication endpoints |
| Logging | Pino + `pino-http` | Structured server and HTTP request logging with redaction |
| Security middleware | Helmet, CORS allowlist, and rate limiting | HTTP security headers, controlled cross-origin access, and API abuse controls |
| Data access | Prisma ORM | Database access and migrations |
| Database | PostgreSQL | Persistent user and financial data |
| Date utilities | date-fns + date-fns-tz | Consistent date formatting and timezone-aware period boundaries |
| Testing | Vitest, Supertest, Playwright | Unit, API/integration, and end-to-end tests |
| Code quality | Oxlint + Prettier | JavaScript linting and formatting |

### Required configuration details

- Use ECMAScript modules (`"type": "module"`) for the Node.js server. Better Auth's Express integration does not support CommonJS.
- Use JavaScript Vite templates and keep all application source in `.js` / `.jsx` files. Configure `jsconfig.json` only if path aliases are needed; do not create TypeScript configuration files.
- Initialize shadcn/ui with its Radix base explicitly (for example, `pnpm dlx shadcn@latest init -t vite -b radix`). Set `"tsx": false` in `components.json`. Do not accept the CLI's default Base UI base for this project.
- Use shadcn/ui components as the primary component layer. Use Radix primitives through those components; add a direct primitive only when a required component is not available in the generated shadcn layer.
- Use TanStack Query for remote/server state. Use React's local state for simple view state; do not add a global state library unless a real cross-feature requirement appears. TanStack Table may be added for transaction tables if sorting, pagination, or column behavior becomes complex enough to justify it.
- Use React Hook Form with Zod on frontend forms. Validate every write request again on the Express server with Zod; client validation is not a security boundary.
- Use Axios for the `/api/v1` business API with `withCredentials: true`. Use Better Auth's React client for authentication actions and session state rather than hand-writing authentication requests through Axios.
- Use Sonner for short-lived UI feedback. Store budget threshold alerts in the Notification model and expose them through the notifications API; a toast is not a substitute for a persistent alert.
- Use Pino for structured logs and `pino-http` for request logging. Redact credentials, authorization headers, cookies, Better Auth secrets, and sensitive request fields. Do not log full financial request bodies.

### Better Auth and Express integration contract

- Better Auth owns registration, sign-in, sign-out, session creation, session refresh/expiry, and its authentication data model. Do not implement a parallel password/session system.
- Mount the Better Auth handler at its dedicated `/api/auth/*` base path. The `/api/v1` prefix remains reserved for the application's financial REST API.
- With Express 5, mount the Better Auth catch-all route as `/api/auth/*splat` using `toNodeHandler(auth)`. Register this handler before body-parsing middleware such as `express.json()` so the request stream is not consumed first.
- Configure the Better Auth Prisma adapter against PostgreSQL. Generate the required authentication models using the Better Auth CLI, review the generated Prisma schema, and apply the migration through Prisma.
- For protected Express routes, read the session through `auth.api.getSession({ headers: fromNodeHeaders(req.headers) })`. Derive the owner ID from the returned session; never trust a client-supplied owner ID.
- Configure the allowed frontend origin, credentials, trusted origins, production HTTPS, cookie attributes, and rate limits for the actual deployment topology. Never store long-lived authentication tokens in localStorage.

Do not replace Better Auth with manually-created `/api/v1/auth/register`,
`/login`, or `/logout` endpoints. The frontend must use the Better Auth
React client (`signUp.email`, `signIn.email`, `signOut`, and session
helpers/hooks) for authentication. See the Better Auth integration and
Prisma adapter documentation before implementation.

## 3. Repository structure

``` text
smart-expense-manager/
├── client/
│   ├── public/
│   └── src/
│       ├── app/                    # Dev-A: shared app shell and route registry
│       │   ├── router/
│       │   └── providers/
│       ├── components/
│       │   ├── ui/                 # Dev-A: shadcn/ui components (Radix base)
│       │   └── common/             # Dev-A: domain-neutral shared components
│       ├── features/
│       │   ├── auth/             # Dev-A: Identity & Account
│       │   ├── transactions/    # Dev-A: expenses, income, categories, history
│       │   ├── budgets/         # Dev-A: monthly/category budget management
│       │   ├── analytics/      # Dev-B: analytics & reporting
│       │   ├── notifications/  # Dev-B: budget alerts & notification center
│       │   └── dashboard/      # Dev-B: financial dashboard
│       ├── hooks/
│       ├── lib/
│       │   ├── auth-client.js
│       │   ├── api-client.js
│       │   └── utils.js
│       ├── services/
│       └── main.jsx
├── server/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   └── src/
│       ├── config/                # Dev-B: environment and logger configuration
│       │   ├── env.js
│       │   └── logger.js
│       ├── lib/                  # Dev-B: shared Prisma client and utilities
│       │   └── prisma.js
│       ├── middleware/           # Dev-B: domain-neutral middleware
│       │   ├── error-handler.js
│       │   ├── validate.js
│       │   └── security.js
│       ├── modules/
│       │   ├── identity/         # Dev-A: Better Auth/session integration
│       │   ├── transactions/     # Dev-A: expenses, income, categories
│       │   ├── budgets/          # Dev-A: monthly/category budgets
│       │   ├── analytics/        # Dev-B: weekly/monthly/category reporting
│       │   ├── notifications/    # Dev-B: threshold alerts and notification APIs
│       │   └── dashboard/        # Dev-B: summary aggregation
│       ├── utils/                 # Dev-B: domain-neutral server utilities
│       ├── app.js                 # Dev-B: composition root; mounts module exports
│       └── server.js              # Dev-B: server startup
├── docs/
│   ├── contracts/             # Per-module API and internal service contracts
│   ├── PROJECT_PLAN.md
│   ├── SPEC.md
│   ├── ARCHITECTURE.md
│   └── TASKS.md
├── DESIGN.md
├── .env.example
├── AGENTS.md
└── README.md
```

## 4. End-to-end module ownership and boundaries

The project uses vertical feature ownership. Each developer owns both the UI and server implementation of their assigned modules. There is no frontend-only or backend-only developer split.

| Module | Functional requirement | Owner | Client feature | Server module | Data ownership |
|---|---|---|---|---|---|
| Identity & Account | FR-01 | Dev-A | `features/auth/**` | `modules/identity/**` | Better Auth schema integration; application-specific User fields |
| Transactions | FR-02, FR-03 | Dev-A | `features/transactions/**` | `modules/transactions/**` | Category, Expense, Income |
| Budget Management | FR-04 | Dev-A | `features/budgets/**` | `modules/budgets/**` | MonthlyBudget, CategoryBudget |
| Analytics & Reporting | FR-05 | Dev-B | `features/analytics/**` | `modules/analytics/**` | Read/aggregation logic; no ownership of transaction source records |
| Budget Alerts & Notifications | FR-06 | Dev-B | `features/notifications/**` | `modules/notifications/**` | Notification |
| Dashboard | FR-07 | Dev-B | `features/dashboard/**` | `modules/dashboard/**` | Read-model aggregation; no ownership of source financial records |

### 4.1 What end-to-end ownership means

The module owner is responsible for all of the following within the module boundary:

- User-facing screens, reusable feature components, hooks and query/mutation integration.
- API routes, controllers, application services and module-specific validation.
- Prisma model definitions and data integrity rules for models assigned to that module.
- Authentication/authorization use, ownership checks and safe error behavior.
- Unit, API/integration and module end-to-end tests.
- Loading, empty, validation, success and error states.
- API/internal-service contract documentation and acceptance criteria.

A feature is not complete when only its frontend or backend portion is complete.

### 4.2 Shared platform ownership

| Shared platform | Owner | Files / responsibility |
|---|---|---|
| Frontend platform | Dev-A | `client/src/app/**`, `components/ui/**`, `components/common/**`, shared providers/router, shared Axios and Better Auth clients, shared form/query/toast setup |
| Backend platform | Dev-B | `server/src/app.js`, `server.js`, `config/**`, shared Prisma client, Pino setup, common middleware, health endpoint, router composition and security plumbing |
| Integration and migrations | Foundations / designated integrator | Root configuration, cross-module contracts, conflict resolution, sequential Prisma migration generation/application and integration gates |

Dev-B must mount Dev-A's exported Better Auth handler before body parsing and use Dev-A's session middleware for private routes. Dev-A must expose module routers and services without taking ownership of Dev-B's Express composition root.

### 4.3 Cross-module public interfaces

- Transactions (Dev-A) exposes read-only expense/income aggregations, category metadata and recent transactions for Analytics and Dashboard.
- Budgets (Dev-A) exposes a read-only budget snapshot for Dashboard and Notifications.
- Notifications (Dev-B) exposes `recalculateForFinancialChange({ userId, affectedMonths, affectedCategoryIds, reason })`. Transactions/Budgets invoke it after committed changes; Notifications owns threshold rules and Notification writes.
- Analytics and Dashboard consume published module interfaces. They must not directly access another module's private repository or table.
- Each owner maintains its own API/service contract under `docs/contracts/`. Contract changes require agreement between the producer and all consumers.

### 4.4 Prisma model and migration boundaries

- Dev-A owns the Better Auth configuration and application User extension, plus Category, Expense, Income, MonthlyBudget and CategoryBudget definitions and their relations.
- Dev-B owns Notification definition, indexes, deduplication constraints and its relations.
- Analytics and Dashboard are read/aggregation modules and do not own transaction/budget source models.
- `schema.prisma` is shared. A module owner edits only its assigned model blocks and relation fields.
- The integration owner serializes migrations on the integration branch. Never generate concurrent migration histories from diverged schemas. Each module owner supplies the model change and migration verification evidence; the integrator merges and applies migrations in sequence.

### 4.5 Module layering

Within each server module, use a clear internal flow such as:

`Router → Controller → Service → Module repository/data access`

Shared request handling may apply authentication and validation middleware before the route. Controllers handle HTTP details; services own business rules. Cross-module calls must go through documented public service interfaces, not private repositories.

## 5. Data model

The following is a logical model. Exact fields can be adjusted during
Prisma implementation.

### User and Better Auth records

**Owner:** Dev-A (Identity & Account).

Better Auth owns the authentication schema and lifecycle. Generate and
maintain its required `User`, `Session`, `Account`, and `Verification`
models through the Better Auth CLI and Prisma migrations. The Better Auth
user record provides identity fields such as `id`, `name`, `email`,
`emailVerified`, `image`, `createdAt`, and `updatedAt` as defined by the
installed Better Auth version.

- Do not add or maintain a separate `passwordHash` field or a second user
  table for authentication. Password credentials and sessions are managed
  by Better Auth.
- Extend the Better Auth user model with application-specific fields only
  when required, such as `currency` (ISO currency code, default `INR`).
- Use the Better Auth user ID as the owner foreign key for expenses,
  income, budgets, custom categories, and notifications. Match the actual
  generated ID type; do not assume Better Auth IDs are UUIDs unless the
  configured ID strategy explicitly makes them UUIDs.
- Do not edit generated auth models manually without updating the Better
  Auth configuration/schema and migration together.

### Category

**Owner:** Dev-A (Transactions).
-   `id` --- UUID.
-   `userId` --- nullable for system defaults; set for custom
    categories.
-   `name`.
-   `type` --- `EXPENSE` or `INCOME`.
-   `isDefault`.
-   `createdAt`.

A category must be either a system default or owned by the requesting
user. Validate category type before attaching it to a transaction.

### Expense

**Owner:** Dev-A (Transactions).
-   `id` --- UUID.
-   `userId` --- owner.
-   `categoryId`.
-   `amount` --- Decimal/Numeric, greater than zero.
-   `date` --- transaction date.
-   `description` --- optional text.
-   `createdAt`, `updatedAt`.

### Income

**Owner:** Dev-A (Transactions).
-   `id` --- UUID.
-   `userId` --- owner.
-   `categoryId` or `source` --- income source.
-   `amount` --- Decimal/Numeric, greater than zero.
-   `date`.
-   `description`.
-   `createdAt`, `updatedAt`.

### MonthlyBudget

**Owner:** Dev-A (Budget Management).
-   `id` --- UUID.
-   `userId`.
-   `month` --- normalized first day of the budget month, or year/month
    fields.
-   `amount` --- Decimal/Numeric.
-   `createdAt`, `updatedAt`.

Unique constraint: `(userId, month)`.

### CategoryBudget

**Owner:** Dev-A (Budget Management).
-   `id` --- UUID.
-   `userId`.
-   `monthlyBudgetId`.
-   `categoryId`.
-   `amount` --- Decimal/Numeric.
-   `createdAt`, `updatedAt`.

Unique constraint: `(monthlyBudgetId, categoryId)`.

### Notification

**Owner:** Dev-B (Budget Alerts & Notifications).
-   `id` --- UUID.
-   `userId`.
-   `type` --- e.g. `BUDGET_80`, `BUDGET_90`, `BUDGET_EXCEEDED`.
-   `scope` --- `OVERALL` or `CATEGORY`.
-   `budgetPeriod`.
-   `categoryId` --- nullable for overall budget.
-   `message`.
-   `isRead`.
-   `createdAt`.

Add a deduplication strategy, such as a unique event key representing
user, budget period, scope, category, and threshold. Re-evaluation after
edits should not create repeated identical alerts.

## 6. Data relationships

``` mermaid
erDiagram
    USER ||--o{ EXPENSE : owns
    USER ||--o{ INCOME : owns
    USER ||--o{ MONTHLY_BUDGET : creates
    USER ||--o{ CATEGORY : creates
    USER ||--o{ NOTIFICATION : receives
    MONTHLY_BUDGET ||--o{ CATEGORY_BUDGET : contains
    CATEGORY ||--o{ EXPENSE : classifies
    CATEGORY ||--o{ INCOME : classifies
    CATEGORY ||--o{ CATEGORY_BUDGET : limits
```

## 7. API design

Base path: `/api/v1`

### Authentication

**Module owner:** Dev-A (Identity & Account).
Better Auth is mounted separately from the versioned financial API.

| Concern | Contract |
|---|---|
| Auth base path | `/api/auth/*` (Better Auth default) |
| Backend handler | Express 5 catch-all using `toNodeHandler(auth)` at `/api/auth/*splat` |
| Registration | Better Auth React client `authClient.signUp.email(...)` |
| Login | Better Auth React client `authClient.signIn.email(...)` |
| Logout | Better Auth React client `authClient.signOut()` |
| Current session | Better Auth React client `authClient.useSession()` or `authClient.getSession()` |
| Server-side session check | `auth.api.getSession({ headers: fromNodeHeaders(req.headers) })` |
| Financial REST API | `/api/v1/*`; all private routes use session middleware |

Do not implement custom `/api/v1/auth/register`, `/login`, `/logout`, or
`/me` endpoints. The Better Auth client communicates with `/api/auth/*`;
Dev-A and Dev-B must use the same configured base URL and cookie/origin
settings. The exact Better Auth route internals are provided by the
library and must not be duplicated in the application API contract.

### Categories

**Module owner:** Dev-A (Transactions).

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/categories` | List system/default and permitted user categories by type |

### Expenses

**Module owner:** Dev-A (Transactions).

  Method   Endpoint          Purpose
  -------- ----------------- ----------------------------------------------
  GET      `/expenses`       List expenses; support date/category filters
  POST     `/expenses`       Create expense
  GET      `/expenses/:id`   Get one expense
  PATCH    `/expenses/:id`   Update expense
  DELETE   `/expenses/:id`   Delete expense

### Income

**Module owner:** Dev-A (Transactions).

  Method   Endpoint        Purpose
  -------- --------------- -----------------------
  GET      `/income`       List income records
  POST     `/income`       Create income
  GET      `/income/:id`   Get one income record
  PATCH    `/income/:id`   Update income
  DELETE   `/income/:id`   Delete income

### Budgets

**Module owner:** Dev-A (Budget Management).

  -----------------------------------------------------------------------------------
  Method                  Endpoint                            Purpose
  ----------------------- ----------------------------------- -----------------------
  GET                     `/budgets?month=YYYY-MM`            Get monthly and
                                                              category budgets

  PUT                     `/budgets/monthly`                  Create/update overall
                                                              monthly budget

  PUT                     `/budgets/categories/:categoryId`   Create/update category
                                                              budget

  GET                     `/budgets/summary?month=YYYY-MM`    Get utilization and
                                                              remaining amounts
  -----------------------------------------------------------------------------------

### Analytics and dashboard

**Module owners:** Dev-B (Analytics & Reporting and Dashboard).

  -------------------------------------------------------------------------
  Method                  Endpoint                  Purpose
  ----------------------- ------------------------- -----------------------
  GET                     `/analytics/weekly`       Weekly summary

  GET                     `/analytics/monthly`      Monthly summary

  GET                     `/analytics/categories`   Category breakdown

  GET                     `/dashboard/summary`      Income, expenses,
                                                    balance, savings,
                                                    budget status
  -------------------------------------------------------------------------

### Notifications

**Module owner:** Dev-B (Budget Alerts & Notifications).

  Method   Endpoint                    Purpose
  -------- --------------------------- -----------------------------------
  GET      `/notifications`            List current user's notifications
  PATCH    `/notifications/:id/read`   Mark notification as read
  PATCH    `/notifications/read-all`   Mark all as read

All endpoints that return or modify private data must derive `userId`
from the authenticated request context. Never trust a client-supplied
`userId`.

## 8. Financial calculation rules

-   Store monetary values as database Decimal/Numeric values.
-   Avoid JavaScript binary floating-point arithmetic for persisted
    money calculations; use decimal-safe conversion/calculation.
-   Define one shared date-range utility for week and month boundaries.
-   Use the user's configured timezone or a documented application
    timezone consistently.
-   Expense totals include only expense records owned by the user and
    within the requested period.
-   Income totals include only income records owned by the user and
    within the requested period.
-   `balance = incomeTotal - expenseTotal`.
-   MVP `savings = incomeTotal - expenseTotal`.
-   `budgetUtilizationPercent = expenseTotal / budgetAmount × 100`,
    where budget amount is greater than zero.
-   `remainingBudget = budgetAmount - expenseTotal`; negative values
    indicate overspending.
-   Define how refunds, transfers, and zero-value transactions are
    handled before adding them; they are not required in the MVP.

When an expense is created, edited, or deleted, recalculate the affected
budget summary and evaluate alert thresholds. An edit may affect both
the old and new month/category.

## 9. Budget alert flow

``` mermaid
flowchart TD
    A[Expense created, edited, or deleted] --> B[Identify affected month and category]
    B --> C[Recalculate actual spending]
    C --> D[Compare with budget]
    D --> E{Threshold crossed?}
    E -->|No| F[Finish]
    E -->|80%| G[Create approaching alert if not already sent]
    E -->|90%| H[Create near-limit alert if not already sent]
    E -->|Over 100%| I[Create exceeded alert if not already sent]
    G --> J[Update dashboard and notification list]
    H --> J
    I --> J
```

Thresholds are suggested defaults. Ensure that the evaluation logic
handles jumps over multiple thresholds in one transaction and avoids
duplicate notifications.

## 10. Security architecture

-   Delegate password hashing, credential verification, session creation,
    expiry, and invalidation to Better Auth. Do not implement a second
    password-hashing or session subsystem.
-   Use Better Auth-managed HttpOnly cookies. Verify Secure, SameSite,
    trusted-origin, and CSRF behavior for the actual local and production
    deployment topology; use HTTPS in production.
-   Mount Better Auth before Express body parsers and configure CORS with
    an explicit frontend-origin allowlist and credentials support.
-   Validate and normalize all application input with Zod on the server.
    Frontend validation is for usability only.
-   Apply Better Auth session authentication and record-ownership checks
    to every private `/api/v1` endpoint.
-   Configure Better Auth's authentication rate limits and apply Express
    rate limiting to appropriate business API routes.
-   Keep database credentials, `BETTER_AUTH_SECRET`, and other secrets in
    environment variables validated at startup with Zod.
-   Use Pino and `pino-http` with redaction for passwords, cookies,
    authorization headers, tokens, secrets, and sensitive request fields.
    Do not log complete financial payloads.
-   Use Helmet and production HTTPS. Use database backups and test restore
    procedures before production use.

## 11. Frontend architecture

-   Organize UI by feature: auth, expenses, income, budgets, analytics,
    notifications.
-   Keep reusable components in `components/common`.
-   Keep API calls in feature service files.
-   Use route guards for user experience, while treating backend
    authorization as the actual security boundary.
-   Use Axios for `/api/v1` with `withCredentials: true` and centralized
    error handling. Use the Better Auth React client for auth actions and
    session state.
-   Use TanStack Query for server state and invalidate/refetch relevant
    query keys after transaction or budget mutations.
-   Use React Hook Form + Zod for forms and Sonner for transient feedback;
    keep persistent budget alerts in the notifications feature.
-   Display loading, empty, validation, and error states.
-   Ensure charts have accessible labels and textual summaries.

## 12. Future intelligence layer

Future services may include: - Receipt OCR. - Expense category
suggestions. - Spending forecasts. - Unusual spending detection. -
Natural-language financial assistant. - Voice-based expense entry.

These services must consume verified user-authorized records through
defined service interfaces. They must not be required for core expense
creation, budgeting, or dashboard calculations. AI-generated suggestions
must be clearly labelled as estimates and should require user
confirmation before creating or changing financial records.
