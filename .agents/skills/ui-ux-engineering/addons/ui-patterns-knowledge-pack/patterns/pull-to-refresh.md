# Pull to refresh

## 1. Pattern identity
- **Name:** Pull to refresh `[Source]`
- **Also known as:** Swipe to refresh `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Gestures `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/pull-to-refresh `[Source]`
- **Source completeness:** complete (11 screenshots noted on source page) `[Source]`

## 2. Problem summary
Touch-screen users viewing reverse-chronological feeds or inboxes need an intuitive manual way to fetch newer updates on demand. `[Source]`

## 3. When to use
- Use on touch screens to refresh updatable lists, grids, or card collections sorted in reverse chronological order (newest first), such as social feeds or email/message inboxes. `[Source]`
- Use to refresh an entire page or widget on mobile (for example, a mobile browser tab). `[Source]`

## 4. When not to use
- Do not use on 2D pannable views (such as maps) that lack a primary vertical scroll origin. `[Source]`
- Do not use on chronological ("oldest first") lists where new items append at the bottom, or on unordered lists (galleries, calendars) where pulling down is unintuitive; use a visible Refresh button instead. `[Source]`
- Do not use for infrequently updated content (e.g., personal notes), or for hyper-volatile data stale within a minute (e.g., live stock tickers, auctions) where auto-refresh is needed. `[Source]`

## 5. Solution overview
When the user pulls down from the top of the scrollable container, reveal a progress/refresh indicator immediately. `[Source]` If released before reaching the activation threshold, abort and hide the indicator; if released past the threshold, keep the indicator spinning until new data finishes loading and appears (or the user leaves the screen). `[Source]` Reserve this indicator exclusively for manual user-triggered refreshes rather than background auto-syncing. `[Source]`

## 6. Rationale and user psychology
Although background auto-sync can update content automatically, manual pull-to-refresh gives users explicit control over when the screen shifts, preserves reading continuity (keeping them at their last-read item until they choose to load new ones), saves mobile bandwidth, and aligns with deeply ingrained touch expectations. `[Source]` However, because gestures are hidden controls, they are less discoverable than a visible Refresh button and awkward for one-thumb use on large tablets. `[Source]`

## 7. Anatomy and visual structure
- **Scrollable container:** Reverse-chronological list, feed, or page anchored at scroll top (`scrollTop === 0`). `[Source]` `[Inferred]`
- **Refresh indicator:** Spinner or progress graphic revealed at the top edge as the user pulls down past the activation threshold. `[Source]`

## 8. Interaction flow and state transitions
1. User is at the top of a reverse-chronological list and drags downward. `[Source]`
2. Indicator appears immediately and tracks pull distance toward the threshold. `[Source]`
3. If released early, indicator retracts and refresh aborts. `[Source]`
4. If released past threshold, indicator enters active spinning state while fetching updates, then hides once new content is rendered. `[Source]`

## 9. Layout, spacing, and placement
- Anchor the refresh indicator at the top of the list/view; optionally consider augmented horizontal swipe-while-pulling gestures only when clearly signposted (such as Chrome's pull-and-swipe for new/close tab). `[Source]`

## 10. Copy and microcopy guidelines
- Keep visual feedback self-explanatory; optionally pair with brief status text ("Release to refresh", "Updating...") or announce completion to assistive tech. `[Inferred]`

## 11. Responsive and mobile adaptation
- Designed primarily for handheld touch screens; on large tablets (especially landscape mode) or desktop viewports, provide a visible Refresh button as well because top-of-screen pull gestures are hard to reach one-handed. `[Source]` `[Inferred]`

## 12. Accessibility and keyboard navigation
- Always provide an accessible alternative (a visible Refresh button or keyboard shortcut) because pull-to-refresh gestures cannot be performed via keyboard or switch-control navigation alone. `[External standard]`
- Announce refresh completion via an `aria-live="polite"` status region. `[External standard]`
- **Focus management:** Because pull-to-refresh is touch-only, pair it with a keyboard-focusable Refresh `<button>` whose focus remains intact while `aria-live="polite"` announces new items. `[External standard]`

## 13. Edge cases and error handling
- **Nested scroll containers:** Only trigger pull-to-refresh when the primary list is at `scrollTop === 0` so normal upward scrolling never triggers a refresh accidentally. `[Inferred]`
- **Network error:** Dismiss the spinner and show a non-blocking inline error/retry banner if the refresh request fails. `[Inferred]`

## 14. Performance and loading behavior
- Keep the indicator visible throughout the entire fetch so wait time feels responsive, and do not conflate background auto-sync indicators with the manual pull-to-refresh spinner. `[Source]`

## 15. Analytics and instrumentation
- Track manual pull-to-refresh triggers vs. visible Refresh button clicks and measure how often refreshes return zero new items. `[Inferred]`

## 16. Security and privacy considerations
- Respect authentication/session expiry during refresh calls, redirecting or prompting re-auth cleanly if a session token has expired. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Triggering the pull-to-refresh spinner during automatic background syncs. `[Source]`
- Hiding the spinner before new content is actually visible on screen. `[Source]`
- Using pull-to-refresh on maps, oldest-first lists, or unordered galleries. `[Source]`
- Relying solely on the hidden gesture without a visible Refresh button for tablet, desktop, or accessibility users. `[Source]` `[External standard]`

## 18. Implementation checklist
- [ ] Restrict pull-to-refresh to reverse-chronological touch lists or full-page views. `[Source]`
- [ ] Show immediate visual feedback on pull and abort cleanly if released below threshold. `[Source]`
- [ ] Keep indicator active until new content is visible (never trigger it for auto-sync). `[Source]`
- [ ] Provide a visible Refresh button fallback for accessibility and large screens. `[Source]` `[External standard]`

## 19. Verification and testing criteria
- Verify releasing before threshold aborts without fetching; releasing past threshold fetches and keeps spinner visible until content renders. `[Source]`
- Verify background auto-sync does not show the manual refresh spinner. `[Source]`
- Verify keyboard and screen-reader users can trigger refresh via an accessible button. `[External standard]`

## 20. Examples and industry usage
- The source documents 11 visual examples, including Twitter, RSS readers, Gmail/inboxes, and Google Chrome's augmented pull-to-refresh. `[Source]`

## 21. Related patterns
- [Continuous Scrolling](continuousscrolling.md) (bottom-of-feed loading counterpart) `[Inferred]`
- [Article List](articlelist.md) (reverse-chronological content feed) `[Inferred]`
- [Notifications](notifications.md) (push-based update alert vs. user-initiated pull) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify exact pixel pull thresholds or keyboard/screen-reader alternatives. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/pull-to-refresh `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - "Why the pull to refresh gesture must die" by Austin Carr (`https://www.fastcodesign.com/3023421/why-the-pull-to-refresh-gesture-must-die`). `[Source]`
  - "Pull to refresh" via Wikipedia (`https://en.wikipedia.org/wiki/Pull-to-refresh`). `[Source]`
  - "Swipe to refresh" via Material Design (`https://material.io/guidelines/patterns/swipe-to-refresh.html#swipe-to-refresh-usage`). `[Source]`
  - "Loren Brichter Talks About Pull-To-Refresh Patent and Design Process" by Graham Spencer (`https://www.macstories.net/news/loren-brichter-talks-about-pull-to-refresh-patent-and-design-process/`). `[Source]`
  - "Augmented Pull to refresh" by Jacob Gube (`http://sixrevisions.com/interaction-design/augmented-pull-to-refresh/`). `[Source]`
