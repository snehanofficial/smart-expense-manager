# Fill in the Blanks

## 1. Pattern identity

- **Name:** Fill in the Blanks `[Source]`
- **Also known as:** Natural language form `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/FillInTheBlanks `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users need to enter structured parameters into a system where standard isolated field labels feel unclear, overly wordy, or disconnected from context. `[Source]`

## 3. When to use

- Use when standalone field labels fail to explain what an input means or require long, awkward explanations. `[Source]`
- Use when the inputs naturally fit into a short, readable sentence (such as filter criteria, search queries, or scheduling rules). `[Source]`
- Use when most or all blanks in the sentence are required or strongly expected. `[Source]`

## 4. When not to use

- Do not use for long forms with many inputs, as reading every sentence becomes tiring. `[Source]`
- Do not use when many fields are optional, because leaving blanks unfilled in a sentence feels awkward. `[Source]`
- Do not use if strict multi-language localization is required without per-locale sentence reordering, because grammar order varies across languages. `[Source]`

## 5. Solution mechanics

1. Write a clear, natural-language sentence where each variable parameter is rendered as an inline form control (single-line text input or dropdown). `[Source]`
2. Keep inline controls to the height of a single line of text so sentence flow and readability remain intact. `[Source]`
3. Pair inline text inputs with [Input Prompt](inputprompt.md) placeholders or cues where helpful, and integrate the submit action naturally at the end if appropriate. `[Source]`

## 6. Rationale and user psychology

Humans naturally understand how to complete a sentence. `[Source]` Embedding inputs directly inside prose makes relationships between fields self-explanatory and reduces misinterpretation compared to stacked, disconnected labels. `[Source]`

## 7. Interaction states and lifecycle

- **Default:** Sentence reads smoothly with clear visual distinction between static prose and interactive blanks (underlines, subtle borders, or pill dropdowns). `[Inferred]`
- **Focused / Editing:** Active blank highlights clearly; surrounding sentence remains legible. `[Inferred]`
- **Completed:** Sentence reads as a coherent summary of the user's choices. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Use single-line inputs and compact dropdowns aligned to the text baseline. `[Source]` `[Inferred]`
- Allow sentences to wrap naturally on narrower viewports without breaking an input's inline context. `[Inferred]`

## 9. Copy and microcopy guidance

- Keep sentences concise and conversational; avoid nested clauses that obscure which blank controls what. `[Inferred]`
- Ensure grammatical agreement (singular/plural or articles) still reads cleanly regardless of which option is selected. `[Inferred]`

## 10. Validation, feedback, and error recovery

- Display validation errors below the sentence or in a clear summary referencing the specific blank, rather than cramming error text inside the inline flow and shifting the sentence layout. `[Inferred]`

## 11. Keyboard and focus behavior

- Maintain a natural left-to-right (or reading-order) Tab sequence across the inline controls. `[External standard]`
- **Focus management:** Keep inline inputs in logical DOM reading order so `Tab` advances left-to-right through the sentence without trapping focus or scrambling screen-reader reading order. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.3.1 (Info and Relationships) & SC 4.1.2 (Name, Role, Value):** Every inline input must still have a proper programmatic accessible name (`aria-label` or `aria-labelledby` combining the surrounding sentence context), because screen-reader users navigating by form fields do not automatically see surrounding static text. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure inline inputs and dropdowns have sufficient vertical padding and spacing between lines so touch targets do not overlap (at least 24x24 CSS px, prefer 44x44 CSS px). `[External standard]`

## 14. Performance and perceived latency

- Not stated in source; standard lightweight form rendering applies. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Validate and sanitize all blank values on the server as with any standard form. `[Inferred]`

## 16. Edge cases and failure modes

- **Localization (i18n):** Word order differs across languages (e.g., Subject-Verb-Object vs Subject-Object-Verb), requiring localized sentence templates with positioned slots rather than hardcoded English concatenation. `[Source]` `[Inferred]`
- **Long selected values:** A long dropdown option or typed string can push neighboring words off-line; set sensible `min-width` / `max-width` or truncation. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Cramming 10+ fields into a paragraph-length natural-language form. `[Source]`
- Leaving inline `<input>` elements without `aria-label` or `aria-labelledby`, making them unlabelled to screen readers. `[External standard]`
- Using multi-line textareas inside a sentence flow. `[Source]`

## 18. Implementation notes for agents

- Render inline `<input>` and `<select>` controls styled to align with the surrounding text baseline, and give each control a clear `aria-label` describing its role in the sentence. `[Source]` `[External standard]`
- If i18n is required, use message-format templates with named component slots or fall back to standard labeled form fields. `[Source]` `[Inferred]`

## 19. Verification and test checklist

- Verify every inline blank has a meaningful accessible name in the accessibility tree. `[External standard]`
- Verify Tab order follows the visual sentence order. `[External standard]`
- Verify sentence wrapping on mobile widths does not overlap controls. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 16 screenshot examples (including iTunes smart playlists and Ruby on Rails wiki inline edit sentence). `[Source]`

## 21. Related patterns

- [Input Prompt](inputprompt.md): often used inside the blanks to cue expected values. `[Source]`
- [Rule Builder](rule-builder.md): structured row-based alternative when users need arbitrary numbers of boolean rules. `[Inferred]`
- [Structured Format](structuredformat.md): alternative when strict data syntax matters more than sentence context. `[Inferred]`

## 22. Open gaps and unknowns

- Specific layouts from the 16 source screenshots (beyond iTunes and Ruby on Rails wiki mentions) are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/FillInTheBlanks `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
