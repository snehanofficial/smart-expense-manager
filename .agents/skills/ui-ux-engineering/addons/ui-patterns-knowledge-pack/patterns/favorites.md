# Favorites

## 1. Pattern identity
- **Name:** Favorites `[Source]`
- **Also known as:** Bookmarks, Starred, Wish List `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/favorites `[Source]`
- **Source completeness:** complete (3 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need a lightweight way to mark and save specific items from a large collection for later reading, reference, or personal curation. `[Source]`

## 3. When to use
- Use to let users separate items of personal interest from large volumes of content for later consumption. `[Source]`

## 4. When not to use
- Do not use favorites to organize items into multiple distinct categories; use [Tagging](tag.md) or [Categorization](categorization.md) instead. `[Source]`

## 5. Solution overview
Place a binary toggle button (typically a star or heart icon) next to items in list views and inside detail views so users can add or remove items from a personal Favorites list, optionally enriched with tags or notes for later recall. `[Source]` Provide a dedicated view listing all items the user has favorited. `[Source]`

## 6. Rationale and user psychology
Assigning "favorite" status gives users a fast binary way to distinguish personally valuable items from overwhelming data streams. `[Source]` Unlike public reactions or shares that quickly get buried in [Activity Stream](activitystream.md) feeds, favorites focus on durable personal organization and retrieval. `[Source]`

## 7. Anatomy and visual structure
- **Favorite toggle button:** Star or heart icon placed consistently on list items and detail headers, with clear unfilled (off) and filled (on) states. `[Source]`
- **Favorites collection view:** Dedicated page or tab listing all saved items for later recall. `[Source]`
- **Optional recall metadata:** Notes or tags attached to saved items (outside the binary toggle itself). `[Source]`

## 8. Interaction flow and state transitions
1. User spots an item of interest in a list or detail view. `[Source]`
2. User clicks the star/heart toggle button. `[Source]`
3. Button transitions immediately to its active filled state and adds the item to the user's Favorites list. `[Source]` `[Inferred]`
4. Clicking again removes the item from Favorites; user can open their Favorites view anytime to revisit saved items. `[Source]`

## 9. Layout, spacing, and placement
- Position the favorite toggle consistently on list rows/cards and in the detail view header. `[Source]`
- Ensure the toggle button sits above any full-card click overlay so clicking the star does not accidentally navigate away. `[Inferred]`

## 10. Copy and microcopy guidelines
- Use clear, state-reflecting labels ("Add to favorites" / "Remove from favorites" or "Save" / "Saved") in tooltips and accessible names. `[External standard]`

## 11. Responsive and mobile adaptation
- Ensure the star/heart icon button has at least a 44x44 CSS pixel tap target on touch devices so users do not miss and open the item accidentally. `[External standard]`

## 12. Accessibility and keyboard navigation
- Implement as a `<button type="button" aria-pressed="true|false">` with a descriptive `aria-label` (for example, `"Favorite [Item Title]"`). `[External standard]`
- **Keyboard & focus:** Implement favorite/bookmark toggles as native `<button aria-pressed>` operable via `Enter`/`Space`, keeping focus on the button (or moving safely to the next item if unfavoriting inside a Favorites-only list). `[External standard]`

## 13. Edge cases and error handling
- **Unauthenticated users:** Prompt sign-in (or store temporarily in local storage and merge on login) if persistence requires an account. `[Inferred]`
- **Deleted or archived items:** Indicate clearly in the Favorites list if a saved item is no longer available rather than silently disappearing without explanation. `[Inferred]`

## 14. Performance and loading behavior
- Apply optimistic UI updates when toggling a favorite so the icon responds instantly, rolling back with an inline error notice if the server request fails. `[Inferred]`

## 15. Analytics and instrumentation
- Track favorite/unfavorite rates and return visits to the Favorites list to measure long-term utility. `[Inferred]`

## 16. Security and privacy considerations
- Keep personal Favorites private by default unless the user explicitly chooses a public collection or wish list. `[Source]` `[Inferred]`

## 17. Anti-patterns and common mistakes
- Using Favorites as a substitute for multi-category [Tagging](tag.md) or [Categorization](categorization.md). `[Source]`
- Placing a small favorite icon inside a clickable card without stopping event propagation, causing accidental navigation. `[Inferred]`
- Omitting a dedicated list view where users can actually retrieve their favorited items. `[Source]`

## 18. Implementation checklist
- [ ] Place a clear star/heart toggle button in both list and detail views. `[Source]`
- [ ] Provide a dedicated Favorites list view for later retrieval. `[Source]`
- [ ] Implement as `<button aria-pressed>` with 44x44px touch target and optimistic UI update. `[External standard]` `[Inferred]`

## 19. Verification and testing criteria
- Verify toggling a favorite updates `aria-pressed`, persists across reloads, and adds/removes the item in the Favorites list. `[Source]` `[External standard]`
- Verify clicking the toggle inside a clickable card does not trigger card navigation. `[Inferred]`

## 20. Examples and industry usage
- The source documents 3 visual examples and references the Android Interaction Patterns Library. `[Source]`

## 21. Related patterns
- [Tagging](tag.md) (multi-topic labeling alternative) `[Source]`
- [Categorization](categorization.md) (hierarchical grouping alternative) `[Source]`
- [Reaction](reaction.md) (public social appreciation rather than personal bookmarking) `[Inferred]`
- [Activity Stream](activitystream.md) (feed where likes/shares get buried compared to Favorites) `[Source]`

## 22. Open questions and gaps
- The source notes both that favorites is an on/off choice without categorization and suggests considering optional tagging/descriptions on saved items; exact data modeling is left to the product. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/favorites `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: "Favorites" design pattern from the Android interaction patterns library (`http://unitid.nl/androidpatterns/uap_pattern/favorites`). `[Source]`
