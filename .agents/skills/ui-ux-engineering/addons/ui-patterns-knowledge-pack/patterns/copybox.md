# Copy Box

## 1. Pattern identity

- **Name**: Copy Box
- **Also known as**: None stated in source
- **Type**: UI Interaction Pattern
- **Category**: Dealing with data
- **Subcategory**: Formatting data
- **Canonical URL**: https://ui-patterns.com/patterns/CopyBox
- **Source completeness**: complete

## 2. Problem it addresses

Users need to read and copy preformatted text (such as code snippets, commands, or ASCII-formatted data) without losing whitespace, indentation, or line breaks [Source].

## 3. Primary user goal

Inspect preformatted text clearly and copy it accurately to paste into another application [Source].

## 4. Underlying interaction model

Isolated preformatted container: a visually distinct block preserves exact characters, spaces, and line breaks using a monospace font and HTML preformatting elements [Source].

## 5. How the pattern works

1. Render the text inside a visually distinct container (using its own background color, font style, and text color) so it stands apart from surrounding prose [Source].
2. Use a monospace typeface so every glyph has equal width and indentation aligns reliably [Source].
3. Wrap the content in `<pre>` (or a `<textarea>`) so the browser preserves line breaks and repeated spaces instead of collapsing them [Source].
4. Optionally provide a one-click copy action and confirmation feedback [Inferred].

## 6. When to use it

- Use when displaying formatted text that users need to copy without losing indentation or line breaks [Source].
- Use when presenting monospace demo code, terminal commands, or ASCII text [Source].

## 7. When not to use it

- Do not use for normal prose paragraphs where natural text wrapping and proportional fonts are easier to read [Inferred].

## 8. Conditions and prerequisites

- Content must be rendered with whitespace-preserving markup (`<pre>` or `<textarea>`) [Source].

## 9. Common variations

- Read-only `<pre>` / `<code>` block for documentation and code snippets [Source].
- `<textarea>` copy box (useful for easy select-all or editable snippets) [Source].
- Copy box enhanced with a dedicated "Copy" button [Inferred].

## 10. Alternative patterns

- [Inplace Editor](inplaceeditor.md) if the primary goal is editing content inline rather than copying preformatted output [Inferred].

## 11. Benefits

- Preserves exact indentation, spacing, and line breaks that standard HTML collapses [Source].
- Visually separates copyable snippets from surrounding instructions [Source].

## 12. Drawbacks and trade-offs

- Long unbroken lines inside `<pre>` can cause horizontal overflow if not handled with scrolling or wrapping rules [Inferred].

## 13. User expectations

Users expect text copied from a copy box to paste cleanly without extra UI chrome (like line numbers or prompt symbols) being included in the clipboard [Inferred].

## 14. Cognitive considerations

Distinct surface styling and monospace typography signal immediately that the content is literal code, command, or machine-readable text [Source, Inferred].

## 15. Relevant interaction states

- Default (readable preformatted block) [Source].
- Text selected / focused [Inferred].
- Copied confirmation (if a copy button is present) [Inferred].

## 16. Accessibility considerations

- Ensure sufficient color contrast between text and the copy box background [External standard].
- If horizontal scrolling is enabled on `<pre>`, ensure it is keyboard-focusable (`tabindex="0"`) with an accessible label [External standard].
- If a copy button is included, announce copy success via an `aria-live` region [External standard].

## 17. Responsive considerations

- Apply `overflow-x: auto` (or controlled wrapping where safe) so long code lines do not break mobile page layout [Inferred].

## 18. Content and information requirements

- Exact preformatted text; keep line numbers or decorative prefixes non-selectable (`user-select: none`) if present [Inferred].

## 19. Typical implementation concerns

- Properly escaping HTML characters inside `<pre>` so tags render as literal text rather than being parsed as DOM elements [Inferred].
### Verification criteria
- Verify the copy button is keyboard-reachable with an explicit accessible name (`Copy <target>`), triggers polite live-region confirmation ("Copied"), handles clipboard-API failure with fallback selection, and preserves whitespace without whole-page horizontal overflow. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Pasting ASCII-formatted text into normal HTML without `<pre>` or `<textarea>`, causing the browser to collapse whitespace onto a single line [Source].
- Including non-selectable or unintended `$ ` prompt characters in the copyable text [Inferred].

## 21. Related patterns

- [Inplace Editor](inplaceeditor.md)

## 22. Ethical considerations

Not stated in source. Avoid hidden clipboard injections (never append unexpected tracking URLs or hidden shell commands beyond what is visibly shown in the box). `[Original recommendation]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/CopyBox
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
