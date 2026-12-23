# UX & Application Audit Report

> **Evidence Governance:** Governed by `references/quality-requirements.md` Section 5. Establish applicability before flagging missing states/safeguards, never conflate evidence types, never report `UNVERIFIED` checks as `PASS`, and block `PASS` on any unresolved `Critical` failure regardless of aggregate score.

- **Overall Gate Verdict:** `PASS` | `PASS WITH UNVERIFIED CHECKS` | `FAIL`
- **Audit Scope:** `<Full Application UX | Specific User Flows | Design System>`
- **Target:** `<App / Module / Design System Path>`
- **Runtime Availability:** `<Runnable URL verified | Static-only (reason)>`
- **Evidence Types Executed:** `<Source inspection | Static analysis | Type checking | Unit tests | Integration tests | Browser tests | Accessibility scans | Keyboard testing | Screenshot inspection | Runtime observation | Human review>`
- **Usability Evidence Mode:** `Expert heuristic review` | `Agent-based scenario evaluation` | `Automated interaction testing` | `Human usability testing` *(mark Human usability testing `UNVERIFIED` unless real users participated)*
- **Specialists Invoked:** `<list or "None (fallback to references/)">`

## 1. Findings Summary
- **Critical:** `<count>` | **High:** `<count>` | **Medium:** `<count>` | **Low:** `<count>`
- **By Category:** Hard Constraints [Normative] (`<n>`) | Contextual [Recommendation] (`<n>`) | Preferences (`<n>`)

## 2. Critical Requirements Verification Matrix
| Requirement | Applicability | Expected Outcome | Verification Method | Required Evidence | Result (`PASS` \| `FAIL` \| `UNVERIFIED` \| `NOT APPLICABLE`) |
|---|---|---|---|---|---|
| `<Requirement>` | `<Applicable / Not applicable + reason>` | `<Expected observable outcome>` | `<Evidence type(s)>` | `<Observed proof required>` | `<Result>` |

## 3. High-Value Workflow Usability Evaluation (Functional Correctness vs. Usability)
> Evaluate end-to-end workflows (not only isolated components) across: `Task completion`, `Unnecessary decisions`, `Information discoverability`, `Predictability`, `Feedback clarity`, `Error prevention`, `Error recovery`, `Navigation effort`, `User confidence`, and `Accessibility`.
- **`<High-Value Workflow Name>`:** Functional Correctness (`PASS` | `FAIL` | `UNVERIFIED` | `NOT APPLICABLE`) | Usability (`PASS` | `FAIL` | `UNVERIFIED` | `NOT APPLICABLE`) — `<task-based acceptance findings, separate severity/partial note if needed, & evidence mode>`

## 4. Numbered Findings

1. **`[Severity]` `[Hard Constraint [Normative] | Contextual [Recommendation] | Preference]` `<Short Title>`**
   - **Location:** `<file:line or route/selector>`
   - **Evidence:** `<observed runtime/DOM or static code behaviour + evidence type>`
   - **Rule / Reference:** `<WCAG / Tier 2 / APG / NN/g / quality-requirements.md / DESIGN.md>`
   - **Recommended Fix:** `<minimal, technology-neutral remediation>`

## 5. Unverified Areas
- `<Check, flow, viewport, or Human usability testing not run>` — `<Exact blocker (e.g., no runnable server, browser tool unavailable, no real-user study conducted)>`
