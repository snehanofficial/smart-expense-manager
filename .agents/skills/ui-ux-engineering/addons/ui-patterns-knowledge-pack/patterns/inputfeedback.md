# Input Feedback

## 1. Pattern identity

- **Name:** Input Feedback `[Source]`
- **Also known as:** Confirmation notice, Error notice, Alert, Inline Form Validation `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/InputFeedback `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users have entered or submitted data into a form and need clear, timely feedback on whether it succeeded or how to fix validation errors. `[Source]`

## 3. When to use

- Use whenever users submit form data so they know whether the action succeeded. `[Source]`
- Use to surface field-level and form-level validation errors with actionable repair instructions. `[Source]`
- Use to provide immediate feedback after every significant user action, bridging the gap between action and system state. `[Source]`

## 4. When not to use

- Do not wait until form submission to prevent errors that could be avoided upfront with constrained controls (such as selects or date pickers). `[Source]`
- Do not use alarmist red styling for neutral or informational notices. `[Source]`

## 5. Solution mechanics

1. Validate submitted data against explicit rules (presence, exclusion, inclusion/range, acceptance, confirmation match, format, length, and uniqueness). `[Source]`
2. On success, confirm clearly (green/success state) and, when appropriate, navigate the user to view their newly created or updated item in context. `[Source]`
3. On error, communicate three things clearly: that an error occurred (visible summary near the top of the form), where it occurred (highlighted fields and field names), and how to fix it (inline instructions next to the affected field and/or in the summary). `[Source]`
4. Use error-prevention techniques (constrained inputs, helpful prompts) alongside post-input feedback. `[Source]`

## 6. Rationale and user psychology

Users translate mental models into rigid system structures, so input errors are inevitable. `[Source]` Prompt, empathetic, and visually distinct feedback reduces frustration, prevents abandonment, and builds trust that the system registered the user's intent. `[Source]`

## 7. Interaction states and lifecycle

- **Neutral / Idle:** Field shows label and optional helper text without premature error styling. `[Inferred]`
- **Validating (async):** Subtle spinner for uniqueness checks (e.g., username availability). `[Inferred]`
- **Valid / Success:** Confirmation banner, inline check, or redirect to saved resource. `[Source]`
- **Invalid / Error:** Error summary banner + per-field error highlight and repair message. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Place a form-level error summary at the top of the form (so users do not miss errors without scrolling) and pair it with inline messages directly adjacent to each invalid field. `[Source]`
- Pair semantic colors (green for success, amber/yellow for warnings, red for errors) with icons and text labels. `[Source]` `[External standard]`

## 9. Copy and microcopy guidance

- Write constructive, non-blaming error messages that state exactly how to fix the issue; consider the emotional tone of error copy. `[Source]`
- Avoid vague messages like "Invalid input" or "Error 400". `[Inferred]`

## 10. Validation, feedback, and error recovery

- Validate inline on blur (after the user finishes a field) or on submit; avoid showing errors before the user finishes typing their first character. `[Inferred]`
- Preserve all valid field entries when returning validation errors so users never have to retype the whole form. `[Inferred]`

## 11. Keyboard and focus behavior

- On form submission with errors, move focus to the top error summary (with links that jump focus directly to each invalid field) or to the first invalid field. `[External standard]`
- **Keyboard & focus:** Never steal focus on inline keystroke/blur validation; on form submission failure, move focus to the first invalid control or a linked error summary. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 3.3.1 (Error Identification):** Identify the failing field and describe the error in text. `[External standard]`
- **WCAG 2.2 SC 3.3.3 (Error Suggestion):** Provide concrete suggestions for fixing the error when known. `[External standard]`
- **WCAG 2.2 SC 1.4.1 (Use of Color):** Never rely on red borders alone; include text and/or icons. `[External standard]`
- **WCAG 2.2 SC 4.1.3 (Status Messages):** Use `aria-invalid="true"` and `aria-describedby` linking each input to its inline error, and use `role="alert"` or `aria-live="polite"` for dynamic summaries. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure inline error messages wrap cleanly beneath fields on narrow screens without shifting adjacent controls awkwardly, and scroll the first error cleanly into view above any mobile keyboard. `[Inferred]`

## 14. Performance and perceived latency

- Run synchronous client-side validation first before making server requests, and debounce async uniqueness checks (e.g., username availability). `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Always repeat all validation rules on the server; client-side feedback is for UX only. `[Inferred]`
- Avoid leaking sensitive account existence in public auth forms (for example, prefer generic "Invalid credentials" on login rather than "Email not found"). `[Inferred]`

## 16. Edge cases and failure modes

- **Server-side-only errors:** Map backend field errors back to the exact form fields and display unknown/network errors in the top alert banner. `[Inferred]`
- **Multiple errors:** List all errors in the summary rather than forcing users to fix one error per submit cycle. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Showing red error borders with no explanation of how to fix the problem. `[Source]`
- Validating on every keystroke before the user finishes typing an email or password. `[Inferred]`
- Clearing the form when validation fails. `[Inferred]`

## 18. Implementation notes for agents

- Render a `<div role="alert">` error summary with anchor/focus links to invalid inputs, and wire each invalid `<input>` with `aria-invalid="true"` and `aria-describedby` pointing to its error `<p>`. `[External standard]`

## 19. Verification and test checklist

- Verify every validation rule displays a clear, actionable message next to the field and in the summary. `[Source]` `[External standard]`
- Verify focus moves to the error summary or first invalid field on failed submit. `[External standard]`
- Verify screen readers announce errors via `aria-describedby` / `role="alert"`. `[External standard]`
- Verify errors are not indicated by color alone. `[External standard]`

## 20. Source examples and evidence

- Source page notes 21 screenshot examples covering confirmation notices, inline validation, and error summaries. `[Source]`

## 21. Related patterns

- [Good Defaults](gooddefaults.md): prevents errors upfront by pre-filling sensible values. `[Inferred]`
- [Forgiving Format](forgivingformat.md): reduces validation failures by accepting varied user syntax. `[Inferred]`
- [Password Strength Meter](passwordstrengthmeter.md): specialized real-time feedback for password creation. `[Inferred]`
- [Inline Help Box](inlinehelpbox.md): proactive guidance before errors happen. `[Inferred]`
### Suitable alternatives & selection trade-offs
- **[Forgiving Format](forgivingformat.md) / [Good Defaults](gooddefaults.md):** Prevent errors before validation triggers by accepting flexible formats or prefilling safe values; pair with Input Feedback rather than replacing validation. `[Original recommendation]`
- **[Inline Help Box](inlinehelpbox.md):** Use Inline Help Box proactively *before* input to explain complex rules, reserving Input Feedback for evaluating entered values. `[Original recommendation]`

## 22. Open gaps and unknowns

- Specific UI designs from the 21 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/InputFeedback `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
