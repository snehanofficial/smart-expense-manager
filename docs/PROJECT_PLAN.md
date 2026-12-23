# Smart Personal Expense and Budget Management System

## Project Plan

## 1. Project overview

**Project type:** Responsive web application (PWA-ready)\
**Primary users:** College students managing monthly allowances and
personal income\
**Core objective:** Help students record income and expenses, plan
budgets, understand spending patterns, and receive timely warnings
before or after budget limits are crossed.

The project will be delivered in three releases:

1.  **Release 1 --- MVP:** Complete all seven requirements in the
    problem statement.
2.  **Release 2 --- Student finance enhancements:** Savings goals,
    recurring transactions, exports, and improved mobile experience.
3.  **Release 3 --- Intelligence features:** Receipt OCR, smart
    categorization, spending forecasts, anomaly detection, and a
    financial assistant.

The MVP must be reliable before AI or predictive features are
introduced.

## 2. Goals and success criteria

### Product goals

-   Make recording a transaction quick and understandable.
-   Give each user a private, accurate view of their finances.
-   Support monthly and category-wise budget planning.
-   Explain spending through weekly/monthly summaries and charts.
-   Warn users when they approach or exceed a budget.
-   Work well on desktop and mobile screens.

### MVP success criteria

A user can: - Register, sign in, and sign out. - Add, view, edit, and
delete expenses. - Record monthly allowance and other income. - Create
and update monthly and category budgets. - View weekly and monthly
spending summaries. - View category-wise spending charts. - Receive
in-app warnings at configured budget thresholds. - See income, expenses,
balance, and savings on the dashboard. - Access only their own financial
records.

## 3. Selected technology stack

The following stack is the project decision, not a menu of alternatives.
All application code must be JavaScript ES modules / JSX. TypeScript is
not permitted in this repository.

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React + Vite (JavaScript) | Responsive web application |
| Styling | Tailwind CSS | Layout and design system |
| UI components | shadcn/ui with Radix base | Reusable, accessible components; initialize with `--base radix` and `tsx: false` |
| Primitives | Radix UI | Accessible interaction primitives through shadcn components |
| Routing | React Router | Page navigation and protected layouts |
| Forms | React Hook Form + Zod resolver | Form state and validation |
| Client/server state | TanStack Query | API fetching, caching, mutations, and invalidation |
| API client | Axios | `/api/v1` requests with cookie credentials |
| Validation | Zod | Frontend forms, server request schemas, and environment validation |
| UI feedback | Sonner | Transient success/error feedback; persistent alerts use Notification records |
| Charts | Recharts | Spending analytics and dashboard charts |
| Backend | Node.js + Express 5 (ES modules) | REST API and application logic |
| Authentication | Better Auth + Prisma adapter | Registration, sign-in, sign-out, and session lifecycle |
| Logging | Pino + `pino-http` | Structured and redacted logs |
| Security middleware | Helmet, CORS allowlist, rate limiting | HTTP security and controlled API access |
| ORM | Prisma | Database access and migrations |
| Database | PostgreSQL | Persistent user and financial data |
| Date utilities | date-fns + date-fns-tz | Formatting and consistent timezone-aware periods |
| Testing | Vitest, Supertest, Playwright | Unit, API, and end-to-end tests |
| Code quality | Oxlint + Prettier | Linting and formatting |

### Non-negotiable implementation conventions

- Use `.js` and `.jsx`; do not add `.ts`, `.tsx`, `tsconfig`, interfaces,
  or a TypeScript build/type-check step.
- Use pnpm for dependency management and scripts unless the repository
  already has an approved package-manager lockfile.
- Configure shadcn/ui for the Radix base explicitly. New shadcn projects
  may default to another primitive base, so do not rely on CLI defaults.
- Better Auth uses `/api/auth/*`. The financial REST API remains under
  `/api/v1`; do not implement duplicate custom auth endpoints.
- The frontend uses Better Auth's React client for auth and Axios for
  business API calls. TanStack Query owns server-state caching.
- Use Pino with redaction. Never log passwords, cookies, tokens, secrets,
  or full financial request bodies.
- Keep server-side validation authoritative. Client validation improves
  usability but must never replace backend Zod validation.

## 4. Scope

### In scope --- MVP

-   Registration, login, logout, and protected user data.
-   Expense CRUD with amount, date, category, and description.
-   Income records for allowance and additional sources.
-   Monthly overall budgets and category budgets.
-   Transaction history with useful filters.
-   Weekly and monthly summaries.
-   Category-wise spending visualizations.
-   Budget utilization and alerts.
-   Dashboard with income, expenses, balance, and savings.
-   Responsive layouts and input validation.

### Out of scope for MVP

-   Bank-account or UPI integration.
-   Automatic transaction imports.
-   Receipt OCR and voice entry.
-   AI-generated financial advice.
-   Shared/group wallets.
-   Campus-wide spending benchmarks.
-   Native Android/iOS applications.
-   Investment, credit, tax, or loan recommendations.

These may be considered after the core system is stable.

## 5. Users and primary workflows

### Student user

1.  Creates an account and signs in.
2.  Records their monthly allowance or other income.
3.  Sets an overall monthly budget and optional category limits.
4.  Records daily expenses.
5.  Checks the dashboard and transaction history.
6.  Reviews weekly/monthly analytics.
7.  Responds to warnings when spending approaches a limit.

### Main user journey

`Register → Sign in → Add income → Set budget → Record expenses → Review dashboard/analytics → Adjust spending`

## 6. Functional workstreams

  -----------------------------------------------------------------------
  Workstream              Deliverables            Priority
  ----------------------- ----------------------- -----------------------
  Foundation              Project setup,          P0
                          database,               
                          authentication,         
                          authorization           

  Transactions            Expense and income      P0
                          CRUD, categories,       
                          history                 

  Budgeting               Monthly and category    P0
                          budgets, utilization    
                          calculations            

  Analytics               Weekly/monthly          P0
                          summaries, category     
                          breakdowns              

  Alerts                  Threshold evaluation    P0
                          and in-app              
                          notifications           

  Dashboard               Financial summary,      P0
                          budget progress, recent 
                          activity                

  Quality                 Validation, security,   P0
                          responsive UI, testing  

  Enhancements            Export, savings goals,  P1
                          recurring transactions  

  Intelligence            OCR, prediction,        P2
                          assistant, anomaly      
                          detection               
  -----------------------------------------------------------------------

## 7. Implementation phases

### Phase 1 --- Foundation

-   Initialize frontend and backend projects.
-   Configure environment variables and database connection.
-   Define Prisma schema and run initial migration.
-   Configure Better Auth with its Prisma adapter and generated auth schema.
-   Mount the Better Auth Express handler and integrate server-side session lookup.
-   Add authorization middleware and user-scoped database access.
-   Add common error handling and request validation.

**Exit condition:** A user can securely create an account, sign in, and
access only their own protected profile.

### Phase 2 --- Financial transactions

-   Implement expense create/read/update/delete.
-   Implement income create/read/update/delete.
-   Add predefined categories and category validation.
-   Build transaction history with date/category/type filters.
-   Add pagination or sensible result limits.

**Exit condition:** Transactions persist correctly and are isolated by
user.

### Phase 3 --- Budget system

-   Implement one overall monthly budget per user and month.
-   Implement category budgets linked to a month.
-   Calculate actual spending and remaining budget.
-   Handle month boundaries and timezone consistently.
-   Validate category allocations and define whether they may exceed the
    overall budget.

**Exit condition:** Budget utilization is accurate for current and
historical months.

### Phase 4 --- Analytics

-   Implement weekly and monthly aggregation endpoints.
-   Implement category totals and percentage breakdowns.
-   Add trend data for charts.
-   Verify calculations against test fixtures.

**Exit condition:** Dashboard and analytics use the same trusted
calculation rules.

### Phase 5 --- Budget monitoring and alerts

-   Evaluate overall and category budget utilization after transaction
    changes.
-   Create in-app alerts when configured thresholds are crossed.
-   Prevent duplicate alerts for the same budget threshold and period.
-   Support read/unread notification state.

**Exit condition:** Alerts are generated correctly on create, update,
and delete operations.

### Phase 6 --- Dashboard and integration

-   Display total income, expenses, balance, and savings.
-   Add budget progress, recent transactions, category chart, and
    alerts.
-   Add loading, empty, and error states.
-   Integrate all frontend pages with the API.

**Exit condition:** A user can complete the full primary journey without
manual calculations.

### Phase 7 --- Quality and release

-   Test authorization and cross-user access.
-   Test financial calculations and date boundaries.
-   Test invalid inputs and duplicate submissions.
-   Verify mobile and desktop layouts.
-   Add deployment configuration and production environment variables.
-   Prepare README, setup instructions, and demo data.

**Exit condition:** All MVP acceptance criteria pass.

## 8. Suggested screen map

  -----------------------------------------------------------------------
  Screen                              Main content
  ----------------------------------- -----------------------------------
  Register                            Name, email, password

  Login                               Email and password

  Dashboard                           Financial overview, budget
                                      progress, charts, recent activity

  Transactions                        Combined history, filters, search

  Add/Edit Expense                    Amount, date, category, description

  Income                              Income history and add/edit form

  Budgets                             Monthly total and category
                                      allocations

  Analytics                           Weekly/monthly summaries and charts

  Notifications                       Budget warnings and read state

  Settings                            Profile, currency, preferences,
                                      logout
  -----------------------------------------------------------------------

## 9. Risks and mitigations

  -----------------------------------------------------------------------
  Risk                    Impact                  Mitigation
  ----------------------- ----------------------- -----------------------
  Incorrect financial     High                    Centralize calculations
  totals                                          and test against known
                                                  examples

  Users seeing another    Critical                Enforce ownership in
  user's data                                     every query and test
                                                  authorization

  Incorrect week/month    High                    Use a documented
  boundaries                                      timezone and shared
                                                  date utility

  Duplicate budget alerts Medium                  Add threshold/period
                                                  deduplication

  Scope expansion into AI High                    Freeze MVP scope; build
                                                  enhancements only after
                                                  acceptance

  Inconsistent            Medium                  Share or mirror schemas
  frontend/backend                                and validate on the
  validation                                      server

  Sensitive data exposure Critical                Delegate credentials and
                                                  sessions to Better Auth;
                                                  secure cookies, HTTPS,
                                                  Pino redaction, and avoid
                                                  logging secrets
  -----------------------------------------------------------------------

## 10. Release plan

### Release 1 --- MVP

All seven original functional requirements and the acceptance checklist
in `SPEC.md`.

### Release 2 --- Student finance enhancements

-   Savings goals.
-   Recurring expense detection/entries.
-   CSV or PDF export.
-   Pocket-money weekly planner.
-   PWA installation and optional offline draft capture.

### Release 3 --- Intelligence layer

-   Receipt OCR with user confirmation.
-   Smart category suggestions.
-   End-of-month spending forecast.
-   Unusual spending detection.
-   Financial assistant grounded only in the user's recorded data.
-   What-if budget simulator.

## 11. Definition of done

A feature is complete only when: - Its UI and API work together. -
Server-side validation is implemented. - Ownership/authorization is
enforced. - Loading, empty, success, and error states are handled. -
Relevant tests pass. - It works at mobile and desktop widths. - It is
documented sufficiently for another developer to run and maintain it.
