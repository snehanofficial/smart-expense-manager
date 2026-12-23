# Trigger

## 1. Pattern identity
- **Name:** Trigger `[Source]`
- **Also known as:** Prompt, Cue, Call to action, Request `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Feedback `[Source]`
- **Subcategory:** Timing `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Trigger `[Source]`
- **Source completeness:** complete (2 screenshots noted on source page) `[Source]`

## 2. Problem summary
Even when users are both motivated and able to act, behavior will not happen without a well-timed cue along their regular path. `[Source]`

## 3. When to use
- Use when you want to remind or motivate users to perform a specific, timely action. `[Source]`
- Use when a user is already in the right context to act and needs a clear signal, simplification, or motivational spark. `[Source]`

## 4. When not to use
- Do not fire prompts when the user lacks the ability to act right now (for example, prompting a desktop-only task on a mobile commute). `[Source]` `[Inferred]`
- Do not spam users with constant notifications; excessive triggers cause alert fatigue and opt-outs. `[Inferred]`

## 5. Solution overview
Match the type of trigger to the user's current motivation and ability (Fogg Behavior Model: Behavior = Motivation + Ability + Prompt): `[Source]`
- **Spark (high ability, low motivation):** Pair the cue with hope, urgency, or social belonging to raise motivation. `[Source]`
- **Facilitator (high motivation, low ability):** Simplify the task or shrink the first step so it feels effortless right now. `[Source]`
- **Signal (high motivation, high ability):** Provide a simple, clear reminder or call-to-action button without extra persuasion. `[Source]`

## 6. Rationale and user psychology
According to BJ Fogg's Behavior Model (B = MAP), three elements must converge at the same moment for a behavior to occur: Motivation, Ability, and a Prompt (Trigger). `[Source]` A trigger succeeds when the user notices it, associates it with the target action, and encounters it at a moment when they are both able and willing to act. `[Source]` Triggers may be digital (notifications, emails, inline buttons), internal (routine habits), or offline (alarms, physical reminders). `[Source]`

## 7. Anatomy and visual structure
- **Cue / prompt surface:** Notification, inline banner, badge, email, or call-to-action button placed in the user's path. `[Source]`
- **Contextual framing:** Brief copy tailored as a Spark (motivational), Facilitator (ease-focused), or Signal (direct reminder). `[Source]` `[Inferred]`
- **Immediate action target:** Direct button or deep link taking the user straight to the action. `[Inferred]`

## 8. Interaction flow and state transitions
1. System detects an appropriate moment when the user is likely motivated and able. `[Source]`
2. Trigger appears in the user's regular workflow or preferred channel. `[Source]`
3. User notices the cue, associates it with the desired outcome, and clicks through to act (or dismisses/snoozes it). `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Place inline triggers directly on the user's natural path (next to related content or at natural task boundaries) rather than hiding them in separate menus. `[Source]` `[Inferred]`

## 10. Copy and microcopy guidelines
- Keep Signal triggers ultra-concise ("Review pending changes"). `[Source]` `[Inferred]`
- For Facilitator triggers, emphasize how quick or easy the step is ("Takes 30 seconds"). `[Source]` `[Inferred]`
- For Spark triggers, focus on meaningful positive outcomes or belonging rather than fear-mongering. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Respect mobile notification channels, quiet hours, and deep linking so tapping a push trigger lands directly on the target screen. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure in-app triggers (banners, toasts, CTAs) are keyboard-focusable, have clear accessible labels, and do not auto-dismiss before screen-reader or motor-impaired users can interact with them. `[External standard]`

## 13. Edge cases and error handling
- Suppress triggers for actions the user has already completed or explicitly muted. `[Inferred]`

## 14. Performance and loading behavior
- Avoid firing blocking popups immediately on initial page load before the user has oriented themselves. `[Inferred]`

## 15. Analytics and instrumentation
- Track trigger impression-to-action rate, dismissal rate, and notification unsubscribe rate to tune frequency and timing. `[Inferred]`

## 16. Security and privacy considerations
- Obtain explicit opt-in permission for external triggers (push notifications, SMS, email) and avoid leaking private details in lock-screen previews. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Sending a Spark trigger when the real blocker is Ability (the task is too hard), or sending a Signal when the user has zero motivation. `[Source]` `[Inferred]`
- Using fake red notification badges ("1 unread") to trick users into opening promotional upsells. `[Inferred]`

## 18. Implementation checklist
- [ ] Diagnose whether users need a Signal, Facilitator, or Spark based on motivation and ability. `[Source]`
- [ ] Place the trigger along the user's natural path at an actionable moment. `[Source]`
- [ ] Provide easy snooze, dismiss, and notification-preference controls. `[Inferred]`

## 19. Verification and testing criteria
- Verify triggers fire only when prerequisites are met and deep links land on the exact target action. `[Inferred]`
- Confirm keyboard and screen-reader users can notice, act on, or dismiss in-app prompts. `[External standard]`

## 20. Examples and industry usage
- Calendar reminders, inline "Save your progress" prompts, and two-factor authentication or password-update nudges placed at login. `[Source]` `[Inferred]`

## 21. Related patterns
- [Kairos](kairos.md)
- [Notifications](notifications.md)
- [Reminder Scheduler](reminderscheduler.md)
- [Suggested Action](suggestedaction.md)
- [Reduction](reduction.md)

## 22. Ethical considerations
Avoid manufacturing fear, guilt, or false urgency in Spark triggers, and never disguise marketing prompts as critical system alerts or unread-message badges. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Trigger (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- BJ Fogg, *Fogg Behavior Model & Prompts*: https://behaviormodel.org/ and https://behaviormodel.org/prompts/
- BJ Fogg (2009), "A behavior model for persuasive design", *Persuasive '09: Proceedings of the 4th International Conference on Persuasive Technology*, pp. 1-7
- Learning Loop, *Trigger*: https://learningloop.io/plays/psychology/triggers
