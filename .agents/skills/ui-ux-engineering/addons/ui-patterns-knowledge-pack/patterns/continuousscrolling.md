# Continuous Scrolling

## 1. Pattern identity
- **Name:** Continuous Scrolling `[Source]`
- **Also known as:** Infinite Scrolling, Endless Page, Endless Scroll `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/ContinuousScrolling `[Source]`
- **Source completeness:** complete (3 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need to consume a subset of a large or seemingly endless ordered dataset without the friction of clicking through separate pages. `[Source]`

## 3. When to use
- Use when there is more content than fits on a single page and clicking to a second page would distract too much from content consumption. `[Source]`

## 4. When not to use
- Do not use when users need to bookmark specific positions, jump to a known end, or reach a persistent [Fat Footer](fatfooter.md) at the bottom of the page. `[Source]` `[Inferred]`

## 5. Solution overview
Automatically fetch and append the next batch of items as the user scrolls near the bottom of the current view, creating a seamless, uninterrupted feed without manual "Next page" clicks. `[Source]`

## 6. Rationale and user psychology
Traditional [Pagination](pagination.md) pulls users out of reading mode into navigation mode, creating a natural pause that often prompts them to leave the site. `[Source]` Continuous scrolling removes that interruption, though it introduces bookmarking difficulties and can frustrate users who want a clear sense of completion ("when am I done?"). `[Source]`

## 7. Anatomy and visual structure
- **Content stream:** Continuously appended list or grid of items. `[Source]`
- **Scroll sentinel / trigger zone:** Invisible threshold near the bottom of the viewport that triggers the next batch fetch. `[Inferred]`
- **Loading indicator:** Spinner or skeleton rows shown at the bottom while the next batch loads. `[Inferred]`

## 8. Interaction flow and state transitions
1. Initial batch of items loads and renders. `[Source]`
2. User scrolls down toward the bottom of the loaded content. `[Source]`
3. System detects the scroll threshold, shows a loading indicator, fetches the next batch, and appends it seamlessly below existing items. `[Source]` `[Inferred]`
4. Process repeats until the dataset is exhausted (if finite), at which point an explicit end-of-list message appears. `[Inferred]`

## 9. Layout, spacing, and placement
- Avoid placing essential navigation links or a [Fat Footer](fatfooter.md) exclusively below an infinite feed where users can never reach them; move utility/footer links to a sticky sidebar or dedicated menu. `[Inferred]`

## 10. Copy and microcopy guidelines
- Display clear status microcopy for loading ("Loading more...") and end-of-feed ("You've reached the end") or retry states. `[Inferred]`

## 11. Responsive and mobile adaptation
- Continuous scrolling aligns naturally with vertical touch-scrolling on mobile devices; keep batch sizes modest to conserve mobile data and memory. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Provide an optional "Load more" button fallback or keyboard-accessible trigger so keyboard and screen reader users are not trapped scrolling endlessly to reach elements after the feed. `[External standard]`
- Announce newly appended items politely or avoid stealing focus when new items insert. `[External standard]`

## 13. Edge cases and error handling
- **Bookmarking and Back-button restoration:** Preserve scroll position and loaded item state (or update URL cursor parameters) so navigating into an item and pressing Back does not reset the user to the top of the feed. `[Source]` `[Inferred]`
- **Network failure on batch fetch:** Show an inline "Failed to load more. Retry" button rather than silently failing or spinning forever. `[Inferred]`

## 14. Performance and loading behavior
- Use `IntersectionObserver` on a bottom sentinel rather than raw `scroll` event listeners, and virtualize/recycle off-screen DOM nodes if feeds grow to hundreds of items to prevent memory bloat. `[Inferred]`

## 15. Analytics and instrumentation
- Track scroll depth (batches loaded per session), time in feed, and item click-through depth. `[Inferred]`

## 16. Security and privacy considerations
- Enforce server-side cursor/page-size limits so automated clients cannot request unbounded batches. `[External standard]`

## 17. Anti-patterns and common mistakes
- Putting a critical [Fat Footer](fatfooter.md) below an infinite-scroll stream so users can never click footer links. `[Inferred]`
- Failing to restore scroll position when the user returns via the browser Back button. `[Source]` `[Inferred]`
- Leaving users without a sense of progress or end-state when the list actually terminates. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Trigger next-batch fetch automatically near the bottom of the feed. `[Source]`
- [ ] Show a loading state while fetching and an end-of-list state when complete. `[Inferred]`
- [ ] Preserve scroll/loaded state for Back navigation and bookmarking. `[Source]` `[Inferred]`
- [ ] Keep global/footer links accessible outside the endless scroll bottom. `[Inferred]`

## 19. Verification and testing criteria
- Verify reaching the scroll threshold appends the next batch without duplicating or skipping items. `[Source]` `[Inferred]`
- Verify clicking an item and pressing Back restores the user's scroll position in the feed. `[Inferred]`
- Verify network errors show a recoverable retry control. `[Inferred]`

## 20. Examples and industry usage
- The source documents 3 visual examples of continuous scrolling feeds. `[Source]`

## 21. Related patterns
- [Pagination](pagination.md) (explicit chunked alternative with natural pauses) `[Source]`
- [Fat Footer](fatfooter.md) (pattern that conflicts with bottom-of-page infinite feeds) `[Inferred]`
- [Pull to refresh](pull-to-refresh.md) (top-of-feed manual refresh gesture) `[Inferred]`

## 22. Open questions and gaps
- The source notes bookmarking issues and lack of a natural pause but does not prescribe URL state restoration or footer placement solutions. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/ContinuousScrolling `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
