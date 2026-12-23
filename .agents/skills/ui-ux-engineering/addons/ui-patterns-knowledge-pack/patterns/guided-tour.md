# Guided Tour

## 1. Pattern identity

- **Name:** Guided Tour
- **Also known as:** User Guided Tutorial, Just-in-time Tooltips
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Finding your way
- **Canonical URL:** https://ui-patterns.com/patterns/Guided-tour
- **Source completeness:** Incomplete (missing Rationale and Discussion sections in source)

## 2. Problem it addresses

The user wants to understand new or unfamiliar interface features while using the product `[Source]`.

## 3. Primary user goal

Learn how unfamiliar controls work at their own pace without losing context in their current task `[Source]`, `[Inferred]`.

## 4. Underlying interaction model

Just-in-time progressive disclosure: individual hints (tooltips, overlays, modals, or alerts) appear progressively during first-time use, either triggered linearly by the product or contextually as the user reaches relevant areas `[Source]`.

## 5. How the pattern works

1. Choose between a product-guided tour (linear step-by-step progression) or a user-guided tour (hints triggered as the user explores relevant areas) `[Source]`.
2. Display individual hints progressively using tooltips, overlays, modals, or alerts in the context of everyday use `[Source]`.
3. Tie hints to clear completion states so dismissed or completed hints do not repeat `[Source]`.
4. Always provide a clear escape/dismiss control to exit the tour `[Source]`.
5. Keep hint count and copy restrained so guidance does not become noisy `[Source]`.

## 6. When to use it

- When helping users get accustomed to an unfamiliar UI `[Source]`.
- When notifying users about new or non-obvious features `[Source]`.
- When the interface is not immediately self-explanatory `[Source]`.

## 7. When not to use it

- Not stated in source (source omits explicit anti-use-case list; inferred: when the interface is already self-explanatory or when too many hints would frustrate users) `[Inferred]`.

## 8. Conditions and prerequisites

- Persistent per-user completion/dismissal tracking for each hint or tour step `[Source]`, `[Inferred]`.
- Anchor positioning logic so tooltips/overlays stay aligned with target UI elements `[Inferred]`.

## 9. Common variations

- **Product-guided tour:** Hints advance automatically in a fixed linear sequence `[Source]`.
- **User-guided tour:** Hints trigger just-in-time as the user reaches specific UI points, appearing in different orders for different users `[Source]`.

## 10. Alternative patterns

- [Walkthrough (Tour)](tour.md): Linear tour across interface steps `[Inferred]`.
- [Coachmarks](coachmarks.md): Highlighted overlays pointing to specific controls `[Inferred]`.
- [Inline Hints](inline-hints.md): Persistent subtle cues embedded directly in the UI `[Inferred]`.
- [Playthrough](playthrough.md): Dedicated starter sandbox before entering the full UI `[Inferred]`.

## 11. Benefits

- Delivers contextual help in the flow of real usage rather than abstractly up front `[Source]`, `[Inferred]`.
- Adapts to user pace when implemented as a user-guided tour `[Source]`.

## 12. Drawbacks and trade-offs

- Too many or overly obvious hints cause frustration `[Source]`.
- Linear product-guided tours can interrupt users who want to explore freely `[Inferred]`.

## 13. User expectations

- Users expect to dismiss or skip the tour at any time `[Source]`.
- Users expect hints to appear only when relevant and not reappear after completion `[Source]`, `[Inferred]`.

## 14. Cognitive considerations

- Just-in-time hints reduce upfront memory load compared to memorizing a full manual before acting `[Inferred]`.
- Excessive or trivial hints create visual clutter and banner blindness `[Source]`, `[Inferred]`.

## 15. Relevant interaction states

- Active hint state (tooltip/overlay anchored to target element with dismiss/next control) `[Source]`.
- Completed hint state `[Source]`.
- Dismissed/escaped tour state `[Source]`.

## 16. Accessibility considerations

- Ensure tooltip/overlay hints are keyboard-navigable, dismissible via `Escape`, and do not trap focus unintentionally unless acting as a true modal `[External standard]`.
- Associate hint text with target controls using `aria-describedby` or live announcements `[External standard]`.

## 17. Responsive considerations

- Reposition or fall back to bottom sheets/inline banners on narrow screens where anchored tooltips would clip off-screen `[Inferred]`.

## 18. Content and information requirements

- Concise, actionable hint copy tied to the target control `[Source]`.
- Clear completion and dismiss labels `[Source]`.
- **Information architecture placement:** Anchor hints directly to stable navigation landmarks and workspace panels without altering the underlying route or menu hierarchy. `[Original recommendation]`

## 19. Typical implementation concerns

- Handling dynamic DOM elements or asynchronous views so user-guided hints trigger reliably when elements appear `[Inferred]`.
- Storing per-step completion states across sessions `[Source]`, `[Inferred]`.
### Verification criteria
- Verify every hint step can be advanced, skipped, or dismissed with `Escape` and keyboard controls, restoring focus cleanly on exit without reappearing on subsequent visits. `[External standard]` `[Original recommendation]`
- Verify anchored tooltips reposition cleanly at `320px` and scrolled viewports without clipping off-screen or obscuring target controls. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **Hint overload:** Bombarding users with too many or overly obvious tooltips `[Source]`.
- **No escape:** Forcing users to click through every step before using the product `[Source]`.
- **Repeating dismissed hints:** Showing the same tour again after the user dismissed it `[Inferred]`.

## 21. Related patterns

- [Walkthrough (Tour)](tour.md)
- [Coachmarks](coachmarks.md)
- [Hotspot](hotspot.md)
- [Inline Hints](inline-hints.md)
- [Playthrough](playthrough.md)
- [Onboarding Carousel](onboardingcarousel.md)

## 22. Ethical considerations

- Respect user preference by honoring dismissal permanently unless the user explicitly re-launches help `[Source]`, `[Inferred]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Guided-tour
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
- Additional source cited: Krystal Higgins, "Patterns for new user experiences" (http://www.kryshiggins.com/patterns-for-new-user-experiences/#guided-tour)
