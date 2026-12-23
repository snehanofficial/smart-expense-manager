# WAI-ARIA Authoring Practices Guide (APG): Native Semantics and Widget Patterns

## 1. Scope
Documents WAI-ARIA 1.2 and WAI-ARIA APG interaction contracts for the 10 core composite and interactive widget patterns:
1. Dialogs (Modal and Alert Dialog)
2. Menus (Menu Button, Menu, and Menubar)
3. Tabs
4. Disclosure
5. Comboboxes
6. Listboxes
7. Accordions
8. Toolbars
9. Grids
10. Tree views

Enforces the primary rule: **do not replace native semantic HTML with unnecessary ARIA**.

## 2. Original Source Identity
- **World Wide Web Consortium (W3C) ARIA Working Group:** *WAI-ARIA 1.2*, W3C Recommendation, 6 June 2023 (`https://www.w3.org/TR/wai-aria-1.2/`)
- **W3C Web Accessibility Initiative (WAI):** *WAI-ARIA Authoring Practices Guide (APG)* (`https://www.w3.org/WAI/ARIA/apg/`), covering `patterns/` (`dialog-modal`, `alertdialog`, `menu-button`, `menubar`, `tabs`, `disclosure`, `combobox`, `listbox`, `accordion`, `toolbar`, `grid`, `treeview`) and `practices/keyboard-interface/`

## 3. Authority Classification
- **Tier 1 (`[Normative]`):** WAI-ARIA 1.2 role/state validity rules (valid parent/child ownership, required states, no conflicting roles on native interactive elements) and WCAG 2.2 keyboard/name/role criteria (`2.1.1`, `2.1.2`, `4.1.2`).
- **Tier 3 (`[Recommendation]`):** WAI-ARIA APG design patterns and exact keyboard bindings are **informative** W3C practices, not formal normative mandates; follow them unless native HTML controls already supply equivalent built-in semantics and keyboard support.

## 4. Key Concepts

### 4.1 Native Semantic HTML First (First Rule of ARIA)
- Native HTML elements (`<button>`, `<a href>`, `<input>`, `<select>`, `<details>`/`<summary>`, `<dialog>`, `<table>`) deliver built-in keyboard activation, focusability, form submission, and accessibility-tree mapping across browsers and assistive tech.
- Never build a clickable `<div>` or `<span>` with `role="button"` when a native `<button>` works.
- Never apply ARIA `role="menu"` / `role="menubar"` to standard site `<nav>` links: website navigation uses `<nav>` + `<ul>` + `<a href>` navigated with `Tab`, whereas ARIA menus model desktop application command menus navigated with arrow keys.
- Never override a native interactive role with a conflicting ARIA role or hide a focusable element with `aria-hidden="true"`.

### 4.2 Composite Focus Models
- **Roving `tabindex`:** Only the active child inside a composite widget (tabs, toolbar, menu, listbox, grid, tree) has `tabindex="0"`; inactive siblings have `tabindex="-1"`, and arrow keys move `tabindex="0"` + DOM focus together.
- **`aria-activedescendant`:** DOM focus remains on the container (such as a combobox `<input>` or listbox), while `aria-activedescendant` updates to the ID of the visually highlighted child option.

### 4.3 The 10 APG Widget Interaction Contracts

#### 1. Dialogs (Modal Dialog & Alert Dialog)
- **Native-first option:** Native `<dialog>` opened via `showModal()` (handles top-layer rendering, `Escape`, backdrop inertness). Custom fallback: `role="dialog"` (or `role="alertdialog"` for urgent confirmations requiring immediate response) with `aria-modal="true"`, `aria-labelledby`, and optional `aria-describedby`.
- **Keyboard & focus behavior:**
  - Opening moves focus inside the dialog (first interactive element, or `tabindex="-1"` static container/heading if long structured text precedes controls; for `alertdialog`, focus the safest/least destructive button or message).
  - `Tab` / `Shift+Tab` cycle strictly within the dialog (`aria-modal` / background inert).
  - `Escape` closes the dialog.
  - Closing deterministically restores focus to the triggering control.

#### 2. Menus (Menu Button, Menu, Menubar)
- **Use for:** Application command menus (`menuitem`, `menuitemcheckbox`, `menuitemradio`), **never** site navigation links.
- **Trigger (`menu-button`):** `<button>` with `aria-haspopup="menu"`, `aria-expanded`, and optional `aria-controls`. `Enter`, `Space`, or optional `Down Arrow` opens menu and focuses first item (`Up Arrow` optionally opens to last item).
- **Inside `role="menu"` / `role="menubar"`:**
  - Vertical menu: `Down`/`Up Arrow` move across items; `Right Arrow` opens submenu and focuses its first item; `Left Arrow` closes submenu.
  - Horizontal menubar: `Left`/`Right Arrow` move across top items; `Down`/`Up Arrow` open submenu.
  - `Home`/`End` jump to first/last item; printable character keys jump by prefix; `Enter`/`Space` activate item; `Escape` closes menu and returns focus to trigger; `Tab`/`Shift+Tab` close menu and exit the widget.

#### 3. Tabs
- **Structure:** `role="tablist"` (`aria-orientation` if vertical) -> `role="tab"` (`aria-selected`, `aria-controls`) -> `role="tabpanel"` (`aria-labelledby`).
- **Keyboard & focus behavior:**
  - `Tab` enters the active `tab` only, then `Tab` moves into the `tabpanel` (or first focusable descendant inside it).
  - Horizontal tablist: `Left`/`Right Arrow` move focus across tabs (wrapping at ends); vertical tablist: `Up`/`Down Arrow`.
  - `Home`/`End` jump to first/last tab.
  - Activation: either automatic (focus moves and activates panel immediately when tabs load synchronously) or manual (`Enter`/`Space` activates focused tab when panels fetch async or are heavy).

#### 4. Disclosure (Show / Hide)
- **Native-first option:** `<details>` + `<summary>` for simple static disclosures, or native `<button aria-expanded="true|false" aria-controls="...">` controlling a sibling content region.
- **Keyboard & focus behavior:** `Enter` or `Space` toggles visibility of the controlled region while keeping focus on the trigger button.

#### 5. Comboboxes
- **Structure:** Input with `role="combobox"`, `aria-expanded`, `aria-controls` pointing to popup (`listbox`, `grid`, `tree`, or `dialog`), `aria-autocomplete` (`none`, `list`, `both`), and `aria-activedescendant` when navigating popup options while typing remains in the input.
- **Keyboard & focus behavior:**
  - Input is in page `Tab` order; popup toggle button and popup options are excluded from `Tab` order.
  - `Down Arrow` opens popup (if available) and highlights first or auto-selected option; `Up Arrow` optionally highlights last option.
  - `Enter` accepts highlighted suggestion (or submits if none highlighted); `Escape` dismisses visible popup (and optionally clears input if pressed while closed); printable characters filter/edit in editable comboboxes.

#### 6. Listboxes
- **Native-first option:** Native `<select>` / `<select multiple>` unless rich option content or custom multi-select ergonomics require ARIA `role="listbox"` containing `role="option"` (`aria-selected`, `aria-multiselectable="true"` for multi-select).
- **Keyboard & focus behavior:**
  - Single-select focuses selected option on entry (or first option); `Up`/`Down Arrow` move focus (optionally following selection), `Home`/`End` jump to ends, type-ahead jumps by prefix.
  - Multi-select does not auto-change selection on arrow navigation; `Space` toggles `aria-selected`, optional `Shift+Arrow` / `Ctrl+A` extend selection.

#### 7. Accordions
- **Structure:** Stacked section headers, each wrapping a native `<button aria-expanded aria-controls>` inside an appropriate heading level (`<h2>`..`<h6>`), toggling a content panel (`role="region"` with `aria-labelledby` when helpful).
- **Keyboard & focus behavior:**
  - All header buttons and focusable panel contents remain in standard `Tab` / `Shift+Tab` sequence.
  - `Enter` or `Space` on a header button expands/collapses its panel (enforcing single-panel collapse if single-expand mode).
  - Optional `Up`/`Down Arrow`, `Home`, `End` move focus between accordion headers.

#### 8. Toolbars
- **Structure:** `role="toolbar"` (`aria-label`/`aria-labelledby`, `aria-orientation`) grouping action buttons, toggle buttons, or menu buttons into one Tab stop.
- **Keyboard & focus behavior:**
  - `Tab`/`Shift+Tab` enter and leave the toolbar as a single stop (focusing first enabled control on first entry, optionally restoring last focused control on re-entry).
  - Horizontal toolbar: `Left`/`Right Arrow` move across controls (wrapping optional); vertical toolbar: `Up`/`Down Arrow`. Optional `Home`/`End` jump to first/last control.
  - `Enter`/`Space` activate the focused control. Avoid embedding controls needing the same arrow axis (such as a horizontal slider inside a horizontal toolbar) unless placed last or delegated carefully.

#### 9. Grids (Interactive Data & Layout Grids)
- **Native-first rule:** Read-only tabular data with standard links/buttons per cell must use semantic `<table>` (`<thead>`, `<th scope>`, `aria-sort`), **not** `role="grid"`. Use `role="grid"` (`role="row"`, `role="gridcell"`, `role="columnheader"`, `role="rowheader"`) only for interactive spreadsheet-like 2D navigation or inline cell editing.
- **Keyboard & focus behavior:**
  - `Left`/`Right`/`Up`/`Down Arrow` move cell-to-cell across the 2D grid.
  - `Home`/`End` jump to first/last cell in the current row; `Control+Home` / `Control+End` jump to first/last cell in the grid; `Page Up`/`Page Down` scroll by page of rows.
  - Selection shortcuts (if supported): `Shift+Space` (row), `Control+Space` (column), `Shift+Arrows` (extend). Editable cells enter edit mode on `Enter`/`F2` and exit back to navigation mode on `Escape`/`Enter`.

#### 10. Tree Views
- **Structure:** `role="tree"` containing `role="treeitem"` nodes (`aria-expanded` on parent nodes, `aria-selected`, `aria-level`/`aria-setsize`/`aria-posinset` if flat DOM), with nested `role="group"` for child lists.
- **Keyboard & focus behavior:**
  - Vertical tree: `Up`/`Down Arrow` move through currently visible nodes without expanding/collapsing.
  - `Right Arrow`: if closed parent, expands node (focus stays); if open parent, moves focus to first child; if leaf, no-op.
  - `Left Arrow`: if open parent, collapses node; if child leaf/closed node, moves focus to parent; if root leaf/closed, no-op.
  - `Home`/`End` move to first/last visible node; `Enter` activates default node action; type-ahead moves by visible label prefix; `*` optionally expands all sibling subtrees at current level.

## 5. Agent Decision Procedures

### Procedure A: Native vs. Custom Widget Decision Tree
1. Can a native semantic control satisfy the UX requirement (`<button>`, `<a href>`, `<select>`, `<details>/<summary>`, `<dialog>`, `<table>`)?
   - *Yes:* Use the native element; add minimal ARIA only for missing state (e.g., `aria-expanded`, `aria-current="page"`, `aria-sort`).
   - *No (custom styling or composite keyboard navigation genuinely needed):* Select the exact matching APG pattern above and implement its full role, state, focus, and keyboard contract.

### Procedure B: Navigation vs. Menu Disambiguation
1. Ask: Is the component navigating between pages/routes (`<nav>`) or invoking application commands ("Export CSV", "Duplicate", "Delete")?
   - *Routes/pages:* Use `<nav>` + list + `<a href>` (`aria-current="page"`). Never use `role="menu"` or `role="menubar"`.
   - *Commands/actions:* Use Disclosure or APG Menu Button (`role="menu"` / `role="menuitem"`).

### Procedure C: Composite Widget Audit
1. Tab into the widget: verify `Tab` lands on a single entry stop (except Accordion, whose headers stay in Tab order).
2. Test all APG arrow keys, `Home`/`End`, `Enter`/`Space`, and `Escape`.
3. Confirm focus never vanishes on close, delete, or collapse, and `aria-expanded`/`aria-selected`/`aria-activedescendant` update synchronously in the accessibility tree.

## 6. Application Scenarios
- **Action dropdown in a table row ("More actions"):** `<button aria-haspopup="menu" aria-expanded>` opening `role="menu"` with `Up`/`Down` navigation and `Escape` restoring focus to the row button.
- **Filterable tag/user picker:** Editable `combobox` input controlling a `listbox` popup via `aria-activedescendant`, allowing continuous typing while arrow keys select suggestions.
- **Settings sections on a single page:** Accordion using heading-wrapped `<button aria-expanded aria-controls>` so screen-reader heading jumps and `Tab` navigation both work reliably.

## 7. Common Failures
- Building custom `<div role="button">` without `tabindex="0"` or `Space`/`Enter` handlers.
- Marking top-level website navigation bars with `role="menubar"`/`role="menuitem"`, breaking `Tab` and link-list navigation.
- Using `role="grid"` for ordinary read-only tables, disabling normal table-navigation screen-reader shortcuts.
- Forgetting to restore focus to the triggering button when a modal dialog or menu closes.
- Leaving `aria-controls` pointing to unmounted DOM nodes or forgetting `aria-expanded` toggles.
- Placing interactive links or buttons inside `role="tooltip"` instead of a non-modal Disclosure or Popover.

## 8. Implementation-Independent Requirements
- Use native platform/host semantics before adding custom accessibility roles.
- Every composite interactive pattern (dialogs, menus, tabs, disclosures, comboboxes, listboxes, accordions, toolbars, grids, tree views) must implement deterministic keyboard navigation, synchronous state exposure, and safe focus entry/exit/restoration.
- Never trap keyboard focus outside true modal dialogs, and always allow `Escape` dismissal on modal dialogs, menus, and combobox popups.

## 9. Verification Guidance
- **Keyboard-only script:** Walk each widget with zero mouse input: test `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, `Arrow` keys, `Home`, and `End`.
- **Accessibility tree snapshot:** Inspect computed roles, accessible names, `aria-expanded`, `aria-selected`, `aria-activedescendant`, and `aria-modal` in browser DevTools or automated snapshots.
- **Screen-reader spot check:** For complex widgets (`combobox`, `grid`, `treeview`), verify announcements in a real screen reader (VoiceOver, NVDA, or JAWS) because AT support varies across implementations.

## 10. Limitations
- WAI-ARIA APG patterns describe expected semantics and keyboard contracts, not visual appearance or framework state architecture.
- Screen reader and browser combinations diverge on advanced ARIA features (such as grid editing and `aria-activedescendant` inside shadow boundaries); live AT testing remains essential.

## 11. Related References
- [wcag-22-requirements.md](wcag-22-requirements.md)
- [../authority-and-precedence.md](../authority-and-precedence.md)
- [../usability/nng-ia-navigation-and-data-heavy-uis.md](../usability/nng-ia-navigation-and-data-heavy-uis.md)
- [../performance/modern-web-guidance-integration.md](../performance/modern-web-guidance-integration.md)

## 12. Licensing and Attribution Notes
- Grounded in W3C *WAI-ARIA 1.2* (W3C Document License: `https://www.w3.org/copyright/document-license-2023/`) and W3C WAI *WAI-ARIA Authoring Practices Guide (APG)* (W3C Software and Document License: `https://www.w3.org/copyright/software-license-2023/`).
- Summarized cleanly with canonical W3C attribution; APG pattern contracts are marked informative recommendations distinct from normative WCAG/ARIA rules.
