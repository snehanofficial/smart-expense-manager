# Design System Implementation Guide

Authoritative token source: [DESIGN.md](../DESIGN.md) (**Ledgerline Dark Finance**).  
CSS implementation:
- `client/src/styles/tokens.css` — Raw CSS custom properties for colors, typography, spacing, radii, elevation, and motion.
- `client/src/styles/globals.css` — Tailwind CSS v4 `@theme` mapping, base layer rules, focus outlines, cursor affordances, and reduced-motion overrides.

If this guide and `DESIGN.md` ever conflict, `DESIGN.md` YAML token values win.

---

## 1. Visual identity summary

- **Dark-only workspace**: Canvas `#0B0E0C`, card surface `#1D211E`, raised surface `#252A26`, sunken input `#121613`. Do **not** add a light theme toggle.
- **Primary accent**: Pale sage-lime `#C8DD8A` with `#171B12` foreground (`--color-on-primary`). Reserve for the single primary action per view group, active budget progress, selected navigation markers, and keyboard focus rings.
- **Semantic colors**: Secondary/mint `#3CCF98`, success `#61D6A7`, warning `#F0C779`, danger `#EF8E88`, info `#8EB8EE` paired with their matching container tokens (`success-container`, `warning-container`, `danger-container`, `info-container`).
- **Typography**: Inter only, weights `400`, `500`, and `600`. Sentence case for headings and labels. Apply `tabular-nums` (`font-feature-settings: "tnum" 1`) to every monetary amount, percentage, and aligned numeric column.
- **Elevation**: Tonal layering + 1px borders (`border-subtle`, `border-default`, `border-strong`). Only modal dialogs use shadow (`0 16px 48px rgba(0, 0, 0, 0.32)`). No glassmorphism, gradients, blur panels, or glow effects.

---

## 2. Installed component layers

### `client/src/components/ui/` (shadcn/ui on Radix primitives)

All components are JavaScript (`.jsx`), configured with `components.json` (`"tsx": false`, Radix base). Use these directly instead of inventing parallel primitives:

- Actions & inputs: `Button`, `Input`, `Textarea`, `Label`, `Select`, `Checkbox`, `RadioGroup`, `Form`
- Overlays & menus: `Dialog`, `AlertDialog`, `Sheet`, `DropdownMenu`, `Popover`, `Tooltip`
- Data & layout: `Card`, `Table`, `Badge`, `Skeleton`, `Progress`, `Tabs`, `Separator`, `Avatar`, `Breadcrumb`
- Feedback: `Sonner` (`Toaster` mounted once in `AppProviders`)

### `client/src/components/common/` (Application patterns)

- `PageContainer` — Max-width (`1600px`) responsive padding container (`16px` mobile, `24px` laptop, `32px` desktop).
- `PageHeader` — Minimum `64px` header with title (`headline-xl`), description, and action slot (one primary action max).
- `SectionHeading` — Consistent `headline-lg` / `headline-md` section header with optional description and action.
- `LoadingState` — Dimension-matched skeleton layout (never decorative spinners for full page loads).
- `EmptyState` — Concise heading, one sentence explaining what is missing, and one direct next action. No decorative illustrations.
- `ErrorState` — Explains what failed, reassures saved data was unchanged, and provides a retry action.
- `ConfirmDialog` — Built on `AlertDialog` for destructive actions. Cancel is safe default; confirm uses danger variant.

### `client/src/components/layout/` (Navigation & shells)

- `AppShell` — Persistent desktop sidebar (`232px`), tablet icon rail (`72px`), mobile header + sheet menu + bottom navigation (max 5 top-level destinations).
- `AppSidebar` — Brand header, grouped navigation links, active route indicator (selected surface + primary marker).
- `AppHeader` — Compact top bar with mobile menu trigger, breadcrumb/context, and `UserMenu`.
- `MobileNavigation` — Sheet drawer for full route access plus compact bottom navigation for the 5 core destinations.
- `UserMenu` — Initials-based `Avatar`, account details, settings link, and Better Auth sign-out action.
- `AuthLayout` — Calm centered dark surface layout for `/auth/sign-in` and `/auth/sign-up`.

---

## 3. Accessibility and state rules

- **Focus**: `2px solid var(--color-border-focus)` with `2px` offset on `:focus-visible`. Never remove outlines without replacement.
- **Hit targets**: Minimum `44px × 44px` on touch devices; desktop compact buttons `40px` high.
- **Cursors**: Enabled interactive controls use `cursor: pointer`; disabled controls use `cursor: not-allowed` (set in base layer).
- **Color independence**: Always pair semantic colors with text, icons, or leading `+` / `−` signs.
- **Reduced motion**: Under `prefers-reduced-motion: reduce`, durations and delays drop to `0ms`.
- **UI states**: Every data view must handle loading, empty, error, and populated states.

---

## 4. Usage guidelines for Dev-A

- Never hardcode hex colors, arbitrary spacing, or one-off border radii. Use CSS variables or Tailwind theme classes (`bg-surface`, `text-on-surface-secondary`, `border-border-subtle`, `rounded-lg`, etc.).
- Budget progress thresholds are fixed: `< 80%` normal (`primary`), `80%–100%` warning (`warning`), `> 100%` danger (`danger`). Clamp bar fill to `100%` and show true percentage in text.
- Use `Sonner` for transient confirmations ("Expense added.", "Budget created."). Never put sensitive account identifiers or financial amounts in toasts. Persistent budget threshold alerts live in `/notifications`.
