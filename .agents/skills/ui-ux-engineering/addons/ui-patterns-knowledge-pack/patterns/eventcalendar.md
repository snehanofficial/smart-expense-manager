# Event Calendar

## 1. Pattern identity
- **Name:** Event Calendar `[Source]`
- **Also known as:** Upcoming Events, Schedule, Itiniary (source spelling) `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/EventCalendar `[Source]`
- **Source completeness:** complete (34 screenshots noted on source page; `Discussion` section key is empty in raw JSON while `Buckets of time` and `Common pitfalls of event calendar design` appear as top-level sections) `[Source]`

## 2. Problem summary
Users need to discover time-bound events within a specific timeframe using a concise visual model that abstracts dates and times. `[Source]`

## 3. When to use
- Use when users navigate items anchored to a specific date, time, or period. `[Source]`

## 4. When not to use
- Do not use if the site's content is not inherently tied to a date or timestamp. `[Source]`
- Do not rely solely on a boxed month-grid calendar when there are only 1 to 2 events per month (a simple list or year/no-time navigation works better). `[Source]`

## 5. Solution overview
Group events into human-friendly time buckets ("tonight", "this weekend", "next week", "next month") rather than forcing users to think in raw calendar grids. `[Source]` Show richer detail (such as start times) for imminent events and prioritize scannability and filtering (by category, venue, genre, date range, or rating) for further-out events; pair a month-table picker with a scannable text list only when event density justifies it. `[Source]`

## 6. Rationale and user psychology
People think in natural time buckets ("tonight", "this weekend", "next week") rather than raw dates, and they browse with different intent depending on proximity: scanning broadly for future dates while checking exact start times and venues for imminent events. `[Source]` Time-based items naturally support grouping, filtering, and sorting. `[Source]`

## 7. Anatomy and visual structure
Essential event item details: `[Source]`
- **Event title:** Clear, scannable heading. `[Source]`
- **Date and start time:** Always include start time (critical when recurring classes or events share titles). `[Source]`
- **Location / venue:** Physical or virtual venue details. `[Source]`
- **Organizer:** Host or presenter. `[Source]`
- **Description & domain metadata:** Summary plus context-critical details (e.g., ticket price/availability for concerts; room/track/duration for conferences). `[Source]`
Navigation & filtering controls: `[Source]`
- **Time-bucket groupings** and/or **month-table navigator** (when dense). `[Source]`
- **Filters:** Category, genre, venue, date window, and visual highlights (ratings, attendance counts, or user-saved/attending markers). `[Source]`

## 8. Interaction flow and state transitions
1. User opens the event calendar organized by near-term time buckets or selects a date range. `[Source]`
2. User filters events by interest (e.g., genre, venue, or "next weekend"). `[Source]`
3. User scans highlighted or high-rated events and clicks an event to view full details or RSVP. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Divide long lists into time buckets or categories rather than an ungrouped endless scroll. `[Source]`
- List all user-relevant events together in one unified stream rather than splitting them by internal business rules (such as separating sponsored vs. user-submitted events). `[Source]`
- Highlight major or already-saved/attending events via typography, background shading, or social metrics (ratings, attendance count). `[Source]`

## 10. Copy and microcopy guidelines
- Label groups with natural time buckets ("Tonight", "This weekend", "Next week", "Next month") and format start times consistently. `[Source]`

## 11. Responsive and mobile adaptation
- Prefer scannable vertical time-bucket lists over cramped 7-column month grids on mobile screens. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Use semantic headings for time buckets, `<time datetime="...">` for dates/times, and accessible filter controls; if rendering a month grid, support arrow-key grid navigation or standard button links per day. `[External standard]`
- **Focus management:** Use roving `tabindex` (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` across dates, `PageUp`/`PageDown` across months) so keyboard users don't have to Tab through 31 individual day cells, and restore focus to the selected date cell when closing an event popover. `[External standard]`

## 13. Edge cases and error handling
- **Sparse calendars:** Avoid an empty-looking month grid when there are only 1 to 2 events per month; fall back to a compact upcoming list. `[Source]`
- **Timezones:** Display timezone abbreviations or convert to the user's local timezone for virtual/cross-region events. `[Inferred]`

## 14. Performance and loading behavior
- Fetch events within the active date window or bucket rather than loading an entire year of event payloads upfront. `[Inferred]`

## 15. Analytics and instrumentation
- Track filter usage (date bucket, venue, category) and event click-throughs to see which time horizons users browse most. `[Inferred]`

## 16. Security and privacy considerations
- Sanitize user-submitted event titles, descriptions, and venue links; omit private/invite-only events from public queries. `[External standard]`

## 17. Anti-patterns and common mistakes
- Defaulting to an Outlook/iCal-style boxed month grid when the goal is event discovery rather than daily personal scheduling. `[Source]`
- Omitting start times from event listings. `[Source]`
- Omitting critical decision metadata such as venue or ticket info. `[Source]`
- Presenting huge, ungrouped, unscannable event lists with no filtering options. `[Source]`
- Splitting events by internal organizational abstractions (e.g., sponsored vs. community) instead of user goals. `[Source]`

## 18. Implementation checklist
- [ ] Group events into meaningful time buckets ("tonight", "next week", "next month"). `[Source]`
- [ ] Always display title, date, start time, location, organizer, and description. `[Source]`
- [ ] Provide filtering by date window, category, and venue. `[Source]`
- [ ] Use a month-table picker only when event density is high enough to be useful. `[Source]`
- [ ] Highlight featured or attending events without splitting lists by internal business groupings. `[Source]`

## 19. Verification and testing criteria
- Verify every event displays a start time, date, location, and title. `[Source]`
- Verify filters narrow the displayed list accurately and sparse months do not render empty grids. `[Source]`

## 20. Examples and industry usage
- The source documents 34 visual examples, including `live.cnn.com` for scannable start times. `[Source]`

## 21. Related patterns
- [Archive](archive.md) (chronological organization of past items) `[Inferred]`
- [Article List](articlelist.md) (editorial list pattern with similar scannability rules) `[Inferred]`
- [Calendar Picker](calendarpicker.md) (date input control rather than event discovery) `[Inferred]`

## 22. Open questions and gaps
- The source leaves `Discussion` empty (moving content into `Buckets of time` and `Common pitfalls`) and does not cover timezone conversion or recurring-event series collapsing. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/EventCalendar `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: None. `[Source]`
