# Fat Footer

## 1. Pattern identity
- **Name:** Fat Footer `[Source]`
- **Also known as:** Sitemap Footers `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Jumping in hierarchy `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/FatFooter `[Source]`
- **Source completeness:** complete (83 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users at the bottom of a page need a quick way to reach key sections, utility pages, or next steps without traversing the main hierarchical navigation. `[Source]`

## 3. When to use
- Use to provide shortcuts that bypass a deep or hierarchical site structure. `[Source]`
- Use when specific pages or functions are accessed much more frequently than other parts of the site. `[Source]`
- Use when offering direct links to pages located at different depths in the hierarchy. `[Source]`
- Can be used as fallback navigation when top space is tight, though this is not recommended as primary navigation. `[Source]`

## 4. When not to use
- Do not rely on a fat footer as the sole primary navigation when top-level navigation is feasible. `[Source]`
- Do not stuff irrelevant links that do not match what secondary or tertiary users look for at the end of a page. `[Source]` `[Inferred]`

## 5. Solution overview
Append a consistent, multi-column footer across every page of the site containing grouped shortcuts to high-value sections, company/trust information, legal links, and next-step entry points. `[Source]`

## 6. Rationale and user psychology
When users reach the bottom of a page, a fat footer ends one experience by offering a natural continuation rather than a dead end. `[Source]` Exposing frequent destinations directly reduces click depth and navigation confusion across hierarchical sites. `[Source]`

## 7. Anatomy and visual structure
Commonly included groups and elements in a fat footer: `[Source]`
- **Navigation / Sitemap columns:** Quick links to the most important sections and pages. `[Source]`
- **Company & trust links:** "About us", "Contact us", physical address, and phone number to establish legitimacy. `[Source]`
- **Legal & policy links:** Terms of service and privacy policy (standard user expectation in footers). `[Source]`
- **Social links:** Links to official social media profiles. `[Source]`

## 8. Interaction flow and state transitions
1. User scrolls to the bottom of any page after reading or failing to find a target above. `[Source]` `[Inferred]`
2. User scans grouped footer columns for expected destinations (contact, legal, key sections, or next steps). `[Source]`
3. User clicks a shortcut link and jumps directly to the target page regardless of its hierarchical depth. `[Source]`

## 9. Layout, spacing, and placement
- Render the exact same footer layout and structure at the bottom of every page on the site. `[Source]`
- Organize links into scannable columns with clear group headings and generous whitespace. `[Inferred]`

## 10. Copy and microcopy guidelines
- Use predictable, conventional labels users expect in footers ("About us", "Contact us", "Terms of service", "Privacy policy"). `[Source]`
- Keep link labels concise and descriptive so users can scan columns quickly. `[Inferred]`

## 11. Responsive and mobile adaptation
- Stack footer columns vertically on narrow screens or convert each link group into an expandable accordion to avoid excessive vertical scrolling. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Wrap the footer in a `<footer>` (`contentinfo`) landmark and group link columns with headings or `<nav aria-label="...">` lists. `[External standard]`
- Ensure sufficient color contrast between footer text/links and the footer background. `[External standard]`
- **Keyboard & focus:** Maintain logical DOM column/row `Tab` order across footer link groups and avoid duplicating dozens of redundant focus stops that bloat keyboard traversal. `[External standard]`

## 13. Edge cases and error handling
- **Continuous scrolling pages:** Avoid placing critical fat footer links at the bottom of an infinite-scroll feed where users can never reach them; use a sticky drawer or dedicated page instead. `[Inferred]`

## 14. Performance and loading behavior
- Keep footer markup lightweight and static so it can be cached or shared across all page templates without extra API calls. `[Inferred]`

## 15. Analytics and instrumentation
- Track footer link clicks by group and destination to prune unused links and promote high-demand destinations. `[Inferred]`

## 16. Security and privacy considerations
- Include clear, accessible links to the current Privacy Policy and Terms of Service. `[Source]`

## 17. Anti-patterns and common mistakes
- Changing the footer layout or link structure from page to page. `[Source]`
- Omitting expected trust and legal links (Contact, Physical Address, Privacy Policy, Terms of Service). `[Source]`
- Using the fat footer as an excuse to neglect clear primary navigation. `[Source]` `[Inferred]`
- Packing too many ungrouped links into a single dense block. `[Inferred]`

## 18. Implementation checklist
- [ ] Apply the same footer layout consistently across all pages. `[Source]`
- [ ] Include grouped sitemap shortcuts, About/Contact, physical address/phone (if applicable), Terms, Privacy Policy, and social links. `[Source]`
- [ ] Wrap in `<footer>` landmark with semantic headings and lists. `[External standard]`

## 19. Verification and testing criteria
- Verify footer layout, link order, and visual styling match across all site templates. `[Source]`
- Verify all footer links resolve without 404 errors and meet contrast and keyboard focus standards. `[External standard]`

## 20. Examples and industry usage
- The source documents 83 visual examples of fat footers across commercial, SaaS, and content websites. `[Source]`

## 21. Related patterns
- [Shortcut Dropdown](shortcutdropdown.md) (compact dropdown alternative for hierarchy-bypassing shortcuts) `[Inferred]`
- [Home Link](homelink.md) (global return-to-start anchor) `[Inferred]`
- [Breadcrumbs](breadcrumbs.md) (hierarchical path navigation) `[Inferred]`
- [Continuous Scrolling](continuousscrolling.md) (pattern that conflicts with reaching a page footer) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify column limits, mobile stacking rules, or interaction with continuous scrolling pages. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/FatFooter `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: "Fat footer round-up" at UX Booth (`http://www.uxbooth.com/articles/fat-footer-roundup/`). `[Source]`
