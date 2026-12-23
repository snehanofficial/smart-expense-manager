# Visual Review Report

> **Evidence Governance:** Follow `references/quality-requirements.md` Section 5. `Screenshot inspection` cannot prove keyboard navigation, functional correctness, or complete WCAG conformance; unresolved `Critical` failures force `FAIL` regardless of visual polish.

## 1. Summary Verdict
- **Status:** `PASS` | `PASS WITH UNVERIFIED CHECKS` | `FAIL`
- **Review Scale (Proportionality):** `Focused Component/View` | `Full Multi-Viewport Render–Inspect–Refine`
- **Target Surfaces & Viewports:** `<routes / components / themes / viewports>`

## 2. Inspection Evidence Classification (Do Not Conflate Modes)
- **Source-code inspection:** `<PASS / UNVERIFIED (files inspected)>`
- **Static screenshot inspection:** `<PASS / FAIL / UNVERIFIED (viewports/states captured or exact blocker)>`
- **Browser interaction testing:** `<PASS / FAIL / UNVERIFIED (flows/focus/resize exercised or exact blocker)>`
- **Actual runtime verification:** `<PASS / FAIL / UNVERIFIED (server + live DOM/console/network + functional checks or exact blocker)>`

## 3. Visual Evaluation Summary (15 Dimensions & Visual Critique)
> Evaluate concrete hierarchy, composition, and usability defects; do **not** generate arbitrary numeric aesthetic scores.
- **Hierarchy, Priority & Action Prominence:** `<findings on primary CTA visibility, focal competition, above-the-fold utility>`
- **Composition, Typography, Spacing & Alignment:** `<findings on scale tiers, grouping asymmetry, grid/column alignment, purposeless gaps>`
- **Density, Surfaces & Component Consistency:** `<findings on card fragmentation, table scannability, token discipline, empty/overloaded states>`
- **Color, Responsiveness & Accessibility:** `<findings on 320px mobile adaptation vs. compressed desktop, >= 4.5:1 / >= 3:1 contrast, reduced motion>`
- **Default Constraint Exceptions (if any):** `<justified project-specific visual exceptions per DESIGN.md>`

## 4. Render–Inspect–Refine Iterations
| Iteration | Rendered Target & Viewport | Concrete Visual Defects Found (User Impact) | Refinement Applied | Post-Refinement Re-Render & Functional Check |
|---|---|---|---|---|
| 1 | `<route / viewport / state>` | `<defect or "None">` | `<change or "None">` | `<re-render + test evidence or "Unverified">` |

## 5. Prioritized Findings
- `[Critical | High | Medium | Low]` `[Hard Constraint [Normative] | Contextual [Recommendation] | Preference]` — `<Defect, location/viewport, user impact, and fix>`

## 6. Unverified / Skipped (Honest Disclosure)
- `<Viewport, theme, screenshot inspection, or browser interaction check>` — `<Exact blocker (e.g., no runnable dev server, browser tool unavailable)>`
