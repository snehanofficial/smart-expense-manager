# Morphing Controls

## 1. Pattern identity

- **Name:** Morphing Controls `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/morphing-controls `[Source]`
- **Source completeness:** incomplete `[Source]`

## 2. Problem summary

Users should only see controls that are relevant and available in the current interaction mode, avoiding screen clutter from mutually exclusive actions. `[Source]`

## 3. When to use

- Use when two or more actions are mutually exclusive and never needed simultaneously (such as Play/Pause, On/Off, Like/Unlike, Follow/Unfollow). `[Source]`
- Use to declutter dense toolbars or cards by collapsing opposing states into a single control slot. `[Source]`

## 4. When not to use

- Do not use when users need to see both states or compare available options side by side. `[Inferred]`
- Do not change typography, size, or layout footprint abruptly between morphed states, as jarring shifts disorient users. `[Source]` `[Inferred]`

## 5. Solution mechanics

1. Identify binary or mode-dependent action pairs where only one command is valid at a time (e.g., Play when paused, Pause when playing). `[Source]`
2. Render a single control whose icon, label, and/or color morphs to reflect the next available action in the current mode. `[Source]`
3. Keep font, text size, and control dimensions consistent across states while using color or icon changes to signal state transitions. `[Source]`
4. Design each state's affordance to highlight the primary or desired next action. `[Source]`

## 6. Rationale and user psychology

Not stated in source (source entry is incomplete and omits a Rationale section). `[Source]` Inferred: Removing unavailable controls reduces visual noise and prevents users from clicking disabled buttons that cannot act in the current mode. `[Inferred]`

## 7. Interaction states and lifecycle

- **Mode A (e.g., Paused / Unfollowed):** Control displays the action to enter Mode B ("Play" / "Follow"). `[Source]`
- **Transitioning (if async):** Optional brief pending/disabled state while server confirms state change. `[Inferred]`
- **Mode B (e.g., Playing / Following):** Control morphs in place to show the reverse action ("Pause" / "Unfollow"). `[Source]`

## 8. Layout, hierarchy, and visual cues

- Maintain identical button width/height or minimum width across both labels (e.g., "Follow" vs "Following") so neighboring layout elements do not jump when toggled. `[Source]` `[Inferred]`

## 9. Copy and microcopy guidance

- Be unambiguous about whether the label shows the *current state* or the *next action* (avoid mixing "Paused" state badges with "Pause" action verbs on the same button). `[Inferred]`

## 10. Validation, feedback, and error recovery

- If an async toggle fails (e.g., Follow request errors), revert the control to its previous state and notify the user. `[Inferred]`

## 11. Keyboard and focus behavior

- Keep focus on the morphed button after activation (`Space` or `Enter`) rather than unmounting and remounting a new DOM node that drops focus. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 4.1.2 (Name, Role, Value):** Choose one clear pattern for screen readers: either keep a static accessible name with `aria-pressed="true/false"` (e.g., "Mute", `aria-pressed="true"`), OR update the accessible label to the new action without `aria-pressed` (e.g., "Play" -> "Pause"). Never combine changing labels with `aria-pressed`, which confuses assistive tech. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Maintain minimum 24x24 CSS px (prefer 44x44 CSS px) hit area across all morphed states. `[External standard]`

## 14. Performance and perceived latency

- Use CSS transitions on `transform` and `opacity` or `color` for smooth morphing without triggering layout reflow. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Enforce authorization on state-changing toggle endpoints on the server. `[Inferred]`

## 16. Edge cases and failure modes

- **Hover-to-reveal ambiguity (e.g., "Following" -> "Unfollow" on hover):** Touch devices lack hover, so ensure mobile users still understand how to undo or toggle the state. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Unmounting and remounting separate `<button>` elements on state change, causing keyboard focus loss. `[External standard]`
- Changing both the button label AND `aria-pressed` at the same time (e.g., "Pause" with `aria-pressed="true"`). `[External standard]`
- Allowing button width to shrink/grow on toggle, shifting adjacent UI elements. `[Source]` `[Inferred]`

## 18. Implementation notes for agents

- Render a single persistent `<button>` element and update its visual icon/text/color (or `aria-pressed` state) based on mode state, locking `min-width` to fit the longest label. `[Source]` `[External standard]`

## 19. Verification and test checklist

- Verify focus remains on the button after toggling via Enter/Space. `[External standard]`
- Verify no layout shift occurs when the label/icon changes. `[Source]` `[Inferred]`
- Verify screen-reader announcement is unambiguous (either changing label OR `aria-pressed`, never both). `[External standard]`

## 20. Source examples and evidence

- Source page notes 1 screenshot example and lists On/Off, Like/Unlike, and Follow/Unfollow as binary examples. `[Source]`

## 21. Related patterns

- [Expandable Input](expandable-input.md): another space-saving pattern that reveals full controls only when active. `[Inferred]`
- [Inplace Editor](inplaceeditor.md): morphs static text into an editable input on activation. `[Inferred]`

## 22. Open gaps and unknowns

- Source entry is marked `incomplete`: the `Rationale` and `Discussion` sections are absent from the source page, and the 1 screenshot is not transcribed. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/morphing-controls `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
