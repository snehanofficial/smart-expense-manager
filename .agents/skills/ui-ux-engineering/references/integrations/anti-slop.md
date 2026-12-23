# Anti-Slop Integration Contract

> **Scope:** Defines the clean integration and delegation contract between `ui-ux-engineering` and the independently maintained **Anti-Slop** specialist skill suite (`miqdadbadjuber/anti-slop`).
> **Non-Duplication Rule:** This contract governs discovery, delegation, and conflict resolution only. It intentionally **does not** copy or reproduce Anti-Slop's internal rules, dial presets, or skill files.

---

## 1. Original Source Identity

- **Author / Publisher:** Miqdad Badjuber
- **Repository:** `https://github.com/miqdadbadjuber/anti-slop`
- **Documentation:** `https://antislop.ai.id`
- **License:** MIT License
- **Authority Tier:** Tier 4 (`tier_4_platform_and_specialist`, `[Delegated]`), contextual quality filter.

---

## 2. Integration Contract

### 2.1 Responsibility
- Provide a contextual quality and anti-generic-AI-slop filter across visual design (`antislop-ui`), human accessibility/contrast (`antislop-human`), responsive mobile layout (`antislop-layoutmobile`), natural UI copy (`antislop-copywriting`), and code-comment hygiene (`antislop-code`).
- Surface generic visual defaults, unmotivated trend-stacking, fabricated UI claims/metrics, dead controls, missing UI states, AI copywriting tells, and noisy code comments.

### 2.2 Activation Conditions
- **Activate** on UI design, restyling, component review, UX audit, copy review, refactoring (comment hygiene), or pre-merge review tasks when `config/defaults.yaml` (`specialist_discovery.mode` != `disabled`) and project config (`disabled_specialists`) permit it.
- **Skip** on pure backend tasks (no UI surface) or when explicitly disabled in project configuration.
- **Guardrail:** Use strictly as a contextual quality filter. Never permanently enforce Anti-Slop's `ENERGY`, `RHYTHM`, or `MOTION` dial presets across projects, and never treat Anti-Slop as a mandate for sterile minimalism when expressive visual identity or high operational density is justified by `DESIGN.md` or domain needs.

### 2.3 Discovery Procedure
1. Inspect the live environment's available skills list for `antislop` and its companion skills (`antislop-ui`, `antislop-human`, `antislop-layoutmobile`, `antislop-copywriting`, `antislop-code`).
2. Read the discovered `SKILL.md` file(s) before invoking so current mode rules and constraints are respected.
3. Do **not** assume any `antislop*` skill is installed; treat absence as a normal optional-specialist state.

### 2.4 Required Inputs
- Active task type (`design`, `restyle`, `audit`, `component-review`, `refactor`, `pre-merge-review`).
- Scoped target files or UI surfaces (pages, components, copy strings, stylesheets).
- `DESIGN.md` project data (if present) so visual purpose and domain density are evaluated in context rather than against a generic preset.
- Explicit delegation mode (`during` for preventive filtering while building, or `after` for numbered findings audit) so interactive mode-selection prompts do not stall execution.

### 2.5 Expected Outputs
- **Preventive (`during` mode):** Concrete quality checks and targeted corrections applied to visual hierarchy, copy, contrast, mobile reflow, or comment hygiene.
- **Audit (`after` mode):** Structured findings with severity, location, rationale, and recommended fix (e.g., contrast ratio measurements, missing empty/error states, fabricated copy, or dead controls).

### 2.6 How to Use Its Results
1. **Harmonize with Authority Tiers:**
   - Tier 1 (WCAG 2.2 AA, keyboard, contrast `>= 4.5:1` / `>= 3:1`) and Tier 2 (no dead controls, no fabricated data, state completeness) findings are **non-overridable** and map to `[Normative]` / `Critical`/`High` items.
   - Aesthetic or stylistic suggestions remain Tier 4 `[Delegated]` recommendations; evaluate them against `DESIGN.md` (Tier 5) and domain purpose before applying.
2. **Merge into Unified Report:** Integrate verified findings into the single `Acceptance Report` under `Completed & Verified` or `Failed / Action Required`, attributing the source (`antislop` / companion skill name).

### 2.7 Failure or Unavailability Behavior
- If `antislop*` skills are not installed, disabled, or fail to execute:
  1. Do **not** block or fail an otherwise executable UI/UX workflow.
  2. Fall back to `ui-ux-engineering`'s own Tier 1–2 gates and local `references/` (`references/quality-requirements.md`, `references/visual-design/perception-and-visual-hierarchy.md`, `references/accessibility/wcag-22-requirements.md`).
  3. Record `antislop: skipped (unavailable)` (or exact failure reason) in the `Unverified / Skipped` section of the Acceptance Report.

### 2.8 Overlap and Ownership Boundaries
- **`ui-ux-engineering` owns:** Product/user discovery, information architecture, `DESIGN.md` direction, workflow selection, Tier 1–5 conflict resolution, and final acceptance verdict.
- **`antislop` owns:** Its own anti-slop heuristics, rule taxonomy, contrast helper, and copy/comment hygiene checks when invoked.
- **Boundary rule:** `ui-ux-engineering` never duplicates Anti-Slop's internal rulebooks, and Anti-Slop's aesthetic dials never override project `DESIGN.md` identity or Tier 1–2 requirements.
