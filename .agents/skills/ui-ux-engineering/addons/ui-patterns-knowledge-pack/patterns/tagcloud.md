# Tag Cloud

## 1. Pattern identity
- **Name:** Tag Cloud `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/TagCloud `[Source]`
- **Source completeness:** complete (12 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need a visually scannable way to browse content topics by relative popularity or importance. `[Source]`

## 3. When to use
- Use when users can contribute content and apply their own tags. `[Source]`
- Use when the site has more than 10 to 20 distinct tags with meaningful differences in item count or weight. `[Source]`

## 4. When not to use
- Do not use to represent categories of a strict hierarchical structure (use [Categorization](categorization.md) or [Breadcrumbs](breadcrumbs.md)). `[Source]` `[Inferred]`

## 5. Solution overview
Render a cluster of clickable tag links where each tag's font size (and optionally visual weight) scales according to its importance: either how often a tag applies to one item, how many items carry the tag, or how many items belong to that category. `[Source]` Order tags alphabetically, randomly, by weight, or in semantically related clusters. `[Source]`

## 6. Rationale and user psychology
Tag clouds visualize semantic fields at a glance, showing which topics dominate a site and letting users spot popular subjects without scanning a long uniform list. `[Source]`

## 7. Anatomy and visual structure
- **Cloud container:** Wrapped inline block or cluster of tag links. `[Source]` `[Inferred]`
- **Weighted tag links:** Clickable tag labels sized across discrete font-size tiers proportional to frequency or weight. `[Source]`

## 8. Interaction flow and state transitions
1. System computes tag weights and maps each tag to a visual size tier. `[Source]` `[Inferred]`
2. User scans the cloud, drawn first to larger, higher-weight topics. `[Source]`
3. User clicks any tag link to open the filtered list of items associated with that tag. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Maintain enough line height and horizontal gap between tags so oversized labels do not collide with adjacent rows. `[Inferred]`
- Choose a consistent ordering strategy (alphabetical for lookup, weight-sorted for top topics, or semantic clustering for exploration). `[Source]`

## 10. Copy and microcopy guidelines
- Keep tag labels short (1 to 3 words) and avoid wrapping individual multi-word tags across lines if possible (`white-space: nowrap` on short tags). `[Inferred]`

## 11. Responsive and mobile adaptation
- Cap maximum font size on narrow screens so large tags do not overflow the viewport width, and ensure small tags still meet legible minimum font sizes. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Do not rely solely on font size to convey popularity to screen readers; include an `aria-label` or visually hidden count (e.g., `"Design (42 items)"`) and use semantic `<a>` links inside a `<ul>`. `[External standard]`
- **Keyboard & focus:** Render tags as keyboard-navigable links/buttons in a semantic list (`<ul>`) with clear visible focus indicators regardless of font-size weighting. `[External standard]`

## 13. Edge cases and error handling
- **Uniform weights:** If all tags have nearly identical counts, avoid a tag cloud because size variation carries no signal. `[Source]` `[Inferred]`
- **Long tail of single-use tags:** Filter out tags below a minimum threshold or cap the cloud at the top N tags so the cloud stays scannable. `[Inferred]`
- **Selection reset:** When selecting a tag filters the view, show the active tag clearly with a one-click reset/clear control to recover the full collection. `[Original recommendation]`

## 14. Performance and loading behavior
- Precompute tag weights and counts on write or via scheduled cache refresh rather than aggregating across all items on every page view. `[Inferred]`

## 15. Analytics and instrumentation
- Track tag clicks by weight tier to see whether users explore long-tail tags or only click the largest labels. `[Inferred]`

## 16. Security and privacy considerations
- Sanitize user-generated tag strings and exclude private or moderation-flagged tags from public clouds. `[External standard]`

## 17. Anti-patterns and common mistakes
- Using a tag cloud to display a strict top-down hierarchy. `[Source]`
- Rendering a cloud when there are fewer than 10 tags or when all tags have equal weight. `[Source]` `[Inferred]`
- Making tiny low-weight tags unreadable or too small to tap. `[Inferred]`

## 18. Implementation checklist
- [ ] Confirm 10 to 20+ user-generated tags with varied weights. `[Source]`
- [ ] Map tag weights to clear font-size tiers and select an ordering strategy. `[Source]`
- [ ] Link each tag to its matching item listing. `[Source]` `[Inferred]`
- [ ] Provide accessible item counts in link labels for screen readers. `[External standard]`

## 19. Verification and testing criteria
- Verify font sizes accurately reflect tag weights and clicking any tag filters to matching items. `[Source]`
- Verify no tags overlap or overflow on mobile viewports and all tags remain readable. `[Inferred]`

## 20. Examples and industry usage
- The source documents 12 visual examples of tag clouds. `[Source]`

## 21. Related patterns
- [Tagging](tag.md) (underlying keyword assignment pattern) `[Source]`
- [Categorization](categorization.md) (hierarchical alternative) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify a recommended cap on total tags in a cloud or exact min/max font-size ratios. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/TagCloud `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Wikipedia "Tag cloud" (`http://en.wikipedia.org/wiki/Tag_cloud`). `[Source]`
