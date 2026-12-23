# Sort By Column

## 1. Pattern identity

- **Name**: Sort By Column
- **Also known as**: None stated in source
- **Type**: UI Interaction Pattern
- **Category**: Dealing with data
- **Subcategory**: Tables
- **Canonical URL**: https://ui-patterns.com/patterns/SortByColumn
- **Source completeness**: complete

## 2. Problem it addresses

Users need to reorder table rows by the values in a specific column to locate extremes, group matching values, or compare entries [Source].

## 3. Primary user goal

Reorganize tabular data ascending or descending by a chosen column so relevant rows surface immediately [Source].

## 4. Underlying interaction model

Direct header manipulation: column headers act as interactive triggers that toggle sort order on click and display visual state indicators for the active sort column and direction [Source].

## 5. How the pattern works

1. Make sortable column headers interactive links or buttons [Source].
2. Clicking an unsorted column header sorts the table rows ascending by that column's values [Source].
3. Clicking the same active header again reverses the sort order to descending [Source].
4. Display a directional arrow beside the active column header and adjust its typography (such as color or font weight) to show which column currently controls row order [Source].

## 6. When to use it

- Use when a table has many rows (more than 10) and finding specific rows or relationships is difficult [Source].
- Use when a table is paginated across multiple pages [Source].
- Use when users need to compare values across rows, such as numbers or dates [Source].

## 7. When not to use it

- Do not use when a table has very few rows and is already effortless to scan [Source].

## 8. Conditions and prerequisites

- Column values must have a well-defined, consistent sort order (alphabetic, numeric, chronological) [Inferred].
- For paginated tables, sorting must operate on the full dataset rather than only the currently visible page [Inferred].

## 9. Common variations

- Two-state toggle (ascending, descending) [Source].
- Three-state toggle (ascending, descending, default/unsorted) [Inferred].
- Multi-column secondary sorting (e.g., Shift+click) [Inferred].

## 10. Alternative patterns

- [Table Filter](tablefilter.md) when users want to hide irrelevant categories rather than reorder all rows [Inferred].
- External "Sort by" dropdown menu when headers cannot fit sort controls or when cards replace a table [Inferred].

## 11. Benefits

- Provides a fast, familiar way to organize and compare tabular data, matching established desktop conventions [Source].

## 12. Drawbacks and trade-offs

- Sorting only the current page of a paginated table misleads users; server-side or full-dataset sorting is required [Inferred].
- Unclear sort affordances leave users unaware that headers are clickable [Inferred].

## 13. User expectations

Users expect clicking a column header to sort immediately, clicking again to reverse direction, and an arrow indicator to accurately reflect the current direction [Source, Inferred].

## 14. Cognitive considerations

Supports comparison and outlier detection by placing highest or lowest values at the top without forcing mental arithmetic across unsorted rows [Inferred].

## 15. Relevant interaction states

- Unsorted (interactive header, neutral or subtle dual-arrow hint) [Inferred].
- Sorted ascending (directional arrow, emphasized header weight/color) [Source].
- Sorted descending (reversed arrow, emphasized header weight/color) [Source].
- Loading (if server-side re-query is required) [Inferred].

## 16. Accessibility considerations

- Use native `<button>` elements inside `<th>` headers rather than bare clickable `<th>` or non-semantic links [External standard].
- Expose `aria-sort="ascending" | "descending" | "none"` on the `<th>` element so screen readers announce sort state [External standard].
- **Focus management:** Keep keyboard focus on the activated column header `<button>` after sorting completes so users can toggle ascending/descending without re-tabbing through the table. `[External standard]`

## 17. Responsive considerations

- On narrow viewports where tables switch to stacked card layouts, provide a visible "Sort by" `<select>` or menu since column headers are no longer aligned [Inferred].

## 18. Content and information requirements

- Concise column header labels and unambiguous directional icons [Source, Inferred].

## 19. Typical implementation concerns

- Type-aware comparators (numeric, date, currency, locale-aware strings) so "10" does not sort before "2" [Inferred].
- Stable tie-breaking and preserving or resetting pagination to page 1 when sort changes [Inferred].
### Verification criteria
- Verify sortable headers use native `<button>` inside `<th scope="col">`, update `aria-sort="ascending|descending|none"` accurately on keyboard activation (`Enter`/`Space`), and preserve active filters/pagination behavior predictably. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Sorting formatted strings lexicographically instead of by underlying numeric or date values [Inferred].
- Sorting only the currently rendered page in a paginated table [Inferred].
- Omitting visual feedback on the active sorted column [Source].

## 21. Related patterns

- [Table Filter](tablefilter.md)
- [Alternating Row Colors](alternatingrowcolors.md)
- [Pagination](pagination.md)

## 22. Ethical considerations

Not stated in source. Ensure default sort orders (such as price or relevance) are disclosed transparently rather than silently biasing sponsored items first without labeling. `[Original recommendation]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/SortByColumn
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
