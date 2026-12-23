# Thumbnail

## 1. Pattern identity
- **Name:** Thumbnail `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Thumbnail `[Source]`
- **Source completeness:** complete (42 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need a fast visual overview of multiple images, videos, or pages without downloading full-size media for every item upfront. `[Source]`

## 3. When to use
- Use when presenting a collection of images, videos, or visual pages to the user. `[Source]`
- Use when loading full-size assets for every item would consume excessive bandwidth and slow down page load. `[Source]`
- Use to enable rapid visual scanning and let users preview an item before choosing to load the full-resolution original. `[Source]`

## 4. When not to use
- Do not use when items are non-visual or cannot be meaningfully distinguished at miniature scale. `[Inferred]`

## 5. Solution overview
Generate and display uniformly sized miniature previews (via resizing and cropping to preserve aspect ratio without distortion) for each visual item. `[Source]` Use consistent square dimensions across adjacent thumbnails, typically 48x48, 64x64, 80x80 (common medium), 96x96, 128x128, 144x144, or 160x160 pixels. `[Source]`

## 6. Rationale and user psychology
Thumbnails let users scan many visual items on a single screen and decide which full-size assets are worth opening, saving both user time and network bandwidth. `[Source]`

## 7. Anatomy and visual structure
- **Thumbnail frame:** Uniformly sized miniature image container (matching width and height across adjacent items). `[Source]`
- **Cropped/resized preview image:** Proportionally scaled and cropped representation of the full image, video frame, or page screenshot. `[Source]`

## 8. Interaction flow and state transitions
1. System renders a grid or list of uniform miniature thumbnails. `[Source]`
2. User visually scans thumbnails to identify items of interest. `[Source]`
3. User clicks a thumbnail to open or download the full-size image, video, or linked page. `[Source]`

## 9. Layout, spacing, and placement
- Keep width and height identical across adjacent thumbnails in a group so rows and grids align cleanly. `[Source]`
- Select from standard sizes (48x48 very small, 64x64 small, 80x80 or 96x96 medium, 128x128 large, 144x144 extra large, 160x160 super large) based on detail needs. `[Source]`

## 10. Copy and microcopy guidelines
- Provide concise, descriptive `alt` text on every thumbnail `<img>` describing the subject rather than "thumbnail". `[External standard]`

## 11. Responsive and mobile adaptation
- Serve `srcset` / high-DPI (`2x`) thumbnail assets so 80x80 or 128x128 thumbnails remain sharp on retina mobile screens without serving full-resolution originals. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Wrap clickable thumbnails in semantic `<a>` or `<button>` elements with meaningful `alt` text (or `aria-label` when paired with an adjacent text link to avoid duplicate tab stops). `[External standard]`
- **Keyboard & focus applicability:** Thumbnails themselves are visual previews; when interactive, make the wrapping link/button a single focusable control with a visible focus ring and restore focus to that thumbnail if a preview lightbox closes. `[External standard]`

## 13. Edge cases and error handling
- **Non-square originals:** Crop proportionally (`object-fit: cover` or server-side smart crop) rather than stretching or squashing the image. `[Source]` `[Inferred]`
- **Broken image URL:** Render a uniform placeholder at the exact thumbnail dimensions so the grid layout does not shift. `[Inferred]`
- **Preview dismissal:** When clicking a thumbnail opens an expanded preview or lightbox, provide immediate `Escape`/Close cancellation returning to the exact scroll and focus position. `[External standard]` `[Original recommendation]`

## 14. Performance and loading behavior
- Generate actual resized thumbnail files (WebP/AVIF/JPEG) rather than scaling down multi-megabyte full images via CSS, and use `loading="lazy"` for off-screen thumbnails. `[Source]` `[Inferred]`

## 15. Analytics and instrumentation
- Track thumbnail click-through rate and image load errors to catch broken media pipelines. `[Inferred]`

## 16. Security and privacy considerations
- Strip sensitive EXIF metadata (such as GPS coordinates) when generating server-side thumbnails from user uploads, and validate image MIME types. `[External standard]`

## 17. Anti-patterns and common mistakes
- Serving full-resolution images shrunk only with CSS width/height (defeats bandwidth savings). `[Source]` `[Inferred]`
- Stretching/distorting aspect ratios instead of resizing and cropping proportionally. `[Source]`
- Mixing inconsistent thumbnail dimensions within the same adjacent row or grid. `[Source]`

## 18. Implementation checklist
- [ ] Generate resized, proportionally cropped thumbnail assets (never CSS-shrunk originals). `[Source]` `[Inferred]`
- [ ] Enforce identical dimensions across adjacent thumbnails (e.g., 80x80 or 128x128). `[Source]`
- [ ] Add explicit `width`, `height`, `alt`, and `loading="lazy"` attributes. `[External standard]` `[Inferred]`

## 19. Verification and testing criteria
- Verify adjacent thumbnails share exact rendered dimensions with zero aspect-ratio distortion. `[Source]`
- Verify network payload serves miniature thumbnail files rather than full-size originals. `[Source]`

## 20. Examples and industry usage
- The source documents 42 visual examples of thumbnails across media galleries, video platforms, and e-commerce grids. `[Source]`

## 21. Related patterns
- [Carousel](carousel.md) (horizontal cyclic viewer built from thumbnails) `[Source]`
- [Gallery](gallery.md) (grid display of thumbnails) `[Inferred]`
- [Image Zoom](imagezoom.md) (detail inspection after clicking a thumbnail) `[Inferred]`
- [Article List](articlelist.md) (editorial teasers using thumbnails) `[Inferred]`
- [Cards](cards.md) (content containers using thumbnails) `[Inferred]`

## 22. Open questions and gaps
- The source lists square pixel sizes (48x48 to 160x160) but does not cover 16:9 video thumbnails or retina (`2x`) asset scaling. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Thumbnail `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
