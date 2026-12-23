# Fixed rewards

## 1. Pattern identity
- **Name:** Fixed rewards `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Fundamentals of rewards `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Fixed-rewards `[Source]`
- **Source completeness:** complete (5 screenshots on the page) `[Source]`

## 2. Problem summary
Users need clear, predictable acknowledgment when they reach defined goals so they understand which behaviors are valued and stay motivated to continue. `[Source]`

## 3. When to use
- Use when users should receive a known reward upon reaching a specific, clearly defined goal rather than on a random event. `[Source]`
- Use when users are unlikely to become bored or acclimated to receiving a predictable reward. `[Source]`

## 4. When not to use
- Do not rely solely on fixed rewards for long-term repetitive loops where users quickly habituate to predictable payouts; pair or alternate with intrinsic value or [Variable Rewards](variable-rewards.md). `[Source]` `[Inferred]`
- Do not offer trivial, meaningless rewards that users do not understand or value. `[Source]`

## 5. Solution overview
Deliver a consistent reward at a known time, quantity, or milestone so users have clear targets to strive for. `[Source]` Calibrate timing, amount, and reward type through iterative observation so users understand what they earned and why, and connect rewards across the experience (such as praise, points, unlocked features, privileges, or completion markers). `[Source]`

## 6. Rationale and user psychology
Grounded in behavioral reinforcement theory, fixed rewards strengthen desired responses by providing favorable feedback when a goal is met. `[Source]` Clear, fixed milestones give users transparent goals and secondary cues (such as notification counts or karma thresholds) that become associated with primary satisfaction. `[Source]` Because fixed schedules can produce a brief pause after a reward is earned, balancing reward pacing and type is essential. `[Source]`

## 7. Anatomy and visual structure
- **Goal criterion:** Explicit rule stating what action or threshold earns the reward. `[Source]`
- **Reward artifact:** Tangible or symbolic outcome (points, badge, unlocked feature, privilege, or praise). `[Source]`
- **Progress indicator:** Optional counter showing distance to the next fixed threshold. `[Inferred]`

## 8. Interaction flow and state transitions
1. User sees a clear goal and its associated fixed reward. `[Source]`
2. User completes the required actions or reaches the milestone. `[Source]`
3. System immediately grants the expected reward and explains what was earned. `[Source]`
4. System optionally reveals the next milestone in the progression. `[Inferred]`

## 9. Layout, spacing, and placement
- Surface reward criteria near the relevant action or profile progression area so users understand the rules before they act. `[Inferred]`

## 10. Copy and microcopy guidelines
- State exact thresholds and rewards in plain language; a reward users do not understand has zero motivational value. `[Source]`

## 11. Responsive and mobile adaptation
- Display milestone progress and reward notifications cleanly within mobile cards or compact banners without covering primary controls. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Announce earned rewards via polite ARIA live regions (`aria-live="polite"`) and ensure reward summaries are keyboard-navigable with descriptive text alternatives for icons or badges. `[External standard]`

## 13. Edge cases and error handling
- **Post-reward pause:** Expect a natural dip in activity right after a fixed milestone is reached; use that moment to introduce a secondary exploration path or next goal. `[Inferred]`
- **Unclear value:** If users ignore a reward, test whether the timing, amount, or reward type misses what they actually care about. `[Source]`

## 14. Performance and loading behavior
- Award and persist fixed milestone rewards atomically on the server so duplicate submissions or network retries do not double-grant or drop rewards. `[Inferred]`

## 15. Analytics and instrumentation
- Track goal completion rates, time-to-milestone, and post-reward retention to tune whether rewards build too fast, too slowly, or just right. `[Source]`

## 16. Security and privacy considerations
- Validate milestone completion server-side to prevent reward spoofing or gaming. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Granting rewards users cannot understand or connect to their actions. `[Source]`
- Delivering rewards on a schedule so slow users give up, or so fast they lose all excitement. `[Source]`
- Relying on extrinsic points when the underlying task has no real utility. `[Inferred]`

## 18. Implementation checklist
- [ ] Define clear, transparent criteria for each fixed reward. `[Source]`
- [ ] Confirm users understand what the reward means and why they earned it. `[Source]`
- [ ] Balance reward types (praise, points, privileges, completion, unlocked features). `[Source]`
- [ ] Tune pacing through observation and iteration. `[Source]`

## 19. Verification and testing criteria
- Verify rewards trigger accurately and idempotently when thresholds are met. `[Inferred]`
- Verify reward copy clearly communicates both what was earned and why. `[Source]` `[Inferred]`

## 20. Examples and industry usage
- The source page documents 5 screenshots and cites Hacker News karma thresholds (unlocking voting and customization) and Stack Overflow badges as fixed-reward systems. `[Source]`

## 21. Related patterns
- [Variable Rewards](variable-rewards.md) (unpredictable schedule alternative) `[Source]`
- [Praise](praise.md) (explicit positive feedback reward) `[Source]`
- [Unlock Features](unlock-features.md) (gateway rewards) `[Source]`
- [Privileges](powers.md) (power-based rewards) `[Source]`
- [Goal-Gradient Effect](completion.md) (completion rewards) `[Source]`
- [Prolonged Play](prolonged-play.md) (resource-extension rewards) `[Source]`
- [Self-Expression](self-expression.md) (expressive rewards) `[Source]`

## 22. Ethical considerations
- Keep fixed-reward rules honest and transparent; never move goalposts retroactively after users have worked toward a stated milestone. `[Inferred]`
- Use extrinsic rewards to recognize genuine achievement or helpfulness, not to incentivize spam or low-quality quantity over quality. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Fixed-rewards `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - Jesse Schell, *The Art of Game Design: A Book of Lenses* (Carnegie Mellon University) `[Source]`
  - Wikipedia, *Reinforcement* (http://en.wikipedia.org/wiki/Reinforcement) `[Source]`
  - Gamasutra, *Psychology is fun* (http://www.gamasutra.com/view/feature/6145/psychology_is_fun.php) `[Source]`
  - Learning Loop, *Rewards* (https://learningloop.io/plays/psychology/rewards) `[Source]`
