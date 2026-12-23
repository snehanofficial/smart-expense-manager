# Input Prompt

## 1. Pattern identity

- **Name:** Input Prompt `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/InputPrompt `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users need a clear, immediate cue inside or on an empty control showing what to type or select. `[Source]`

## 3. When to use

- Use inside dropdowns ("Select country") and text inputs ("Search...", "Enter city") to clarify expected input. `[Source]`
- Use alongside a visible label to give a concrete example or call to action. `[Source]`
- Use in very compact forms (such as a single search bar) where space is tight, provided an accessible label (`aria-label` or visually hidden `<label>`) is still present. `[Source]` `[External standard]`

## 4. When not to use

- Do not use an input prompt/placeholder as a complete replacement for persistent `<label>`s in multi-field forms, because prompts disappear on focus and hurt memory and accessibility. `[Source]` `[External standard]`

## 5. Solution mechanics

1. Display a concise prompt inside an empty input or as the default unselected option of a dropdown. `[Source]`
2. For dropdowns, start prompts with "Select..." or "Choose..."; for text fields, start with an action verb + noun (for example, "Enter city", "Search products"). `[Source]`
3. Clear the prompt automatically as soon as the user focuses or begins typing (standard HTML `placeholder` behavior), and restore it if the field is left empty. `[Source]`

## 6. Rationale and user psychology

Users scan forms rapidly and often skip reading separate labels carefully. `[Source]` Placing an action-oriented prompt directly inside the input draws immediate attention to what is expected, though persistent labels remain necessary so context is not lost once typing begins. `[Source]`

## 7. Interaction states and lifecycle

- **Empty / Unfocused:** Prompt text appears in muted contrast inside the input (or as the initial dropdown option). `[Source]`
- **Focused / Typing:** Prompt disappears (via native `placeholder`) so the user can type freely; persistent external label remains visible. `[Source]` `[External standard]`
- **Filled:** User's entered value is displayed in full-contrast text. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Style prompt text in a lighter/muted color than actual user input so users do not mistake an empty field for a pre-filled value (while still meeting contrast requirements). `[Inferred]` `[External standard]`

## 9. Copy and microcopy guidance

- Keep prompts short (2-4 words): "Select a role", "Enter email address", "Search by name". `[Source]` `[Inferred]`
- Do not repeat the exact label word-for-word (e.g., Label: "Email", Placeholder: "Email"); instead use the prompt for a helpful example ("you@example.com"). `[Inferred]`

## 10. Validation, feedback, and error recovery

- Ensure an empty dropdown prompt option (e.g., `<option value="">Select...</option>`) fails required validation if the user does not pick a real option. `[Inferred]`

## 11. Keyboard and focus behavior

- Ensure placeholder/prompt text never acts as a real `<input value="...">` that the user has to manually backspace/delete before typing. `[Inferred]`
- **Keyboard & focus:** Keep visible `<label>` elements clickable to focus the input, and ensure placeholder hints never disappear in a way that removes critical instructions once focused. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 3.3.2 (Labels or Instructions) & SC 1.3.1 (Info and Relationships):** Never rely on `placeholder` alone as a field's label; always pair with a `<label>` (visible preferred, or `aria-label` for single-field search bars). `[External standard]`
- **WCAG 2.2 SC 1.4.3 (Contrast - Minimum):** Placeholder text must meet 4.5:1 contrast ratio against the input background. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Keep prompt text short enough that it does not truncate awkwardly on narrow mobile inputs. `[Inferred]`

## 14. Performance and perceived latency

- Use native HTML `placeholder` attributes rather than custom JavaScript focus/blur value-swapping scripts. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Not stated in source; avoid putting real user PII in example prompts. `[Inferred]`

## 16. Edge cases and failure modes

- **Pre-filled value vs prompt:** Legacy JS implementations that set `input.value = "Enter name"` risk submitting the prompt string as real user data; always use native `placeholder`. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Removing `<label>` elements and using `placeholder` as the only label in multi-field forms. `[Source]` `[External standard]`
- Using `value="Search..."` instead of `placeholder="Search..."`, forcing users to delete the prompt or submitting it accidentally. `[Inferred]`
- Low-contrast grey placeholder text that is unreadable. `[External standard]`

## 18. Implementation notes for agents

- Always pair `<label for="id">` with `<input id="id" placeholder="...">`. For `<select>`, use a disabled or empty-value first `<option value="">Select...</option>`. `[Source]` `[External standard]`

## 19. Verification and test checklist

- Verify every input has an accessible `<label>` (or `aria-label` for standalone search). `[External standard]`
- Verify placeholder text has >= 4.5:1 contrast. `[External standard]`
- Verify submitting an untouched field does not submit the prompt text as a value. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 5 screenshot examples showing prompts in text fields and dropdowns. `[Source]`

## 21. Related patterns

- [Fill in the Blanks](fillintheblanks.md): uses input prompts inside sentence-structured forms. `[Source]`
- [Good Defaults](gooddefaults.md): pre-fills an actual submittable value, whereas Input Prompt only shows a non-submitted cue. `[Inferred]`
- [Structured Format](structuredformat.md): often uses prompts to show expected format examples. `[Inferred]`

## 22. Open gaps and unknowns

- Specific UIs from the 5 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/InputPrompt `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
