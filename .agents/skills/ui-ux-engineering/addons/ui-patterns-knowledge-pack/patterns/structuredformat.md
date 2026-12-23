# Structured Format

## 1. Pattern identity

- **Name:** Structured Format `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/StructuredFormat `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users need to enter data quickly into a system, and the input must conform to a strict, predefined format. `[Source]`

## 3. When to use

- Use when multi-control widgets (selects, radio buttons, checkboxes) make frequent everyday data entry unnecessarily slow. `[Source]`
- Use when the effort to complete the form exceeds the perceived value of the user's goal. `[Source]`
- Use for predictable, machine-parseable data types such as postal codes, dates, times, or phone numbers. `[Source]`

## 4. When not to use

- Do not use when user input can be interpreted in multiple valid ways; use [Forgiving Format](forgivingformat.md) instead. `[Source]`
- Do not use for free-form text where rigid formatting creates unnecessary friction. `[Inferred]`

## 5. Solution mechanics

1. Present an input field with a clear label and format hint showing the exact expected structure. `[Source]`
2. Chunk long inputs (such as credit card numbers, phone numbers, or dates) into smaller visual segments or auto-formatted groups. `[Source]`
3. Optionally pair the text field with a helper control (such as a [Calendar Picker](calendarpicker.md) for dates) so novices can pick values while repeat users learn and type the format directly. `[Source]`
4. Enforce or guide character limits and separators cleanly without breaking copy-paste. `[Inferred]`

## 6. Rationale and user psychology

Clear format expectations and chunked inputs reduce transcription and memory errors. `[Source]` Repeat users build muscle memory for the format and complete frequent data-entry tasks much faster, while clean structured input prevents "garbage in, garbage out" data quality issues. `[Source]`

## 7. Interaction states and lifecycle

- **Empty / Default:** Displays label, optional example placeholder, and any static prefix/suffix or segmented slots. `[Inferred]`
- **Focused / Typing:** Cursor advances cleanly across segments or separators; helper picker (if present) remains accessible without stealing focus unexpectedly. `[Inferred]`
- **Valid:** Format matches expected pattern; optional subtle confirmation cue. `[Inferred]`
- **Invalid (on blur or submit):** Highlights the mismatch and states the expected format with an example. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Size the input width to roughly match the expected character length (for example, a 5-digit ZIP field should look short, not full-width). `[Inferred]`
- Place format examples outside the input (in helper text or label) rather than relying solely on placeholders that disappear on focus. `[External standard]`

## 9. Copy and microcopy guidance

- Show a concrete example of the expected format (for example, `YYYY-MM-DD` or `(555) 123-4567`). `[Inferred]`
- Avoid jargon like "invalid regex" in error messages; state the exact format needed. `[Inferred]`

## 10. Validation, feedback, and error recovery

- Validate on blur or submit rather than screaming errors while the user is still mid-entry. `[Inferred]`
- Allow users to paste formatted or unformatted values (for example, pasting `5551234567` or `555-123-4567`) and normalize separators automatically when possible. `[Inferred]`

## 11. Keyboard and focus behavior

- If splitting a value across multiple inputs (such as day/month/year), ensure Tab order is logical and Backspace at the start of a segment does not trap the user. `[Inferred]`
- Prefer a single masked/formatted input over multi-input auto-tabbing when screen-reader clarity and copy-paste reliability matter. `[Inferred]`
- **Focus management:** Preserve natural cursor/selection behavior without unexpectedly jumping focus to the next segment during editing or backspace; only move focus automatically when explicitly warranted and never trap users on blur. `[Original recommendation]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 3.3.2 (Labels or Instructions):** Provide persistent visible labels and format instructions outside the placeholder attribute. `[External standard]`
- **WCAG 2.2 SC 3.3.3 (Error Suggestion):** When a format error is detected, describe the expected format in text. `[External standard]`
- **WCAG 2.2 SC 1.3.5 (Identify Input Purpose):** Include appropriate `autocomplete` attributes (such as `tel`, `postal-code`, `bday`) where applicable. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Set appropriate `inputmode` and `type` attributes (such as `inputmode="numeric"` for digits, `type="tel"` for phone numbers) so mobile devices open the right virtual keyboard. `[External standard]`

## 14. Performance and perceived latency

- Keep input masking and format validation synchronous and lightweight on the client; avoid network round-trips per keystroke. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Never rely on client-side input masks alone for data integrity or security; always re-validate and sanitize structured values on the server. `[Inferred]`

## 16. Edge cases and failure modes

- **International formats:** Rigidly assuming US phone numbers or 5-digit ZIP codes breaks international users; adapt structure rules to the selected country or locale. `[Inferred]`
- **Browser autofill and paste:** Aggressive keystroke masks can strip characters or mangle pasted strings; handle `paste` and `input` events cleanly. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Putting the format rule only in a disappearing `placeholder`. `[External standard]`
- Auto-tabbing across segmented fields in a way that breaks Shift+Tab or editing a previous segment. `[Inferred]`
- Blocking paste or rejecting harmless extra spaces/dashes that could be stripped automatically. `[Inferred]`

## 18. Implementation notes for agents

- Use semantic HTML `<input>` with `inputmode`, `autocomplete`, and `aria-describedby` pointing to persistent format hint text. `[External standard]`
- If a helper widget like a date picker is attached, keep the text input directly editable so power users can type the structured format directly. `[Source]`

## 19. Verification and test checklist

- Verify typing, pasting, and browser autofill all produce valid normalized output. `[Inferred]`
- Verify format hints remain visible while typing. `[External standard]`
- Verify mobile virtual keyboards match the expected data type (`numeric`, `tel`, etc.). `[External standard]`
- Verify error states explain the exact expected format. `[External standard]`

## 20. Source examples and evidence

- Source page notes 2 screenshot examples demonstrating structured input formats. `[Source]`

## 21. Related patterns

- [Forgiving Format](forgivingformat.md): preferred when input can vary in syntax or interpretation. `[Source]`
- [Calendar Picker](calendarpicker.md): helper mechanism often paired with structured date inputs. `[Source]`
- [Input Prompt](inputprompt.md): guiding users with clear cues inside or near empty fields. `[Inferred]`
- [Input Feedback](inputfeedback.md): communicating format validity and errors clearly. `[Inferred]`
### Suitable alternatives & selection trade-offs
- **[Forgiving Format](forgivingformat.md):** Prefer Forgiving Format over strict masks when users paste varied human formats (international phone numbers, dates, freeform names); Structured Format reduces format errors for fixed codes/cards at the cost of higher friction if paste/editing breaks. `[Original recommendation]`
- **[Input Prompt](inputprompt.md):** Use Input Prompt when a simple format hint suffices without constraining typing mechanics. `[Original recommendation]`

## 22. Open gaps and unknowns

- Specific examples shown in the 2 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/StructuredFormat `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
