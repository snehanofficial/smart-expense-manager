# Calendar Picker

## 1. Pattern identity

- **Name:** Calendar Picker `[Source]`
- **Also known as:** Date picker, Date selector `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/CalendarPicker `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users need to select a single date or a date range quickly and accurately to submit forms or filter/sort data. `[Source]`

## 3. When to use

- Use when picking dates near the present (scheduling, bookings, filters) where seeing days of the week and relative calendar structure helps. `[Source]`
- Use alongside a direct text input so users can choose whichever input method fits their device and preference. `[Source]`

## 4. When not to use

- Do not use as the only input method when users prefer typing dates directly. `[Source]`
- Do not use for distant historical dates such as birthdates (18-70+ years ago), where scrolling through months/years is tedious compared to typing or dropdowns. `[Source]`

## 5. Solution mechanics

1. Trigger the calendar popover via clicking a date input, a calendar icon button next to the input, or a date-selection link. `[Source]`
2. Display a month grid (or 2-3 adjacent months for range selection) with navigation controls for previous/next month, previous/next year, "Today", and Close. `[Source]`
3. Render complete weeks (including greyed-out trailing/leading days from adjacent months, keeping them selectable). `[Source]`
4. Disable non-allowed dates (such as past dates, weekends, or non-banking days) when domain rules restrict selection. `[Source]`
5. For date ranges, automatically constrain or update the end date if the user sets a start date later than the current end date. `[Source]`
6. Pair with [Good Defaults](gooddefaults.md) (such as today, or +30 minutes for transit planners) and [Forgiving Format](forgivingformat.md) / [Structured Format](structuredformat.md) for direct text entry. `[Source]`

## 6. Rationale and user psychology

The month-grid calendar is a universal mental model that makes weekday alignment and date spans immediately obvious. `[Source]` Supporting both visual picking and direct text entry avoids forcing users to switch between mouse and keyboard. `[Source]`

## 7. Interaction states and lifecycle

- **Closed:** Text input (with format hint) + calendar trigger button. `[Source]`
- **Open:** Popover month grid with current focus/selected date highlighted and "Today" marked. `[Source]`
- **Range Selecting:** Start date anchored, hover/focus previews range span, second click commits end date. `[Inferred]`
- **Disabled dates:** Visually muted and non-interactive (`aria-disabled="true"`). `[Source]` `[External standard]`

## 8. Layout, hierarchy, and visual cues

- Make date cells large enough to click/tap comfortably. `[Source]`
- Adapt week start day (Sunday vs Monday) and optional ISO week numbers (common in Germany/Scandinavia) to the user's locale. `[Source]`

## 9. Copy and microcopy guidance

- Provide explicit accessible labels on month/year navigation arrows ("Previous month", "Next month") and include the full date in day cell labels ("Monday, December 1, 2026"). `[External standard]`

## 10. Validation, feedback, and error recovery

- Prevent invalid ranges automatically (end date cannot precede start date). `[Source]`
- If the user types an invalid or out-of-bounds date in the paired text field, show clear inline feedback explaining the valid range or format. `[Inferred]`

## 11. Keyboard and focus behavior

- Follow the WAI-ARIA Date Picker Grid pattern: Arrow keys move day-to-day within the grid, `PageUp`/`PageDown` move by month (with `Shift` for year), `Enter`/`Space` selects the date and closes the popover, and `Escape` closes without changing the value, returning focus to the trigger. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 2.1.1 (Keyboard):** Both the text input and the calendar grid must be fully keyboard-operable. `[External standard]`
- **WCAG 2.2 SC 2.5.8 (Target Size - Minimum):** Ensure day cells and navigation buttons are at least 24x24 CSS px (prefer 44x44 CSS px). `[Source]` `[External standard]`
- **WCAG 2.2 SC 4.1.2 (Name, Role, Value):** Use `role="dialog"` for the popover and `role="grid"` for the calendar table with `aria-selected` on chosen dates. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- On mobile, consider native `<input type="date">` where appropriate, or ensure custom popovers fit comfortably within the viewport with large touch targets. `[Source]` `[Inferred]`

## 14. Performance and perceived latency

- Compute calendar grids client-side with lightweight date math; avoid heavy date-library bundles when native `Intl.DateTimeFormat` suffices. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Re-validate date ranges and business rules (e.g., future-only dates) on the server, since client-side disabled dates can be bypassed. `[Inferred]`

## 16. Edge cases and failure modes

- **Timezones and DST:** Represent calendar-only dates as `YYYY-MM-DD` strings rather than UTC timestamps to avoid off-by-one-day shifts across timezones. `[Inferred]`
- **Locale differences:** Respect locale week-start conventions (Sunday vs Monday) and date formats. `[Source]`

## 17. Anti-patterns and common mistakes

- Using a calendar picker alone for birthdates. `[Source]`
- Blocking direct keyboard typing into the date field. `[Source]`
- Allowing users to select an end date earlier than the start date. `[Source]`

## 18. Implementation notes for agents

- Pair an editable `<input type="text">` (with [Structured Format](structuredformat.md) or [Forgiving Format](forgivingformat.md) parsing) with a `<button>` that opens a `role="dialog"` calendar grid. `[Source]` `[External standard]`
- Keep date values timezone-safe (`YYYY-MM-DD`). `[Inferred]`

## 19. Verification and test checklist

- Verify keyboard navigation across days, months, and Escape-to-close. `[External standard]`
- Verify end-date auto-adjusts or rejects dates before start-date. `[Source]`
- Verify disabled dates cannot be selected via mouse or keyboard. `[Source]` `[External standard]`
- Verify locale week-start day (Monday vs Sunday) renders properly. `[Source]`

## 20. Source examples and evidence

- Source page notes 8 screenshot examples and covers shortcuts, date ranges, defaults, complete weeks, and international week-start/week-number conventions. `[Source]`

## 21. Related patterns

- [Structured Format](structuredformat.md): constrains typed date input when users prefer typing. `[Inferred]`
- [Forgiving Format](forgivingformat.md): parses flexible typed dates like "next Friday". `[Source]`
- [Good Defaults](gooddefaults.md): pre-populates sensible initial dates. `[Source]`

## 22. Open gaps and unknowns

- Specific UIs in the 8 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/CalendarPicker `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
