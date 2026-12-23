# Workflow: Pre-Merge Review

Use for final pull-request or release-readiness verification across changed UI/UX files.

## Pre-Flight (Independent Entry)
1. **Inspect Diff & Scope:** Review changed files, routes, and components. Classify backend scope (`UI-only` | `Frontend+API` | `Full-stack (authorized)`).
2. **Read `DESIGN.md` (Data Only):** Confirm visual/token alignment.
3. **Discover Specialists & Verification Tools:** Check for `antislop`, `accessibility`, `performance-optimization`, `modern-web-guidance`, project test/build scripts, and `browser` / `chrome-devtools-mcp`.

## Optional References (Load Only When Relevant)
- `references/quality-requirements.md` (Hard Constraints 1.1–1.13; Acceptance Criteria 4; Evidence Requirements 5)
- `references/authority-and-precedence.md`

## Execution Steps
1. **Preservation & Scope Boundary Gate:** Verify no unauthorized backend edits, no broken working workflows, and no unintended regressions to API contracts, auth checks, or existing design tokens.
2. **Hard Constraint Gate (Tier 1 & Tier 2):**
   - Accessibility: WCAG 2.2 Level A/AA (`1.4.3`/`1.4.11` `>= 4.5:1` / `>= 3:1` contrast, `1.3.4` orientation, `1.4.4`/`1.4.10` `200%` resize & `320px` reflow, `2.1.1`/`2.1.2`/`2.4.7`/`2.4.11` keyboard & visible/unobscured focus, `2.5.8` `>= 24x24` target minimum with exceptions, `2.2.2`/`2.3.1` timing/flashes, `3.3.7`/`3.3.8`, `4.1.2`/`4.1.3`). Keep `[Recommendation]` / AAA upgrades (`prefers-reduced-motion` `2.3.3`, `44x44` targets `2.5.5`, `2.4.13` Focus Appearance) distinct from WCAG 2.2 AA mandates.
   - Stability & States: Persistent scrollbar allocation, reserved dynamic/validation space, explicit `loading`/`empty`/`error`/`timeout`/`retry`/`success` states, input preservation on recoverable failure, duplicate-submit protection.
   - Reliability & Security: Zero uncaught exceptions/rejections/console errors, localized error boundaries, no leaked stack traces/SQL errors/secrets, no hardcoded production mocks.
3. **Task-Based Usability, Visual Review & Anti-Slop Check:** Evaluate both **functional correctness** and **task-based usability acceptance** on affected high-value workflows end-to-end (`SKILL.md` Section 2: task completion, feedback clarity, input preservation on failure, invalid-action recovery, irreversible-action safeguards, and the 10 usability dimensions; skip heavy workflow documentation for trivial edits). Check responsive strategy, table/search behavior, and contextual `antislop` check if available (without elevating aesthetic preferences into normative failures). For significant visual changes, confirm proportional visual review (`workflows/visual-review.md`) without fabricated numeric scores.
4. **Evidence-Backed Static & Runtime Verification (`references/quality-requirements.md` Section 5):** Enforce applicability before flagging missing states/safeguards; never treat instructions or specs as proof; never conflate evidence types (`Source inspection`, `Static analysis`, `Type checking`, `Unit tests`, `Integration tests`, `Browser tests`, `Accessibility scans`, `Keyboard testing`, `Screenshot inspection`, `Runtime observation`, `Human review`). Run typecheck, lint, production build, and automated tests without bypassing rules. Execute `workflows/verify-runtime.md` on affected routes if runnable; otherwise mark runtime checks `UNVERIFIED` with exact reason (never `PASS`), clearly distinguishing source-code inspection, static screenshot inspection, browser interaction testing, actual runtime verification, and usability evidence modes (`Expert heuristic review`, `Agent-based scenario evaluation`, `Automated interaction testing`, `Human usability testing`—never claiming real-user testing without real users).
5. **Synthesize & Apply Severity-Based Gate:** Merge findings from all invoked specialists into one coherent report. Block completion (`FAIL`) on any unresolved `Critical` safety, authorization, data-loss, or runtime failure—never hide `Critical` defects behind high aggregate scores or pass counts.

## Exit Gate
- Final Go / No-Go / Conditional verdict (`PASS` | `PASS WITH UNVERIFIED CHECKS` | `FAIL`) using `templates/verification-report.md` and `references/quality-requirements.md` Section 5, recording `PASS` | `FAIL` | `UNVERIFIED` | `NOT APPLICABLE` per requirement with concrete evidence and zero ambiguous statuses.
