# Suggested Action

## 1. Pattern identity

- **Name:** Suggested Action
- **Also known as:** Next Best Action, Next Step Prompt, Recommended Action
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Reaching first value
- **Canonical URL:** https://ui-patterns.com/patterns/SuggestedAction
- **Source completeness:** complete

## 2. Problem it addresses

[Source] After completing a step or landing on an empty screen, users often do not know what to do next, causing momentum to stall.

## 3. Primary user goal

[Source] Take a sensible, low-effort next step immediately without having to figure out the workflow from scratch.

## 4. Underlying interaction model

[Source] Surface a single, context-aware primary action with a brief reason in the user's current line of sight, and retire it once completed or dismissed.

## 5. How the pattern works

1. [Source] Infer one clear next step from the user's current state or just-completed action.
2. [Source] Present that single suggestion prominently in the user's line of sight (empty state, post-action area, or top banner) with a one-sentence reason explaining the benefit.
3. [Source] Keep any secondary action visually lighter so there is one obvious primary choice.
4. [Source] Favor quick, low-risk, visible first actions (such as sending a test to oneself, trying a template, or opening a sample).
5. [Source] Allow the user to dismiss the suggestion, and do not re-show it unchanged after dismissal or completion.

## 6. When to use it

- [Source] When there is an obvious next step that builds on what the user just did or where they are.
- [Source] When the system can infer that step from user progress.
- [Source] When one focused recommendation helps more than a menu of equal choices.

## 7. When not to use it

- [Source] When the suggestion would interrupt a task already in progress.
- [Source] When the next step is ambiguous and multiple paths are equally valid (prefer an [Onboarding Checklist](onboardingchecklist.md) or [Personalization Form](personalizationform.md)).

## 8. Conditions and prerequisites

- [Inferred] The system must track whether the suggested action has been completed or dismissed so the prompt stays accurate and non-repetitive.

## 9. Common variations

- [Source] **Empty-state suggestion:** Paired with a [Blank Slate](blankslate.md) to give one clear starting action.
- [Source] **Post-success suggestion:** Shown inside or right after a [Success State](successstate.md) to chain momentum.
- [Source] **Persistent setup banner:** Remains at the top of a home screen until the setup step is completed, then disappears permanently.

## 10. Alternative patterns

- [Source] [Onboarding Checklist](onboardingchecklist.md): Better when several non-sequential setup steps exist and the user should see the full list.
- [Source] [Personalization Form](personalizationform.md): Better when the product needs to ask the user's goal before recommending a next step.

## 11. Benefits

- [Source] Converts a finished step or empty screen into immediate momentum toward the next milestone.
- [Source] Reduces decision fatigue because the product selects one sensible default path.

## 12. Drawbacks and trade-offs

- [Source] Presenting multiple equal cards turns the pattern into a menu rather than a suggestion, diluting focus.
- [Source] Early suggestions that serve business goals (upgrades, invites) before the user reaches value undermine trust.

## 13. User expectations

- [Source] Users expect the suggestion to be relevant to their current context and to disappear once completed or dismissed.
- [Inferred] Users expect clicking the action to take them straight to the task without extra navigation.

## 14. Cognitive considerations

- [Source] Captures the window of opportunity ([Kairos](kairos.md)) right after an action or arrival while motivation is high.
- [Source] Minimizes choice overload by presenting one primary action with a clear reason.

## 15. Relevant interaction states

- [Inferred] **Active:** Shown prominently in context with primary CTA and dismiss control.
- [Inferred] **Dismissed:** Hidden by user choice and not repeated unchanged.
- [Inferred] **Completed:** Automatically retired once the underlying action is done.

## 16. Accessibility considerations

- [External standard] Ensure dismiss controls and action buttons are keyboard-reachable and have descriptive accessible names (WCAG 2.2).
- [External standard] If a suggestion banner is injected dynamically after an action, announce it politely without stealing focus from the user's current task.

## 17. Responsive considerations

- [Inferred] Stack the reason text and CTA cleanly on narrow viewports, keeping both visible above the fold when placed in an empty state or top banner.

## 18. Content and information requirements

- [Source] One concrete action label.
- [Source] A short, plain-language reason explaining why the step helps the user right now.

## 19. Typical implementation concerns

- [Source] Track click-through rate on the suggestion and completion rate of the target action.
- [Inferred] Persist dismissal and completion state per user/workspace so stale banners do not reappear across sessions.
### Verification criteria
- Verify suggested actions reflect current user state accurately, update or disappear once completed, and remain keyboard-accessible without interrupting active typing/editing. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Recommending upgrades or team invites before the user has experienced core product value.
- [Source] Showing a persistent banner that returns after dismissal or stays visible after the step is already done.
- [Source] Listing four or five equal options and calling them a "suggested action."

## 21. Related patterns

- [Blank Slate](blankslate.md)
- [Success State](successstate.md)
- [Onboarding Checklist](onboardingchecklist.md)
- [Personalization Form](personalizationform.md)
- [Kairos](kairos.md)

## 22. Ethical considerations

- [Source] Keep early suggestions aligned with the user's goal rather than business metrics like upsells or viral invites before value is delivered.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/SuggestedAction
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** None listed.
