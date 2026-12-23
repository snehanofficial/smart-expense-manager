# Human Perception, Gestalt Grouping, and Visual Hierarchy

## 1. Scope
Covers evidence-based human visual perception principles and inspection rules for:
- Gestalt perceptual grouping and figure-ground organization
- Preattentive visual processing in UIs and data visualizations
- Visual hierarchy (scale, contrast, alignment, spacing, and focal priority)
- Color-perception limits and non-color redundancy

## 2. Original Source Identity
- **Wagemans, Johan; Elder, James H.; Kubovy, Michael; Palmer, Stephen E.; Peterson, Mary A.; Singh, Manish; von der Heydt, Ruediger (2012):** *A century of Gestalt psychology in visual perception: I. Perceptual grouping and figure-ground organization*, *Psychological Bulletin*, 138(6), 1172-1217 (`https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144/`)
- **Gordon, Kelley (2021, updated 2024-01-30):** *Visual Hierarchy in UX: Definition*, Nielsen Norman Group (NN/g), `https://www.nngroup.com/articles/visual-hierarchy-ux-definition/`
- **Laubheimer, Page (2017, updated 2018-01-06):** *Dashboards: Making Charts and Graphs Easier to Understand*, NN/g, `https://www.nngroup.com/articles/dashboards-preattentive/`

## 3. Authority Classification
- **Tier 3 (Evidence-Based Perception & UX Research, `[Recommendation]`):** Grounded in peer-reviewed vision science and NN/g empirical research.
- Submits to Tier 1 WCAG 2.2 criteria (`1.4.1 Use of Color`, `1.4.3 Contrast (Minimum)`, `1.4.11 Non-text Contrast`) whenever aesthetic contrast conflicts with legibility.

## 4. Key Concepts

### 4.1 Gestalt Perceptual Grouping (Wagemans et al. 2012)
The human visual system automatically groups elements before conscious reading begins:
- **Proximity:** Elements placed close together are perceived as a unified group. Increasing internal spacing beyond external spacing breaks perceived ownership (for instance, a label floating equidistant between two inputs).
- **Similarity:** Elements sharing visual properties (color, size, shape, weight) are perceived as functionally related. Consistent styling across peer controls reduces scanning time; inconsistent styling breaks pattern recognition.
- **Common Region / Enclosure:** Elements enclosed within a shared boundary or background surface form a strong unit, **even when proximity pulls elsewhere**, but overusing nested borders/cards creates visual noise.
- **Continuity and Alignment:** Elements aligned along shared horizontal or vertical edges read as ordered sequences; ragged alignment forces serial visual hunting.
- **Figure-Ground Organization:** Clear luminance/elevation separation distinguishes active foreground content (dialogs, active panels, primary cards) from background canvas. Weak figure-ground separation makes overlays blend into underlying content.

### 4.2 Preattentive Visual Attributes (Laubheimer / NN/g)
- Preattentive attributes (2D spatial position, length, size, luminance contrast, distinct hue, orientation) are processed rapidly in early vision (`< 200-250 ms`) without serial eye fixations.
- **Quantitative precision hierarchy:** Position along a common scale and bar length encode numbers far more accurately than area, angle, or color saturation gradients.
- **Selective emphasis rule:** Preattentive pop-out only works when the highlighted feature is rare. If everything is bold, brightly colored, badged, or glowing, nothing stands out.

### 4.3 Visual Hierarchy (Gordon / NN/g)
- Guides attention deterministically from primary task/headline -> supporting context -> secondary controls -> metadata.
- Built using **3 distinct tiers of typographic scale/weight**, deliberate **whitespace** around focal zones, and **restrained accent color** reserved for primary actions and status anomalies.
- **Squint test:** Blur or squint at a layout to confirm the primary entry point, key groupings, and primary CTA remain unmistakable without reading individual words.

### 4.4 Color-Perception Safeguards
- Approximately 8% of males and 0.5% of females exhibit color-vision deficiency (most commonly red-green).
- Never rely on hue difference alone to separate chart series, status states, validation errors, or active navigation; reinforce hue with luminance contrast, labels, icons, patterns, or borders (`1.4.1`).

## 5. Agent Decision Procedures

### 5.1 Fifteen Visual Design Evaluation Dimensions
Evaluate every significant screen, dashboard, flow, or restyle across these 15 dimensions so the interface communicates what matters without unnecessary visual competition:
1. **Information hierarchy:** Clear distinction between primary message/data, supporting context, and metadata.
2. **Content priority:** Most important user data and tasks appear first without being pushed down by decorative chrome.
3. **Page composition:** Balanced spatial structure, clear reading path, and purposeful negative space.
4. **Typography hierarchy:** Consistent scale, weight contrast, readable line lengths (`45–75` characters for prose), and legible line-height.
5. **Spacing rhythm:** Predictable spacing steps with tighter spacing inside groups than between groups.
6. **Alignment:** Shared vertical and horizontal edges across labels, inputs, metrics, and table columns.
7. **Content density:** Density matches domain and user expertise (neither cramped walls of data nor bloated, padded emptiness).
8. **Color relationships:** Cohesive semantic palette where accent color signals priority and status cues never rely on color alone.
9. **Surface hierarchy:** Clear background-to-foreground layering (canvas, elevated panels, overlays) via subtle contrast or borders rather than heavy nesting.
10. **Component consistency:** Unified variants, sizing, states, and interaction cues across peer controls.
11. **Action prominence:** One unambiguous primary action per context, clearly separated from secondary, tertiary, and destructive actions.
12. **Visual grouping:** Proximity, alignment, and restrained boundaries bind related controls and metrics without border clutter.
13. **Responsiveness:** Purposeful composition adaptation from `320px` mobile to `1920px` desktop (never compressed desktop layouts).
14. **Empty and overloaded states:** Intentional layout for zero-data states and graceful wrapping/truncation/scrolling under long labels or high record counts.
15. **Accessibility and readability:** WCAG 2.2 AA text/UI contrast (`>= 4.5:1` / `>= 3:1`), visible focus indicators, and readable scaling at `200%` zoom.

### 5.2 Default Visual Direction Constraints (Overrideable with Justification)
Preserve these project defaults unless `DESIGN.md` or domain requirements justify an explicit exception:
- Avoid arbitrary gradients and rainbow color treatments.
- Avoid decorative blobs and meaningless illustrations.
- Avoid excessive glass effects, shadows, and rounded containers.
- Avoid unnecessary card-based layouts where whitespace, alignment, or lists/tables communicate structure more cleanly.
- Avoid oversized hero sections that push primary utility below the fold.
- Avoid decorative animation that adds latency or distraction.
- Avoid emoji as interface icons (use a consistent icon set with accessible text/labels).
- Avoid arbitrary colors and spacing values; prefer semantic design tokens.
- Prefer clear typography and purposeful composition over surface ornament.
- Respect `prefers-reduced-motion` preferences on all non-essential motion.

> **Exception Rule:** These are defaults, not universal laws. A justified, project-specific exception (for example, an expressive brand showcase or domain-required visualization) is acceptable when hierarchy, contrast, and usability remain intact.

### 5.3 Concrete Visual Critique Checklist (No Arbitrary Scores)
Inspect rendered layouts for concrete, fixable visual defects rather than generating arbitrary numeric scores (such as "Visual score: 8.5/10") to imply false precision:
- **Hidden primary action:** The primary CTA sits below the fold, blends into muted controls, or is visually drowned out.
- **Buried core information:** Key data or controls sit beneath decorative banners, oversized headers, or filler copy.
- **Card fragmentation:** Repeated card wrappers break related items into noisy boxes instead of scannable rows, lists, or tables.
- **Unscannable table columns:** Misaligned numbers/dates, cramped columns, missing header hierarchy, or clipped cell values.
- **Inconsistent text hierarchy:** Competing heading sizes, arbitrary weights, or body copy larger/louder than section headers.
- **Purposeless empty space:** Large dead gaps caused by mismatched grid spans or oversized containers with sparse content.
- **Overloaded density:** Unchunked walls of controls, badges, and metrics with no visual entry point.
- **Competing controls:** Multiple primary-styled buttons or saturated badges fighting for attention in one viewport.
- **Compressed desktop on mobile:** Shrunk multi-column grids, squished sidebars, or horizontal overflow at `320px`–`430px`.

### 5.4 Render–Inspect–Refine Loop (Proportional to Change)
For significant visual changes (new pages, dashboards, restyling, responsive refactors), execute this 10-step loop—and skip elaborate review for trivial copy or single-token adjustments:
1. **Implement** the interface using semantic tokens and shared primitives.
2. **Run** the application in a local/dev environment.
3. **Render** the relevant page, theme, breakpoints (`320px`–`1920px`), and key interactive states.
4. **Inspect** the actual rendered output visually and via DOM/layout checks.
5. **Compare** the rendered result against the intended hierarchy, composition, and `DESIGN.md` direction.
6. **Identify** significant visual defects using the Visual Critique checklist above.
7. **Prioritize** defects by user impact (`Critical`/`High` usability & hierarchy blockers before minor polish).
8. **Refine** the implementation to fix prioritized defects.
9. **Render again** to confirm the defects are resolved without introducing regressions.
10. **Verify** that the refinement did not break functional flows, keyboard navigation, contrast, or tests.

### Procedure A: Grouping and Spacing Ratio Check
1. Inspect every label-input pair, heading-body pair, and card/section boundary.
2. Verify **proximity asymmetry**: gap between a label and its own input must be clearly smaller than gap to the next input; gap between a heading and its own section must be smaller than gap above the heading.
3. Prefer whitespace and alignment over nested boxes/cards: add a border or surface card only when proximity and alignment alone cannot separate complex mixed groups.

### Procedure B: Focal Point and Preattentive Audit
1. Identify the single primary action or insight per screen/section.
2. Count high-emphasis visual signals (saturated accent fills, large bold headings, badges, shadows, icons). If more than 1 to 2 distinct focal elements compete in the same viewport fold, demote secondary elements to muted/outline/text hierarchy.
3. On dashboards or charts, check whether key status changes use position/length/luminance rather than hard-to-compare pie slices or rainbow hues.

### Procedure C: Figure-Ground & Overlay Check
1. For every modal, dropdown, popover, or sticky header scrolling over page content, confirm clear figure-ground separation (backdrop scrim, distinct surface tone, crisp border/elevation) plus `>= 3:1` boundary contrast (`1.4.11`).

## 6. Application Scenarios
- **Form layout:** Tight vertical spacing (`4-8px` equivalent) between label, field, and field hint, with wider separation (`16-24px` equivalent) between distinct fields, prevents misattributing a hint to the wrong input.
- **Status badge discipline:** Use neutral styling for routine metadata tags, reserving saturated semantic colors strictly for actionable warnings, errors, or live state changes.
- **Data dashboard:** Align metric labels and values consistently on a baseline grid, highlight only out-of-threshold anomalies preattentively, and avoid decorative 3D or multi-color gradients.

## 7. Common Failures
- Equal spacing everywhere (label equidistant from preceding and following inputs).
- Card-inside-card nesting ("divitis" / border soup) that fragments hierarchy instead of using whitespace and alignment.
- Applying accent color to every heading, icon, badge, and link, destroying focal priority.
- Using rainbow palettes or red-vs-green indicators without text/icon/shape differentiation.
- Weak overlay separation where dropdown menus or modals lack borders/contrast against identical underlying white/dark surfaces.

## 8. Implementation-Independent Requirements
- Spatial proximity and alignment must reflect logical ownership across all screen sizes (tight internal grouping, wider external separation).
- Every screen must establish an unambiguous visual hierarchy (at least primary, secondary, and metadata tiers) without relying on decorative chrome.
- Foreground overlays must separate cleanly from background layers.
- All color-coded states, links, and data series must remain distinguishable in grayscale or color-vision deficiency simulations via redundant cues.

## 9. Verification Guidance
Explicitly distinguish the four verification modes in every visual review and never claim browser or visual inspection occurred when only source code was read:
1. **Source-code inspection:** Reviewing HTML/CSS/component tokens, breakpoints, and semantics in files (cannot prove rendered alignment, overlap, or visual hierarchy).
2. **Static screenshot inspection:** Inspecting captured desktop/mobile images of a rendered view (reveals composition, hierarchy, spacing, clipping, and visual competition, but not hover/focus/keyboard/async behavior).
3. **Browser interaction testing:** Exercising controls, states, focus rings, viewports, and console/network checks in a live browser DOM.
4. **Actual runtime verification:** Full end-to-end verification against a running application covering visual rendering, interactive flows, state transitions, errors, and tests.

- **Squint / blur check:** Inspect rendered views at reduced visual acuity or grayscale to verify focal hierarchy and non-color state distinguishability.
- **Contrast & boundary check:** Measure foreground/background text ratios (`>= 4.5:1`) and control/overlay boundary contrast (`>= 3:1`) across every theme.
- **Alignment & spacing inspection:** Check that related labels, hints, and errors sit visibly closer to their own control than to neighboring controls across desktop and mobile reflow.

## 10. Limitations
- Gestalt cues compete when multiple grouping mechanisms conflict (for example, enclosure vs. proximity); visual inspection of the rendered layout is required.
- Cultural reading direction (LTR vs. RTL) reverses expected horizontal scanning flow and must be respected in internationalized products.

## 11. Related References
- [../authority-and-precedence.md](../authority-and-precedence.md)
- [../accessibility/wcag-22-requirements.md](../accessibility/wcag-22-requirements.md)
- [../usability/nng-ia-navigation-and-data-heavy-uis.md](../usability/nng-ia-navigation-and-data-heavy-uis.md)
- [../platforms/apple-hig.md](../platforms/apple-hig.md)

## 12. Licensing and Attribution Notes
- Grounded in Wagemans et al. (2012, *Psychological Bulletin*, accessed via NIH PMC Open Access `PMC3482144`) and Nielsen Norman Group articles (summarized with attribution per NN/g Terms and Conditions).
- No verbatim copyrighted figures or prose reproduced.
