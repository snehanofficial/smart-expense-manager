# Reaction

## 1. Pattern identity

- **Name**: Reaction
- **Also known as**: Like, Heart
- **Type**: UI Interaction Pattern
- **Category**: Social
- **Subcategory**: Social interactions
- **Canonical URL**: https://ui-patterns.com/patterns/reaction
- **Source completeness**: complete

## 2. Problem it addresses

Users want a fast, low-effort way to express an emotional response or preference toward content without deciding on a granular numeric or star rating [Source].

## 3. Primary user goal

Express immediate approval or emotion toward an item with a single click or tap [Source].

## 4. Underlying interaction model

Binary emotional toggle: instead of multi-point rating scales (such as 1 to 5 stars), the user toggles a lightweight reaction control (like/heart), generating both immediate social feedback and preference signals for content discovery [Source].

## 5. How the pattern works

1. Place a simple, recognizable reaction control (such as a Heart or Like button) on rateable content items [Source].
2. Keep the choice binary (react or do not react) rather than asking users to calibrate a fine-grained score [Source].
3. Toggle the active state and update the reaction count immediately upon interaction [Inferred].
4. Feed reaction activity into relevance ranking or recommendations to surface content users care about [Source].

## 6. When to use it

- Use when users should be able to endorse content without agonizing over exact degree or score [Source].
- Use when you want an informal, low-friction signal of user likes and preferences [Source].

## 7. When not to use it

- Do not use when nuanced, multi-dimensional evaluation is required (such as detailed product quality reviews where star averages and text critiques matter) [Inferred].

## 8. Conditions and prerequisites

- Content items that benefit from lightweight social feedback or preference tracking [Source].

## 9. Common variations

- Single binary "Like" or "Heart" toggle [Source].
- Multi-emoji reaction picker (extended beyond a single binary button while still avoiding numeric scales) [Inferred].

## 10. Alternative patterns

- [Rate Content](ratecontent.md) when fine-grained star or numeric scoring is needed [Source, Inferred].
- [Vote to Promote](votetopromote.md) when reactions directly rank items in a community queue [Inferred].

## 11. Benefits

- Makes reacting effortless for users and simpler to interpret than noisy 5-star distributions [Source].
- Increases participation rates compared to heavier rating forms [Inferred].

## 12. Drawbacks and trade-offs

- Sacrifices nuance: cannot distinguish mild approval from strong endorsement [Source, Inferred].

## 13. User expectations

Users expect instant optimistic UI feedback, easy undo by clicking again, and an accurate reaction count [Inferred].

## 14. Cognitive considerations

Eliminating fine-grained choices removes decision friction and encourages spontaneous emotional feedback [Source].

## 15. Relevant interaction states

- Unreacted (default) [Source, Inferred].
- Reacted (active/highlighted toggle + incremented count) [Inferred].

## 16. Accessibility considerations

- Use a native `<button>` with `aria-pressed="true|false"` and an accessible label including context and count (for example, "Like post, 14 likes") [External standard].
- Do not rely solely on icon color change to show active state; also alter icon fill/shape or `aria-pressed` [External standard].
- **Keyboard & focus:** Make reaction buttons and emoji pickers keyboard-operable (`Tab`/`Enter`/`Space`, `Escape` to close picker popover) and restore focus to the reaction trigger when closing the picker. `[External standard]`

## 17. Responsive considerations

- Ensure tap targets meet minimum touch sizes (at least 44x44px) and sit comfortably apart from adjacent actions like "Share" or "Delete" [External standard, Inferred].

## 18. Content and information requirements

- Recognizable reaction icon/label and optional aggregate count [Source, Inferred].
- **Information architecture placement:** Attach reaction triggers directly to item footers alongside counts without displacing primary navigation or comment actions. `[Original recommendation]`

## 19. Typical implementation concerns

- Optimistic UI updates with rollback on network failure, and idempotent per-user toggling to prevent duplicate counts [Inferred].
### Verification criteria
- Verify reaction buttons meet `>= 24x24` CSS px (`44x44` touch target) with spacing, provide text labels for emoji meanings (`aria-label`), expose pressed state (`aria-pressed`), and roll back failed toggles cleanly. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Forcing a page reload or confirmation dialog for a simple reaction [Inferred].
- Making the reacted state indistinguishable from the default state [Inferred].

## 21. Related patterns

- [Rate Content](ratecontent.md)
- [Vote to Promote](votetopromote.md)
- [Activity Stream](activitystream.md)

## 22. Ethical considerations

Avoid manipulative vanity-metric notifications designed solely to hook users into compulsive checking [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/reaction
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
