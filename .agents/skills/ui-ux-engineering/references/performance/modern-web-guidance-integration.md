# Google Modern Web Guidance: Integration Strategy

## 1. Scope
Defines the clean integration and delegation contract between the UI/UX Engineering system and Google's independently maintained **Modern Web Guidance** specialist skill and CLI (`GoogleChrome/modern-web-guidance`).

This document governs **when and how to consult** Modern Web Guidance, how to combine its platform recommendations with UX requirements, and how to proceed when it is unavailable. It intentionally **does not duplicate** Modern Web Guidance's 206 guides or 269 web-platform features.

## 2. Original Source Identity
- **Author / Publisher:** Google Chrome, Microsoft Edge, Mozilla Firefox, MDN teams, and web development community
- **Repository:** `https://github.com/GoogleChrome/modern-web-guidance`
- **Documentation:** `https://developer.chrome.com/docs/modern-web-guidance`

## 3. Authority Classification
- **Tier 4 (Specialist Web-Platform Implementation Guidance, `[Delegated]`):** Authoritative source for modern HTML, CSS, DOM, browser-compatibility Baseline metadata, and client-side Web API execution details.
- Subordinate to Tier 1 (WCAG 2.2 normative conformance) and Tier 2 (functional/honesty gates), and complementary to Tier 3 UX reasoning (Modern Web Guidance tells the agent *how* to implement a web mechanism cleanly; UX reasoning decides *whether* and *where* the user needs that mechanism).

## 4. Key Concepts
- **Delegation over duplication:** Web platform APIs (popover, `<dialog>`, anchor positioning, container queries, view transitions, `:user-invalid`, fetch priority, Core Web Vitals optimizations) evolve rapidly. Keeping Modern Web Guidance independent ensures fresh Baseline compatibility data and avoids bloating core UX skill context.
- **Discovery-first execution:** Never hardcode an assumption that `modern-web-guidance` is installed or reachable. Discover its presence in available skills/tools at runtime before invoking it.
- **Vanilla web-platform outputs:** Modern Web Guidance returns framework-agnostic HTML/CSS/JS best practices plus Baseline browser support thresholds (`Widely available` vs. `Newly available` requiring fallbacks).

## 5. Integration Contract

### 5.1 Responsibility
- Provide authoritative, up-to-date, framework-agnostic HTML, CSS, DOM, and client-side Web API implementation guidance along with Baseline browser-support status and required fallbacks.
- Prevent brittle custom JS polyfills or obsolete CSS/DOM patterns when native Baseline mechanisms exist (`<dialog>`, `popover`, anchor positioning, container queries, `:user-invalid`, `scrollbar-gutter`, `content-visibility`, fetch priority).

### 5.2 Activation Conditions
1. **Activate** whenever a task builds, refactors, audits, or fixes **web** HTML, CSS layout/animation, client-side DOM/JS behaviors, forms, dialogs/popovers, tables, dark mode, or Core Web Vitals (`LCP`, `INP`, `CLS`).
2. **Skip** when the task is pure backend (SQL, ORMs, API routes), CI/CD/Docker/infra, pure UX copywriting/strategy with no web code, or native non-web platforms.

### 5.3 Discovery Procedure
1. Check the environment's available skills list for `modern-web-guidance`.
2. If present, read its `SKILL.md` first to confirm current CLI syntax, query rules, and disclosure requirements.
3. Never assume `modern-web-guidance` is installed or network-reachable.

### 5.4 Required Inputs
Frame queries as **2 to 5 word generic web-platform capability descriptions** (`<verb> + <UI/platform object>`), omitting framework names (`React`, `Vue`, `Tailwind`) and app nouns:
- *Dialogs & overlays:* `"light dismiss dialog"`, `"confirmation modal dialog"`, `"anchor positioning popover"`
- *Layout & responsiveness:* `"responsive data table"`, `"container query card"`, `"stable scrollbar gutter"`, `"view transition route"`
- *Forms & input:* `"form validation styling"`, `"date picker input"`, `"custom select styling"`, `"passkey authentication"`
- *Performance & stability:* `"hero image fetch priority"`, `"prevent layout shift"`, `"optimize interaction latency"`, `"content visibility rendering"`
- *Broad legacy audits only:* Use `legacy-scan` **only** when explicitly performing an open-ended codebase modernization sweep, never on targeted feature edits.
- Pass project `browser_targets` from config if defined.

### 5.5 Expected Outputs
1. From `search "<query>"`: candidate list of `[{ id, description }]`.
2. From `retrieve "<id>"`: full guide covering:
   - Recommended native HTML/CSS/JS mechanism (for example, `popover`, `<dialog>.showModal()`, CSS `@starting-style`, `:user-invalid`).
   - Non-obvious overrides, accessibility pitfalls, and CSS scoping gotchas.
   - Baseline browser support status and required fallback code when not Baseline Widely Available (unless the project defines a custom browser support policy).

### 5.6 How to Use Its Results
1. **UX & IA own the "what" and "why":** Decide user flow, progressive disclosure, visual hierarchy, and error semantics using Tier 1–3 UX references first.
2. **Modern Web Guidance owns the web "how":** Consult it to choose the cleanest native HTML/CSS/JS mechanism for that UX design instead of inventing brittle JS workarounds or heavy dependencies.
3. **Cross-check against Tier 1 & Tier 2:** Verify the retrieved web mechanism satisfies WCAG 2.2 AA (focus restoration, `Escape` close, `4.5:1` contrast, `>= 24px`/`44px` targets, `prefers-reduced-motion`) and adapts cleanly to the project's existing stack without imposing unrequested libraries.
4. **Follow its disclosure rule:** When retrieved guides shape code changes, credit applied guide IDs accurately without inventing quotes or unverified IDs.

### 5.7 Failure or Unavailability Behavior
If `modern-web-guidance` is not installed, disabled, or blocked by offline/network restrictions:
1. Retry offline cache (`--offline`) only if appropriate and permitted by the skill instructions; never bypass sandbox/network rules.
2. Do **not** fail or stall an executable UI/UX engineering task.
3. Fall back to core implementation-independent requirements (`references/accessibility/`, `references/responsive/`, `references/performance/interaction-latency-and-perceived-performance.md`) and well-established Baseline HTML/CSS/ARIA patterns already verified in the project stack.
4. Explicitly record in the final report that `modern-web-guidance` lookup could not be executed (unavailable or offline), rather than claiming specialist compliance.

### 5.8 Overlap and Ownership Boundaries
- **`ui-ux-engineering` owns:** Product/user discovery, IA, visual direction, UX heuristics, Tier 1–2 acceptance gates, and final verdict.
- **`modern-web-guidance` owns:** Up-to-date web-platform API selection, CSS/DOM implementation patterns, and Baseline browser compatibility data.
- **Boundary rule:** `ui-ux-engineering` never copies Modern Web Guidance's 206 guides locally, and Modern Web Guidance's web-platform mechanisms never override Tier 1 WCAG 2.2 AA or Tier 2 functional integrity gates.

## 6. Application Scenarios
- **Implementing an accessible confirmation dialog:** UX decides whether confirmation vs. Undo fits risk (`nng-heuristics-and-workflows.md`); APG specifies modal focus trap and `Escape` (`wai-aria-apg-patterns.md`); `modern-web-guidance` supplies current native `<dialog>`/`showModal()` CSS/focus/fallback details.
- **Fixing CLS on a marketing or dashboard page:** UX identifies dynamic slots needing reservation; `modern-web-guidance` supplies current `aspect-ratio`, `scrollbar-gutter`, and media loading best practices.
- **Restricted offline CI/sandbox environment:** Skill unavailable -> proceed using local `references/` + native semantic baseline, and report `modern-web-guidance: skipped (unavailable)` honestly.

## 7. Common Failures
- Copying `modern-web-guidance`'s 206 guides locally, causing stale browser-support drift and context bloat.
- Querying with framework noise (`"React Tailwind modal close click outside"`) instead of generic capability queries (`"light dismiss dialog"`).
- Blindly using a `Newly available` CSS/HTML feature without applying the guide's required fallback or checking project browser targets.
- Claiming `modern-web-guidance` compliance in the final summary when the tool was never executed or failed due to offline blocks.

## 8. Implementation-Independent Requirements
- Separate UX/IA decisions (technology-neutral) from web-platform implementation lookups (delegated to `modern-web-guidance` when targeting web UI).
- Always apply Baseline-appropriate fallbacks or honor explicit project browser-support targets.
- Never silently fail or falsely report specialist tool verification when the specialist skill is absent.

## 9. Verification Guidance
- Confirm `modern-web-guidance` was queried *before* writing custom polyfills or complex JS UI widgets when available on web tasks.
- Verify any retrieved guide rules and fallbacks were tested in a live browser target matching project support expectations.
- Audit the final delivery report to ensure cited guide IDs match actual executed tool outputs (zero fabricated IDs or quotes).

## 10. Limitations
- Applies strictly to web-platform frontend tasks (HTML/CSS/client JS); inapplicable to native iOS/macOS/Android or backend-only tasks.
- Requires outbound npm/network access unless locally cached, and prompts/permission rules may restrict CLI execution in locked environments.

## 11. Related References
- [interaction-latency-and-perceived-performance.md](interaction-latency-and-perceived-performance.md)
- [../authority-and-precedence.md](../authority-and-precedence.md)
- [../accessibility/wai-aria-apg-patterns.md](../accessibility/wai-aria-apg-patterns.md)
- [../responsive/responsive-ergonomics-and-reflow.md](../responsive/responsive-ergonomics-and-reflow.md)

## 12. Licensing and Attribution Notes
- Google Modern Web Guidance is licensed under the **Apache License 2.0** (`https://github.com/GoogleChrome/modern-web-guidance/blob/main/LICENSE`).
- Per project policy, no guide corpus from `modern-web-guidance` is reproduced here; this file documents an original delegation contract only.
