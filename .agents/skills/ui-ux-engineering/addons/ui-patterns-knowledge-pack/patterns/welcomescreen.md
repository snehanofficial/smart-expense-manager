# Welcome Screen

## 1. Pattern identity

- **Name:** Welcome Screen
- **Also known as:** Welcome Modal, Welcome Message, First-run Screen
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Getting in
- **Canonical URL:** https://ui-patterns.com/patterns/WelcomeScreen
- **Source completeness:** Complete

## 2. Problem it addresses

Right after signup, users either get confirmation of their choice and a clear next step, or they hit an empty interface with no guidance `[Source]`.

## 3. Primary user goal

Confirm they are in the right place and take their first meaningful step toward value in one click `[Source]`.

## 4. Underlying interaction model

Single-step orientation gate: greets the user, reinforces the entry promise, presents one primary starting action (or a small set of distinct starting paths), and dismisses cleanly `[Source]`.

## 5. How the pattern works

1. Greet the user by name and state in one sentence what the workspace is for, matching the promise that brought them there `[Source]`.
2. Reflect how they arrived (for example, naming who invited them to a team, or referencing the selected template/campaign) `[Source]`.
3. Present a single strong primary action, or a small equal set of distinct starting points (such as template, import, or invite team) `[Source]`.
4. Make the welcome screen easy to dismiss and ensure it does not reappear on every login `[Source]`.
5. If personalization is needed, combine it into this screen rather than stacking another modal `[Source]`.

## 6. When to use it

- When users arrive from varied entry points or promises and the first screen should acknowledge their specific context `[Source]`.
- When the next step is not self-evident from the raw interface `[Source]`.
- When you want to present a small number of curated starting points `[Source]`.

## 7. When not to use it

- When the product can drop users straight into a meaningful first action without an intermediate greeting `[Source]`.

## 8. Conditions and prerequisites

- Knowledge of user name and referral/invite context if personalized `[Source]`.
- One-click transition from the welcome CTA to an active workflow `[Source]`.

## 9. Common variations

- **Single-CTA welcome modal:** Greets the user and offers one primary "Get started" action `[Source]`.
- **Multi-path welcome screen:** Presents 2 to 3 distinct starting routes (template, connect tools, invite team) side by side `[Source]`.
- **Welcome + Blank Slate hybrid:** Combines personal greeting inside or atop an empty workspace state `[Source]`.

## 10. Alternative patterns

- [Blank Slate](blankslate.md): Fills an empty screen with content guidance rather than a personal greeting `[Source]`.
- [Personalization Form](personalizationform.md): Asks questions to tailor the starting path when the best first action is unknown `[Source]`.
- [Onboarding Carousel](onboardingcarousel.md): Multi-screen pre-entry introduction `[Inferred]`.

## 11. Benefits

- Reinforces the user's signup decision at peak uncertainty `[Source]`.
- Bridges marketing or invitation promises directly into the product `[Source]`.
- Reduces hesitation by pointing to a concrete first action `[Source]`.

## 12. Drawbacks and trade-offs

- Adds one extra screen before the user touches the core workspace `[Source]`.
- Tends to bloat over time as teams try to advertise multiple features `[Source]`.

## 13. User expectations

- Users expect a welcome screen to appear only once on first run `[Source]`.
- Users expect to reach their actual work within a single click `[Source]`.

## 14. Cognitive considerations

- Leverages Commitment and Consistency by validating the user's recent signup choice `[Source]`.
- Reduces initial disorientation by narrowing choices to one clear path or a few distinct starting points `[Source]`.

## 15. Relevant interaction states

- First-run display state (greeting, context, starting CTA(s), dismiss option) `[Source]`.
- Dismissed/completed state (never shown on subsequent logins) `[Source]`.

## 16. Accessibility considerations

- If implemented as a modal, trap focus inside the dialog, support `Escape` to dismiss, and restore focus to the main workspace upon closing `[External standard]`.
- Use proper heading hierarchy for the welcome title `[External standard]`.

## 17. Responsive considerations

- Ensure multi-path starting cards stack cleanly on narrow screens without pushing the primary action below the fold `[Inferred]`.

## 18. Content and information requirements

- Personalized greeting and one-sentence purpose statement `[Source]`.
- Arrival context (inviter name, campaign, or template) when applicable `[Source]`.
- Clear, action-oriented button labels `[Source]`.

## 19. Typical implementation concerns

- Persisting a first-run flag so the welcome screen does not repeat on every session `[Source]`.
- Tracking CTA click-through rate and time from signup to first meaningful action `[Source]`.
### Verification criteria
- Verify the welcome screen confirms account/setup completion, presents one clear primary CTA, and returns or moves keyboard focus cleanly when dismissed or continued. `[External standard]` `[Original recommendation]`
- Verify responsive layout at `320px` and `200%` zoom keeps the primary CTA visible without clipping or horizontal overflow. `[External standard]`

## 20. Failure modes and anti-patterns

- **Welcome-turned-tour:** Expanding a single welcome screen into a multi-modal feature tour `[Source]`.
- **Recurring welcome:** Showing the welcome modal on every login `[Source]`.
- **Stacked modals:** Following a welcome modal immediately with a separate personalization modal `[Source]`.

## 21. Related patterns

- [Blank Slate](blankslate.md)
- [Personalization Form](personalizationform.md)
- [Onboarding Carousel](onboardingcarousel.md)
- [Commitment and Consistency](commitment-consistency.md)

## 22. Ethical considerations

- Keep the welcome concise and honest to the promise that brought the user in, without manipulative urgency `[Source]`, `[Inferred]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/WelcomeScreen
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
