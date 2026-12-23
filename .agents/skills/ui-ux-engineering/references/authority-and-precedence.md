# Source Authority and Conflict Precedence

## 1. Scope
This document defines the authority hierarchy and conflict-resolution procedure governing all reference packs under `references/` and downstream decisions made by the UI/UX Engineering system.

## 2. Original Source Identity
- Synthesizes authority boundaries across:
  - W3C WCAG 2.2 (`https://www.w3.org/TR/WCAG22/`) and WAI-ARIA 1.2 (`https://www.w3.org/TR/wai-aria-1.2/`)
  - W3C WAI-ARIA APG (`https://www.w3.org/WAI/ARIA/apg/`) and W3C COGA (`https://www.w3.org/TR/coga-usable/`)
  - Nielsen Norman Group (`https://www.nngroup.com/`)
  - Apple Human Interface Guidelines (`https://developer.apple.com/design/human-interface-guidelines/`)
  - Google Modern Web Guidance (`https://github.com/GoogleChrome/modern-web-guidance`)
  - Peer-reviewed cognitive, perception, error, and HCI literature indexed in [source-registry.yaml](source-registry.yaml)

## 3. Authority Classification
Every rule or guideline in `references/` belongs to one of five ordered tiers. Higher tiers take precedence over lower tiers whenever recommendations conflict.

| Tier | Classification | Authority Type | Examples | Override Policy |
|---|---|---|---|---|
| **Tier 1** | Normative Technical Standard | Binding conformance standard | WCAG 2.2 Level A & AA criteria, WAI-ARIA 1.2 role/state semantics, host semantic rules | Cannot be overridden by aesthetic preference, platform habit, or convenience |
| **Tier 2** | Functional Integrity & Honesty | Non-negotiable product engineering gate | Functional controls, real content vs. honest placeholders, error preservation, layout stability | Cannot be overridden by decorative styling or demo shortcuts |
| **Tier 3** | Evidence-Based UX & HCI Practice | Informative standards & empirical research | WAI-ARIA APG keyboard contracts, NN/g usability heuristics, W3C COGA, cognitive/ergonomic laws | Default baseline; deviations require explicit domain justification |
| **Tier 4** | Platform & Specialist Guidance | Contextual platform or execution guidance | Apple HIG (`Apple-Specific` vs. `Transferable`), Google Modern Web Guidance, Anti-Slop filter | Apply only within matching platform/runtime scope |
| **Tier 5** | Project & Brand Direction | Product-specific aesthetic & domain profile | `DESIGN.md`, explicit user visual direction, domain density requirements | Controls aesthetic expression, tone, and density without violating Tiers 1 or 2 |

### Tagging Discipline Within Reference Packs
- `[Normative]`: Binding requirement from a formal specification (e.g., WCAG 2.2 Level A/AA).
- `[Recommendation]`: Strong engineering or UX practice supported by standards bodies or empirical research, not itself a normative pass/fail law.
- `[Platform-Specific]`: Convention tied to a specific OS/runtime (e.g., iOS or macOS).
- `[Transferable]`: Principle that generalizes across web, desktop, and mobile interfaces.
- `[Delegated]`: Execution detail intentionally deferred to an external specialist skill (such as `modern-web-guidance`).

## 4. Key Concepts
- **Normative vs. informative separation:** WCAG 2.2 Level A and AA criteria are binding conformance requirements (`4.5:1` text contrast, `24x24` CSS px minimum target size, `320px` reflow). WAI-ARIA APG patterns, NN/g heuristics, and Apple HIG recommendations are high-value engineering practices whose exact mechanics must adapt to context.
- **Native semantics before ARIA:** Native platform elements (`<button>`, `<a href>`, `<label>`, `<table>`, `<dialog>`) carry built-in accessibility-tree mapping and keyboard behavior. Custom ARIA roles are a fallback only when native semantics cannot express the widget.
- **No false universalization:** Apple HIG conventions (bottom tab bars, macOS menu bars) must not be imposed blindly on web or Android products, and minimalism must not strip required labels or safety controls from expert data-heavy systems.

## 5. Agent Decision Procedures
When resolving a design or engineering conflict, execute this ordered check:

1. **Check Tier 1 (Normative Floor):** Does any candidate option violate WCAG 2.2 Level A/AA, semantic validity, or keyboard operability? If yes, reject that option immediately.
2. **Check Tier 2 (Functional & Honesty Gate):** Does the option introduce dead controls, fabricated metrics/claims, lost user input on error, or unreserved layout shifts? If yes, reject or redesign.
3. **Scope Check (Tier 4 Platform Fit):** Is a rule from Apple HIG or Modern Web Guidance scoped to the actual target platform and browser/runtime support policy? If out of scope, discard the platform-specific mechanism and keep only the transferable UX intent.
4. **Resolve Tier 3 vs. Tier 5 Trade-offs:**
   - *Visual brand vs. contrast/readability:* Preserve brand hue/tone (Tier 5) while adjusting luminance/surface pairing to satisfy Tier 1 (`4.5:1` / `3:1`).
   - *Density vs. simplicity:* For expert operational tools, allow higher density (Tier 5) supported by strong visual hierarchy, chunking, and progressive disclosure (Tier 3) rather than forcing sparse marketing spacing.
   - *Expressive motion vs. vestibular safety:* Permit purposeful brand choreography (Tier 5) when Tier 1 rules (`2.2.2` pause/stop/hide for auto-moving content `> 5s`, `2.3.1` three-flash limit) are met and Tier 3/AAA `[Recommendation]` `prefers-reduced-motion` (`2.3.3`) suppression is honored unless project policy requires stricter motion limits.
5. **Record Exceptions:** Whenever a Tier 3 recommendation is intentionally adapted for domain reasons, document the rationale alongside the component or audit finding.

## 6. Application Scenarios
- **Scenario A (Light grey placeholder/brand text on pastel surface):** Brand direction (Tier 5) wants muted low-contrast labels; Tier 1 (`1.4.3 Contrast (Minimum)`) overrides and requires `>= 4.5:1` for normal text.
- **Scenario B (Web admin console styled with iOS sheet idioms):** Developer proposes iOS-style swipe-down sheets and bottom tab bar on a 1440px desktop web app. Tier 3/4 scoping rejects Apple-mobile chrome in favor of standard desktop web navigation and Escape-dismissible dialogs.
- **Scenario C (Dense financial order blotter):** Aesthetic preference favors airy cards, but domain users compare 15 columns per row. Tier 5 domain density plus Tier 3 data-table/preattentive rules override card sprawl in favor of a scannable semantic table.

## 7. Common Failures
- Treating informative APG examples or Apple HIG aesthetics as legal WCAG failures.
- Letting `DESIGN.md` brand colors override `4.5:1` text contrast or visible focus rings.
- Using ARIA `role="menu"` for top-level website `<nav>` links, breaking expected screen-reader link lists.
- Applying mobile-only HIG conventions to desktop web workflows (or vice versa).
- Duplicating `modern-web-guidance` HTML/CSS recipes locally instead of consulting the live specialist when available.

## 8. Implementation-Independent Requirements
- Every design specification and review finding must cite whether a constraint is `[Normative]` or `[Recommendation]`.
- Accessibility conformance floor (WCAG 2.2 AA equivalent outcomes) and functional integrity (real controls, preserved input, error recovery) are invariant across stacks.
- Platform-specific conventions must state their target environment explicitly.

## 9. Verification Guidance
- Verify Tier 1 rules via live DOM/accessibility-tree inspection, keyboard traversal, zoom/reflow checks, and contrast measurement.
- Verify Tier 2 rules via end-to-end interactive click-through across empty, loading, error, and success states.
- Verify Tier 3–5 alignment via task walkthroughs and explicit design-rationale checks rather than automated linters alone.

## 10. Limitations
- Precedence rules resolve engineering conflicts between documented standards; they cannot replace empirical testing with actual domain users when competing UX hypotheses both pass Tier 1 and Tier 2.

## 11. Related References
- [source-registry.yaml](source-registry.yaml)
- [usability/nng-heuristics-and-workflows.md](usability/nng-heuristics-and-workflows.md)
- [accessibility/wcag-22-requirements.md](accessibility/wcag-22-requirements.md)
- [platforms/apple-hig.md](platforms/apple-hig.md)
- [performance/modern-web-guidance-integration.md](performance/modern-web-guidance-integration.md)

## 12. Licensing and Attribution Notes
- This precedence specification is original engineering governance authored for this skill.
- External standards and publications referenced by tier retain their respective copyrights and licenses as cataloged in [source-registry.yaml](source-registry.yaml).
