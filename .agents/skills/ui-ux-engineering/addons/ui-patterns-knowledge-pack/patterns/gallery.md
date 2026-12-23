# Gallery

## 1. Pattern identity

- **Name**: Gallery
- **Also known as**: Slideshow
- **Type**: UI Interaction Pattern
- **Category**: Dealing with data
- **Subcategory**: Images
- **Canonical URL**: https://ui-patterns.com/patterns/Gallery
- **Source completeness**: complete

## 2. Problem it addresses

Users need to browse a collection of high-quality images one by one while maximizing screen space for each image [Source].

## 3. Primary user goal

Inspect high-resolution images sequentially, understand their position within the collection, and move smoothly between items [Source].

## 4. Underlying interaction model

Single-focus sequential media viewer: one primary image is displayed at a time, paired with position context (such as "2 / 18") and multiple navigation controls (previous/next, thumbnails, numbers, or keyboard arrows) [Source].

## 5. How the pattern works

1. Display one high-resolution image at a time with position context (for example, "Image 2 out of 18" or "2/18") [Source].
2. Provide navigation controls tailored to different browsing styles: previous/next buttons, thumbnail strips or grids, numbered tabs, caption links, or clicking the image itself (to advance or zoom) [Source].
3. Support left/right keyboard arrow navigation [Source].
4. Update only the image, position indicator, caption, and related metadata via client-side scripting rather than reloading the entire page [Source].
5. Optionally support automatic timed playback with a pause control [Source].

## 6. When to use it

- Use when users need to browse a sequence of images one at a time [Source].
- Use when you want a clear sense of beginning and end [Source].
- Use when you want to dedicate maximum screen real estate to high-resolution images [Source].

## 7. When not to use it

- Do not use when the goal is to give users a quick overview of many images simultaneously [Source].

## 8. Conditions and prerequisites

- A curated set of high-resolution images with optional captions and thumbnails [Source].

## 9. Common variations

- Manual gallery with previous/next buttons and a thumbnail strip or grid [Source].
- Auto-advancing slideshow with pause/resume controls [Source].
- Click-to-zoom or click-to-advance primary image behavior [Source].

## 10. Alternative patterns

- [Slideshow](slideshow.md) when the focus is auto-rotating featured stories with callout buttons rather than user-driven image inspection [Source, Inferred].
- [Carousel](carousel.md) for horizontally scrolling a strip of multiple visible cards or thumbnails [Inferred].
- [Thumbnail](thumbnail.md) grid when users need an overview of all images at once [Inferred].

## 11. Benefits

- Reserves maximum viewport area for high-resolution image detail [Source].
- Client-side updates deliver fast, smooth transitions without full-page reloads [Source].
- Thumbnails and position numbers keep users oriented and encourage exploration [Source].

## 12. Drawbacks and trade-offs

- Viewing one image at a time hides the rest of the collection unless thumbnails are provided [Source].
- Client-side transitions reduce separate page loads, which historically mattered for ad-impression-driven media sites [Source].

## 13. User expectations

Users expect instant previous/next switching, keyboard arrow support, clear position indicators, and predictable behavior when clicking the main image [Source, Inferred].

## 14. Cognitive considerations

Position indicators ("2 of 18") and highlighted thumbnails orient users in the sequence and reduce disorientation [Source].

## 15. Relevant interaction states

- Active image displayed (first, middle, last boundary states) [Source, Inferred].
- Loading next high-resolution image [Inferred].
- Auto-play active / paused (when slideshow mode is supported) [Source].

## 16. Accessibility considerations

- Provide descriptive `alt` text for every image [External standard].
- Support keyboard navigation (Left/Right arrows, Tab to controls) and announce slide changes politely if auto-advancing [External standard].
- Always provide a visible pause button if images auto-advance [Source, External standard].

## 17. Responsive considerations

- Support touch swipe gestures on mobile and scale the image container cleanly to viewport aspect ratios [Inferred].

## 18. Content and information requirements

- High-resolution image, thumbnail (if used), position counter, and optional caption [Source].

## 19. Typical implementation concerns

- Preloading adjacent (next/previous) images so transitions feel instant without downloading the entire collection upfront [Inferred].
### Verification criteria
- Verify Previous/Next/thumbnail controls work via keyboard (`Tab`, `Enter`/`Space`, optional arrows), images have meaningful `alt` text and explicit aspect ratios (preventing CLS), and full-screen/lightbox modes trap and restore focus cleanly. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Reloading the entire page on every image step when client-side updates would be faster and smoother [Source].
- Omitting position context or thumbnails, leaving users unsure how many images remain [Source].

## 21. Related patterns

- [Slideshow](slideshow.md)
- [Image Zoom](imagezoom.md)
- [Carousel](carousel.md)
- [Thumbnail](thumbnail.md)

## 22. Ethical considerations

Not stated in source. Attribute creators/photographers accurately where applicable and avoid misleading cropped previews for product/editorial media. `[Original recommendation]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Gallery
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "Slideshows In Web Design: When And How To Use Them" by Matt Cronin at smashingmagazine.com.
