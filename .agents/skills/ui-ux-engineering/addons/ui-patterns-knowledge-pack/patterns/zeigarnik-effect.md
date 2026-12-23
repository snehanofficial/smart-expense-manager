# Zeigarnik Effect

## 1. Pattern identity
- **Name:** Zeigarnik Effect `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Perception and memory `[Source]`
- **Subcategory:** Attention `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/zeigarnik-effect `[Source]`
- **Source completeness:** complete (2 screenshots noted on source page) `[Source]`

## 2. Problem summary
People remember uncompleted or interrupted tasks better than completed ones, creating mental tension that motivates them to finish. `[Source]`

## 3. When to use
- Use when you want to motivate users to finish a multi-step list of tasks or setup flow. `[Source]`
- Use when encouraging users to explore and adopt additional features of your product beyond their initial goal. `[Source]`
- Use when reminding returning users of unfinished work they started earlier. `[Source]`

## 4. When not to use
- Do not create endless, unfinishable checklists that leave users feeling perpetually behind or anxious. `[Inferred]`
- Do not fabricate fake "incomplete" states for tasks the user explicitly skipped or does not care about. `[Inferred]`

## 5. Solution overview
Break complex workflows into smaller, digestible steps and display a clear progress indicator showing what is done and what remains. `[Source]` When a task is paused or partially complete, surface gentle reminders with a direct path to pick up where the user left off. `[Source]`

## 6. Rationale and user psychology
Discovered by Soviet psychologist Bluma Zeigarnik in 1927, this effect shows that interrupted or incomplete tasks stay active in memory longer than finished tasks. `[Source]` Seeing an incomplete checklist or progress bar creates a mild cognitive itch for closure, motivating users to complete the remaining items. `[Source]` `[Inferred]`

## 7. Anatomy and visual structure
- **Progress indicator:** Bar, percentage, or fraction (e.g., "3 of 5 completed") showing partial completion. `[Source]` `[Inferred]`
- **Task checklist:** Scannable list of small, concrete steps with distinct completed and remaining states. `[Source]` `[Inferred]`
- **Resume cue / reminder:** Persistent prompt or notification linking directly to the next unfinished step. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User begins a multi-step workflow or onboarding checklist, completing one or more initial items (or the system pre-credits the first step). `[Source]` `[Inferred]`
2. Interface displays partial progress (for example, 40% complete) and highlights the next remaining step. `[Source]` `[Inferred]`
3. If the user leaves before finishing, the system preserves state and surfaces a reminder on return. `[Source]` `[Inferred]`
4. Completing the final item resolves the open loop and displays a clear completion state. `[Inferred]`

## 9. Layout, spacing, and placement
- Place the progress bar or checklist in a persistent, visible location (such as a dashboard card or sidebar header) without blocking core product usage. `[Inferred]`

## 10. Copy and microcopy guidelines
- Frame remaining steps positively and specifically (e.g., "Add your team to reach 100%") rather than nagging. `[Inferred]`
- Allow users to dismiss or skip optional setup tasks cleanly. `[Inferred]`

## 11. Responsive and mobile adaptation
- Collapse detailed checklists into a compact progress summary bar on mobile that expands on tap to show remaining steps. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Use semantic progress elements (`<progress>` or `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, and `aria-valuemax`) and clear text labels for completed vs. pending items. `[External standard]`

## 13. Edge cases and error handling
- Ensure completed steps stay marked complete across sessions and devices, and handle skipped optional steps so users can still reach a resolved state. `[Inferred]`

## 14. Performance and loading behavior
- Update completion state optimistically when a user finishes a step so progress feedback feels immediate. `[Inferred]`

## 15. Analytics and instrumentation
- Track checklist start rate, step-by-step completion, time between interruption and resumption, and dismissal rates. `[Inferred]`

## 16. Security and privacy considerations
- Do not reveal sensitive details of unfinished tasks in public notifications, lock-screen previews, or shared-device banners. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Moving the goalposts by adding new mandatory tasks right as the user reaches 100%. `[Inferred]`
- Showing a permanent "incomplete" badge for optional features the user intentionally declined. `[Inferred]`

## 18. Implementation checklist
- [ ] Break complex setup or learning journeys into small, concrete sub-tasks. `[Source]`
- [ ] Display a clear, accurate progress indicator with completed and remaining items. `[Source]`
- [ ] Provide a one-click resume action for interrupted tasks and a dismiss/skip option for optional ones. `[Source]` `[Inferred]`

## 19. Verification and testing criteria
- Verify that interrupting and returning to a flow restores exact progress and highlights the next step. `[Inferred]`
- Confirm screen readers announce progress values and item states accurately. `[External standard]`

## 20. Examples and industry usage
- LinkedIn profile completeness meters, SaaS onboarding checklists, and saved-progress indicators in multi-step forms or courses. `[Inferred]`

## 21. Related patterns
- [Completeness Meter](completenessmeter.md)
- [Onboarding Checklist](onboardingchecklist.md)
- [Resume Prompt](resumeprompt.md)
- [Need for Closure](need-for-closure.md)
- [Set Completion](set-completion.md)

## 22. Ethical considerations
Because unfinished tasks create persistent mental tension, avoid manufacturing artificial urgency or endless checklists that exploit anxiety just to drive engagement metrics. `[Inferred]` Let users dismiss optional reminders and experience genuine closure. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/zeigarnik-effect (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- B. Zeigarnik (1927), "Über das Behalten von erledigten und unerledigten Handlungen", *Psychologische Forschung*
- Kurt Koffka (1935), *Principles of Gestalt Psychology*, London: Kegan Paul, Trench, Trubner & Co., p. 334ff
- Wikipedia, *Zeigarnik effect*: https://en.wikipedia.org/wiki/Zeigarnik_effect
- Abhishek Chakraborty, *The Zeigarnik Effect: Why it is so hard to leave things incomplete*: https://medium.com/@coffeeandjunk/design-psychology-zeigarnik-effect-a53688b7f6d1
- Learning Loop, *The Zeigarnik Effect*: https://learningloop.io/plays/psychology/zeigarnik-effect
