# WYSIWYG

## 1. Pattern identity

- **Name:** WYSIWYG `[Source]`
- **Also known as:** What You See Is What You Get `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/WYSIWYG `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users want to author richly formatted text and embedded media without needing to know HTML or markup syntax. `[Source]`

## 3. When to use

- Use when non-technical users need to see how their formatted content will look upon publication while editing. `[Source]`
- Use to lower the barrier for adding headings, lists, links, and media without raw HTML, Markdown, or Textile syntax. `[Source]`
- Use when users care about visual polish and iteratively tweaking formatting details. `[Source]`

## 4. When not to use

- Do not use when strict, minimal, clean HTML/Markdown output is required and bloated markup is unacceptable. `[Source]`
- Do not use when target browsers or environments cannot reliably support rich-text editing APIs. `[Source]`

## 5. Solution mechanics

1. Replace or enhance a standard `<textarea>` with a rich-text editor surface that renders formatted output directly inside the editable area. `[Source]`
2. Provide a formatting toolbar tailored to the product's actual needs (disable unnecessary controls like arbitrary font colors/sizes, or restrict styling to predefined semantic classes). `[Source]`
3. Persist structured rich content (HTML or structured JSON AST) and synchronize it cleanly with form submission or [Autosave](autosave.md). `[Source]` `[Inferred]`

## 6. Rationale and user psychology

Originated in desktop word processors, WYSIWYG removes the cognitive gap between authoring and final presentation. `[Source]` Seeing formatted results immediately boosts user confidence and encourages polished content creation. `[Source]`

## 7. Interaction states and lifecycle

- **Idle / Empty:** Displays placeholder prompt inside the editable canvas and an active/ready toolbar. `[Inferred]`
- **Editing / Selection:** Toolbar buttons reflect active formatting at the current cursor/selection (e.g., Bold, Heading, Link). `[Inferred]`
- **Embedded media / Dialog:** Inserting links or images opens an inline popover or modal without losing cursor position. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Group toolbar controls logically (text styles, lists, links/media, undo/redo) and keep the toolbar sticky or easily reachable for long documents. `[Inferred]`
- Style the editor canvas to match the typography and width of the published destination. `[Source]` `[Inferred]`

## 9. Copy and microcopy guidance

- Provide clear tooltips with [Keyboard Shortcuts](keyboard-shortcuts.md) on every toolbar icon (for example, "Bold (Ctrl+B)"). `[Inferred]`

## 10. Validation, feedback, and error recovery

- Strip or normalize messy formatting when users paste from external word processors (Word, Google Docs) so layout does not break. `[Inferred]`
- Provide reliable [Undo](undo.md) / Redo across formatting and typing actions. `[Inferred]`

## 11. Keyboard and focus behavior

- Implement toolbar navigation using a roving `tabindex` (`role="toolbar"`) so users can Tab into the toolbar, move between buttons with Arrow keys, and return to the editing canvas smoothly. `[External standard]`
- Support standard formatting shortcuts (`Ctrl/Cmd+B`, `I`, `U`, `Z`) and ensure `Tab` inside the editor either indents lists or moves focus cleanly (documenting `Escape` to exit if `Tab` is captured). `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 2.1.2 (No Keyboard Trap):** If `Tab` indents text inside the editor, provide a documented, standard way (such as `Escape` then `Tab`) to move focus out of the editor. `[External standard]`
- **WCAG 2.2 SC 4.1.2 (Name, Role, Value):** All toolbar buttons must have accessible labels and `aria-pressed` states indicating active formatting. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- On mobile viewports, keep the formatting toolbar compact or horizontally scrollable above the virtual keyboard without obscuring the cursor. `[Inferred]`

## 14. Performance and perceived latency

- Lazy-load heavy rich-text editor bundles only on routes/views where editing is active. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- **Critical:** Always sanitize WYSIWYG HTML output on the server (using a strict allowlist sanitizer) before storing or rendering to other users, because rich-text editors produce HTML that can carry XSS payloads if tampered with. `[Inferred]`

## 16. Edge cases and failure modes

- **Pasted bloat:** Pasting from rich external documents injects inline styles and `<span>` tags; configure paste-cleaning rules. `[Source]` `[Inferred]`
- **Empty HTML:** Editors often leave `<p><br></p>` when cleared; check for visible text/media content rather than raw string length when validating required fields. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Exposing every possible font family, color, and size button when only semantic headings, bold/italic, links, and lists are needed. `[Source]`
- Trusting client-side WYSIWYG HTML without server-side sanitization. `[Inferred]`
- Trapping keyboard users inside the editor with no way to Tab out. `[External standard]`

## 18. Implementation notes for agents

- Prefer modern schema-driven editors (e.g., ProseMirror/TipTap/Lexical-style structured models) over raw `document.execCommand`, which is deprecated and inconsistent across browsers. `[Inferred]`
- Restrict enabled extensions/marks to the exact subset your design system supports. `[Source]`

## 19. Verification and test checklist

- Verify pasting from Word/Docs strips disallowed inline styles. `[Inferred]`
- Verify server-side HTML sanitization strips `<script>`, `onerror`, and `javascript:` URLs. `[Inferred]`
- Verify keyboard users can reach the toolbar, toggle formats, and exit the editor without a trap. `[External standard]`
- Verify empty-state validation treats `<p><br></p>` as empty. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 1 screenshot example and discusses customizing editor toolbars and browser/HTML trade-offs. `[Source]`

## 21. Related patterns

- [Preview](livepreview.md): separate-pane alternative when authoring in Markdown or raw markup. `[Inferred]`
- [Autosave](autosave.md): protects long-form rich text from accidental loss. `[Inferred]`
- [Undo](undo.md): essential for reversing formatting and content edits. `[Inferred]`
- [Keyboard Shortcuts](keyboard-shortcuts.md): standardizes formatting commands (`Ctrl+B`, `Ctrl+I`). `[Inferred]`

## 22. Open gaps and unknowns

- Specific editor UI from the 1 source screenshot is not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/WYSIWYG `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
