# Follow

## 1. Pattern identity

- **Name**: Follow
- **Also known as**: Subscribe
- **Type**: UI Interaction Pattern
- **Category**: Social
- **Subcategory**: Social interactions
- **Canonical URL**: https://ui-patterns.com/patterns/follow
- **Source completeness**: complete

## 2. Problem it addresses

Users want to stay up to date with topics, themes, channels, events, or people without requiring mutual friendship or waiting for real-world friends to join [Source].

## 3. Primary user goal

Personalize their feed and discover fresh content by subscribing to specific people, topics, or channels of interest [Source].

## 4. Underlying interaction model

Asymmetric one-way subscription: a user selects objects (people, topics, channels, events, artists) to follow, and updates from those objects flow into the user's [Activity Stream](activitystream.md) and recommendations [Source].

## 5. How the pattern works

1. Place a clear "Follow" / "Subscribe" control on followable objects (profiles, topics, channels, tags, or events) [Source].
2. When activated, immediately establish a one-way subscription without requiring approval from the target (unless private) [Source, Inferred].
3. Surface updates from followed objects in the user's [Activity Stream](activitystream.md) [Source].
4. Use followed objects to recommend related, undiscovered people or topics [Source].

## 6. When to use it

- Use when letting users personalize their experience around specific topics, themes, channels, or people [Source].

## 7. When not to use it

- Do not use when relationships must be strictly mutual and private; use [Friend](friend.md) instead [Source, Inferred].

## 8. Conditions and prerequisites

- Followable entities (people, topics, channels) and a feed or notification mechanism to deliver updates [Source].

## 9. Common variations

- Following people/creators [Source].
- Following topics, tags, channels, artists, or events [Source].

## 10. Alternative patterns

- [Friend](friend.md) for mutual, two-way personal connections [Source].
- [Favorites](favorites.md) for bookmarking static items rather than subscribing to ongoing updates [Inferred].

## 11. Benefits

- Delivers rich, varied, curated content even if none of a user's offline friends use the service or share the same tastes [Source].
- Powers content curation communities and personalized discovery [Source].

## 12. Drawbacks and trade-offs

- Lacks the mutual-trust guarantee of two-way friending, so it is less suited for intimate private sharing [Source, Inferred].

## 13. User expectations

Users expect one-click follow and unfollow toggling, immediate visual state feedback, and relevant updates appearing in their feed [Source, Inferred].

## 14. Cognitive considerations

Lowers social friction by decoupling content interest from mutual social obligation [Source, Inferred].

## 15. Relevant interaction states

- Not following ("Follow") [Source].
- Following ("Following" / "Unfollow" on hover or click) [Inferred].
- **Pending / optimistic rollback:** Show immediate feedback on Follow/Following toggle while guarding against concurrent clicks and rolling back with an error notice if the request fails. `[Original recommendation]`

## 16. Accessibility considerations

- Use a toggle button with `aria-pressed` (or clear dynamic label like "Follow Design Systems" / "Unfollow Design Systems") [External standard].
- **Keyboard & focus:** Keep Follow/Following native `<button>` controls operable via `Enter`/`Space`, preserving focus on the button after state toggle. `[External standard]`

## 17. Responsive considerations

- Keep follow buttons accessible on profile cards, topic headers, and inline feed suggestions across viewports [Inferred].

## 18. Content and information requirements

- Clear target name/label, current follow state, and optional follower count [Source, Inferred].
- **Information architecture placement:** Place Follow controls consistently on profile headers, creator cards, and topic pages, with a centralized Following feed/manager in navigation. `[Original recommendation]`

## 19. Typical implementation concerns

- Fan-out delivery into [Activity Stream](activitystream.md) feeds and fast unfollow cleanup [Source, Inferred].
### Verification criteria
- Verify Follow/Following toggles announce state cleanly (`aria-pressed` or explicit text change), roll back optimistic UI updates on server failure, and respect account privacy/block checks. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Making unfollow hard to find after one-click follow [Inferred].
- Auto-following accounts on a user's behalf without consent [Inferred].

## 21. Related patterns

- [Friend](friend.md)
- [Friend list](friend-list.md)
- [Activity Stream](activitystream.md)
- [Favorites](favorites.md)

## 22. Ethical considerations

Do not force users to follow promotional accounts by default, and respect user privacy if private accounts require follow approval [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/follow
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
