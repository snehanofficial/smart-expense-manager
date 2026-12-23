# Cards

## 1. Pattern identity
- **Name:** Cards `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/cards `[Source]`
- **Source completeness:** complete (11 screenshots noted on source page) `[Source]`

## 2. Problem summary
Users need to browse and scan collections of heterogeneous items whose media types, lengths, and available actions vary. `[Source]`

## 3. When to use
- Use to display heterogeneous collections mixing media types (images, video, text) with variable-length captions or interactive actions. `[Source]`
- Use when users are browsing/discovering rather than searching for a specific item or doing direct side-by-side comparison. `[Source]`
- Use for event streams, discovery feeds, workflow task boards (e.g., Kanban), or dashboards grouping one coherent concept per card. `[Source]`

## 4. When not to use
- Do not use for homogeneous lists of similar products where users need fast tabular comparison or compact scanning (use a list or table). `[Source]`
- Do not use for pure image galleries where card borders/chrome distract from scanning (use a grid). `[Source]`
- Do not use when content must be read in a strict ranked order, because card grids deemphasize linear hierarchy. `[Source]`

## 5. Solution overview
Group each single-subject item into a uniform, bounded rectangular container (typically containing an image, title, brief summary, and action/link) that serves as a digestible entry point to full details. `[Source]` Keep scrolling single-axis (either vertical or horizontal), truncate overflow until expanded, make the entire card clickable, and use generous whitespace, rounded corners, and subtle elevation to avoid visual overload. `[Source]`

## 6. Rationale and user psychology
Cards borrow the familiar physical metaphor of business cards, sticky notes, and trading cards, making items intuitive to scan, chunk, share, and manipulate (flip, stack, expand, sort). `[Source]` Rectangular cards also adapt cleanly across responsive viewports. `[Source]`

## 7. Anatomy and visual structure
- **Container:** Rounded-corner rectangle with subtle drop shadow or border signaling a self-contained, clickable unit. `[Source]`
- **Visual media:** Prominent thumbnail or hero image drawing user attention. `[Source]`
- **Primary title:** Visually emphasized heading at the top of the text hierarchy. `[Source]`
- **Short summary:** Essential, length-capped description (truncated if overflowing). `[Source]`
- **Actions / CTA:** Entry point link or focused actions related to that single subject. `[Source]`

## 8. Interaction flow and state transitions
1. User scans a grid or stream of cards separated by generous whitespace. `[Source]`
2. Hovering over a card provides subtle visual feedback (elevation or animation) indicating clickability. `[Source]`
3. Clicking anywhere on the card navigates to the full detail view (or expands/flips the card if inline manipulation is supported). `[Source]`

## 9. Layout, spacing, and placement
- Follow the "one card, one concept" rule. `[Source]`
- Scroll card collections in one direction only (horizontally or vertically). `[Source]`
- Surround each card with generous whitespace so users can visually reset between items and avoid grid clutter on large screens. `[Source]`
- Use dividers sparingly inside cards to separate distinct content zones. `[Source]`

## 10. Copy and microcopy guidelines
- Limit text strictly to essential summary details; use clean, readable sans-serif typography and clear typographic hierarchy between title and body. `[Source]`

## 11. Responsive and mobile adaptation
- Reflow card grids across breakpoints (from multi-column desktop grids to single-column mobile stacks) while keeping the full card surface tappable per Fitts's Law. `[Source]`

## 12. Accessibility and keyboard navigation
- Make the entire card clickable without wrapping multiple headings/buttons in a single giant `<a>` tag: link the card's primary heading with a CSS stretched-link overlay (`::after`), and keep secondary action buttons above it via `z-index`. `[External standard]`
- Ensure keyboard focus outlines are clearly visible on the card and any inner interactive controls. `[External standard]`

## 13. Edge cases and error handling
- **Variable content length:** Truncate overflowing summary text cleanly rather than allowing internal scrollbars inside a card; optionally allow explicit expansion. `[Source]`
- **Missing images:** Provide a consistent placeholder or balanced text-only card variant so grid alignment does not collapse. `[Inferred]`

## 14. Performance and loading behavior
- Lazy-load card images below the fold and enforce fixed aspect ratios to prevent Cumulative Layout Shift (CLS). `[Inferred]`

## 15. Analytics and instrumentation
- Track card click-throughs and secondary CTA clicks separately to verify whether users engage with the whole card or specific quick actions. `[Inferred]`

## 16. Security and privacy considerations
- Sanitize user-generated card titles, summaries, and image URLs before rendering. `[External standard]`

## 17. Anti-patterns and common mistakes
- Overloading cards with too much text or too many actions, breaking the concise card metaphor. `[Source]`
- Making only a small "Read more" link clickable instead of the whole card. `[Source]`
- Packing cards tightly with insufficient whitespace, causing visual overload on large viewports. `[Source]`
- Using cards for strict-order rankings or homogeneous product comparison tables. `[Source]`

## 18. Implementation checklist
- [ ] Enforce "one card, one concept" with capped summary length. `[Source]`
- [ ] Establish clear internal hierarchy (image, primary title, summary, CTA). `[Source]`
- [ ] Make the entire card clickable (using accessible stretched-link pattern). `[Source]` `[External standard]`
- [ ] Add generous whitespace, rounded corners, subtle shadow, and hover feedback. `[Source]`
- [ ] Scroll collections along a single axis only. `[Source]`

## 19. Verification and testing criteria
- Verify clicking anywhere on the card navigates to the detail view while secondary buttons still trigger independently. `[Source]` `[External standard]`
- Verify overflowing text truncates without creating nested scrollbars inside cards. `[Source]`
- Verify responsive reflow across mobile, tablet, and desktop without visual clutter. `[Source]` `[Inferred]`

## 20. Examples and industry usage
- The source documents 11 visual examples and cites Facebook (news feed), Dribbble (discovery), Trello (workflow boards), and dashboards. `[Source]`

## 21. Related patterns
- [Article List](articlelist.md) (editorial list alternative better suited to linear scanning) `[Inferred]`
- [Thumbnail](thumbnail.md) (preview images commonly embedded in cards) `[Inferred]`
- [Gallery](gallery.md) (grid alternative for homogeneous image collections) `[Source]` `[Inferred]`
- [Dashboard](dashboard.md) (container layout frequently composed of cards) `[Source]`

## 22. Open questions and gaps
- The source does not specify exact character limits or recommended maximum card counts per viewport. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/cards `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - "Why Cards are the future of the web" by Paul Adams (`https://blog.intercom.io/why-cards-are-the-future-of-the-web/`). `[Source]`
  - "Cards - Components" from Google Material Design (`https://www.google.com/design/spec/components/cards.html`). `[Source]`
  - "Play Your Cards Right: Exploring the Cards Trend in Web Design" at awwwards.com (`http://www.awwwards.com/play-your-cards-right-exploring-the-cards-trend-in-web-design.html`). `[Source]`
  - "Designing card-based user interfaces" by Nick Babich (`https://www.smashingmagazine.com/2016/10/designing-card-based-user-interfaces/`). `[Source]`
  - "Best practices for cards" by Nick Babich (`https://uxplanet.org/best-practices-for-cards-fa45e3ad94dd`). `[Source]`
  - "Cards: UI-Component Definition" by Page Laubheimer (`https://www.nngroup.com/articles/cards-component/`). `[Source]`
  - "The Complete Guide to an Effective Card-Style Interface Design" by Carrie Cousins (`https://designshack.net/articles/layouts/the-complete-guide-to-an-effective-card-style-interface-design/`). `[Source]`
  - "Twitter, canvases and cards" by Benedict Evans (`http://ben-evans.com/benedictevans/2013/6/18/canvases`). `[Source]`
