# Interaction Latency, Human Response Thresholds, and Perceived Performance

## 1. Scope
Covers evidence-based human perception of system latency, user-centric performance thresholds, and implementation-independent rules for perceived speed and layout stability:
- Classic HCI response-time limits (0.1s, 1.0s, 10s)
- User-centric RAIL model and Interaction to Next Paint (INP) UX alignment
- Progressive rendering, skeleton/loading feedback, and main-thread responsiveness
- Honest measurement vs. unmeasured performance claims

## 2. Original Source Identity
- **Miller, Robert B. (1968):** *Response time in man-computer conversational transactions*, *AFIPS Fall Joint Computer Conference*, 267-277
- **Nielsen, Jakob (1993, updated 2024-01-31):** *Response Times: The 3 Important Limits*, Nielsen Norman Group (NN/g), `https://www.nngroup.com/articles/response-times-3-important-limits/` (from *Usability Engineering*, 1993)
- **Google Chrome / web.dev:**
  - *Measure performance with the RAIL model* (`https://web.dev/articles/rail`)
  - *Interaction to Next Paint (INP)* (`https://web.dev/articles/inp`)

## 3. Authority Classification
- **Tier 3 (Empirical HCI & Web Performance Standards Guidance, `[Recommendation]`):** Human cognitive latency thresholds (Miller/Nielsen) and Google web.dev user-centric Core Web Vitals thresholds (`INP <= 200 ms`).
- Technical execution optimizations on web platforms delegate to [modern-web-guidance-integration.md](modern-web-guidance-integration.md).

## 4. Key Concepts

### 4.1 The Three Human Response-Time Limits (Miller 1968; Nielsen 1993)
Human perception of interface responsiveness rests on three stable psychological boundaries:
1. **0.1 seconds (`<= 100 ms`): Instantaneous / Direct Manipulation**
   - User perceives the reaction as immediate and directly caused by their physical input (button press, tab switch, toggle, hover, drag). No explicit loading indicator is needed.
2. **1.0 second (`100 ms - 1,000 ms`): Uninterrupted Flow of Thought**
   - User notices the delay, breaking the illusion of direct physical manipulation, yet maintains mental continuity without losing task focus. Beyond ~1.0s, subtle waiting feedback becomes helpful; if feedback appears too late, users double-click or think the control is broken.
3. **10 seconds (`> 10,000 ms`): Focused Attention Limit**
   - Beyond ~10 seconds, users lose task focus and want to switch context. Operations exceeding 1 to 2 seconds require explicit progress feedback, and operations approaching or exceeding 10 seconds require determinate progress, elapsed/remaining indicators, or non-blocking background execution with notification/cancel options.

### 4.2 RAIL and Interaction to Next Paint (INP)
- **RAIL (Response, Animation, Idle, Load):** Frames performance around human perception: `< 100 ms` input response, `16 ms` frame budget for smooth 60fps animation, `50 ms` idle chunks so user input is never blocked, and fast initial useful load.
- **INP (web.dev):** Measures real-world latency from user click, tap, or key press until the browser paints the next visual frame across the entire page lifecycle (because ~90% of user time happens after initial load):
  - **Good:** `<= 200 ms`
  - **Needs improvement:** `200 ms - 500 ms`
  - **Poor:** `> 500 ms` (noticeable lag / perceived broken UI).
- **UX link:** Even when an async network call takes 2 seconds, the **visual acknowledgement** (disabled/pending button state or immediate optimistic/skeleton transition) must paint within `< 100-200 ms` so the control never feels dead.

### 4.3 Perceived Performance & Layout Stability
- **Progressive content over blank blocking screens:** Render primary shell, navigation, and above-the-fold text immediately rather than blocking the entire app behind one full-screen spinner.
- **Do not overuse heavy skeletons for `< 300 ms` waits:** Flashing a skeleton for 150ms creates visual flicker worse than waiting briefly; reserve skeletons for structured multi-item regions taking noticeable network time, and keep skeleton geometry matched to final content to prevent layout shifts.
- **Honest measurement rule:** Field Core Web Vitals (`LCP`, `INP`, `CLS` at p75) come from real user telemetry, not synthetic coding intuition. Never report unmeasured Lighthouse or Web Vitals numbers as verified facts.

## 5. Agent Decision Procedures

### Procedure A: Interaction Feedback Budget Selection
For every interactive trigger, classify expected operation time and design matching feedback:
1. **Local UI state (`< 100 ms`):** Update visual state synchronously (tabs, accordion, dropdown open, filter toggle).
2. **Short async request (`0.2 s - 2.0 s`):** Paint immediate pending state (`< 100 ms` via disabled/busy indicator or subtle inline spinner) and prevent duplicate submission.
3. **Long operation (`> 2.0 s` to `10+ s`):** Show explicit progress messaging, allow cancellation or continued work elsewhere when safe, and preserve partial context on timeout/failure.

### Procedure B: Perceived Load & Stability Audit
1. Throttle network/CPU in browser DevTools during verification to observe real slow-network behavior.
2. Check whether the primary hero/content area paints cleanly without shifting downward when images, fonts, or async banners arrive.
3. Verify heavy client work (large table filtering, chart rendering, tree expansion) does not freeze typing or clicks for `> 200 ms`.

### Procedure C: Specialist Handoff for Web Optimization
When diagnosing concrete web-platform bottlenecks (hero image priority, render-blocking scripts, `content-visibility`, long-task yielding, layout-shift CSS), consult [modern-web-guidance-integration.md](modern-web-guidance-integration.md) rather than inventing ad-hoc hacks.

## 6. Application Scenarios
- **Submit button calling a payment/save API:** Button transitions immediately (`< 100 ms`) to a clear busy state ("Saving...") with duplicate-click lock, while form values remain visible.
- **Large dataset search/filter:** Debounce or yield cleanly so typing in the search input stays `< 100 ms` responsive even while results update asynchronously.
- **Image-heavy catalog or hero section:** Explicit aspect ratios/dimensions prevent content below from jumping downward as media streams in.

## 7. Common Failures
- Leaving a clicked button visually frozen for 600ms+ before showing any loading state (causes rage-clicks and duplicate submits).
- Flashing skeleton placeholders briefly for fast local/cached transitions, creating perceived flicker.
- Blocking the main thread with synchronous parsing or unchunked rendering of thousands of nodes, spiking INP above 500ms.
- Rendering late-arriving banners, alerts, or images without reserved space, jumping buttons right under the user's pointer/thumb.
- Claiming "fast performance" or inventing Lighthouse scores without actually measuring them.

## 8. Implementation-Independent Requirements
- Interactive controls must render immediate visual feedback well within human direct-manipulation perception (`<= 100-200 ms`), even when underlying network operations take longer.
- Operations exceeding ~1 second must provide clear ongoing progress feedback and protect against duplicate submissions; operations exceeding ~10 seconds must communicate ongoing progress and offer cancellation or non-blocking handling where feasible.
- Dynamic loading states, media, and async notifications must reserve layout space to avoid unexpected content shifts.
- Performance metrics must be reported only when actually measured, stating test conditions (lab vs. field, throttled vs. unthrottled).

## 9. Verification Guidance
- **Interactive latency check:** Click buttons, open menus, type in filters, and submit forms in a live runtime; inspect DevTools performance trace / INP diagnostics for main-thread blocks `> 200 ms`.
- **Slow-network simulation:** Test loading, empty, and timeout recovery under throttled network conditions (e.g., Slow 3G/4G).
- **Reporting honesty:** State explicitly whether checks used live local runtime, DevTools profiling, or were not measured.

## 10. Limitations
- Local lab testing measures developer hardware/throttling approximations, not real-user field p75 Core Web Vitals across diverse mobile CPUs and networks.
- Optimal debounce and skeleton delay thresholds vary by domain and must be tuned against actual API latency profiles.

## 11. Related References
- [modern-web-guidance-integration.md](modern-web-guidance-integration.md)
- [../usability/nng-heuristics-and-workflows.md](../usability/nng-heuristics-and-workflows.md)
- [../responsive/responsive-ergonomics-and-reflow.md](../responsive/responsive-ergonomics-and-reflow.md)
- [../authority-and-precedence.md](../authority-and-precedence.md)

## 12. Licensing and Attribution Notes
- Grounded in Miller (1968), Jakob Nielsen / NN/g *Response Times: The 3 Important Limits* (summarized with attribution per NN/g Terms and Conditions), and Google `web.dev` documentation (`RAIL` and `INP`, CC BY 4.0).
- Summarized in original wording with full attribution.
