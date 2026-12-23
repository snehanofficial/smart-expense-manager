# Leaderboard

## 1. Pattern identity

- **Name**: Leaderboard
- **Also known as**: Highscore
- **Type**: UI Interaction Pattern
- **Category**: Social
- **Subcategory**: Reputation
- **Canonical URL**: https://ui-patterns.com/patterns/leaderboard
- **Source completeness**: incomplete (Rationale section is absent on the source page)

## 2. Problem it addresses

Users in competitive communities want to see who the top performers are in a specific category or overall [Source].

## 3. Primary user goal

Check top-ranked competitors, compare one's own standing against peers, and track progress toward climbing the ranks [Source].

## 4. Underlying interaction model

Ordered score ranking: a fixed-length list ranks competitors from highest to lowest score, optionally segmented by time window, category, or friend group [Source].

## 5. How the pattern works

1. Display a fixed number of competitors ranked from highest to lowest score [Source].
2. Offer multiple views across time windows (all-time, weekly, daily) and categories (such as most points or most shares) [Source].
3. Default to a recent window (weekly or daily) rather than all-time so "latest movers" stay visible and rankings do not stagnate [Source].
4. Show the current user's own rank along with the competitors immediately above and below them [Source].
5. Keep leaderboards contextual (comparing users of similar activity level/cohort, or friends) and update scores continuously [Source].

## 6. When to use it

- Use when the community is genuinely competitive (such as player-vs-player games or stock contests) [Source].
- Use when enabling direct participant-to-participant score comparisons [Source].

## 7. When not to use it

- Do not use when core community activities are collaborative or non-competitive (such as writing content, giving feedback, or sharing photos) [Source].

## 8. Conditions and prerequisites

- An objective, continuously updated scoring metric and a competitive community culture [Source].

## 9. Common variations

- Time-windowed leaderboards (daily, weekly, all-time) [Source].
- Category-specific leaderboards [Source].
- Friend-only or local-cohort leaderboards [Source].
- Relative-standing view showing the user and their immediate neighbors [Source].

## 10. Alternative patterns

- [Collectible Achievements](collectibleachievements.md) for recognizing individual milestones and specialized skills without forcing zero-sum head-to-head ranking [Inferred].

## 11. Benefits

- Surfaces top performers and gives active competitors a clear sense of progress and gratification [Source].
- Friend-based leaderboards tap into stronger motivation to compete with known peers than with strangers [Source].

## 12. Drawbacks and trade-offs

- Rationale is not explicitly documented in the source [Source].
- All-time leaderboards become static and elite, discouraging newcomers [Source].
- Introducing leaderboards into non-competitive spaces can trigger gaming and non-constructive behavior [Source].

## 13. User expectations

Users expect accurate, frequently refreshed scores, fair anti-cheat rules, and visibility into their own standing even if they are not in the top 10 [Source, Inferred].

## 14. Cognitive considerations

Showing immediate neighbors above and below the user makes advancement feel achievable, whereas seeing only unreachable top scores is demotivating [Source].

## 15. Relevant interaction states

- Viewing ranked list (switching time window or category tab) [Source].
- Highlighted current-user row / relative standing [Source].
- Updating / live refresh [Source].

## 16. Accessibility considerations

- Render rankings as a semantic `<table>` or ordered list `<ol>` with clear column/row labels and non-color-only highlighting for the current user's row [External standard].
- **Keyboard & focus:** Keep filter/timeframe tabs and user profile links keyboard-navigable, and preserve focus on the timeframe selector when updating rankings. `[External standard]`

## 17. Responsive considerations

- Keep essential columns (rank, name/avatar, score) visible on narrow screens; hide secondary stats or move them below the name [Inferred].

## 18. Content and information requirements

- Rank position, participant identifier, score, and active time-window/category label [Source].
- **Information architecture placement:** House rankings in a dedicated Community/Standings tab with clear cohort/timeframe filters rather than cluttering primary task screens. `[Original recommendation]`

## 19. Typical implementation concerns

- Handling ties consistently, updating rankings efficiently at scale, and detecting score manipulation [Source, Inferred].
### Verification criteria
- Verify rankings render with semantic `<table>` or `<ol>` markup, respect user privacy/opt-out settings server-side, handle tie/empty states cleanly, and reflow without clipping on `320px` screens. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Defaulting to an unchanging all-time leaderboard that locks out newcomers [Source].
- Adding leaderboards to creative or feedback communities, encouraging spam or gaming [Source].
- Letting stale data linger without updates [Source].

## 21. Related patterns

- [Collectible Achievements](collectibleachievements.md)
- [Competition](competition.md)
- [Levels](levels.md)

## 22. Ethical considerations

Guard against score-gaming, harassment, and demotivation of newcomers; avoid exposing private user metrics on public leaderboards without consent [Source, Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/leaderboard
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "Leaderboard" at the Yahoo Design Pattern Library.
