# Completeness meter

## 1. Pattern identity

- **Name:** Completeness meter `[Source]`
- **Also known as:** Progress Bar, Percentage Done Meter, Progress Indicator `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Explaining the process `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/CompletenessMeter `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users have a multi-part goal (such as completing a profile or onboarding setup) and need motivation and guidance on how close they are to finishing and what to do next. `[Source]`

## 3. When to use

- Use to keep users engaged in completing a set of optional or recommended tasks (such as profile completeness or workspace setup). `[Source]`
- Use when tasks can be completed in any order rather than a strict linear sequence. `[Source]`

## 4. When not to use

- Do not use for strictly sequential, dependent workflows; use [Wizard](wizard.md) or [Steps Left](stepsleft.md) instead. `[Source]`
- Do not use for mandatory/critical gatekeeping tasks where partial completion is invalid; this pattern is best for "nice-to-have" enrichment that nudges users to do more than the bare minimum. `[Source]`

## 5. Solution mechanics

1. Break the overarching goal into discrete, achievable sub-tasks and assign each a weight toward 100%. `[Source]`
2. Display a visual progress bar and percentage (for example, "34% complete") that increases as each sub-task is finished. `[Source]`
3. Pair the meter with 1 or more direct action links/hints showing the easiest next step to raise the percentage. `[Source]`
4. Celebrate reaching 100% with clear confirmation (e.g., "Your profile is complete!"), a badge/achievement, or a status highlight. `[Source]`

## 6. Rationale and user psychology

Completeness meters tap into intrinsic curiosity ("What happens at 100%?") and the human drive to finish incomplete goals (closely tied to the Zeigarnik effect). `[Source]` Immediate percentage jumps create a rewarding feedback loop that motivates extra effort. `[Source]`

## 7. Interaction states and lifecycle

- **In Progress (0-99%):** Shows filled bar, percentage text, and actionable next-step link(s). `[Source]`
- **Updating:** Smoothly animates bar fill and updates percentage when a sub-task is completed. `[Inferred]`
- **Complete (100%):** Celebrates completion and optionally collapses or transitions to a completed badge so it does not nag forever. `[Source]` `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Place the meter in a prominent sidebar, profile header, or onboarding card while keeping it compact enough not to block core tasks. `[Inferred]`
- Pair the progress bar fill with an explicit numeric percentage or fraction ("60% complete" or "3 of 5 completed"). `[Source]` `[External standard]`

## 9. Copy and microcopy guidance

- Frame next-step links positively and concretely (for example, "Add a profile photo (+15%)") so the reward for action is obvious. `[Source]` `[Inferred]`

## 10. Validation, feedback, and error recovery

- Ensure completing a suggested sub-task immediately recalculates and updates the meter without requiring a manual refresh. `[Inferred]`

## 11. Keyboard and focus behavior

- Keep the progress bar itself non-interactive; make the accompanying "next step" links/buttons standard keyboard-focusable controls. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 4.1.2 (Name, Role, Value):** Use native `<progress value="34" max="100">` or `role="progressbar"` with `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="100"`, and an accessible `aria-label` (e.g., "Profile completeness"). `[External standard]`
- **WCAG 2.2 SC 1.4.1 (Use of Color):** Never rely on bar color alone; include text percentage/fraction and clear track contrast. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure next-step action links have comfortable touch targets (>= 24x24 CSS px) and allow dismissing the widget on small screens if the user chooses to skip optional tasks. `[Inferred]` `[External standard]`

## 14. Performance and perceived latency

- Compute completeness score from already-loaded user/entity state rather than firing extra heavy queries on every page view. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Avoid pressuring users into sharing sensitive personal data (such as phone numbers or private demographics) just to hit "100%". `[Inferred]`

## 16. Edge cases and failure modes

- **Deleting a completed item:** If a user removes their bio or photo later, decide whether the meter drops back below 100% or remains marked complete. `[Inferred]`
- **Stuck at 90%:** Never include an impossible or deprecated sub-task in the 100% calculation. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Showing a percentage bar with no hint or link on how to increase it. `[Source]`
- Counting mandatory legal/payment steps in a gamified completeness meter instead of a [Steps Left](stepsleft.md) / [Wizard](wizard.md) flow. `[Source]`
- Nagging users forever with an undismissable 80% bar for optional fields they intentionally skipped. `[Inferred]`

## 18. Implementation notes for agents

- Define an explicit list of weighted sub-tasks (`id`, `label`, `weight`, `isComplete(state)`, `actionUrl`), sum weights to 100, and render `<progress>` + next-best-action link. `[Source]` `[Inferred]`

## 19. Verification and test checklist

- Verify task weights sum to 100% and completing all tasks reaches 100%. `[Source]`
- Verify `<progress>` / `role="progressbar"` exposes accurate `valuenow` and label. `[External standard]`
- Verify next-step links navigate directly to the relevant edit control. `[Source]` `[Inferred]`

## 20. Source examples and evidence

- Source page notes 37 screenshot examples and describes profile completeness, next-step hints, and achievement celebrations. `[Source]`

## 21. Related patterns

- [Steps Left](stepsleft.md): for linear, sequential multi-screen flows. `[Source]`
- [Wizard](wizard.md): for interdependent, branching step-by-step tasks. `[Source]`
- [Collectible Achievements](collectibleachievements.md): often used to celebrate reaching 100% completeness. `[Source]`

## 22. Open gaps and unknowns

- Specific UIs from the 37 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/CompletenessMeter `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
