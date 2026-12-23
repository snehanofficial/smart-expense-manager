# CD05 Frontend UI/UX Audit Report

**Scope:** Frontend-only (`client/src/**` and `client/index.html`). No backend endpoints, schemas, or business/financial calculations were altered.  
**Skills applied:** `ui-ux-engineering`, `modern-web-guidance`, `shadcn`, `antislop` (active in `during` mode), `vercel-react-best-practices`, `web-design-guidelines`.  
**Companion inventory:** [docs/ui/component-inventory.md](./component-inventory.md)

---

## Executive Summary

A full post-merge audit of `client/src/` after PR #2 (`776225f`) uncovered **3 critical silent runtime bugs** caused by mismatched component prop contracts (`InlineAlert`, `EmptyState`/`ErrorState`, `SectionHeading`), **1 broken design token** (`bg-success-subtle`), **1 unsafe floating-point currency formatter** (`formatCurrency` using `Number()`), **significant cross-feature duplication** between Dev-A and Dev-B modules (3 different month pickers, 2 transaction list implementations, 2 pagination implementations, 2 currency formatters, 2 KPI card patterns, 2 chart panels), and several **WCAG 2.2 AA & Modern Web Guidance gaps** (missing skip link, missing dynamic page titles, dangling `aria-describedby` in `FormControl`, unforwarded `DatePicker` ref/props, missing `<search>` landmark, missing table `<caption>`/`scope`/keyboard scroll region, `< 44px` coarse-pointer targets, toast/bottom-nav overlap on mobile, and missing route-level code splitting for `recharts`).

---

## Findings by Severity

### Critical (Broken User Functionality)

1. **`InlineAlert` props silently dropped in 5 components**
   - Files: `TransactionsPageView.jsx`, `TransactionFormDialog.jsx`, `BudgetsPage.jsx`, `MonthlyBudgetDialog.jsx`, `CategoryBudgetDialog.jsx`.
   - Cause: Callers pass `variant="danger"` (unknown variant falls back to `info` blue) and `description="..."` (ignored because `InlineAlert` reads `message ?? children`).
   - Impact: Validation/API/overallocation/date-range alerts render with wrong severity and missing body copy.
   - Fix: Update all callers to `variant="error"` / `message={...}`.

2. **`EmptyState` & `ErrorState` CTAs silently dropped on Transactions, Income, and Budgets**
   - Files: `TransactionsPageView.jsx`, `BudgetsPage.jsx`.
   - Cause: Callers pass `actionLabel` + `onAction`; `EmptyState` expects `action` (ReactNode) and `ErrorState` expects `onRetry` + `retryLabel`.
   - Impact: Users see no "Try again", "Clear filters", "Add expense", "Add income", or "Set monthly budget" buttons in empty or error states.
   - Fix: Pass canonical `action={<Button .../>}` and `onRetry`/`retryLabel`.

3. **`SectionHeading` action silently dropped on Budgets**
   - File: `BudgetsPage.jsx`.
   - Cause: Passes `action={...}` instead of `actions={...}`.
   - Impact: The "Add category budget" button never renders when an overall budget is set.
   - Fix: Rename prop to `actions`.

### High (Correctness, Design System & Core Accessibility)

4. **Floating-point money formatting in `analytics.formatters.js`**
   - `formatCurrency()` converts decimal strings via `Number(amountString)`, violating `AGENTS.md` §5 ("Do not calculate/format financial totals with binary floating-point arithmetic").
   - Fix: Consolidate onto pure string-based `formatMoneyString()` in `client/src/lib/format.js`.

5. **Non-existent CSS token `bg-success-subtle` in `TransactionList.jsx`**
   - Fix: Use canonical `bg-success-container` (via shared `TransactionRow`).

6. **Broken `FormControl` slot wiring in `DatePicker.jsx`**
   - `DatePicker` did not forward `ref`, `id`, `aria-describedby`, or `aria-invalid` from Radix `Slot`. Label clicks failed and errors were not associated with the trigger.
   - Fix: Use `React.forwardRef` and forward ARIA/DOM attributes onto the trigger button.

7. **Dangling `aria-describedby` in `components/ui/form.jsx`**
   - `FormControl` referenced `formDescriptionId` even when no `FormDescription` rendered.
   - Fix: Track whether a `FormDescription` is actually mounted via context (or only include IDs present in the DOM).

8. **Dialog & Sheet overflow on short viewports / virtual keyboards**
   - `DialogContent` and `AlertDialogContent` lacked `max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain`.
   - `SheetContent` lacked `overscroll-contain overflow-y-auto` and hardcoded `aria-label="Close navigation"`.

9. **Mobile touch targets & toast overlap**
   - `TransactionList` edit/delete icons (`size-9`), `BudgetsPage` month chevrons (`size-9`), and `Pagination` buttons lacked `pointer-coarse:min-h-11` / `pointer-coarse:min-w-11`.
   - `Sonner` `Toaster` at `bottom-right` overlaps the fixed `MobileBottomNavigation` (56px) on mobile.
   - Fix: Add `pointer-coarse:` sizing and `mobileOffset` on `Toaster`.

10. **Cross-module duplication (Dev-A vs Dev-B merge drift)**
    - 3 inconsistent month/period pickers -> unify with `PeriodNavigator`.
    - 2 transaction list implementations -> unify with `TransactionRow`.
    - 2 pagination implementations -> unify with `Pagination`.
    - 2 KPI card patterns -> unify with `SummaryMetricCard`.
    - 2 chart panel patterns + duplicated donut chart -> unify with `ChartPanel` + shared `CategoryDonutChart`.
    - 2 currency formatters, 2 `shiftMonthKey` functions, 2 `getInitials` functions -> unify in `src/lib/format.js`.

### Medium (WCAG 2.2 AA, Modern Web Guidance & Design Token Consistency)

11. **Missing skip link, dynamic document `<title>`, and `<meta name="theme-color">`**
    - Add skip link in `AppShell.jsx` targeting `<main id="main-content" tabIndex={-1}>`.
    - Add route-level title sync (`Page Title | Ledgerline`) and `<meta name="theme-color" content="#0b0e0c" />`.
    - Wrap `NotFoundPage` in `<main>` when rendered outside `AppShell`.

12. **Redundant ARIA landmark names & missing `aria-current="page"`**
    - `AppSidebar` / `MobileNavigation`: `<nav aria-label="Primary navigation">` reads "Primary navigation, navigation". Use `aria-label="Primary"`, `"Mobile menu"`, `"Quick links"`.
    - `AppHeader`: Add `aria-current="page"` on notifications link when active.

13. **Form semantics & autofill polish**
    - `TransactionFiltersBar`: Wrap filter form controls in semantic `<search>`.
    - `SignInPage` / `SignUpPage`: Add `spellCheck={false}`, `autoCapitalize="none"`, `enterKeyHint`, `required`, and keep `autoComplete="username"` / `"current-password"` / `"new-password"` per Modern Web Guidance.
    - All `SelectContent` usages: Wrap `SelectItem` in `SelectGroup` per shadcn composition rules.
    - `ui/select.jsx`: Replace `duration-120` with `duration-[var(--motion-state-change-duration)]` and `focus:outline-2` with `focus-visible:outline-2`.

14. **Data tables & charts accessibility**
    - `ui/table.jsx`: Make scroll wrapper keyboard-focusable (`tabIndex={0}` + `role="region"` + `aria-label`/`aria-labelledby` prop).
    - `CategoryBreakdownTable`: Add `<caption>` (visually hidden or visible) and `scope="col"` on `<TableHead>`.
    - Ensure chart containers have concise accessible names paired with tabular value breakdowns.

15. **Typography, copy & anti-slop polish**
    - Remove `uppercase tracking-wider` overrides on KPI/section titles in `Dashboard*` and `Analytics*` (follow Ledgerline sentence case + `antislop` R-06).
    - Replace em dashes (`—`) in `auth-schemas.js` currency labels and `SettingsPage.jsx` fallback with plain punctuation (`:` / `,` / `Not available`) per `antislop` R-02.
    - Use proper minus sign `−` (`\u2212`) instead of hyphen `-` for expenses in `DashboardRecentTransactions.jsx`.
    - Replace decorative `border-l-4` left stripes on `NotificationsPage` unread cards with restrained semantic border/surface styling (`StatusBadge` already conveys severity).
    - Remove arbitrary `rounded-md` / `text-base` / `text-xs` overrides fighting semantic `type-*` utilities and `Card` tokens.
    - Replace `space-y-*` with `flex flex-col gap-*` across modified components.
    - Replace outdated `SettingsPage` copy if `/account` is mounted (verified mounted at `server/src/routes/index.js:46`).

16. **Timezone & mutation state consistency**
    - Pass user `session?.user?.timezone` into `getDefaultMonthKey`, `getDefaultWeekStart`, and `NotificationsPage` timestamp formatting.
    - In `NotificationsPage`, only disable the specific notification's "Mark as read" button while in flight (`markReadMutation.isPending && markReadMutation.variables === item.id`).

17. **Performance — Route-level code splitting**
    - Lazy-load `DashboardPage` and `AnalyticsPage` (which pull in `recharts`) via `React.lazy` + `Suspense` so initial auth/settings/transaction loads avoid shipping charting JS upfront.
    - Measure production bundle output before and after.

### Low / Out-of-Scope Notes

- Unused primitives retained for shadcn completeness: `breadcrumb.jsx`, `checkbox.jsx`, `radio-group.jsx`, `switch.jsx`.
- Out-of-MVP common components retained without expansion: `GoalItem.jsx`, `WalletAccountItem.jsx` (do not wire bank-sync or savings goals into MVP).
- Dead unreferenced route files: `dashboard.routes.jsx`, `analytics.routes.jsx`, `notifications.routes.jsx` (safe to remove after confirming no references).
- `client/components.json`: `pnpm dlx shadcn@latest info --json` reports invalid configuration on shadcn CLI v4 (`"base": "radix"` field mismatch); left unchanged to avoid unrequested config churn.
- Root `pnpm lint` currently lints `.agents/skills/` scripts; `oxlint client/src` passes with 0 warnings / 0 errors.

---

## Stage-by-Stage Remediation Plan

1. **Shared foundations** (`lib/format.js`, `index.html`, `styles/globals.css`, `ui/*` fixes, `common/*` improvements + `PeriodNavigator`).
2. **Application shell** (`AppShell`, `AppSidebar`, `AppHeader`, `MobileNavigation`, `UserMenu`, `route-config.jsx` lazy loading + title sync).
3. **Feature refactoring** (Transactions, Budgets, Dashboard, Analytics, Notifications, Auth, Settings).
4. **Cleanup** (remove dead `*.routes.jsx` files).
5. **Verification** (unit/component tests, lint, format check, production build + chunk comparison, visual/responsive browser inspection if available).
