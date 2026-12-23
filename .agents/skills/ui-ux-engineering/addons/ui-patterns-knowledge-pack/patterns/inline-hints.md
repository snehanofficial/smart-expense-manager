# Inline Hints

## 1. Pattern identity

- **Name:** Inline Hints
- **Also known as:** Inline Cues
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Finding your way
- **Canonical URL:** https://ui-patterns.com/patterns/inline-hints
- **Source completeness:** Complete

## 2. Problem it addresses

Users need to learn about new or unfamiliar features without having their reading or workflow interrupted or obscured by overlays `[Source]`.

## 3. Primary user goal

Understand contextual options or next steps naturally as part of scanning the interface `[Source]`.

## 4. Underlying interaction model

Embedded modeless guidance: brief coaching copy is styled and placed directly inside the existing content layout so it reads like normal interface content without blocking interaction `[Source]`.

## 5. How the pattern works

1. Format hints using the typography, layout, and visual language of surrounding content `[Source]`.
2. Place each hint directly adjacent to the relevant area or inside a Blank Slate `[Source]`.
3. Keep hints modeless so they never require dismissal, though they may be dismissible or disappear automatically once the user populates the screen or gains experience `[Source]`.
4. Ensure every hint is strictly relevant to its immediate surroundings and keep frequency low so primary content is not overwhelmed `[Source]`.

## 6. When to use it

- When you want guided help to be easily readable and consistent with normal content `[Source]`.
- When you must not interrupt or obscure the user's content experience `[Source]`.
- In combination with Blank Slates to provide helpful starting context `[Source]`.

## 7. When not to use it

- When you must guarantee the user notices the instruction, because subtle inline styling can be overlooked `[Source]`.
- For conveying mission-critical instructions `[Source]`.

## 8. Conditions and prerequisites

- Clear visual restraint so hints complement rather than crowd primary content `[Source]`.

## 9. Common variations

- **Persistent contextual cue:** Stays embedded beside a control `[Source]`.
- **Auto-retiring blank-slate hint:** Disappears once the user creates content or after repeated use `[Source]`.

## 10. Alternative patterns

- [Hotspot](hotspot.md): Uses a pulsing dot to draw active attention when subtle inline text might be missed `[Inferred]`.
- [Guided Tour](guided-tour.md): Progressive tooltips for higher-salience step-by-step guidance `[Inferred]`.
- [Inline Help Box](inlinehelpbox.md): Dedicated explanatory box for key screen concepts `[Inferred]`.

## 11. Benefits

- Completely unobtrusive and non-blocking `[Source]`.
- Higher readability and perceived relevance because hints match the interface's native layout `[Source]`.

## 12. Drawbacks and trade-offs

- Easily skipped or ignored by users scanning quickly `[Source]`.
- Confuses users if placed near unrelated content `[Source]`.

## 13. User expectations

- Users expect inline hints to relate directly to the adjacent control or section and not get in the way of clicking `[Source]`.

## 14. Cognitive considerations

- Blends with surrounding content to minimize context-switching and visual clutter, though lower salience reduces guaranteed noticeability `[Source]`.

## 15. Relevant interaction states

- Embedded visible state `[Source]`.
- Auto-hidden / populated state (for example, replaced when a Blank Slate receives data) `[Source]`.
- Optionally dismissed state `[Source]`.

## 16. Accessibility considerations

- Ensure hint text meets WCAG contrast ratios and is programmatically associated with related controls (for example via `aria-describedby`) where appropriate `[External standard]`.
- **Keyboard & focus:** Ensure any dismissible inline hint uses a focusable `<button>` with `Escape` or activation support, shifting focus to the associated field or next element cleanly when dismissed. `[External standard]`

## 17. Responsive considerations

- Reflow inline hints cleanly within the content grid so they do not crowd mobile layouts `[Inferred]`.

## 18. Content and information requirements

- Short, contextually accurate coaching text written in the same tone as the surrounding UI `[Source]`.

## 19. Typical implementation concerns

- Retiring or replacing hints cleanly once the user populates an empty state or completes an action repeatedly `[Source]`.
### Verification criteria
- Verify inline hints do not trigger layout shifts (`CLS`), remain readable at `200%` zoom, associate cleanly with related controls (`aria-describedby` where relevant), and allow dismissal when optional. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **Mission-critical inline hint:** Hiding required warnings or critical instructions in subtle inline prose `[Source]`.
- **Misplaced hint:** Showing a tip that does not match the adjacent UI section `[Source]`.
- **Hint clutter:** Sprinkling so many inline tips that primary content is drowned out `[Source]`.

## 21. Related patterns

- [Blank Slate](blankslate.md)
- [Hotspot](hotspot.md)
- [Guided Tour](guided-tour.md)
- [Inline Help Box](inlinehelpbox.md)

## 22. Ethical considerations

- Keep hints genuinely helpful rather than disguising upsells or promotional nudges as native UI guidance `[Inferred]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/inline-hints
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
- Additional source cited: Krystal Higgins, "Patterns for new user experiences" (http://www.kryshiggins.com/patterns-for-new-user-experiences/#inline-cues)
