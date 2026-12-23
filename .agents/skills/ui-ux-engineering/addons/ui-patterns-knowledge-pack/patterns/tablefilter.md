# Table Filter

## 1. Pattern identity

- **Name**: Table Filter
- **Also known as**: None stated in source
- **Type**: UI Interaction Pattern
- **Category**: Dealing with data
- **Subcategory**: Tables
- **Canonical URL**: https://ui-patterns.com/patterns/TableFilter
- **Source completeness**: complete

## 2. Problem it addresses

Users need to narrow down rows in a data table by selecting categorical values across one or more columns [Source]. Without column-level filtering, large tables force users to scan or paginate through irrelevant records [Inferred].

## 3. Primary user goal

Reduce a large tabular dataset to only the rows that match chosen column categories so target records are easy to inspect and compare [Source, Inferred].

## 4. Underlying interaction model

Explicit query-and-submit or multi-criteria filtering: the user selects category values from column-aligned dropdown controls and triggers filtering (such as clicking a Filter button) to update the visible table rows [Source]. When multiple column filters are chained, selecting a value in one dropdown constrains the valid options remaining in dependent dropdowns [Source].

## 5. How the pattern works

1. Render dropdown controls associated with filterable columns that have discrete categories [Source].
2. Let the user pick a category value from one or more dropdowns [Source].
3. When the user submits the filter action (or applies the selection), display only rows matching the chosen categories [Source].
4. If multiple filters are active, dynamically update remaining dropdown options so users cannot select combinations that do not exist [Source].

## 6. When to use it

- Use when a dataset is too large to display comfortably on a single page [Source].
- Use when one or more table columns naturally group into discrete categories [Source].

## 7. When not to use it

- Do not use on columns with high-cardinality free text or continuous values where categorical dropdowns become unwieldy [Inferred].
- Do not use when the table has only a handful of rows that can be scanned directly without filtering [Inferred].

## 8. Conditions and prerequisites

- Columns must contain structured, categorizable values [Source].
- If cascading (multi-column) filters are supported, the backend or client state must compute valid cross-filtered option sets [Source, Inferred].

## 9. Common variations

- Single-column categorical dropdown with an explicit Filter submit button [Source].
- Multi-column cascading dropdowns that prune unavailable options after each selection [Source].
- Instant-apply table filters that update rows on selection change without a separate submit button [Inferred].

## 10. Alternative patterns

- [Search Filters](livefilter.md) for real-time, multi-facet filtering of general search results [Inferred].
- [Sort By Column](sortbycolumn.md) when users need to reorder rows rather than hide non-matching ones [Inferred].
- [Pagination](pagination.md) to split large datasets into pages without removing rows [Inferred].

## 11. Benefits

- Shrinks large result sets to a manageable subset [Source].
- Helps users locate accurate, relevant rows faster [Source].
- Prevents impossible multi-filter combinations when dependent dropdowns update dynamically [Source].

## 12. Drawbacks and trade-offs

- Explicit submit-based filtering adds an extra click compared to live updates, though it avoids jarring layout shifts while selecting multiple criteria [Inferred].
- Cascading dropdown updates add implementation complexity and require careful state synchronization [Inferred].

## 13. User expectations

Users expect clear labels linking each dropdown to its column, a predictable "All" or reset state, and accurate row counts or empty-state feedback when filters are applied [Inferred].

## 14. Cognitive considerations

Categorical dropdowns reduce recall burden by presenting valid filter values for recognition rather than requiring users to guess exact text queries [Inferred].

## 15. Relevant interaction states

- Default (unfiltered, all categories shown) [Inferred].
- Selecting (dropdown open, option highlighted) [Inferred].
- Filtered (subset of rows visible, active filter indicators shown) [Inferred].
- Dependent-updated (other dropdowns pruned to valid remaining options) [Source].
- Empty result (no rows match the combined criteria) [Inferred].

## 16. Accessibility considerations

- Associate every filter dropdown with a visible `<label>` or `aria-label` identifying the column [External standard].
- Ensure keyboard operability for opening dropdowns, selecting options, submitting, and clearing filters [External standard].
- Announce result count changes or empty states via an `aria-live` region when rows update dynamically [External standard].
- **Focus management:** Preserve focus on the active filter control (or move focus cleanly to an "Active filters" / Apply target) when dependent options prune so keyboard users are never dropped to `<body>`. `[External standard]`

## 17. Responsive considerations

- On narrow viewports where horizontal tables scroll or collapse into cards, place filter controls in a dedicated filter bar or collapsible drawer above the data [Inferred].

## 18. Content and information requirements

- Clear column-matching filter labels, a default "All" option, and concise category names [Inferred].
- Visible indication of currently active filters and a clear reset action [Inferred].

## 19. Typical implementation concerns

- Synchronizing URL query parameters with active filters so filtered views can be bookmarked or shared [Inferred].
- Updating dependent dropdown options without wiping out valid selections or causing race conditions on async fetches [Source, Inferred].
### Verification criteria
- Verify every filter control has an explicit column label, dependent dropdowns prune invalid combinations cleanly, active filter counts/empty states announce via `aria-live="polite"`, and a one-click reset restores all rows. `[External standard]` `[Original recommendation]`
- Verify filtered state syncs cleanly with URL/back navigation and handles async fetch race conditions without stale overwrites. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Failing to update dependent filter dropdowns in multi-filter setups, leading users into zero-result dead ends [Source].
- Hiding the reset control so users cannot easily return to the full dataset [Inferred].

## 21. Related patterns

- [Sort By Column](sortbycolumn.md)
- [Alternating Row Colors](alternatingrowcolors.md)
- [Search Filters](livefilter.md)
- [Pagination](pagination.md)

## 22. Ethical considerations

Not stated in source. Avoid silently hiding rows with pre-applied filters that obscure full pricing, terms, or important records without clear user visibility [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/TableFilter
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
