# Categorization

## 1. Pattern identity
- **Name:** Categorization `[Source]`
- **Also known as:** Section `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/categorization `[Source]`
- **Source completeness:** complete (2 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need to make sense of content by browsing and grouping items into clear, broader editorial sections. `[Source]`

## 3. When to use
- Use when content editorially maps to defined top-level sections or hierarchical categories. `[Source]`

## 4. When not to use
- Do not use alone when items span many overlapping, fine-grained topics that do not fit a single hierarchy; pair with or use [Tagging](tag.md) instead. `[Source]` `[Inferred]`

## 5. Solution overview
Organize content into a hierarchical section structure (with optional nested subcategories) and allow authors or users to assign items to the matching site categories. `[Source]`

## 6. Rationale and user psychology
While [Tagging](tag.md) captures fine-grained distinctions, categories establish broad, easily understood boundaries that signal what content belongs on the site and help users recognize, differentiate, and locate information quickly. `[Source]`

## 7. Anatomy and visual structure
- **Category taxonomy:** Top-level sections and optional nested subcategories matching the site's information architecture. `[Source]`
- **Category selector / display:** Control for assigning a category during content creation, and links/badges for browsing by category. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. Site defines a top-down hierarchy of categories (and optional nested subcategories). `[Source]`
2. Content creator assigns an item to its appropriate category/section. `[Source]`
3. Reader browses a category view or clicks a category label to see all items grouped under that section. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Expose top-level categories in primary navigation ([Navigation Tabs](navigationtabs.md), [Vertical Dropdown Menu](verticaldropdownmenu.md), or [Accordion Menu](accordionmenu.md)) and display category labels on [Article List](articlelist.md) items. `[Inferred]`

## 10. Copy and microcopy guidelines
- Use broad, mutually exclusive, plain-language nouns that match the user's mental model rather than internal org-chart names. `[Inferred]`

## 11. Responsive and mobile adaptation
- Present nested categories in collapsible drawers or [Breadcrumbs](breadcrumbs.md) on small screens so hierarchy remains navigable without clutter. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Expose category lists in semantic `<nav>` landmarks and nested `<ul>` structures; ensure category selectors have proper `<label>` elements. `[External standard]`
- **Keyboard & focus:** Ensure category links/tabs operate via `Tab`/`Enter`, mark the active category (`aria-current`), and maintain predictable focus order across category grids or sidebars. `[External standard]`

## 13. Edge cases and error handling
- **Uncategorized items:** Provide a sensible default or require category selection during publishing so items are not orphaned from navigation. `[Inferred]`
- **Filter reset and recovery:** Provide a clear path back to "All categories" or parent breadcrumbs so users are never stranded in an empty or narrow category slice. `[Original recommendation]`

## 14. Performance and loading behavior
- Cache category trees and item counts so navigation menus render without expensive runtime tree queries. `[Inferred]`

## 15. Analytics and instrumentation
- Track category browse traffic and empty-category hits to rebalance overly broad or overly sparse sections. `[Inferred]`

## 16. Security and privacy considerations
- Enforce category-level visibility rules server-side when certain sections are restricted to specific user roles. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Confusing broad top-down categories with fine-grained bottom-up [Tagging](tag.md). `[Source]`
- Creating too many overlapping categories that force users to guess where an item lives. `[Inferred]`

## 18. Implementation checklist
- [ ] Define a clear hierarchical category tree matching site sections. `[Source]`
- [ ] Allow assigning items to a category (and optional subcategory). `[Source]`
- [ ] Expose category navigation and category labels consistently. `[Inferred]`

## 19. Verification and testing criteria
- Verify items assigned to a category appear in that category's listing and reflect the site's hierarchy. `[Source]`

## 20. Examples and industry usage
- The source documents 2 visual examples of categorization. `[Source]`

## 21. Related patterns
- [Tagging](tag.md) (fine-grained, non-hierarchical bottom-up keywords) `[Source]`
- [Breadcrumbs](breadcrumbs.md) (shows path through hierarchical categories) `[Inferred]`
- [Article List](articlelist.md) (uses category labels to disambiguate headlines) `[Inferred]`
- [Navigation Tabs](navigationtabs.md) (displays top-level categories) `[Inferred]`
### Suitable alternatives & selection trade-offs
- **[Tagging](tag.md) / [Search Filters](livefilter.md):** Use Categorization for broad, mutually exclusive primary buckets (`5-9` top groups); use Tagging when items legitimately belong to multiple cross-cutting topics. `[Original recommendation]`

## 22. Open questions and gaps
- The source does not specify maximum recommended nesting depth or whether an item may belong to multiple categories. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/categorization `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Wikipedia "Categorization" (`https://en.wikipedia.org/wiki/Categorization`). `[Source]`
