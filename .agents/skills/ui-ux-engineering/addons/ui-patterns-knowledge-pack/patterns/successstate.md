# Success State

## 1. Pattern identity

- **Name:** Success State
- **Also known as:** Completion Screen, Celebration Moment, Confirmation Screen
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Reaching first value
- **Canonical URL:** https://ui-patterns.com/patterns/SuccessState
- **Source completeness:** complete

## 2. Problem it addresses

[Source] A user's first meaningful accomplishment often happens quietly without clear confirmation, leaving them unsure it worked and without a clear next step.

## 3. Primary user goal

[Source] Receive unmistakable confirmation of what was just achieved and see a natural way to continue.

## 4. Underlying interaction model

[Source] Acknowledge a completed milestone in the user's own terms, display the resulting artifact or outcome, and pair the confirmation with one clear forward action.

## 5. How the pattern works

1. [Source] Wait until the action has genuinely succeeded (never show confirmation before asynchronous work completes).
2. [Source] State specifically what happened in the user's language (e.g., "Your first update is on its way to six people") rather than a generic "Success!".
3. [Source] Display the concrete outcome alongside the message (such as the newly created card, sent update, or published page).
4. [Source] Keep visual celebration proportional to the milestone (reserve larger animations for major real-world milestones, not trivial clicks).
5. [Source] Provide one clear next step (such as "Continue" or a [Suggested Action](suggestedaction.md)) and allow effortless one-click dismissal without repeating the state for the same achievement.

## 6. When to use it

- [Source] When the user has just completed a meaningful first action or milestone.
- [Source] When the outcome is not immediately obvious from the surrounding interface alone.

## 7. When not to use it

- [Source] When the action is trivial or routine, where celebration feels patronizing.
- [Source] When the underlying operation is still pending or has not been verified as complete.

## 8. Conditions and prerequisites

- [Source] The backend or client operation must be confirmed complete before rendering the success state.
- [Inferred] Milestone-level success states should be tracked as shown so they do not replay repeatedly on page reload.

## 9. Common variations

- [Source] **Inline outcome card:** Shows the newly created or updated item directly beside the confirmation message.
- [Source] **Milestone celebration modal/screen:** Uses a modest illustration or animation for major first-time achievements (first published page, first completed checklist).

## 10. Alternative patterns

- [Source] [Input Feedback](inputfeedback.md): Provides lightweight inline validation or confirmation for individual form fields rather than milestone achievements.
- [Source] [Suggested Action](suggestedaction.md): Guides the next step from any state, whereas Success State specifically anchors that guidance to a just-completed achievement.

## 11. Benefits

- [Source] Builds user confidence and self-efficacy by proving they used the product correctly.
- [Source] Turns a moment of completion into a positive memory and a bridge to the next action.

## 12. Drawbacks and trade-offs

- [Source] Over-celebrating trivial actions (confetti on every click) quickly loses meaning and feels insincere.
- [Source] A success screen with no next step creates a dead end.

## 13. User expectations

- [Source] Users expect a confirmation to mean the action actually succeeded.
- [Source] Users expect to dismiss or move past the confirmation in one click.

## 14. Cognitive considerations

- [Source] Reinforces self-efficacy by connecting user effort to a visible, named outcome.
- [Source] Shapes positive memory of the experience because people remember how an interaction ends.

## 15. Relevant interaction states

- [Source] **Pending (pre-success):** If an operation takes time, indicate progress rather than premature success.
- [Source] **Confirmed success:** Named achievement, visible outcome, proportional celebration, and next-step CTA.
- [Inferred] **Dismissed / continued:** User moves to the next step; milestone is not re-shown.

## 16. Accessibility considerations

- [External standard] Announce non-blocking confirmations via an ARIA live region (`role="status"` or `aria-live="polite"`); if a modal is used, move focus to the dialog and provide a clear close/continue control (WCAG 2.2).
- [External standard] Respect `prefers-reduced-motion` for any celebration animations.
- **Keyboard & focus:** Allow activating the post-success next-step CTA via `Enter`/`Space`, and keep inline/toast success confirmations non-focus-stealing (`role="status"`). `[External standard]`

## 17. Responsive considerations

- [Inferred] Keep the outcome preview, confirmation message, and next-step button legible and stacked cleanly on mobile without requiring scrolling to find the primary CTA.

## 18. Content and information requirements

- [Source] Specific, user-centered description of what was achieved.
- [Source] Visual or textual reference to the resulting artifact.
- [Source] One clear next-step action.
- **Information architecture placement:** Render milestone confirmations inline on the destination view (or as a concise non-blocking confirmation) leading directly into the next logical workflow route. `[Original recommendation]`

## 19. Typical implementation concerns

- [Source] Track click-through to the suggested next step and second-session return rates for users who saw the success state versus those who did not.
- [Inferred] Tie state display to confirmed server/action responses to avoid false positives.
### Verification criteria
- Verify success confirmations appear only after confirmed backend/state completion (never optimistically on error), announce via `role="status"`/`aria-live="polite"`, and offer a clear next action. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Showing a generic "Success!" message that gives no context on what happened.
- [Source] Showing premature confirmation before an email, payment, or background job actually succeeds.
- [Source] Congratulating the user with no next action, leaving them stranded.

## 21. Related patterns

- [Suggested Action](suggestedaction.md)
- [Input Feedback](inputfeedback.md)
- [Streak Counter](streakcounter.md)

## 22. Ethical considerations

- [Source] Keep confirmations strictly honest: never display success before an irreversible or paid operation has actually completed.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/SuccessState
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** None listed.
