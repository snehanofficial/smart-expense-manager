# Tagging

## 1. Pattern identity
- **Name:** Tagging `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Tag `[Source]`
- **Source completeness:** complete (18 screenshots noted on source page) `[Source]`

## 2. Problem summary
Content items need descriptive keywords so they can be labeled, cross-organized across multiple topics, and discovered outside a rigid hierarchy. `[Source]`

## 3. When to use
- Use when content items naturally belong to multiple topics rather than fitting into a single strict hierarchical category. `[Source]`
- Use when users contribute content and should be able to organize their own submissions. `[Source]`

## 4. When not to use
- Do not use when content maps cleanly to a single, top-down editorial section; use [Categorization](categorization.md) instead. `[Source]` `[Inferred]`

## 5. Solution overview
Allow creators or users to attach multiple descriptive keyword tags (including inline hashtags) to content items, index those tags for search, and render tags as clickable links that lead to all items sharing the same keyword. `[Source]`

## 6. Rationale and user psychology
Tagging provides a bottom-up, user-driven folksonomy rather than a top-down site-defined hierarchy. `[Source]` It helps contributors organize their own items and enables peers to discover related content across traditional category boundaries. `[Source]`

## 7. Anatomy and visual structure
- **Tag pill / link:** Compact clickable keyword label (or `#hashtag`) attached to an item. `[Source]` `[Inferred]`
- **Tag input (when user-editable):** Text field or token input allowing contributors to add or remove keywords. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. Contributor assigns one or more keyword tags (or inline hashtags) to an item. `[Source]`
2. System indexes the tags and displays them as links on the item view or list. `[Source]`
3. Reader clicks a tag link (or searches by keyword) to view all items tagged with that term. `[Source]`

## 9. Layout, spacing, and placement
- Display tags consistently near item metadata (below title or at article/product footer) with clear spacing between clickable pills. `[Inferred]`

## 10. Copy and microcopy guidelines
- Keep tags concise, lowercase or consistently cased, and descriptive of the item's topic. `[Inferred]`

## 11. Responsive and mobile adaptation
- Wrap tag lists cleanly onto multiple lines with adequate vertical gap so touch targets do not overlap. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Render clickable tags as `<a>` links (for navigation to tag archives) or `<button>` elements (for in-page filtering), with removable tag chips providing a clear accessible label (e.g., "Remove tag [name]"). `[External standard]`
- **Keyboard & focus:** Make filterable tags native `<a href>` or `<button>` controls and removable tag chips expose a focusable remove button that shifts focus cleanly to the next tag or input on removal. `[External standard]`

## 13. Edge cases and error handling
- **Tag proliferation / synonyms:** Suggest existing tags via [Autocomplete](autocomplete.md) during entry to reduce duplicate variants (e.g., `ui` vs. `user-interface`). `[Inferred]`
- **Empty tag archive:** Avoid linking tags that have zero visible items. `[Inferred]`
- **Removal and recovery:** Allow one-click/Backspace removal of user-applied tags with clear undo or easy re-selection, and provide a visible "Clear tag filter" action when browsing tagged results. `[Original recommendation]`

## 14. Performance and loading behavior
- Normalize and index tag slugs in the database for fast lookup when filtering or rendering tag pages. `[Inferred]`

## 15. Analytics and instrumentation
- Track tag click-throughs and most-created tags to inform taxonomy cleanup or promotion to formal categories. `[Inferred]`

## 16. Security and privacy considerations
- Sanitize user-entered tag strings and enforce length/character limits to prevent XSS or layout breakage. `[External standard]`

## 17. Anti-patterns and common mistakes
- Using tags where a strict single-parent hierarchy is needed (use [Categorization](categorization.md)). `[Source]` `[Inferred]`
- Displaying tags as non-interactive badges when users expect to click them to find related items. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Allow multiple keyword tags (and/or hashtags) per item. `[Source]`
- [ ] Render tags as clickable links to matching-tag item lists. `[Source]`
- [ ] Index tags in site search. `[Source]`
- [ ] Normalize tag input and ensure accessible link/remove-button semantics. `[Inferred]` `[External standard]`

## 19. Verification and testing criteria
- Verify adding tags associates them with the item and makes the item findable via search and tag archive links. `[Source]`
- Verify clicking a tag link displays items sharing that keyword. `[Source]`

## 20. Examples and industry usage
- The source documents 18 visual examples of tagging across blogs, social platforms, and e-commerce sites. `[Source]`

## 21. Related patterns
- [Tag Cloud](tagcloud.md) (weighted visual overview of popular tags) `[Inferred]`
- [Categorization](categorization.md) (top-down hierarchical counterpart) `[Source]`
- [Favorites](favorites.md) (personal curation without shared keyword taxonomy) `[Inferred]`
- [Autocomplete](autocomplete.md) (suggested input for consistent tag entry) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify tag moderation, synonym merging, or maximum tags per item. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Tag `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
