# Horizontal Dropdown Menu

## 1. Pattern identity
- **Name:** Horizontal Dropdown Menu `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Menus `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/HorizontalDropdownMenu `[Source]`
- **Source completeness:** complete (4 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need to navigate hierarchical sections of a site when screen space is too constrained to display all levels permanently. `[Source]`

## 3. When to use
- Use when there are 2 to 9 main sections requiring a hierarchical navigation structure. `[Source]`
- Use when the interface mirrors a desktop application menu metaphor. `[Source]`

## 4. When not to use
- Do not use when you need to clearly highlight the user's current section; use [Navigation Tabs](navigationtabs.md) instead. `[Source]`

## 5. Solution overview
Display main sections as links in a single vertical strip; hovering or clicking a section reveals its subsection list adjacent to (or just below) the item. `[Source]` Include a 200 to 300 ms hide delay on mouseout, widen menu item hit areas beyond the text, update the cursor on hover, and output the menu HTML at initial page load for search engine indexing. `[Source]`

## 6. Rationale and user psychology
Flyout menus save space by organizing and concealing deeper hierarchy levels until hover, though dropdowns are generally harder to operate than permanently visible links. `[Source]`

## 7. Anatomy and visual structure
- **Vertical primary strip:** Single column of 2 to 9 top-level section links. `[Source]`
- **Adjacent submenu panel:** Flyout list of subsections appearing next to and below the active top-level item. `[Source]`
- **Expanded hit target:** Menu item area wider than the label text itself. `[Source]`

## 8. Interaction flow and state transitions
1. User hovers over or clicks a section item in the vertical strip. `[Source]`
2. Submenu panel opens adjacent to the item. `[Source]`
3. User moves the pointer horizontally/downward into the submenu and clicks a subsection. `[Source]`
4. When the pointer leaves the menu, a 200 to 300 ms delay prevents accidental dismissal before hiding the submenu. `[Source]`

## 9. Layout, spacing, and placement
- Place the vertical strip in a left or right sidebar. `[Inferred]`
- Ensure each item's hover/click box spans the full strip width rather than tightly wrapping the text. `[Source]`

## 10. Copy and microcopy guidelines
- Keep top-level labels concise and parallel; indicate expandable items with a subtle right-pointing chevron or arrow. `[Inferred]`

## 11. Responsive and mobile adaptation
- Replace hover flyouts with tap-triggered [Accordion Menu](accordionmenu.md) expansion on touch viewports. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Support keyboard navigation (`Enter`, `Space`, `Right Arrow` to open flyout, `Left Arrow`/`Escape` to close) and `aria-expanded` attributes. `[External standard]`
- **Focus management:** Keep top-level `<nav>` triggers reachable by `Tab`, open submenus on `Enter`/`Space`/`ArrowDown`, close on `Escape` or focus-out, and return focus to the parent trigger on `Escape`. `[External standard]`

## 13. Edge cases and error handling
- **Diagonal pointer movement ("aiming triangle"):** Moving diagonally from a top-level item toward a lower submenu item can cross an adjacent top-level item; the 200 to 300 ms delay (or safe-triangle hover logic) mitigates accidental switching. `[Source]` `[Inferred]`
- **Search engine indexing:** Render menu markup in initial HTML rather than generating it solely in client-side JavaScript. `[Source]`

## 14. Performance and loading behavior
- Output full menu HTML on initial server render so links are immediately crawlable and interactive. `[Source]`

## 15. Analytics and instrumentation
- Track top-level vs. flyout link clicks to evaluate whether hidden subsections are discoverable. `[Inferred]`

## 16. Security and privacy considerations
- Omit unauthorized menu items server-side rather than hiding them only with CSS. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Hiding the flyout immediately (0 ms) on `mouseout`. `[Source]`
- Restricting hit areas to text width only. `[Source]`
- Building the menu exclusively in client-side JavaScript, preventing search indexing. `[Source]`
- Using dropdown menus when persistent current-location highlighting is needed (prefer [Navigation Tabs](navigationtabs.md)). `[Source]`

## 18. Implementation checklist
- [ ] Limit top-level sections to 2 to 9 items in a vertical strip. `[Source]`
- [ ] Render menu HTML at initial page load. `[Source]`
- [ ] Add a 200 to 300 ms mouseout delay before hiding the flyout. `[Source]`
- [ ] Widen item hit areas beyond label text and set pointer cursor. `[Source]`
- [ ] Provide click/tap and keyboard `Arrow`/`Esc` support. `[Source]` `[External standard]`

## 19. Verification and testing criteria
- Verify diagonal cursor movement toward a flyout does not immediately dismiss the menu within 200 to 300 ms. `[Source]`
- Verify menu links are present in initial HTML and reachable via keyboard and touch. `[Source]` `[External standard]`

## 20. Examples and industry usage
- The source documents 4 visual examples of horizontal dropdown menus. `[Source]`

## 21. Related patterns
- [Vertical Dropdown Menu](verticaldropdownmenu.md) (horizontal top bar with vertical dropdowns) `[Inferred]`
- [Accordion Menu](accordionmenu.md) (inline vertical expansion without flyouts) `[Inferred]`
- [Navigation Tabs](navigationtabs.md) (recommended when current location must be singled out) `[Source]`

## 22. Open questions and gaps
- The source does not specify right-to-left (RTL) flyout direction or touch/keyboard interaction rules. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/HorizontalDropdownMenu `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
