# Hotspot

## 1. Pattern identity

- **Name:** Hotspot
- **Also known as:** Beacon, Pulsing Hotspot, Discovery Dot
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Finding your way
- **Canonical URL:** https://ui-patterns.com/patterns/Hotspot
- **Source completeness:** Complete

## 2. Problem it addresses

Useful secondary features often go unnoticed, yet explaining them with tours or modals interrupts users who are focused on another task `[Source]`.

## 3. Primary user goal

Discover optional or secondary features at their own pace without being interrupted `[Source]`.

## 4. Underlying interaction model

Opt-in salience beacon: a small, subtly animated dot sits beside a target control; when the user chooses to hover or click it, a concise tip opens and retires once viewed or used `[Source]`.

## 5. How the pattern works

1. Place a small, gently pulsing dot next to a relevant secondary feature (limit to 1 or 2 per screen) `[Source]`.
2. On click or hover, open a one-sentence tooltip explaining what the feature does and why it helps, with an optional direct action and a clear "Got it" or close button `[Source]`.
3. Automatically retire the hotspot once opened, once the user uses the feature, or after a set number of sessions `[Source]`.

## 6. When to use it

- When a feature is optional or secondary `[Source]`.
- When users should discover the feature at their own pace `[Source]`.
- When you want to point at a specific element in context without interrupting active work `[Source]`.

## 7. When not to use it

- When the user must see or act on the information `[Source]`.
- When multiple hotspots would compete for attention on the same screen `[Source]`.

## 8. Conditions and prerequisites

- Per-user state tracking to retire hotspots after viewing or feature adoption `[Source]`.
- Reduced-motion support (`prefers-reduced-motion`) and keyboard/screen-reader accessibility `[Source]`.

## 9. Common variations

- **Single contextual beacon:** One pulsing dot opening a one-sentence popover `[Source]`.

## 10. Alternative patterns

- [Guided Tour](guided-tour.md): Walks users through multiple elements in sequence `[Source]`.
- [Coachmarks](coachmarks.md): Explains elements automatically via a modal overlay `[Source]`.
- [Inline Hints](inline-hints.md): Persistent text cues embedded directly in the layout `[Source]`.
- [Feature Spotlight](featurespotlight.md): Broader discovery pattern for new or unused capabilities `[Source]`.

## 11. Benefits

- Invites curiosity rather than interrupting workflow `[Source]`.
- Anchors the explanation directly to the feature's location so users do not have to hunt for it `[Source]`.
- Keeps the user in full control of when to learn `[Source]`.

## 12. Drawbacks and trade-offs

- Multiple pulsing dots create visual noise and make the UI look broken `[Source]`.
- Fast or oversized animations feel like error alerts and cause banner blindness `[Source]`.
- Easy to miss for keyboard or screen-reader users if not implemented accessibly `[Source]`.

## 13. User expectations

- Users expect the dot to open a brief, helpful tip and disappear once acknowledged or used `[Source]`.

## 14. Cognitive considerations

- Gentle visual salience draws peripheral attention without forcing a context switch `[Source]`.

## 15. Relevant interaction states

- Idle beacon state (subtle slow pulse) `[Source]`.
- Expanded tip state (one-sentence popover + close/"Got it") `[Source]`.
- Retired state (permanently removed after open, feature use, or session threshold) `[Source]`.

## 16. Accessibility considerations

- Make the hotspot a keyboard-focusable `<button>` with a descriptive `aria-label` so screen-reader and keyboard users can reach and read it without a mouse `[Source]`, `[External standard]`.
- Disable or calm the pulsing animation when `prefers-reduced-motion: reduce` is active `[Source]`, `[External standard]`.

## 17. Responsive considerations

- Ensure the beacon target area is large enough for touch without overlapping adjacent controls, and keep the popover within viewport bounds `[Inferred]`.

## 18. Content and information requirements

- One-sentence explanation of what the feature does and why it is useful `[Source]`.
- Explicit close / "Got it" control `[Source]`.

## 19. Typical implementation concerns

- Expiring hotspots after view, feature usage, or N sessions so they never become permanent clutter `[Source]`.
- Tracking hotspot open rate and subsequent feature adoption `[Source]`.
### Verification criteria
- Verify hotspot beacons do not obscure underlying control labels, honor `prefers-reduced-motion: reduce`, open via keyboard (`Enter`/`Space`), close on `Escape`, and dismiss permanently once inspected. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **Zombie dots:** Hotspots that remain visible even after the user opened them or used the feature `[Source]`.
- **Beacon rash:** Placing three or more pulsing dots on the same screen `[Source]`.
- **Alarm-style pulse:** Large or rapid flashing animations `[Source]`.
- **Mouse-only hover:** Hiding the tip behind hover-only triggers inaccessible to keyboard/touch users `[Source]`, `[Inferred]`.

## 21. Related patterns

- [Guided Tour](guided-tour.md)
- [Coachmarks](coachmarks.md)
- [Inline Hints](inline-hints.md)
- [Feature Spotlight](featurespotlight.md)

## 22. Ethical considerations

- Respect user preferences for reduced motion and retire hints promptly so the UI stays calm `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Hotspot
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
