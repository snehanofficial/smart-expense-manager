# CD05 Component Inventory & Consolidation Plan

Generated from a full inspection of `client/src/` after PR #2 (`776225f`).

**Design authority:** [DESIGN.md](../../DESIGN.md) (**Ledgerline Dark Finance**) and [docs/DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md).  
**Stack:** React 19, Vite 7, JavaScript/JSX only, Tailwind CSS v4, shadcn/ui (Radix base), React Router 7 (`createBrowserRouter`), TanStack Query 5, React Hook Form + Zod 3, Sonner, Lucide React, Recharts 3.

---

## Summary Counts

| Category | Files / Components | Status |
|---|---|---|
| Level 1: Native HTML patterns (semantic landmarks, `<search>`, `<form>`, `<table>`, `<dl>`) | Used across shell, forms, tables, filters | Several misuse issues flagged (missing `<search>`, missing `<caption>`/`scope`, missing skip link) |
| Level 2: shadcn/ui & Radix primitives (`client/src/components/ui/`) | 25 files | 21 active, 4 unused (`breadcrumb`, `checkbox`, `radio-group`, `switch`) |
| Level 3: Shared application components (`client/src/components/common/`) | 19 component files | 14 active, 3 bypassed by features (`SummaryMetricCard`, `TransactionRow`, `ChartPanel`), 3 unused (`FilterChip`, `GoalItem`, `WalletAccountItem`) |
| Level 3b: Layout & navigation (`client/src/components/layout/` + `app/layouts/`) | 6 layout components + 1 config + 2 redundant alias re-exports | Active; duplicate route-level `app/layouts/*` re-exports |
| Level 4: Router, providers & guards (`client/src/app/`) | 6 files + 2 index files | Active; add route-level code splitting and document title sync |
| Level 4b: Feature pages & domain components (`client/src/features/`) | 9 route pages + 13 feature components + 3 dead `*.routes.jsx` | Active; significant duplication between Dev-A and Dev-B features |
| Shared utilities & formatters | 4 `lib/` + 3 feature utility files | Duplicate `formatCurrency`/`formatMoneyString`, `shiftMonthKey`, `getInitials` |

---

## Level 2 — shadcn/ui & Radix Primitives (`client/src/components/ui/`)

| Component | File | Consumers | Radix / Base | Findings & Action |
|---|---|---|---|---|
| `AlertDialog` | `components/ui/alert-dialog.jsx` | `ConfirmDialog` | `@radix-ui/react-alert-dialog` | Valid. Add `max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain`. |
| `Avatar` | `components/ui/avatar.jsx` | `UserMenu`, `SettingsPage` | `@radix-ui/react-avatar` | Valid. Both consumers properly include `AvatarFallback`. |
| `Badge` | `components/ui/badge.jsx` | `StatusBadge`, `Dashboard*`, `Analytics*`, `NotificationsPage` | `cva` on `<span>` | Valid. Replace arbitrary `text-[11px]` / border overrides in consumers with variants. |
| `Breadcrumb` | `components/ui/breadcrumb.jsx` | None | `@radix-ui/react-slot` | Unused. Keep as installed shadcn primitive; note `BreadcrumbPage` uses `role="link" aria-disabled="true"` (standard shadcn pattern). |
| `Button` | `components/ui/button.jsx` | All pages & components | `@radix-ui/react-slot`, `cva` | Has duplicate `quiet`/`ghost` variants (keep `quiet` alias for backwards compatibility, document `ghost` as canonical). Add `pointer-events-none` guard when `asChild` + `aria-disabled`. Add `type="button"` only at call sites (native default inside forms stays `submit`). |
| `Card` | `components/ui/card.jsx` | All pages & common cards | `cva` on `<div>` | `density` variant defines empty no-op classes. Wire real `density="default" | "large"` or remove dead prop. Use `CardTitle` (`<h3>`) carefully so heading levels never skip. |
| `Checkbox` | `components/ui/checkbox.jsx` | None | `@radix-ui/react-checkbox` | Unused. Keep as installed primitive. |
| `Dialog` | `components/ui/dialog.jsx` | `TransactionFormDialog`, `MonthlyBudgetDialog`, `CategoryBudgetDialog` | `@radix-ui/react-dialog` | Add `max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain` so tall forms never clip on short screens or virtual keyboards. |
| `DropdownMenu` | `components/ui/dropdown-menu.jsx` | `UserMenu` | `@radix-ui/react-dropdown-menu` | Wrap items inside `DropdownMenuGroup` in consumers. |
| `Form` | `components/ui/form.jsx` | Auth, Settings, Transactions, Budgets dialogs | `react-hook-form`, `@radix-ui/react-slot` | Bug: `FormControl` always includes `formDescriptionId` in `aria-describedby` even when no `FormDescription` is mounted. Track description presence or omit dangling IDs. |
| `Input` | `components/ui/input.jsx` | Auth, Settings, `AmountInput`, `SearchInput`, Dashboard, Analytics | Native `<input>` | Valid. Note: Dashboard/Analytics use raw `type="month"`/`type="date"` inputs inconsistently with `DatePicker`/`BudgetsPage` month switcher. |
| `Label` | `components/ui/label.jsx` | `FormLabel`, Dashboard, Analytics | `@radix-ui/react-label` | Valid. |
| `Popover` | `components/ui/popover.jsx` | `DatePicker` | `@radix-ui/react-popover` | Valid. |
| `Progress` | `components/ui/progress.jsx` | `BudgetCard`, `GoalItem`, `BudgetsPage`, `DashboardBudgetSection` | `@radix-ui/react-progress` | Valid. Clamps `0–100`; pairs with semantic `status`. |
| `RadioGroup` | `components/ui/radio-group.jsx` | None | `@radix-ui/react-radio-group` | Unused. Keep as installed primitive. |
| `Select` | `components/ui/select.jsx` | `SettingsPage`, `TransactionFiltersBar`, `TransactionFormDialog`, `CategoryBudgetDialog` | `@radix-ui/react-select` | Bugs: `duration-120` should use `duration-[var(--motion-state-change-duration)]`; `focus:outline-2` should be `focus-visible:outline-2`. Wrap `SelectItem` in `SelectGroup` across consumers. |
| `Separator` | `components/ui/separator.jsx` | `SettingsPage` | `@radix-ui/react-separator` | Valid. |
| `Sheet` | `components/ui/sheet.jsx` | `MobileNavigationDrawer` | `@radix-ui/react-dialog` | Hardcodes `aria-label="Close navigation"`; add `closeLabel = 'Close panel'` prop and pass `'Close navigation'` from `MobileNavigationDrawer`. Add `overscroll-contain` and `overflow-y-auto`. |
| `Skeleton` | `components/ui/skeleton.jsx` | `LoadingState`, `BudgetCard`, `ChartPanel`, `SummaryMetricCard`, `TransactionListSkeleton`, `BudgetsLoadingSkeleton` | Plain `<div>` | Valid. Always pair with parent `role="status"` / `aria-busy`. |
| `Toaster` (Sonner) | `components/ui/sonner.jsx` | `AppProviders`, tests | `sonner` | Mobile: `bottom-right` overlaps fixed `MobileBottomNavigation` (56px tall). Set `mobileOffset={{ bottom: 72 }}` and `offset={{ bottom: 24, right: 24 }}` so toasts never obscure nav or content. |
| `Switch` | `components/ui/switch.jsx` | Only `design-system.test.jsx` | Custom `<button role="switch">` | Keep (tested in `design-system.test.jsx`; `@radix-ui/react-switch` is not installed). Do not install a new dependency solely for an unused primitive. |
| `Table` | `components/ui/table.jsx` | `CategoryBreakdownTable` | Native `<table>` | Scroll wrapper lacks keyboard scrollability (`tabIndex={0}` + `role="region"` + accessible name via prop). Add optional `containerLabel` / `ariaLabel` prop. |
| `Tabs` | `components/ui/tabs.jsx` | `AnalyticsPage`, `NotificationsPage` | `@radix-ui/react-tabs` | Consumers override `TabsList` with `h-11 bg-surface-raised` and `TabsTrigger` with `min-h-9`, breaking the canonical underline tab style. Remove one-off overrides and keep shared styling clean. |
| `Textarea` | `components/ui/textarea.jsx` | `TransactionFormDialog` | Native `<textarea>` | Valid. |
| `Tooltip` | `components/ui/tooltip.jsx` | `AppProviders`, `AppHeader`, `AppSidebar` | `@radix-ui/react-tooltip` | Valid. |

---

## Level 3 — Shared Application Components (`client/src/components/common/`)

| Component | File | Existing Consumers | Action | Notes |
|---|---|---|---|---|
| `AmountInput` | `components/common/AmountInput.jsx` | `TransactionFormDialog`, `MonthlyBudgetDialog`, `CategoryBudgetDialog` | **Keep & improve** | Uses `CURRENCY_SYMBOLS` (duplicate map). Reuse shared `CURRENCY_SYMBOLS` from `src/lib/format.js`. Ensure `ref` forwarding (already present). |
| `BudgetCard` | `components/common/BudgetCard.jsx` | `BudgetsPage` | **Extend & reuse** | Add optional `onDelete` action (replaces wrapper div + orphan "Remove" button in `BudgetsPage`). Replace `space-y-*` with `flex flex-col gap-*`. |
| `ChartPanel` | `components/common/ChartPanel.jsx` | **None (bypassed!)** | **Reuse in Dashboard & Analytics** | Existing shared panel was bypassed by `DashboardCategoryChart` and `AnalyticsCharts`. Reuse it so loading/empty/error/legend/summary stay consistent. |
| `ConfirmDialog` | `components/common/ConfirmDialog.jsx` | `TransactionsPageView`, `BudgetsPage` | **Keep** | Clean `AlertDialog` wrapper. |
| `DatePicker` | `components/common/DatePicker.jsx` | `TransactionFiltersBar`, `TransactionFormDialog` | **Fix API** | Does not forward `ref`, `id`, `aria-describedby`, `aria-invalid`, or `name` from Radix `Slot` (`FormControl`). Update with `React.forwardRef` and prop spreading. Add `aria-current="date"` for today and fix roving `tabIndex` when opened for a new date. |
| `EmptyState` | `components/common/EmptyState.jsx` | `NotFoundPage`, `TransactionsPageView` (BROKEN!), `BudgetsPage` (BROKEN!), `DashboardPage`, `AnalyticsPage`, `NotificationsPage`, `ChartPanel` | **Keep API + fix consumers** | Fix `TransactionsPageView` and `BudgetsPage` passing unsupported `actionLabel`/`onAction` props (silently dropped buttons!). |
| `ErrorState` | `components/common/ErrorState.jsx` | `RouteErrorBoundary`, `RequireAuth`, `TransactionsPageView` (BROKEN!), `BudgetsPage` (BROKEN!), `DashboardPage`, `AnalyticsPage`, `NotificationsPage`, `ChartPanel` | **Keep API + fix consumers** | Fix `TransactionsPageView` and `BudgetsPage` passing unsupported `actionLabel`/`onAction` props (silently dropped retry buttons!). |
| `FilterChip` | `components/common/FilterChip.jsx` | Only `design-system.test.jsx` | **Keep (tested)** | Do not delete while tested in `design-system.test.jsx`; ensure `pointer-coarse:min-h-11` on remove button too. |
| `GoalItem` | `components/common/GoalItem.jsx` | **None** | **Flag as out-of-MVP** | Savings goals are not part of the MVP spec. Leave untouched or mark deprecated in docs (do not expand). |
| `InlineAlert` | `components/common/InlineAlert.jsx` | `SignInPage`, `SignUpPage`, `SettingsPage`, `TransactionsPageView` (BROKEN!), `TransactionFormDialog` (BROKEN!), `BudgetsPage` (BROKEN!), `MonthlyBudgetDialog` (BROKEN!), `CategoryBudgetDialog` (BROKEN!) | **Fix consumers + align API** | All 5 transaction/budget callers pass `variant="danger"` (falls back to `info`!) and `description="..."` (silently dropped!). Fix callers to use canonical `variant="error"` and `message`. |
| `LoadingState` | `components/common/LoadingState.jsx` | `RequireAuth`, `RequireGuest`, `DashboardPage`, `AnalyticsPage`, `NotificationsPage` | **Extend** | Add `showMetrics = true` prop so list-only pages (`NotificationsPage`, `RequireGuest`) don't render misleading 4-KPI-card skeletons. Replace `space-y-*` with `flex flex-col gap-*`. |
| `PageContainer` | `components/common/PageContainer.jsx` | All pages, `RequireAuth`, `RequireGuest`, `NotFoundPage`, `RouteErrorBoundary` | **Keep** | Consistent `max-w-[1600px]` responsive gutter container. |
| `PageHeader` | `components/common/PageHeader.jsx` | All authenticated pages | **Keep** | Consistent single `<h1>`, description, actions slot. Ensure `text-balance` on heading and `flex flex-col gap-*`. |
| `Pagination` | `components/common/Pagination.jsx` | `TransactionsPageView` | **Reuse in `NotificationsPage`** | `NotificationsPage` duplicates pagination with hand-rolled buttons. Replace with `Pagination`. Ensure `pointer-coarse:min-h-11`. |
| `PeriodNavigator` | *(new small shared component)* | `BudgetsPage`, `DashboardPage`, `AnalyticsPage` | **Create (consolidates 3 duplicates)** | All 3 pages implement different month/week stepper UIs. One shared `PeriodNavigator` eliminates 3 inconsistent controls. |
| `SearchInput` | `components/common/SearchInput.jsx` | `TransactionFiltersBar` | **Keep** | Check `pointer-coarse:size-11` on clear button. |
| `SectionHeading` | `components/common/SectionHeading.jsx` | `BudgetsPage` (BROKEN!) | **Fix consumer** | `BudgetsPage` passes `action` instead of `actions`, so the "Add category budget" button never renders! |
| `StatusBadge` | `components/common/StatusBadge.jsx` | `BudgetCard`, `GoalItem`, `WalletAccountItem`, `SettingsPage`, `TransactionsPageView`, `BudgetsPage`, `TransactionRow` | **Reuse in Dashboard & Notifications** | Standardize icon-paired status badges (never color alone). Add `animate-spin` support or use a clean `Spinner` icon prop for updating badge. |
| `SummaryMetricCard` | `components/common/SummaryMetricCard.jsx` | **None (bypassed!)** | **Reuse in Dashboard & Analytics** | Existing shared KPI card was bypassed by both `DashboardSummaryCards` and `AnalyticsSummaryCards`. Consolidate onto `SummaryMetricCard` (extend with optional `icon`, `valueClassName`, and `footer` slot). |
| `TransactionRow` | `components/common/TransactionRow.jsx` | Only `design-system.test.jsx` (**bypassed!**) | **Extend & reuse** | Bypassed by both `TransactionList` and `DashboardRecentTransactions`. Extend with optional `actions` slot so both Expenses/Income lists and Dashboard recent transactions share one canonical row. |
| `WalletAccountItem` | `components/common/WalletAccountItem.jsx` | **None** | **Flag as out-of-MVP** | Connected bank accounts are explicitly out of MVP scope per `AGENTS.md`. Do not use; document as future-release stub. |

---

## Level 3b — Layout & Navigation (`client/src/components/layout/`)

| Component | File | Purpose | Action |
|---|---|---|---|
| `AppShell` | `components/layout/AppShell.jsx` | Persistent shell (sidebar + header + main + mobile bottom nav) | Add skip-to-content link, `id="main-content" tabIndex={-1}` on `<main>`, and `env(safe-area-inset-bottom)` padding for mobile bottom nav. |
| `AppSidebar` | `components/layout/AppSidebar.jsx` | Desktop (`232px`) / tablet (`72px`) persistent rail | Fix duplicate/redundant landmark labels (`aside` vs `nav`), add `aria-current="page"` (automatic via `NavLink`), ensure `aria-label` when collapsed to icon rail, replace `space-y-*` with `flex flex-col gap-*`. |
| `AppHeader` | `components/layout/AppHeader.jsx` | Sticky top bar (menu trigger, page label, notifications link, user menu) | Set `aria-current="page"` on notifications link when active; ensure 44px touch target on coarse pointers. |
| `MobileNavigationDrawer` & `MobileBottomNavigation` | `components/layout/MobileNavigation.jsx` | Sheet drawer + fixed 5-item bottom nav | Pass `closeLabel="Close navigation"` to `SheetContent`; add `pb-[env(safe-area-inset-bottom)]` to bottom nav; remove redundant "navigation" word in `aria-label`. |
| `UserMenu` | `components/layout/UserMenu.jsx` | Account dropdown + sign out | Wrap `DropdownMenuItem`s in `DropdownMenuGroup`; reuse shared `getInitials` from `src/lib/format.js`. |
| `AuthLayout` | `components/layout/AuthLayout.jsx` | Centered dark auth card layout | Replace `mb-8` with `gap-8`, keep semantic `<main>`. |
| `app/layouts/AppShell.jsx` & `AuthLayout.jsx` | `app/layouts/` | 1-line re-export wrappers | Keep re-exports intact for backwards compatibility with any external import, or update `route-config.jsx` to import directly from `@/components/layout/*`. |

---

## Level 4 — Shared Utilities & Duplication Map

| Duplicate | Locations | Canonical Consolidation |
|---|---|---|
| **Currency formatting** | `features/transactions/transaction-utils.js` (`formatMoneyString` — safe string grouping) vs `features/analytics/analytics.formatters.js` (`formatCurrency` — **unsafe `Number()` float!**) | Create `client/src/lib/format.js` with pure string-based `formatMoneyString`, `CURRENCY_SYMBOLS`, `getInitials`, `shiftMonthKey`, `formatMonthLabel`, `formatDateOnly`. Delegate feature helpers to it so zero float conversion remains. |
| **Month key shifting** | `features/budgets/budgets-utils.js` (`shiftMonthKey`, UTC-based) vs `features/analytics/analytics.formatters.js` (`shiftMonthKey`, local Date) | Consolidate into `client/src/lib/format.js` using pure integer arithmetic (zero timezone/DST drift!). |
| **User initials** | `components/layout/UserMenu.jsx` and `features/settings/SettingsPage.jsx` | Consolidate into `client/src/lib/format.js`. |
| **Password visibility field** | `features/auth/SignInPage.jsx` and `features/auth/SignUpPage.jsx` | Acceptable small duplication or extract a lightweight local helper inside `features/auth/`. |
| **Category donut chart** | `features/dashboard/DashboardCategoryChart.jsx` and `features/analytics/AnalyticsCharts.jsx` | Extract shared `CategoryDonutChart` inside `features/analytics/CategoryDonutChart.jsx` (or reuse `ChartPanel` + shared `CATEGORY_CHART_COLORS` constant) so both views share identical tooltip, colors, legend, and accessible summary! |
| **Dead route files** | `features/dashboard/dashboard.routes.jsx`, `features/analytics/analytics.routes.jsx`, `features/notifications/notifications.routes.jsx` | Never imported anywhere (`route-config.jsx` owns all routes). Remove or leave noted (check if any test imports them — grep confirms zero imports). |
| **Out-of-MVP common components** | `GoalItem.jsx`, `WalletAccountItem.jsx` | Not imported anywhere. Document as out-of-MVP stubs; do not expand. |

---

## Routes Audited

| Route | Guard | Page Component | Status |
|---|---|---|---|
| `/auth/sign-in` | `RequireGuest` | `SignInPage` | Audited — add `enterKeyhint`, `spellCheck={false}`, `autocomplete="username"` note, fix password toggle focus/warning |
| `/auth/sign-up` | `RequireGuest` | `SignUpPage` | Audited — same auth form improvements, `autocomplete="new-password"` already present |
| `/dashboard` | `RequireAuth` | `DashboardPage` | Audited — major consolidation (PeriodNavigator, SummaryMetricCard, ChartPanel, TransactionRow, StatusBadge, InlineAlert, sentence case, user timezone) |
| `/expenses` | `RequireAuth` | `ExpensesPage` → `TransactionsPageView(kind="expense")` | Audited — fix broken `InlineAlert`/`EmptyState`/`ErrorState` props, reuse `TransactionRow`, fix `<search>`, `SelectGroup`, `DatePicker` forwarding, `bg-success-container` |
| `/income` | `RequireAuth` | `IncomePage` → `TransactionsPageView(kind="income")` | Audited — same fixes via shared `TransactionsPageView` |
| `/budgets` | `RequireAuth` | `BudgetsPage` | Audited — fix broken `SectionHeading` `action`→`actions`, broken `InlineAlert`/`EmptyState`/`ErrorState` props, reuse `PeriodNavigator`, integrate `onDelete` in `BudgetCard` |
| `/analytics` | `RequireAuth` | `AnalyticsPage` | Audited — reuse `PeriodNavigator`, `SummaryMetricCard`, `ChartPanel`, shared `formatMoneyString`, accessible `<table>` (`<caption>` + `<th scope="col">`), canonical `Tabs`, user timezone, lazy-load chunk |
| `/notifications` | `RequireAuth` | `NotificationsPage` | Audited — reuse `Pagination`, `StatusBadge`, `LoadingState showMetrics={false}`, remove decorative left stripe, canonical `Tabs`, user timezone, per-item pending state |
| `/settings` | `RequireAuth` | `SettingsPage` | Audited — reuse shared `getInitials`, remove em dashes, `SelectGroup`, clean outdated `/account` note check, `flex flex-col gap-*` |
| `*` | None | `NotFoundPage` | Audited — wrap in `<main>` landmark for guests |
