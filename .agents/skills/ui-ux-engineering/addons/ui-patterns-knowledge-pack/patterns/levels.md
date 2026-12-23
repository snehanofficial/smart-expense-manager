# Levels

## 1. Pattern identity
- **Name:** Levels `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay design `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Levels `[Source]`
- **Source completeness:** complete (1 screenshots on the page) `[Source]`

## 2. Problem summary
Users need a clear way to see their progress, measure personal development, and encounter challenges matched to their growing skill. `[Source]`

## 3. When to use
- Use when you need to match system complexity and challenges to each user's current skill level. `[Source]`
- Use when a complex learning or onboarding journey should be divided into progressively more capable stages. `[Source]`

## 4. When not to use
- Do not lock essential everyday tools behind arbitrary level thresholds when users already know how to use them. `[Inferred]`
- Do not add numeric level counters to serious or sensitive workflows (such as healthcare or financial crisis tools) where gamified tiers feel trivializing. `[Inferred]`

## 5. Solution overview
Partition the product experience into ordered levels of rising difficulty, capabilities, and rewards. `[Source]` Sequence challenges so each level prepares the user for the next, let users choose a starting difficulty tier (such as beginner, intermediate, or advanced) or toggle expert views via progressive disclosure, and celebrate level completion as a concrete milestone. `[Source]`

## 6. Rationale and user psychology
As users gain experience, their skill increases and formerly challenging tasks become monotonous. `[Source]` Rooted in Csikszentmihalyi's flow theory, levels sustain engagement by keeping difficulty aligned with competence while giving users clear, bounded milestones and a tangible sense of accomplishment. `[Source]`

## 7. Anatomy and visual structure
- **Level indicator:** Clear badge, number, or tier label showing the user's current stage. `[Source]` `[Inferred]`
- **Progress track:** Visual bar or checklist showing how close the user is to completing the current level. `[Inferred]`
- **Difficulty selector or tier preview:** Control allowing users to pick or preview upcoming levels. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User starts at Level 1 (or selects a comfortable starting difficulty tier). `[Source]`
2. User completes concrete, bounded tasks within the current level (such as finishing a profile or creating a first project). `[Source]`
3. System marks the level complete, acknowledges the win, and unlocks the next tier's challenges or tools. `[Source]`
4. User advances to higher-skill tasks without repeating already mastered basics. `[Source]`

## 9. Layout, spacing, and placement
- Display current level and next-milestone progress in a persistent header, profile summary, or onboarding checklist without crowding the main canvas. `[Inferred]`

## 10. Copy and microcopy guidelines
- Describe levels in terms of user capability and outcomes (for example, "Level 2: Team Collaboration") rather than opaque point totals alone. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Collapse multi-tier level maps into a compact current-level banner with an expandable drawer on narrow screens. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure level badges, progress bars (`role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`), and difficulty selectors are readable by screen readers and operable via keyboard. `[External standard]`

## 13. Edge cases and error handling
- **Expert onboarding:** Allow experienced users to test out of early levels or manually switch to advanced mode so they are not stuck in beginner tutorials. `[Source]` `[Inferred]`
- **Level cap:** Provide meaningful ongoing utility or mastery paths once users reach the highest level. `[Inferred]`

## 14. Performance and loading behavior
- Persist level state reliably on the server and update progress indicators optimistically after milestone completion. `[Inferred]`

## 15. Analytics and instrumentation
- Track completion rate and median time spent per level to detect bottlenecks (levels that are too hard) or trivial stages (levels passed with zero engagement). `[Inferred]`

## 16. Security and privacy considerations
- Keep user level or skill ratings private unless the user opts into public community profiles or leaderboards. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Making early levels tedious busywork with no real utility. `[Inferred]`
- Increasing level requirements exponentially ("grinding") without adding new capability or value. `[Inferred]`
- Blocking experienced users from accessing advanced features they already understand. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Break the user journey into ordered levels with clear, meaningful milestones. `[Source]`
- [ ] Scale difficulty and feature exposure gradually across levels. `[Source]`
- [ ] Allow users to choose a starting difficulty or reveal advanced controls when ready. `[Source]`
- [ ] Celebrate level completion and preview what the next level enables. `[Source]` `[Inferred]`

## 19. Verification and testing criteria
- Verify each level introduces a clear, achievable goal and transitions cleanly to the next tier on completion. `[Source]` `[Inferred]`
- Verify progress indicators and level selectors meet keyboard and screen reader accessibility standards. `[External standard]`

## 20. Examples and industry usage
- The source page notes 1 screenshot and cites video game difficulty modes ("easy, medium, hard") and staged product onboarding (profile -> first project -> invite collaborators). `[Source]`

## 21. Related patterns
- [Appropriate Challenge](appropriate-challenge.md) (theoretical basis for balancing skill and difficulty) `[Source]`
- [Unlock Features](unlock-features.md) (granting new capabilities as levels increase) `[Source]` `[Inferred]`
- [Goal-Gradient Effect](completion.md) (completing sub-goals and level milestones) `[Source]` `[Inferred]`
- [Progressive Disclosure](progressivedisclosure.md) (hiding advanced options until needed) `[Source]`
### Suitable alternatives & selection trade-offs
- **[Achievements](achievements.md) / [Onboarding Checklist](onboardingchecklist.md):** Use Achievements for discrete skill milestones or Onboarding Checklist for initial activation; reserve Levels for long-term multi-stage mastery where tier progression unlocks real value. `[Original recommendation]`

## 22. Ethical considerations
- Ensure levels measure real user progress or learning rather than arbitrary time-spent or monetization quotas. `[Inferred]`
- Avoid status-shaming lower-level users in community interfaces; frame early levels as welcoming entry points. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Levels `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - Jesse Schell (2008), *The Art of Game Design: A Book of Lenses* (Carnegie Mellon University) `[Source]`
  - Mihaly Csikszentmihalyi (1990), *Flow: The Psychology of Optimal Experience*, Journal of Leisure Research 24(1):93-94 `[Source]`
  - Learning Loop, *Levels* (https://learningloop.io/plays/psychology/levels) `[Source]`
