# Inline Help Box

## 1. Pattern identity

- **Name:** Inline Help Box `[Source]`
- **Also known as:** Inline hints, Walkthrough `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Explaining the process `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/InlineHelpBox `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users need contextual guidance right next to an unfamiliar or non-obvious interaction without hunting through separate help pages or FAQs. `[Source]`

## 3. When to use

- Use when an interface or workflow is not immediately self-explanatory to new or untrained users. `[Source]`
- Use to motivate and guide users through their first interactions on a screen. `[Source]`
- Use when every new user on that screen benefits from seeing the explanation proactively (unlike on-demand panels for occasional questions). `[Source]`

## 4. When not to use

- Do not use to explain an interface that could simply be made clear through better labels and layout. `[Inferred]`
- Do not force experienced users to see the same introductory help box forever without a way to dismiss it. `[Source]`

## 5. Solution mechanics

1. Place a concise, descriptive help block directly above, below, or beside the relevant screen content or control. `[Source]`
2. Visually differentiate the help box from primary content and interactive controls (using a distinct subtle background, border, or typography). `[Source]`
3. Provide a "Hide" or "Dismiss" control so once a user understands the feature, the box stays hidden. `[Source]`
4. Offer a way to re-enable dismissed help boxes (for example, in settings or a [Resource Center](resourcecenter.md)) so users can revisit guidance later. `[Source]`

## 6. Rationale and user psychology

Contextual help placed at the point of action is far more likely to be read and acted upon than disconnected FAQ pages. `[Source]` Letting users dismiss boxes once learned respects experienced users and keeps the workspace clean over time. `[Source]`

## 7. Interaction states and lifecycle

- **Visible (Default for new users):** Help block renders inline with dismiss button. `[Source]`
- **Dismissed:** User clicks "Hide" / "Got it"; state persists per user/browser so it does not reappear on reload. `[Source]`
- **Re-enabled:** User can restore tips via settings or Resource Center. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Use a calm, supportive visual treatment (soft tinted surface, info icon, muted border) so it clearly reads as guidance rather than an error or primary CTA. `[Source]` `[Inferred]`

## 9. Copy and microcopy guidance

- Keep copy brief, action-oriented, and focused on what the user can do next. `[Inferred]`
- Label the dismiss action clearly ("Hide tip", "Got it", or an accessible close button). `[Source]` `[External standard]`

## 10. Validation, feedback, and error recovery

- Not stated in source; ensure dismissing a help box does not unexpectedly shift focus or trigger form submission. `[Inferred]`

## 11. Keyboard and focus behavior

- Ensure the dismiss `<button>` is keyboard-focusable (`type="button"` inside forms so it never submits the form) and moves focus cleanly to the next logical element or container when dismissed. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.3.1 (Info and Relationships):** Use a semantic `<aside>` or `role="note"` / `role="region"` with an accessible label, and give icon-only close buttons an explicit `aria-label` (e.g., "Dismiss help tip"). `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Keep inline help boxes compact on mobile so they do not push the primary form or action below the fold, and ensure the dismiss button meets at least 24x24 CSS px (prefer 44x44 CSS px). `[External standard]`

## 14. Performance and perceived latency

- Persist dismissal state locally or in user preferences so dismissed boxes do not flash briefly on page load before disappearing. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Not stated in source. `[Source]`

## 16. Edge cases and failure modes

- **Dismissed too early:** If a user accidentally dismisses a tip, having a "Show help tips" toggle or [Resource Center](resourcecenter.md) ensures they are not permanently stuck. `[Source]`

## 17. Anti-patterns and common mistakes

- Styling inline help boxes like red/yellow error alerts. `[Inferred]`
- Making help boxes non-dismissible so power users are stuck scrolling past onboarding prose forever. `[Source]`
- Putting a `<button>` without `type="button"` inside a `<form>`, causing "Hide" to submit the form. `[Inferred]`

## 18. Implementation notes for agents

- Render a dismissible callout component keyed by `tipId`, persisted to user preferences/`localStorage`, with a global or Resource Center reset option. `[Source]` `[Inferred]`

## 19. Verification and test checklist

- Verify dismissing a help box persists across page reloads. `[Source]`
- Verify dismissed tips can be re-enabled or found in help/Resource Center. `[Source]`
- Verify clicking "Hide" inside a form does not submit the form. `[Inferred]`
- Verify keyboard focus moves cleanly when the box is dismissed. `[External standard]`

## 20. Source examples and evidence

- Source page notes 26 screenshot examples and contrasts Inline Help Box with Resource Center. `[Source]`

## 21. Related patterns

- [Resource Center](resourcecenter.md): on-demand help hub for questions only some users have, and a home for dismissed tips. `[Source]`
- [Inline Hints](inline-hints.md): lighter-weight contextual hints. `[Inferred]`
- [Input Prompt](inputprompt.md): field-level cue inside an input. `[Inferred]`
### Suitable alternatives & selection trade-offs
- **[Inline Hints](inline-hints.md) / [Hotspot](hotspot.md):** Use Inline Hints for lightweight onboarding cues across a page or Hotspot for optional discovery of secondary features; use Inline Help Box directly beside complex form rules where errors are likely. `[Original recommendation]`
- **[Resource Center](resourcecenter.md):** Route deep reference docs to a Resource Center rather than crowding forms with multi-paragraph help boxes. `[Original recommendation]`

## 22. Open gaps and unknowns

- Specific UIs from the 26 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/InlineHelpBox `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
