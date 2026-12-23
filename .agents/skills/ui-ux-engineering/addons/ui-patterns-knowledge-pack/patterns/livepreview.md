# Preview

## 1. Pattern identity

- **Name:** Preview `[Source]`
- **Also known as:** Live Preview `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/LivePreview `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users want immediate visibility into how changes in form fields will affect the final rendered output before committing or publishing. `[Source]`

## 3. When to use

- Use when users are authoring content, styling, or configurations where visual output is hard to predict from raw form inputs alone. `[Source]`
- Use when real-time feedback increases confidence and encourages experimentation before submission. `[Source]`

## 4. When not to use

- Do not use for simple, self-evident inputs whose output does not depend on layout, formatting, or visual composition. `[Source]`
- Do not use if generating the preview requires slow, blocking server round-trips that lag behind typing. `[Inferred]`

## 5. Solution mechanics

1. Render a dedicated preview region alongside or below the form inputs. `[Source]` `[Inferred]`
2. Listen to meaningful input/change events and update the preview dynamically in the browser without waiting for form submission or page reloads. `[Source]`
3. Keep the preview synchronized with the exact rendering rules (typography, layout, sanitization) used in the final published output. `[Inferred]`

## 6. Rationale and user psychology

Live previews reduce uncertainty and make it safe for users to experiment before committing changes. `[Source]` Immediate visual feedback increases engagement and prevents the slow trial-and-error loop of submitting, checking, and re-editing. `[Source]`

## 7. Interaction states and lifecycle

- **Initial / Empty:** Shows either an empty-state placeholder or sample/default output reflecting current field values. `[Inferred]`
- **Updating:** Reflects user edits immediately (or after a brief debounce for heavy renders). `[Source]` `[Inferred]`
- **Committed:** Final output matches the previewed state without surprises. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- On wide viewports, place the editor and live preview side-by-side (split pane) so users do not have to scroll back and forth. `[Inferred]`
- Clearly label the preview pane ("Preview") and distinguish it visually from editable controls so users do not try to type directly into the preview. `[Inferred]`

## 9. Copy and microcopy guidance

- Label the preview area clearly ("Live Preview" or "Preview") and clarify if placeholder data is shown for empty fields. `[Inferred]`

## 10. Validation, feedback, and error recovery

- Handle incomplete or malformed intermediate input gracefully (for example, unclosed markdown or partial URLs) without crashing the preview renderer. `[Inferred]`

## 11. Keyboard and focus behavior

- Do not steal focus from the active form input when the preview updates. `[External standard]`
- If the preview is toggled via a tab or switch ("Edit / Preview"), ensure keyboard users can switch modes cleanly with Tab/Enter/Arrow keys. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 4.1.3 (Status Messages):** Avoid wrapping an entire fast-updating live preview in `aria-live="polite"`, which would spam screen readers on every keystroke; let users navigate to the preview region when ready, or announce only major state changes. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- On narrow screens where side-by-side panes are cramped, use an explicit "Edit / Preview" segmented toggle or collapsible preview drawer. `[Inferred]`

## 14. Performance and perceived latency

- Perform lightweight rendering client-side; if server rendering is required, debounce requests (e.g., 250-400 ms) and cancel stale in-flight requests. `[Source]` `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Sanitize any user-supplied HTML, Markdown, or SVG before injecting it into the preview DOM to prevent self-XSS or stored XSS. `[Inferred]`

## 16. Edge cases and failure modes

- **Preview-production drift:** If preview uses different CSS or sanitization rules than the saved output, users lose trust; share the same renderer component/template. `[Inferred]`
- **Scroll sync:** In long documents, keep scroll positions reasonably aligned or independent without jumping to the top on each keystroke. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Putting `aria-live` on a character-by-character live preview, overwhelming screen-reader users. `[External standard]`
- Rendering unsanitized HTML directly into `innerHTML` in the preview pane. `[Inferred]`
- Using different styles in the preview than in the actual published view. `[Inferred]`

## 18. Implementation notes for agents

- Reuse the exact display component for both the live preview and the final published view, passing form state as props. `[Inferred]`
- Sanitize rich text/HTML/Markdown output with a vetted sanitizer before rendering. `[Inferred]`

## 19. Verification and test checklist

- Verify typing in form fields updates the preview immediately without stealing focus. `[Source]` `[External standard]`
- Verify malformed/partial input does not throw rendering errors. `[Inferred]`
- Verify XSS payloads in inputs are neutralized in the preview. `[Inferred]`
- Verify mobile layout provides an easy way to inspect the preview. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 5 screenshot examples of live preview interfaces. `[Source]`

## 21. Related patterns

- [WYSIWYG](wysiwyg.md): merges editing and preview into one surface. `[Inferred]`
- [Input Feedback](inputfeedback.md): provides validation and state feedback alongside live preview. `[Inferred]`
### Suitable alternatives & selection trade-offs
- **[WYSIWYG](wysiwyg.md):** Choose WYSIWYG when users should edit styled content directly without seeing raw syntax; choose Preview alongside markup/parameter forms when exact code or template control matters. `[Original recommendation]`
- **[Simulation](simulation.md):** Use Simulation when users test numeric or rule outcomes rather than visual layout rendering. `[Original recommendation]`

## 22. Open gaps and unknowns

- Specific UIs shown in the 5 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/LivePreview `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
