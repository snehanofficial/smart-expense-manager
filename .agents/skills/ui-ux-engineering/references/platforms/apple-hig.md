# Apple Human Interface Guidelines (HIG): Transferable Principles vs. Platform Conventions

## 1. Scope
Organizes Apple Human Interface Guidelines across all 10 required domains:
1. Hierarchy
2. Layout
3. Typography
4. Colour
5. Navigation
6. Controls
7. Feedback
8. Motion
9. Accessibility
10. Platform conventions

Explicitly classifies every guideline as `[Transferable]`, `[Web-Adapted]`, or `[Apple-Specific]` so Apple OS conventions are never forced blindly onto non-Apple or web interfaces.

## 2. Original Source Identity
- **Apple Inc.:** *Human Interface Guidelines (HIG)*, Apple Developer Documentation (`https://developer.apple.com/design/human-interface-guidelines/`), inspected topics:
  - `layout`, `typography`, `color`, `toolbars`, `tab-bars`, `split-views`, `buttons`, `feedback`, `motion`, `accessibility`, `designing-for-ios`, `designing-for-macos`
- **Terms:** Apple Website Terms of Use (`https://www.apple.com/legal/internet-services/terms/site.html`)

## 3. Authority Classification
- **Tier 4 (Platform & Domain Design Guidance):**
  - `[Apple-Specific]` rules apply strictly when designing/building native iOS, iPadOS, macOS, watchOS, tvOS, or visionOS applications.
  - `[Transferable]` and `[Web-Adapted]` principles serve as high-craft `[Recommendation]` inputs for web and cross-platform UIs, subordinate to Tier 1 WCAG 2.2 normative standards and Tier 3 cross-platform usability conventions.

## 4. Key Concepts (Organized Across the 10 Domains)

### 4.1 Hierarchy
- `[Transferable]`: Order content so primary tasks and key information dominate the visual reading path (top-to-bottom, leading-to-trailing). Use clear placement, typographic weight, and spacing to communicate parent-child structure and group membership.
- `[Transferable]`: Defer secondary controls and detail layers via progressive disclosure so primary flows stay uncluttered.

### 4.2 Layout
- `[Transferable]`: Adapt layouts fluidly across window widths, aspect ratios, and split-screen multitasking without truncating primary content or breaking alignment.
- `[Transferable]`: Defer to user content; minimize decorative chrome that steals screen area from working content.
- `[Web-Adapted]` / `[Apple-Specific]`: Respect hardware safe areas (notches, rounded corners, home-indicator bars) via safe-area insets on mobile web or Apple safe-area layout guides natively.

### 4.3 Typography
- `[Transferable]`: Build typographic hierarchy from distinct semantic text styles (title, headline, body, caption) with legible line height and clear contrast rather than arbitrary ad-hoc font sizes.
- `[Web-Adapted]` vs. `[Apple-Specific]`: Support user-controlled text scaling without clipping (`rem`/relative sizing and zoom support on web; Dynamic Type and San Francisco / New York system text styles natively on Apple platforms).

### 4.4 Colour
- `[Transferable]`: Apply color purposefully to signal interactivity, state, and hierarchy while keeping content surfaces neutral and readable; never use color as the sole status indicator.
- `[Web-Adapted]` vs. `[Apple-Specific]`: Design dark mode as a deliberate calibrated color system (adjusting surface elevation and contrast, not blindly inverting colors) via semantic tokens (`prefers-color-scheme` on web; semantic system colors such as label/background tones on Apple platforms).

### 4.5 Navigation
- `[Transferable]`: Keep navigation predictable, reflect current location clearly, and match navigation structure to content hierarchy (flat peer categories vs. hierarchical master-detail drill-down).
- `[Apple-Specific]`: Use bottom Tab Bars for flat top-level navigation on iOS, Split Views for multi-column browsing on iPadOS/macOS, and native Navigation Bars / Window Toolbars per Apple OS conventions. **Do not** copy iOS bottom tab bars blindly onto desktop web apps or macOS menu bars onto mobile web.

### 4.6 Controls
- `[Transferable]`: Prefer standard, recognizable system/platform controls whose states (default, hover/highlight, focus, active, disabled) are immediately readable; keep touch targets `>= 44x44` points/device-independent px.
- `[Transferable]`: Clarify button action labels with concise verbs and give primary actions clear visual prominence over secondary or destructive actions.
- `[Apple-Specific]`: Use Apple platform button roles, native pickers, context menus, and SF Symbols only within Apple native ecosystems.

### 4.7 Feedback
- `[Transferable]`: Acknowledge every user interaction promptly; show ongoing loading progress rather than silent freezes; explain recoverable errors clearly without blaming the user; provide straightforward Undo/Redo for edits.
- `[Apple-Specific]`: Pair visual feedback with system haptics (`UIImpactFeedbackGenerator` / Taptic Engine) and native sound cues on supported Apple hardware.

### 4.8 Motion
- `[Transferable]`: Use motion exclusively to communicate spatial relationships, state transitions, and responsive feedback, never as gratuitous ornament.
- `[Web-Adapted]` vs. `[Apple-Specific]`: Respect reduced-motion accessibility settings (`prefers-reduced-motion` on web; Reduce Motion on Apple OS) by replacing large spatial animations with subtle cross-dissolves or instant state updates. Spring-physics curves are idiomatic on Apple platforms and optional when purposeful elsewhere.

### 4.9 Accessibility
- `[Transferable]`: Treat accessibility as a baseline design invariant: high contrast, keyboard/switch navigation, clear focus indication, text scaling, and unambiguous labels for screen readers.
- `[Apple-Specific]`: Support VoiceOver rotor/traits, Switch Control, Voice Control labels, and Apple accessibility display accommodations (Increase Contrast, Bold Text, Differentiate Without Color) using Apple accessibility APIs.

### 4.10 Platform Conventions
- `[Transferable]`: Honor the host platform's native input, scrolling, windowing, back-navigation, and shortcut conventions rather than forcing foreign OS idioms onto users.
- `[Apple-Specific]`: Integrate Apple-native hardware and OS features (Dynamic Island, Apple Pencil/Scribble, Digital Crown, macOS Menu Bar shortcuts) strictly inside native Apple apps.

## 5. Agent Decision Procedures

### Procedure A: Apple HIG Applicability Filter
Before applying any Apple HIG rule to a task, classify the target runtime:
1. **Target = Native Apple app (iOS/iPadOS/macOS):** Apply both `[Transferable]` principles and `[Apple-Specific]` OS conventions.
2. **Target = Web or Cross-Platform app:**
   - Adopt `[Transferable]` principles (hierarchy, restraint, 44px touch targets, dark-mode calibration, restrained modality, timely feedback).
   - Translate `[Web-Adapted]` concepts to web standards (`rem` scaling, `prefers-color-scheme`, `prefers-reduced-motion`, safe-area CSS `env()`).
   - **Reject** `[Apple-Specific]` chrome (simulated iOS swipe sheets/tab bars on desktop web, SF Symbols, Apple hardware metaphors) unless explicitly requested by a brand/platform contract.

### Procedure B: Modality Restraint Check
1. Whenever proposing a modal sheet or dialog, verify the task genuinely requires blocking parent context (focused creation/confirmation/critical decision).
2. If the user needs reference to parent data while working, prefer a non-modal split view, inline drawer, or dedicated route instead of a blocking modal.

## 6. Application Scenarios
- **Cross-platform responsive web app:** Adopts Apple HIG's `44x44` touch ergonomics, calibrated dark palette, clear typographic hierarchy, and reduced-motion discipline while preserving standard web `<nav>`, browser history, and native `<dialog>`/`<button>` behavior.
- **Native iOS/iPadOS client:** Uses iOS bottom Tab Bar for 3 to 5 flat peer views on compact widths, adapts to Split View sidebar on iPadOS, respects Dynamic Type, and uses semantic system colors.

## 7. Common Failures
- Imitating iOS visual chrome (fake status bars, bottom tab bars on desktop browsers, Apple-styled toggle switches where native web controls fit better) in standard desktop web applications.
- Implementing dark mode by mechanically inverting light-mode colors, causing harsh contrast or flat invisible elevation layers.
- Hardcoding fixed pixel text sizes that ignore user font-scale / Dynamic Type settings.
- Overusing modals for multi-page browsing or routine detail views where inline navigation belongs.

## 8. Implementation-Independent Requirements
- Explicitly tag platform-derived design decisions as `[Transferable]` vs. `[Platform-Specific]` so cross-platform web products do not inherit mismatched OS idioms.
- Support user-configured text scaling, reduced motion, and light/dark appearance preferences coherently across themes.
- Keep touch targets `>= 44x44` device-independent px on touch-capable views and restrain modal interruption to truly self-contained tasks.

## 9. Verification Guidance
- **Cross-platform idiom check:** Inspect navigation, dialogs, toggles, and scrolling physics in the live app to verify they feel natural on the target OS/browser rather than mimicking a mismatched platform.
- **Appearance & scaling check:** Toggle light/dark mode, reduced motion, and 200% / Dynamic Type text scaling and inspect every screen for clipping or contrast loss.

## 10. Limitations
- Apple HIG is authored for Apple's native software ecosystems; hardware-specific sections (visionOS spatial UI, watchOS Crown, tvOS Focus Engine) are intentionally outside web core scope.
- Apple HIG does not permit copying its proprietary prose, screenshots, or SF Symbols assets into third-party documentation.

## 11. Related References
- [../authority-and-precedence.md](../authority-and-precedence.md)
- [../accessibility/wcag-22-requirements.md](../accessibility/wcag-22-requirements.md)
- [../visual-design/perception-and-visual-hierarchy.md](../visual-design/perception-and-visual-hierarchy.md)
- [../responsive/responsive-ergonomics-and-reflow.md](../responsive/responsive-ergonomics-and-reflow.md)

## 12. Licensing and Attribution Notes
- Grounded in Apple Inc., *Human Interface Guidelines*, Apple Developer Documentation (`https://developer.apple.com/design/human-interface-guidelines/`), under Apple Website Terms of Use (`https://www.apple.com/legal/internet-services/terms/site.html`).
- Contains original summaries of design principles with explicit attribution; no Apple prose, icons, SF Symbols, or screenshots are reproduced.
