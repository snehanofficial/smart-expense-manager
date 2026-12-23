# Search Filters

## 1. Pattern identity

- **Name**: Search Filters
- **Also known as**: Live Filters, Refining Search
- **Type**: UI Interaction Pattern
- **Category**: Dealing with data
- **Subcategory**: Search
- **Canonical URL**: https://ui-patterns.com/patterns/LiveFilter
- **Source completeness**: complete

## 2. Problem it addresses

Users face an overwhelming number of search results and need contextual controls to progressively narrow results down to what they actually want [Source].

## 3. Primary user goal

Narrow a large result set in real time by applying or removing contextual filter criteria until the target items are easy to find [Source].

## 4. Underlying interaction model

Conversational progressive reduction: unlike blank-slate keyword search (which starts with nothing), live filtering presents available items first and updates results immediately on every filter change [Source].

## 5. How the pattern works

1. Present the available items alongside a set of contextual filter categories [Source].
2. Provide appropriate controls per filter type (text boxes, dropdowns, checkboxes, or radio buttons) [Source].
3. Automatically refresh the visible results as soon as the user changes any filter input, without requiring a separate submit step [Source].
4. Allow users to iteratively add, adjust, or remove filters to converge on the right results [Source].

## 6. When to use it

- Use when search results are numerous and manual review is too slow [Source].
- Use when results can be cleanly categorized into contextual filters [Source].

## 7. When not to use it

- Do not use when the data cannot be meaningfully categorized into filters [Source].
- Do not use if adding live filters complicates rather than simplifies finding results [Source].

## 8. Conditions and prerequisites

- Structured item attributes that map cleanly to filter facets [Source].
- Fast client-side or low-latency server-side filtering to support immediate feedback [Source, Inferred].

## 9. Common variations

- Faceted sidebar with checkboxes and radio buttons [Source].
- Inline live filter bar with text input and dropdowns [Source].

## 10. Alternative patterns

- [Table Filter](tablefilter.md) for explicit submit-based filtering on tabular columns [Inferred].
- [Autocomplete](autocomplete.md) for completing a single known search term [Inferred].
- [Refinement Controls](refinementcontrols.md) for iterative post-query adjustments [Inferred].

## 11. Benefits

- Turns search from a one-shot query into an interactive conversation with immediate feedback [Source].
- Prevents dead-end empty states by letting users trim down from available items step by step [Source].

## 12. Drawbacks and trade-offs

- Can add visual clutter or slow down the interface if too many filters or unindexed queries are used [Source, Inferred].

## 13. User expectations

Users expect immediate result updates when toggling a filter, accurate item counts, and a quick way to clear individual or all filters [Source, Inferred].

## 14. Cognitive considerations

Progressive removal reduces cognitive load compared to formulating complex boolean search queries from scratch [Source, Inferred].

## 15. Relevant interaction states

- Unfiltered (full set shown) [Source].
- Filtering / updating results [Source].
- Filtered with active filter chips/controls [Inferred].
- Zero-result state with easy filter relaxation [Inferred].

## 16. Accessibility considerations

- Group related filter controls with `<fieldset>` and `<legend>`, and announce updated result counts via an `aria-live` region [External standard].
- Avoid unexpected focus loss when results re-render [External standard].

## 17. Responsive considerations

- Collapse filter sidebars into a toggleable drawer or sheet on mobile viewports, showing active filter count on the trigger [Inferred].

## 18. Content and information requirements

- Clear filter category headings, human-readable option labels, and result count feedback [Source, Inferred].

## 19. Typical implementation concerns

- Debouncing text-input filters, syncing filter state to the URL, and handling async race conditions [Inferred].
### Verification criteria
- Verify facet controls operate via keyboard, preserve selections across back navigation/URL state, cancel stale async result requests, announce updated result counts via `aria-live="polite"`, and collapse cleanly into an accessible mobile filter drawer with focus restoration. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Adding irrelevant or overly granular filters that complicate search instead of simplifying it [Source].
- Failing to provide a clear "Reset filters" action when users narrow down to zero results [Inferred].

## 21. Related patterns

- [Table Filter](tablefilter.md)
- [Autocomplete](autocomplete.md)
- [Categorization](categorization.md)
- [Refinement Controls](refinementcontrols.md)

## 22. Ethical considerations

Not stated in source. Avoid silently pre-applying commercial or availability filters that hide valid options (such as free tiers or lower-priced items) without clear user visibility. `[Original recommendation]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/LiveFilter
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "Live Filter" by Pete Forde (unspace.ca).
