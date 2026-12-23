# Responsive Behavior, Reflow, and Motor Ergonomics

## 1. Scope
Covers evidence-based responsive design, input-modality adaptation, component-specific responsive strategies, risk-based verification, motor ergonomics, and layout stability across viewport sizes and pointer types:
- Fitts's Law and target sizing ergonomics
- Human fingertip biomechanics and mobile thumb-reach zones
- Intrinsic and container-aware layout adaptation
- Pointer, hover, orientation, virtual keyboard, and zoom adaptation
- Component-differentiated strategies (reflow, controlled scroll, collapse, transform, structurally unchanged)
- Reflow, zoom, text enlargement, translation expansion, and layout-shift prevention

## 2. Original Source Identity
- **Fitts, Paul M. (1954):** *The information capacity of the human motor system in controlling the amplitude of movement*, *Journal of Experimental Psychology*, 47(6), 381-391
- **Dandekar, Kiran; Raju, Balasundar I.; Srinivasan, Mandayam A. (2003):** *3-D finite-element models of human and monkey fingertips to investigate the mechanics of tactile sense*, *Journal of Biomechanical Engineering* (MIT Touch Lab biomechanical fingertip width ~8-10 mm)
- **Hoober, Steven (2013-2017):** *How Do Users Really Hold Mobile Devices?* / Mobile Thumb-Zone Field Observations
- **W3C CSS Working Group:**
  - *Media Queries Level 4* (`https://www.w3.org/TR/mediaqueries-4/`): `pointer`, `any-pointer`, `hover`, `any-hover`
  - *Media Queries Level 5* (`https://www.w3.org/TR/mediaqueries-5/`): `prefers-reduced-motion`, `prefers-color-scheme`, `prefers-contrast`
  - *CSS Containment Module Level 3* (`https://www.w3.org/TR/css-contain-3/`): container size queries
- **W3C WCAG 2.2:** `1.3.4 Orientation`, `1.4.4 Resize Text`, `1.4.10 Reflow`, `1.4.12 Text Spacing`, `2.4.11 Focus Not Obscured (Minimum)`, `2.5.8 Target Size (Minimum)`, `2.5.5 Target Size (Enhanced)` (`https://www.w3.org/TR/WCAG22/`)

## 3. Authority Classification
- **Tier 1 (`[Normative]`):** WCAG 2.2 `1.3.4` (orientation unless essential), `1.4.4` (200% text resize), `1.4.10` (320 CSS px / 256 CSS px reflow with 2D layout exception), `1.4.12` (text spacing), `2.4.11` (focus not entirely obscured), and `2.5.8` (24x24 CSS px target minimum with its 5 exceptions).
- **Tier 3 (`[Recommendation]`):** Fitts's Law, fingertip/thumb ergonomics (`44x44` device-independent px target baseline / `2.5.5` AAA), W3C CSS Media Queries 4/5 and Container Queries architectural patterns.

## 4. Key Concepts

### 4.1 Fitts's Law and Motor Error Prevention
- Movement time to acquire a target grows logarithmically with distance-to-target relative to target width (`T = a + b log2(2D/W)`).
- Small, tightly packed targets cause frequent mis-taps and slower completion, especially for touch, trackpad, aging, or motor-impaired users.
- Screen edges and corners act as "infinite" targets for mouse pointers, whereas touch screens lack physical pointer-stopping edges and require larger hit areas plus clear inter-target spacing.

### 4.2 Touch Biomechanics and Mobile Reachability (Dandekar et al.; Hoober)
- Human fingertip contact pads average roughly 8 to 10 mm across (~44 to 48 device-independent px on typical displays). Targets smaller than ~44x44 CSS px force precision aiming and increase adjacent-target errors on touchscreens.
- Mobile one-handed reachability (Hoober): users frequently shift grip, with the lower/center arc easiest to tap by thumb and top corners requiring two-handed reach or grip adjustment. Place frequent primary actions and bottom navigation within comfortable lower reach on mobile views while keeping destructive actions out of accidental thumb-rest zones.

### 4.3 Input-Modality Adaptation (W3C Media Queries 4 & 5)
- Do **not** assume "small screen = touch" and "large screen = mouse": tablets, touch laptops, and TVs mix screen size and input accuracy.
- Adapt target hit areas and hover behavior using capability queries (`pointer: coarse` vs. `pointer: fine`, `hover: hover` vs. `hover: none`) alongside viewport/container dimensions.
- Never trap essential information or controls inside hover-only interactions (`hover: none` touch devices cannot hover).

### 4.4 Intrinsic & Component-Level Responsiveness (`css-contain-3`)
- Adapt reusable components to their **container** dimensions rather than hardcoding page-level device breakpoints (`iPhone`, `iPad`, `Desktop`).
- Let grids and flex tracks wrap intrinsically with sensible minimum readable track widths rather than squishing text into 1-word columns or clipping cards off-screen.

### 4.5 Component-Differentiated Responsive Strategies (Do Not Force One Pattern)
Do not force all components into identical responsive behavior: a data table, navigation bar, and complex form solve different layout and comprehension problems. Choose one of five explicit strategies per component while keeping WCAG `1.4.10` / `1.3.4` / `2.5.8` rules and exceptions intact:

| Strategy | When to Use | Examples & Guardrails |
|---|---|---|
| **Reflow** | Linear prose, forms, filters, settings, and multi-column card layouts whose items remain independent when stacked. | Wrap or stack to single column at narrow widths (`320px`) or `400%` zoom without losing label-to-input proximity or horizontal alignment (`1.4.10`). |
| **Scroll within a controlled region** | Content requiring two-dimensional layout for usage or meaning (`1.4.10` 2D exception) where stacking destroys column-by-column comparison or spatial context. | Wide multi-column data tables, code blocks, calendars, maps, and canvases: isolate horizontal scrolling inside a clearly bounded container with visible scroll affordance and sticky key column if useful—never let the whole page overflow horizontally. |
| **Collapse** | Secondary chrome or high-count controls that crowd primary tasks on narrow or short viewports. | Collapse secondary nav links into a labelled menu/drawer, secondary table columns into expandable row details, or secondary filters behind an "Advanced filters" disclosure showing active hidden filter counts. Never hide primary actions or required validation fields behind opaque collapses. |
| **Transform into another presentation** | Components whose desktop layout becomes unusable even when scrolled or collapsed. | Transform horizontal multi-tab strips into an accordion or native `<select>` on narrow screens, or transform simple non-comparative list tables into structured key-value cards only when side-by-side column comparison is unnecessary. |
| **Remain structurally unchanged** | Compact toolbars, status strips, or essential 2D grids/canvases where altering geometry breaks comprehension or muscle memory. | Keep single-row compact controls or essential spatial layouts intact when they already fit cleanly without overflow, satisfy `2.5.8` (`>= 24x24` CSS px or spacing exception), and honor `1.3.4` / `1.4.10` exceptions. |

### 4.6 Layout Stability Under Reflow, Virtual Keyboards, and Dynamic States
- Reserve deterministic space for late-loading media (`width`/`height` or aspect ratio), dynamic validation hints, async banners, and persistent scrollbar gutters so reflow and state changes never cause horizontal overflow or sudden vertical jumps.
- Account for **virtual keyboards** and **short landscape viewports**: when on-screen keyboards shrink visual viewport height, fixed footers or sticky toolbars must not trap or hide focused inputs (`2.4.11`), and dialogs/drawers must stay scrollable within viewport bounds (`max-height` + internal scroll).

## 5. Agent Decision Procedures

### Procedure A: Viewport Matrix vs. Risk-Based Responsive Testing
Preserving a viewport matrix (`320px`, `375px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px`) helps catch breakpoint regressions, **but viewport width coverage alone is not proof of responsive quality**. Execute risk-based checks across all applicable layout and interaction risks:
1. **Narrow mobile layouts (`320px`–`430px`):** Verify zero whole-page horizontal overflow, readable prose, and usable navigation/actions.
2. **Small desktop windows & short heights:** Test split-screen desktop (`640px`–`1024px`) and short heights (`<= 600px` and `256px` horizontal reflow check) for header crowding and clipped modals/sticky bars.
3. **Orientation (`portrait` and `landscape`):** Rotate viewports; verify no forced orientation lock unless essential (`1.3.4`) and no landscape overlap from fixed headers/footers.
4. **Browser zoom (`400%` at `1280px`):** Confirm `1.4.10` reflow (`320` CSS px equivalent) works without 2D scrolling outside exempt 2D containers.
5. **Text enlargement (`200%`) & text spacing (`1.4.12`):** Scale text to `200%` (`1.4.4`) and expand spacing; verify buttons, badges, nav items, and form errors do not clip or overlap.
6. **Long translated content & unbreakable strings:** Test 30%–50% longer labels (translation expansion), long emails, URLs, and IDs for graceful wrapping/truncation without breaking containers.
7. **Virtual keyboards & visual viewport shrink:** Verify focused form fields and submit actions remain reachable and unobscured (`2.4.11`) when viewport height shrinks dramatically.
8. **Tables & data-heavy interfaces:** Verify intentional strategy (bounded horizontal scroll, prioritized columns, or row-detail collapse) preserves comparison without whole-page scroll.
9. **Dialogs & overlays:** Verify modal/drawer sizing, internal vertical scrolling on short screens, `Escape` dismissal, and unobstructed close buttons.
10. **Touch & keyboard interactions:** Verify `>= 24x24` CSS px minimum (`2.5.8` AA with its 5 exceptions) everywhere, `>= 44x44` dip (`[Recommendation]`) for primary/coarse-pointer controls (`>= 8px` gap between adjacent destructive/commit actions), zero hover-only traps, and unobstructed keyboard focus (`2.4.11`).

### Procedure B: Dynamic State Stability Check
1. Trigger validation errors, loading skeletons, empty states, and toast alerts across desktop, narrow mobile, and zoomed views.
2. Confirm scrollbar appearance/disappearance and dynamic inline messages do not shift surrounding controls horizontally or jolt user taps.

## 6. Application Scenarios
- **Compact desktop toolbar vs. mobile touch bar:** Use `pointer: coarse` or narrow-viewport adaptation to expand button padding to `>= 44x44` CSS px on touch devices while preserving compact high-density spacing for precision mouse workflows (never shrinking below `24x24` CSS px unless a `2.5.8` exception applies).
- **Wide data table on `375px` mobile:** Apply **scroll within a controlled region** (`overflow-x: auto` wrapper with scroll affordance and sticky key column) so page header, filters, and primary CTA remain anchored to viewport width while preserving WCAG `1.4.10` 2D table semantics.
- **Navigation bar vs. complex form:** Collapse secondary nav links into a labelled disclosure menu on narrow widths, while letting the complex multi-column form **reflow** cleanly into a single column with preserved field labels and reachable submit/cancel controls above virtual keyboards.

## 7. Common Failures
- Relying on fixed pixel widths (`width: 600px`) that overflow `320px`-`375px` mobile viewports, or switching a `flex-direction: row` container with `align-items: flex-start` to `flex-direction: column` (or using CSS Grid `1fr` instead of `minmax(0, 1fr)`) without `min-width: 0` and `align-items: stretch` / `width: 100%`, causing wide tables or inputs to overflow `320px`.
- Treating a list of passing viewport screenshots (`320px`, `768px`, `1440px`) as proof of responsiveness while failing `200%` text scaling, landscape short-height dialogs, virtual keyboards, or long translated labels.
- Forcing dense comparison tables into multi-line mobile cards on desktop or stripping essential comparison columns.
- Hiding edit/delete buttons behind desktop `:hover` on table rows, making them unreachable on touch devices and keyboards.
- Placing "Cancel" and "Delete" `24px` buttons touching edge-to-edge in a mobile header or modal footer.
- Locking screen orientation (`portrait` only) without an essential reason (`1.3.4` failure).
- Triggering horizontal layout jitter when modals lock body scroll and remove scrollbar width.

## 8. Implementation-Independent Requirements
- Every screen must adapt cleanly from `320` CSS px width upward (`1.4.10`) without whole-page horizontal overflow, overlapping elements, or clipped text—preserving WCAG `1.4.10` exceptions for inherently 2D content inside bounded scroll containers.
- Support both portrait and landscape orientations (`1.3.4`), `200%` text enlargement (`1.4.4`), `400%` browser zoom, long translated strings, and shrunk visual viewports (virtual keyboards / short desktop windows).
- Choose component-appropriate responsive strategies (**reflow**, **scroll within a controlled region**, **collapse**, **transform**, or **remain structurally unchanged**) rather than forcing uniform behavior across tables, navigation, and forms.
- Satisfy `24x24` CSS px (`2.5.8` AA, with its 5 exceptions) everywhere, and target `>= 44x44` dip (`[Recommendation]`) for primary/touch controls without hover-only triggers.
- Preserve layout stability across scrollbar transitions and dynamic loading/validation/modal states.

## 9. Verification Guidance
- **Risk-based responsive matrix:** Test `320px`, `375px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px` **plus** orientation rotation, short-height landscape/small-desktop windows, `400%` zoom, `200%` text scaling, long translated labels, virtual-keyboard viewport height, open dialogs, and table horizontal scroll containment across empty, populated, loading, and error states.
- **Touch & keyboard target audit:** Inspect computed bounding boxes and inter-target gaps of interactive controls (`2.5.8` AA vs. `44x44` recommendation), non-hover operability, and unobscured keyboard focus (`2.4.11`).
- **Layout-shift check:** Open/close modals, trigger form validation errors, and load async content while watching for horizontal page shift or sudden vertical displacement.

## 10. Limitations
- Viewport emulation in headless browsers cannot fully replicate physical thumb posture, hardware notch/cutout geometry, or real OS virtual-keyboard insets across every mobile device; validate high-stakes mobile flows on physical devices or device emulators when available.
- Data tables and rich canvases legitimately require bounded 2D scrolling per WCAG `1.4.10`, so verification must distinguish intentional container scroll from broken page overflow.

## 11. Related References
- [../accessibility/wcag-22-requirements.md](../accessibility/wcag-22-requirements.md)
- [../platforms/apple-hig.md](../platforms/apple-hig.md)
- [../performance/modern-web-guidance-integration.md](../performance/modern-web-guidance-integration.md)
- [../usability/nng-ia-navigation-and-data-heavy-uis.md](../usability/nng-ia-navigation-and-data-heavy-uis.md)

## 12. Licensing and Attribution Notes
- Grounded in W3C *Media Queries Level 4/5* and *CSS Containment Level 3* (W3C Document License: `https://www.w3.org/copyright/document-license-2023/`), WCAG 2.2 (`https://www.w3.org/TR/WCAG22/`), and peer-reviewed motor-ergonomics literature (Fitts 1954; Dandekar et al. 2003; Hoober field observations) summarized cleanly with attribution.
