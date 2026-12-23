# Workflow: Component Review

Use when reviewing, auditing, or hardening an individual UI component or shared primitive (e.g., button, form field, dialog, combobox, table, menu, toast).

## Pre-Flight (Independent Entry)
1. **Inspect Component & Call Sites:** Read the component implementation, its public API/props, token usage, state handling, tests, and representative consumers.
2. **Read `DESIGN.md` (Data Only):** Confirm expected variant hierarchy, sizing, focus-ring style, and motion rules.
3. **Discover Specialists & Tools:** Check for `accessibility`, `antislop-ui`, `antislop-code`, stack skills matching the repo, test runners, and `browser` / `chrome-devtools-mcp`.

## Optional References (Load Only When Relevant)
- `references/quality-requirements.md` (Hard Constraints 1.2, 1.5–1.10; Contextual 2.1; Acceptance 4)
- `references/accessibility/wai-aria-apg-patterns.md`
- `references/accessibility/wcag-22-requirements.md`
- `references/integrations/ui-patterns-knowledge-pack.md` (optional interaction/failure-mode check for complex widgets when companion pack is installed)

## Execution Steps
1. **API, Container Fit & Token Discipline:** Verify the interaction container (inline, direct edit, modal, drawer, disclosure, popover, context menu) fits task frequency, reversibility, and cognitive load (`SKILL.md` Section 2) rather than defaulting to modals/popovers everywhere; verify shared design tokens are used (no scattered arbitrary colour/spacing/radii/z-index values), variants are consistent, and the component neither duplicates an existing primitive nor over-abstracts simple markup.
2. **Semantics & APG Keyboard Contract:** Verify native platform semantics are used first, accessible names exist (especially for icon-only controls), and keyboard interaction matches WAI-ARIA APG (`Tab`, `Enter`/`Space`, `Escape` + focus restoration, arrow navigation, focus trapping for modal dialogs).
3. **States, Stability & Defensive Rendering:**
   - Verify visible `hover`, `focus`, `active`, `disabled`, and `loading` states with stable dimensions (no button/input resize on label/state change).
   - Verify reserved space for validation/helper text where applicable, and overflow-safe menus/popovers (never clipped by parent containers).
   - Verify defensive handling of missing/null/undefined props, long strings/IDs, and unmounted/cancelled async callbacks.
4. **Responsiveness & Touch Targets:** Verify `>= 24 × 24` CSS px minimum (`WCAG 2.2 2.5.8` AA, with its five exceptions) and `>= 44 × 44` dip touch ergonomics (`[Recommendation]`) where practical, `200%` zoom/text-resize resilience, orientation/short-viewport behavior, and zero unintended overflow at `320px` (or bounded scroll for 2D widgets).
5. **Evidence-Backed Verification (`references/quality-requirements.md` Section 5):** Establish applicability per requirement (e.g., static display vs. async/destructive interactive component). Run component/unit tests, `Keyboard testing` + `Accessibility scans`, and live browser/DOM inspection if a runnable harness exists; never conflate screenshots with keyboard operability or handler source with actual mutation behavior. Mark untested runtime checks `UNVERIFIED`. Component-level checks do not substitute for end-to-end workflow usability evaluation (`SKILL.md` Section 2) when the component participates in a high-value workflow.

## Exit Gate
- Structured component verdict (`Approved` | `Changes Required` | `Blocked`) using `templates/component-review-report.md` with per-requirement `PASS` | `FAIL` | `UNVERIFIED` | `NOT APPLICABLE` status, evidence type(s), per-finding severity, classification, and minimal fix. Unresolved `Critical` failures block `Approved`.
