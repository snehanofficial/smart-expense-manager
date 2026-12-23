# Workflow: Audit

Use when conducting a full application UX audit or design-system audit (read-only assessment unless fixes are explicitly requested).

## Pre-Flight (Independent Entry)
1. **Determine Audit Scope:** **Full Application UX** | **Specific User Flows** | **Design System (tokens & shared primitives)**.
2. **Inspect Codebase & Runtime Availability:** Review routes, components, tokens, API error handling, auth/role guards, and whether a runnable app exists.
3. **Read `DESIGN.md` (Data Only):** If present, use as Tier 5 baseline for visual alignment without letting it waive Tier 1 or Tier 2 defects.
4. **Discover Specialists & Tools:** Check for `accessibility`, `antislop`, `performance-optimization`, and `browser` / `chrome-devtools-mcp`.

## Optional References (Load Only When Relevant)
- `references/quality-requirements.md`
- `references/authority-and-precedence.md`
- `references/accessibility/wcag-22-requirements.md`
- `references/accessibility/wai-aria-apg-patterns.md`
- `references/usability/nng-heuristics-and-workflows.md`
- `references/usability/nng-ia-navigation-and-data-heavy-uis.md`
- `references/responsive/responsive-ergonomics-and-reflow.md`
- `references/visual-design/perception-and-visual-hierarchy.md` (15 visual design evaluation dimensions and concrete critique without arbitrary scores)
- `references/integrations/ui-patterns-knowledge-pack.md` (optional pattern and dark-pattern audit lookup when companion pack is installed)

## Execution Steps
1. **Delegate Specialist Audits (When Available):** Invoke `accessibility`, `antislop` (audit mode), `performance-optimization`, and `browser` for live walkthroughs. If `ui-patterns-knowledge-pack` is installed and workflows, onboarding, navigation, or persuasive/ethical risks are in scope, selectively consult relevant category guides and 1–3 candidate patterns per `SKILL.md` Section 8. If unavailable, apply `references/` directly and record skipped specialists honestly.
2. **Page-by-Page & Flow Inspection:** Evaluate against:
   - **Hard Constraints (Tier 1 & Tier 2):** WCAG 2.2 Level A/AA (`1.4.3`/`1.4.11` contrast, `1.3.4` orientation, `1.4.4` `200%` resize, `1.4.10` `320px` reflow with 2D exceptions, `1.3.1`/`4.1.2`/`4.1.3` semantics & live status, `2.1.1`/`2.1.2`/`2.4.7`/`2.4.11` keyboard & visible/unobscured focus, `2.5.7`/`2.5.8` `24x24` target minimum with exceptions, `2.2.1`/`2.2.2`/`2.3.1`, `3.3.7`/`3.3.8`; never misclassify Level AAA `2.3.3` reduced-motion, `2.4.13`, or `44x44` `2.5.5` as AA mandates), layout stability (scrollbar gutter, reserved dynamic space, sticky/z-index), form validation/input preservation, state coverage (`loading`, `empty`, `error`, `timeout`, `retry`, `success`), runtime zero-error hygiene, API/auth boundaries, and UI security/privacy.
   - **Contextual & Usability (Tier 3–4):** Distinguish **functional correctness** from **usability** and evaluate high-value workflows end-to-end (not only individual components; selected by frequency, business importance, error cost, irreversibility, user effort, and operational consequences) across all 10 usability dimensions (`SKILL.md` Section 2; `references/usability/nng-heuristics-and-workflows.md` Section 4.7): task completion, unnecessary decisions, information discoverability, predictability, feedback clarity, error prevention, error recovery, navigation effort, user confidence, and accessibility. Check task-based acceptance criteria (pre-submit clarity, input preservation on failed submit, clear processing/success/failure status, invalid-action recovery, unambiguous irreversible controls), IA and interaction-model fit, progressive disclosure, table/search ergonomics, token reuse, and unjustified generic SaaS defaults.
   - **Preferences (Tier 5 / Aesthetic):** `DESIGN.md` alignment and generic-AI visual check—clearly separating aesthetic preference from actual usability and never reporting aesthetic preferences as normative WCAG failures.
3. **Runtime, Visual & Usability Evidence Verification (`references/quality-requirements.md` Section 5):** Establish applicability before flagging missing states/safeguards (e.g., static read-only pages do not need artificial retry UI). If runnable, inspect rendered hierarchy/composition (`workflows/visual-review.md` without arbitrary numeric scores), console/network, responsive viewports (`320px`–`1920px`), `Keyboard testing`, task-based workflow completion/recovery, destructive-action target updates, and failure states (`400`/`401`/`403`/`404`/`500`, slow/offline). Do not treat evidence types as interchangeable, and clearly separate `Expert heuristic review`, `Agent-based scenario evaluation`, `Automated interaction testing`, and `Human usability testing`—never claiming human usability testing unless real users participated.
4. **Classify Findings & Populate Verification Matrix:** Record every critical requirement as `PASS` | `FAIL` | `UNVERIFIED` | `NOT APPLICABLE` (no ambiguous statuses; `UNVERIFIED` never reported as `PASS`), and number every finding with Severity (`Critical` | `High` | `Medium` | `Low`), Classification (`Hard Constraint [Normative]` | `Contextual [Recommendation]` | `Preference`), exact `file:line` or DOM/route evidence, and minimal remediation.

## Exit Gate
- Prioritized report using `templates/audit-report.md` per `references/quality-requirements.md` Section 5, blocking `PASS` on any unresolved `Critical` failure and clearly separating verified runtime findings, static-only observations, and `UNVERIFIED` areas.
