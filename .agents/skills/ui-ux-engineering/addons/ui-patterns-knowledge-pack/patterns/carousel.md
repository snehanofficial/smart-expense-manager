# Carousel

## 1. Pattern identity
- **Name:** Carousel `[Source]`
- **Also known as:** Slideshow `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Carousel `[Source]`
- **Source completeness:** complete (27 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need to browse a large set of visual items and optionally select one when there is not enough screen space to display all items at once. `[Source]`

## 3. When to use
- Use when displaying a large set of items while keeping the user's focus on a small subset at a time. `[Source]`
- Use when you want to signal that additional items exist beyond what is currently visible. `[Source]`
- Use when screen space is too limited to show the full collection simultaneously. `[Source]`
- Use for highly visual items such as movie posters, album covers, or product photos. `[Source]`

## 4. When not to use
- Do not use for non-visual items such as text article links or PDF documents. `[Source]`
- Do not use when the linked content cannot be immediately recognized from its image alone. `[Source]`

## 5. Solution overview
Display 3 to 8 visual items (each with a [Thumbnail](thumbnail.md) image or represented solely by an image) along a horizontal track, paired with directional arrow controls (left/right or up/down) that animate the next subset into view in a continuous circular loop. `[Source]`

## 6. Rationale and user psychology
A carousel conserves screen space by showing only a cyclic slice of a larger collection. `[Source]` Visible directional controls tease unseen content, tapping into users' curiosity and desire for completeness so they continue browsing, while circular wrapping seamlessly loops back to the start. `[Source]`

## 7. Anatomy and visual structure
- **Horizontal item track:** Viewport displaying 3 to 8 visual thumbnail items at once. `[Source]`
- **Directional controls:** Previous/next arrow buttons (left/right or up/down) flanking the track. `[Source]`
- **Item tile:** Thumbnail image (with optional concise title) acting as a selectable link. `[Source]`

## 8. Interaction flow and state transitions
1. Carousel renders the initial 3 to 8 items with directional controls visible. `[Source]`
2. User clicks the next or previous arrow control. `[Source]`
3. Track loads/animates the next subset into view; reaching the end wraps circularly back to the beginning. `[Source]`
4. User clicks any visible item to open or select it. `[Source]`

## 9. Layout, spacing, and placement
- Arrange items on a single horizontal line showing 3 to 8 items per view, with clear previous/next controls. `[Source]`

## 10. Copy and microcopy guidelines
- Keep text minimal or rely on immediately recognizable imagery; provide descriptive `alt` text for every thumbnail and clear `aria-label`s on arrow buttons ("Previous items", "Next items"). `[Source]` `[External standard]`

## 11. Responsive and mobile adaptation
- Reduce visible items per view on smaller screens (for example, 1 to 2 items with a peeking next card) and support horizontal touch swipe gestures alongside visible buttons. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Wrap in `<section role="region" aria-roledescription="carousel" aria-label="...">`. `[External standard]`
- Support keyboard activation on previous/next buttons and `Left`/`Right` arrow keys; avoid auto-rotating carousels, or provide an explicit pause button if auto-advance is used. `[External standard]`
- Respect `prefers-reduced-motion: reduce` by replacing sliding animations with instant swaps. `[External standard]`
- **Focus management:** Keep Previous/Next/Pause controls in predictable Tab order, make off-screen inactive slides `inert` or `aria-hidden` with `tabindex="-1"` so keyboard users don't tab into invisible slides, and never steal focus on slide advance. `[External standard]`

## 13. Edge cases and error handling
- **Fewer items than viewport capacity:** Hide or disable directional arrows and circular wrapping when all items fit in a single view. `[Inferred]`

## 14. Performance and loading behavior
- Preload only the immediately adjacent off-screen thumbnails and lazy-load distant slides to keep initial page load fast. `[Inferred]`

## 15. Analytics and instrumentation
- Track next/previous control clicks and item clicks by slide position to measure drop-off beyond the first view. `[Inferred]`

## 16. Security and privacy considerations
- Validate image URLs and sanitize any item captions rendered inside carousel tiles. `[External standard]`

## 17. Anti-patterns and common mistakes
- Putting text-heavy links or unrecognizable abstract icons into a carousel. `[Source]`
- Hiding directional controls so users do not realize more items exist. `[Source]` `[Inferred]`
- Auto-advancing slides rapidly without a pause control. `[External standard]`

## 18. Implementation checklist
- [ ] Confirm items are highly visual and recognizable by image alone. `[Source]`
- [ ] Display 3 to 8 thumbnail items per desktop view on a horizontal track. `[Source]`
- [ ] Provide clear directional arrow controls with circular wrapping. `[Source]`
- [ ] Implement touch swipe, keyboard controls, and `prefers-reduced-motion` support. `[Inferred]` `[External standard]`

## 19. Verification and testing criteria
- Verify clicking next/previous arrows animates smoothly to adjacent items and wraps circularly at boundaries. `[Source]`
- Verify keyboard-only and touch users can advance slides and activate items. `[External standard]`

## 20. Examples and industry usage
- The source documents 27 visual examples of carousels (movie posters, album covers, product shelves). `[Source]`

## 21. Related patterns
- [Thumbnail](thumbnail.md) (miniature images displayed inside carousel slots) `[Source]`
- [Slideshow](slideshow.md) (single-item sequential media viewer) `[Inferred]`
- [Gallery](gallery.md) (multi-row grid alternative when space allows) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify pagination dots, auto-advance behavior, or mobile touch-swipe mechanics. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Carousel `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
