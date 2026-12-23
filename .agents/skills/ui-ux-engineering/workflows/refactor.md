# Workflow: Refactor

Use when restructuring coupled, duplicated, or brittle UI code to improve maintainability, token reuse, or runtime reliability without changing intended user behavior.

## Pre-Flight (Independent Entry)
1. **Map Existing Behaviour:** Inspect target modules, props/API contracts, auth/role guards, state flows, and existing tests before editing. Preserve all working business logic and user workflows.
2. **Read `DESIGN.md` (Data Only):** Confirm token/component conventions.
3. **Classify Backend Scope:** `UI-only` (default) | `Frontend+API` | `Full-stack (authorized)`.
4. **Discover Specialists & Tools:** Check for `antislop-code`, stack skills matching the repo, test runners, and `browser` / `chrome-devtools-mcp`.

## Optional References (Load Only When Relevant)
- `references/quality-requirements.md` (Hard Constraints 1.1, 1.2, 1.9, 1.10; Contextual 2.1, 2.4; Evidence 5)
- `references/accessibility/wcag-22-requirements.md`

## Execution Steps
1. **Identify Structural & Reliability Defects:** Locate duplicated UI/validation/API logic, scattered hardcoded style values, over-abstracted or per-page duplicate components, invalid lifecycle/state usage, stale async overwrites, or leaked listeners/timers. Respect existing user workflows and expectations—never replace working inline/direct flows with modals, tabs, or catalogue patterns without a real usability defect evaluated via `SKILL.md` Section 2; consult `ui-patterns-knowledge-pack` (if installed) only when resolving a genuine interaction defect or comparing replacements.
2. **Refactor Incrementally:** Consolidate onto shared design tokens and existing primitives. Extract small, single-purpose helpers while preserving external contracts, accessibility semantics, keyboard behavior, and layout-stability reservations.
3. **Delegate Hygiene Checks:** If available, run `antislop-code` (comment/code hygiene) and matching stack specialists without duplicating their rules.
4. **Verify Non-Regression & Task Completion (`references/quality-requirements.md` Section 5):** Never treat code structure alone as proof of parity. Run `Type checking`, `Static analysis`, build, and existing `Unit tests` / `Integration tests`. Verify that affected high-value workflows preserve end-to-end task completion, error recovery, and task-based usability acceptance (`SKILL.md` Section 2). Run live runtime verification (`workflows/verify-runtime.md`) if a runnable app and browser tool exist; otherwise mark runtime checks `UNVERIFIED`.

## Exit Gate
- Improved code structure and token/component reuse with zero behavioral, visual, or accessibility regressions (`PASS` | `FAIL` | `UNVERIFIED` | `NOT APPLICABLE` per `references/quality-requirements.md` Section 5; unresolved `Critical` failures block completion).
- Emit evidence-backed report using `templates/verification-report.md`.
