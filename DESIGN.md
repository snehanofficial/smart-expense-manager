---
version: alpha
name: Ledgerline Dark Finance
description: A complete dark-mode design system for a smart personal expense, transaction, wallet, goals,
  analytics, and budget management web application. All values in this document are normative. Implementations
  must use these tokens and state definitions without inventing visual values.
colors:
  primary: '#C8DD8A'
  on-primary: '#171B12'
  primary-hover: '#D5E7A0'
  primary-pressed: '#B6CC79'
  primary-disabled: '#89966A'
  on-primary-disabled: '#171B12'
  secondary: '#3CCF98'
  on-secondary: '#071B12'
  success: '#61D6A7'
  on-success: '#071B12'
  warning: '#F0C779'
  on-warning: '#211A0B'
  danger: '#EF8E88'
  on-danger: '#261010'
  info: '#A6C8F5'
  on-info: '#101C2A'
  dark:
    background: '#0B0E0C'
    surface: '#1D211E'
    surface-raised: '#252A26'
    surface-sunken: '#121613'
    surface-hover: '#2C322D'
    surface-pressed: '#303831'
    surface-selected: '#353D2D'
    on-surface: '#F0F3EC'
    on-surface-secondary: '#C0C7BB'
    on-surface-muted: '#AAB2A5'
    on-surface-disabled: '#858D80'
    border-subtle: '#3B433C'
    border-default: '#4A544B'
    border-strong: '#657064'
    border-focus: '#C8DD8A'
    overlay: '#000000A6'
    success-container: '#18382B'
    warning-container: '#3B301B'
    danger-container: '#3F2424'
    info-container: '#16263A'
    chart-grid: '#343B35'
    chart-neutral: '#858D82'
    scrim: '#000000B8'
  danger-hover: '#F5A19B'
  danger-pressed: '#D97873'
  danger-disabled: '#80504D'
typography:
  display:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.04em
  headline-xl:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.45
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.3
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.3
  metric-xl:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.04em
    fontFeature: '"tnum" 1'
  metric-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.03em
    fontFeature: '"tnum" 1'
  metric-md:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.02em
    fontFeature: '"tnum" 1'
  metric-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.25
    fontFeature: '"tnum" 1'
  data-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: '"tnum" 1'
rounded:
  none: 0px
  xs: 6px
  sm: 10px
  md: 14px
  lg: 18px
  xl: 24px
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 32px
  4xl: 40px
  5xl: 48px
  6xl: 64px
  page-gutter: 32px
  page-gutter-mobile: 16px
  section-gap: 24px
  section-gap-large: 32px
  card-padding: 16px
  card-padding-large: 20px
  control-height: 40px
  control-height-touch: 44px
  sidebar-width: 232px
  sidebar-collapsed-width: 72px
  content-max-width: 1600px
  desktop-columns: 12
  tablet-columns: 8
  mobile-columns: 4
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  control-press:
    duration: 80ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
  dialog-enter:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  dialog-exit:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-in
  progress-update:
    duration: 400ms
    delay: 0ms
    timingFunction: ease-in-out
  toast-enter:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    typography: '{typography.label-lg}'
    rounded: '{rounded.sm}'
    height: 40px
    padding: 0 16px
  button-primary-hover:
    backgroundColor: '{colors.primary-hover}'
    textColor: '{colors.on-primary}'
  button-primary-pressed:
    backgroundColor: '{colors.primary-pressed}'
    textColor: '{colors.on-primary}'
  button-primary-focus:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    borderColor: '{colors.dark.border-focus}'
  button-primary-disabled:
    backgroundColor: '{colors.primary-disabled}'
    textColor: '{colors.on-primary-disabled}'
  button-primary-loading:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
  button-secondary:
    backgroundColor: '{colors.dark.surface-raised}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.dark.border-default}'
    typography: '{typography.label-lg}'
    rounded: '{rounded.sm}'
    height: 40px
    padding: 0 16px
  button-secondary-hover:
    backgroundColor: '{colors.dark.surface-hover}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.dark.border-strong}'
  button-secondary-pressed:
    backgroundColor: '{colors.dark.surface-pressed}'
    textColor: '{colors.dark.on-surface}'
  button-secondary-focus:
    borderColor: '{colors.dark.border-focus}'
  button-secondary-disabled:
    backgroundColor: '{colors.dark.surface}'
    textColor: '{colors.dark.on-surface-disabled}'
    borderColor: '{colors.dark.border-subtle}'
  button-quiet:
    backgroundColor: transparent
    textColor: '{colors.dark.on-surface-secondary}'
    typography: '{typography.label-md}'
    rounded: '{rounded.sm}'
    height: 40px
    padding: 0 12px
  button-quiet-hover:
    backgroundColor: '{colors.dark.surface-hover}'
    textColor: '{colors.dark.on-surface}'
  button-quiet-pressed:
    backgroundColor: '{colors.dark.surface-pressed}'
  button-quiet-focus:
    borderColor: '{colors.dark.border-focus}'
  button-quiet-disabled:
    backgroundColor: transparent
    textColor: '{colors.dark.on-surface-disabled}'
  button-danger:
    backgroundColor: '{colors.danger}'
    textColor: '{colors.on-danger}'
    typography: '{typography.label-lg}'
    rounded: '{rounded.sm}'
    height: 40px
    padding: 0 16px
  button-danger-hover:
    backgroundColor: '{colors.danger-hover}'
    textColor: '{colors.on-danger}'
  button-danger-pressed:
    backgroundColor: '{colors.danger-pressed}'
    textColor: '{colors.on-danger}'
  button-danger-disabled:
    backgroundColor: '{colors.danger-disabled}'
    textColor: '{colors.dark.on-surface-disabled}'
  button-icon:
    backgroundColor: transparent
    textColor: '{colors.dark.on-surface-secondary}'
    rounded: '{rounded.sm}'
    size: 40px
  button-icon-hover:
    backgroundColor: '{colors.dark.surface-hover}'
    textColor: '{colors.dark.on-surface}'
  button-icon-pressed:
    backgroundColor: '{colors.dark.surface-pressed}'
    textColor: '{colors.dark.on-surface}'
  button-icon-focus:
    borderColor: '{colors.dark.border-focus}'
  button-icon-disabled:
    backgroundColor: transparent
    textColor: '{colors.dark.on-surface-disabled}'
  input-default:
    backgroundColor: '{colors.dark.surface-sunken}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.dark.border-default}'
    typography: '{typography.body-md}'
    rounded: '{rounded.sm}'
    height: 44px
    padding: 0 12px
  input-hover:
    backgroundColor: '{colors.dark.surface-sunken}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.dark.border-strong}'
  input-focus:
    backgroundColor: '{colors.dark.surface-sunken}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.dark.border-focus}'
  input-error:
    backgroundColor: '{colors.dark.surface-sunken}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.danger}'
  input-success:
    backgroundColor: '{colors.dark.surface-sunken}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.success}'
  input-disabled:
    backgroundColor: '{colors.dark.surface}'
    textColor: '{colors.dark.on-surface-disabled}'
    borderColor: '{colors.dark.border-subtle}'
  input-readonly:
    backgroundColor: '{colors.dark.surface}'
    textColor: '{colors.dark.on-surface-secondary}'
    borderColor: '{colors.dark.border-subtle}'
  card-default:
    backgroundColor: '{colors.dark.surface}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.dark.border-subtle}'
    rounded: '{rounded.lg}'
    padding: '{spacing.card-padding}'
  card-hover:
    backgroundColor: '{colors.dark.surface-hover}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.dark.border-default}'
  card-selected:
    backgroundColor: '{colors.dark.surface-selected}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.primary}'
  card-disabled:
    backgroundColor: '{colors.dark.surface}'
    textColor: '{colors.dark.on-surface-disabled}'
    borderColor: '{colors.dark.border-subtle}'
  nav-item-default:
    backgroundColor: transparent
    textColor: '{colors.dark.on-surface-secondary}'
    typography: '{typography.body-md}'
    rounded: '{rounded.sm}'
    height: 40px
    padding: 0 12px
  nav-item-hover:
    backgroundColor: '{colors.dark.surface-hover}'
    textColor: '{colors.dark.on-surface}'
  nav-item-active:
    backgroundColor: '{colors.dark.surface-selected}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.primary}'
  nav-item-focus:
    borderColor: '{colors.dark.border-focus}'
  nav-item-disabled:
    backgroundColor: transparent
    textColor: '{colors.dark.on-surface-disabled}'
  chip-default:
    backgroundColor: '{colors.dark.surface-raised}'
    textColor: '{colors.dark.on-surface-secondary}'
    borderColor: '{colors.dark.border-subtle}'
    typography: '{typography.label-sm}'
    rounded: '{rounded.full}'
    height: 28px
    padding: 0 10px
  chip-hover:
    backgroundColor: '{colors.dark.surface-hover}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.dark.border-default}'
  chip-selected:
    backgroundColor: '{colors.dark.surface-selected}'
    textColor: '{colors.primary}'
    borderColor: '{colors.primary}'
  chip-disabled:
    backgroundColor: '{colors.dark.surface}'
    textColor: '{colors.dark.on-surface-disabled}'
    borderColor: '{colors.dark.border-subtle}'
  status-success:
    backgroundColor: '{colors.dark.success-container}'
    textColor: '{colors.success}'
    rounded: '{rounded.full}'
    padding: 4px 8px
  status-warning:
    backgroundColor: '{colors.dark.warning-container}'
    textColor: '{colors.warning}'
    rounded: '{rounded.full}'
    padding: 4px 8px
  status-danger:
    backgroundColor: '{colors.dark.danger-container}'
    textColor: '{colors.danger}'
    rounded: '{rounded.full}'
    padding: 4px 8px
  status-info:
    backgroundColor: '{colors.dark.info-container}'
    textColor: '{colors.info}'
    rounded: '{rounded.full}'
    padding: 4px 8px
  progress-track:
    backgroundColor: '{colors.dark.surface-raised}'
    rounded: '{rounded.full}'
    height: 8px
  progress-fill-normal:
    backgroundColor: '{colors.primary}'
    rounded: '{rounded.full}'
  progress-fill-warning:
    backgroundColor: '{colors.warning}'
    rounded: '{rounded.full}'
  progress-fill-over:
    backgroundColor: '{colors.danger}'
    rounded: '{rounded.full}'
  table-row-default:
    backgroundColor: transparent
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.dark.border-subtle}'
    height: 56px
  table-row-hover:
    backgroundColor: '{colors.dark.surface-hover}'
    textColor: '{colors.dark.on-surface}'
  table-row-selected:
    backgroundColor: '{colors.dark.surface-selected}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.primary}'
  table-row-disabled:
    backgroundColor: transparent
    textColor: '{colors.dark.on-surface-disabled}'
  dialog:
    backgroundColor: '{colors.dark.surface-raised}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.dark.border-default}'
    rounded: '{rounded.lg}'
    padding: 24px
  tooltip:
    backgroundColor: '{colors.dark.surface-raised}'
    textColor: '{colors.dark.on-surface}'
    borderColor: '{colors.dark.border-default}'
    rounded: '{rounded.xs}'
    padding: 8px 10px
  toast-success:
    backgroundColor: '{colors.dark.success-container}'
    textColor: '{colors.success}'
    borderColor: '{colors.success}'
    rounded: '{rounded.md}'
    padding: 12px 16px
  toast-error:
    backgroundColor: '{colors.dark.danger-container}'
    textColor: '{colors.danger}'
    borderColor: '{colors.danger}'
    rounded: '{rounded.md}'
    padding: 12px 16px
  toast-warning:
    backgroundColor: '{colors.dark.warning-container}'
    textColor: '{colors.warning}'
    borderColor: '{colors.warning}'
    rounded: '{rounded.md}'
    padding: 12px 16px
---

## Overview

Ledgerline is a smart personal finance workspace for people who need to understand, control, and improve their everyday spending. It combines transaction recording, account and wallet visibility, category budgets, savings goals, and spending analytics in one interface.

The product personality is **calm, precise, discreet, and capable**. The interface must make financial information feel understandable and controlled, never stressful or gamified. Users should be able to scan balances, spot unusual spending, understand budget progress, and complete common actions without visual noise.

The visual language is a **dark, low-glare workspace** with layered charcoal surfaces, restrained sage-lime emphasis, and mint reserved for positive financial states. The layout is information-dense but orderly. Each page has one clear primary action, a predictable heading hierarchy, and consistent alignment of financial values.

This document is the complete visual source of truth. The YAML values are normative. If prose and token values appear to conflict, use the token values. Do not introduce additional colors, font families, spacing values, radii, shadows, gradients, or component states. Use the closest defined token only when a value is not explicitly assigned to a component. Do not create a light theme. Do not add decorative illustrations, gradients, glass effects, blur panels, or ornamental charts.

## Colors

The interface uses a near-black application canvas, charcoal content surfaces, pale sage-lime for the primary action and budget progress, and mint for positive financial feedback. Color is semantic: use tokens by role, not by visual similarity.

- **Primary (`colors.primary`, `#C8DD8A`):** Main action and key emphasis. Use for the single highest-priority action on a page, active budget progress, selected navigation markers, and focused control borders. Do not use as a large page background or for ordinary body text.
- **On primary (`colors.on-primary`, `#171B12`):** Text and icons placed on primary-filled controls. Never place pale text on a primary fill.
- **Secondary (`colors.secondary`, `#3CCF98`):** Positive financial signals and secondary emphasis. Use for confirmed income, successful sync, completed goals, and positive trend indicators. Do not use as a second primary button color.
- **Success (`colors.success`, `#61D6A7`):** Success status, completed actions, and positive confirmations. Pair with the success container where a status needs a background.
- **Warning (`colors.warning`, `#F0C779`):** Approaching budget limit, pending review, upcoming due date, and non-blocking attention. Never use warning to represent a successful state.
- **Danger (`colors.danger`, `#EF8E88`):** Overspending, failed actions, destructive actions, invalid fields, and negative financial changes. Do not use red as decoration.
- **Info (`colors.info`, `#A6C8F5`):** Informational notices and neutral system guidance. Do not use it for success or primary actions.
- **Dark background (`colors.dark.background`, `#0B0E0C`):** Root application canvas and page background.
- **Dark surface (`colors.dark.surface`, `#1D211E`):** Standard cards, navigation rail, dropdown panels, and grouped content.
- **Dark surface raised (`colors.dark.surface-raised`, `#252A26`):** Dialogs, popovers, menus, and surfaces that sit above cards.
- **Dark surface sunken (`colors.dark.surface-sunken`, `#121613`):** Text input interiors and recessed data-entry areas.
- **Dark surface hover (`colors.dark.surface-hover`, `#2C322D`):** Hovered rows, cards, and controls. It is not a permanent resting surface.
- **Dark surface pressed (`colors.dark.surface-pressed`, `#303831`):** Pressed and actively clicked surfaces.
- **Dark surface selected (`colors.dark.surface-selected`, `#353D2D`):** Persistent selected navigation, selected filters, and selected data rows. Use a primary border or text marker to preserve selected-state clarity.
- **On-surface (`colors.dark.on-surface`, `#F0F3EC`):** Primary text, headings, financial values, and icons that carry meaning.
- **On-surface secondary (`colors.dark.on-surface-secondary`, `#C0C7BB`):** Supporting labels, descriptions, table metadata, and secondary values.
- **On-surface muted (`colors.dark.on-surface-muted`, `#AAB2A5`):** Timestamps, helper copy, chart annotations, and tertiary metadata. Do not use for essential small text if contrast is insufficient.
- **On-surface disabled (`colors.dark.on-surface-disabled`, `#858D80`):** Disabled text and icons only. Disabled controls must also have a non-color indication of their state.
- **Borders:** Use `border-subtle` (`#3B433C`) for default card boundaries and dividers, `border-default` (`#4A544B`) for input outlines and standard control boundaries, `border-strong` (`#657064`) for hover emphasis, and `border-focus` (`#C8DD8A`) for keyboard focus.
- **Status containers:** Use the corresponding `success-container` (`#18382B`), `warning-container` (`#3B301B`), `danger-container` (`#3F2424`), or `info-container` (`#16263A`) only behind the matching semantic status.
- **Overlays:** Use `overlay` (`#000000A6`) for non-modal menus when a backdrop is required and `scrim` (`#000000B8`) for blocking dialogs. Do not invent opacity values.

All text must meet WCAG 2.2 AA contrast: 4.5:1 for normal text and 3:1 for large text and meaningful non-text controls. Never communicate income, expense, budget status, or transaction type by color alone; include a label, icon, sign, or accessible text equivalent. Charts must use `chart-grid` (`#343B35`) for grid lines and `chart-neutral` (`#858D82`) for neutral series; semantic series use the success, warning, danger, and info tokens.

## Typography

Use **Inter** for all interface text. Do not load or substitute a second display or data font. Use the exact typography tokens below; do not create arbitrary font sizes or weights. Financial values use tabular numerals so decimal points and digits align across rows and cards.

- **Display:** `display`, 36px / 600, for a single top-level dashboard statement only.
- **Page title:** `headline-xl`, 30px / 600.
- **Section title:** `headline-lg`, 24px / 600.
- **Subsection title:** `headline-md`, 20px / 600.
- **Card title:** `headline-sm`, 16px / 600.
- **Body:** `body-lg`, `body-md`, or `body-sm` for paragraphs, descriptions, and metadata respectively.
- **Labels:** `label-lg`, `label-md`, and `label-sm` for control labels, table headings, chips, and compact metadata.
- **Financial figures:** `metric-xl`, `metric-lg`, `metric-md`, and `metric-sm`. Apply `fontFeature: '"tnum" 1'`; align amounts to the right in tabular contexts.
- **Data values:** `data-md` for compact transaction amounts, dates, percentages, and chart labels.

Use sentence case for headings and labels. Do not use all-caps headings. Use `fontWeight: 600` for headings, `500` for financial figures and labels, and `400` for body copy. Never use font weights outside 400, 500, and 600. Use the line heights and letter spacing defined in the tokens. Truncate long account names only after preserving a tooltip or accessible full name. Never truncate monetary amounts, percentages, dates, or status labels.

## Layout

The application is a responsive financial workspace with a persistent desktop sidebar and a single-column mobile information flow.

- **Desktop breakpoint:** 1200px and wider. Use a 232px sidebar, 32px page gutters, a 12-column content grid, and 24px column gaps. Maximum content width is 1600px. The sidebar remains fixed while the main content scrolls.
- **Laptop breakpoint:** 900px–1199px. Use a 232px sidebar, 24px page gutters, a 12-column content grid, and 16px column gaps. Collapse low-priority secondary panels below the main content rather than compressing financial figures.
- **Tablet breakpoint:** 600px–899px. Replace the full sidebar with a 72px icon rail. Use 8 columns, 16px page gutters, and 16px gaps. Every icon-only navigation item must have an accessible name and tooltip.
- **Mobile breakpoint:** 0px–599px. Remove the desktop sidebar. Use a 4-column grid, 16px horizontal page gutters, and 16px gaps. Use a bottom navigation bar with no more than five top-level destinations. Stack dashboard panels in this order: primary balance/summary, quick actions, budget overview, recent transactions, then analytics. Use full-width dialogs as bottom sheets where appropriate.
- **Page header:** Minimum height 64px. Place the page title and optional description on the left. Place one primary action and secondary actions on the right. On mobile, move secondary actions into an overflow menu.
- **Content grid:** Use 12 columns on desktop and laptop, 8 on tablet, and 4 on mobile. Cards must align to the grid. Do not create arbitrary masonry layouts.
- **Spacing:** Use only the defined spacing tokens. Standard card padding is 16px; large card padding is 20px; section gap is 24px; large section gap is 32px. Keep 8px between tightly related label/value pairs and 16px between unrelated control groups.
- **Sidebar:** Width 232px on desktop and laptop. Use 72px on tablet. Navigation item height is 40px. Group related destinations with 24px vertical separation. Place account/profile actions at the bottom.
- **Forms:** Single-column forms by default. Use two columns only for paired short fields at widths of 900px or more. Labels sit above controls with 8px separation. Help and validation messages sit 4px below the control.
- **Tables:** Use a full-width table at 900px or more. Below 900px, convert each row to a stacked transaction/list item; do not horizontally clip critical financial fields.
- **Touch:** All interactive targets must be at least 44px high and 44px wide on touch devices. Desktop compact controls may be 40px high. Maintain a 44px minimum hit area even when the visible icon is smaller.
- **Scrolling:** Keep the page scroll vertical. Use horizontal scrolling only for chart timelines or explicitly tabular secondary content, with a visible affordance. Do not nest multiple independently scrolling panels on mobile.

## Elevation & Depth

Use tonal separation and borders instead of large shadows. The root canvas is `colors.dark.background`; cards use `colors.dark.surface`; dialogs and popovers use `colors.dark.surface-raised`; input interiors use `colors.dark.surface-sunken`.

- **Level 0:** Page canvas, no border, no shadow.
- **Level 1:** Standard card, 1px `border-subtle`, no shadow.
- **Level 2:** Raised card or dropdown, 1px `border-default`, no shadow.
- **Level 3:** Modal dialog, 1px `border-default`, shadow `0 16px 48px rgba(0, 0, 0, 0.32)`.
- **Focus:** Use a 2px `border-focus` outline with 2px offset. Do not use shadow as the only focus indicator.
- **Hover:** Increase surface tone and border contrast; do not lift cards with large transforms.
- **Overlay:** Menus use `overlay`; blocking dialogs use `scrim`. The overlay must cover the viewport and sit below the dialog surface.

Do not use glassmorphism, backdrop blur, translucent card fills, glow, neon shadows, or decorative gradients. Do not add shadows to every card. Depth must communicate layering and interaction, not decoration.

## Shapes

Use a consistent geometric shape language with moderate corner rounding. Apply the `rounded` tokens exactly:

- **none, 0px:** Full-bleed separators, chart plot boundaries, and edge-to-edge layout regions.
- **xs, 6px:** Tooltips, compact tags, and small inline status containers when not pill-shaped.
- **sm, 10px:** Buttons, inputs, selects, navigation items, and compact controls.
- **md, 14px:** Small panels, filter menus, and grouped utility surfaces.
- **lg, 18px:** Standard cards, budget panels, transaction containers, and dialogs.
- **xl, 24px:** Large page-level feature panels only.
- **full, 9999px:** Status pills, filter chips, avatars, and circular icon controls.

Do not mix arbitrary radii. Do not use a fully rounded button for primary actions. Do not use rounded cards inside rounded cards unless the inner element is an interactive sub-panel with a distinct surface and border.

## Motion & Micro-interaction

Motion is functional, brief, and consistent. Use the named motion tokens; do not invent durations or easing curves. Animate only opacity and transform where possible. Never animate layout properties such as width, height, margin, padding, or grid placement.

- **State change:** Use `state-change` (120ms, ease-out) for hover, focus, selected, and validation state changes.
- **Control press:** Use `control-press` (80ms, ease-out) for button and icon-button press feedback. Pressed controls return to rest on release.
- **Surface enter/exit:** Use `surface-enter` (220ms) and `surface-exit` (160ms) for menus, popovers, and non-blocking panels.
- **Dialog enter/exit:** Use `dialog-enter` (180ms) and `dialog-exit` (120ms). Fade the scrim and translate the dialog vertically by no more than 8px.
- **Progress update:** Use `progress-update` (400ms) when a budget value changes. Animate the fill only; update the numeric percentage at the same time.
- **Toast:** Use `toast-enter` (180ms). Toasts do not loop and disappear only according to the explicit application timeout or user dismissal.
- **Loading:** Use static skeletons or a restrained opacity pulse. Do not use spinning decorative graphics for data loading; use a spinner only inside a button whose action is in progress.
- **Reduced motion:** When `prefers-reduced-motion: reduce` is active, set all motion durations and delays to `0ms`. Remove parallax, smooth scrolling, animated counters, and progress interpolation. Preserve state changes through color, border, and text changes.

## Voice & Content Strategy

- **Tone of voice:** Calm, precise, and supportive. Explain financial information plainly. Never shame users for spending, use urgency marketing, or imply financial outcomes are guaranteed.
- **Capitalization:** Sentence case for every heading, button, field label, navigation item, tooltip, toast, and menu item. Use title case only for proper nouns.
- **Terminology:** Use "Transaction" for an individual money movement, "Income" for money received, "Expense" for money spent, "Budget" for a spending limit, "Goal" for a savings target, "Account" for a connected or manually tracked source of funds, and "Available balance" for spendable funds. Do not use "debit" and "expense" interchangeably.
- **Action labels:** Use direct verb phrases: "Add transaction", "Create budget", "Edit category", "Move money", "Set goal", "Save changes", and "Delete transaction". Never use vague labels such as "OK", "Done", or "Submit" when a specific action is known.
- **Currency:** Use the user's selected currency and locale. When locale is India, display INR as `₹1,23,456.78`; use Indian digit grouping (3 digits from the right, then groups of 2). Keep the currency symbol adjacent to the amount. Do not hardcode INR for accounts configured to another currency. Use two decimal places for transaction amounts by default. For whole-number summary metrics, omit decimals only when the value is an exact integer.
- **Signs:** Prefix income with `+` and expenses with `−` in transaction lists and detail views. Do not rely on green/red color alone.
- **Dates and times:** Use the user's locale for display. In India, use `DD MMM YYYY` (for example, `23 Dec 2026`) and 12-hour time with AM/PM. Use ISO 8601 (`YYYY-MM-DD`) in exports, APIs, and machine-readable tables.
- **Percentages:** Show one decimal place for budget progress and analytics percentages. Show no decimal only for exact whole percentages in compact charts where space is constrained.
- **Rounding:** Never round stored financial values. For display, round only where the relevant metric explicitly allows it. Tooltips and detail views must show the exact stored amount.
- **Empty states:** State what is missing and provide one direct next action. Example: "No transactions yet. Add your first transaction to see your spending here."
- **Loading states:** Preserve the final layout using skeletons with the same dimensions as the content. Use "Loading transactions…" only when a skeleton cannot communicate the loading state.
- **Error states:** State what failed, whether user data was saved, and the next safe action. Example: "Transactions couldn't be loaded. Your saved data hasn't been changed. Try again."
- **Success states:** Confirm the completed action and its object. Example: "Budget created." Do not use celebratory copy or excessive punctuation.
- **Destructive actions:** Name the affected object in the confirmation. Example: "Delete this transaction? This action can't be undone."
- **Privacy:** Never expose full account identifiers in list rows. Mask all but the final four characters. Never place sensitive financial data in toast messages or browser notifications.

## Components

All component styles must use the YAML component tokens above. If a state is not listed for a component, use the default token and add no new visual treatment. All interactive components must implement keyboard focus, disabled, and applicable loading, error, selected, and pressed states. Focus must remain visible against every surface.

### Buttons

- **Primary:** 40px high, 16px horizontal padding, 10px radius, primary fill, on-primary text. Use one primary button per visual action group. States: default `button-primary`; hover `button-primary-hover`; pressed `button-primary-pressed`; keyboard focus `button-primary-focus` with 2px outline and 2px offset; disabled `button-primary-disabled`; loading `button-primary-loading` with a 14px spinner, disabled pointer interaction, and unchanged button width.
- **Secondary:** 40px high, 16px horizontal padding, 10px radius, raised surface, default border. States: default `button-secondary`; hover `button-secondary-hover`; pressed `button-secondary-pressed`; focus `button-secondary-focus`; disabled `button-secondary-disabled`. Use for alternate actions.
- **Quiet:** 40px high, 12px horizontal padding, transparent background. States: default `button-quiet`; hover `button-quiet-hover`; pressed `button-quiet-pressed`; focus `button-quiet-focus`; disabled `button-quiet-disabled`. Use for low-priority actions and inline controls.
- **Danger:** Use only for destructive actions. States: default `button-danger`; hover `button-danger-hover`; pressed `button-danger-pressed`; disabled `button-danger-disabled`; focus uses the same 2px focus outline as primary.
- **Icon button:** 40px square, 10px radius, centered 18px icon. States: default `button-icon`; hover `button-icon-hover`; pressed `button-icon-pressed`; focus `button-icon-focus`; disabled `button-icon-disabled`. Every icon button requires an accessible name. On touch devices, provide a 44px hit area.

### Navigation

- **Sidebar item:** 40px high, 10px radius, 12px horizontal padding, 8px icon/text gap. States: default `nav-item-default`; hover `nav-item-hover`; active `nav-item-active`; focus `nav-item-focus`; disabled `nav-item-disabled`. Active state must include both selected surface and a visible primary marker; do not rely on text color alone.
- **Mobile bottom navigation:** Maximum five destinations. Each item has a 24px icon and a 11px label. States: default uses on-surface-muted; active uses primary icon and on-surface label; focus uses the global 2px focus outline; disabled uses on-surface-disabled. Never hide the active label.
- **Tabs:** 40px minimum height. Inactive tabs use on-surface-secondary. Active tab uses on-surface text and a 2px primary underline. Hover uses surface-hover. Focus uses the global focus outline. Disabled tabs use on-surface-disabled and cannot be activated.

### Cards and panels

- **Standard card:** Use `card-default`, 18px radius, 16px padding, 1px subtle border, no shadow. States: default; hover `card-hover` only when clickable; selected `card-selected`; disabled `card-disabled`; loading uses dimension-matched skeleton blocks; error uses danger status text and an inline retry action; empty uses a concise message and one next action.
- **Clickable card:** Entire card is one focusable target. On hover, use `card-hover`; on focus, show the global 2px focus outline; on press, use surface-pressed. Do not nest independent buttons inside a clickable card.
- **Budget card:** Show category name, spent amount, budget amount, remaining amount, progress percentage, and status label. Progress track is 8px high. Use `progress-fill-normal` from 0% through 79.9%; `progress-fill-warning` from 80% through 100%; `progress-fill-over` above 100%. At exactly 80%, show warning. At exactly 100%, show warning and "Budget reached". Above 100%, show danger and "Over budget". Clamp the visual fill to 100%; display the true percentage and overspent amount in text. Include an accessible text summary of progress. States: normal, approaching limit, reached, over budget, loading, empty budget, and error.
- **Summary metric card:** Label above value, optional period comparison below. Use `metric-lg` for the main amount and `body-sm` for comparison. Positive change uses success; negative change uses danger; neutral uses on-surface-muted. Always include the comparison direction in text or an icon with an accessible label.
- **Chart panel:** Title, period selector, plot, legend, and optional summary. Use chart-grid for grid lines. Use semantic colors for data meaning. Include a text/table equivalent for key values. States: loading skeleton, no data, populated, partial data, and failed. Never show an empty chart axis as if it contained data.

### Inputs and selection controls

- **Text input:** 44px high, 12px horizontal padding, 10px radius. States: default `input-default`; hover `input-hover`; focus `input-focus`; invalid `input-error`; valid `input-success`; disabled `input-disabled`; read-only `input-readonly`. Label is always visible above the field. Error text appears below the field with an error icon and specific correction. Do not rely on placeholder text as a label.
- **Search input:** Same dimensions as text input. Include a leading search icon and a trailing clear button only when a query exists. States: empty, focused, populated, loading results, no results, error, disabled. Clear action must have an accessible name.
- **Amount input:** Use `metric-sm` for the entered amount and body-md for the currency label. Align digits consistently. Show currency explicitly. Support empty, focused, populated, invalid, disabled, and read-only states. Never silently round or rewrite the user's entered amount.
- **Select and combobox:** 44px high. Menu surface is surface-raised with border-default and 10px radius. States: closed, open, hovered option, selected option, keyboard-focused option, disabled, no options, loading options, and error. The selected option must have a check indicator and accessible selected state.
- **Date picker:** Provide previous/next month controls, current month heading, weekday labels, and selected date. States: closed, open, today, selected, range start, range end, in-range, unavailable date, focused date, disabled, and invalid range. Unavailable dates use disabled text and cannot be selected. Keyboard navigation must support arrow keys, Home, End, Page Up, and Page Down.
- **Checkbox:** 18px visual box, 10px radius, 44px minimum hit area. States: unchecked, unchecked-hover, checked, checked-hover, indeterminate, focus, disabled-unchecked, and disabled-checked. Checked fill uses primary with on-primary checkmark.
- **Radio:** 18px visual circle, 44px minimum hit area. States: unselected, selected, hover, focus, disabled-unselected, and disabled-selected. Use primary for the selected indicator.
- **Switch:** 36px by 20px track with 16px thumb. States: off, off-hover, on, on-hover, focus, disabled-off, and disabled-on. On state uses primary track; off state uses border-default track. Include a visible label and programmatic checked state.
- **Filter chip:** 28px high, full radius, 10px horizontal padding. States: default `chip-default`; hover `chip-hover`; selected `chip-selected`; disabled `chip-disabled`; focus uses the global focus outline. Include a clear affordance for removable active filters.

### Transactions and financial data

- **Transaction row:** Minimum 56px high. Layout: category icon, merchant/title and secondary metadata, date, account, and signed amount. Expense uses a leading minus sign; income uses a leading plus sign. States: default `table-row-default`; hover `table-row-hover`; selected `table-row-selected`; disabled `table-row-disabled`; pending uses warning status; failed uses danger status; recurring includes a recurrence icon and accessible label.
- **Transaction table:** Header uses label-sm and on-surface-muted. Amount column is right-aligned and uses data-md with tabular numerals. Sortable headers expose ascending, descending, and unsorted states with visible direction icons and accessible sort attributes. Support loading skeleton, empty state, no-filter-results state, error with retry, selected rows, and bulk-action mode. Never remove the amount or transaction description at responsive breakpoints; stack row metadata on mobile.
- **Transaction detail:** Present signed amount, transaction type, merchant, date/time, category, account, notes, and recurrence status. States: loading, populated, not found, permission denied, and load error. Edit and delete actions must remain distinct.
- **Wallet/account item:** Show account name, account type, masked identifier, current balance, and sync state. States: connected, syncing, sync delayed, disconnected, authentication required, read-only, hidden, and error. Never show a full account number.
- **Budget progress:** Reuse the budget-card thresholds exactly: below 80% normal; 80%–100% warning; above 100% danger. Never change thresholds per category.
- **Goal item:** Show goal name, target amount, saved amount, remaining amount, target date, and progress. States: not started, in progress, approaching target date, completed, paused, overdue, loading, and error. Completion uses success; overdue uses warning unless the goal is explicitly failed.
- **Analytics legend:** Every series has a visible label and consistent color across the page. States: visible, hidden, keyboard-focused, and unavailable. Hidden series must be removed from the plot and reflected in the legend state.

### Feedback, overlays, and utility components

- **Status badge:** Use `status-success`, `status-warning`, `status-danger`, or `status-info`. Include text, not only an icon. Use full radius and 4px vertical / 8px horizontal padding.
- **Tooltip:** Use `tooltip`; appear after 400ms hover or keyboard focus. Hide on pointer exit or Escape. Never put essential instructions or financial values exclusively in a tooltip.
- **Popover and dropdown menu:** Use surface-raised, border-default, 14px radius, 8px internal padding. States: closed, open, item hover, item focus, item selected, disabled item, loading, and empty. Close on Escape and outside click. Keep focus within modal menus only; non-modal menus return focus to the trigger when closed.
- **Dialog:** Use `dialog`; width 480px by default, maximum width 560px, viewport width minus 32px on mobile. States: entering, open, submitting, validation error, action error, success, and closing. Include a title, description when needed, explicit close button, and clear primary/secondary actions. Destructive dialogs must name the object being deleted. Trap focus while open and restore focus to the trigger on close.
- **Confirmation dialog:** Use for irreversible delete, unlink, or destructive reset actions. Default action is cancel; destructive action is danger. Never preselect the destructive action.
- **Toast:** Use success, error, or warning tokens. Minimum 12px vertical and 16px horizontal padding. Include a short title and optional actionable description. States: entering, visible, dismissing. Auto-dismiss success after 4000ms; error after 7000ms; warning after 6000ms. Do not auto-dismiss while the user is interacting with the toast.
- **Inline alert:** States: info, success, warning, error, dismissed. Use the corresponding semantic container, icon, title, message, and optional action. Error alerts remain until resolved or dismissed by the user.
- **Skeleton:** Match the exact size and radius of the content being loaded. Use surface-raised as the base and surface-hover as the highlight. Do not show skeletons and stale content simultaneously in the same region.
- **Pagination:** States: first page, middle page, last page, loading, disabled, and compact mobile. Disable previous on first page and next on last page. Always expose current page and total page count to assistive technology.
- **Avatar:** 32px default, 40px profile header. Use full radius. When no image exists, show initials on surface-raised with on-surface text. States: image, initials, loading, and unavailable.
- **Empty state:** Use a concise heading, one explanatory sentence, and one primary next action. No decorative illustration. States must distinguish first-use empty, filtered-empty, and unavailable-data.
- **Error state:** Show what failed, whether changes were saved, and one recovery action. Distinguish network error, permission error, validation error, server error, and not-found.
- **Loading state:** Use skeletons for page and panel loading. Use an inline spinner only for a pending button action. Disable duplicate submissions while a request is pending.

### Accessibility and keyboard states

- Every interactive component must have default, hover where a pointer exists, pressed where applicable, keyboard-focus, and disabled states.
- Use a 2px `colors.dark.border-focus` outline with 2px offset for keyboard focus. Never remove the browser focus indicator without replacing it.
- Maintain 44px minimum hit targets on touch devices. Provide accessible names for icon-only controls.
- Use semantic HTML elements and correct roles. Support keyboard operation for menus, dialogs, tabs, tables, date pickers, and selection controls.
- Announce async success and error feedback through an appropriate live region. Do not announce every loading skeleton.
- Respect reduced-motion preferences. Color must never be the only indicator of state.
- Keep text contrast at WCAG 2.2 AA: 4.5:1 for normal text, 3:1 for large text and meaningful non-text controls.

## Do's and Don'ts

- Do use the exact YAML token values for every color, font, radius, spacing value, and motion duration.
- Do use semantic color roles; use primary for the primary action, success for positive outcomes, warning for approaching limits, danger for destructive or failed states, and info for neutral guidance.
- Do keep the page canvas at `#0B0E0C`, standard cards at `#1D211E`, raised surfaces at `#252A26`, and input interiors at `#121613`.
- Do use Inter and the typography tokens only.
- Do use tabular numerals for all financial amounts, percentages, and aligned date/number columns.
- Do apply the budget thresholds exactly: below 80% normal, 80% through 100% warning, above 100% danger.
- Do show the true overspend percentage in text while clamping the progress fill to 100%.
- Do define and implement all component states listed in this document.
- Do preserve labels, financial values, and essential actions at every responsive breakpoint.
- Do provide loading, empty, error, success, disabled, selected, hover, pressed, and focus states wherever applicable.
- Do maintain WCAG 2.2 AA contrast and keyboard accessibility.
- Don't add a light theme, gradients, glassmorphism, blur, glow, neon effects, decorative blobs, or ornamental illustrations.
- Don't invent new colors, font families, font sizes, font weights, radii, spacing values, shadows, or animation timings.
- Don't use color alone to indicate income, expense, status, selection, or validation.
- Don't use placeholder text as a field label.
- Don't use more than one primary action in the same action group.
- Don't truncate financial amounts, percentages, dates, or status labels.
- Don't display full account identifiers.
- Don't silently round financial values or alter user-entered amounts.
- Don't use a chart without a text or table equivalent for its key values.
- Don't use hover as the only way to reveal an action; all actions must be keyboard and touch accessible.
- Don't make irreversible actions available without a clear confirmation step.
- Don't invent component states that conflict with the states defined here.
