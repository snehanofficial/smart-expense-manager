# Kairos

## 1. Pattern identity
- **Name:** Kairos `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Feedback `[Source]`
- **Subcategory:** Timing `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Kairos `[Source]`
- **Source completeness:** complete (1 screenshot noted on source page) `[Source]`

## 2. Problem summary
Users are far more receptive to feedback, offers, and behavior-change prompts when delivered at an opportune moment of transition or readiness rather than at an arbitrary time. `[Source]`

## 3. When to use
- Use when users respond significantly better to prompts or feedback in specific situations than at random times. `[Source]`
- Use when users are undergoing a life, workflow, or role transition where they are open to changing habits or making key decisions. `[Source]`

## 4. When not to use
- Do not use when the timing of a message makes no difference to user comprehension or action. `[Source]`
- Do not interrupt users during high-stakes, focused tasks (such as checkout payment entry or emergency actions) with unrelated promotional prompts. `[Inferred]`

## 5. Solution overview
Identify and map recurring opportune moments across your user base rather than broadcasting identical messages to everyone all the time. `[Source]` Target three types of timing patterns: `[Source]`
- **Patterns of change:** Life or workflow transitions (moving, starting a new role, welcoming a child, switching plans). `[Source]`
- **Patterns of recurring behavior:** Habitual routines where timely nudges reinforce or streamline existing actions. `[Source]`
- **Seasonal patterns:** Calendar milestones (New Year, holidays, new terms) when people naturally reconsider their goals. `[Source]`

## 6. Rationale and user psychology
In ancient Greek rhetoric, *kairos* refers to the critical, opportune moment for action, defined by Aristotle as matching an argument to its exact time and context. `[Source]` Moments of transition disrupt autopilot habits, making people unusually open to new tools, deals, and behavioral shifts. `[Source]` Tailoring delivery to the individual's opportune moment dramatically outperforms generic broadcasting. `[Source]`

## 7. Anatomy and visual structure
- **Context detector:** Behavioral, calendar, or lifecycle event signal identifying an opportune moment. `[Source]` `[Inferred]`
- **Timely prompt / message:** Contextual banner, notification, or in-flow suggestion surfaced at that exact moment. `[Source]` `[Inferred]`
- **Immediate action path:** Direct link or one-click action aligned with the user's current situation. `[Inferred]`

## 8. Interaction flow and state transitions
1. System observes a qualifying transition, recurring habit window, or seasonal landmark. `[Source]`
2. System delivers a contextually relevant prompt or offer without jarring interruption. `[Source]` `[Inferred]`
3. User acts on the timely suggestion or dismisses it cleanly, updating future timing rules. `[Inferred]`

## 9. Layout, spacing, and placement
- Surface kairos prompts inline within the relevant workflow or as a non-blocking banner rather than a disruptive full-screen modal when the user is mid-task. `[Inferred]`

## 10. Copy and microcopy guidelines
- Reference the user's current moment or milestone naturally so the timing feels helpful rather than creepy. `[Inferred]`
- Keep the call to action specific to the transition at hand. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- On mobile, deliver time-sensitive kairos prompts via opt-in push notifications or compact in-app cards aligned with the user's active schedule. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure dynamically appearing timely prompts do not steal keyboard focus unexpectedly; announce non-urgent prompts politely (`aria-live="polite"`) and provide a keyboard-accessible dismiss control. `[External standard]`

## 13. Edge cases and error handling
- Suppress or expire prompts if the opportune moment has already passed or if the user has already completed the target action. `[Inferred]`
- Avoid firing multiple kairos triggers simultaneously on the same event. `[Inferred]`

## 14. Performance and loading behavior
- Evaluate trigger conditions asynchronously so contextual prompt checks never block core page rendering. `[Inferred]`

## 15. Analytics and instrumentation
- Measure conversion, engagement, and dismissal rates by trigger timing and lifecycle segment to validate that the chosen moment truly outperforms baseline delivery. `[Inferred]`

## 16. Security and privacy considerations
- Respect user privacy and notification preferences when inferring life transitions or recurring habits; avoid exposing sensitive inferences in shared-device notifications. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Broadcasting the same "timely" promotion to every user regardless of context. `[Source]`
- Making prompts feel intrusive or surveillance-like by over-explaining personal behavioral tracking. `[Inferred]`
- Using artificial urgency during vulnerable moments just to force an impulse purchase. `[Inferred]`

## 18. Implementation checklist
- [ ] Map key lifecycle transitions, recurring habits, and seasonal milestones relevant to your users. `[Source]`
- [ ] Gate each prompt on both user readiness and non-intrusive delivery rules. `[Source]` `[Inferred]`
- [ ] Provide clear opt-out, snooze, and dismissal controls. `[Inferred]`

## 19. Verification and testing criteria
- Compare action and opt-out rates against untimed baseline prompts to confirm genuine relevance. `[Inferred]`
- Verify expired or already-completed triggers are suppressed cleanly. `[Inferred]`

## 20. Examples and industry usage
- Fitness apps prompting goal-setting on Monday mornings or New Year's Day, and e-commerce stores offering moving-related checklists when a user updates their shipping address. `[Source]` `[Inferred]`

## 21. Related patterns
- [Trigger](trigger.md)
- [Fresh Start Effect](fresh-start-effect.md)
- [Tailoring](tailoring.md)
- [Reminder Scheduler](reminderscheduler.md)

## 22. Ethical considerations
Timing messages to moments of vulnerability or major life transitions carries high persuasive power. `[Source]` Use Kairos to offer genuine assistance aligned with the user's goals, never to exploit emotional distress, grief, or financial pressure. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Kairos (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- Wikipedia, *Kairos*: http://en.wikipedia.org/wiki/Kairos
- E. C. White, *Kaironomia*, p. 13
- Lundberg et al. (2008), *The essential guide to rhetoric* (2nd ed.), Macmillan Learning, p. 15
- Richard C. Jebb (trans.) (1909), *The Rhetoric of Aristotle*, Cambridge: University Press
- Learning Loop, *Kairos*: https://learningloop.io/plays/psychology/kairos
