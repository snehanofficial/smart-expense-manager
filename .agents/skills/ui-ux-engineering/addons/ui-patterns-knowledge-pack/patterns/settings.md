# Settings

## 1. Pattern identity

- **Name:** Settings `[Source]`
- **Also known as:** Options, Preferences `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/settings `[Source]`
- **Source completeness:** incomplete `[Source]`

## 2. Problem summary

Users need a predictable, central location to configure preferences that control how an application behaves. `[Source]`

## 3. When to use

- Use for preferences relevant to most users, or preferences critical to a specific subset of users (such as accessibility or privacy settings). `[Source]`
- Use for infrequently changed configuration options rather than cluttering the main workspace. `[Source]`

## 4. When not to use

- Do not place frequently used actions or day-to-day toggles in Settings; keep those in the main toolbar or workspace. `[Source]`

## 5. Solution mechanics

1. Provide a central, predictable Settings destination where users can inspect current values and adjust preferences. `[Source]`
2. Pre-populate every setting with [Good Defaults](gooddefaults.md) that are safe, neutral, and suitable for most users. `[Source]`
3. Group preferences using chunking heuristics to prevent overwhelming lists:
   - 7 or fewer settings: keep in a single ungrouped list. `[Source]`
   - 9 to 16 settings: group under 2 or more section dividers. `[Source]`
   - 16 or more settings: split into subscreens, ensuring each subscreen title matches the setting label that opened it. `[Source]`

## 6. Rationale and user psychology

Not stated in source (source entry is incomplete and omits a Rationale section). `[Source]` Inferred: Centralizing infrequent preferences keeps the primary interface focused while giving users control and predictability over application behavior. `[Inferred]`

## 7. Interaction states and lifecycle

- **Overview:** Displays grouped settings and their current active values clearly. `[Source]`
- **Editing / Toggling:** Changes either apply immediately with subtle confirmation or queue behind an explicit Save button (be consistent within the screen). `[Inferred]`
- **Reset / Default:** Optional "Reset to defaults" action for complex preference groups. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Prioritize the most commonly adjusted settings at the top and move specialized or advanced options into subscreens. `[Source]`
- Keep terminology strictly consistent between navigation items and subscreen headings. `[Source]`

## 9. Copy and microcopy guidance

- Use plain-English labels describing the outcome of each toggle or option, plus brief helper text explaining side effects. `[Inferred]`
- Avoid double negatives in checkbox/switch labels (prefer "Enable notifications" over "Disable opt-out of notifications"). `[Inferred]`

## 10. Validation, feedback, and error recovery

- If settings save immediately on toggle, show a brief status confirmation ("Saved") or revert with an error notice if the save fails. `[Inferred]`
- If settings require a Save button, warn users before navigating away with unsaved changes. `[Inferred]`

## 11. Keyboard and focus behavior

- Support standard Tab navigation across sections, switches, and subscreen links, and ensure subscreen navigation returns focus cleanly. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.3.1 (Info and Relationships):** Group related settings with `<fieldset>`/`<legend>` or semantic headings (`<h2>`/`<h3>`). `[External standard]`
- **WCAG 2.2 SC 4.1.2 (Name, Role, Value):** Use proper `role="switch"` or `<input type="checkbox">` with associated labels for toggles. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Stack setting labels and controls cleanly on narrow screens with generous vertical spacing and at least 24x24 CSS px (prefer 44x44 CSS px) touch targets. `[External standard]`

## 14. Performance and perceived latency

- Load subscreens lazily if Settings contains heavy account/billing/integration panels. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Require re-authentication or step-up confirmation for sensitive account settings (email, password, 2FA, API keys, account deletion). `[Inferred]`

## 16. Edge cases and failure modes

- **8 settings gap:** The source heuristic skips 8 (7 or fewer vs 9 to 16); treat ~7-8 as the threshold where grouping begins to help. `[Source]` `[Inferred]`
- **Searchable settings:** Once settings span multiple subscreens, add a settings search/filter input so users can jump straight to an option. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Dumping 20+ unrelated toggles into one ungrouped scrolling page. `[Source]`
- Hiding frequently used workspace actions inside Settings. `[Source]`
- Mismatched labels between a Settings category link and the destination subscreen title. `[Source]`

## 18. Implementation notes for agents

- Organize settings into clear data-driven sections using the chunking thresholds (flat <= 7, sectioned 8-16, subscreens > 16) and provide safe defaults for every key. `[Source]`

## 19. Verification and test checklist

- Verify every setting has a safe, sensible default value. `[Source]`
- Verify subscreen titles match their triggering menu labels. `[Source]`
- Verify keyboard and screen-reader users can navigate groups and toggle every control. `[External standard]`

## 20. Source examples and evidence

- Source page notes 2 screenshot examples and cites Google Material Design's Settings pattern. `[Source]`

## 21. Related patterns

- [Good Defaults](gooddefaults.md): essential for pre-selecting safe, neutral initial preference values. `[Source]`
- [Chunking](chunking.md): referenced directly for grouping large lists of preferences. `[Source]`
- [Autosave](autosave.md) / [Undo](undo.md): useful when settings apply immediately on change. `[Inferred]`
### Suitable alternatives & selection trade-offs
- **Inline workspace controls:** Keep high-frequency view toggles (density, sort, theme quick-switch) directly in the workspace toolbar rather than burying them in Settings. `[Original recommendation]`
- **[Wizard](wizard.md):** Use a Wizard for initial one-time sequential setup, then expose ongoing adjustments in Settings. `[Original recommendation]`

## 22. Open gaps and unknowns

- Source entry is marked `incomplete`: `Rationale` and `Discussion` sections are absent, and the 2 screenshots are not transcribed. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/settings `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Google Material Design Spec, "Settings" (https://www.google.com/design/spec/patterns/settings.html). `[Source]`
