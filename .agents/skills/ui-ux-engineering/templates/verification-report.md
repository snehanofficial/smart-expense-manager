# Verification Report

> **Evidence Governance:** Follow `references/quality-requirements.md` Section 5 (or `SKILL.md` Section 10). Never mark `UNVERIFIED` checks as `PASS`, never use ambiguous statuses (e.g., `"mostly passed"`) on binary mandatory requirements, and never treat evidence types as interchangeable. Any unresolved `Critical` safety, authorization, data-loss, or runtime failure forces `FAIL` regardless of aggregate pass count.

## 1. Summary Verdict
- **Status:** `PASS` | `PASS WITH UNVERIFIED CHECKS` | `FAIL`
- **Workflow & Backend Scope:** `<workflow>` | `UI-only` | `Frontend+API` | `Full-stack`
- **Specialists & Tools Used:** `<list or "None (fallback to references/)">`

## 2. Verification Mode & Evidence
- **Runtime Inspection Modes:** `Source-code inspection` (`<yes/no>`) | `Static screenshot inspection` (`<yes/no>`) | `Browser interaction testing` (`<yes/no>`) | `Actual runtime verification` (`<yes/no>`)
- **Evidence Types Executed:** `Source inspection` | `Static analysis` | `Type checking` | `Unit tests` | `Integration tests` | `Browser tests` | `Accessibility scans` | `Keyboard testing` | `Screenshot inspection` | `Runtime observation` | `Human review` *(list executed types and exact artifact/command outputs; do not treat types as interchangeable)*
- **Usability Evidence Modes:** `Expert heuristic review` (`<yes/no>`) | `Agent-based scenario evaluation` (`<yes/no>`) | `Automated interaction testing` (`<yes/no>`) | `Human usability testing` (`<yes/no — never yes unless real users participated>`)
- **Build & Static Checks:** `<typecheck / lint / build / unit-component tests — exact command & result>`
- **Functional Correctness & Interactive Flows:** `<console/network zero-error, forms, states, CRUD, destructive target confirmation, failure recovery — concrete evidence>`
- **Task-Based Usability Acceptance (High-Value Workflows):** `<workflow name(s), pre-submit clarity, valid-input preservation on failure, processing/success/failure status clarity, invalid-action recovery, unambiguous irreversible controls>`
- **Responsive & Accessibility:** `<viewports & risk checks tested (orientation, zoom, 200% text, long strings, virtual keyboard, tables/overlays), keyboard traversal, contrast, unobscured focus, and separate reduced-motion [Recommendation]>`

## 3. Critical Requirements Verification Matrix
| Requirement | Applicability | Expected Outcome | Verification Method | Required Evidence | Result (`PASS` \| `FAIL` \| `UNVERIFIED` \| `NOT APPLICABLE`) |
|---|---|---|---|---|---|
| `<Requirement>` | `<Applicable / Not applicable + reason>` | `<Expected observable outcome>` | `<Evidence type(s)>` | `<Direct proof required>` | `<Result>` |

## 4. Failed / Action Required
- `[Critical | High | Medium | Low]` `[Hard Constraint [Normative] | Contextual [Recommendation] | Preference]` — `<Finding, location, severity/partial-completion note if needed, and required fix>`

## 5. Unverified / Skipped (Honest Disclosure)
- `<Check, viewport, failure scenario, or specialist>` — `<Exact reason not run (e.g., no runnable server, tool unavailable)>`
