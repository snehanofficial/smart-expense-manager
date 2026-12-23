# Good Defaults

## 1. Pattern identity

- **Name:** Good Defaults `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/GoodDefaults `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users need to complete forms or select options where most users share predictable, common answers, and starting from blank fields creates unnecessary friction. `[Source]`

## 3. When to use

- Use when a form has many choices and a strong, evidence-backed majority preference exists. `[Source]`
- Use when contextual signals (locale, current date, timezone, prior user history) allow an accurate, helpful initial guess. `[Source]`
- Use inside multi-step flows (like a [Wizard](wizard.md) or [Settings](settings.md)) where blank fields risk abandonment. `[Source]`

## 4. When not to use

- Do not use for high-stakes consent, privacy, legal, or financial decisions (such as newsletter opt-ins, terms acceptance, or paid add-ons) where users must make an explicit, conscious choice. `[Source]`
- Do not pre-fill values that benefit the business at the user's expense (dark patterns); this erodes trust and backfires. `[Source]`

## 5. Solution mechanics

1. Pre-select or pre-fill inputs (dropdowns, radio groups, checkboxes, date/text fields) with the most common, safe, and user-aligned value. `[Source]`
2. Base defaults on context (for example, current date for a log entry, +30 minutes for a transit planner, or user's detected country/currency). `[Source]` `[Inferred]`
3. Make every default transparent and effortless to override or clear. `[Source]`

## 6. Rationale and user psychology

Good defaults reduce cognitive load and form-completion effort, lowering abandonment on complex forms. `[Source]` Even when a default is not exact for a particular user, it serves as a concrete example and requires no more effort to change than filling an empty field from scratch. `[Source]`

## 7. Interaction states and lifecycle

- **Initial / Pre-filled:** Control displays the selected default value clearly as an active value (unlike a faded [Input Prompt](inputprompt.md)). `[Inferred]`
- **Overridden:** User changes the value; the form respects the user's explicit selection without resetting it on unrelated field changes. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Visually distinguish real pre-filled defaults from empty placeholder prompts so users know the field already has a submittable value. `[Inferred]`
- Note when a default was inferred from context (for example, "Detected: United States (Change)") so users understand why it is selected. `[Inferred]`

## 9. Copy and microcopy guidance

- Keep labels clear and neutral; if a default is recommended, you may label the option "(Recommended)" or "(Default)" concisely. `[Inferred]`

## 10. Validation, feedback, and error recovery

- Ensure default values pass all form validation rules out of the box (never pre-fill an invalid or expired default). `[Inferred]`

## 11. Keyboard and focus behavior

- Standard native control behavior; ensure users can easily clear or replace a pre-filled text default (selecting on focus or providing a clear button for search/filter defaults). `[Inferred]`
- **Keyboard & focus:** Allow keyboard users (`Tab`, Arrow keys, `Space`) to inspect and override any preselected default effortlessly without hidden auto-advancing. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 3.3.2 (Labels or Instructions):** Ensure screen readers announce both the field label and the currently pre-selected default value accurately. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Pre-filling smart defaults is especially valuable on mobile, where typing and scrolling through long `<select>` lists is slow. `[Inferred]`

## 14. Performance and perceived latency

- Compute contextual defaults (such as timezone or locale) synchronously or from cached user profile data without blocking form rendering. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Never pre-check consent, marketing emails, tracking opt-ins, or paid upsells (violates privacy regulations like GDPR and ethical design standards). `[Source]` `[External standard]`
- Never pre-fill sensitive personal data on shared/public terminals without authentication. `[Inferred]`

## 16. Edge cases and failure modes

- **Wrong contextual guess:** IP-based country/currency detection can be wrong on VPNs; always keep the selector editable. `[Inferred]`
- **Unintended submission:** Make sure users review critical defaults (such as shipping address or quantity) before final confirmation. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Pre-checking "Subscribe to marketing emails" or "Add travel insurance" (dark patterns). `[Source]`
- Confusing a placeholder (`placeholder="USA"`) with an actual default (`value="USA"`). `[Inferred]`
- Overwriting a user's manual edit with a default when another field re-renders. `[Inferred]`

## 18. Implementation notes for agents

- Set initial state to safe, user-friendly defaults derived from domain heuristics or user context, while keeping consent/legal checkboxes unchecked (`false`) by default. `[Source]`

## 19. Verification and test checklist

- Verify consent, marketing, and terms checkboxes are never pre-checked. `[Source]`
- Verify pre-filled defaults are valid and submittable without manual intervention. `[Inferred]`
- Verify users can override any default and their override persists across re-renders. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 8 screenshot examples and emphasizes transparent, user-benefiting defaults, especially around consent, privacy, and cost. `[Source]`

## 21. Related patterns

- [Input Prompt](inputprompt.md): shows an example cue without setting a submittable value. `[Inferred]`
- [Settings](settings.md): relies on good defaults for initial preference values. `[Source]`
- [Wizard](wizard.md): uses good defaults to help untrained users complete multi-step tasks. `[Source]`
- [Calendar Picker](calendarpicker.md): uses good defaults for initial dates/times. `[Source]`
### Suitable alternatives & selection trade-offs
- **[Smart Prefill](smartprefill.md) / [Personalization Form](personalizationform.md):** Use Smart Prefill when defaults come from verified account/org data; use Personalization Form when users vary too widely for one safe universal default. `[Original recommendation]`

## 22. Open gaps and unknowns

- Specific UIs from the 8 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/GoodDefaults `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Learning Loop Persuasive Patterns (https://learningloop.io/playbook-collections/persuasive-patterns/) and Behavioral Design Tools Guide (https://learningloop.io/guides/behavioral-design-tools/) referenced in Discussion. `[Source]`
