# Accordion Menu

## 1. Pattern identity
- **Name:** Accordion Menu `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Menus `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/AccordionMenu `[Source]`
- **Source completeness:** complete (11 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need to navigate among a site's main sections while retaining quick access to expand and browse subsections of other main sections without leaving the menu. `[Source]`

## 3. When to use
- Use when you want the structure of a sidebar menu without enough space to list every option simultaneously. `[Source]`
- Use when there are more than 2 and fewer than 10 main sections, each containing 2 or more subsections. `[Source]`
- Use when navigation has only two levels to display. `[Source]`

## 4. When not to use
- Do not use for 3 or more deep nesting levels in the main navigation. `[Source]` `[Inferred]`
- Do not use when all options easily fit in a flat sidebar without scrolling or crowding. `[Inferred]`

## 5. Solution overview
Display each main section as a clickable header panel that expands (most commonly vertically) to reveal its subsection links, either via animated client-side transition or page refresh. `[Source]` Expanding one section automatically collapses the other open sections. `[Source]`

## 6. Rationale and user psychology
Accordion menus act as a vertical counterpart to [Navigation Tabs](navigationtabs.md), keeping only the active section's subsections expanded to save space while remaining effective for both main navigation and section-level sub-navigation. `[Source]`

## 7. Anatomy and visual structure
- **Section header / panel trigger:** Clickable headline representing a main section (typically paired with an expand/collapse indicator). `[Source]` `[Inferred]`
- **Subsection list:** Nested links revealed inside the expanded panel. `[Source]`

## 8. Interaction flow and state transitions
1. Menu displays up to 9 collapsed main section headers (or with the current section pre-expanded). `[Source]` `[Inferred]`
2. User clicks a collapsed section header. `[Source]`
3. The clicked section expands to reveal its subsections while any previously open section collapses. `[Source]`
4. Transition executes via smooth client-side animation or full page navigation. `[Source]`

## 9. Layout, spacing, and placement
- Stack accordion panels vertically in a sidebar or mobile drawer (horizontal accordions are less common). `[Source]` `[Inferred]`
- Keep section headers visually distinct from nested subsection links via typography, indentation, or background shading. `[Inferred]`

## 10. Copy and microcopy guidelines
- Keep main section titles concise and distinct so fewer than 10 headers scan cleanly. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Vertical accordion menus translate naturally to mobile navigation drawers because they rely on tap/click rather than hover. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Use native `<button>` elements for section headers with `aria-expanded="true|false"` and `aria-controls` pointing to the subsection container. `[External standard]`
- Support `Enter`/`Space` to toggle panels and `Tab` to move through headers and expanded links. `[External standard]`
- **Focus management:** Keep focus on the clicked/toggled section `<button>` when its panel expands/collapses, and avoid collapsing an open panel in a way that orphans focus inside hidden links. `[External standard]`

## 13. Edge cases and error handling
- **Deep-linked pages:** Pre-expand the accordion panel corresponding to the user's current page on load, and highlight the active subsection link. `[Inferred]`
- **Reduced motion:** Respect `prefers-reduced-motion: reduce` by disabling or shortening expand/collapse animations. `[External standard]`

## 14. Performance and loading behavior
- Animate height/transform smoothly using GPU-friendly CSS transitions or modern `<details>`/`interpolate-size` without causing layout thrashing. `[Inferred]`

## 15. Analytics and instrumentation
- Track section expand/collapse events separately from subsection link clicks to identify unclear top-level labels. `[Inferred]`

## 16. Security and privacy considerations
- Filter restricted sections and subsections on the server before rendering the menu. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Nesting more than 2 levels inside an accordion menu. `[Source]`
- Using an accordion menu for 10 or more main sections. `[Source]`
- Leaving multiple panels expanded simultaneously when single-open accordion behavior is expected (which defeats the space-saving goal). `[Source]`

## 18. Implementation checklist
- [ ] Confirm 3 to 9 main sections, each with 2+ subsections, at 2 levels max. `[Source]`
- [ ] Collapse other panels when one panel is clicked. `[Source]`
- [ ] Use `<button>` triggers with `aria-expanded` and `aria-controls`. `[External standard]`
- [ ] Pre-expand the active section on page load. `[Inferred]`

## 19. Verification and testing criteria
- Verify clicking a section expands its subsections and collapses any previously open panel. `[Source]`
- Verify keyboard `Enter`/`Space` toggles expansion and `aria-expanded` updates accurately. `[External standard]`

## 20. Examples and industry usage
- The source documents 11 visual examples of accordion menus in sidebars and sub-navigation. `[Source]`

## 21. Related patterns
- [Navigation Tabs](navigationtabs.md) (horizontal counterpart) `[Source]`
- [Vertical Dropdown Menu](verticaldropdownmenu.md) (hover-based horizontal bar alternative) `[Inferred]`
- [Horizontal Dropdown Menu](horizontaldropdownmenu.md) (hover-based vertical strip alternative) `[Inferred]`
- [Progressive Disclosure](progressivedisclosure.md) (underlying complexity-hiding principle) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify whether a main section header should also navigate to a landing page on click or act strictly as a toggle. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/AccordionMenu `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
