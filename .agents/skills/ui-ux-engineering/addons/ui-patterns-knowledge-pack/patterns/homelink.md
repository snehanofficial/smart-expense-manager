# Home Link

## 1. Pattern identity
- **Name:** Home Link `[Source]`
- **Also known as:** Go Back to a Safe Place `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Jumping in hierarchy `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/HomeLink `[Source]`
- **Source completeness:** complete (1 screenshot noted on source page) `[Source]`

## 2. Problem summary
Users who enter a site on an interior page or lose their orientation need a reliable, familiar way to return to a safe starting location. `[Source]`

## 3. When to use
- Use on every site where users may land on pages other than the home page (for example, from search engines or external links) and need an easy return to the front page. `[Source]`

## 4. When not to use
- Not stated in source. Avoid hiding or omitting the home link on deep interior pages unless a deliberately isolated flow (such as a distraction-free checkout) requires removing exit navigation. `[Inferred]`

## 5. Solution overview
Link the site's logo on every page to the site's starting front page, placed in the exact same header position across all pages. `[Source]` If no logo exists, provide an explicit "Home" text link, and distinguish clearly between a global root home and a local sub-site home when multiple homes exist. `[Source]`

## 6. Rationale and user psychology
Linking the brand logo to a safe starting location is a deeply established web convention. `[Source]` Users rely on this predictable anchor as an emergency reset when they feel lost in a hierarchy. `[Source]` `[Inferred]`

## 7. Anatomy and visual structure
- **Logo link:** Site logo image wrapped in an anchor pointing to the root URL (`/`). `[Source]`
- **Text fallback (when no logo):** Explicit "Home" navigation link. `[Source]`
- **Local vs. root distinction (multi-home sites):** Separate, clearly labeled links when a sub-section or tenant workspace has its own home distinct from the global root. `[Source]`

## 8. Interaction flow and state transitions
1. User arrives on any interior page or becomes disoriented during browsing. `[Source]` `[Inferred]`
2. User locates the logo (or "Home" link) in its consistent header position. `[Source]`
3. Clicking it navigates directly to the designated safe starting page. `[Source]`

## 9. Layout, spacing, and placement
- Keep the logo or "Home" link in the exact same position on every page (conventionally top-left in left-to-right layouts). `[Source]` `[Inferred]`

## 10. Copy and microcopy guidelines
- When using a text fallback, label it "Home". `[Source]`
- Provide descriptive `alt` text on the linked logo (for example, "[Site Name] home") rather than generic "logo". `[External standard]`

## 11. Responsive and mobile adaptation
- Keep the linked logo visible in the mobile top bar so users do not have to open a collapsed hamburger menu just to return home. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure the logo `<a>` element has an accessible name (via `alt` text on `<img>` or `aria-label` on an inline `<svg>`) indicating both the site name and home destination. `[External standard]`
- Set `aria-current="page"` when the user is already on the home page. `[External standard]`
- **Keyboard & focus:** Use a native `<a href="/">` with clear accessible name (e.g., "Home" or "<Brand> home") and ensure a visible `>= 3:1` focus outline; keep focus behavior standard on navigation. `[External standard]`

## 13. Edge cases and error handling
- **Multiple homes (e.g., organization dashboard vs. marketing root):** Clearly differentiate the root home link from the local workspace home link so users know where clicking the logo takes them. `[Source]`

## 14. Performance and loading behavior
- Ensure the root `/` link points to the canonical URL to avoid unnecessary redirect hops. `[Inferred]`

## 15. Analytics and instrumentation
- Track logo/home-link clicks by originating page to detect pages where users frequently bail out or feel lost. `[Inferred]`

## 16. Security and privacy considerations
- Not stated in source. Ensure authenticated users clicking the home link land on their safe authenticated home rather than an unauthenticated marketing page if appropriate. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Leaving the site logo unlinked on interior pages. `[Source]` `[Inferred]`
- Moving the logo's position from page to page. `[Source]`
- Ambiguous linking on multi-home portals where root home and local home look identical. `[Source]`

## 18. Implementation checklist
- [ ] Link the site logo (or "Home" text) to the starting page on every page. `[Source]`
- [ ] Keep placement identical across all templates. `[Source]`
- [ ] Distinguish root home from local home when multiple homes exist. `[Source]`
- [ ] Provide meaningful `alt` / `aria-label` text for screen readers. `[External standard]`

## 19. Verification and testing criteria
- Verify clicking the logo on any interior page navigates to the expected home page. `[Source]`
- Verify logo coordinates/placement are consistent across templates and screen readers announce the accessible link name. `[Source]` `[External standard]`

## 20. Examples and industry usage
- The source documents 1 visual example and notes it as a universal web design standard. `[Source]`

## 21. Related patterns
- [Breadcrumbs](breadcrumbs.md) (hierarchical trail often starting with Home) `[Inferred]`
- [Navigation Tabs](navigationtabs.md) (top-level section bar often paired with a home logo) `[Inferred]`
- [Fat Footer](fatfooter.md) (global page-bottom navigation) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify exact mobile header behavior or accessible naming conventions for SVG logos. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/HomeLink `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
