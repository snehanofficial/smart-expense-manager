# Component Review Report

> **Evidence Governance:** Governed by `references/quality-requirements.md` Section 5. Establish applicability per requirement, never conflate evidence types, never mark `UNVERIFIED` checks as `PASS`, and block `Approved` (`Changes Required` / `Blocked`) on any unresolved `Critical` failure.

- **Component:** `<Component Name & File Path>`
- **Verdict:** `Approved` | `Changes Required` | `Blocked`
- **Runtime / Harness:** `<Verified in browser/test harness | Static-only (reason)>`
- **Evidence Types Executed:** `<Source inspection | Static analysis | Type checking | Unit tests | Integration tests | Browser tests | Accessibility scans | Keyboard testing | Screenshot inspection | Runtime observation | Human review>`
- **Specialists Invoked:** `<list or "None (fallback to references/)">`

## 1. Critical Requirement & Dimension Checklist
| Requirement | Applicability | Verification Method | Required Evidence | Result (`PASS` \| `FAIL` \| `UNVERIFIED` \| `NOT APPLICABLE`) |
|---|---|---|---|---|
| **Tokens & Reuse** | `<Applicable / reason>` | `<Method>` | `<Observed proof>` | `<Result>` |
| **Native Semantics & APG Keyboard** | `<Applicable / reason>` | `<Keyboard testing + scan/inspection>` | `<Recorded traversal + semantics>` | `<Result>` |
| **States, Destructive Safeguards & Layout Stability** | `<Applicable / reason>` | `<Browser/integration/source>` | `<Observed state/target proof>` | `<Result>` |
| **Defensive Rendering & Reliability** | `<Applicable / reason>` | `<Unit/runtime/static>` | `<Null/long-text/unmount proof>` | `<Result>` |
| **Responsive & Target Sizes (`>= 24x24` CSS px AA / `>= 44x44` dip `[Recommendation]`)** | `<Applicable / reason>` | `<Browser/screenshot>` | `<Measured box + overflow check>` | `<Result>` |

## 2. Numbered Findings
1. **`[Severity]` `[Hard Constraint [Normative] | Contextual [Recommendation] | Preference]` `<Short Title>`**
   - **Location:** `<file:line>`
   - **Evidence:** `<observed runtime/DOM or static behaviour>`
   - **Recommended Fix:** `<minimal, technology-neutral remediation>`

## 3. Unverified Checks
- `<Check not run>` — `<Exact blocker>`
