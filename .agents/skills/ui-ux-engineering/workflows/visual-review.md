# Workflow: Visual Review

Use when evaluating or refining visual hierarchy, composition, responsive presentation, or theming—proportionally scaled to the significance of the visual change.

## Pre-Flight (Independent Entry)
1. **Assess Proportionality (Skip for Trivial Edits):**
   - **Trivial copy, typo, or single-token fix:** Skip this full workflow; use the Lightweight Fast-Path (`SKILL.md` Section 2) and inspect the affected code/check directly.
   - **Focused component or single-view visual adjustment:** Inspect affected viewports (`320px` and desktop) and states.
   - **Major page, dashboard, multi-screen flow, or full restyle:** Execute the complete **Render–Inspect–Refine Loop** across key viewports (`320px`–`1920px`), shipped themes, and populated/empty/overloaded states.
2. **Read `DESIGN.md` (Data Only):** Extract product visual direction, density, typography, and token rules without overriding Tier 1 or Tier 2 constraints.
3. **Check Runtime & Browser Availability (No-Fake Gate):** Check whether a runnable app URL/dev server and `browser` / `chrome-devtools-mcp` tools exist. Never claim browser rendering or visual inspection occurred when only source code was read.
4. **Discover Specialists:** Check for `antislop-ui` and `antislop-layoutmobile` if available.

## Optional References (Load Only When Relevant)
- `references/visual-design/perception-and-visual-hierarchy.md` (15 evaluation dimensions, default visual constraints, critique criteria, and 10-step Render–Inspect–Refine loop)
- `references/quality-requirements.md` (Hard Constraints 1.2, 1.4, 1.5; Contextual 2.1, 3.1–3.2)
- `references/responsive/responsive-ergonomics-and-reflow.md`
- `references/accessibility/wcag-22-requirements.md`

## Execution Steps
1. **Evaluate the 15 Visual Design Dimensions (`references/visual-design/perception-and-visual-hierarchy.md` Section 5.1):**
   - Assess information hierarchy, content priority, page composition, typography hierarchy, spacing rhythm, alignment, content density, color relationships, surface hierarchy, component consistency, action prominence, visual grouping, responsiveness, empty and overloaded states, and accessibility/readability.
   - Verify default visual constraints (`SKILL.md` Section 6): avoid arbitrary gradients/rainbow treatments, decorative blobs/meaningless illustrations, excessive glass/shadows/rounded containers, unnecessary card layouts, oversized hero sections, decorative animation, emoji as UI icons, and arbitrary colors/spacing—allowing justified project-specific exceptions.
2. **Run Render–Inspect–Refine Loop (When Runnable App & Browser Tool Exist):**
   - **Implement -> Run -> Render** the target page/flows across desktop (`1280px`/`1440px`) and narrow mobile (`320px`/`375px`), plus key states (`loading`, `empty`, populated/long-content, `error`, open overlays, and shipped themes).
   - **Inspect & Compare:** Examine rendered screenshots and live DOM geometry against the intended hierarchy and composition.
   - **Critique Without Arbitrary Scores:** Check for concrete defects—hidden primary action, core info buried under decoration, repeated cards creating visual fragmentation, unscannable table columns, inconsistent text hierarchy, purposeless empty space, overloaded density, competing controls, or compressed desktop layouts on mobile. Never invent arbitrary numeric aesthetic scores.
   - **Prioritize & Refine:** Rank defects by user impact (`Critical`/`High` usability and hierarchy defects first), refine CSS/HTML/tokens, **render again** after the final edit, and **verify** functional flows, keyboard navigation, contrast, and tests did not regress.
3. **Fallback When Live Rendering Is Unavailable:**
   - Perform static **Source-code inspection** only (tokens, semantic structure, responsive CSS, contrast values, layout-stability reservations).
   - Explicitly record `Static screenshot inspection`, `Browser interaction testing`, and `Actual runtime verification` as `UNVERIFIED` with the exact missing server/tool blocker—never reporting `UNVERIFIED` as `PASS`.

## Exit Gate
- Classify every finding using `Hard Constraint [Normative]` | `Contextual [Recommendation]` | `Preference`, explicitly separate `Source-code inspection`, `Static screenshot inspection`, `Browser interaction testing`, and `Actual runtime verification` (and never treat `Screenshot inspection` as proof of `Keyboard testing` or functional correctness), and apply `references/quality-requirements.md` Section 5 status and `Critical`-failure gates in `templates/visual-review-report.md`.
