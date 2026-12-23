# Keyboard Shortcuts

## 1. Pattern identity

- **Name:** Keyboard Shortcuts `[Source]`
- **Also known as:** Command Shortcurt `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/keyboard-shortcuts `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users want to execute frequent or repetitive tasks faster without switching back and forth between the keyboard and mouse. `[Source]`

## 3. When to use

- Use when an application has repetitive workflows where moving hands from keyboard to pointer slows users down. `[Source]`
- Use to accelerate power-user commands while keeping standard UI buttons/menus intact for novices. `[Source]`

## 4. When not to use

- Do not assign shortcuts to rare, one-off actions where users will never memorize them. `[Inferred]`
- Do not override standard browser, OS, or assistive-technology shortcuts. `[Source]`

## 5. Solution mechanics

1. Identify the highest-frequency actions in the workflow and map each to a concise key combination. `[Source]`
2. Choose keys using mnemonics (initial letter, or middle/end letter if the initial is taken) or physical proximity for paired commands (such as `C` for Copy and `V` for Paste). `[Source]`
3. Avoid colliding with OS, browser, or existing in-app shortcuts across contexts, and do not repurpose shortcuts users already rely on. `[Source]`
4. Surface shortcut hints inside menu items, button tooltips, and a discoverable shortcut cheat-sheet modal (commonly `?`). `[Source]` `[Inferred]`

## 6. Rationale and user psychology

Keyboard shortcuts let skilled users trigger commands directly via muscle memory, cutting task time, step count, and mental overhead without complicating the interface for beginners. `[Source]` Keeping hands on the keyboard eliminates mode-switching latency between typing and pointing. `[Source]`

## 7. Interaction states and lifecycle

- **Discoverable:** Shortcut badge appears in tooltips, menus, or command palettes. `[Source]`
- **Triggered:** Key combination fires the command immediately (unless suppressed because focus is inside a text input). `[Inferred]`
- **Feedback:** Visual state updates immediately (or toast/inline indicator confirms background actions like Save). `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Display shortcuts right-aligned in dropdown menus or in muted badge/kbd styling inside tooltips so they do not clutter primary labels. `[Inferred]`
- Adapt modifier symbols to the user's platform (`Cmd` on macOS, `Ctrl` on Windows/Linux). `[Inferred]`

## 9. Copy and microcopy guidance

- Use consistent modifier naming (`Ctrl+S` or `⌘S`) across tooltips, menus, and help dialogs. `[Inferred]`
- Group shortcuts by task area in any help overlay. `[Inferred]`

## 10. Validation, feedback, and error recovery

- If a shortcut triggers a destructive action, require confirmation or provide [Undo](undo.md). `[Inferred]`
- Ignore or scope single-key shortcuts when focus is inside `<input>`, `<textarea>`, or `contenteditable` elements so typing does not accidentally fire commands. `[External standard]`

## 11. Keyboard and focus behavior

- Respect native focus order and never trap focus when executing a shortcut. `[External standard]`
- Ensure every shortcut-backed action remains reachable via standard Tab/Enter navigation and menus. `[Source]` `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 2.1.4 (Character Key Shortcuts):** If a shortcut uses only a single letter, punctuation, number, or symbol key (without a modifier like Ctrl/Alt/Cmd), provide a mechanism to turn it off, remap it, or only activate it when the relevant component has focus. `[External standard]`
- **WCAG 2.2 SC 2.1.1 (Keyboard):** Shortcuts are an accelerator, not a substitute for standard keyboard navigation. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Hide or de-emphasize desktop keyboard shortcut hints on touch-only viewports unless an external hardware keyboard is detected. `[Inferred]`

## 14. Performance and perceived latency

- Register a single delegated keydown handler at the appropriate scope rather than attaching listeners to hundreds of individual DOM nodes. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Not stated in source; ensure shortcuts cannot bypass permission checks or trigger disabled actions. `[Inferred]`

## 16. Edge cases and failure modes

- **Keyboard layouts and IMEs:** Non-QWERTY layouts or active Input Method Editors (IMEs) can produce unexpected `key` vs `code` values; test international keyboards and ignore events during `event.isComposing`. `[Inferred]`
- **OS/Browser conflicts:** Shortcuts like `Ctrl+W`, `Ctrl+T`, or `Cmd+Q` are reserved by browsers/OSes and should never be intercepted. `[Source]`

## 17. Anti-patterns and common mistakes

- Intercepting browser-reserved shortcuts or overriding screen-reader navigation keys. `[Source]` `[External standard]`
- Firing single-letter shortcuts while the user is typing in a search box or form field. `[External standard]`
- Shipping hidden shortcuts with zero UI discoverability (no tooltips, menu hints, or help dialog). `[Source]`

## 18. Implementation notes for agents

- Check `event.isComposing`, `event.target` (skip text inputs/editable regions for unmodified/single-key shortcuts), and platform modifiers (`metaKey` on Mac vs `ctrlKey` elsewhere). `[Inferred]`
- Use `<kbd>` elements in documentation, tooltips, and menus for semantic clarity. `[Inferred]`

## 19. Verification and test checklist

- Verify shortcuts work on both macOS (`Cmd`) and Windows/Linux (`Ctrl`). `[Inferred]`
- Verify typing inside `<input>` and `<textarea>` does not trigger global single-key shortcuts. `[External standard]`
- Verify single-character shortcuts can be disabled, remapped, or are scoped to focus (WCAG 2.1.4). `[External standard]`
- Verify shortcut hints appear in tooltips or menus. `[Source]`

## 20. Source examples and evidence

- Source page notes 4 screenshot examples and cites Atlassian Design's Keyboard Shortcuts guidance. `[Source]`

## 21. Related patterns

- [Undo](undo.md): essential safety net for fast keyboard-triggered actions. `[Inferred]`
- [Drag and drop](drag-and-drop.md): keyboard shortcuts and keyboard navigation serve as accessible alternatives to pointer dragging. `[Inferred]`

## 22. Open gaps and unknowns

- Specific shortcut lists from the 4 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/keyboard-shortcuts `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Atlassian Design Library, "Keyboard Shortcuts" (https://design.atlassian.com/product/components/keyboard-shortcuts/). `[Source]`
