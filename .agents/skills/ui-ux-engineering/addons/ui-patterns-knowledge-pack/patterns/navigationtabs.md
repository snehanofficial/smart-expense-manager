# Navigation Tabs

## 1. Pattern identity
- **Name:** Navigation Tabs `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Tabs `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/NavigationTabs `[Source]`
- **Source completeness:** complete (19 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need to switch between distinct top-level content sections using a flat navigation structure that clearly indicates their current location. `[Source]`

## 3. When to use
- Use when there are 2 to 9 top-level sections suited to a flat navigation hierarchy. `[Source]`
- Use when section labels are short enough to fit cleanly on one horizontal row. `[Source]`
- Use when navigation should span the full page width and expose the primary sections or subsections of the site. `[Source]`

## 4. When not to use
- Do not use to display dynamic, content-specific lists such as latest articles. `[Source]`
- Do not use when there is no need to highlight the currently active section. `[Source]`
- Do not use when the number of sections requires a "more..." overflow link; choose a different navigation pattern instead. `[Source]`

## 5. Solution overview
Render a persistent horizontal bar of tab controls across the top of the page, where each tab represents a primary section and links to its destination. `[Source]` Keep the tab order identical across all pages, highlight the active tab, and optionally render a secondary horizontal bar beneath it for subsections of the active tab. `[Source]`

## 6. Rationale and user psychology
Tabs extend the physical file-cabinet folder metaphor to the interface, making section boundaries immediately familiar. `[Source]` Highlighting the active tab gives users constant orientation within the site's information architecture. `[Source]`

## 7. Anatomy and visual structure
- **Primary tab bar:** Horizontal container holding 2 to 9 top-level section tabs. `[Source]`
- **Tab item:** Button-like container with a short text label; the entire tab surface is clickable, not only the text. `[Source]`
- **Active indicator:** Visual highlight (such as contrast, background fill, or border) distinguishing the selected tab. `[Source]`
- **Secondary subsection bar (optional):** Horizontal bar directly below the primary bar displaying subsections of the active top-level tab, visually connected to it. `[Source]`

## 8. Interaction flow and state transitions
1. User views the persistent tab bar with the current section tab highlighted. `[Source]`
2. User clicks anywhere on an inactive tab button. `[Source]`
3. Browser navigates to the selected section page, where the same tab bar renders in the same order with the newly selected tab highlighted. `[Source]`
4. If subsections exist, the secondary bar updates to show subsections for the active tab. `[Source]`

## 9. Layout, spacing, and placement
- Place the primary tab bar consistently at the top of every linked page, spanning the page or header width. `[Source]`
- Maintain identical tab order and horizontal alignment from page to page so users can rely on spatial memory. `[Source]`
- Visually connect the active top tab to any secondary subsection bar below it (for example, by sharing a background color or removing the separating border). `[Source]` `[Inferred]`

## 10. Copy and microcopy guidelines
- Keep tab labels short (1 to 2 words) to prevent wrapping or overflow. `[Source]` `[Inferred]`
- Use clear, mutually exclusive noun phrases that match the destination page's main heading. `[Inferred]`

## 11. Responsive and mobile adaptation
- On narrow viewports where 2 to 9 horizontal tabs cannot fit without wrapping, collapse overflow items into a menu or switch to a vertical drawer or [Accordion Menu](accordionmenu.md). `[Inferred]`
- Ensure touch targets meet minimum size guidelines (at least 44x44 CSS pixels) on touch devices. `[External standard]`

## 12. Accessibility and keyboard navigation
- Mark up site-level navigation tabs as a `<nav>` landmark containing a list of `<a>` links, rather than ARIA `role="tablist"` (which is reserved for in-page tab panels). `[External standard]`
- Set `aria-current="page"` on the active section link so screen readers announce the current location. `[External standard]`
- Support standard `Tab` key navigation and visible focus indicators on every tab link. `[External standard]`

## 13. Edge cases and error handling
- **Deep-linked pages:** When a user lands on a deep page inside a section, keep the parent top-level tab highlighted. `[Inferred]`
- **Adding sections later:** If sections grow beyond 9, migrate to a dropdown or mega-menu pattern rather than wrapping tabs onto two lines or adding a "more..." link. `[Source]` `[Inferred]`

## 14. Performance and loading behavior
- Render navigation tab markup in initial server HTML so links are immediately interactive and crawlable by search engines. `[Inferred]`
- Prefetch or prerender likely top-level tab destinations only when bandwidth permits. `[Inferred]`

## 15. Analytics and instrumentation
- Track tab click events with tab label, position index, and source page to measure section discoverability and navigation drop-off. `[Inferred]`

## 16. Security and privacy considerations
- Omit or hide tabs pointing to restricted sections for unauthorized roles on the server rather than relying solely on client-side hiding. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Making only the text label clickable instead of the entire tab button surface. `[Source]`
- Reordering tabs between pages, which breaks spatial orientation. `[Source]`
- Adding a "more..." overflow tab when there are too many sections. `[Source]`
- Breaking visual connection between an active parent tab and its subsection bar. `[Source]`

## 18. Implementation checklist
- [ ] Confirm 2 to 9 top-level sections with short labels. `[Source]`
- [ ] Make the entire tab hit area clickable. `[Source]`
- [ ] Preserve identical tab order and placement across all pages. `[Source]`
- [ ] Highlight the active tab and apply `aria-current="page"`. `[Source]` `[External standard]`
- [ ] Visually connect any secondary subsection bar to its active parent tab. `[Source]`

## 19. Verification and testing criteria
- Verify that clicking any pixel inside a tab button navigates to the target section. `[Source]`
- Verify tab order and position remain unchanged across all linked pages. `[Source]`
- Verify keyboard `Tab` traversal and screen reader announcement of `aria-current="page"`. `[External standard]`

## 20. Examples and industry usage
- The source documents 19 visual examples of horizontal navigation tabs across web applications and content sites. `[Source]`

## 21. Related patterns
- [Module Tabs](moduletabs.md) (in-page tab switching without page reload) `[Inferred]`
- [Accordion Menu](accordionmenu.md) (vertical expandable alternative when space is constrained) `[Inferred]`
- [Vertical Dropdown Menu](verticaldropdownmenu.md) (hierarchical flyout alternative) `[Source]`
- [Breadcrumbs](breadcrumbs.md) (complementary deep-hierarchy orientation) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify mobile breakpoint behavior, ARIA landmark roles, or maximum character counts per tab label. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/NavigationTabs `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
