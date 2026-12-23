# ui-ux-engineering

A standalone, technology-neutral Agent Skill (`agentskills.io` format) for end-to-end UI/UX engineering across product and workflow discovery, information architecture, visual direction, interface implementation, refactoring, restyling, accessibility and UX audits, component reviews, and runtime verification.

---

## Purpose

`ui-ux-engineering` gives coding agents a self-contained, enforceable UX and frontend engineering standard without prescribing a framework, component library, state manager, or HTTP client. Every requirement is expressed as observable user outcomes, concrete engineering constraints, and verifiable acceptance criteria.

- **Self-contained core (`SKILL.md`):** Contains complete operating principles, scope boundaries, standalone UX decision & interaction-selection framework, enforceable quality gates, WCAG 2.2 AA operational accessibility checks, contextual design direction & 15-dimension visual critique, task-based usability evaluation, optional pattern-pack discovery/fallback rules, and evidence-backed reporting contracts—so an agent can execute reliably even if optional references, companions, or specialists are absent.
- **Modular workflows (`workflows/`):** `10` task-specific runbooks (`discovery`, `design`, `implementation`, `refactor`, `restyle`, `visual-review`, `verify-runtime`, `audit`, `component-review`, `pre-merge-review`).
- **Output & direction templates (`templates/`):** `6` structured templates (`DESIGN.md`, `ui-specification.md`, `audit-report.md`, `component-review-report.md`, `visual-review-report.md`, `verification-report.md`).
- **Optional references (`references/`):** `15` domain and integration packs plus `source-registry.yaml` loaded on demand for WCAG 2.2, WAI-ARIA APG widget contracts, NN/g heuristics and data-heavy IA, HCI cognition, visual perception, responsive ergonomics, interaction latency, Apple HIG scoping, and specialist integration contracts.
- **Optional companion knowledge pack (`addons/ui-patterns-knowledge-pack/`):** Separately packaged, `CC BY-NC-SA 2.5 DK`-licensed pattern library (`203` pattern specs + `11` category guides) excluded from default core releases and discovered locally only when installed.

---

## Scope & Boundaries

- **Target platforms:** Web applications as primary runtime for live browser verification; transferable UX, cognitive, and accessibility principles apply across desktop and mobile platforms, with Apple-specific rules scoped to native Apple targets.
- **Backend scope boundaries:** Every task is classified before editing:
  1. `UI-only` (default): Modify frontend UI/presentation only; inspect API contracts and report backend defects separately.
  2. `Frontend+API`: Modify UI and client-side API integration boundaries only.
  3. `Full-stack (authorized)`: Modify backend validation, error contracts, authorization, and recovery only when explicitly authorized.

---

## Activation

- **Activates when:** Designing, building, modifying, refactoring, restyling, auditing, or reviewing any user interface or design system.
- **Does not activate when:** The task has no UI or design-system surface (pure backend logic, database migrations, CLI/infra scripts).
- **Lightweight fast-path:** Small, isolated changes (single copy fix, token tweak, or localized visual/component fix) run `Inspect -> Implement -> Verify -> Report` directly without triggering heavyweight full-app audits.

---

## Installation & Discovery in Antigravity

Install the standalone skill directory (excluding repository-only archives) into one of Antigravity's skill discovery paths:

- **Global (user-scoped):** `~/.agents/skills/ui-ux-engineering/`
- **Project-scoped:** `.agents/skills/ui-ux-engineering/`

From the release ZIP:
```bash
mkdir -p ~/.agents/skills
unzip -o dist/ui-ux-engineering.zip -d ~/.agents/skills/
```

Verify the installed directory structure:
```text
~/.agents/skills/ui-ux-engineering/
├── SKILL.md
├── README.md
├── CHANGELOG.md
├── config/
├── workflows/
├── references/
├── templates/
└── tests/
```

### Optional Companion Knowledge Pack (`ui-patterns-knowledge-pack`)

The UI-Patterns knowledge pack is packaged separately in `addons/ui-patterns-knowledge-pack/` under **CC BY-NC-SA 2.5 DK** (`https://creativecommons.org/licenses/by-nc-sa/2.5/dk/`) and is **excluded** from the default core distribution (`dist/ui-ux-engineering.zip`).

- **Compatible local installation (NonCommercial / ShareAlike):** Only install the companion pack if your intended use complies with `CC BY-NC-SA 2.5 DK` (for commercial or permissive redistribution requiring broader rights, obtain written permission from Learning Loop ApS or use an independently authored replacement).
  ```bash
  mkdir -p ~/.agents/knowledge-packs
  unzip -o dist/ui-patterns-knowledge-pack-nc.zip -d ~/.agents/knowledge-packs/
  ```
- **Packaging commands (separate release boundaries):**
  ```bash
  python3 scripts/package_release.py --core       # Builds & verifies core-only dist/ui-ux-engineering.zip
  python3 scripts/package_release.py --companion  # Builds & verifies CC BY-NC-SA 2.5 DK companion zip
  python3 scripts/package_release.py --verify-core dist/ui-ux-engineering.zip
  ```

### Optional Workspace Configuration
1. **Project Design Direction (`DESIGN.md`):** Copy `templates/DESIGN.md` to your target project root as `DESIGN.md` and define product identity, palette, typography, and density. `DESIGN.md` is treated strictly as design data and never overrides accessibility or functional-safety gates.
2. **Project Overrides:** Add `.ui-ux-engineering.yaml` or `config/project.yaml` in the target project root for custom viewports, default backend scope, `knowledge_packs.ui_patterns.path`/`mode`, or specialist discovery settings. Malformed config files fail loudly with the file path and invalid field.
3. **Optional Companion Capabilities:** If `ui-patterns-knowledge-pack`, `antislop`, `modern-web-guidance`, `accessibility`, `performance-optimization`, stack-specific skills, or browser tools (`browser` subagent / `chrome-devtools-mcp`) are available in the environment, `ui-ux-engineering` discovers and coordinates with them automatically and falls back cleanly when any are absent.

---

## Configuration & Extensibility

- `config/defaults.yaml`: Default conformance floor (`wcag-2.2-aa`), viewports (`[320, 375, 430, 768, 1024, 1280, 1440, 1920]`), minimum touch target (`44` dip), default backend scope (`ui-only`), specialist discovery mode (`auto`), and runtime verification policy.
- `config/standards.yaml`: Registry of built-in standards and specialist integration contracts.
- `config/extensions.yaml`: Extension point for registering additional domain standards (`references/<domain>/<topic>.md` + `references/source-registry.yaml`) without modifying `SKILL.md`.

---

## Dependencies & Supported Runtimes

- **Skill Runtime (Required):** **None.** `SKILL.md` and the packaged core archive (`dist/ui-ux-engineering.zip`) operate standalone with zero network access, zero Python/Node runtime dependencies, and zero required addons or specialist skills.
- **Validation & Packaging (Dev / CI Required):**
  - Python `>= 3.11` (verified on `3.14.4`)
  - `PyYAML` (`6.x`, verified on `6.0.3`): `python3 -m pip install pyyaml`
- **Optional Validation & Runtime Tooling:**
  - `playwright` + Chromium (`python3 -m pip install playwright && python3 -m playwright install chromium`) for Layer 4 headless DOM/keyboard/contrast/reflow verification.
  - `Node.js >= 18` (verified on `v22.22.1`) for JavaScript fixture unit checks (`node test.js`).
  - `uvx` + `skills-ref` for official `agentskills.io` spec validation.
  - `agy` CLI (`1.5.22`) for live agent behavioral scenario execution (`tests/run_behavioral_suite.py`).

---

## Running Validation

1. **Agent Skills Spec Validation:**
   ```bash
   uvx --from "git+https://github.com/agentskills/agentskills#subdirectory=skills-ref" \
     skills-ref validate /absolute/path/to/ui-ux-engineering
   ```
2. **Standalone Skill & Config Integrity Tests (works in repo and extracted core ZIP):**
   ```bash
   python3 tests/validate_config.py
   python3 -m unittest discover -s tests -p "test_*.py" -v
   ```
3. **Full 4-Layer Validation (source repository):**
   ```bash
   python3 tests/run_validation.py --with-skills-ref
   ```
   For CI environments without `agy` or Playwright, `python3 tests/validate_config.py` and `python3 -m unittest discover -s tests -p "test_*.py" -v` run offline and cleanly skip Playwright/addon-dependent tests when those optional components are absent.

---

## Limitations

- **Live Browser Execution Depends on Target App:** The `ui-ux-engineering` skill package contains no bundled web server; live browser checks (`workflows/verify-runtime.md`) require a runnable target application and browser tooling (`browser` subagent or `chrome-devtools-mcp`) and must otherwise be reported as `Unverified`.
- **Web-First Runtime Verification:** Live browser verification targets web applications. Non-web targets apply transferable UX/accessibility rules with runtime verification marked `Unverified` unless platform-specific tools exist.
