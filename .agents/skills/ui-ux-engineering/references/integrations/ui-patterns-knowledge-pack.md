# UI-Patterns Companion Knowledge Pack Integration Contract

> **Scope:** Defines how the standalone `ui-ux-engineering` core skill discovers, selectively queries, evaluates, and falls back from the optional `ui-patterns-knowledge-pack` companion package—while maintaining strict licensing and packaging separation.

---

## 1. Separation of Responsibilities & Licensing Boundary

- **Core Skill (`ui-ux-engineering`):** Owns runtime UX engineering reasoning—deciding when pattern knowledge is needed, discovering optional packs, comparing alternatives against product and accessibility constraints, adapting interactions, and verifying implementation.
- **Companion Knowledge Pack (`ui-patterns-knowledge-pack`):** Optional external data pack supplying 203 pattern specifications (`124` UI Interaction Patterns + `79` Persuasive & Cognitive Concepts) and `11` category guides derived from UI-Patterns.com (`Anders Toxboe / Learning Loop ApS`).
- **License Isolation:** The companion pack's pattern corpus is governed by `CC BY-NC-SA 2.5 DK` (`https://creativecommons.org/licenses/by-nc-sa/2.5/dk/`) with NonCommercial (`NC`) and ShareAlike (`SA`) obligations. It must **never** be bundled into the default core skill distribution or copied into core `references/`, `workflows/`, or `SKILL.md`. Users install the companion pack locally only when their intended use is compatible with its license.

---

## 2. Runtime Discovery Paths

When a task involves meaningful interaction design, onboarding, workflows, navigation, forms, data presentation, or feedback, check for `ui-patterns-knowledge-pack` (verifying `index.md` and `catalogue.yaml`, plus `manifest.yaml` when present) in this order:

1. Explicit project configuration (`knowledge_packs.ui_patterns.path` in `.ui-ux-engineering.yaml` or `config/project.yaml`, unless `mode: "disabled"`).
2. Workspace-local paths:
   - `addons/ui-patterns-knowledge-pack/`
   - `.agents/knowledge-packs/ui-patterns-knowledge-pack/`
   - `.ui-ux-engineering/knowledge-packs/ui-patterns-knowledge-pack/`
3. Skill-adjacent or user-global paths:
   - `<skill-root>/addons/ui-patterns-knowledge-pack/`
   - `~/.agents/knowledge-packs/ui-patterns-knowledge-pack/`
   - `~/.agents/addons/ui-patterns-knowledge-pack/`

---

## 3. Contextual Selection & Evaluation Rules

Follow the 8-step contextual selection process in `SKILL.md` Section 8:

1. **Skip trivial edits:** Never run catalogue discovery for copy typos, isolated token tweaks, or minor spacing fixes.
2. **Respect existing apps:** On redesigns/refactors, preserve working workflows and user expectations rather than replacing functional UI just to apply a catalogue pattern.
3. **Identify user task & interaction need first:** Separate concrete UI Interaction Patterns from Persuasive & Cognitive Concepts (use the latter only to understand behavioral rationale and reject dark patterns).
4. **Targeted multi-facet discovery:** Search `catalogue.yaml` across its six discovery facets (`user_tasks`, `interaction_category`, `information_complexity`, `risk_level`/`risk_dimensions`, `device_and_input_modes`, `workflow_context`), read only matching `categories/<category>.md` guide(s), and read `1–4` selected `patterns/<slug>.md` specifications **before** recommending, rejecting, or citing them (never rely on category summaries alone or bulk-load all 203 patterns).
5. **Contextual comparison & exclusion (no rigid scoring formula):** Compare meaningful alternatives, exclude unsuitable choices with explicit trade-off rationale, and **select the simplest appropriate pattern** (or design a justified custom alternative when none fits). Apply applicability rules so irrelevant dimensions are not forced onto simple patterns.
6. **Adapt & define verification criteria:** Adapt the selected pattern to project conventions, WCAG 2.2 AA semantics/keyboard/focus, responsive behavior, loading/validation/permission/recovery states, and define observable verification criteria. Cross-check the `12` incomplete-source entries against `references/usability/` and `references/accessibility/`.
7. **Distinguish provenance & preserve attribution:** Pattern specs tag `[Source]` (original research), `[External standard]` (official standards), `[Platform convention]` (existing platform conventions), `[Inferred]` (adapted guidance), and `[Original recommendation]` (original recommendations). When citing specific pack patterns in specs or audit reports, include Pattern Name, canonical `ui-patterns.com` URL, `Anders Toxboe / Learning Loop ApS`, and `CC BY-NC-SA 2.5 DK`.

---

## 4. Graceful Fallback

When `ui-patterns-knowledge-pack` is absent or disabled:
- Execute normally using `SKILL.md` Section 2's **Standalone UX Decision Process** and **Compact Interaction-Selection Framework**, along with local core `references/` (`references/usability/`, `references/accessibility/`, `references/visual-design/`).
- Evaluate user goals, interaction alternatives, accessibility, and failure states through core UX reasoning.
- Never fabricate pattern citations or pretend unavailable files were read.
- Report the missing companion only if its absence materially affects the requested deliverable (such as an explicit pattern-catalogue lookup).
