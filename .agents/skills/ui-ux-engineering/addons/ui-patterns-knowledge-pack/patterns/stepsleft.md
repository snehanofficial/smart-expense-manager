# Steps Left

## 1. Pattern identity

- **Name:** Steps Left `[Source]`
- **Also known as:** Workflow `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Explaining the process `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/StepsLeft `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users are about to enter data across a multi-step process and need clear visibility into where they are and how many steps remain. `[Source]`

## 3. When to use

- Use when a multi-screen process (such as e-commerce checkout or multi-page registration) has 3 or more steps and users need orientation. `[Source]`
- Use when a process feels long enough that users might abandon it if they cannot see the finish line. `[Source]`

## 4. When not to use

- Do not use for simple 1- or 2-step flows where the end is already obvious. `[Source]`
- Do not use when the process is short and easily foreseeable on a single screen. `[Source]`

## 5. Solution mechanics

1. Display a persistent step-navigation indicator showing all steps in the process, completed steps, the highlighted current step, and upcoming steps. `[Source]`
2. Update the indicator dynamically as the user advances or steps backward. `[Source]`
3. Strip away unnecessary distractions (extra site navigation, ads, unrelated links) so the user stays focused on completing the flow. `[Source]`

## 6. Rationale and user psychology

Showing a visible end goal maintains user focus and reduces anxiety during critical conversion flows like checkout. `[Source]` Users are much more likely to finish a multi-step task when they can gauge how far they have come and how little remains. `[Source]`

## 7. Interaction states and lifecycle

- **Upcoming:** Muted/numbered step, typically non-clickable until prior steps are valid. `[Inferred]`
- **Current:** Visually highlighted with high contrast and `aria-current="step"`. `[Source]` `[External standard]`
- **Completed:** Marked with a checkmark/done state and optionally clickable to jump back and review. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Place the step indicator consistently near the top of the flow (horizontal stepper) or in a clean side rail (vertical stepper) so it stays visible on every step. `[Source]` `[Inferred]`
- Distinguish completed, current, and remaining steps using shape/icon + text + color (not color alone). `[External standard]`

## 9. Copy and microcopy guidance

- Use short, 1-3 word noun/verb labels for each step (for example, "Shipping", "Payment", "Review") that match the screen's main heading. `[Inferred]`

## 10. Validation, feedback, and error recovery

- If a user jumps back to an earlier completed step and edits data, preserve valid downstream data or clearly indicate if later steps need re-confirmation. `[Inferred]`

## 11. Keyboard and focus behavior

- If completed steps are clickable links/buttons, ensure they are keyboard-focusable in logical order; non-interactive future steps should not appear as broken links. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.3.1 (Info and Relationships) & SC 4.1.2 (Name, Role, Value):** Render the stepper as an ordered list (`<ol>`) inside a `<nav aria-label="Progress">`, mark the active step with `aria-current="step"`, and include visually hidden or explicit status text ("completed", "current", "upcoming") rather than relying on color alone. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- On narrow mobile viewports, avoid cramming 5-6 horizontal step labels into tiny wrapping columns; switch to a compact "Step 2 of 5: Payment" bar or vertical list. `[Inferred]`

## 14. Performance and perceived latency

- Not stated in source; keep step indicator rendering lightweight and synchronous with route/step transitions. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Not stated in source; enforce server-side step-completion checks if steps have sequential dependencies. `[Inferred]`

## 16. Edge cases and failure modes

- **Dynamic/conditional steps:** If a choice in Step 2 adds or removes a step, update the step count smoothly without confusing the user. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Using a 2-step indicator for a 2-field form. `[Source]`
- Keeping distracting top-bar promotional links and ads around a critical checkout stepper. `[Source]`
- Communicating step state solely with grey vs blue dots without text or icons. `[External standard]`

## 18. Implementation notes for agents

- Render `<nav aria-label="Progress"><ol>...</ol></nav>` with `aria-current="step"` on the active item and clear text/icon indicators for completed vs upcoming steps. `[External standard]`

## 19. Verification and test checklist

- Verify the current step is clearly highlighted visually and has `aria-current="step"`. `[Source]` `[External standard]`
- Verify step labels fit cleanly on mobile without horizontal overflow. `[Inferred]`
- Verify non-color cues (numbers, checkmarks, text) distinguish all three states. `[External standard]`

## 20. Source examples and evidence

- Source page notes 80 screenshot examples (e.g., e-commerce checkouts) and references Learning Loop's "Ideas first, Patterns later" workshop exercise. `[Source]`

## 21. Related patterns

- [Wizard](wizard.md): structures interdependent/branching sub-tasks; Steps Left focuses on visualizing the step sequence. `[Source]`
- [Completeness Meter](completenessmeter.md): tracks percentage progress toward non-sequential goals. `[Inferred]`
### Suitable alternatives & selection trade-offs
- **[Completeness Meter](completenessmeter.md):** Use Completeness Meter for non-linear profile/setup goals users can finish in any order; use Steps Left strictly for fixed sequential workflows. `[Original recommendation]`
- **Single-page sectioned form:** Collapse into a single grouped page without Steps Left when a form has only 3–6 total fields. `[Original recommendation]`

## 22. Open gaps and unknowns

- Specific designs from the 80 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/StepsLeft `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Learning Loop, "Ideas first, Patterns later" workshop exercise (https://learningloop.io/plays/workshop-exercise/ideas-first-patterns-later) referenced in Discussion. `[Source]`
