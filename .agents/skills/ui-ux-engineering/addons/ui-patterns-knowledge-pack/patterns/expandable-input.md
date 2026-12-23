# Expandable Input

## 1. Pattern identity

- **Name:** Expandable Input `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/expandable-input `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users want maximum screen real estate and minimal visual distraction for the primary content while still having quick access to secondary inputs. `[Source]`

## 3. When to use

- Use when the primary content (such as a feed, workspace, or reading view) should dominate the screen over secondary input controls. `[Source]`
- Use for optional or occasional actions like search bars, quick comments, or status composers that do not need full height/width until focused. `[Source]`

## 4. When not to use

- Do not use for primary required form fields where hiding or shrinking the input reduces discoverability. `[Inferred]`
- Do not collapse an input while it contains unsaved user text. `[Inferred]`

## 5. Solution mechanics

1. Design the input control in two distinct modes: contracted (compact single line or icon-sized trigger) and expanded (full width/height with any secondary action buttons like Submit, Cancel, or attachments). `[Source]`
2. Expand the control smoothly when the user focuses/taps it or begins entering content. `[Source]`
3. Keep the control expanded while it contains text or active focus; contract it again only when empty and blurred/cancelled. `[Inferred]`

## 6. Rationale and user psychology

Expandable inputs keep secondary actions (searching, posting, commenting) visually quiet until the user chooses to engage, preserving focus on the main content. `[Source]`

## 7. Interaction states and lifecycle

- **Contracted (Idle):** Compact single-line box or search icon/pill with a clear prompt. `[Source]`
- **Expanded (Focused / Active):** Grows in width or height and reveals action buttons (e.g., Post, Cancel, Formatting). `[Source]` `[Inferred]`
- **Dirty (Blurred with text):** Remains expanded so the user does not lose sight of their draft. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Ensure expansion does not push critical navigation or nearby buttons off-screen abruptly; reserve space or use smooth, predictable transitions. `[Inferred]`

## 9. Copy and microcopy guidance

- Use a concise [Input Prompt](inputprompt.md) in the contracted state (for example, "Write a comment..." or "Search") so users immediately recognize the interactive field. `[Inferred]`

## 10. Validation, feedback, and error recovery

- Keep the field expanded if validation errors occur on submit so the error message remains visible. `[Inferred]`

## 11. Keyboard and focus behavior

- Focusing the contracted control via `Tab` (or clicking a collapsed search icon `<button>`) must expand it immediately and place focus inside the input. `[External standard]`
- Pressing `Escape` when empty should collapse the control and return focus to its trigger (if it started as a button). `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 2.1.1 (Keyboard):** Both the collapsed trigger and expanded controls must be keyboard-accessible. `[External standard]`
- **WCAG 2.2 SC 4.1.2 (Name, Role, Value):** If a button expands into an input, use `aria-expanded` on the trigger or keep a persistent `<input>` whose dimensions expand. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure the contracted control still meets at least 24x24 CSS px (prefer 44x44 CSS px) touch target size. `[External standard]`
- On narrow mobile viewports, an expanding search bar can expand to full header width, temporarily hiding adjacent header links cleanly. `[Inferred]`

## 14. Performance and perceived latency

- Animate expansion smoothly (150-200 ms) and respect `prefers-reduced-motion: reduce`. `[External standard]`

## 15. Security, privacy, and abuse considerations

- Not stated in source; standard input sanitization applies. `[Inferred]`

## 16. Edge cases and failure modes

- **Collapsing with unsaved text:** Never collapse a field on blur if `value.trim().length > 0`, as hiding user text feels like data loss. `[Inferred]`
- **Auto-growing textareas:** When expanding vertically with content, cap max height with internal scrolling so the form does not push the submit button off the bottom of the screen. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Collapsing the input on blur even when the user has typed text into it. `[Inferred]`
- Expanding on hover only, which fails on touch and keyboard-only devices. `[External standard]`

## 18. Implementation notes for agents

- Prefer keeping a persistent `<input>` or `<textarea>` in the DOM that expands via CSS on `:focus-within` or a `hasContent` state class, rather than swapping unrelated DOM nodes that could drop focus. `[Inferred]`

## 19. Verification and test checklist

- Verify focusing via Tab or tap expands the input without dropping focus. `[External standard]`
- Verify non-empty inputs stay expanded on blur. `[Inferred]`
- Verify Escape collapses an empty expanded input cleanly. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 1 screenshot example illustrating an expandable input control. `[Source]`

## 21. Related patterns

- [Morphing Controls](morphing-controls.md): adapts visible controls to the current interaction mode. `[Inferred]`
- [Input Prompt](inputprompt.md): provides the compact cue inside the contracted field. `[Inferred]`
- [Inplace Editor](inplaceeditor.md): expands static display text into an inline edit control. `[Inferred]`
### Suitable alternatives & selection trade-offs
- **Always-visible input:** Keep search or quick-add fields permanently expanded when they are the screen's primary task; Expandable Input saves chrome for secondary inputs at the cost of one extra click/tap. `[Original recommendation]`
- **Modal / Command palette:** Use a modal search overlay (`Shortcut Dropdown`) when global search requires filters, previews, or large result lists. `[Original recommendation]`

## 22. Open gaps and unknowns

- Specific UI details from the 1 source screenshot are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/expandable-input `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
