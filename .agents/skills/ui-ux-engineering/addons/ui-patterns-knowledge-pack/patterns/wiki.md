# Wiki

## 1. Pattern identity

- **Name:** Wiki `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Community driven `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Wiki `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Teams or communities need a collaborative repository where multiple users can create, edit, link, and maintain evergreen shared knowledge. `[Source]`

## 3. When to use

- Use when you want community members or team members to collaboratively author and keep documentation or knowledge bases up to date over time. `[Source]`
- Use for internal intranets, knowledge management, or community-maintained reference collections. `[Source]`

## 4. When not to use

- Do not use for authoritative, immutable publisher content such as Terms of Service, legal notices, or official policy statements. `[Source]`
- Do not use for time-bound, chronological content like news articles or blog posts that age out rather than being continuously updated. `[Source]`

## 5. Solution mechanics

1. Allow authorized users (or the public, depending on governance) to create new wiki pages and edit existing pages directly in the browser using a simple markup language or [WYSIWYG](wysiwyg.md) editor. `[Source]` `[Inferred]`
2. Interconnect pages via hyperlinks so related concepts form a browsable, searchable knowledge graph. `[Source]`
3. Keep every edit under full version control so any change can be inspected (diffs) and rolled back to an earlier revision. `[Source]`

## 6. Rationale and user psychology

Wikis lower the barrier to collaborative knowledge creation while protecting content through transparent revision history and easy rollback. `[Source]` Shared ownership keeps evergreen documentation current far more cost-effectively than centralized bottlenecks. `[Source]`

## 7. Interaction states and lifecycle

- **Read Mode:** Cleanly formatted page with table of contents, cross-links, last-updated metadata, and an "Edit" / "History" action. `[Source]` `[Inferred]`
- **Edit Mode:** Simple markup or rich-text editor with Preview, optional edit summary, and Save/Cancel. `[Source]` `[Inferred]`
- **Revision History:** Chronological list of versions with diff comparison and one-click rollback. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Keep reading view clean and distraction-free; place Edit, History, and Search controls in a predictable header bar. `[Inferred]`
- Visually distinguish broken/uncreated internal wiki links (e.g., red links) from existing pages if red-linking is supported. `[Inferred]`

## 9. Copy and microcopy guidance

- Encourage contributors to write brief edit summaries ("Updated API endpoint examples") to make revision history scannable. `[Inferred]`

## 10. Validation, feedback, and error recovery

- Detect concurrent edit conflicts (optimistic locking on revision ID) and show a merge/diff view rather than silently overwriting another user's simultaneous edit. `[Inferred]`
- Rely on version history rollback as the primary recovery mechanism against mistakes or vandalism. `[Source]`

## 11. Keyboard and focus behavior

- Standard semantic navigation across headings, article links, Edit/History tabs, and editor controls. `[External standard]`
- **Keyboard & focus:** Provide full keyboard access (`Tab`/`Enter`/`Escape`) across View/Edit/History tabs, section edit triggers, and save/discard confirmations, restoring focus to the edited section on save or cancel. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.3.1 (Info and Relationships) & SC 2.4.6 (Headings and Labels):** Enforce clean heading hierarchy (`<h1>`..`<h3>`) in rendered wiki pages and ensure diff views do not rely solely on red/green background colors (use `+`/`-` prefixes or `<ins>`/`<del>` semantics). `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure long tables, code blocks, and diff views scroll horizontally within their own container rather than breaking mobile page width. `[Inferred]`

## 14. Performance and perceived latency

- Index wiki pages for fast full-text search and cache rendered HTML per revision ID so read traffic stays fast. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Sanitize all rendered wiki markup/HTML on the server to prevent stored XSS. `[Inferred]`
- Protect public wikis against spam/vandalism using authentication, rate limits, [Flagging & Reporting](flagging-and-reporting.md), page-locking for sensitive pages, and easy revision rollback. `[Source]` `[Inferred]`

## 16. Edge cases and failure modes

- **Edit conflicts:** Two users saving at the same time must see a conflict resolution prompt rather than silent data loss. `[Inferred]`
- **Broken links on rename:** Redirect old page slugs automatically when a wiki page is renamed. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Putting legal terms or immutable announcements in an open wiki. `[Source]`
- Allowing edits without storing revision history or rollback support. `[Source]`
- Using a wiki as a chronological blog or news feed. `[Source]`

## 18. Implementation notes for agents

- Store immutable page revisions (`pageId`, `version`, `authorId`, `content`, `summary`, `createdAt`) and point the live page to `currentVersion`, enabling instant diffs and non-destructive rollback. `[Source]` `[Inferred]`

## 19. Verification and test checklist

- Verify every edit creates a new revision and rollback restores any prior revision cleanly. `[Source]`
- Verify concurrent edits trigger conflict detection instead of silent overwrite. `[Inferred]`
- Verify rendered wiki content sanitizes XSS payloads. `[Inferred]`
- Verify diff views use `<ins>`/`<del>` or text markers, not color alone. `[External standard]`

## 20. Source examples and evidence

- Source page notes 4 screenshot examples and cites Wikipedia's definition of a wiki. `[Source]`

## 21. Related patterns

- [WYSIWYG](wysiwyg.md): common browser editing surface for non-technical wiki contributors. `[Inferred]`
- [Undo](undo.md): revision rollback is wiki-scale undo. `[Inferred]`
- [Flagging & Reporting](flagging-and-reporting.md): community moderation for spam or vandalism on public wikis. `[Inferred]`
- [Inplace Editor](inplaceeditor.md): section-level inline editing used in modern wikis. `[Inferred]`

## 22. Open gaps and unknowns

- Specific wiki interfaces from the 4 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Wiki `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Wikipedia, "Wiki" (http://en.wikipedia.org/wiki/Wiki). `[Source]`
