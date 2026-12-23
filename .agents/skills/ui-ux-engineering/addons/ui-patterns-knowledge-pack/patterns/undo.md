# Undo

## 1. Pattern identity

- **Name:** Undo `[Source]`
- **Also known as:** Multiple Undo, History, Global Undo `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/undo `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users make mistakes during input or editing and need a fast, reliable way to reverse their actions. `[Source]`

## 3. When to use

- Use wherever user actions can modify or delete data, especially when data loss would be costly. `[Source]`
- Use to encourage safe exploration and experimentation without fear of permanent mistakes. `[Source]`
- Prefer Undo over confirmation warning dialogs ("Are you sure?") for reversible actions. `[Source]`

## 4. When not to use

- Do not promise Undo for actions that are genuinely irreversible externally (such as sending an email after delivery or charging a payment), unless a brief delayed-send grace period is implemented. `[Inferred]`

## 5. Solution mechanics

1. Record user actions or state snapshots in a reversible history stack (supporting multi-level undo and redo when appropriate). `[Source]`
2. Expose Undo through clear UI controls (toolbar Undo button, or a transient toast/banner with an "Undo" action immediately after a delete/move/archive). `[Inferred]`
3. Bind standard platform shortcuts (`Ctrl+Z` / `Cmd+Z` for Undo, `Ctrl+Shift+Z` / `Cmd+Shift+Z` or `Ctrl+Y` for Redo). `[Inferred]`
4. Restore the exact prior state cleanly when Undo is triggered. `[Source]`

## 6. Rationale and user psychology

Humans inevitably make mistakes. `[Source]` Replacing annoying confirmation popups ("Never use a warning when you mean undo") with reversible actions lowers friction, speeds up workflows, and gives users confidence to experiment and learn the interface faster. `[Source]`

## 7. Interaction states and lifecycle

- **Action Performed:** Operation executes immediately (e.g., item archived or deleted) and pushes onto the undo stack. `[Inferred]`
- **Undo Available:** Toast/button shows "Item deleted [Undo]" (or Undo toolbar button becomes enabled). `[Inferred]`
- **Undone:** Previous state is restored; Redo becomes available if supported. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- For list/item actions (delete, archive, move), display a prominent "Undo" button inside a non-blocking toast or inline banner. `[Inferred]`
- For canvas/document editors, place Undo/Redo buttons in the main toolbar and disable them when the stack is empty. `[Inferred]`

## 9. Copy and microcopy guidance

- Name the action being undone when helpful (for example, "Deleted 'Q4 Report'. Undo" or "Undo typing"). `[Inferred]`

## 10. Validation, feedback, and error recovery

- Confirm when Undo completes (toast updates to "Restored" or item reappears smoothly in place). `[Inferred]`
- If a server-backed Undo fails, inform the user clearly so they do not assume the reversal succeeded. `[Inferred]`

## 11. Keyboard and focus behavior

- Support `Ctrl+Z` / `Cmd+Z` for Undo and `Ctrl+Shift+Z` / `Cmd+Shift+Z` (and `Ctrl+Y` on Windows) for Redo. `[Inferred]`
- Ensure toast "Undo" buttons are keyboard-reachable (or triggerable via shortcut) without stealing focus unexpectedly during continuous typing. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 2.2.1 (Timing Adjustable):** If an Undo toast auto-dismisses after a few seconds (e.g., for soft-delete/send-delay), ensure users have enough time to reach and activate it, or keep a Trash/History view as a durable fallback. `[External standard]`
- **WCAG 2.2 SC 4.1.3 (Status Messages):** Announce "Item deleted, Undo available" and "Action undone" politely via `aria-live="polite"`. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Make toast Undo buttons large enough to tap easily (at least 44x44 CSS px hit area) and position them within thumb reach (bottom of screen). `[External standard]`

## 14. Performance and perceived latency

- Store compact command objects (inverse operations) or structural-sharing snapshots rather than cloning huge state trees on every edit. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Ensure server-backed undo/restore endpoints enforce the same ownership and authorization checks as the original action. `[Inferred]`

## 16. Edge cases and failure modes

- **Soft delete vs hard delete:** For destructive actions like deleting records, implement soft-delete with a grace period or Trash folder so Undo works even after a page reload or toast timeout. `[Inferred]`
- **Browser native undo conflict:** Inside text inputs, let native `Ctrl+Z` undo text edits unless the application manages a unified document history. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Throwing "Are you sure?" modal dialogs for trivial, easily reversible actions instead of offering Undo. `[Source]`
- Dismissing an Undo toast in 2 seconds with no Trash/History fallback. `[External standard]`
- Supporting only 1 level of Undo in an editor where multi-step experimentation is common. `[Source]`

## 18. Implementation notes for agents

- Implement a command pattern (`execute()`, `undo()`) or immutable state history stack, and prefer soft-delete + Undo toast over confirmation modals for everyday item deletions. `[Source]` `[Inferred]`

## 19. Verification and test checklist

- Verify Undo restores the exact prior state (data, order, and selection). `[Source]` `[Inferred]`
- Verify multi-level Undo and Redo work in sequence. `[Source]`
- Verify keyboard shortcuts (`Ctrl/Cmd+Z`) and toast Undo buttons both work. `[Inferred]`
- Verify server-backed Undo handles network errors gracefully. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 1 screenshot example and cites Quince, Patternry, Jenifer Tidwell, Michael Zuschlag, Paul Boag, and Aza Raskin ("Never Use a Warning When you Mean Undo"). `[Source]`

## 21. Related patterns

- [Autosave](autosave.md): recommended companion so autosaved mistakes remain reversible. `[Source]`
- [Drag and drop](drag-and-drop.md): benefits from Undo when items are dropped in the wrong place. `[Inferred]`
- [Keyboard Shortcuts](keyboard-shortcuts.md): `Ctrl/Cmd+Z` is a core shortcut expectation. `[Inferred]`

## 22. Open gaps and unknowns

- Specific UI from the 1 source screenshot is not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/undo `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON:
  - Quince, "Undo Design Pattern" (http://quince.infragistics.com/Patterns/Undo.aspx) `[Source]`
  - Patternry.com, "Undo Design Pattern" (http://patternry.com/p=undo/) `[Source]`
  - Jenifer Tidwell, "Multi-level Undo Design Pattern" (http://time-tripper.com/uipatterns/Multi-Level_Undo) `[Source]`
  - Michael Zuschlag, "Goodbye Back Button" (http://www.zuschlogin.com/?p=41) `[Source]`
  - Paul Boag, "The importance of Undo" (https://boagworld.com/usability/the-importance-of-undo) `[Source]`
  - Aza Raskin, "Never Use a Warning When you Mean Undo" (http://alistapart.com/article/neveruseawarning) `[Source]`
