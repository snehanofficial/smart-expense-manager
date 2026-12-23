# Smart Expense Manager ---Product and Software Requirements Specification

## 1. Document purpose

This document defines the requirements for a Smart Personal
Expense and Budget Management System for college students. It separates
requirements stated in the project brief from implementation decisions
proposed for the MVP.

## 2. Problem statement

Students often receive a fixed monthly allowance or manage their own
income. They spend on food, transportation, entertainment, shopping,
academic needs, and other activities without consistently recording
transactions. This makes it difficult to understand spending patterns,
control unnecessary expenses, and plan a monthly budget.

The system will provide a user-friendly way to record income and
expenses, categorize transactions, create budgets, view reports, and
receive alerts when spending approaches or exceeds budget limits.

## 3. Product objectives

-   Maintain a clear record of personal income and expenses.
-   Allow monthly and category-wise budget planning.
-   Present weekly/monthly summaries and category-wise spending charts.
-   Warn users when budget limits are approaching or exceeded.
-   Present income, expenses, balance, and savings in one dashboard.
-   Protect each user's financial information from other users.

## 4. User and operating assumptions

### Primary user

A college student who manages an allowance, stipend, part-time income,
scholarship, or other personal funds.

### Proposed MVP assumptions

These are implementation defaults, not additional statements from the
original brief: - The first release is a responsive web application. - A
user account owns its own transactions, budgets, and notifications. -
The default currency is INR, configurable in the future. - Budgets use
calendar months. - Budget alerts are in-app notifications. - Suggested
alert thresholds are 80%, 90%, and over 100%. - Savings in the MVP is
calculated as income minus expenses for the selected period; savings
goals are a later enhancement.

## 5. Functional requirements

**Module ownership note:** Owners listed below are accountable end-to-end across client and server implementation. Ownership assigns delivery responsibility only; it does not remove, weaken or change any requirement or acceptance criterion. See `foundations.md` and `ARCHITECTURE.md` for module boundaries and public interface rules.

### FR-01 --- User registration and login
**End-to-end module owner:** Dev-A — Identity & Account.



**Priority:** P0

The system shall: - Allow a new user to register with name, email, and
password. - Validate required fields and email format. - Prevent
duplicate accounts for the same email. - Store passwords using a secure
password-hashing algorithm. - Allow registered users to log in and log
out. - Protect authenticated routes and API endpoints. - Restrict every
user's financial records to that user.

**Acceptance criteria** - A valid registration creates one account. -
Invalid or duplicate registration is rejected with a useful message. -
Correct credentials permit login; incorrect credentials do not. -
Unauthenticated users cannot access protected financial endpoints. -
User A cannot read, update, or delete User B's records by changing an
ID.

### FR-02 --- Expense management
**End-to-end module owner:** Dev-A — Transactions.



**Priority:** P0

The system shall allow users to add, view, edit, and delete expenses.

Each expense shall contain: - Amount. - Transaction date. - Category. -
Description.

Suggested default categories: - Food. - Transportation. -
Entertainment. - Shopping. - Academic. - Healthcare. - Personal care. -
Miscellaneous.

**Proposed validation** - Amount must be greater than zero and use a
supported precision. - Date must be valid. - Category must exist and be
available to the user. - Description may be optional but should have a
sensible maximum length. - A delete action should require confirmation
in the UI.

**Acceptance criteria** - A valid expense appears in transaction history
and updates financial summaries. - Editing an expense updates all
relevant summaries and budget utilization. - Deleting an expense removes
it from totals and recalculates budget utilization. - Invalid amounts,
dates, and categories are rejected by the server.

### FR-03 --- Income management
**End-to-end module owner:** Dev-A — Transactions.



**Priority:** P0

The system shall allow users to record: - Monthly allowance. - Other
income sources.

Suggested sources: - Allowance. - Part-time employment. - Freelancing. -
Scholarship. - Internship stipend. - Gift. - Other.

**Proposed MVP operations:** Add, view, edit, and delete income records.

Each income record should contain amount, date, source/category, and
optional description.

**Acceptance criteria** - A user can record allowance and additional
income. - Income history is available for a selected period. - Income
totals update after create, edit, and delete operations. - Income
records are private to their owner.

### FR-04 --- Budget planning
**End-to-end module owner:** Dev-A — Budget Management.



**Priority:** P0

The system shall allow users to: - Set a monthly overall budget. - Set
category-wise budgets for a month. - View budget utilization and
remaining amount. - Edit existing budgets. - Maintain budgets for
different months.

**Proposed rules** - One overall budget per user per calendar month. - A
category budget is unique per user, month, and category. - Utilization =
eligible expense total / budget limit × 100. - Remaining budget = budget
limit − eligible expense total. - The UI should clearly indicate when
category allocations exceed the overall budget. The initial
implementation may warn rather than block, unless the product owner
chooses a stricter rule.

**Acceptance criteria** - A user can create and update a monthly
budget. - A user can create and update category limits. - Actual
spending and remaining amounts match the underlying transactions. -
Historical month budgets remain associated with their correct month.

### FR-05 --- Expense analytics
**End-to-end module owner:** Dev-B — Analytics & Reporting.



**Priority:** P0

The system shall: - Generate weekly expense summaries. - Generate
monthly expense summaries. - Display category-wise spending charts.

**Recommended MVP metrics** - Total expenditure for the selected
week/month. - Category-wise totals. - Category percentage of total
expenditure. - Average daily expenditure for the selected period. -
Highest-spending category. - Comparison with the previous equivalent
period, where data exists.

**Recommended charts** - Doughnut/pie chart for category distribution. -
Bar chart for weekly spending. - Line or bar chart for monthly trends. -
Progress bars for budget utilization.

**Acceptance criteria** - Weekly and monthly totals include only
transactions in the selected period. - Category totals add up to the
period's expense total. - Empty periods show a helpful empty state
rather than misleading values. - Chart values match the corresponding
summary totals.

### FR-06 --- Budget alerts
**End-to-end module owner:** Dev-B — Budget Alerts & Notifications.



**Priority:** P0

The system shall notify users when spending approaches or exceeds a
defined budget.

**Suggested default thresholds** - 80%: approaching budget. - 90%: near
budget limit. - Greater than 100%: budget exceeded.

Thresholds are configurable implementation defaults, not fixed values in
the problem statement.

The MVP shall display alerts in the application. Browser or mobile push
notifications may be added later.

**Acceptance criteria** - Crossing a threshold creates an in-app
notification. - Alerts identify whether the overall or a category budget
was affected. - Duplicate alerts for the same threshold and budget
period are avoided. - Updating or deleting a transaction recalculates
utilization; the system must not leave stale budget figures. -
Notifications can be marked as read.

### FR-07 --- Dashboard
**End-to-end module owner:** Dev-B — Dashboard.



**Priority:** P0

The dashboard shall display: 1. Total income. 2. Total expenses. 3.
Balance. 4. Savings.

**Proposed definitions** - Total income = sum of income records in the
selected period. - Total expenses = sum of expense records in the
selected period. - Balance = total income − total expenses. - Savings =
income − expenses for the selected period in the MVP. This is a
calculated amount, not a separate savings account balance.

Recommended additional components: - Monthly budget progress. - Recent
transactions. - Category spending chart. - Latest budget alerts. -
Quick-add expense action. - Weekly spending summary.

**Acceptance criteria** - All four required figures are visible. - The
selected period is clear. - Values agree with transaction history and
analytics. - The dashboard handles a new account with no transactions.

## 6. Non-functional requirements

### NFR-01 --- Security and privacy

-   Passwords must never be stored in plaintext.
-   Authenticated endpoints must enforce ownership checks.
-   Secrets must be stored in environment variables.
-   Production traffic must use HTTPS.
-   Server errors must not expose stack traces or secrets to clients.
-   Sensitive authentication data must not be written to application
    logs.

### NFR-02 --- Data integrity

-   Store monetary values using a decimal/numeric database type, not
    floating-point.
-   Validate all financial input on the server.
-   Use database constraints and transactions where appropriate.
-   Use a consistent timezone and period-boundary policy.

### NFR-03 --- Usability

-   Forms should have clear labels and validation messages.
-   The interface should provide loading, empty, success, and error
    states.
-   Destructive actions should require confirmation.
-   Financial summaries should identify their date range and currency.

### NFR-04 --- Responsiveness

-   Core workflows must work on mobile, tablet, and desktop.
-   Tables should adapt to narrow screens.
-   Touch targets and form controls should be usable on mobile.

### NFR-05 --- Maintainability

-   Keep routes, controllers, services, validation, and database access
    separated.
-   Centralize financial calculations and date utilities.
-   Keep future intelligence features independent of core transaction
    workflows.

### NFR-06 --- Performance

-   Use pagination or date filters for transaction history.
-   Add indexes for user IDs, transaction dates, and budget-period
    lookups.
-   Avoid fetching all historical transactions for every dashboard
    request.

## 7. Data requirements

Core entities: - User. - Expense. - Income. - Category. -
MonthlyBudget. - CategoryBudget. - Notification.

All financial entities must be associated with an owning user, directly
or through a parent record. The server must derive the owner from the
authenticated session, not trust a user ID supplied by the client.

## 8. Business rules and unresolved decisions

  Topic              MVP proposal                                   Status
  ------------------ ---------------------------------------------- ---------------------
  Authentication     Better Auth email/password                     Selected
  Categories         Predefined defaults; custom categories later   Proposed
  Income CRUD        Add, view, edit, delete                        Proposed
  Budget period      Calendar month                                 Proposed
  Alert thresholds   80%, 90%, over 100%                            Suggested defaults
  Savings            Income minus expenses                          Proposed definition
  Currency           INR default; store currency code               Proposed
  Notifications      In-app                                         Proposed
  Mobile             Responsive web app, PWA-ready                  Proposed
  AI features        Not part of MVP                                Deferred

## 9. Traceability checklist

-   [ ] Registration and login work.
-   [ ] Users can access only their own data.
-   [ ] Expenses can be added, viewed, edited, and deleted.
-   [ ] Expense amount, date, category, and description are stored.
-   [ ] Income supports allowance and additional sources.
-   [ ] Monthly budgets can be created and managed.
-   [ ] Category-wise budgets can be created and managed.
-   [ ] Weekly summaries are correct.
-   [ ] Monthly summaries are correct.
-   [ ] Category-wise charts are correct.
-   [ ] Approaching-budget alerts work.
-   [ ] Exceeded-budget alerts work.
-   [ ] Dashboard displays income.
-   [ ] Dashboard displays expenses.
-   [ ] Dashboard displays balance.
-   [ ] Dashboard displays savings.
-   [ ] Mobile and desktop layouts work.
-   [ ] Financial totals are consistent across the application.
