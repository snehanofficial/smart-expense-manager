# Onboarding Checklist

## 1. Pattern identity

- **Name:** Onboarding Checklist
- **Also known as:** Getting Started Checklist, Setup Checklist, Onboarding Tasks
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Finding your way
- **Canonical URL:** https://ui-patterns.com/patterns/OnboardingChecklist
- **Source completeness:** Complete

## 2. Problem it addresses

New users often face many possible actions and do not know which steps actually lead to product value `[Source]`.

## 3. Primary user goal

See a clear, finite path to first value, jump directly to each task, and track progress across sessions `[Source]`.

## 4. Underlying interaction model

Goal-oriented task list with endowed progress: a compact, dismissible list of 3 to 7 outcome-focused tasks links directly to each workflow, auto-completes items regardless of where the user performs them, and retires upon completion `[Source]`.

## 5. How the pattern works

1. Select 3 to 7 tasks based on behavioral evidence of what predicts retention, not internal business wishes `[Source]`.
2. Phrase each item as a user outcome ("Launch a welcome flow") rather than a feature tour ("Visit Automations"), ordered so early tasks deliver quick value, with rough time estimates `[Source]`.
3. Pre-check at least one already-completed step (such as account creation or brand import) to give a head start `[Source]`.
4. Make every task a direct shortcut to the exact screen where it is performed, and mark it complete automatically even if the user completes it outside the checklist `[Source]`.
5. Keep the widget compact and dismissible, and retire it once all tasks are done `[Source]`.

## 6. When to use it

- When reaching value requires several distinct setup and usage actions `[Source]`.
- When users will complete those actions across multiple sessions `[Source]`.
- When you have evidence showing which early actions predict long-term retention `[Source]`.

## 7. When not to use it

- When the product delivers value in a single action `[Source]`.
- When the checklist would merely serve as a feature directory `[Source]`.

## 8. Conditions and prerequisites

- Event/state tracking that detects task completion anywhere in the product `[Source]`.
- Deep links from each checklist item to the target workflow `[Source]`.

## 9. Common variations

- **Checklist + Completeness Meter:** Pairing a progress bar above the task list `[Source]`.
- **Checklist inside Resource Center:** Housing the checklist inside a persistent help hub so users can reopen it after dismissing `[Source]`.

## 10. Alternative patterns

- [Completeness Meter](completenessmeter.md): Shows percentage progress toward a goal without necessarily listing multi-session tasks `[Source]`.
- [Steps Left](stepsleft.md): Shows position in a fixed linear sequence rather than tasks doable in any order `[Source]`.
- [Resource Center](resourcecenter.md): Ongoing, open-ended help hub rather than a finite setup list `[Source]`.

## 11. Benefits

- Makes the path to value concrete and finite `[Source]`.
- Motivates completion through visible progress and an endowed head start `[Source]`.
- Encourages return visits via unfinished-task recall `[Source]`.

## 12. Drawbacks and trade-offs

- Checklists filled with business-centric tasks (like "Upgrade plan" or "Invite team" before user value) undermine trust `[Source]`.
- Correlation between checklist completion and retention can reflect user motivation rather than checklist effectiveness `[Source]`.

## 13. User expectations

- Users expect tasks to link straight to the action, auto-check when completed elsewhere, and be dismissible `[Source]`.

## 14. Cognitive considerations

- Leverages the Goal-Gradient Effect (effort increases near the goal), Endowed Progress Effect (starting with 1 item ticked boosts completion), and the Zeigarnik Effect (unfinished tasks stay top-of-mind) `[Source]`.

## 15. Relevant interaction states

- Active checklist state (endowed ticked item + remaining tasks + progress indicator) `[Source]`.
- Collapsed / minimized state `[Source]`, `[Inferred]`.
- Dismissed state (recoverable from Resource Center if applicable) `[Source]`.
- Completed / retired state `[Source]`.

## 16. Accessibility considerations

- Use semantic lists and clear completion state indicators (`aria-checked` or visual + text status, not strikethrough/color alone) `[External standard]`.
- Ensure each task shortcut and the dismiss button are keyboard-accessible `[External standard]`.
- **Focus management:** Keep checklist item links keyboard-focusable in logical order, and ensure collapsing/dismissing the checklist moves focus cleanly to the toggle button or next landmark rather than dropping focus. `[External standard]`

## 17. Responsive considerations

- Keep the checklist collapsible or docked cleanly on mobile so it does not cover the primary workspace `[Inferred]`.

## 18. Content and information requirements

- 3 to 7 outcome-phrased task titles `[Source]`.
- Optional short time estimates `[Source]`.
- Clear dismiss / hide control `[Source]`.
- **Information architecture placement:** Dock the checklist persistently in a collapsible workspace header/sidebar widget or dedicated Getting Started view until completed or dismissed. `[Original recommendation]`

## 19. Typical implementation concerns

- Syncing completion state from real domain events rather than only clicks inside the checklist `[Source]`.
- Testing causal impact on retention rather than assuming completers stayed because of the checklist `[Source]`.
### Verification criteria
- Verify checklist items link directly to the target action/screen, update completion automatically from real state, announce progress changes politely, and allow collapsing/dismissing without losing access. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **Business-first tasks:** Putting "Invite teammates" or "Upgrade" ahead of tasks that give the user value `[Source]`.
- **Fake completion:** Marking a task done that the user did not actually perform `[Source]`.
- **Manual-only checkmarks:** Failing to auto-complete a task when the user did it directly in the app `[Source]`.
- **Permanent widget:** Leaving a finished or dismissed checklist pinned on screen `[Source]`.

## 21. Related patterns

- [Completeness Meter](completenessmeter.md)
- [Steps Left](stepsleft.md)
- [Resource Center](resourcecenter.md)
- [Zeigarnik Effect](zeigarnik-effect.md)
- [Personalization Form](personalizationform.md)

## 22. Ethical considerations

- Never fabricate completed steps beyond genuine initial setup (like account creation), and prioritize user value over internal growth metrics `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/OnboardingChecklist
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
- Additional source cited: Nunes, J. C. & Drèze, X. (2006). The endowed progress effect: How artificial advancement increases effort. *Journal of Consumer Research*, 32(4), 504-512.
