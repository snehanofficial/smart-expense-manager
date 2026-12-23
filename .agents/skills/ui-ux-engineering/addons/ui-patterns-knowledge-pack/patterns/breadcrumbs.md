# Breadcrumbs

## 1. Pattern identity
- **Name:** Breadcrumbs `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Jumping in hierarchy `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Breadcrumbs `[Source]`
- **Source completeness:** complete (25 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need to understand their current position within a hierarchical site structure and navigate directly back to higher-level ancestor pages. `[Source]`

## 3. When to use
- Use when the site follows a strict hierarchical structure of similarly formatted content partitioned into sections and subsections. `[Source]`
- Use when users frequently arrive via deep links from external sources such as search engines or blogs. `[Source]`
- Use on deeply nested pages where primary navigation cannot display the full depth of the current location. `[Source]`
- Use alongside a primary navigation pattern. `[Source]`

## 4. When not to use
- Do not use on the topmost level of the hierarchy (such as the home or welcome page). `[Source]`
- Do not use as the sole or primary navigation system of the website. `[Source]`

## 5. Solution overview
Display the hierarchical path from the root to the current page as a horizontal trail of linked section labels separated by non-linked delimiter characters, ending with the unlinked current page label. `[Source]`

## 6. Rationale and user psychology
Breadcrumbs orient users within the overall site hierarchy and provide one-click access to parent levels, making them especially valuable for external deep-link landings. `[Source]` A linear breadcrumb trail communicates site structure more compactly and clearly than an expanded menu, even for users who only glance at it for context. `[Source]` Note that "breadcrumb" reflects structural hierarchy rather than browsing history. `[Source]`

## 7. Anatomy and visual structure
- **Root and ancestor links:** Ordered sequence of clickable labels representing each parent level from root down to the immediate parent. `[Source]`
- **Separators:** Non-clickable delimiter characters (commonly `>` or `&raquo;`) with unlinked spacing between items. `[Source]`
- **Current page item:** Final label at the end of the trail representing the active page, rendered as plain text (not a link). `[Source]`

## 8. Interaction flow and state transitions
1. User lands on a nested page (via internal navigation or external search/link). `[Source]`
2. Breadcrumb trail displays the full structural path from the root to the current page. `[Source]`
3. User clicks any ancestor link to jump directly up to that level in the hierarchy. `[Source]`

## 9. Layout, spacing, and placement
- Place the breadcrumb trail near the top of the main content area, below primary navigation and above the page heading. `[Inferred]`
- Keep separators and spaces between items unlinked so hover underlines or click targets apply only to labels. `[Source]`

## 10. Copy and microcopy guidelines
- Match each breadcrumb label to the actual title of its target section or page. `[Source]`
- Keep labels concise so the trail fits on a single line whenever possible. `[Inferred]`

## 11. Responsive and mobile adaptation
- On narrow viewports, avoid wrapping a long trail into many lines; consider horizontal scrolling, truncating middle levels with an ellipsis, or showing only the immediate parent link ("< Back to [Parent]"). `[Inferred]`

## 12. Accessibility and keyboard navigation
- Wrap the trail in `<nav aria-label="Breadcrumb">` using an ordered list (`<ol>`). `[External standard]`
- Mark the current page item with `aria-current="page"`. `[External standard]`
- Hide decorative separator characters from screen readers using `aria-hidden="true"` or CSS pseudo-elements. `[External standard]`
- **Keyboard & focus:** Render breadcrumb items as standard `<a href>` links inside `<nav aria-label="Breadcrumb">` so `Tab` visits each ancestor link cleanly without extra focus stops on visual separators. `[External standard]`

## 13. Edge cases and error handling
- **Polyhierarchical items:** If an item belongs to multiple categories, display one canonical primary path rather than fluctuating paths or history trails. `[Inferred]`
- **Very deep hierarchies:** If paths exceed 5 to 6 levels, collapse intermediate levels behind an expandable ellipsis while preserving root, parent, and current page. `[Inferred]`

## 14. Performance and loading behavior
- Render breadcrumbs server-side in initial HTML and optionally include `BreadcrumbList` structured data (Schema.org) for search engine indexing. `[External standard]`

## 15. Analytics and instrumentation
- Track clicks on ancestor links by level depth to see how often users step up the hierarchy versus using primary navigation. `[Inferred]`

## 16. Security and privacy considerations
- Ensure ancestor URLs do not expose private internal IDs or restricted section names to unauthorized users. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Displaying breadcrumbs on the home page. `[Source]`
- Using breadcrumbs as a replacement for main navigation. `[Source]`
- Making the current page label a clickable link. `[Source]`
- Linking the separator characters or surrounding whitespace. `[Source]`
- Showing browser history instead of site hierarchy. `[Source]`

## 18. Implementation checklist
- [ ] Omit breadcrumbs on the root/home page. `[Source]`
- [ ] Link every ancestor level and leave the current page unlinked. `[Source]`
- [ ] Keep separators (`>` or `&raquo;`) and spacing unlinked. `[Source]`
- [ ] Match breadcrumb labels to section titles. `[Source]`
- [ ] Use `<nav aria-label="Breadcrumb">`, `<ol>`, and `aria-current="page"`. `[External standard]`

## 19. Verification and testing criteria
- Verify home page does not render breadcrumbs. `[Source]`
- Verify clicking each ancestor navigates to the matching parent section and the final item is non-interactive. `[Source]`
- Verify screen readers announce "Breadcrumb" navigation and ignore decorative separators. `[External standard]`

## 20. Examples and industry usage
- The source documents 25 visual examples of breadcrumbs across e-commerce, documentation, and content websites. `[Source]`

## 21. Related patterns
- [Navigation Tabs](navigationtabs.md) (primary flat navigation paired with breadcrumbs) `[Inferred]`
- [Home Link](homelink.md) (root return link often duplicated as the first breadcrumb) `[Inferred]`
- [Categorization](categorization.md) (hierarchical taxonomy that breadcrumbs expose) `[Inferred]`
- [Fat Footer](fatfooter.md) (alternative hierarchy-bypassing shortcut) `[Inferred]`

## 22. Open questions and gaps
- The source does not address polyhierarchical products, mobile truncation, or Schema.org `BreadcrumbList` markup. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Breadcrumbs `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
