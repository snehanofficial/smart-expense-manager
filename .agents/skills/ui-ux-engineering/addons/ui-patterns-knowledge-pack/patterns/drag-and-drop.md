# Drag and drop

## 1. Pattern identity

- **Name:** Drag and drop `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/drag-and-drop `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users need to move or reorder one or more objects across an interface without navigating away or using multi-step menus. `[Source]`

## 3. When to use

- Use when direct manipulation (WYSIWYG-style spatial interaction) makes complex tasks faster or clearer than form fields. `[Source]`
- Use when users should reorder lists, move items between containers, or upload files without leaving the current page. `[Source]`
- Use when the spatial relationship between source and target is visually obvious. `[Inferred]`

## 4. When not to use

- Do not use as the sole mechanism for moving or reordering items, because pointer-based dragging is not universally accessible. `[Source]`
- Do not use when precision placement is difficult on small viewports or when simple up/down controls or dropdowns are faster. `[Inferred]`

## 5. Solution mechanics

1. Mark draggable items with a clear grab affordance (such as a drag handle) and pointer feedback on hover. `[Inferred]`
2. On drag start, lift or highlight the dragged item and render valid drop targets with distinct visual boundaries. `[Inferred]`
3. Show a live insertion placeholder or target highlight as the item moves over valid drop zones. `[Inferred]`
4. Commit the move or reorder on drop, and update the underlying state immediately (or optimistically with rollback on failure). `[Inferred]`
5. Always provide a non-drag alternative (such as move up/down buttons, a "Move to..." menu, or keyboard reordering) alongside drag and drop. `[Source]`

## 6. Rationale and user psychology

Direct manipulation leverages physical-world mental models of picking up and placing objects. `[Source]` This reduces cognitive friction for spatial tasks like sorting lists, organizing boards, or dropping files into an upload zone. `[Source]`

## 7. Interaction states and lifecycle

- **Idle:** Item shows a subtle drag handle or cursor cue (`grab`). `[Inferred]`
- **Dragging:** Cursor changes (`grabbing`), dragged element becomes semi-transparent or elevated, and valid drop zones highlight. `[Inferred]`
- **Over valid target:** Target displays an insertion line, slot highlight, or active border. `[Inferred]`
- **Over invalid target:** Target remains unhighlighted or shows a disallowed state; dropping cancels and returns the item to its origin. `[Inferred]`
- **Dropped / Committed:** Item settles into its new position and state persists. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Place drag handles consistently (typically on the leading edge of list items or card headers) so users know what can be dragged without accidentally triggering text selection. `[Inferred]`
- Keep drop zones large enough to hit comfortably without pixel-hunting. `[Inferred]`

## 9. Copy and microcopy guidance

- Label drop zones clearly when empty (for example, "Drop files here or click to browse"). `[Inferred]`
- Announce reorder or move outcomes concisely to assistive technologies (for example, "Moved Item A to position 2"). `[External standard]`

## 10. Validation, feedback, and error recovery

- Reject invalid drops cleanly by snapping the item back to its original position. `[Inferred]`
- If an asynchronous reorder or upload fails after drop, revert the visual order and show a clear, actionable error message. `[Inferred]`
- Pair destructive or large batch moves with an [Undo](undo.md) option. `[Inferred]`

## 11. Keyboard and focus behavior

- Support keyboard alternatives for every drag action: allow focusing the item or handle, activating reorder mode (Space or Enter), moving with Arrow keys, and confirming or cancelling with Enter or Escape. `[External standard]`
- Alternatively, provide focusable action buttons (Move up, Move down, Move to group) reachable via Tab. `[Source]` `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 2.5.7 (Dragging Movements):** Any functionality that uses a dragging movement for operation must be achievable by a single pointer without dragging, unless dragging is essential. `[External standard]`
- **WCAG 2.2 SC 2.1.1 (Keyboard):** All drag-and-drop actions must have full keyboard equivalents. `[External standard]`
- Use `aria-grabbed` alternatives via live regions (`aria-live="polite"` or `assertive`) to announce picked-up, moved, and dropped states to screen readers. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- On touch devices, distinguish scrolling from dragging by requiring either a dedicated drag handle or a deliberate long-press before drag activation. `[Inferred]`
- Ensure drag handles and alternative move buttons meet at least 24x24 CSS px (prefer 44x44 CSS px) touch targets. `[External standard]`

## 14. Performance and perceived latency

- Use GPU-composited transforms (`transform: translate3d`) during drag rather than mutating layout properties (`top`/`left`) to keep motion smooth. `[Inferred]`
- Debounce or throttle expensive collision checks and server persistence calls until drop or settled intervals. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- When accepting file drops, validate file types, extensions, and size limits on both client and server before processing or uploading. `[Inferred]`
- Sanitize filenames and prevent directory traversal or unexpected script execution from dropped content. `[Inferred]`

## 16. Edge cases and failure modes

- **Auto-scroll near viewport edges:** Long lists or boards must scroll smoothly when the user drags near the top or bottom edge. `[Inferred]`
- **Window blur / pointer leave:** Cancel or safely settle the drag if the pointer leaves the window or another modal interrupts the interaction. `[Inferred]`
- **Nested drop zones:** Prevent event bubbling ambiguity when draggable items live inside draggable containers. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Shipping drag-only interactions with no keyboard or single-click fallback. `[Source]` `[External standard]`
- Making an entire text-heavy card draggable without disabling conflicting text selection or providing a dedicated handle. `[Inferred]`
- Failing to show where the item will land before the user releases the pointer. `[Inferred]`

## 18. Implementation notes for agents

- Prefer native HTML5 Drag and Drop only for external file drops or cross-window transfers; for in-page list/board sorting, prefer pointer-event libraries or custom pointer handlers that support touch, keyboard, and screen-reader announcements cleanly. `[Inferred]`
- Always pair the drag interaction with explicit single-pointer and keyboard controls (buttons or menu) in the same component API. `[External standard]`

## 19. Verification and test checklist

- Verify pointer drag reorders or moves items accurately and persists state. `[Inferred]`
- Verify keyboard-only users can reorder or move items without a mouse. `[External standard]`
- Verify single-pointer users can complete the same move/reorder without dragging (WCAG 2.5.7). `[External standard]`
- Verify screen readers announce item pickup, position changes, and drop confirmation. `[External standard]`
- Verify failed server saves roll back UI state cleanly. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 1 screenshot example illustrating direct-manipulation drag and drop. `[Source]`

## 21. Related patterns

- [Inplace Editor](inplaceeditor.md): direct manipulation for editing values in place without page navigation. `[Inferred]`
- [Undo](undo.md): safety net for reversing accidental moves or drops. `[Inferred]`
- [Keyboard Shortcuts](keyboard-shortcuts.md): faster non-pointer alternatives for frequent actions. `[Inferred]`

## 22. Open gaps and unknowns

- Specific visual examples from the source screenshot are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/drag-and-drop `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
