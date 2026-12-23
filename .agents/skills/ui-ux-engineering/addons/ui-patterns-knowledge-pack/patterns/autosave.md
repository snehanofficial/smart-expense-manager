# Autosave

## 1. Pattern identity

- **Name:** Autosave `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/autosave `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users want their work preserved automatically without having to remember to manually click Save while focused on authoring content. `[Source]`

## 3. When to use

- Use in editors, long forms, drafts, and workspaces where losing unsaved progress due to navigation, timeouts, or crashes would be costly. `[Source]`

## 4. When not to use

- Do not use on destructive or irreversible actions (such as publishing, sending, or financial transactions) where explicit confirmation is required. `[Inferred]`
- Do not silently overwrite shared live state without clear status indicators or version/conflict handling. `[Inferred]`

## 5. Solution mechanics

1. Automatically persist draft state at fixed intervals and/or on meaningful user events (such as field blur, pause in typing, or navigation). `[Source]`
2. Display an unobtrusive save-status indicator (for example, "Saving...", "Saved", or "Saved 2m ago") so users know their state is persisted. `[Source]`
3. Keep an explicit "Save" (or "Save and close") button available even when autosave is active, toggling its label or state between "Save" (uncommitted changes) and "Saved" (synced) to reassure users. `[Source]`
4. Pair autosave with [Undo](undo.md) and a resume prompt when users return to unfinished drafts. `[Source]`

## 6. Rationale and user psychology

Autosave lets users focus on creating content rather than worrying about data loss. `[Source]` Keeping a visible Save control addresses user anxiety ("Did the system actually save my work?") and builds trust, while pairing with a Resume Prompt ensures saved drafts are easy to find again. `[Source]`

## 7. Interaction states and lifecycle

- **Clean / Synced:** Status reads "Saved" (optionally with timestamp). `[Source]` `[Inferred]`
- **Dirty / Unsaved:** User edits content; status updates to "Unsaved changes" and Save button (if present) becomes active. `[Source]` `[Inferred]`
- **Saving:** Brief non-blocking indicator ("Saving..."). `[Inferred]`
- **Saved:** Confirms persistence ("Saved"). `[Source]`
- **Error / Offline:** Clear warning ("Could not save. Retrying..." or "Saved locally offline") with manual retry option. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Place the save-status indicator in a consistent, low-noise header or toolbar slot near the document title or primary actions. `[Inferred]`

## 9. Copy and microcopy guidance

- Use calm, explicit status text: "Saving...", "Saved", "All changes saved", or "Failed to save - Retry". `[Source]` `[Inferred]`

## 10. Validation, feedback, and error recovery

- Allow saving incomplete drafts without blocking on full publish-time validation rules. `[Inferred]`
- If a network save fails, retain the draft in local storage (`localStorage` / `IndexedDB`) and retry automatically with exponential backoff. `[Inferred]`
- Pair with [Undo](undo.md) so accidental edits that get autosaved can still be reversed. `[Source]`

## 11. Keyboard and focus behavior

- Support standard `Ctrl+S` / `Cmd+S` to trigger an immediate manual save (preventing the browser's "Save Page As" dialog when inside the editor) without moving focus. `[Inferred]`
- **Keyboard & focus:** Ensure autosave status updates use a polite live region (`role="status"`) without stealing focus, and keep any manual Save/Retry/Revert action keyboard-operable (`Enter`/`Space`). `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 4.1.3 (Status Messages):** Announce save errors and initial "Saved" confirmations via a polite `aria-live` region, but avoid spamming screen readers on every debounced keystroke save. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Trigger autosave on `visibilitychange` / `pagehide` events in addition to timers, since mobile browsers frequently suspend background tabs. `[Inferred]`

## 14. Performance and perceived latency

- Debounce typing-triggered autosaves (e.g., 1-2 seconds after pause) and send diffs or lightweight payloads rather than hammering the server on every keystroke. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- If caching drafts in `localStorage` on shared devices, clear local drafts on logout and avoid storing sensitive secrets or payment details in unencrypted browser storage. `[Inferred]`

## 16. Edge cases and failure modes

- **Concurrent edits / multi-tab:** Detect stale versions (ETags or `updated_at` timestamps) so one tab does not silently overwrite another. `[Inferred]`
- **Closing tab mid-request:** Use `navigator.sendBeacon` or `keepalive: true` on unload when possible, or warn via `beforeunload` only if uncommitted changes have not yet persisted. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Removing the Save button and status indicator completely, leaving users anxious about whether work is actually saved. `[Source]`
- Running full strict form validation on autosave, preventing partial drafts from being saved. `[Inferred]`
- Silently swallowing save failures without telling the user. `[Inferred]`

## 18. Implementation notes for agents

- Combine debounced input saves + blur saves + `visibilitychange` flush + local draft fallback. `[Source]` `[Inferred]`
- Distinguish "Draft autosave" from explicit "Publish / Submit" actions in both UI copy and backend endpoints. `[Inferred]`

## 19. Verification and test checklist

- Verify edits persist automatically after the debounce interval without clicking Save. `[Source]`
- Verify status indicator transitions cleanly from Dirty -> Saving -> Saved. `[Source]` `[Inferred]`
- Verify offline/network failure shows an error and preserves unsaved changes locally. `[Inferred]`
- Verify `Ctrl+S` / `Cmd+S` triggers immediate save and updates status. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 1 screenshot example and discusses keeping the Save button and pairing with Resume Prompt. `[Source]`

## 21. Related patterns

- [Undo](undo.md): essential companion so autosaved mistakes can be reverted. `[Source]`
- [Resume Prompt](resumeprompt.md): surfaces autosaved unfinished work when the user returns. `[Source]`
- [Inplace Editor](inplaceeditor.md): often combined with async saving. `[Inferred]`
### Suitable alternatives & selection trade-offs
- **Explicit Save + [Undo](undo.md):** Prefer explicit Save for high-risk configuration or shared production records where immediate live persistence risks breaking active consumers; Autosave minimizes data loss in authoring at the cost of needing reliable Undo/version history. `[Original recommendation]`

## 22. Open gaps and unknowns

- Specific UI details from the 1 source screenshot are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/autosave `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
