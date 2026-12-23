# Slideshow

## 1. Pattern identity

- **Name**: Slideshow
- **Also known as**: None stated in source
- **Type**: UI Interaction Pattern
- **Category**: Dealing with data
- **Subcategory**: Images
- **Canonical URL**: https://ui-patterns.com/patterns/Slideshow
- **Source completeness**: complete

## 2. Problem it addresses

Multiple featured stories or media items need to be presented in a compact space as a sequence of still images [Source].

## 3. Primary user goal

Skim through highlighted stories sequentially without scrolling or excessive pointer movement, and act on any story that catches interest [Source].

## 4. Underlying interaction model

Time- or control-driven single-slot rotation: one featured story/image occupies the stage at a time and transitions (slide or fade) to the next, supported by sequence indicators and specific call-to-action buttons [Source].

## 5. How the pattern works

1. Display one featured image story at a time, transitioning between slides via a natural slide or fade effect [Source].
2. Indicate total slides and current position using numbers (when exact count matters), bullets (when count is secondary), or thumbnails (when encouraging non-sequential jumps) [Source].
3. Include specific, action-oriented callout buttons (such as "Support", "Donate", "Buy", or "Watch video") rather than generic "Read more" labels [Source].
4. Optionally hide previous/next arrows until hover so the initial view stays uncluttered [Source].
5. Choose between full-bleed background images with overlaid text or an image paired with a horizontal/vertical list of story titles when titles are critical [Source].

## 6. When to use it

- Use when you need to capture attention for multiple highlighted stories in minimal screen real estate [Source].
- Use when you want users to skim stories without scrolling or using other input devices [Source].

## 7. When not to use it

- Do not use when users need to see all stories simultaneously [Source].
- Do not use if the content does not represent your site's primary, most important stories [Source].
- Avoid combining slideshows with blinking ads or multiple competing animations that create visual chaos [Source].

## 8. Conditions and prerequisites

- High-priority editorial stories with strong visuals and distinct calls to action [Source].
- Disciplined page layout where the slideshow does not compete with other attention-grabbing elements [Source].

## 9. Common variations

- Full-image background with overlaid text and callout button [Source].
- Image stage paired with a horizontal or vertical tab list of story titles [Source].
- Auto-advancing rotation with hover-revealed previous/next controls [Source].

## 10. Alternative patterns

- [Gallery](gallery.md) for user-paced inspection of high-resolution image collections [Source, Inferred].
- [Carousel](carousel.md) for browsing multiple visible items in a horizontal strip [Inferred].
- [Cards](cards.md) when users should scan all stories simultaneously [Inferred].

## 11. Benefits

- Highlights multiple featured stories within a single viewport slot [Source].
- Focuses user attention on curated content and clear calls to action [Source].

## 12. Drawbacks and trade-offs

- Slideshows steal attention aggressively; overusing them or pairing them with other animations diffuses focus [Source].
- Auto-advancing slides can move away before a user finishes reading [Inferred].

## 13. User expectations

Users expect natural transitions, clear progress indicators, pause control on auto-rotation, and callout buttons that describe the actual destination action [Source, Inferred].

## 14. Cognitive considerations

Too many upfront controls confuse users; revealing secondary navigation on hover reduces initial visual load [Source].

## 15. Relevant interaction states

- Auto-playing / paused (on hover, focus, or explicit toggle) [Inferred].
- Transitioning (slide or fade animation) [Source].
- Active slide indicator (number, bullet, thumbnail, or title tab) [Source].

## 16. Accessibility considerations

- Provide an explicit pause/stop control for any auto-advancing slideshow (WCAG 2.2.2 Pause, Stop, Hide) [External standard].
- Pause rotation on keyboard focus and pointer hover, and ensure `prefers-reduced-motion` disables or softens transitions [External standard].
- Ensure overlaid text on full-bleed images meets contrast requirements [External standard].

## 17. Responsive considerations

- Ensure overlaid text and callout buttons remain legible and do not clip on narrow screens; consider stacking text below the image on mobile [Inferred].

## 18. Content and information requirements

- High-quality image, concise headline/summary, sequence indicator, and specific CTA label [Source].

## 19. Typical implementation concerns

- Timing auto-advance intervals long enough to read, and preloading the next slide image to prevent flicker [Inferred].
### Verification criteria
- Verify auto-advancing slideshows pause on focus/hover and provide an explicit keyboard-accessible Pause/Stop control (`WCAG 2.2 SC 2.2.2`), honor `prefers-reduced-motion`, and never obscure controls over low-contrast imagery. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Using generic "Read more" buttons instead of specific action labels [Source].
- Placing a slideshow alongside blinking banners or competing animations [Source].
- Using a slideshow for low-priority content [Source].

## 21. Related patterns

- [Gallery](gallery.md)
- [Carousel](carousel.md)
- [Cards](cards.md)

## 22. Ethical considerations

Not stated in source. Do not auto-advance critical informational slides too fast to read or disguise promotional ads as editorial progress. `[Original recommendation]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Slideshow
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "Slideshows In Web Design: When And How To Use Them" by Matt Cronin at smashingmagazine.com.
