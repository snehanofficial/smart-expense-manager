# Changelog

All notable changes to `ui-ux-engineering` are documented in this file.

## [1.3.0] - 2026-12-02

### Added
- **Standalone UX Decision & Interaction-Selection Framework (`SKILL.md`, `workflows/`, `templates/ui-specification.md`):** Added the 7-step Standalone UX Decision Process (A–G), 10-row Compact Interaction-Selection Framework, and anti-default guards so the skill makes sound IA/interaction decisions even without optional addons or references.
- **15-Dimension Visual Evaluation & Render–Inspect–Refine (`workflows/visual-review.md`, `templates/visual-review-report.md`, `references/visual-design/perception-and-visual-hierarchy.md`):** Added proportional visual critique without arbitrary numeric scores and explicit separation of `Source-code inspection`, `Static screenshot inspection`, `Browser interaction testing`, and `Actual runtime verification`.
- **Task-Based Usability Evaluation (`SKILL.md`, `references/usability/nng-heuristics-and-workflows.md`, `workflows/`, `templates/`):** Added high-value workflow selection criteria, 11-element workflow contracts, 10 workflow usability dimensions, 5 task-based acceptance criteria, and honest separation of `Expert heuristic review`, `Agent-based scenario evaluation`, `Automated interaction testing`, and `Human usability testing`.
- **Evidence-Backed Verification Gates (`references/quality-requirements.md` Section 5, `SKILL.md` Section 10):** Added strict 4-state results (`PASS`, `FAIL`, `UNVERIFIED`, `NOT APPLICABLE`), 11 non-interchangeable evidence types, applicability enforcement, and `Critical`-failure completion blocking.
- **4-Layer Behavioral & Implementation Validation Suite (`tests/`):** Added `test_layer1_structural.py`, `test_layer2_workflow.py`, `test_layer3_behavioral_and_rubric.py`, `test_layer4_implementation_fixtures.py`, `run_validation.py`, `run_behavioral_suite.py`, 15 UX scenarios (`UX-001`–`UX-015`), 10 adversarial tests (`ADV-001`–`ADV-010`), a 10-dimension rubric, and headless Playwright DOM/keyboard/contrast/reflow checks.

### Changed
- **WCAG 2.2 Normative Alignment (`references/accessibility/wcag-22-requirements.md`, `references/responsive/responsive-ergonomics-and-reflow.md`, `SKILL.md`):** Separated Category A Normative WCAG 2.2 A/AA criteria from Category B Implementation Guidance, Category C Level AAA Recommendations (`2.3.3`, `2.4.12`, `2.4.13`, `2.5.5`), and Category D Project Requirements; documented `4.1.1` removal, `2.5.8` exceptions, and risk-based responsive strategies.
- **Companion Pack & Packaging Hygiene (`config/defaults.yaml`, `.skillignore`, `scripts/package_release.py`):** Aligned `ui-patterns-knowledge-pack` search paths, unified finding classification (`Hard Constraint [Normative] | Contextual [Recommendation] | Preference`), and excluded `AGENTS.md`, `docs/`, historical `tests/*.md` logs, `tests/scenarios/`, and `tests/eval_results/` from `dist/ui-ux-engineering.zip`.

## [1.2.0] - 2026-12-01

### Added
- **Optional Companion Knowledge Pack (`addons/ui-patterns-knowledge-pack/`):** Packaged the 203-pattern, 11-category UI-Patterns corpus as an independently installable companion knowledge pack with `README.md`, `LICENSE.md`, `ATTRIBUTION.md`, `manifest.yaml`, `index.md`, `catalogue.yaml`, category attribution headers, and accurate incomplete-source metadata (`12` of `203`).
- **Runtime Pattern Discovery & Fallback (`SKILL.md`, `workflows/`, `config/defaults.yaml`, `references/integrations/ui-patterns-knowledge-pack.md`):** Added explicit 9-step discovery, targeted search, category comparison, selective pattern evaluation, ethical/accessibility screening, product adaptation, and graceful fallback instructions.
- **Separated Packaging & Verification (`scripts/package_release.py`):** Added separate core-only and NonCommercial companion packagers with automated verification rejecting accidental inclusion of licensed companion files in core archives.

## [1.1.0] - 2026-12-01

### Changed
- **Standalone Core (`SKILL.md`):** Rebuilt `SKILL.md` into a self-contained operational instruction set covering role, backend scope boundaries (`UI-only`, `Frontend+API`, `Full-stack`), lightweight vs. full execution workflows, mandatory operating principles, enforceable quality gates with exceptions, operational WCAG 2.2 AA accessibility rules, contextual design direction, resilient specialist integration, and honest acceptance reporting.
- **Leakage & Dependency Removal:** Removed all internal planning identifiers, development-process references, machine-local paths, and runtime dependencies on internal research archives from `SKILL.md`, `config/`, `workflows/`, `templates/`, `references/`, and `README.md`.
- **Standalone Validation:** Updated `tests/validate_config.py` to validate the standalone runtime package without requiring non-distributed repository directories, and added automated integrity, packaging-isolation, and scenario test suites in `tests/`.

## [1.0.0] - 2026-12-01

### Added
- Initial `ui-ux-engineering` Agent Skill package with `SKILL.md`, `workflows/` (9 task runbooks), `references/` (curated accessibility, usability, HCI, visual hierarchy, responsive, performance, Apple HIG, and specialist integration docs), `templates/` (5 report and specification templates), `config/` (`defaults.yaml`, `standards.yaml`, `extensions.yaml`), and `tests/`.
