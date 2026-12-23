# Archive

## 1. Pattern identity
- **Name:** Archive `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Archive `[Source]`
- **Source completeness:** complete (50 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need a clear way to browse a large collection of historical items organized chronologically. `[Source]`

## 3. When to use
- Use when you have more than 10 to 20 items to display. `[Source]`
- Use when a dataset spans a long timeframe and users benefit from browsing items chronologically. `[Source]`
- Use when showing all items in a flat ungrouped list would confuse the user instead of giving an overview. `[Source]`
- Use when providing a browsable index of an entire article or publication database. `[Source]`

## 4. When not to use
- Do not use when items have no meaningful chronological order or when fewer than 10 items exist. `[Source]` `[Inferred]`

## 5. Solution overview
Order items chronologically and group them under time-period headings sized to match publication density (for example, by year when volume is low, or by year and month when volume is high, avoiding empty month headings). `[Source]` Either link each time-period heading to a dedicated period page or list item links directly on the main archive page. `[Source]`

## 6. Rationale and user psychology
Organizing items chronologically in an archive lets users trace how a site or body of work evolved over time and understand what shaped the most recent entries. `[Source]`

## 7. Anatomy and visual structure
- **Time-period headings:** Year, month, or day groupings scaled to item density. `[Source]`
- **Item links or period links:** Direct links to individual archived items or to sub-pages for each time period. `[Source]`

## 8. Interaction flow and state transitions
1. User opens the archive overview page grouped by year (or year/month). `[Source]`
2. User scans time periods or clicks a period heading to view items from that timeframe. `[Source]`
3. User selects an archived item link to open the full entry. `[Source]`

## 9. Layout, spacing, and placement
- Match heading granularity to item volume: group by year if there are ~10 items per year, or by month only if most months have items. `[Source]`

## 10. Copy and microcopy guidelines
- Format dates and period headings consistently (e.g., `2026`, `March 2026`) and optionally include item counts per period. `[Inferred]`

## 11. Responsive and mobile adaptation
- Stack year/month groups vertically or use collapsible year accordions on mobile so long multi-year archives remain easy to scan. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Use proper heading hierarchy (`<h2>` for years, `<h3>` for months) and `<time>` elements for publication dates so screen readers can jump between periods. `[External standard]`
- **Keyboard & focus:** Make year/month accordion or tree groups operable with `Enter`/`Space`, marking the active archive period (`aria-current`) and preserving logical focus order. `[External standard]`

## 13. Edge cases and error handling
- **Sparse months:** Omit months that have zero items rather than rendering empty month headings. `[Source]`
- **Exiting archive scope:** Include a prominent "Return to current/all items" control and clear active date-filter chips so users can recover easily from deep historical views. `[Original recommendation]`

## 14. Performance and loading behavior
- Paginate or split very large multi-year archives into per-year or per-month routes so the main archive page does not render thousands of DOM links at once. `[Source]` `[Inferred]`

## 15. Analytics and instrumentation
- Track clicks by archive age (recent vs. older years) to see whether users browse historical content or primarily recent months. `[Inferred]`

## 16. Security and privacy considerations
- Exclude unpublished, draft, or access-restricted items from archive counts and period listings. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Partitioning a low-volume dataset (e.g., 10 items per year) into monthly buckets, creating sparse or empty headings. `[Source]`
- Listing months that contain zero items. `[Source]`

## 18. Implementation checklist
- [ ] Order items chronologically (newest-first or oldest-first consistently). `[Source]`
- [ ] Match time-bucket granularity (year vs. month) to actual item density. `[Source]`
- [ ] Omit empty time periods. `[Source]`
- [ ] Choose direct item links or per-period sub-pages based on total volume. `[Source]`

## 19. Verification and testing criteria
- Verify items appear in strict chronological order under their matching period headings. `[Source]`
- Verify zero-item months are omitted from the archive index. `[Source]`

## 20. Examples and industry usage
- The source documents 50 visual examples of archives across blogs, news sites, and publications. `[Source]`

## 21. Related patterns
- [Article List](articlelist.md) (front-page/recent editorial list) `[Inferred]`
- [Event Calendar](eventcalendar.md) (time-bucketed navigation for upcoming events) `[Inferred]`
- [Categorization](categorization.md) (topic-based grouping rather than chronological) `[Inferred]`
- [Pagination](pagination.md) (chunking large chronological lists) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify reverse-chronological vs. chronological default sort order or threshold for switching from inline lists to period sub-pages. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Archive `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
