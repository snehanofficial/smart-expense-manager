# Unlock Features

## 1. Pattern identity
- **Name:** Unlock Features `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay rewards `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Unlock-features `[Source]`
- **Source completeness:** complete (3 screenshots on the page) `[Source]`

## 2. Problem summary
Presenting every advanced feature at once overwhelms new users, while static feature sets can bore experienced users who want to explore and grow within the product. `[Source]`

## 3. When to use
- Use when distinguishing new users from experienced, trusted contributors. `[Source]`
- Use when encouraging sustained engagement and exploration across a growing product. `[Source]`
- Use when you want the interface to unfold gradually as users demonstrate readiness. `[Source]`

## 4. When not to use
- Do not lock essential safety, accessibility, or core paid features behind arbitrary engagement grind. `[Inferred]`
- Do not rely on feature unlocking as your product's sole motivation; the product must remain rewarding once everything is unlocked. `[Source]`

## 5. Solution overview
Gate advanced or specialized capabilities behind clear milestones, points, or behavior-specific criteria (such as commenting or uploading milestones) so users earn new tools as their skill grows. `[Source]` Reward both contributors and curators, match unlocked tools to appropriate skill levels, and ensure the core experience remains intrinsically satisfying even after every feature is unlocked. `[Source]`

## 6. Rationale and user psychology
Unlocking features matches growing user competence to avoid both early overwhelm and later boredom (flow theory). `[Source]` Once earned, unlocked tools and status leverage loss aversion and the endowment effect: users value capabilities they worked to earn more than unearned ones, increasing retention. `[Source]` Publicly visible unlocked status also acts as social proof of trustworthiness. `[Source]`

## 7. Anatomy and visual structure
- **Unlockable capability:** Advanced action, customization, or tool initially gated. `[Source]`
- **Unlock criteria:** Points threshold (e.g., karma) or behavior-specific milestone (e.g., 10 quality submissions). `[Source]`
- **Progress and unlock notice:** Indicator showing proximity to the next unlock and celebration when earned. `[Inferred]`

## 8. Interaction flow and state transitions
1. New user starts with a clean, approachable core feature set. `[Source]`
2. User sees clear, attainable milestones for unlocking additional capabilities. `[Source]`
3. User completes quality actions or earns required points. `[Source]`
4. System unlocks the feature, notifies the user, and integrates the new control into the UI. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Keep locked features unobtrusive (for example, listed in a progression overview or subtle tooltip) so the active workspace is not cluttered with padlocks. `[Inferred]`

## 10. Copy and microcopy guidelines
- State exact, fair unlock criteria clearly ("Unlock custom themes at 250 karma") and explain what the unlocked feature enables. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Present unlock milestones in a compact profile or progress drawer on mobile rather than overlaying locked badges across small toolbars. `[Inferred]`

## 12. Accessibility and keyboard navigation
- If locked controls are shown in the UI, use `aria-disabled="true"` with an accessible description of how to unlock them rather than unlabelled disabled buttons. `[External standard]`

## 13. Edge cases and error handling
- **Gaming the system:** Expect some users to farm points or spam low-effort actions to unlock features; enforce quality checks and rate limits. `[Source]`
- **Drowning out newcomers:** Prevent veteran users with unlocked power tools from monopolizing visibility over high-quality new users. `[Source]`
- **End of the road:** Ensure the product stays genuinely useful and enjoyable once all features are unlocked. `[Source]`

## 14. Performance and loading behavior
- Gate feature access on the server and dynamically load newly unlocked UI modules when earned. `[Inferred]`

## 15. Analytics and instrumentation
- Track unlock progression rates, gaming/abuse flags, and post-full-unlock retention to ensure the system rewards quality rather than churn. `[Source]` `[Inferred]`

## 16. Security and privacy considerations
- Enforce all feature-unlock permissions server-side so users cannot bypass gates by editing client state. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Punishing inactive users by stripping previously unlocked features, which often accelerates churn. `[Source]`
- Allowing point-farming loopholes that degrade community quality. `[Source]`
- Designing an experience that becomes boring the moment all features are unlocked. `[Source]`

## 18. Implementation checklist
- [ ] Define clear, fair unlock criteria (points or behavior-specific milestones). `[Source]`
- [ ] Ensure initial features are complete enough to deliver immediate value. `[Inferred]`
- [ ] Add anti-gaming safeguards and quality filters. `[Source]`
- [ ] Verify the post-unlock experience remains intrinsically rewarding. `[Source]`

## 19. Verification and testing criteria
- Verify locked capabilities are enforced server-side and unlock immediately when criteria are met. `[Inferred]`
- Verify locked-state explanations are accessible to keyboard and screen reader users. `[External standard]`

## 20. Examples and industry usage
- The source page documents 3 screenshots and cites Hacker News karma thresholds (10 karma to upvote comments, 51 to downvote/flag, 200 to create polls, 250 to customize header color) and Stack Overflow reputation as social proof. `[Source]`

## 21. Related patterns
- [Privileges](powers.md) (earned powers frequently paired with feature unlocking) `[Source]`
- [Appropriate Challenge](appropriate-challenge.md) (matching unlocked complexity to skill) `[Source]`
- [Loss Aversion](loss-aversion.md) and [Endowment Effect](endowment-effect.md) (lock-in mechanisms cited in source) `[Source]`
- [Social Proof](social-proof.md) (credibility signaled by unlocked status) `[Source]`
- [Variable Rewards](variable-rewards.md) (alternative to prevent reward acclimation) `[Source]`

## 22. Ethical considerations
- Never use feature unlocking to hold basic usability, privacy controls, or accessibility hostage behind engagement quotas. `[Inferred]`
- Avoid punitive feature-stripping ("use it or lose it") that exploits loss aversion and anxiety. `[Source]` `[Inferred]`
- Ensure unlock paths do not unfairly entrench veteran cliques at the expense of new community members. `[Source]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Unlock-features `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - Jesse Schell, *The Art of Game Design: A Book of Lenses* (Carnegie Mellon University) `[Source]`
  - Jason Gross, *Karma as a Social Interaction Design Pattern in Websites* (Six Revisions) `[Source]`
  - Jason Gross, *How fun is your website?* (Six Revisions) `[Source]`
  - Wikipedia, *Gaming the system* (http://en.wikipedia.org/wiki/Gaming_the_system) `[Source]`
  - Mihaly Csikszentmihalyi (1990), *Flow: The Psychology of Optimal Experience*, Journal of Leisure Research 24(1):93-94 `[Source]`
  - Richard Thaler (1980), *Toward a positive theory of consumer choice*, Journal of Economic Behavior & Organization 1(1):39-60 `[Source]`
  - Learning Loop, *Unlock Features* (https://learningloop.io/plays/psychology/unlock-features) `[Source]`
