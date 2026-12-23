# Achievements

## 1. Pattern identity
- **Name:** Achievements `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay rewards `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Achievements `[Source]`
- **Source completeness:** complete (3 screenshots on the page) `[Source]`

## 2. Problem summary
Users lose direction and confidence when they cannot see what goals are worth pursuing, how much progress they have made, or how their efforts compare with peers. `[Source]`

## 3. When to use
- Use to show and guide users toward what is possible and obtainable in the system. `[Source]`
- Use to let users track progress and see how much remains to discover or master. `[Source]`
- Use to let users benchmark progress against peers and build social proof of credibility and difficulty. `[Source]`

## 4. When not to use
- Do not award hollow badges for trivial actions (such as "Logged in once") that feel patronizing. `[Inferred]`
- Do not force public achievement comparisons in sensitive, private, or health-related contexts where competition causes anxiety. `[Inferred]`

## 5. Solution overview
Define meaningful achievements (badges, trophies, points, levels, or credentials) that clearly articulate desired behaviors and anchor user ambitions. `[Source]` Structure achievements as progressive, skill-appropriate challenges that break large goals into obtainable wins, and make available achievements visible so each earned item provides clear feedback on progress and remaining possibilities. `[Source]`

## 6. Rationale and user psychology
Achievements operate through multiple psychological mechanisms cited in the source: they anchor expectations around reasonable goals (anchoring effect), raise self-efficacy when users see similar peers succeed (Bandura, 1993), reward closure (goal-gradient effect), strengthen commitment when goals are explicit, provide ongoing feedback, establish social proof of merit, and enable benchmarking via social comparison (Festinger, 1954). `[Source]`

## 7. Anatomy and visual structure
- **Achievement catalog:** Visible list of earned and obtainable milestones with clear criteria. `[Source]`
- **Badge / trophy token:** Distinct visual symbol and title representing the accomplishment. `[Source]`
- **Peer attainment signal:** Optional count or percentage of peers who earned the achievement, signaling difficulty and social proof. `[Source]`

## 8. Interaction flow and state transitions
1. User browses available achievements to understand what actions and goals are valued. `[Source]`
2. User pursues a skill-appropriate milestone. `[Source]`
3. Upon meeting criteria, system awards the achievement with clear feedback and updates remaining progress. `[Source]`
4. User can optionally display or share earned achievements as social proof. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Keep the full achievement gallery on a dedicated profile or progress page, while surfacing newly earned badges in a brief, non-blocking notification. `[Inferred]`

## 10. Copy and microcopy guidelines
- Write clear, specific criteria for every achievement (for example, "Answered 10 questions accepted by peers") so users know how to earn it. `[Inferred]`

## 11. Responsive and mobile adaptation
- Use responsive grids or compact list rows for achievement galleries on mobile so badge titles and criteria remain readable without horizontal scrolling. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Provide descriptive `alt` text or accessible labels for every badge icon, including earned/locked status and earn criteria, and ensure gallery cards are keyboard navigable. `[External standard]`

## 13. Edge cases and error handling
- **Retroactive criteria changes:** Avoid revoking already-earned achievements when rules change; instead, retire legacy badges cleanly or grandfather existing earners. `[Inferred]`
- **Unobtainable badges:** Clearly mark retired or seasonal achievements so users do not waste effort chasing impossible goals. `[Inferred]`

## 14. Performance and loading behavior
- Evaluate achievement rules asynchronously or via event queues on the backend so awarding badges never slows down core user actions. `[Inferred]`

## 15. Analytics and instrumentation
- Track attainment distribution across cohorts to spot achievements that are either trivially earned by everyone or practically impossible. `[Inferred]`

## 16. Security and privacy considerations
- Allow users to control whether their earned achievements are public or private, and validate all achievement triggers server-side. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Designing achievements around pure volume ("Post 1,000 comments") that incentivize spam instead of quality. `[Inferred]`
- Hiding criteria arbitrarily when users want clear goals to aim for. `[Source]` `[Inferred]`
- Showing unattainable achievements that anchor anxiety instead of motivation. `[Source]`

## 18. Implementation checklist
- [ ] Tie achievements to meaningful, skill-appropriate behaviors. `[Source]`
- [ ] Display obtainable achievements and clear criteria so users can gauge progress. `[Source]`
- [ ] Surface peer attainment or social proof thoughtfully where appropriate. `[Source]`
- [ ] Let users control public visibility of their achievements. `[Inferred]`

## 19. Verification and testing criteria
- Verify achievements trigger accurately when criteria are met and never duplicate. `[Inferred]`
- Verify badge galleries expose earned/locked state and criteria to screen readers. `[External standard]`

## 20. Examples and industry usage
- The source page documents 3 screenshots and references gaming trophies/badges as well as professional/community merit badges. `[Source]`

## 21. Related patterns
- [Collectible Achievements](collectibleachievements.md) (UI pattern for badge collections) `[Inferred]`
- [Appropriate Challenge](appropriate-challenge.md) (calibrating achievement difficulty) `[Source]`
- [Goal-Gradient Effect](completion.md) (motivation near milestone completion) `[Source]`
- [Anchoring](anchoring.md) (setting goal expectations) `[Source]`
- [Social Proof](social-proof.md) (peer validation and credibility) `[Source]`
- [Leaderboard](leaderboard.md) (competitive peer comparison) `[Inferred]`

## 22. Ethical considerations
- Guard against manipulative "completionist" traps (such as achievements requiring real-money purchases or unhealthy daily streaks). `[Inferred]`
- Ensure achievement systems reinforce intrinsic mastery and helpfulness rather than turning every interaction into a hollow extrinsic grind. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Achievements `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - K. Ling et al. (2005), *Using social psychology to motivate contributions to online communities*, Journal of Computer-Mediated Communication 10(4) `[Source]`
  - A. Bandura (1993), *Perceived self-efficacy in cognitive development and functioning*, Educational Psychologist 28(2):117-148 `[Source]`
  - L. Festinger (1954), *A Theory of Social Comparison Processes*, Human Relations 7(2):117-140 `[Source]`
  - Mihaly Csikszentmihalyi (1990), *Flow: The Psychology of Optimal Experience*, Journal of Leisure Research 24(1):93-94 `[Source]`
  - Jamie Madigan (2016), *Why Do Achievements, Trophies, and Badges Work?* (https://www.psychologyofgames.com/2016/07/why-do-achievements-trophies-and-badges-work/) `[Source]`
  - Learning Loop, *Achievements* (https://learningloop.io/plays/psychology/achievements) `[Source]`
