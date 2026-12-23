# Vote To Promote

## 1. Pattern identity

- **Name:** Vote To Promote `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Community driven `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/VoteToPromote `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users want to surface and promote interesting or popular community-submitted content democratically through upvotes or votes. `[Source]`

## 3. When to use

- Use when a large, active community submits content and you want users to democratically curate what is most interesting or timely. `[Source]`
- Use when you want to scale content discovery without hiring full-time editorial reviewers. `[Source]`

## 4. When not to use

- Do not use in small communities where too few votes are cast to produce meaningful rankings. `[Source]`
- Do not confuse popularity with objective quality or editorial accuracy; if you need strict editorial standards, community voting alone may drift toward the lowest common denominator. `[Source]`

## 5. Solution mechanics

1. Display a voting control (upvote, or upvote/downvote) directly beside each item, limiting each user to one vote per item (with the ability to toggle/change their vote). `[Source]`
2. Show clear immediate feedback when a vote is cast, plus the user's prior vote state and the item's total vote count. `[Source]`
3. Aggregate top-voted items into popular feeds, and boost voted items in search and tag views. `[Source]`
4. Pair with a content submission flow (and optionally an embeddable third-party vote widget). `[Source]`
5. Implement anti-abuse safeguards: rate-limit votes per time period, cap or monitor targeted downvoting against specific authors, weight original content over re-shares, and optionally discount coordinated friend-ring votes. `[Source]`

## 6. Rationale and user psychology

Community voting puts users at the center of curation and surfaces fresh, trending content rapidly without paid editorial staff. `[Source]` However, because visible vote counts influence subsequent voters (social proof / herd behavior), voting is not truly independent and can gravitate toward easily digestible popularity rather than depth. `[Source]`

## 7. Interaction states and lifecycle

- **Unvoted:** Shows neutral vote button and current score. `[Source]` `[Inferred]`
- **Voted (Active):** Visually highlighted state (`aria-pressed="true"`) and incremented score. `[Source]` `[External standard]`
- **Toggled Off / Changed:** User clicks again to retract or switch their vote. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Place the vote button and count consistently on the leading edge or footer of each feed card so users can scan scores and vote effortlessly. `[Source]` `[Inferred]`

## 9. Copy and microcopy guidance

- Provide clear accessible labels including the item context (for example, "Upvote 'Article Title', current score 42") rather than bare icon buttons. `[External standard]`

## 10. Validation, feedback, and error recovery

- Update the vote state optimistically for snappy feel, and roll back with a brief error notice if the server rejects the vote (e.g., rate limit hit or unauthenticated). `[Inferred]`

## 11. Keyboard and focus behavior

- Render vote controls as native `<button>` elements reachable via Tab and activated via Space/Enter without causing page scroll jumps. `[External standard]`
- **Focus management:** Use native `<button aria-pressed>` for upvote/downvote controls so focus stays on the control on activation without jumping when list items reorder immediately. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 4.1.2 (Name, Role, Value):** Use `aria-pressed="true|false"` on toggle vote buttons and provide descriptive `aria-label`s. `[External standard]`
- **WCAG 2.2 SC 1.4.1 (Use of Color):** Distinguish voted vs unvoted states with icon fill/shape or border/text changes, not color alone. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure upvote/downvote buttons have at least 24x24 CSS px (prefer 44x44 CSS px) hit areas and enough separation so users do not accidentally hit downvote when aiming for upvote. `[External standard]`

## 14. Performance and perceived latency

- Use optimistic UI updates and atomic database/cache counters; apply time-decay ranking algorithms (e.g., Hacker News/Reddit-style gravity) so old high-score posts do not pin the top forever. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Enforce one-vote-per-user constraints server-side, rate-limit voting velocity, detect sockpuppet/brigading rings, and guard against targeted harassment via mass downvoting. `[Source]` `[Inferred]`

## 16. Edge cases and failure modes

- **Unauthenticated clicks:** Prompt sign-in cleanly (or preserve intent after login) rather than silently ignoring the click. `[Inferred]`
- **Brigading / Friend-voting:** Monitor and discount suspiciously correlated voting clusters. `[Source]`

## 17. Anti-patterns and common mistakes

- Launching Vote To Promote with a tiny user base where every post sits at 1 vote. `[Source]`
- Allowing unlimited votes or unthrottled downvoting against a single author. `[Source]`
- Using `<div>` or `<span>` click handlers for vote arrows with no accessible label or `aria-pressed` state. `[External standard]`

## 18. Implementation notes for agents

- Model votes as unique `(userId, itemId, direction)` records, expose toggle `<button aria-pressed>` controls, and combine vote score with time-decay + anti-abuse rate limits. `[Source]` `[External standard]`

## 19. Verification and test checklist

- Verify one user gets one vote per item and can retract/change it. `[Source]`
- Verify optimistic UI rolls back on server error or rate-limit rejection. `[Inferred]`
- Verify vote buttons expose `aria-pressed` and descriptive `aria-label`s. `[External standard]`
- Verify rate limits block rapid automated voting bursts. `[Source]`

## 20. Source examples and evidence

- Source page notes 14 screenshot examples and discusses the four core mechanisms plus "wisdom of crowds" pitfalls and anti-abuse controls. `[Source]`

## 21. Related patterns

- [Rate Content](ratecontent.md): evaluates quality on a scale (1-5) rather than binary/up-down popularity promotion. `[Source]`
- [Flagging & Reporting](flagging-and-reporting.md): community moderation companion for spam and abusive submissions. `[Inferred]`
- [Pay To Promote](pay-to-promote.md): paid visibility alternative to organic community voting. `[Inferred]`

## 22. Open gaps and unknowns

- Specific UIs from the 14 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/VoteToPromote `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
