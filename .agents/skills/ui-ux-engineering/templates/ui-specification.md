# UI Specification: `<Feature / Screen Name>`

- **Task Classification:** `<Design from scratch | Implement | Refactor | Restyle>`
- **Backend Scope:** `UI-only` | `Frontend+API` | `Full-stack (authorized)`
- **Target Platform:** `Web` | `Apple-native` | `Cross-platform`

## 1. Purpose, Users & Information Architecture
- **Users, Goals, Frequent Actions & Constraints:** (grounded in project evidence; label any assumptions explicitly)
- **Role / Auth Visibility & Technical Constraints:**
- **Information Architecture & Navigation:** (hierarchy, page/workspace model, progressive disclosure, search/filtering, breadcrumbs)
- **Interaction Model & Decision Justification (consequential choices):** (selected approach, most reasonable alternative, why selected fits this context better, trade-offs across effort/cognitive load/error probability/reversibility/accessibility/complexity; include pack attribution only if `ui-patterns-knowledge-pack` was consulted)

## 2. Design Tokens & Visual Hierarchy
- **Reused Existing Tokens / Primitives:**
- **New / Updated Tokens (if justified):**
- **Density & Scannability Rationale:**

## 3. Layout, Responsiveness & Stability
- **Risk-Based Responsive Strategy (`320px`–`1920px` + orientation/zoom/`200%` text/virtual keyboard/long labels):** (specify per-component choice: reflow, controlled scroll, collapse, transform, or structurally unchanged)
- **Mobile Table / Overflow Strategy:** (`1.4.10` bounded 2D scroll vs. column collapse/transform)
- **Layout Stability Reservations:** (scrollbar gutter, media aspect ratios, dynamic/error message slots)

## 4. Interactive Controls & Accessibility Contracts
- **Controls & Native Semantics:** (buttons, links, dialogs, menus, tables)
- **Keyboard & Focus Contract:** (`Tab`, `Enter`/`Space`, `Escape` + focus return, arrow navigation per APG, unobscured focus `2.4.11`)
- **Contrast & Target Sizes:** (`>= 4.5:1` / `>= 3:1` AA, `>= 24x24` CSS px `2.5.8` AA with exceptions; `>= 44x44` dip `[Recommendation]`)

## 5. Required States & Error Recovery (Only Applicable States)
> Establish applicability per `references/quality-requirements.md` Section 5 (e.g., mark artificial retry `NOT APPLICABLE` on static read-only views; require pending/error/preserved-input feedback on async validation).
- **Idle:**
- **Loading:** (skeleton/progress continuity, no layout jump; `NOT APPLICABLE` if simple synchronous interaction)
- **Empty:** (honest blank slate + next action)
- **Error / Timeout / Retry:** (specific cause, preserved user input, recovery action; `NOT APPLICABLE` if no async/fallible operation)
- **Confirmed Success:**

## 6. High-Value Workflows & Task-Based Acceptance (Skip for Trivial Interactions)
> Include this section only for workflows selected by frequency, business importance, error cost, irreversibility, user effort, or operational consequences.

- **Workflow Name & Selection Rationale:** `<why high-value>`
  - **User:** `<role, familiarity, context>`
  - **Starting State:** `<entry route, preconditions, initial data/auth>`
  - **User Objective:** `<outcome the user is completing>`
  - **Required Information:** `<rules, formats, and context shown upfront>`
  - **Actions:** `<ordered user steps and decision points>`
  - **Dependencies:** `<upstream states, APIs, permissions, cross-screen context>`
  - **Expected Completion State:** `<observable end state and closure>`
  - **Error Conditions:** `<validation, invalid action, permission, timeout, server errors>`
  - **Recovery Path:** `<input preservation, retry, undo, safe exit>`
  - **Authorization Requirements:** `<UI visibility + backend enforcement>`
  - **Verification Evidence:** `<checks proving end-to-end completion & recovery>`
- **10-Dimension Usability Check:** `Task completion` | `Unnecessary decisions` | `Information discoverability` | `Predictability` | `Feedback clarity` | `Error prevention` | `Error recovery` | `Navigation effort` | `User confidence` | `Accessibility`

## 7. API & Security Surface
- **API Contracts Consumed / Modified (per scope boundary):**
- **UI Security & Privacy:** (no leaked stack traces/SQL errors, no client secrets, safe HTML sanitization)

## 8. Acceptance Criteria (Functional & Task-Based Usability)
> Define `Requirement | Applicability | Expected Outcome | Verification Method | Required Evidence` per `references/quality-requirements.md` Section 5.
- [ ] `[Normative]` WCAG 2.2 AA contrast, reflow, and keyboard operability *(Evidence: `Accessibility scans` + `Keyboard testing`)*
- [ ] `[Normative]` All applicable interactive controls wired, destructive targets confirmed end-to-end *(Evidence: `Integration tests` / `Browser tests` + `Runtime observation`)*
- [ ] `[Recommendation]` Users understand what is required before submitting a form
- [ ] `[Recommendation]` Failed submissions preserve valid user input
- [ ] `[Recommendation]` Users know whether an operation succeeded, failed, or is still processing
- [ ] `[Recommendation]` Users can recover cleanly from invalid actions and cannot trigger irreversible actions through ambiguous controls
