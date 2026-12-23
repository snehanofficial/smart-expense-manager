# Image Zoom

## 1. Pattern identity

- **Name**: Image Zoom
- **Also known as**: Magnify image
- **Type**: UI Interaction Pattern
- **Category**: Dealing with data
- **Subcategory**: Images
- **Canonical URL**: https://ui-patterns.com/patterns/ImageZoom
- **Source completeness**: complete

## 2. Problem it addresses

Users need to inspect fine details of an image in high resolution without forcing every visitor to download and view oversized full-resolution images upfront [Source].

## 3. Primary user goal

Zoom into a specific area of an image on demand to examine details while preserving overall context [Source].

## 4. Underlying interaction model

On-demand progressive detail loading: a compact preview image loads initially, and user action (clicking or activating zoom on a region) fetches and displays the high-resolution version for that area [Source].

## 5. How the pattern works

1. Display a suitably sized preview image that fits the page layout and loads quickly [Source].
2. Show clear visual or text affordances (such as a magnifying glass icon or "Click to zoom" hint) so users know zoom is available [Source].
3. Wait until the user requests zoom (for example, clicking a spot on the image) before loading the high-resolution asset [Source].
4. Allow zooming into the specific region of interest without forcing the user to lose context of the whole image upfront [Source].

## 6. When to use it

- Use when the default display size lacks enough resolution for users to inspect fine details [Source].
- Use when preloading full-resolution versions of all images wastes bandwidth or slows initial page load disproportionately [Source].
- Use when a full-sized image breaks the layout or prevents users from seeing the overall picture first [Source].

## 7. When not to use it

- Do not use when the standard image already shows all necessary detail clearly [Inferred].
- Do not use if no higher-resolution source asset exists (upscaling blurry images adds no detail) [Inferred].

## 8. Conditions and prerequisites

- Availability of both a lightweight preview image and a genuine high-resolution source image [Source, Inferred].

## 9. Common variations

- Click-to-zoom lightbox or modal overlay [Inferred].
- Hover/click loupe or inline pan-and-zoom viewport [Inferred].

## 10. Alternative patterns

- [Gallery](gallery.md) for stepping sequentially through multiple full-screen images [Inferred].
- [Product page](productpage.md) where image zoom is commonly embedded alongside variant thumbnails [Source, Inferred].

## 11. Benefits

- Saves bandwidth and reduces initial load time by deferring heavy assets until requested [Source].
- Lets users inspect fine details in a chosen region without losing initial overview context [Source].

## 12. Drawbacks and trade-offs

- Bare images without zoom affordances go unnoticed by users [Source].
- Noticeable delay between clicking and seeing the zoomed detail if high-res loading is slow without a loading indicator [Inferred].

## 13. User expectations

Users expect a clear zoom cursor or icon, fast loading feedback, and an obvious way to pan or close/reset the zoomed view [Source, Inferred].

## 14. Cognitive considerations

Showing the full image first establishes spatial context before the user drills into localized details [Source].

## 15. Relevant interaction states

- Default preview (with zoom affordance visible) [Source].
- Loading high-resolution asset [Source, Inferred].
- Zoomed / panning on target coordinates [Source, Inferred].

## 16. Accessibility considerations

- Provide keyboard-accessible zoom/close controls (Enter/Space to open, Escape to close, arrow keys to pan) rather than hover-only triggers [External standard].
- Preserve descriptive `alt` text on both preview and zoomed images [External standard].
- **Focus management:** When zoom opens a modal lightbox, move focus inside, support keyboard pan/zoom (`+`/`-`/arrows) and `Escape` to close, and restore focus to the triggering image button. `[External standard]`

## 17. Responsive considerations

- Support pinch-to-zoom or tap-to-toggle on touch devices instead of relying on desktop hover loupes [Inferred].

## 18. Content and information requirements

- Preview image, high-resolution image, and visible zoom indicator/text [Source].

## 19. Typical implementation concerns

- Lazy-loading the high-resolution image only upon user interaction to avoid wasted bandwidth [Source].
### Verification criteria
- Verify zoom in/out/pan/reset is operable via keyboard and single-pointer buttons (never hover-only), traps/restores focus if opened in a lightbox, and shows loading/error states when fetching high-res assets. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Preloading all high-resolution images on page load, defeating the bandwidth benefit [Source].
- Displaying a bare image with no visual or text cue that zoom is supported [Source].

## 21. Related patterns

- [Gallery](gallery.md)
- [Product page](productpage.md)
- [Thumbnail](thumbnail.md)

## 22. Ethical considerations

Not stated in source. Ensure zoomed high-resolution images accurately match the displayed item rather than misrepresenting product quality or details. `[Original recommendation]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/ImageZoom
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
