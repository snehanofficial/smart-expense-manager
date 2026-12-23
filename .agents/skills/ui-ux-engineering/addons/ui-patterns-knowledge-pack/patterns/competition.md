# Competition

## 1. Pattern identity

- **Name:** Competition `[Source]`
- **Also known as:** None `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Social `[Source]`
- **Subcategory:** Social biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Competition `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

When users share an environment with finite recognition or unshareable rewards, natural competitive drives energize them to invest effort and outperform peers. `[Source]`

## 3. When to use

- Use to energize an audience into active participation, skill building, or self-improvement through challenges, leagues, or friendly contests. `[Source]`
- Use when both individual and team-based challenges make sense, especially when users opt in willingly. `[Source]`

## 4. When not to use

- Do not use when recognizing a single top winner demotivates or alienates the broader group. `[Source]`
- Do not use in collaborative, care, or safety-critical workflows where rivalry undermines cooperation or psychological safety. `[Inferred]`
- Do not use unsegmented global leaderboards where newcomers have zero realistic chance of competing. `[Inferred]`

## 5. Solution mechanics

1. **Define clear, fair arenas:** Clarify what users are competing for (skill, points, streaks, team goals) and ensure rules are transparent. `[Source]`
2. **Focus on self-improvement and peer matching:** Match competitors in fair tiers, cohorts, or personal-best brackets rather than pitting novices against veteran power users. `[Inferred]`
3. **Balance individual and group recognition:** Celebrate multiple winners, team milestones, or personal progress so one person's spotlight does not discourage everyone else. `[Source]`
4. **Make competition opt-in:** Let users choose whether to join public leaderboards or compete privately against their own past records. `[Inferred]`

## 6. Rationale and user psychology

Competition motivates engagement along two axes: internally by stimulating curiosity, mastery, and self-assessment, and externally through social status and recognition. `[Source]` Even without material prizes, competing against peers or benchmarks focuses attention and increases effort. `[Source]` However, poorly scoped competition can harm group cohesion when rewards are zero-sum and exclusionary. `[Source]`

## 7. Interaction states and lifecycle

- **Opt-in / Matching:** User enters a challenge, league, or cohort with clear rules and timeframe. `[Inferred]`
- **Active tracking:** Interface displays current standing, gap to next tier, and personal progress. `[Inferred]`
- **Resolution:** Round ends, winners and contributors are recognized, and cohorts reset fairly for the next cycle. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Highlight the user's own rank and nearby peers (relative standing) rather than only the unattainable top 10. `[Inferred]`
- Use calm, encouraging visual cues for progress and tier movement rather than punitive "loser" badges. `[Inferred]`

## 9. Copy and microcopy guidance

- Frame challenges around growth and shared energy ("Weekly Sprint", "Beat your personal best") rather than hostile or demeaning language. `[Inferred]`
- State scoring rules and tie-breakers clearly so outcomes feel fair. `[Inferred]`

## 10. Validation, feedback, and error recovery

- Allow users to leave or mute competitive leaderboards at any time without losing core product functionality or personal progress data. `[Inferred]`

## 11. Keyboard and focus behavior

- Ensure leaderboard tables, cohort tabs, and opt-in/opt-out toggles are keyboard-navigable with clear focus indicators. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.3.1 (Info and Relationships):** Structure rankings and score tables with semantic table markup (`<table>`, `<th>`, `scope`) so screen readers can navigate ranks and scores cleanly. `[External standard]`
- **WCAG 2.2 SC 1.4.1 (Use of Color):** Do not rely only on green/red arrows to show rank up/down; include text or accessible icon labels. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Keep ranking rows scannable on narrow screens and ensure challenge join/leave buttons meet at least 24x24 CSS px (prefer 44x44 CSS px) targets. `[External standard]`

## 14. Performance and perceived latency

- Debounce or batch leaderboard rank recalculations on the server and paginate large rankings rather than loading thousands of rows at once. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Prevent score spoofing, bot farming, and multi-account manipulation through server-side validation and anti-cheat checks. `[Inferred]`
- Default competitive profiles to opt-in or pseudonymous display if users prefer not to broadcast performance metrics publicly. `[Inferred]`

## 16. Edge cases and failure modes

- **Demotivating gap:** Newcomers see top scores 100x higher than theirs and quit immediately. `[Inferred]`
- **Group alienation:** Over-celebrating a single winner makes the rest of the community feel invisible. `[Source]`
- **Gaming the metric:** Users optimize for raw point volume at the expense of quality (e.g., spammy posts to win a contest). `[Inferred]`

## 17. Anti-patterns and common mistakes

- Forcing every user onto a public leaderboard with no opt-out. `[Inferred]`
- Designing zero-sum mechanics in products that rely on team collaboration (see [Liking](liking.md) on cooperation vs. competition). `[Source]`
- Ignoring smurfing, cheating, or spam-farming in ranked challenges. `[Inferred]`

## 18. Implementation notes for agents

- Segment leaderboards into time-boxed leagues or skill cohorts (weekly resets, friend circles, or personal-best mode) so everyone has a fair shot. `[Inferred]`
- Pair with [Status](status.md) and [Leaderboard](leaderboard.md) carefully, keeping opt-out controls prominent. `[Inferred]`

## 19. Verification and test checklist

- Verify users can opt out of public competition without losing core features. `[Inferred]`
- Verify scoring rules are documented and enforced server-side against tampering. `[Inferred]`
- Verify leaderboard tables use semantic markup and accessible rank-change indicators. `[External standard]`

## 20. Source examples and evidence

- Source page notes 0 screenshots on the page. `[Source]`
- Source cites Weiksner, Fogg, & Liu (2008) *Six Patterns for Persuasion in Online Social Networks*, Fogg (2003), and Mental Notes *Competition*. `[Source]`

## 21. Related patterns

- [Status](status.md): relative standing motivates competitive effort. `[Source]`
- [Liking](liking.md): contrasts competition with cooperation for group bonding. `[Source]`
- [Retaliation](revenge.md): playful rivalry in turn-based challenges. `[Inferred]`
- [Leaderboard](leaderboard.md): UI component for displaying rankings. `[Inferred]`
- [Achievements](achievements.md): recognizing milestones beyond single-winner ranks. `[Inferred]`

## 22. Ethical considerations

- **Compulsion and burnout:** Avoid endless, high-anxiety competitive loops or pay-to-win mechanics that exploit users' status drive. `[Inferred]`
- **Group harm and exclusion:** Never sacrifice community morale or team trust by pitting coworkers or peers against each other unfairly. `[Source]`
- **Privacy:** Allow pseudonymous or private participation so users are not publicly shamed for low scores. `[Inferred]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Competition `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Weiksner, Fogg, & Liu (2008) *Six Patterns for Persuasion in Online Social Networks*; Get Mental Notes *Competition*; Wikipedia *Competition*; Fogg (2003) *Persuasive Technology*; Learning Loop *Competition* (`https://learningloop.io/plays/psychology/competition`). `[Source]`
