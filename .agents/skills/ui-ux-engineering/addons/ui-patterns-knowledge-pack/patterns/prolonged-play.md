# Prolonged Play

## 1. Pattern identity
- **Name:** Prolonged Play `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay rewards `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Prolonged-play `[Source]`
- **Source completeness:** complete (4 screenshots on the page) `[Source]`

## 2. Problem summary
Users on resource-constrained products (limited storage, actions, seats, or time) need motivating incentives to invite peers, contribute quality work, or stay engaged beyond initial limits. `[Source]`

## 3. When to use
- Use when your product is built around a central, valuable resource (such as storage, monthly actions, seats, or promotion credits) that can be extended as a reward for desired user behavior. `[Source]`

## 4. When not to use
- Do not cripple a free tier so severely that users cannot evaluate the product's core value without spamming referrals. `[Inferred]`
- Do not use resource extensions to pressure users into spamming unwilling contacts. `[Inferred]`

## 5. Solution overview
Identify the core resource users value most in your product (storage space, monthly quota, project slots, or extra time) and reward desired actions (such as referrals, quality contributions, or completed milestones) by expanding that resource. `[Source]` Set clear, achievable goals, communicate the reward transparently, and balance prolonged-play rewards with other reward types such as privileges, completion, and unlocked features. `[Source]`

## 6. Rationale and user psychology
In games with lives or time limits, extra lives or extra time are the most coveted rewards because they extend play and enable higher achievement. `[Source]` In web applications, topping up core resources acts as classic positive reinforcement (Skinner, 1938) while tapping into our drive to preserve and extend valued capabilities. `[Source]`

## 7. Anatomy and visual structure
- **Central resource meter:** Clear display of current quota, storage, or remaining allowance. `[Source]` `[Inferred]`
- **Bonus-earning action:** Transparent goal (invite a friend, verify an account, contribute quality feedback) paired with the exact resource gain. `[Source]`
- **Updated capacity feedback:** Immediate visual update showing the extended allowance. `[Inferred]`

## 8. Interaction flow and state transitions
1. User sees their current resource limit alongside clear, optional ways to earn bonus capacity. `[Source]`
2. User completes the qualifying goal (such as referring a colleague who signs up or contributing quality content). `[Source]`
3. System grants the extra resource allowance and updates the usage meter immediately. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Surface bonus-resource opportunities contextually near the usage meter or account quota screen rather than interrupting active work with popups. `[Inferred]`

## 10. Copy and microcopy guidelines
- State exact, honest terms (for example, "Earn 250 MB when a friend joins and confirms their account") with no hidden expiration surprises. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Keep quota meters and referral/earning actions compact and easy to copy or share via native mobile share sheets. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure usage meters use semantic `<progress>` or `<meter>` elements with clear text values, and all referral/earning triggers are keyboard accessible. `[External standard]`

## 13. Edge cases and error handling
- **Reward expiration or downgrade:** If earned bonus resources expire or are revoked, warn users well in advance and never silently delete user data that exceeds quota. `[Inferred]`
- **Referral abuse:** Enforce server-side anti-fraud checks (such as verified signups) without penalizing legitimate users. `[Inferred]`

## 14. Performance and loading behavior
- Recalculate and display updated resource quotas immediately upon qualifying event completion. `[Inferred]`

## 15. Analytics and instrumentation
- Track referral conversion, quality of incentivized contributions, and retention of users who earn bonus resources vs. those who hit hard walls. `[Inferred]`

## 16. Security and privacy considerations
- Never auto-import or message a user's address book contacts without explicit, granular user action; let users choose exactly whom to invite. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Relying solely on prolonged-play carrots while neglecting other intrinsic or feature rewards. `[Source]`
- Making the base quota unusable so users feel forced into referral spam. `[Inferred]`
- Quietly expiring earned storage or credits without warning. `[Inferred]`

## 18. Implementation checklist
- [ ] Identify the central resource users genuinely value in your product. `[Source]`
- [ ] Define fair, attainable goals that grant bonus resource capacity. `[Source]`
- [ ] Communicate exact earning rules and any expiration terms upfront. `[Source]` `[Inferred]`
- [ ] Balance resource rewards with privileges, completion, or feature unlocks. `[Source]`

## 19. Verification and testing criteria
- Verify bonus capacity is credited accurately and reflected in quota meters immediately after qualifying actions. `[Inferred]`
- Verify usage meters and earning controls are accessible to keyboard and screen reader users. `[External standard]`

## 20. Examples and industry usage
- The source page documents 4 screenshots and cites Dropbox (250 MB bonus storage per referred friend) and Forrst (earning extra "Acorns" to promote posts through community contributions). `[Source]`

## 21. Related patterns
- [Fixed rewards](fixed-rewards.md) (parent reward framework listing prolonged play) `[Source]`
- [Usage Meter](usagemeter.md) (UI pattern displaying current resource limits) `[Inferred]`
- [Invite Friends](invite-friends.md) (common referral mechanism paired with resource rewards) `[Inferred]`
- [Privileges](powers.md) and [Unlock Features](unlock-features.md) (complementary reward types) `[Source]`

## 22. Ethical considerations
- Ensure referral-based resource rewards never use deceptive contact-harvesting or auto-inviting dark patterns. `[Inferred]`
- Avoid artificial scarcity ("pay or spam friends to keep using basic features") and never delete user-created work if a promotional resource bonus expires. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Prolonged-play `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - Jesse Schell, *The Art of Game Design: A Book of Lenses* (Carnegie Mellon University) `[Source]`
  - B. F. Skinner (1938), *The Behavior of Organisms: An Experimental Analysis* (Appleton-Century-Crofts) `[Source]`
  - Learning Loop, *Prolonged Play* (https://learningloop.io/plays/psychology/prolonged-play) `[Source]`
