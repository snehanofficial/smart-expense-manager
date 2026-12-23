# Modal

## 1. Pattern identity
- **Name:** Modal `[Source]`
- **Also known as:** Modal Window `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Jumping in hierarchy `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/modal-windows `[Source]`
- **Source completeness:** complete (75 screenshots noted on source page) `[Source]`

## 2. Problem summary
The user must complete a focused action or explicitly dismiss an overlay before returning to interact with the underlying page. `[Source]`

## 3. When to use
- Use only when you must interrupt the user's current task to capture full attention for a critical action or decision. `[Source]`

## 4. When not to use
- Do not use to display routine error, success, or warning messages. `[Source]`
- Do not use when a modeless interface (inline panel, non-blocking banner, or dedicated page) can accomplish the task without blocking the user. `[Source]`
- Avoid heavy reliance on modals on mobile devices, where they consume scarce screen space and add extra chrome. `[Source]`

## 5. Solution overview
Present a blocking overlay dialog that suspends interaction with the background page until the user completes the required action or dismisses the modal via clear escape controls. `[Source]` Match the modal title to the triggering button text so the user immediately connects the interruption to their action. `[Source]`

## 6. Rationale and user psychology
Modals effectively force attention onto a single task, but introducing a separate mode creates a risk of mode errors where users forget the interface state and attempt actions belonging to the underlying page. `[Source]` Because modals interrupt workflow and restrict freedom, they are frequently criticized as an anti-pattern when overused. `[Source]`

## 7. Anatomy and visual structure
- **Backdrop / scrim:** Semi-transparent layer covering the underlying page to visually signal blocked interaction. `[Inferred]`
- **Dialog container:** Elevated surface holding the modal content. `[Inferred]`
- **Header & title:** Title text matching the triggering control's label, paired with a top-right `X` close button. `[Source]`
- **Body:** Focused form, confirmation prompt, or task content. `[Inferred]`
- **Footer actions:** Primary action button plus a clear `Close` or `Cancel` button. `[Source]`

## 8. Interaction flow and state transitions
1. User clicks a trigger control (e.g., "Delete account" or "Add member"). `[Source]` `[Inferred]`
2. Modal opens over a blocking backdrop; background page becomes inert. `[Source]` `[External standard]`
3. User either completes the modal action or escapes via the `X` button, `Close`/`Cancel` button, `Esc` key, or clicking outside the dialog. `[Source]`
4. Modal closes and focus returns to the triggering control on the underlying page. `[External standard]`

## 9. Layout, spacing, and placement
- Center the modal within the viewport with clear separation from the dimmed background. `[Inferred]`
- Place the `X` close icon consistently in the top-right corner and `Close`/`Cancel` in the bottom action area. `[Source]`

## 10. Copy and microcopy guidelines
- Match the modal's title directly to the button or link text that opened it so users understand why the modal appeared. `[Source]`
- Label action buttons with specific verbs rather than generic "OK" or "Yes". `[Inferred]`

## 11. Responsive and mobile adaptation
- Avoid complex modals on small mobile screens because they consume limited viewport area and add extra UI chrome; prefer full-screen sheets or dedicated routes. `[Source]` `[Inferred]`

## 12. Accessibility and keyboard navigation
- Use native `<dialog>` or `role="dialog"` with `aria-modal="true"` and `aria-labelledby` pointing to the modal title. `[External standard]`
- Trap keyboard focus inside the modal while open, make background content `inert`, close on `Escape` (unless an explicit confirmation is strictly required), and restore focus to the trigger on close. `[Source]` `[External standard]`

## 13. Edge cases and error handling
- **Unsaved changes:** Warn before closing on backdrop click or `Esc` if the user has entered unsaved form data inside the modal. `[Inferred]`
- **Nested modals:** Never stack a modal on top of another modal; use a multi-step flow or inline replacement instead. `[Inferred]`

## 14. Performance and loading behavior
- Lazy-load heavy modal content only when triggered, and lock background page scroll while the modal is open. `[Inferred]`

## 15. Analytics and instrumentation
- Track modal open, completion, and dismissal methods (`X`, `Cancel`, `Esc`, backdrop click) to identify unwanted interruptions. `[Inferred]`

## 16. Security and privacy considerations
- Never rely on client-side modal blocking as a security gate; enforce permissions server-side. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Using modals for routine success, warning, or error notifications. `[Source]`
- Omitting escape mechanisms (`X`, `Cancel`, `Esc`, backdrop click). `[Source]`
- Using a modal title that does not match the triggering button text. `[Source]`
- Trapping users in forced flows when a modeless interface would work. `[Source]`

## 18. Implementation checklist
- [ ] Confirm a blocking interruption is truly necessary over a modeless UI. `[Source]`
- [ ] Match modal title to the triggering button text. `[Source]`
- [ ] Provide `X` close icon, `Close`/`Cancel` button, `Esc` key, and backdrop-click dismissal. `[Source]`
- [ ] Implement `aria-modal="true"`, focus trapping, `inert` background, and focus restoration. `[External standard]`

## 19. Verification and testing criteria
- Verify background elements cannot be clicked or tabbed to while the modal is open. `[Source]` `[External standard]`
- Verify `X`, `Cancel`, `Esc`, and outside click all close the modal and restore focus to the trigger. `[Source]` `[External standard]`
- Verify modal title clearly corresponds to the triggering control. `[Source]`

## 20. Examples and industry usage
- The source documents 75 visual examples of modal windows across web applications. `[Source]`

## 21. Related patterns
- [Notifications](notifications.md) (non-blocking alternative for alerts and updates) `[Source]` `[Inferred]`
- [Progressive Disclosure](progressivedisclosure.md) (modeless inline alternative for revealing detail) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify when backdrop-click dismissal should be disabled (for example, destructive confirmations with unsaved input). `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/modal-windows `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - "Modal Window" at Wikipedia (`https://en.wikipedia.org/wiki/Modal_window`). `[Source]`
  - "Design patterns for replacing modal windows" by L. Mathis (`https://developer.appway.com/screen/ShowSingleRecipe/selectedRecipeId/1390246496349`). `[Source]`
