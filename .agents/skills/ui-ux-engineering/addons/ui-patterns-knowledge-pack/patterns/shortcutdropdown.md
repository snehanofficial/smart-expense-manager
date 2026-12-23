# Shortcut Dropdown

## 1. Pattern identity
- **Name:** Shortcut Dropdown `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Jumping in hierarchy `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/ShortcutDropdown `[Source]`
- **Source completeness:** complete (1 screenshot noted on source page) `[Source]`

## 2. Problem summary
Users need a fast way to jump directly to specific high-frequency pages or functions without stepping through the site's full hierarchy. `[Source]`

## 3. When to use
- Use to provide a shortcut past a hierarchical site structure. `[Source]`
- Use when a set of pages or functions is used far more frequently than other parts of the site. `[Source]`
- Use when shortcuts need to span different levels of the site hierarchy. `[Source]`
- Can be used as compact navigation when space is scarce, though this is not advised. `[Source]`

## 4. When not to use
- Do not use as the primary navigation structure unless space constraints leave no better option. `[Source]`
- Do not use when users need to see all available sections at a glance without opening a dropdown. `[Inferred]`

## 5. Solution overview
Provide a dropdown/combobox (`<select>` or menu) listing fixed destination URLs across the site. `[Source]` Selecting an option navigates the user to that destination, either upon submitting an accompanying button or immediately on selection. `[Source]`

## 6. Rationale and user psychology
Deep hierarchical structures can slow users down when they repeatedly visit specific pages or tools. `[Source]` Exposing frequent destinations in a single shortcut control reduces click count and navigational confusion. `[Source]`

## 7. Anatomy and visual structure
- **Label / prompt:** Descriptive label or default placeholder option (for example, "Jump to..."). `[Inferred]`
- **Select / combobox control:** `<select>` box or dropdown listing fixed destination labels mapped to URLs. `[Source]`
- **Submit button (optional):** Explicit "Go" button used in the submit-triggered variant. `[Source]`

## 8. Interaction flow and state transitions
1. User opens the shortcut dropdown. `[Source]`
2. User chooses a destination from the fixed list. `[Source]`
3. Either the user clicks a submit button to redirect, or (in the immediate-redirect variant) the browser navigates immediately upon selection. `[Source]`

## 9. Layout, spacing, and placement
- Place the shortcut dropdown in a consistent header, sidebar, or utility bar location where frequent jumpers expect it. `[Inferred]`
- Keep the list focused on high-frequency destinations rather than duplicating the entire sitemap. `[Source]` `[Inferred]`

## 10. Copy and microcopy guidelines
- Use a clear action-oriented prompt as the default unselectable label (e.g., "Quick links" or "Jump to section"). `[Inferred]`
- Match option labels to the destination page titles. `[Inferred]`

## 11. Responsive and mobile adaptation
- Native `<select>` controls automatically invoke OS-native pickers on mobile touch devices, keeping tap targets usable. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Prefer the explicit submit-button variant (or a link-based menu button) over auto-redirecting `<select>` `onchange`, because keyboard users arrowing through `<select>` options in some browsers/screen readers can trigger unintended navigation. `[External standard]`
- Associate a visible or `aria-label` `<label>` with the `<select>` element. `[External standard]`
- **Focus management:** Move focus into the dropdown menu/panel on open (`Enter`/`Space`/`ArrowDown`), support `ArrowUp`/`ArrowDown` and `Escape` to close, and restore focus to the trigger button on close. `[External standard]`

## 13. Edge cases and error handling
- **Placeholder selected:** Ignore form submission or selection if the default prompt option is chosen. `[Inferred]`
- **JavaScript disabled:** If using an explicit form submit, server-side redirect handling ensures navigation still works without client-side JavaScript. `[Inferred]`

## 14. Performance and loading behavior
- Render options directly in HTML with zero runtime data fetching required. `[Inferred]`

## 15. Analytics and instrumentation
- Track selected destination values to verify which shortcuts are actually used and remove unused options. `[Inferred]`

## 16. Security and privacy considerations
- Validate redirect target URLs against an allowlist on the server if redirection is handled by a backend endpoint, preventing open-redirect vulnerabilities. `[External standard]`

## 17. Anti-patterns and common mistakes
- Using a shortcut dropdown as primary site navigation when space allows visible links. `[Source]`
- Triggering immediate `onchange` redirects without considering keyboard arrow navigation. `[External standard]`
- Dumping dozens of low-frequency links into the dropdown. `[Inferred]`

## 18. Implementation checklist
- [ ] Curate only high-frequency destinations across hierarchy levels. `[Source]`
- [ ] Provide a `<select>` (ideally paired with a "Go" button for keyboard safety) or accessible menu button. `[Source]` `[External standard]`
- [ ] Add a descriptive `<label>` and ignore the placeholder option on submit. `[External standard]` `[Inferred]`

## 19. Verification and testing criteria
- Verify selecting a destination navigates to the intended URL. `[Source]`
- Verify keyboard-only users can browse options with arrow keys without accidental redirects before confirmation. `[External standard]`

## 20. Examples and industry usage
- The source documents 1 visual example of a shortcut dropdown. `[Source]`

## 21. Related patterns
- [Fat Footer](fatfooter.md) (persistent page-bottom alternative for hierarchy-bypassing shortcuts) `[Inferred]`
- [Vertical Dropdown Menu](verticaldropdownmenu.md) (hover/click menu for hierarchical sections) `[Inferred]`
- [Horizontal Dropdown Menu](horizontaldropdownmenu.md) (vertical strip with horizontal/adjacent dropdowns) `[Inferred]`

## 22. Open questions and gaps
- The source does not address keyboard-navigation hazards of immediate `onchange` redirects or maximum recommended option count. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/ShortcutDropdown `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
