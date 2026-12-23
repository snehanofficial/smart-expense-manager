# Smart Prefill

## 1. Pattern identity

- **Name:** Smart Prefill
- **Also known as:** Autofill, Auto-detection, Prefilled Fields
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Setting up
- **Canonical URL:** https://ui-patterns.com/patterns/SmartPrefill
- **Source completeness:** Complete

## 2. Problem it addresses

Setup flows often force users to manually type details the product can already infer, such as their name, company, language, or time zone `[Source]`.

## 3. Primary user goal

Complete setup rapidly by confirming accurate pre-populated values instead of typing everything from scratch `[Source]`.

## 4. Underlying interaction model

Infer-and-confirm input: the system derives candidate field values from trusted signals (email domain, device locale, social login profile), sanitizes them, displays them transparently as editable fields, and awaits user confirmation `[Source]`.

## 5. How the pattern works

1. Infer values only from signals the user expects the product to have (such as company name from a work email domain, language/time zone from device settings, or name/photo from social login) `[Source]`.
2. Sanitize inferred strings before display (for example, stripping `+alias` tags from email local-parts and normalizing capitalization) `[Source]`.
3. Present prefilled values clearly marked as detected for user confirmation, never submitting them silently `[Source]`.
4. Keep every prefilled field directly editable in one step `[Source]`.
5. For defaults that widen access (such as auto-joining anyone with the same company email domain), state the impact explicitly and make it easy to opt out `[Source]`.

## 6. When to use it

- When reliable signals exist (work email domain, social login profile, device locale, or location) `[Source]`.
- When inferred values are easy for the user to verify and edit `[Source]`.
- When typing is high-friction, such as on mobile devices `[Source]`.

## 7. When not to use it

- When the inference is unreliable or sensitive `[Source]`.
- When users would be surprised or unsettled that the product knows the information `[Source]`.

## 8. Conditions and prerequisites

- Sanitization and validation pipeline for inferred values `[Source]`.
- Transparent attribution of where non-obvious inferences came from `[Source]`.

## 9. Common variations

- **Inline prefilled form fields:** Standard inputs pre-populated with sanitized guesses `[Source]`.
- **Confirmation banner/line:** Displaying detected settings (such as time zone) with an inline "Change" link `[Source]`.

## 10. Alternative patterns

- [Good Defaults](gooddefaults.md): Uses sensible universal presets rather than user-specific inferred values `[Source]`, `[Inferred]`.

## 11. Benefits

- Reduces typing effort and setup time, lowering abandonment `[Source]`.
- Signals attentiveness when guesses are accurate `[Source]`.

## 12. Drawbacks and trade-offs

- A wrong or messy guess (like leaving `+alias` in a name) is worse than an empty field and erodes trust `[Source]`.
- Invasive inferences (knowing employer or contacts unexpectedly) trigger privacy alarm `[Source]`.
- Because of Status Quo Bias, users often accept prefilled access settings without realizing they widened permissions `[Source]`.

## 13. User expectations

- Users expect prefilled values to be clean, accurate, and immediately editable `[Source]`.
- Users expect to see and confirm inferred values before they are saved `[Source]`.

## 14. Cognitive considerations

- Confirmation requires far less cognitive and motor effort than recall and typing `[Source]`.
- Leverages Status Quo Bias: most users leave preset values untouched, making accuracy and safe access defaults critical `[Source]`.

## 15. Relevant interaction states

- Detected/prefilled state (marked as inferred, editable) `[Source]`.
- User-edited state (manual override preserved) `[Source]`.
- Unresolved/empty state (when confidence is low, leave blank rather than guessing badly) `[Inferred]`.

## 16. Accessibility considerations

- Announce detected helper text via `aria-describedby` so screen reader users know a field was prefilled and can be edited `[External standard]`.
- Ensure inline "Change" triggers are keyboard-focusable buttons `[External standard]`.

## 17. Responsive considerations

- Especially valuable on mobile viewports where typing long company names or selecting time zones is tedious `[Source]`.

## 18. Content and information requirements

- Brief provenance or confirmation text (for example, "We set your time zone to Central European Time. Change.") `[Source]`.
- Clear explanation for any pre-checked workspace-sharing or domain-matching option `[Source]`.
- **Information architecture placement:** Apply prefill transparently inside existing setup/checkout form sections without creating extra intermediate confirmation screens. `[Original recommendation]`

## 19. Typical implementation concerns

- Stripping email aliases (`+tag`), punctuation, and fixing casing before prefilling names `[Source]`.
- Tracking edit rates on prefilled fields; if users edit a field most of the time, stop guessing it `[Source]`.
### Verification criteria
- Verify prefilled values (locale, timezone, company, email) remain editable, visually clear, and validated before submission. `[Original recommendation]`
- Verify inferred values never silently overwrite user-edited inputs and respect sensitive-data privacy on shared devices. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **Raw uncleaned guesses:** Prefilling `jane+test` as a user's first name `[Source]`.
- **Silent submission:** Saving inferred profile or timezone data without showing it to the user `[Source]`.
- **Creepy inference:** Surfacing employer, location, or contacts without explaining how the product obtained them `[Source]`.
- **Unsafe pre-checked access:** Quietly enabling domain-wide workspace auto-join without clear notice `[Source]`.

## 21. Related patterns

- [Good Defaults](gooddefaults.md)
- [Status Quo Bias](statusquo-bias.md)
- [Social Login](sociallogin.md)

## 22. Ethical considerations

- Never exploit Status Quo Bias with pre-checked options that widen data or workspace access without explicit explanation `[Source]`.
- Only infer from signals the user would reasonably expect the product to use `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/SmartPrefill
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
