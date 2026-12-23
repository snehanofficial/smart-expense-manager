# Activity Stream

## 1. Pattern identity

- **Name**: Activity Stream
- **Also known as**: Activity Feed, News Feed
- **Type**: UI Interaction Pattern
- **Category**: Social
- **Subcategory**: Social interactions
- **Canonical URL**: https://ui-patterns.com/patterns/ActivityStream
- **Source completeness**: complete

## 2. Problem it addresses

Users want a consolidated, real-time overview of recent system or contact actions that matter to them without checking multiple pages [Source].

## 3. Primary user goal

Catch up quickly on relevant updates from people or topics they care about, and jump directly to an actor, object, or response action [Source].

## 4. Underlying interaction model

Real-time event aggregation feed: user actions are structured as `Actor | Verb | Object | [Indirect object] | [Context]`, filtered for personal relevance, aggregated when repetitive, and rendered in a uniform, scannable stream [Source].

## 5. How the pattern works

1. Aggregate recent actions either for a single user (profile activity log) or across a user's contacts and followed items (home feed) [Source].
2. Structure each entry around clear components: Actor, Verb (such as liked, commented, uploaded, shared, followed), Object, optional Indirect Object, and Context [Source].
3. Group similar consecutive events into a single summary story (for example, "David, Thomas, and Ashley changed their profile pictures") [Source].
4. Use a consistent visual layout with a dedicated avatar column for actors so users can scan relevance quickly [Source].
5. Link each actor, object, and action so users can explore or respond directly [Source].

## 6. When to use it

- Use when helping users stay in touch with contacts' recent activities [Source].
- Use to prompt users to react or reply to others' actions [Source].
- Use to showcase system capabilities organically through peer activity [Source].

## 7. When not to use it

- Do not use when user activity is not a core element of the system [Source].

## 8. Conditions and prerequisites

- Sufficient user activity volume and clear relevance-filtering rules to separate signal from noise [Source].

## 9. Common variations

- Single-user profile activity stream [Source].
- Multi-user personalized news/activity feed [Source].
- Searchable or permalinked stream vs. ephemeral real-time list [Source].

## 10. Alternative patterns

- [Notifications](notifications.md) for targeted alerts directed specifically at the current user rather than ambient peer updates [Inferred].
- [Dashboard](dashboard.md) for aggregated metrics rather than chronological social stories [Inferred].

## 11. Benefits

- Drives engagement, timely awareness, and feature discovery [Source].
- Combines small quantitative and qualitative signals into meaningful, filterable stories [Source].

## 12. Drawbacks and trade-offs

- Ephemeral feeds push older items out of view quickly before users have time to act [Source].
- Poor relevance filtering turns the stream into overwhelming noise [Source].
- Most implementations omit negative events (such as unfollowing or removing friends) to avoid social friction [Source].

## 13. User expectations

Users expect fresh updates, consistent card/row formatting, recognizable actor avatars, and relevant filtering [Source, Inferred].

## 14. Cognitive considerations

Consistent visual structure and a dedicated actor-avatar column support rapid scanning, because users judge relevance primarily by who performed the action [Source].

## 15. Relevant interaction states

- Live / loading new items [Source, Inferred].
- Aggregated multi-actor story vs. individual item [Source].
- Empty feed (new user with no connections/followed items) [Inferred].
- Error or offline state [Inferred].

## 16. Accessibility considerations

- Render feed items as semantic `<article>` or `<li>` elements inside a `<ul aria-label="Activity feed">` or `role="feed"`, and avoid auto-refreshing content without user control so reading focus is not disrupted [External standard].
- **Keyboard & focus:** Keep feed items, expanders, and action links operable via `Tab`/`Enter`/`Space`, and never move focus away from the user's current feed position when live updates prepend. `[External standard]`

## 17. Responsive considerations

- Keep avatar column compact and wrap action text cleanly on narrow screens; avoid multi-column feed layouts on mobile [Inferred].

## 18. Content and information requirements

- Actor name and avatar, action verb, target object/preview, timestamp/context, and direct links or reaction controls [Source].

## 19. Typical implementation concerns

- Relevance ranking, deduplicating/aggregating burst events, and choosing between cursor pagination or pull-to-refresh [Source, Inferred].
### Verification criteria
- Verify feed entries use semantic lists/articles, enforce authorization filtering server-side, handle loading/empty/load-error/stale-refresh states gracefully, and avoid unexpected focus shifts when new items arrive. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Showing unaggregated repetitive events (for example, 15 separate "changed profile picture" rows) [Source].
- Inconsistent visual styling across different activity types, breaking scan speed [Source].
- Broadcasting negative social events (such as friend removals) [Source].

## 21. Related patterns

- [Follow](follow.md)
- [Friend list](friend-list.md)
- [Reaction](reaction.md)
- [Auto-sharing](auto-sharing.md)
- [Notifications](notifications.md)

## 22. Ethical considerations

Respect privacy boundaries and user visibility settings; do not surface private actions in public or broad contact streams [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/ActivityStream
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "Activity feed" at the Social Media Design Pattern Library.
  2. "Activity Streams presentation" by Chris Messina.
  3. "Activity Streams, Ephemeral Data and the Short List Pattern" by Corvus Consulting.
  4. "Activity stream scanning affordances" by Steve Kuhn.
  5. Activity stream standardized format (activitystrea.ms).
