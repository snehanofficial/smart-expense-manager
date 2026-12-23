# Module Tabs

## 1. Pattern identity
- **Name:** Module Tabs `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Tabs `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/ModuleTabs `[Source]`
- **Source completeness:** complete (10 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need to switch between 2 to 9 similarly structured content views inside a single container without triggering a full page reload. `[Source]`

## 3. When to use
- Use when visual space is limited and content divides cleanly into 2 to 9 flat sections. `[Source]`
- Use when keeping user attention requires avoiding full page refreshes. `[Source]`
- Use when tab labels are short and each tab's content has a similar structure and can be viewed independently without side-by-side comparison. `[Source]`
- Use when the user needs clear indication of which tab is currently active. `[Source]`

## 4. When not to use
- Do not use when each pane's content would work just as well on its own separate page (prefer [Navigation Tabs](navigationtabs.md) or standard links). `[Source]`
- Do not use when users need to compare content across two tabs simultaneously. `[Source]` `[Inferred]`

## 5. Solution overview
Place a single-line horizontal tab bar directly above a shared content box. `[Source]` Only one tab's content pane is visible at a time; clicking another tab swaps the content inside that box without reloading the page while keeping the tab bar's structure unchanged. `[Source]`

## 6. Rationale and user psychology
Module tabs extend the physical file-cabinet folder metaphor to an in-page widget. `[Source]` They let interfaces present large amounts of similarly structured, categorized data in a compact footprint while maintaining context. `[Source]`

## 7. Anatomy and visual structure
- **Tab list bar:** Single horizontal row of 2 to 9 tab triggers positioned at the top edge of the module. `[Source]`
- **Tab trigger:** Short label inside a tab-shaped or button-like control; active tab uses color coding or visual styling to connect with the content box. `[Source]`
- **Content area:** Single bounded box displaying only the active tab's panel. `[Source]`

## 8. Interaction flow and state transitions
1. Module loads with one default tab selected and its panel visible in the content area. `[Source]` `[Inferred]`
2. User clicks or activates an inactive tab trigger. `[Source]`
3. Active styling moves to the newly selected tab while tab order remains fixed. `[Source]`
4. Content area updates in place (synchronously or via async fetch) without a full page navigation. `[Source]`

## 9. Layout, spacing, and placement
- Restrict the tab bar to a single horizontal line; never wrap tabs onto multiple rows. `[Source]`
- Keep the tab bar structure and position fixed when switching tabs so only the active indicator and content area change. `[Source]`

## 10. Copy and microcopy guidelines
- Keep tab labels short and scannable so all 2 to 9 tabs fit on one line. `[Source]`
- Use parallel grammatical structure across tab labels (for example, all nouns or all categories). `[Inferred]`

## 11. Responsive and mobile adaptation
- On narrow viewports, allow horizontal scrolling of the single-line tab bar or transform the module into an accordion so labels do not wrap onto multiple lines. `[Inferred]`
- Maintain at least 44x44 CSS pixel touch targets for tab triggers. `[External standard]`

## 12. Accessibility and keyboard navigation
- Follow the WAI-ARIA Tabs pattern: `role="tablist"` on the bar, `role="tab"` with `aria-selected` and `aria-controls` on each trigger, and `role="tabpanel"` with `aria-labelledby` on the content area. `[External standard]`
- Support `Left Arrow` and `Right Arrow` keys to move focus between tabs, `Home`/`End` for first/last tab, and `Tab` to move focus into the active panel. `[External standard]`

## 13. Edge cases and error handling
- **Async panel loading:** Display a loading indicator inside the content area if tab content is fetched on demand, and handle fetch failures with an inline retry action. `[Inferred]`
- **Deep linking / back button:** Optionally sync the active tab to a URL hash or query parameter if users need to bookmark or share a specific tab state. `[Inferred]`

## 14. Performance and loading behavior
- Avoid full page refreshes on tab selection. `[Source]`
- Lazy-load heavy inactive tab panels on first selection or prefetch them after initial page load. `[Inferred]`

## 15. Analytics and instrumentation
- Log tab switch events with tab identifier and time spent per tab to identify unused or high-value views. `[Inferred]`

## 16. Security and privacy considerations
- Enforce authorization checks on any API endpoint serving lazy-loaded tab content, not only on the tab trigger visibility. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Wrapping the horizontal tab bar onto two or more lines. `[Source]`
- Triggering a full page reload for an in-page module widget. `[Source]`
- Displaying more than one tab panel simultaneously inside the module. `[Source]`
- Using module tabs for content that requires side-by-side comparison. `[Source]`

## 18. Implementation checklist
- [ ] Limit tabs to 2 to 9 items on a single horizontal line. `[Source]`
- [ ] Render only one content area visible at a time. `[Source]`
- [ ] Keep tab bar order and layout fixed across tab switches. `[Source]`
- [ ] Update content in place without full page reload. `[Source]`
- [ ] Implement WAI-ARIA `tablist`/`tab`/`tabpanel` roles and arrow-key navigation. `[External standard]`

## 19. Verification and testing criteria
- Verify that clicking any tab updates the content area without a page reload and leaves tab order unchanged. `[Source]`
- Verify only one tab panel is visible and active styling clearly distinguishes the selected tab. `[Source]`
- Verify `Left`/`Right` arrow keys, `Home`/`End`, and screen reader `aria-selected` announcements. `[External standard]`

## 20. Examples and industry usage
- The source documents 10 visual examples of module tabs used to organize compact dashboards, widgets, and product details. `[Source]`

## 21. Related patterns
- [Navigation Tabs](navigationtabs.md) (page-level site navigation alternative) `[Source]` `[Inferred]`
- [Accordion Menu](accordionmenu.md) (vertical alternative when horizontal space is too narrow) `[Inferred]`
- [Progressive Disclosure](progressivedisclosure.md) (related complexity-reduction technique) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify URL hash synchronization, lazy-loading behavior, or keyboard navigation details. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/ModuleTabs `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
