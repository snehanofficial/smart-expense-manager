# Collectible Achievements

## 1. Pattern identity

- **Name**: Collectible Achievements
- **Also known as**: Badges, Trophies, Achievements, Accomplishments
- **Type**: UI Interaction Pattern
- **Category**: Social
- **Subcategory**: Reputation
- **Canonical URL**: https://ui-patterns.com/patterns/CollectibleAchievements
- **Source completeness**: complete

## 2. Problem it addresses

Community members need structured motivation to explore features, sustain quality participation, and display earned status to peers [Source].

## 3. Primary user goal

Earn, collect, and showcase visible awards that recognize milestones, specialized skills, and standing within a community [Source].

## 4. Underlying interaction model

Goal-based reward and display system: completing defined quality criteria unlocks visual badges or trophies that become part of a user's (or object's) persistent public profile [Source].

## 5. How the pattern works

1. Define a cohesive family of achievements aligned with desired community behaviors and quality standards (not just repetitive clicks) [Source].
2. Mix easy starter achievements ("first" actions) with harder, multi-step challenges that unlock progressively [Source].
3. Show both earned and available/locked achievements so users know what they can strive for [Source].
4. Design visually appealing icons/trophies and let users display and customize their earned collection [Source].
5. Use appropriate award types: temporal (time-bound winners), top-percent (maintained by ongoing activity), participation (event-linked), elite/privileged acknowledgments, or user-to-user gifts [Source].

## 6. When to use it

- Use when you want users to discover and use overlooked parts of a product in intended ways [Source].
- Use to spotlight specific features or events [Source].
- Use to give members a sense of status, accomplishment, differentiation, and community belonging [Source].

## 7. When not to use it

- Do not use if achievements reward low-quality repetition or clash with a collaborative community's values, as poorly tuned incentives can drive anti-social behavior [Source].

## 8. Conditions and prerequisites

- Clear, verifiable completion criteria tied to quality participation [Source].
- Public or semi-public user profiles (or awarded objects) where collectibles can be displayed [Source].

## 9. Common variations

- Temporal awards ("Best in August") that remain permanent once won [Source].
- Dynamic top-X% trophies that can be lost if activity drops [Source].
- Participation trophies, elite/privileged role badges, and user-to-user gift awards [Source].

## 10. Alternative patterns

- [Leaderboard](leaderboard.md) for direct numeric ranking in strictly competitive communities [Inferred].
- [Achievements](achievements.md) and [Levels](levels.md) for persuasive game-mechanics framing [Inferred].

## 11. Benefits

- Guides users across product features and reinforces desired community norms [Source].
- Builds emotional investment and switching barriers through accumulated history (loss aversion) [Source].

## 12. Drawbacks and trade-offs

- Neglecting to reward a behavior implicitly devalues it; poorly designed criteria encourage spam or gaming [Source].
- Requires ongoing tuning and abuse-reporting mechanisms to preserve perceived fairness [Source].

## 13. User expectations

Users expect transparent unlock criteria, attractive visual badges, fair enforcement, and control over showcasing their earned collection [Source, Inferred].

## 14. Cognitive considerations

Combines goal-gradient motivation, status signaling, and loss aversion (accumulated history creates attachment to the community) [Source].

## 15. Relevant interaction states

- Locked / available (criteria visible) [Source].
- In progress [Inferred].
- Newly unlocked (celebration/notification) [Inferred].
- Earned and displayed in profile showcase [Source].
- Revoked / lost (for dynamic top-X% trophies) [Source].

## 16. Accessibility considerations

- Provide descriptive text names and unlock descriptions alongside badge graphics (`alt` text or `aria-label`) so screen reader users can read every achievement [External standard].
- **Keyboard & focus:** Make badge detail popovers/modals keyboard-accessible (`Enter`/`Space` to inspect criteria, `Escape` to close) and restore focus to the selected badge. `[External standard]`

## 17. Responsive considerations

- Display badge grids cleanly across screen sizes without overflowing profile headers [Inferred].

## 18. Content and information requirements

- Distinct badge artwork, title, earn criteria, earn date (for temporal awards), and progress/status [Source].

## 19. Typical implementation concerns

- Preventing badge farming via quality thresholds and providing a "report abuse" mechanism in large communities [Source].
### Verification criteria
- Verify badges expose earned/locked status and exact criteria in text/accessible names (never icon/color alone), prevent client-side spoofing via server validation, and respect user visibility privacy. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Rewarding raw repetition (e.g., "played 20 times") instead of quality outcomes (e.g., "won 20 times this month") [Source].
- Hiding what achievements exist or making badges visually unappealing [Source].

## 21. Related patterns

- [Leaderboard](leaderboard.md)
- [Achievements](achievements.md)
- [Loss Aversion](loss-aversion.md)
- [Status](status.md)

## 22. Ethical considerations

Design incentives carefully so they do not foster toxic competition, exploit compulsive behavior, or reward spam [Source, Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/CollectibleAchievements
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "Collectible Achievements" from the Yahoo Design Pattern Library.
  2. "Social Design Patterns for Reputation Systems: An Interview with Yahoo's Bryce Glass" (Parts I & II) by Joshua Porter (bokardo.com).
  3. "Social Gaming Summit panel writeups" and "How to design a reputation system for your social media site or social game" by Jeremy Liew (lsvp.wordpress.com).
  4. "Addicted to Achievements?" from GamerScoreBlog.com.
  5. "Loss Aversion" from wikipedia.org.
  6. "I Love My Chicken Wire Mommy" by Ben Brown (benbrown.com).
  7. "Designing Your Reputation System" by Bryce Glass (slideshare.net).
