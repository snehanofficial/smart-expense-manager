# Pagination

## 1. Pattern identity
- **Name:** Pagination `[Source]`
- **Also known as:** Paging `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Pagination `[Source]`
- **Source completeness:** complete (35 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need to browse a large, ordered dataset in manageable chunks rather than viewing the entire dataset on one screen. `[Source]`

## 3. When to use
- Use when displaying the full dataset on a single page is impractical or overwhelming. `[Source]`
- Use when the dataset has a defined order. `[Source]`

## 4. When not to use
- Do not use when you want to avoid interrupting the user's reading flow with explicit navigation pauses (consider [Continuous Scrolling](continuousscrolling.md) or a scannable [Article List](articlelist.md)). `[Source]` `[Inferred]`

## 5. Solution overview
Split the ordered dataset into sequential pages and render a pagination bar with links to previous, next, numbered pages, and the first page. `[Source]` Show a link to the last page only when the total dataset size is known; omit the last-page link when the total size is variable or unknown. `[Source]`

## 6. Rationale and user psychology
Pagination reduces perceived complexity by chunking large datasets and improves technical performance by fetching only a subset per request. `[Source]` It also communicates total size and reading progress, while creating a natural pause at the bottom of a list where users can decide whether to continue or navigate elsewhere. `[Source]`

## 7. Anatomy and visual structure
- **Previous / Next links:** Controls to step backward or forward by one page. `[Source]`
- **Page number links:** Direct links to numbered subsets, with the current page clearly highlighted and unlinked. `[Source]` `[Inferred]`
- **First / Last links:** Links to the start of the dataset and (only when total size is known) to the final page. `[Source]`

## 8. Interaction flow and state transitions
1. System renders page 1 of the ordered dataset with pagination controls below the list. `[Source]`
2. User scans the current subset and clicks Next, Previous, First, Last (if shown), or a specific page number. `[Source]`
3. System loads the requested subset, updates the active page indicator, and resets scroll position to the top of the list. `[Inferred]`

## 9. Layout, spacing, and placement
- Place pagination controls at the bottom of the list (optionally mirrored at the top for long tables) so users encounter them naturally after scanning the current page. `[Source]` `[Inferred]`

## 10. Copy and microcopy guidelines
- Use clear labels ("Previous", "Next", "First", "Last") alongside page numbers, and indicate the active page visually and textually. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- On narrow viewports, collapse intermediate page numbers using ellipses (showing e.g. `1 ... 4 5 6 ... 20` or compact `Prev / Page 5 of 20 / Next`) so buttons keep generous touch spacing. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Wrap pagination in `<nav aria-label="Pagination">` using a list of `<a>` links (or `<button>`s for client-side state). `[External standard]`
- Set `aria-current="page"` on the active page item and disable (rather than omit without explanation) `Previous` on page 1 and `Next` on the last page. `[External standard]`
- **Keyboard & focus:** Use `<nav aria-label="Pagination">` with keyboard-operable page links (`aria-current="page"`), keep focus stable (or move to results heading on async page fetch), and disable non-applicable Prev/Next controls safely. `[External standard]`

## 13. Edge cases and error handling
- **Variable/unknown dataset size:** Omit the "Last" page link and total page count when total size is unknown or constantly shifting. `[Source]`
- **Out-of-range page parameter:** Redirect or display an empty-state message with a link back to page 1 if a user requests a page number beyond the end. `[Inferred]`

## 14. Performance and loading behavior
- Fetch only the active page slice from the server/database to reduce payload and query cost. `[Source]`
- For very deep offsets in large datasets, use keyset/cursor pagination internally if SQL `OFFSET` degrades. `[Inferred]`

## 15. Analytics and instrumentation
- Track page-depth distribution (how often users advance past page 1) and exit rates on pagination controls. `[Inferred]`

## 16. Security and privacy considerations
- Validate and bound `page` and `pageSize` query parameters server-side to prevent denial-of-service via oversized page requests. `[External standard]`

## 17. Anti-patterns and common mistakes
- Showing a "Last" page link when the dataset size is variable or unknown. `[Source]`
- Omitting Previous/Next or First/Last orientation controls on multi-page datasets. `[Source]`
- Failing to indicate the current page clearly. `[Inferred]`

## 18. Implementation checklist
- [ ] Order the dataset deterministically before paginating. `[Source]`
- [ ] Provide Previous, Next, First, and numbered page links. `[Source]`
- [ ] Show Last page link only when dataset size is known. `[Source]`
- [ ] Place controls below the list and wrap in `<nav aria-label="Pagination">` with `aria-current="page"`. `[Source]` `[External standard]`

## 19. Verification and testing criteria
- Verify Previous is disabled/inactive on page 1 and Next is disabled/inactive on the final page. `[Inferred]`
- Verify Last link is hidden when total count is unknown. `[Source]`
- Verify URL updates cleanly on page change so browser Back/Forward and bookmarks work. `[Inferred]`

## 20. Examples and industry usage
- The source documents 35 visual examples of pagination across search results, tables, and product listings. `[Source]`

## 21. Related patterns
- [Continuous Scrolling](continuousscrolling.md) (pause-free alternative that auto-loads on scroll) `[Source]`
- [Article List](articlelist.md) (editorial list pattern that critiques arbitrary page numbers) `[Source]`
- [Sort By Column](sortbycolumn.md) (reordering controls paired with paginated tables) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify truncation rules for large page counts (ellipsis behavior) or default items per page. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Pagination `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
