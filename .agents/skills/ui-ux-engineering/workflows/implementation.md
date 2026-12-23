# Workflow: Implementation

Use when implementing a UI specification or building a new UI feature end-to-end.

## Pre-Flight (Independent Entry)
1. **Inspect Codebase & Contracts:** Inspect existing architecture, routes, design tokens, shared primitives, auth/role guards, API contracts, and test/build commands. Preserve working workflows.
2. **Read `DESIGN.md` (Data Only):** Apply project visual direction as data within Tier 1/2 bounds.
3. **Classify Backend Scope:** `UI-only` (default) | `Frontend+API` | `Full-stack (authorized)`. Do not edit backend code unless `Full-stack` is authorized.
4. **Discover Specialists & Runtime Tools:** Check for `modern-web-guidance`, matching stack skills (only if that stack exists in the project), `antislop`, test runners, and `browser` / `chrome-devtools-mcp`.

## Optional References (Load Only When Relevant)
- `references/quality-requirements.md` (Hard Constraints 1.2–1.13; Contextual 2.1–2.5; Acceptance 4; Evidence 5)
- `references/accessibility/wcag-22-requirements.md`
- `references/accessibility/wai-aria-apg-patterns.md`
- `references/performance/interaction-latency-and-perceived-performance.md`

## Execution Steps
1. **Consult Core Decision Framework, Pattern & Stack Guidance:**
   - For non-trivial interactions not already specified, apply `SKILL.md` Section 2's **Standalone UX Decision Process** and **Compact Interaction-Selection Framework**; consult `ui-patterns-knowledge-pack` (`SKILL.md` Section 8) as an optional enhancement if installed. Skip both for trivial edits.
   - Work idiomatically within the repository's actual technology stack (even when unfamiliar). For web UI, query `modern-web-guidance` (if available) with 2–5 word generic capability queries before building custom widgets or layout workarounds.
   - Invoke stack-specific skills only when matching dependencies exist in the repository.
2. **Implement UI, Tokens & Stability:** Build with shared tokens and native platform semantics. Implement persistent scrollbar allocation, reserved validation/dynamic message slots, sized media/skeletons, and centralized z-index layering.
3. **Implement Applicable Controls, Forms & States:** Establish applicability before adding UI states or safeguards (`references/quality-requirements.md` Section 5.3: read-only static views do not need artificial retry UI; simple synchronous interactions do not need unnecessary loading UI; async-validating forms need pending/error/preserved-input feedback; destructive actions require stronger safeguards than reversible actions). Wire every visible control, implement applicable `idle`, `validating`, `submitting`/`loading`, `empty`, `error`, `timeout`, `retry`, and confirmed `success` states, preserve user input on recoverable failures, and prevent duplicate submissions.
4. **Runtime & API Resilience:** Handle null/undefined/malformed/empty data defensively; wrap sections in localized error boundaries; cancel stale async requests; apply timeouts and safe-only retries. Respect the active backend scope—report out-of-scope backend defects honestly rather than faking success with mocks. Never expose stack traces, SQL/DB errors, or client secrets.
5. **Evidence-Backed Visual Review & End-to-End Task Verification:** Never treat implemented code or specs as proof of compliance. Run project static checks (`Type checking`, `Static analysis`, build, `Unit tests`/`Integration tests`) without bypassing rules. For significant visual changes (proportionality: skip for trivial copy/token fixes), execute the Render–Inspect–Refine loop (`workflows/visual-review.md`). Verify both **functional correctness** and **task-based usability acceptance** across affected high-value workflows end-to-end (`SKILL.md` Section 2; `workflows/verify-runtime.md`: pre-submit requirement clarity, valid input preserved on failed submit, unambiguous processing/success/error status, recovery from invalid actions, and confirmed record updates for irreversible actions) when a runnable app and browser tool exist—distinguishing `Source-code inspection`, `Static screenshot inspection`, `Browser interaction testing`, `Actual runtime verification`, and all non-interchangeable evidence types (`references/quality-requirements.md` Section 5) plus usability evidence modes (never claiming human usability testing without real users).

## Exit Gate
- All applicable critical requirements verified per `references/quality-requirements.md` Section 5 (`PASS` | `FAIL` | `UNVERIFIED` | `NOT APPLICABLE`); unresolved `Critical` failures block completion (`FAIL`) regardless of aggregate pass count.
- Report concrete evidence and any `UNVERIFIED` checks honestly using `templates/verification-report.md`.
