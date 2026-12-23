# Adaptable View

## 1. Pattern identity
- **Name:** Adaptable View `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/AdaptableView `[Source]`
- **Source completeness:** complete (0 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users have varying device constraints, visual abilities, and presentation preferences, and need an easy on-page way to adjust how content is displayed. `[Source]`

## 3. When to use
- Use when a meaningful share of users have technical constraints affecting presentation (such as mobile browsers, small screens, or monochrome displays). `[Source]`
- Use when users have accessibility needs (such as color-blindness or low vision) requiring adjusted contrast or text sizing. `[Source]`
- Use when users need to resize fonts without knowing how to use browser-level zoom or font settings. `[Source]`
- Use when offering a mobile or simplified view and users may want to switch to the full-featured desktop version (or vice versa). `[Source]`

## 4. When not to use
- Not stated in source. Avoid adding redundant view switches that clutter the UI when responsive design already adapts cleanly and no user-override benefit exists. `[Inferred]`

## 5. Solution overview
Provide an explicit, on-page manual control that lets users switch or alter the default page presentation (such as text size, contrast/theme, or mobile vs. full view) regardless of automatic user-agent detection, and persist their chosen preference across page reloads. `[Source]`

## 6. Rationale and user psychology
Even though browsers offer built-in font resizing and user stylesheets, many users lack the knowledge or willingness to configure them. `[Source]` An on-page control makes accessibility and layout adaptation effortless and prevents users from feeling trapped in a forced mobile or stripped-down view. `[Source]`

## 7. Anatomy and visual structure
- **View/style switcher control:** Accessible toggle, segmented control, or link group (for example, font size `A- / A+`, high-contrast toggle, or "Desktop / Mobile view" switch). `[Source]` `[Inferred]`
- **Persistence storage:** Cookie, local storage, or user profile setting retaining the selected mode across reloads. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. System optionally selects an initial view based on viewport or user agent. `[Source]`
2. User activates the on-page adaptable view control to change font size, theme, or view mode. `[Source]`
3. Page updates presentation immediately and saves the preference so subsequent page loads preserve it automatically. `[Source]`

## 9. Layout, spacing, and placement
- Place the control in a predictable, easy-to-find utility area (such as the top utility bar or footer for desktop/mobile switches). `[Inferred]`

## 10. Copy and microcopy guidelines
- Use unambiguous labels describing the target state (for example, "Switch to full site", "Increase text size", "High contrast"). `[Inferred]`

## 11. Responsive and mobile adaptation
- Ensure users on mobile devices can always access the full-featured view if desired, and that font-size or contrast adjustments do not break mobile layouts or cause horizontal overflow. `[Source]` `[Inferred]`

## 12. Accessibility and keyboard navigation
- Use semantic `<button>` elements with `aria-pressed` (for toggles) or `aria-checked` (for radio groups), ensuring the control itself remains legible and high-contrast in all modes. `[External standard]`
- Respect OS-level `prefers-color-scheme` and `prefers-contrast` defaults while allowing manual override. `[External standard]`
- **Keyboard & focus:** Implement Grid/List/Density switches as native `<button aria-pressed>` or `radiogroup` controls operable via `Enter`/`Space` (or arrows), keeping keyboard focus on the active toggle after layout reflow. `[External standard]`

## 13. Edge cases and error handling
- **Persistence failure:** Fall back gracefully to session state if cookies or `localStorage` are blocked. `[Inferred]`
- **Layout breakage at large text sizes:** Test that 200% text scaling does not clip labels or overlap controls. `[External standard]`

## 14. Performance and loading behavior
- Apply persisted view/theme classes before first paint (for example, via an inline `<head>` script or server cookie) to prevent a flash of unstyled or wrong-mode content. `[Inferred]`

## 15. Analytics and instrumentation
- Track manual view-switch events to see whether mobile users are rejecting the mobile view (indicating missing features) or using accessibility controls. `[Inferred]`

## 16. Security and privacy considerations
- Store purely presentational preferences in first-party cookies or `localStorage` without requiring account login or tracking identifiers. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Forcing users onto a mobile view with no manual escape to the full-featured site. `[Source]`
- Resetting the user's chosen view or font size on every page navigation. `[Source]`
- Assuming browser-native zoom/stylesheets replace the need for convenient on-page controls. `[Source]`

## 18. Implementation checklist
- [ ] Provide manual on-page controls to switch or adjust presentation. `[Source]`
- [ ] Allow access to all views regardless of detected user agent. `[Source]`
- [ ] Persist user preference across page reloads. `[Source]`
- [ ] Prevent flash of default theme/size on load and verify keyboard accessibility. `[Inferred]` `[External standard]`

## 19. Verification and testing criteria
- Verify switching views updates presentation and persists across page reloads and navigation. `[Source]`
- Verify mobile users can switch to the full view and back without being trapped. `[Source]`
- Verify controls work via keyboard and screen reader. `[External standard]`

## 20. Examples and industry usage
- The source page notes 0 screenshots; common examples include "Desktop site" footer toggles and text-size/contrast toolbars on news and government sites. `[Source]` `[Inferred]`

## 21. Related patterns
- [Settings](settings.md) (centralized preference management) `[Inferred]`
- [Fat Footer](fatfooter.md) (common placement for "Full site / Mobile site" toggles) `[Inferred]`

## 22. Open questions and gaps
- The source has 0 screenshots and does not specify exact control placement or which preset combinations (contrast, font scale, layout density) to expose. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/AdaptableView `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Wikipedia "User agent" (`http://en.wikipedia.org/wiki/User_agent`). `[Source]`
