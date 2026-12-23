# UI-Patterns Companion Knowledge Pack

An optional, independently packaged UX pattern knowledge pack for the `ui-ux-engineering` Agent Skill, built from the researched UI-Patterns.com corpus (`203` pattern specifications and `11` category guides).

> **Licensing Boundary:** Content in `patterns/`, `categories/`, `catalogue.yaml`, and `index.md` is derived from [UI-Patterns.com](https://ui-patterns.com/patterns) (`© 2007-2026 Learning Loop ApS`, Anders Toxboe) and licensed under **Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (`CC BY-NC-SA 2.5 DK`)** — https://creativecommons.org/licenses/by-nc-sa/2.5/dk/.  
> Do **not** represent this pack as permissively licensed, and do **not** bundle it into default commercial or permissive distributions without written permission from Learning Loop ApS or qualified legal review. See [LICENSE.md](LICENSE.md) and [ATTRIBUTION.md](ATTRIBUTION.md).

---

## Contents

- `manifest.yaml` — Machine-readable inventory, license flags, discovery dimensions, and entry points.
- `index.md` — Category directory, six-facet discovery guide, contextual 8-step selection process, and provenance legend.
- `catalogue.yaml` — Searchable index of all `203` canonical patterns (`124` UI Interaction + `79` Persuasive & Cognitive; `191` complete + `12` incomplete source entries; `3` deduplicated redirect aliases), enriched with six discovery dimensions (`user_tasks`, `interaction_category`, `information_complexity`, `risk_level` / `risk_dimensions`, `device_and_input_modes`, `workflow_context`).
- `categories/` — `11` decision-oriented category guides with explicit attribution notices.
- `patterns/` — `203` 23-section pattern specifications distinguishing `[Source]` (original research), `[External standard]` (official standards), `[Platform convention]` (existing platform conventions), `[Inferred]` (adapted guidance), `[Original recommendation]` (original recommendations), and `Not stated in source`.
- `LICENSE.md` & `ATTRIBUTION.md` — License terms, usage restrictions, and provenance record.

---

## Independent Packaging & Local Installation

This companion pack is **excluded** from the default `ui-ux-engineering` core release (`dist/ui-ux-engineering.zip`).

Install it locally **only when your intended use is compatible with `CC BY-NC-SA 2.5 DK`** (for commercial or permissive redistribution requiring broader rights, obtain written permission from Learning Loop ApS or use an independently authored clean-room replacement):

### Option 1: Project-Local Installation (Recommended for Scoped Projects)
Copy or unzip the companion pack into one of the project paths discovered by `ui-ux-engineering`:
- `<project-root>/addons/ui-patterns-knowledge-pack/`
- `<project-root>/.agents/knowledge-packs/ui-patterns-knowledge-pack/`
- `<project-root>/.ui-ux-engineering/knowledge-packs/ui-patterns-knowledge-pack/`

### Option 2: User-Global Installation
```bash
mkdir -p ~/.agents/knowledge-packs
unzip -o dist/ui-patterns-knowledge-pack-nc.zip -d ~/.agents/knowledge-packs/
```

### Option 3: Custom Path via Project Config
Point `knowledge_packs.ui_patterns.path` in `.ui-ux-engineering.yaml` or `config/project.yaml` to the installed directory containing `manifest.yaml` and `catalogue.yaml`.

---

## How `ui-ux-engineering` Uses This Pack

When present, `ui-ux-engineering` discovers this pack automatically for pattern-sensitive UI/UX tasks (onboarding, complex navigation, multi-step forms, data presentation, feedback) and follows an eight-step contextual selection process (without any rigid numeric scoring formula):
1. Identify the user task and interaction need.
2. Search `catalogue.yaml` by `user_tasks`, `interaction_category`, `information_complexity`, `risk_level`/`risk_dimensions`, `device_and_input_modes`, and `workflow_context`, then read only the relevant `categories/*.md` guide(s).
3. Load `1–4` candidate `patterns/*.md` specifications, compare meaningful alternatives, exclude unsuitable choices, and pick the **simplest appropriate pattern**.
4. Adapt the chosen pattern to the product's stack, accessibility, responsive, state, and permission constraints, and verify against its observable verification criteria.

It does not bulk-load all 203 files or trigger pattern lookups for trivial copy/spacing edits.
