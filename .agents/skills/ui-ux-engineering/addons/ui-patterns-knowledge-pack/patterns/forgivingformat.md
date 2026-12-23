# Forgiving Format

## 1. Pattern identity

- **Name:** Forgiving Format `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/ForgivingFormat `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users want to enter data quickly in their own natural format and let the system interpret and normalize it into structured data. `[Source]`

## 3. When to use

- Use when explicit dropdowns, radio buttons, or multi-part fields make simple data entry feel overly tedious. `[Source]`
- Use when the task's importance does not justify a slow, multi-step form. `[Source]`
- Use for a narrowly defined domain (such as a location, a date/time, or a search query) where a parser can reliably interpret common variations. `[Source]`

## 4. When not to use

- Do not use for open-ended, arbitrary requests where the parser cannot reliably disambiguate user intent. `[Source]`
- Do not use when strict, unambiguous syntax is faster or required; use [Structured Format](structuredformat.md) instead. `[Inferred]`

## 5. Solution mechanics

1. Provide a single flexible text input instead of forcing users through multiple rigid subfields. `[Source]`
2. Nudge users toward easily parseable phrasing through a helpful [Input Prompt](inputprompt.md) or example. `[Source]`
3. Parse the user's input on the client or server across common formats and synonyms (for example, `tomorrow 3pm`, `12/01/2026`, or `Dec 1`), converting it into a canonical value. `[Source]` `[Inferred]`
4. Show the interpreted result back to the user so they can confirm or correct any ambiguity. `[Inferred]`

## 6. Rationale and user psychology

Forgiving Format shifts complexity from the user interface to the software parser, saving screen space and lowering the barrier to entry. `[Source]` Users can focus on their goal rather than memorizing exact punctuation or format rules. `[Source]`

## 7. Interaction states and lifecycle

- **Empty:** Shows clear prompt with natural examples. `[Source]`
- **Typing / Parsing:** System interprets input live or on blur/submit. `[Source]` `[Inferred]`
- **Interpreted / Confirmed:** Displays the resolved structured value (e.g., "Scheduled for Tue, Dec 1 at 3:00 PM") alongside or below the input. `[Inferred]`
- **Ambiguous / Unrecognized:** Offers suggestions or falls back to a picker/structured correction. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Place a compact interpreted-value preview or chip directly below or inside the input area so users can verify the parser's guess immediately. `[Inferred]`

## 9. Copy and microcopy guidance

- Provide 1-2 natural examples in the helper text or prompt (e.g., "Try 'next Tuesday 2pm' or '2026-12-01'") to guide users without restricting them. `[Source]` `[Inferred]`

## 10. Validation, feedback, and error recovery

- Always show what the system understood (especially for ambiguous dates like `01/02/2026` vs `Feb 1` vs `Jan 2`) and let the user adjust it easily. `[Inferred]`
- If parsing fails, explain what could not be understood without clearing the user's typed text. `[Inferred]`

## 11. Keyboard and focus behavior

- Standard single-input Tab/Enter behavior; if live autocomplete/interpretation suggestions appear, support Arrow keys and Escape to dismiss. `[External standard]`
- **Focus management:** When normalizing/reformatting a user's input on blur, keep focus movement predictable and never bounce focus back into an exited field unless explicit error recovery requires it. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 3.3.2 (Labels or Instructions):** Keep a persistent visible label and example hint outside the disappearing placeholder. `[External standard]`
- **WCAG 2.2 SC 4.1.3 (Status Messages):** Announce the parsed interpretation politely (`aria-live="polite"`) when it resolves or changes significantly. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Works well on mobile because a single text field avoids tapping through many tiny dropdowns. `[Inferred]`

## 14. Performance and perceived latency

- Debounce server-side natural-language parsing or run lightweight deterministic parsers client-side for instant feedback. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Sanitize and strictly validate the parsed output on the server before storing or executing queries. `[Inferred]`

## 16. Edge cases and failure modes

- **Locale ambiguity:** `04/05/2026` means April 5 in the US and May 4 in Europe; use the user's locale and display the resolved month name explicitly. `[Inferred]`
- **Partial matches:** Avoid silently discarding unrecognized trailing tokens (e.g., "tomorrow at 3pm in Room B" dropping "Room B" without warning). `[Inferred]`

## 17. Anti-patterns and common mistakes

- Silently guessing an ambiguous value without showing the user what was interpreted. `[Inferred]`
- Using Forgiving Format for unbounded open-ended prompts where failure rates are high. `[Source]`

## 18. Implementation notes for agents

- Implement a deterministic normalizer/parser for the target domain (dates, phone numbers, addresses, durations) and render a live confirmation badge showing the canonical parsed value. `[Source]` `[Inferred]`

## 19. Verification and test checklist

- Verify common format variations parse to the same canonical value. `[Source]`
- Verify ambiguous inputs display the resolved interpretation clearly for user confirmation. `[Inferred]`
- Verify unrecognized inputs preserve user text and show helpful recovery guidance. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 6 screenshot examples of forgiving format inputs. `[Source]`

## 21. Related patterns

- [Structured Format](structuredformat.md): counterpart when strict, predictable format is better than flexible parsing. `[Source]`
- [Calendar Picker](calendarpicker.md): often paired with forgiving date inputs for visual fallback. `[Source]`
- [Input Prompt](inputprompt.md): nudges users toward easily parseable phrasing. `[Source]`

## 22. Open gaps and unknowns

- Specific examples from the 6 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/ForgivingFormat `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
