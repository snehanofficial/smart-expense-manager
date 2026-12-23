# Article List

## 1. Pattern identity
- **Name:** Article List `[Source]`
- **Also known as:** Media list `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/ArticleList `[Source]`
- **Source completeness:** complete (92 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need scannable editorial guidance to discover stories of interest, which structural hierarchy navigation alone cannot provide. `[Source]`

## 3. When to use
- Use to guide users toward editorial or story-driven content that appeals to their interests. `[Source]`
- Use for temporal or seasonal content streams such as news articles or timely features. `[Source]`

## 4. When not to use
- Do not use when the underlying content is not suited to presentation as a story or editorial teaser. `[Source]`

## 5. Solution overview
Present a clean, scannable list of article teasers stripped of unnecessary visual ornaments. `[Source]` Always include an article title, short description, publication date, and expectation-setting call to action; selectively include context-appropriate metadata (category labels, thumbnail, author for opinion pieces, comment count when active, related sub-stories, and featured highlights), and make the entire teaser clickable. `[Source]`

## 6. Rationale and user psychology
On editorial sites, the article teaser is the primary driver of continued browsing. `[Source]` Scannable lists let users spot appealing stories effortlessly, while meaningful grouping (by date, category, tag, or alphabet) avoids the artificial interruptions and meaningless page numbers of [Pagination](pagination.md). `[Source]`

## 7. Anatomy and visual structure
Core elements (always important): `[Source]`
- **Headline / Title:** Visually dominant heading for rapid scanning. `[Source]`
- **Short description:** Brief summary or lead paragraph. `[Source]`
- **Publication date:** Temporal context. `[Source]`
- **Call to action:** Specific action label (e.g., "Read more", "Watch the video"). `[Source]`
Context-dependent elements: `[Source]`
- **Category label:** Sets context when titles are ambiguous. `[Source]`
- **Thumbnail image / play overlay:** Visual hook (and play icon for video stories). `[Source]`
- **Author:** Included for opinionated or editorial pieces. `[Source]`
- **Comment count / Picture count:** Social proof when comment activity is high, or gallery count. `[Source]`
- **Related articles:** Sub-links to follow-up coverage on the same story. `[Source]`

## 8. Interaction flow and state transitions
1. User scans headlines, category labels, and thumbnails down the list. `[Source]`
2. Highlighted/featured items or active comment counts draw attention to high-interest stories. `[Source]`
3. User clicks anywhere on the teaser (title, image, description, or CTA) to open the full article or media item. `[Source]`

## 9. Layout, spacing, and placement
- Maintain strong visual contrast between the headline and subheading/description so scanning is effortless. `[Source]`
- Highlight featured stories using prominent placement (top with larger thumbnail), distinct background color, or a bright label. `[Source]`
- Prefer longer, meaningfully grouped scannable lists (by week, month, category, or tag) over arbitrary numeric pagination. `[Source]`

## 10. Copy and microcopy guidelines
- Replace generic "Click here" links with expectation-setting CTAs such as "Read more", "Continue reading", or "Watch the video". `[Source]`
- Add category labels when headlines alone could be misinterpreted. `[Source]`

## 11. Responsive and mobile adaptation
- Stack thumbnail and text cleanly on narrow screens while preserving the full-teaser click/tap target and clear headline-to-body hierarchy. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Avoid wrapping an entire multi-element teaser in nested `<a>` tags; instead, place a single primary `<a>` on the headline and use CSS stretched-link positioning (or card click handler with accessible link) so screen readers do not read the whole summary as one giant link. `[External standard]`
- **Keyboard & focus:** Ensure article headline links are the single primary tab stop per item (avoiding duplicate focus stops for thumbnail + headline + Read more) with clear focus indicators. `[External standard]`

## 13. Edge cases and error handling
- **Zero-comment articles:** Omit the comment count indicator when articles have few or no comments, because showing "0 comments" signals an unengaged site. `[Source]`
- **Mixed content types:** Distinguish galleries, videos, blog posts, and events with clear labels or format-specific teasers. `[Source]`

## 14. Performance and loading behavior
- Lazy-load below-the-fold article [Thumbnail](thumbnail.md) images and reserve aspect-ratio dimensions to prevent layout shift. `[Inferred]`

## 15. Analytics and instrumentation
- Track click-through rate by list position, featured highlight status, and teaser format (with/without thumbnail or comment count). `[Inferred]`

## 16. Security and privacy considerations
- Sanitize any user-submitted author names or excerpt text rendered in article teasers to prevent XSS. `[External standard]`

## 17. Anti-patterns and common mistakes
- Over-designing teasers with decorative ornaments that impede fast scanning. `[Source]`
- Insufficient visual hierarchy between headline and subheading. `[Source]`
- Making only the title or "Read more" clickable while leaving the image and description unlinked. `[Source]`
- Displaying comment counts when comment volume is zero or very low. `[Source]`
- Using vague "Click here" CTAs that fail to set expectations. `[Source]`

## 18. Implementation checklist
- [ ] Include title, short description, publication date, and specific CTA. `[Source]`
- [ ] Establish clear typographic hierarchy between headline and subheading. `[Source]`
- [ ] Make the entire teaser clickable. `[Source]`
- [ ] Include category labels, author, thumbnails, and comment count only when contextually valuable. `[Source]`
- [ ] Group long lists meaningfully rather than relying on abstract page numbers. `[Source]`

## 19. Verification and testing criteria
- Verify clicking the image, title, summary, or CTA navigates to the target article. `[Source]`
- Verify zero-comment items do not display empty comment counters (if conditional rule is used). `[Source]`
- Verify screen readers announce a clean headline link rather than reading all metadata as a single link label. `[External standard]`

## 20. Examples and industry usage
- The source documents 92 visual examples, including TV2 (main story + 3 related category links), A List Apart (headline + author + custom intro), and CNN (mixed text and video teasers). `[Source]`

## 21. Related patterns
- [Thumbnail](thumbnail.md) (miniature preview images used inside teasers) `[Inferred]`
- [Cards](cards.md) (bounded container pattern for heterogeneous items) `[Inferred]`
- [Pagination](pagination.md) (alternative chunking mechanism critiqued in this pattern) `[Source]`
- [Categorization](categorization.md) (category labels that clarify teaser context) `[Inferred]`
- [Archive](archive.md) (chronological organization of older articles) `[Inferred]`

## 22. Open questions and gaps
- The source does not define exact character limits for descriptions or accessible markup for full-teaser clickability. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/ArticleList `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Wikipedia "Affordance" (`http://en.wikipedia.org/wiki/Affordance`). `[Source]`
