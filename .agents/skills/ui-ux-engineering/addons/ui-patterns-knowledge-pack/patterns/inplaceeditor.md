# Inplace Editor

## 1. Pattern identity

- **Name:** Inplace Editor `[Source]`
- **Also known as:** Direct Manipulation `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/InplaceEditor `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users need to quickly edit a displayed value on a page without navigating to a separate edit or administration screen. `[Source]`

## 3. When to use

- Use when the user only needs to edit one or a few values on a page. `[Source]`
- Use when the editable value has a simple format, such as a short text string or a single dropdown selection. `[Source]`
- Use when preserving page context is more important than presenting a full form. `[Source]`

## 4. When not to use

- Do not use for complex multi-field records or interdependent validations where a dedicated edit form or modal is clearer. `[Inferred]`
- Do not use if accidental clicks on display text could unexpectedly trigger edit mode on read-heavy pages. `[Inferred]`

## 5. Solution mechanics

1. Render the value in its normal display styling, with a subtle edit affordance (such as hover background highlight, edit icon, or tooltip) indicating it can be edited. `[Source]`
2. On activation (click or keyboard trigger), swap the static text for an inline input (text box, select, etc.) that mirrors the original typography (font size, weight, alignment) so visual continuity is preserved. `[Source]`
3. Display explicit Save and Cancel controls alongside the input (and support Enter to save, Escape to cancel). `[Source]` `[Inferred]`
4. On Save, persist the new value asynchronously without a full page reload, update the displayed text, and return to read mode; on Cancel, revert to the original value. `[Source]`

## 6. Rationale and user psychology

In-place editing eliminates the context switch of opening a separate edit page and waiting for a full reload. `[Source]` Matching the input's styling to the original display element keeps the user anchored to the exact layout they are modifying. `[Source]`

## 7. Interaction states and lifecycle

- **Read / Idle:** Value displays normally with an accessible edit trigger. `[Source]`
- **Hover / Focus:** Subtle highlight or edit icon signals editability. `[Source]`
- **Editing:** Input replaces static text with current value pre-filled and selected/focused; Save and Cancel buttons appear. `[Source]`
- **Saving:** Brief loading/disabled state while async request completes. `[Inferred]`
- **Saved / Cancelled:** Returns to Read mode with updated or original value. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Keep layout shift minimal when transitioning between read and edit states by matching font size, line height, and padding. `[Source]` `[Inferred]`
- Position Save and Cancel buttons close to the input so users do not have to hunt across the screen. `[Source]`

## 9. Copy and microcopy guidance

- Use clear tooltips or `aria-label` text such as "Edit title" rather than generic "Click here". `[Source]` `[External standard]`
- Label action buttons unambiguously ("Save" and "Cancel"). `[Source]`

## 10. Validation, feedback, and error recovery

- If async save fails, remain in edit mode, keep the user's edited value intact, and show an inline error message with retry/cancel options. `[Inferred]`
- Validate required or constrained fields before exiting edit mode. `[Inferred]`

## 11. Keyboard and focus behavior

- Make the read-mode trigger a focusable `<button>` (not just a clickable `<div>` or `<span>` with hover-only cues). `[External standard]`
- On entering edit mode, move focus into the input field. `[Inferred]`
- Support `Enter` (for single-line inputs) to save and `Escape` to cancel, returning focus to the edit trigger when exiting edit mode. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 2.1.1 (Keyboard):** Edit mode must be reachable and operable via keyboard, not hover-only. `[External standard]`
- **WCAG 2.2 SC 4.1.2 (Name, Role, Value):** Announce the edit trigger's role and current value clearly, and ensure Save/Cancel buttons have accessible names (especially if icon-only). `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Never rely on hover alone to reveal that a field is editable, because touch devices have no hover state; show a subtle persistent edit icon or clear button affordance. `[Inferred]`

## 14. Performance and perceived latency

- Use optimistic UI updates only when failure is rare and rollback is clean; otherwise show a crisp inline saving indicator. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Enforce authorization checks on both UI visibility (do not show edit affordances to read-only users) and the server-side update endpoint. `[Inferred]`

## 16. Edge cases and failure modes

- **Blur vs Cancel conflict:** Auto-saving on blur can accidentally trigger when the user clicks the Cancel button; handle blur carefully or require explicit Save/Enter. `[Inferred]`
- **Empty values:** If a user clears a non-required field, provide a clear placeholder/edit button so the field does not collapse to zero width and become unclickable. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Making editable text look identical to static text with no focusable button or icon, especially on touch screens. `[Inferred]`
- Using `<div>` click handlers without keyboard support. `[External standard]`
- Discarding the user's draft text on a transient network error. `[Inferred]`

## 18. Implementation notes for agents

- Render a read-mode `<button>` (or text + dedicated edit `<button>`) that toggles to an inline `<form>` with `<input>`, Save (`type="submit"`), and Cancel (`type="button"`). `[Inferred]`
- Restore focus to the read-mode edit button upon save or cancel. `[External standard]`

## 19. Verification and test checklist

- Verify keyboard users can open edit mode, edit, save with Enter, and cancel with Escape. `[External standard]`
- Verify focus moves into the input on open and returns to the edit trigger on close. `[External standard]`
- Verify touch users see an edit affordance without hovering. `[Inferred]`
- Verify failed saves keep edit mode open and display an error. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 1 screenshot example illustrating an inline-editable page title. `[Source]`

## 21. Related patterns

- [Autosave](autosave.md): alternative when edits should persist continuously without explicit Save clicks. `[Inferred]`
- [Drag and drop](drag-and-drop.md): another direct-manipulation pattern for in-page changes. `[Inferred]`
- [Undo](undo.md): useful for reversing accidental inline edits. `[Inferred]`

## 22. Open gaps and unknowns

- Specific UI details from the 1 source screenshot are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/InplaceEditor `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
