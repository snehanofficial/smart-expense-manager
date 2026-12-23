# Investment Loops

## 1. Pattern identity
- **Name:** Investment Loops `[Source]`
- **Also known as:** Hook Model, Habit Loop `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay design `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/investment-loops `[Source]`
- **Source completeness:** complete (1 screenshots on the page) `[Source]`

## 2. Problem summary
Users rarely form lasting habits from one-off interactions; products need a cycle where user effort stores value and sets up the next reason to return. `[Source]`

## 3. When to use
- Use when designing products that rely on repeated, habit-forming engagement over time. `[Source]`
- Use when user contributions (content, preferences, connections, or data) can directly improve future sessions. `[Source]`

## 4. When not to use
- Do not engineer habit loops for one-time or infrequent utility tasks (such as filing taxes or canceling a service). `[Inferred]`
- Do not trap users in compulsive checking loops that deliver no genuine long-term value. `[Inferred]`

## 5. Solution overview
Design a repeating cycle of trigger, simple action, reward, and user investment. `[Source]` Ask users to invest a small amount of time, data, effort, or money in anticipation of a future reward, ensure each investment stores lasting value that makes the product better with use, and connect those investments to internal or external triggers that bring users back. `[Source]`

## 6. Rationale and user psychology
Drawing on Nir Eyal's Hook Model and BJ Fogg's Behavior Model, anticipating a future reward increases the likelihood of returning. `[Source]` For example, sending a message to a friend is a small investment that sets up a future reply (a reward and trigger to return). `[Source]` As stored value accumulates across cycles, switching away becomes less appealing and the product becomes part of the user's routine. `[Source]` `[Inferred]`

## 7. Anatomy and visual structure
- **Trigger:** External cue (notification, email) or internal cue (routine need, boredom, curiosity) prompting entry. `[Source]`
- **Low-friction action:** Simple core behavior executed in anticipation of value. `[Source]`
- **Variable or delayed reward:** Outcome that satisfies the user's immediate expectation. `[Source]` `[Inferred]`
- **Investment prompt:** Lightweight step (saving preferences, inviting a peer, adding content) that loads the next trigger. `[Source]`

## 8. Interaction flow and state transitions
1. User encounters an external or internal trigger and opens the product. `[Source]`
2. User performs the simplest core action toward a reward. `[Source]`
3. System delivers value and invites a small investment (such as customizing a feed, replying, or saving work). `[Source]`
4. System stores that investment, improving personalization or social state and priming the next return trigger. `[Source]`

## 9. Layout, spacing, and placement
- Place investment prompts immediately after a rewarding outcome, when motivation is highest, rather than gating initial entry behind heavy setup. `[Inferred]`

## 10. Copy and microcopy guidelines
- Explain clearly how the user's effort benefits their future experience (for example, "Follow 3 topics to tailor your daily digest"). `[Inferred]`

## 11. Responsive and mobile adaptation
- Support quick, single-tap or short-input investments on mobile so users can complete the loop in brief sessions. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure investment controls, notification preferences, and core actions are keyboard accessible and clearly labeled for assistive technologies. `[External standard]`

## 13. Edge cases and error handling
- **Data portability and reset:** Allow users to inspect, edit, or delete stored investments (preferences, history, saved items) if their needs change. `[Inferred]`
- **Notification fatigue:** Throttle external triggers if users ignore them so reminders do not become spam. `[Inferred]`

## 14. Performance and loading behavior
- Persist user investments reliably and reflect updated stored value immediately on the next session load. `[Inferred]`

## 15. Analytics and instrumentation
- Track loop completion rates (trigger -> action -> investment -> return) and long-term cohort retention rather than raw notification click volume alone. `[Inferred]`

## 16. Security and privacy considerations
- Protect stored user investments (personal data, social graphs, preferences) with clear privacy controls and honest export/deletion options. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Asking for large upfront investments before the user has experienced any reward. `[Inferred]`
- Relying exclusively on noisy external notifications without cultivating genuine internal value. `[Source]` `[Inferred]`
- Treating "addictive" engagement as a goal regardless of user well-being. `[Inferred]`

## 18. Implementation checklist
- [ ] Identify the simplest core action a user can take toward a reward. `[Source]`
- [ ] Design a lightweight investment step that stores lasting value in the product. `[Source]`
- [ ] Map both external triggers and internal triggers that bring users back. `[Source]`
- [ ] Provide clear user controls over stored data and notification frequency. `[Inferred]`

## 19. Verification and testing criteria
- Verify each investment visibly improves subsequent sessions (better recommendations, saved progress, or meaningful replies). `[Source]` `[Inferred]`
- Verify users can opt out of external triggers easily. `[Inferred]`

## 20. Examples and industry usage
- The source page notes 1 screenshot and cites messaging a friend to set up a future reply as a canonical investment loop. `[Source]`

## 21. Related patterns
- [Variable Rewards](variable-rewards.md) (unpredictable rewards often paired with habit loops) `[Inferred]`
- [Trigger](trigger.md) (external and internal cues initiating action) `[Source]` `[Inferred]`
- [Endowment Effect](endowment-effect.md) (higher perceived value of things users helped build) `[Inferred]`
- [Sunk Cost Effect](sunk-cost-effect.md) (continued engagement driven by prior investment) `[Inferred]`

## 22. Ethical considerations
- The source explicitly notes using investment loops to build "addictive products"; agents and designers must apply strong ethical guardrails here. `[Source]` `[Inferred]`
- Never engineer compulsion loops that exploit anxiety, loneliness, or FOMO to extract attention against the user's best interest. `[Inferred]`
- Ensure stored value genuinely serves the user (better utility, learning, or connection) and never lock users in by blocking data export or account deletion. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/investment-loops `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - BJ Fogg (2009), *A behavior model for persuasive design* (Persuasive '09) `[Source]`
  - Nir Eyal & Ryan Hoover (2014), *Hooked: How to build habit-forming products* (Penguin Canada) `[Source]`
  - Anders Toxboe, *Making the Hook Model actionable* (https://ui-patterns.com/blog/making-the-hook-model-actionable) `[Source]`
