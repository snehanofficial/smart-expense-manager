# Workflow: Restyle

Use when rebranding, adding or fixing themes (e.g., dark mode), or refining visual presentation without altering business logic or workflows.

## Pre-Flight (Independent Entry)
1. **Inspect Existing Styling & Tokens:** Review stylesheets, design tokens, theme-switching logic, layering (`z-index`), and target screens. Preserve existing workflows and layout stability.
2. **Read `DESIGN.md` (Data Only):** Extract target palette, typography, density, surfaces, and motion rules. Never let `DESIGN.md` override Tier 1 contrast/focus or Tier 2 stability.
3. **Classify Backend Scope:** `UI-only` (default; restyling must not modify backend code or API contracts).
4. **Discover Specialists & Tools:** Check for `antislop-ui`, `antislop-layoutmobile`, `modern-web-guidance`, and `browser` / `chrome-devtools-mcp`.

## Optional References (Load Only When Relevant)
- `references/quality-requirements.md` (Hard Constraints 1.2, 1.4, 1.5, 1.9; Contextual 2.1; Preferences 3)
- `references/accessibility/wcag-22-requirements.md`
- `references/visual-design/perception-and-visual-hierarchy.md`

## Execution Steps
1. **Audit Token Coverage:** Compare existing colour, surface, text, border, semantic state, typography, spacing, radii, shadow, and `z-index` tokens against `DESIGN.md`. Identify scattered arbitrary values.
2. **Apply Centralized Token Updates:** Update semantic tokens centrally rather than adding per-component overrides. Never communicate status by colour alone.
3. **Evaluate Visual Hierarchy & Delegate Checks:** Assess the 15 visual dimensions and default visual constraints (`SKILL.md` Section 6; `references/visual-design/perception-and-visual-hierarchy.md`, allowing justified project-specific exceptions). Consult `antislop-ui` / `antislop-layoutmobile` and `modern-web-guidance` if available.
4. **Tier 1 Contrast, Focus & Stability Gate + Motion Recommendation:** Verify Tier 1 `[Normative]` `>= 4.5:1` normal text contrast (`1.4.3`), `>= 3:1` large text/UI/focus-ring contrast (`1.4.3`/`1.4.11`), visible and non-obscured focus (`2.4.7`/`2.4.11`), `2.2.2`/`2.3.1` safety, and zero layout shift across all shipped themes, plus `[Recommendation]` `prefers-reduced-motion` (`2.3.3` AAA) support.
5. **Proportional Render–Inspect–Refine & Evidence-Backed Verification (`references/quality-requirements.md` Section 5):** Run build/lint checks (`Static analysis`). For significant visual restyles, execute `workflows/visual-review.md` (Render–Inspect–Refine loop without arbitrary scores) and `workflows/verify-runtime.md` across all shipped themes, key viewports (`320px`–`1920px`), orientation, zoom/`200%` text resize, and long-label risks—distinguishing source-code, screenshot, browser interaction, and runtime verification (never using screenshots alone as proof of keyboard operability).

## Exit Gate
- Consistent visual identity across all shipped themes and breakpoints with zero Tier 1 or Tier 2 regressions (`PASS` | `FAIL` | `UNVERIFIED` | `NOT APPLICABLE` per `references/quality-requirements.md` Section 5; unresolved `Critical` failures block completion).
- Emit evidence-backed report using `templates/verification-report.md`.
