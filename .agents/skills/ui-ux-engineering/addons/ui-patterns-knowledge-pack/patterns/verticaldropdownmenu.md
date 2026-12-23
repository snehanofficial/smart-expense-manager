# Vertical Dropdown Menu

## 1. Pattern identity
- **Name:** Vertical Dropdown Menu `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Menus `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/VerticalDropdownMenu `[Source]`
- **Source completeness:** complete (29 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need to browse hierarchical sections and subsections of a site when available screen space is too limited to display all levels permanently. `[Source]`

## 3. When to use
- Use when there are 2 to 9 main sections requiring a hierarchical navigation structure. `[Source]`
- Use when the interface mirrors a desktop application menu metaphor. `[Source]`

## 4. When not to use
- Do not use when you need to highlight and keep visible the user's currently active section; use [Navigation Tabs](navigationtabs.md) instead. `[Source]`

## 5. Solution overview
Arrange main section items along a single horizontal bar; hovering over a top-level item reveals a vertical dropdown list of its subsections directly below it. `[Source]` To forgive imprecise pointer movement, add a 200 to 300 ms hide delay on mouseout, widen each menu item's hit target beyond its text label, update the cursor on hover, and render the menu structure in initial HTML for search engine indexing. `[Source]`

## 6. Rationale and user psychology
Dropdown menus conserve screen space by keeping deeper hierarchy levels concealed until requested on hover. `[Source]` However, they are generally less usable than permanently visible links because small pointer slips can accidentally close the menu. `[Source]`

## 7. Anatomy and visual structure
- **Horizontal top bar:** Row of 2 to 9 primary section triggers. `[Source]`
- **Vertical dropdown panel:** Positioned directly below the hovered top-level trigger, listing child links vertically. `[Source]`
- **Menu item hit box:** Clickable/hoverable row wider than the text label itself. `[Source]`

## 8. Interaction flow and state transitions
1. User hovers (or focuses/clicks) a top-level section item in the horizontal bar. `[Source]` `[External standard]`
2. Vertical submenu panel opens directly beneath that item. `[Source]`
3. User moves the cursor down into the vertical list and clicks a subsection item. `[Source]`
4. When the cursor leaves the trigger and dropdown panel, the menu waits 200 to 300 ms before closing so brief cursor slips do not dismiss it. `[Source]`

## 9. Layout, spacing, and placement
- Place the primary items on one horizontal line, typically in the top header. `[Source]` `[Inferred]`
- Make each menu item's clickable/hoverable area wider than its text label. `[Source]`

## 10. Copy and microcopy guidelines
- Keep top-level labels short so 2 to 9 items fit on one horizontal line; use clear, scannable subsection names. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Hover-only dropdowns fail on touch screens; convert hover triggers to tap-to-toggle disclosure or collapse into an [Accordion Menu](accordionmenu.md) drawer on mobile viewports. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Support keyboard activation (`Enter`, `Space`, `Down Arrow`) to open submenus and `Escape` to close them, rather than relying solely on mouse hover. `[External standard]`
- Use `aria-expanded` on toggle buttons (or separate top-level links from submenu toggle buttons if top-level items are also navigable). `[External standard]`
- **Focus management:** Move focus cleanly into opened flyout submenus (or manage roving `tabindex`), close nested flyouts on `Escape`, and restore focus to the parent menu item when closing submenus. `[External standard]`

## 13. Edge cases and error handling
- **Quick mouse sweep across bar:** Without a brief open/close intent delay or 200 to 300 ms mouseout delay, sweeping the cursor diagonally can flash or prematurely dismiss menus. `[Source]` `[Inferred]`
- **Pure-JS client rendering:** Building the menu exclusively in client-side JavaScript hurts search engine crawlability; output the semantic HTML list in the initial document. `[Source]`

## 14. Performance and loading behavior
- Render menu HTML server-side on initial page load rather than constructing DOM nodes post-load via JavaScript. `[Source]`

## 15. Analytics and instrumentation
- Track clicks on top-level vs. dropdown items to see whether users rely on submenus or top-level landing pages. `[Inferred]`

## 16. Security and privacy considerations
- Omit unauthorized menu items server-side rather than only hiding them visually in CSS. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Closing the dropdown immediately on `mouseout` with zero delay (0 ms), causing frustrating accidental dismissals. `[Source]`
- Restricting hover/click targets strictly to text bounds instead of full row width. `[Source]`
- Generating menu links only via client-side JavaScript, blocking search engine indexing. `[Source]`
- Using hover-only menus when active-section orientation is required (use [Navigation Tabs](navigationtabs.md) instead). `[Source]`

## 18. Implementation checklist
- [ ] Limit top-level sections to 2 to 9 items on a horizontal bar. `[Source]`
- [ ] Render menu markup in initial HTML (not pure client-side JS). `[Source]`
- [ ] Add a 200 to 300 ms mouseout delay before hiding the dropdown. `[Source]`
- [ ] Expand menu item hit boxes wider than the label text and show pointer cursor. `[Source]`
- [ ] Add keyboard open/close (`Enter`/`Space`/`Esc`) and touch support. `[External standard]` `[Inferred]`

## 19. Verification and testing criteria
- Verify moving the cursor slightly outside and back within 200 to 300 ms does not close the menu. `[Source]`
- Verify full item row width is clickable and menu links exist in initial HTML source. `[Source]`
- Verify keyboard-only and touch users can open, navigate, and dismiss submenus. `[External standard]`

## 20. Examples and industry usage
- The source documents 29 visual examples of vertical dropdown menus. `[Source]`

## 21. Related patterns
- [Horizontal Dropdown Menu](horizontaldropdownmenu.md) (vertical top-level strip with adjacent submenus) `[Inferred]`
- [Navigation Tabs](navigationtabs.md) (flat alternative when current-location highlighting is required) `[Source]`
- [Accordion Menu](accordionmenu.md) (click-to-expand vertical alternative) `[Inferred]`
- [Shortcut Dropdown](shortcutdropdown.md) (single `<select>` jump list) `[Inferred]`

## 22. Open questions and gaps
- The source focuses on mouse hover and does not specify touch-device or ARIA keyboard interaction details. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/VerticalDropdownMenu `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
