# Quality Requirements (Technology-Neutral Specification)

> **Scope:** Implementation-independent, observable engineering and UX requirements expressed without framework, library, or package prescriptions.
> **Precedence:** Governed by [authority-and-precedence.md](authority-and-precedence.md). Aesthetic preferences never override Tier 1 (Normative Technical Standards) or Tier 2 (Functional Integrity & Honesty).

---

## 1. Hard Constraints (Non-Overridable)

Hard constraints map to **Tier 1 (Normative Technical Standards)** and **Tier 2 (Functional Integrity & Honesty)**. They apply to every UI task and cannot be waived for visual preference, convenience, or `DESIGN.md` overrides.

### 1.1 Inspection & Preservation Before Editing
- Inspect the existing application (purpose, architecture, workflows, user roles, design tokens, shared components, API contracts, dependencies, and tests) before modifying code.
- Preserve functioning workflows, business logic, API contracts, authentication behavior, and authorization checks unless a change is explicitly requested and justified.

### 1.2 Layout Stability
- **Persistent Scrollbar Allocation:** Allocate scrollbar space globally using the platform's appropriate mechanism so vertical scrollbar appearance/disappearance, modal scroll locking, page height changes, or dynamic loading never cause horizontal layout shifts. Evaluate symmetrical gutter allocation when layouts require centered alignment; avoid manual double-compensation padding; test both classic and overlay scrollbar environments; establish deliberate scroll ownership for nested scrollable regions.
- **Reserved Dynamic Space:** Reserve stable space (via minimum-height reservations, reserved message slots, or consistent field layouts) for dynamic elements—form validation messages, inline errors, helper text, success confirmations, loading indicators, dynamic counters, pagination info, table loading/empty states, async status, and toasts—so appearing/disappearing messages never jump surrounding controls. Do not hardcode rigid fixed heights that clip longer messages, translations, zoomed text, or mobile layouts.
- **No Content Jumping:** Prevent layout shifts from unsized images/media (reserve aspect ratios/dimensions), tables resizing after data loads, buttons resizing when labels change, form fields resizing, headers changing height between loading and loaded states, font-loading swaps, or skeletons whose dimensions do not match final content.
- **Sticky, Fixed & Layered Elements:** Sticky/fixed headers, navbars, sidebars, drawers, and action bars must not obscure content or essential actions, must account for anchor scroll offsets, must respect mobile safe areas, and must use a centralized layering (`z-index`) scale so sticky table headers never overlap dialogs or dropdown menus.

### 1.3 Page Structure & Navigation Integrity
- Every page must establish a clear primary purpose (what page it is, what data it shows, available actions, primary action, and empty/error guidance).
- Navigation labels and active states must be clear and consistent; breadcrumbs must accurately reflect hierarchy.
- Back navigation, deep links, and refreshing nested routes must work without broken routes.
- Unknown routes must render a useful 404 state; unauthorized routes must render an access-denied state.
- Navigation must not expose pages or actions the user's role cannot access.

### 1.4 Responsive Behaviour & Touch Ergonomics
- Use the viewport matrix (`320px`, `375px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px` or project-configured viewports) as a baseline, **not** as sole proof of responsive quality. Test risk-based layout and interaction conditions: narrow mobile, small/short desktop windows, portrait/landscape orientation (`WCAG 1.3.4` unless essential), `400%` browser zoom (`WCAG 1.4.10`), `200%` text scaling (`WCAG 1.4.4`), long translated text, virtual keyboards, tables, dialogs/overlays, and touch vs. keyboard interactions.
- Choose component-appropriate strategies rather than forcing identical behavior everywhere: **reflow** linear flows, **scroll within a controlled region** for exempt 2D tables/maps/canvases (`WCAG 1.4.10`), **collapse** secondary chrome/columns, **transform** unusable patterns, or **remain structurally unchanged** where appropriate.
- Zero unintended whole-page horizontal overflow, clipped text, inaccessible actions, overlapping elements, unusable mobile navigation, modals extending beyond the viewport, or content hidden beneath fixed navigation.
- Pointer targets must meet `>= 24 × 24` CSS px (`WCAG 2.2 2.5.8` Level AA `[Normative]`, subject to its five exceptions: spacing, equivalent, inline, user-agent control, essential); primary and touch controls should target `>= 44 × 44` device-independent px (`[Recommendation]`).

### 1.5 Typography & Readability Floor
- Maintain sufficient colour contrast (`>= 4.5:1` normal text, `>= 3:1` large text and UI/graphical elements).
- Support browser zoom and text resizing without loss of content or functionality.
- Handle long names, IDs, email addresses, and URLs gracefully without breaking containers or causing overflow.

### 1.6 Forms, Validation & Submission Resilience
- **Structure & Semantics:** Group related fields logically; provide clear visible labels (placeholders are examples only, never label replacements); distinguish required vs. optional fields; explain unusual constraints upfront; preserve user input on validation or network failure.
- **Dual Validation:** Implement client-side validation for usability and authoritative server-side validation covering required fields, data types, string lengths, numeric/date ranges, email/phone formats, file types/sizes, cross-field dependencies, duplicates/conflicts, business rules, and permissions/ownership. Centralize validation rules/schemas to avoid drift.
- **Error Presentation:** Display specific, actionable errors near the relevant field using accessible error-state and description semantics (never colour/border alone). Reserve space so errors do not shift the form. Do not show errors before reasonable user interaction unless justified; clear stale errors when valid; focus the first invalid field or provide an accessible error summary with navigation on long forms.
- **Submission State Machine:** Every submit action must explicitly handle `idle`, `validating`, `submitting`, `success`, `validation failure`, `server failure`, `network failure`, `timeout`, and `retry` (where safe). Prevent duplicate submissions in both UI and backend, keep button dimensions stable, preserve form contents, and never show success before server confirmation.
- **Input Behaviour:** Preserve cursor position on controlled updates, support keyboard navigation and pasting, avoid overly restrictive input masks, provide accessible password visibility toggles, apply appropriate autocomplete semantics, ensure consistent date/time/number input behavior, and require confirmation for destructive or irreversible form actions.

### 1.7 Interactive Controls & Destructive Safeguards
- Every visible control must work as expected; never use disabled styling on clickable elements.
- Use correct semantic control types (distinguish actions from navigation); give icon-only controls accessible names.
- Provide visible `hover`, `focus`, `active`, `disabled`, and `loading` states with stable dimensions.
- Identify destructive actions clearly, explain consequences where needed, require confirmation for irreversible actions, enforce permissions on both UI and server, and update views only after confirmed server success.
- Menus must support keyboard navigation, focus handling, predictable dismissal, and must not be clipped by overflow containers. Essential instructions must never be hidden in hover-only tooltips.

### 1.8 Explicit State Coverage
- Every data-driven view must handle:
  - **Loading:** Meaningful skeletons (matching final layout), spinners for short indeterminate ops, or progress indicators for longer ops; no blank screens, flashing, stale-data confusion, or indefinite loaders after failure.
  - **Empty:** Explain why it is empty and what the user can do next; differentiate between no records, no search results, no filter matches, permission-restricted data, and load failure.
  - **Error:** Handle network, API, auth (`401`), permission (`403`), validation (`400`/`422`), not-found (`404`), conflict (`409`), rate-limit (`429`), server (`500`), timeout, file upload, and unexpected responses with clear, actionable messages and a safe retry option.
  - **Success:** Confirm only after actual completion; match feedback weight to operation importance.

### 1.9 Accessibility (WCAG 2.2 Level AA Floor)
- Semantic structure (`1.3.1`), descriptive headings/labels (`2.4.6`), error/status announcements (`3.3.1`, `3.3.3`, `4.1.3`), meaningful image alt text (`1.1.1`), orientation (`1.3.4`), `200%` text resize (`1.4.4`), `320px` reflow (`1.4.10`), contrast (`1.4.3`, `1.4.11`), and `24 × 24` CSS px minimum target size (`2.5.8`, with its five exceptions).
- Use native platform semantics first (`4.1.2`); add custom accessibility attributes only when native semantics are insufficient.
- Full keyboard operability (`2.1.1`, `2.1.2`): `Tab`/`Shift+Tab`, `Enter`/`Space` activation, `Escape` dismissal for overlays/menus (`[Implementation Guidance]` / APG), arrow-key navigation where appropriate, modal focus trapping, focus restoration on close (`2.4.3`), logical focus order, visible focus indicators (`2.4.7`), focus not entirely obscured (`2.4.11`), and zero keyboard traps.
- For timed/moving content: support `2.2.1` timing adjustments, provide pause/stop/hide for auto-moving/updating content lasting `> 5s` (`2.2.2`), and avoid `> 3/s` flashes (`2.3.1`) `[Normative]`. Honoring `prefers-reduced-motion` (`2.3.3` Level AAA) and suppressing non-essential interaction-triggered motion are strong engineering `[Recommendation]` defaults unless promoted to project requirements. Document any known exceptions honestly.

### 1.10 Frontend Runtime Reliability
- Zero uncaught exceptions, zero unhandled async/promise rejections, and zero new console errors in verified user journeys.
- No broken imports, invalid component lifecycle/state-hook usage, SSR hydration mismatches, uncontrolled-to-controlled input state warnings, duplicate/unstable list keys, null/undefined rendering crashes, infinite re-render loops, post-unmount state updates, stale async responses overwriting newer state, or leaked listeners/timers/observers.
- **Defensive Rendering:** Validate external data shapes; handle missing/null/undefined values, empty collections, optional fields, invalid dates/numbers, and unexpected enum values explicitly. Use localized error boundaries so one failing section does not blank the entire app.
- **Async Management:** Cancel obsolete requests, ignore stale responses, enforce timeouts, handle reconnection, avoid duplicate effect triggers, and use bounded backoff retries only for safe/idempotent operations (never blind-retry non-idempotent mutations).

### 1.11 Backend & API Reliability (Scoped by Task Boundary)
- Centralize API communication with consistent request/response handling, timeouts, cancellation, and structured error contracts (communicating what failed, recoverability, input-correction need, auth/permission need, and retryability). Keep diagnostics separate from user-facing messages.
- Server stability (when `Full-stack` authorized): validate input at API boundaries, handle exceptions at route/controller boundaries, apply transaction boundaries, handle dependency/DB timeouts, validate uploaded files, protect against duplicate/conflicting mutations, and never allow invalid requests to crash the server process.
- **Auth & Permissions:** Never rely on frontend route/element hiding alone; enforce RBAC/ABAC checks on every protected backend operation. Handle expired sessions, separate `401` (unauthenticated) from `403` (unauthorized), avoid redirect loops, preserve return URLs, never invalidate valid sessions on unrelated API errors, and never render restricted data while permissions are resolving.

### 1.12 Security & Privacy in the Interface
- Never expose secrets or tokens in client-side code.
- Never trust client-side validation as a security boundary.
- Never expose stack traces, internal file paths, database details, query/SQL errors, access tokens, infrastructure details, or other users' data in UI messages, notifications, search, dropdowns, or autocomplete.
- Avoid unnecessary logging of personal/sensitive data; handle uploaded files safely; follow applicable privacy/data-protection principles (including DPDP where relevant to the user base).

### 1.13 Integrity & Honesty
- Never suppress errors, disable lint/type rules to fake a pass, use hardcoded mocks in production paths, fabricate metrics/data/capabilities, or claim unverified behavior works.

---

## 2. Contextual Requirements (Domain, Platform & Scope-Dependent)

Apply these requirements when the corresponding product context, UI pattern, or backend scope applies:

### 2.1 Design System & Component Architecture
- Establish and reuse shared design tokens (primary/secondary/accent, background/surface, text/muted-text, border/divider, semantic success/warning/danger/info, type scale/weights/line-heights, spacing, radii, component dimensions, focus rings, shadows, layering/z-index, motion durations/easing) rather than scattering arbitrary values.
- Reuse shared component primitives (buttons, form fields, selects/comboboxes, checkboxes/radios, dialogs, drawers, menus, tooltips, toasts, alerts, badges, tables, pagination, breadcrumbs, headers, loaders, skeletons, empty/error/confirmation states) without creating per-page duplicates or over-abstracting simple components.
- Prefer established project dependencies and accessible interaction primitives with a consistent icon set; avoid adding new libraries when native platform capabilities or existing dependencies suffice.

### 2.2 Tables, Lists, Search & Data Formatting
- **Tables:** Use semantic table structures for tabular data, clear column headers, consistent number/date alignment, stable row heights where practical, graceful long-value wrapping/truncation, clear hover/selection states, accurate sorting, predictable pagination with current page/count, preserved filters/sorting across pages, and discoverable actions. Use server-side pagination/sorting/filtering for large datasets.
- **Mobile Complex Tables:** Choose an intentional strategy—column prioritization, horizontal scroll inside an identifiable container, card layout when it improves comprehension, or detail views for secondary fields—without hiding essential data or actions.
- **Search & Filters:** Show active filters, allow individual removal and clear reset, avoid silently altering criteria, debounce text-search requests, cancel/ignore stale requests, and preserve search context during navigation.
- **Data Formatting:** Format dates, times, currency, numbers, percentages, IDs, statuses, file sizes, and addresses consistently for the application's locale and domain; translate raw backend enum values into readable labels.

### 2.3 CRUD & End-to-End Workflow Integrity
- When a feature involves data management, implement and verify all applicable CRUD operations end-to-end: UI exposure to authorized users → frontend request → backend operation → server validation → permission/ownership check → database update → response handling → confirmed UI update → input preservation on failure → consistency across related views/lists.
- Prevent unintended duplicate records, cross-user updates, or unauthorized deletions.

### 2.4 Performance & Resource Management
- Prioritize fast initial rendering, efficient rendering without unnecessary re-renders, appropriate code splitting and lazy loading, optimized/sized images, efficient data fetching/caching, cancellation of obsolete requests, and avoiding expensive per-render computations, long main-thread tasks, unnecessary polling, excessive DOM/view nodes, and memory leaks.
- Measure performance (e.g., Core Web Vitals) before claiming performance improvements.

### 2.5 Backend Scope Boundaries
- `UI-only`: Inspect API contracts and report backend defects; do not edit backend files.
- `Frontend+API`: Modify client-side API integration boundaries only.
- `Full-stack (authorized)`: Server validation, error contracts, auth/RBAC, and server stability are in scope.

---

## 3. Contextual Design Preferences (Overrideable via `DESIGN.md`)

> **Guardrail:** These guidelines are **not** universal accessibility or technical mandates and must never be reported as WCAG or normative failures. Do not enforce minimalism universally, do not ban gradients, animation, cards, glass effects, or expressive visuals categorically, and do not impose fixed energy or motion presets. Judge visual choices by product purpose, audience, coherence, and usability, with `DESIGN.md` governing project aesthetic expression within Tier 1 and Tier 2 bounds.

### 3.1 Visual Design Direction & Purpose
- Favor clear hierarchy, alignment, readable typography, purposeful whitespace, meaningful section separation, and domain-appropriate density.
- Use gradients, shadows, borders, glass effects, illustrations, and motion intentionally when they serve hierarchy, affordance, feedback, or product identity.

### 3.2 Anti-Generic-AI Pattern Filter
- Avoid introducing generic AI-template patterns **when they lack product-specific rationale or harm usability**: unmotivated purple-blue/rainbow gradients, excessive stacked blur/glow/shadow effects, uniform boilerplate card grids that flatten hierarchy, oversized empty hero sections pushing utility below the fold, arbitrary animations, emojis used as UI icons, inconsistent icon styles, and decorative illustrations unrelated to the product.

### 3.3 Content & Microcopy Style
- Prefer clear, direct, action-oriented language, specific error/confirmation messages, consistent terminology, and concise descriptions.
- Avoid generic "Oops, something went wrong" copy without context, unnecessary technical jargon, vague labels ("Click here"), inconsistent action names, excessive exclamation marks, marketing hype inside functional tools, and placeholder data masquerading as real records.

---

## 4. Acceptance Criteria (Definition of Done)

A deliverable is complete only when all applicable criteria pass:

- **Visual & Layout:** Shared tokens and reusable primitives used; clear hierarchy; no unjustified generic AI patterns; persistent scrollbar allocation with zero horizontal shift; reserved dynamic/validation space; stable button/input/image/table dimensions; correct sticky/fixed/z-index behavior.
- **Responsive:** Verified across risk conditions (narrow mobile, small/short desktop windows, orientation, `400%` zoom, `200%` text resize, long translations, virtual keyboards, tables, overlays, touch/keyboard) as well as configured viewports (`320px`–`1920px`) using appropriate per-component strategies (reflow, bounded scroll, collapse, transform, unchanged); zero unintended whole-page horizontal overflow, clipped text, or overlapping controls; `>= 24 × 24` CSS px (`2.5.8` AA, with exceptions) and `>= 44 × 44` dip touch targets (`[Recommendation]`).
- **Forms & Interactions:** Client + authoritative server validation; accessible, specific field errors without layout jump; input preserved on recoverable failure; explicit `idle`/`loading`/`empty`/`error`/`timeout`/`retry`/`success` states; duplicate submissions prevented; all visible controls functional; destructive actions safeguarded.
- **Data & APIs:** Applicable CRUD connected end-to-end; consistent API error handling; backend-enforced permissions; empty/malformed responses handled; stale requests cannot overwrite newer state; restricted data hidden until authorized; UI reflects confirmed server state.
- **Reliability & Security:** Zero uncaught exceptions, unhandled rejections, new console errors, hydration mismatches, or lifecycle/key warnings in tested flows; localized error boundaries; invalid backend requests do not crash server; no leaked secrets, stack traces, or internal DB/infra errors.
- **Accessibility & Performance:** WCAG 2.2 AA requirements addressed (separate from Category B implementation guidance and Category C `[Recommendation]` targets like `2.3.3` reduced-motion and `44 × 44` touch targets); keyboard-only navigation and visible/unobscured focus verified; contrast `>= 4.5:1` / `>= 3:1` verified; screen-reader error/status semantics verified; sized media; no obvious performance regressions (measured where tooling exists).
- **Task-Based Usability (High-Value Workflows):** Functional correctness and usability both evaluated end-to-end (see [nng-heuristics-and-workflows.md](usability/nng-heuristics-and-workflows.md) Section 4.7) across task completion, unnecessary decisions, information discoverability, predictability, feedback clarity, error prevention, error recovery, navigation effort, user confidence, and accessibility—verifying pre-submit requirement clarity, valid-input preservation on failure, clear processing/success/failure status, invalid-action recovery, and protection against accidental irreversible actions via ambiguous controls.

---

## 5. Evidence-Backed Verification & Enforcement System

> **Authoritative Owner:** This section is the single authoritative definition of result states, evidence types, applicability enforcement, and severity-based completion gates. Never treat an instruction, design specification, or code comment as proof that a requirement was followed.

### 5.1 Result States (Strict Honesty; No Ambiguous Pass)
Every critical requirement evaluation must record one of four exact result states:
- **`PASS`:** Direct evidence demonstrates that the applicable requirement has been satisfied.
- **`FAIL`:** The requirement was violated or a defect was observed.
- **`UNVERIFIED`:** There is insufficient evidence to establish compliance. An `UNVERIFIED` requirement must **never** be reported as `PASS`.
- **`NOT APPLICABLE`:** The requirement does not apply, with an explicit applicability reason.

Do **not** invent ambiguous statuses such as `"mostly passed"`, `"partially passed"`, or `"soft pass"` for a binary mandatory requirement. A report may include a separate severity or partial-completion description alongside a finding, while keeping the formal requirement `Result` strictly honest.

### 5.2 Distinct, Non-Interchangeable Evidence Types
Evidence types measure different layers of correctness and must **never** be treated as interchangeable:

| Evidence Type | What It Establishes | What It Cannot Prove Alone |
|---|---|---|
| `Source inspection` | Code structure, semantic markup, handlers, tokens, and API calls exist in source | Runtime execution, visual layout, or that a destructive action updates the correct record |
| `Static analysis` | Lint rules, formatting, HTML/CSS validity, and static security patterns | Business logic, async state resilience, or actual usability |
| `Type checking` | Static type contracts and interface signatures compile cleanly | Runtime null safety on external payloads, UI feedback, or usability |
| `Unit tests` | Isolated function logic, state reducers, or single-component behavior | Multi-step workflow coherence, real network behavior, or viewport layout |
| `Integration tests` | Multi-module, form-to-API, validation, and permission contract behavior | Visual hierarchy, keyboard focus order, or mobile reflow |
| `Browser tests` | Deterministic scripted DOM interaction, multi-step flows, resize, and state transitions | Empirical comprehension by real human users |
| `Accessibility scans` | Automated structural/ARIA/contrast checks (`axe`, Lighthouse, contrast calculators) | Complete WCAG conformance (manual semantic and keyboard checks remain mandatory) |
| `Keyboard testing` | Operability via `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, arrows, and visible/unobscured focus | Visual aesthetic quality or server-side enforcement |
| `Screenshot inspection` | Rendered visual hierarchy, alignment, clipping, overlap, and spacing across viewports | Keyboard navigation, interactive functionality, or WCAG conformance |
| `Runtime observation` | Live console/network cleanliness, real state updates, and failure-recovery behavior | Missing human usability study or unexecuted backend paths |
| `Human review` | Expert inspection or empirical participant review (separate **Expert heuristic review** from **Human usability testing** with real users) | Automated deterministic regression coverage |

**Non-Interchangeability Rules (Mandatory):**
- `Screenshot inspection` cannot prove that `Keyboard testing` or interactive behavior works.
- An event handler found via `Source inspection` cannot prove that a destructive action updates or deletes the correct record (`Integration tests` / `Runtime observation` required).
- A passing build (`Type checking` / `Static analysis` / build) cannot prove that an interface is usable.
- An `Accessibility scans` pass cannot prove complete WCAG conformance without `Keyboard testing` and semantic review.

### 5.3 Applicability Enforcement
Before requiring any UI state, safeguard, or component, establish that it is relevant to the interface and record `NOT APPLICABLE` (with an explicit reason) when it is not:
- A read-only static page does **not** need an artificial retry mechanism (`NOT APPLICABLE` — no async fetch or retryable mutation).
- A destructive or irreversible action requires stronger safeguards (consequence explanation, named target, explicit confirmation, confirmed record update) than a reversible low-risk action (where immediate execution plus Undo suffices).
- A form performing asynchronous validation requires clear pending, failure, and preserved-input feedback; pure synchronous client formatting does not.
- A simple synchronous interaction does **not** need unnecessary loading UI or skeleton flicker.

### 5.4 Severity-Based Completion Gates
- **Critical Failure Block:** Unresolved `Critical` safety, authorization, data-loss, and runtime failures must **never** be hidden or offset by a high aggregate pass count or percentage score. Any unresolved `Critical` failure forces an overall `FAIL` verdict and blocks completion.
- **Unverified Honesty Gate:** An `UNVERIFIED` requirement must never be reported as `PASS`. When zero `FAIL` items exist but one or more applicable checks remain `UNVERIFIED`, the maximum overall verdict is `PASS WITH UNVERIFIED CHECKS` (never unconditional `PASS`).

### 5.5 Critical Requirements Verification Matrix
Every non-trivial verification, audit, or pre-merge report must evaluate applicable rows using these six fields (`Requirement`, `Applicability`, `Expected Outcome`, `Verification Method`, `Required Evidence`, `Result`):

| Requirement | Applicability | Expected Outcome | Verification Method | Required Evidence | Result (`PASS` \| `FAIL` \| `UNVERIFIED` \| `NOT APPLICABLE`) |
|---|---|---|---|---|---|
| **Preservation & Scope Boundary (1.1, 2.5)** | Code-editing tasks (`NOT APPLICABLE` for read-only audits) | Working flows, API contracts, and unauthorized backend boundaries remain intact | `Source inspection` + `Unit tests` / `Integration tests` | Inspected diff confirming scope + existing test command/exit output | `<Result>` |
| **Layout Stability (1.2)** | Views with dynamic messages, scrolling, media, or sticky layers | Zero horizontal scrollbar shift, zero validation jump, sized media, clean z-index | `Source inspection` + `Screenshot inspection` + `Browser tests` / `Runtime observation` | Observed DOM geometry across loading/error/populated states | `<Result>` |
| **Navigation & Role Visibility (1.3)** | Multi-route or role-gated UIs (`NOT APPLICABLE` for single static view) | Valid deep links/refresh, useful 404/access-denied states, no unauthorized nav exposure | `Source inspection` + `Browser tests` + `Runtime observation` | Observed route transitions, refresh, and role-restricted route behavior | `<Result>` |
| **Responsive & Target Size Floor (1.4)** | All user-facing screens and interactive controls | Risk-based adaptation (`320px`–`1920px`, zoom, `200%` text, orientation, keyboard) and `>= 24 × 24` CSS px (`2.5.8` AA) | `Browser tests` + `Runtime observation` + `Screenshot inspection` | Measured `scrollWidth <= clientWidth`, target bounding boxes, zoom/orientation evidence | `<Result>` |
| **Contrast & Long-Content Resilience (1.5)** | All text, UI indicators, and data displays | `>= 4.5:1` text, `>= 3:1` large text/UI/focus, graceful long strings | `Accessibility scans` + `Source inspection` + `Screenshot inspection` | Computed/measured contrast ratios + long-string rendering check | `<Result>` |
| **Forms, Validation & Input Preservation (1.6)** | Interactive forms (`NOT APPLICABLE` for read-only views) | Persistent labels, specific errors, input preserved on failure, async feedback when async, duplicate-submit guard | `Integration tests` + `Browser tests` + `Runtime observation` + `Source inspection` | Observed invalid + failed-submit runs proving input preserved and double-submit blocked | `<Result>` |
| **Controls & Destructive Safeguards (1.7)** | Interactive controls; stronger confirmation for irreversible/high-blast-radius actions | All visible controls work; destructive actions name target, explain consequence, confirm, and mutate only the intended record on server success | `Integration tests` + `Browser tests` + `Runtime observation` + `Source inspection` | Observed confirmation, cancel safety, and network/state proof that target record updated | `<Result>` |
| **Applicable State Coverage (1.8)** | Evaluated per interaction (skip artificial retry/loading on static/sync flows) | Explicit honest handling of applicable `idle`, `loading`, `empty`, `error`, `timeout`, `retry`, `success` states | `Unit tests` + `Integration tests` + `Browser tests` + `Runtime observation` | Observed output for each applicable state (and reason for any `NOT APPLICABLE` state) | `<Result>` |
| **Accessibility: Semantics, Keyboard, Focus & Status (1.9)** | All interactive UIs and pages | Native/valid ARIA (`4.1.2`), keyboard traversal (`2.1.1`/`2.1.2`), visible/unobscured focus (`2.4.7`/`2.4.11`), `Escape`/focus return, live status (`4.1.3`) | `Accessibility scans` + `Keyboard testing` + `Runtime observation` | Scanner output **plus** recorded keyboard traversal and focus-return observations | `<Result>` |
| **Frontend Runtime & Async Reliability (1.10)** | Interactive or data-driven UIs | Zero uncaught exceptions/rejections/console errors; stale async responses ignored; null/malformed payloads safe | `Static analysis` + `Type checking` + `Unit tests` + `Runtime observation` | Exact lint/typecheck/test commands + live console/network zero-error check | `<Result>` |
| **Auth, Permissions & API Reliability (1.11)** | Authenticated or API-backed UIs (server edits only if `Full-stack`) | Server-enforced RBAC/ABAC, clean `401`/`403` separation, no restricted-data flash | `Source inspection` + `Integration tests` + `Runtime observation` | Observed `401`/`403` handling + verified server guard (or reported `UI-only` defect) | `<Result>` |
| **UI Security & Privacy Hygiene (1.12)** | All client code, rich-text/HTML rendering, uploads, and error views | Zero client secrets, sanitized untrusted HTML, zero leaked stack traces/SQL errors | `Source inspection` + `Static analysis` + `Runtime observation` | Inspected source/bundle + observed sanitized error output | `<Result>` |
| **Task-Based Usability Acceptance (4, NN/g 4.7)** | High-value workflows (skip heavy flow docs on trivial edits) | Pre-submit clarity, input preservation, unmistakable status, invalid-action recovery, irreversible-action safety | `Human review` (heuristic) + `Browser tests` + `Runtime observation` (or `Human usability testing` only with real users) | Explicit usability evidence mode + observed end-to-end workflow completion/recovery | `<Result>` |
| **Integrity & Build/Test Honesty (1.13)** | Always | Zero fabricated data/claims, zero bypassed lint/type rules, zero unexecuted `PASS` claims | `Source inspection` + `Type checking` + `Static analysis` + `Human review` | Exact commands, exit codes, and unedited evidence matching every report claim | `<Result>` |

### 5.6 Verification Evidence Reference by Area
Every claim in a verification, audit, or pre-merge report must cite concrete evidence matching the required evidence types or be marked `UNVERIFIED`:

| Verification Area | Required Evidence Types & Proof | If Tooling / Server Unavailable |
|---|---|---|
| **Build & Static Checks** | `Type checking`, `Static analysis`, `Unit tests` — exact command run and exit result without bypassed rules | Mark `UNVERIFIED` with exact missing script/runner. |
| **Runtime Console & Network** | `Runtime observation` — live browser inspection confirming zero uncaught exceptions, zero failed assets, and clean UI handling of failed/error API responses | Mark `UNVERIFIED` (e.g., no runnable server or browser tool). |
| **Interactive Workflows & States** | `Browser tests` + `Integration tests` + `Runtime observation` — observed navigation, nested route refresh, valid/invalid submits, server validation errors, network failure + retry, dialogs, keyboard traversal, destructive target verification, search/filters, pagination, empty states, long content, `403`, and `401` | List untested flows as `UNVERIFIED` with exact blocker. |
| **Responsive Verification** | `Browser tests` + `Screenshot inspection` + `Runtime observation` — live inspection across `320px`–`1920px` plus orientation, zoom/`200%` text scaling, long labels, virtual keyboards, bounded tables, and touch targets | Mark `UNVERIFIED` per untested viewport/risk condition. |
| **Accessibility Verification** | `Accessibility scans` **plus** `Keyboard testing` (`Tab`, `Enter`/`Space`, `Escape`, arrows, focus trap/return) and semantic/screen-reader check (`Accessibility scans` alone never prove WCAG conformance) | State automated-only vs. manual keyboard gaps as `UNVERIFIED`. |
| **Task-Based Usability Evaluation** | End-to-end workflow evidence classified honestly by mode: **Expert heuristic review**, **Agent-based scenario evaluation**, **Automated interaction testing**, or **Human usability testing** (with real participant evidence). Never claim human usability testing unless real users participated. | State which evidence modes ran and mark unexecuted modes (especially `Human usability testing`) `UNVERIFIED`. |
| **Reliability & Failure Injection** | `Integration tests` + `Runtime observation` — observed graceful recovery under simulated/test-env API unavailability, slow responses, `400`/`401`/`403`/`404`/`409`/`422`/`429`/`500`, malformed/empty payloads, missing optional fields, duplicate submits, expired sessions, and invalid uploads | Mark `UNVERIFIED` with exact environment constraint. |
| **Performance** | `Runtime observation` — measured timings or Core Web Vitals (LCP, INP, CLS) from real profiling/audits before claiming improvement | Mark `UNVERIFIED` if unmeasured. |
