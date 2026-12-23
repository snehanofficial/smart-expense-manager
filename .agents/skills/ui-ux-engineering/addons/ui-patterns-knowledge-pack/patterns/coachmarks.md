# Coachmarks

## 1. Pattern identity

- **Name:** Coachmarks
- **Also known as:** Instructional Overlay
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Finding your way
- **Canonical URL:** https://ui-patterns.com/patterns/coachmarks
- **Source completeness:** Incomplete (missing Usage section in source)

## 2. Problem it addresses

The user needs help understanding a complex or unfamiliar user interface `[Source]`.

## 3. Primary user goal

Quickly grasp what unfamiliar on-screen controls do so they can complete their task `[Source]`, `[Inferred]`.

## 4. Underlying interaction model

Modal instructional overlay: a semi-transparent layer sits atop the live interface with callout text, arrows, or graphics pointing to underlying UI elements `[Source]`.

## 5. How the pattern works

1. Before adding coachmarks, first audit and simplify the underlying UI so you are not merely patching a confusing layout `[Source]`.
2. If still needed, display concise callouts (text, arrows, or visuals) on a transparent overlay positioned directly over the user's real interface view rather than a static screenshot `[Source]`.
3. Limit the number of simultaneous callouts to 3 or 4 items so short-term memory is not overloaded `[Source]`.
4. Format callouts so they are easy to skim and immediately dismissible `[Source]`.

## 6. When to use it

- Only when an interface is genuinely novel or complex and cannot be clarified directly through layout or modeless guidance `[Source]`.

## 7. When not to use it

- As a band-aid for a poorly designed or unnecessarily confusing UI `[Source]`.
- When users are mid-task and a modal overlay will feel like an obstruction `[Source]`.
- When modeless alternatives (Playthrough or Guided Tour) can teach through real interaction `[Source]`.

## 8. Conditions and prerequisites

- Accurate overlay anchoring over live UI elements `[Source]`.
- Easy dismissal control `[Source]`.

## 9. Common variations

- **Multi-callout transparent overlay:** Shows 3 to 4 annotated pointers simultaneously over the screen `[Source]`.
- **Sequential single-callout overlay:** Highlights one element at a time on a dimmed backdrop `[Inferred]`.

## 10. Alternative patterns

- [Playthrough](playthrough.md): Modeless starter environment where users learn by doing `[Source]`.
- [Guided Tour](guided-tour.md): Just-in-time modeless hints triggered during exploration `[Source]`.
- [Hotspot](hotspot.md): Optional single-feature beacon that the user opens at will `[Inferred]`.
- [Inline Hints](inline-hints.md): Embedded guidance that does not block interaction `[Inferred]`.

## 11. Benefits

- Can temporarily clarify novel or dense interfaces by pointing directly at controls `[Source]`.

## 12. Drawbacks and trade-offs

- Borderline anti-pattern: adds a modal layer that blocks interaction with the very elements it explains `[Source]`.
- Treats symptoms of a confusing UI rather than fixing the root cause `[Source]`.
- Users often dismiss overlays immediately without reading if they are trying to get work done `[Source]`.
- Multiple callouts strain short-term memory `[Source]`.

## 13. User expectations

- Users expect to dismiss an overlay effortlessly and interact with the real UI `[Source]`.

## 14. Cognitive considerations

- Short-term memory holds roughly 3 to 4 items at once; showing more callouts at the same time causes overload `[Source]`.
- Asking users to memorize future tasks while blocking their current task diverts attention `[Source]`.

## 15. Relevant interaction states

- Overlay active state (semi-transparent scrim, callout annotations, dismiss control) `[Source]`.
- Dismissed state (never blocks further interaction) `[Source]`.

## 16. Accessibility considerations

- As a modal overlay, trap keyboard focus cleanly, provide an accessible Close button, support `Escape` to dismiss, and ensure callout text meets contrast requirements over the dimmed UI `[External standard]`.

## 17. Responsive considerations

- Overlay arrows and callout boxes frequently misalign or collide on small screens; test across breakpoints and avoid crowding `[Inferred]`.

## 18. Content and information requirements

- Ultra-short, scannable callout labels (3 to 4 max) `[Source]`.
- Clear dismiss action `[Source]`.

## 19. Typical implementation concerns

- Keeping callout coordinates aligned with responsive or scrollable target elements `[Inferred]`.
- Rendering over the live view rather than a static screenshot `[Source]`.
### Verification criteria
- Verify coachmark overlays limit simultaneous callouts (`<= 3-4`), trap focus cleanly when modal, close on `Escape` or `Dismiss`, restore focus to the trigger/page, and never replay after dismissal. `[External standard]` `[Original recommendation]`
- Verify callout pointers remain aligned or collapse cleanly to sequential cards on `320px` mobile viewports with `>= 4.5:1` text contrast over the scrim. `[External standard]`

## 20. Failure modes and anti-patterns

- **UI band-aid:** Using coachmarks instead of fixing unclear labels or layout `[Source]`.
- **Static screenshot overlay:** Showing a fake image of the UI behind the callouts `[Source]`.
- **Callout clutter:** Displaying five or more arrows and paragraphs on one screen `[Source]`.

## 21. Related patterns

- [Playthrough](playthrough.md)
- [Guided Tour](guided-tour.md)
- [Hotspot](hotspot.md)
- [Inline Hints](inline-hints.md)

## 22. Ethical considerations

- Do not trap users in modal overlays; respect immediate dismissal `[Source]`, `[Inferred]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/coachmarks
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
- Additional sources cited:
  - Krystal Higgins, "Patterns for new user experiences" (http://www.kryshiggins.com/patterns-for-new-user-experiences/#coachmarks)
  - Nielsen Norman Group, "Instructional Overlays and Coach Marks for Mobile Apps" (https://www.nngroup.com/articles/mobile-instructional-overlay/)
