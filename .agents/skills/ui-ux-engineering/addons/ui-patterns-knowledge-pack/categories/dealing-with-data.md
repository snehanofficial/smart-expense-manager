# Dealing with data

- **Type:** UI Interaction Patterns
- **Total patterns:** 11
- **Canonical category URL:** https://ui-patterns.com/patterns/dealing-with-data
- **Author / Publisher:** Anders Toxboe / Learning Loop ApS (`© 2007-2026 Learning Loop ApS`)
- **License:** Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (`CC BY-NC-SA 2.5 DK`) — https://creativecommons.org/licenses/by-nc-sa/2.5/dk/
- **Attribution & Adaptation Note:** Synthesized from UI-Patterns.com taxonomy and pattern cues (`https://ui-patterns.com/patterns/dealing-with-data`); structured into decision guidance and cross-checked for agent use.

## When This Category Is Relevant

Use patterns in **Dealing with data** when users need to inspect, filter, sort, search, or interpret structured records, metrics, media collections, or reference text. This category covers:

- **Tabular data exploration:** improving row readability, sorting columns, and filtering rows by categorical values.
- **Structured data presentation:** summarizing multi-source KPIs, organizing self-serve Q&A, and preserving preformatted text for copying.
- **Image inspection and browsing:** viewing collections one by one, presenting compact media sequences, and zooming into high-resolution details.
- **Search and progressive narrowing:** assisting query entry with recognition cues and refining large result sets with live filters.

## Subcategory Breakdown

| Subcategory | Patterns | Focus |
|---|---:|---|
| Tables | 3 | Row legibility, column sorting, and column-level filtering |
| Formatting data | 3 | Multi-source monitoring, self-serve Q&A, and preformatted copyable blocks |
| Images | 3 | Full-frame galleries, compact slideshows, and detail zoom |
| Search | 2 | Query suggestions and contextual result filtering |

## Pattern-Selection Decision Guidance

### Tables vs. Dashboards vs. Cards
- **Tables vs. Dashboard:** Use [Dashboard](../patterns/dashboard.md) when users monitor high-level KPIs and trends across multiple sources at a glance. Use structured tables enhanced with [Sort By Column](../patterns/sortbycolumn.md), [Table Filter](../patterns/tablefilter.md), and [Alternating Row Colors](../patterns/alternatingrowcolors.md) when users compare individual records across shared attributes.
- **Table Filter vs. Search Filters:** Use [Table Filter](../patterns/tablefilter.md) when narrowing rows by discrete column values inside a data grid. Use [Search Filters](../patterns/livefilter.md) (faceted/live filters) when narrowing broad search results across heterogeneous attributes such as price, date, category, or availability.

### Search Assistance
- **Autocomplete vs. Search Filters:** Use [Autocomplete](../patterns/autocomplete.md) *before* submission to prevent typos, aid recall of exact entity names, and reveal valid query syntax. Use [Search Filters](../patterns/livefilter.md) *after* or alongside query entry to progressively pare down large result sets.

### Media Presentation
- **Gallery vs. Slideshow vs. Image Zoom:** Use [Gallery](../patterns/gallery.md) when users intentionally browse a collection of high-resolution images one at a time. Use [Slideshow](../patterns/slideshow.md) when multiple featured images must share a compact editorial slot. Add [Image Zoom](../patterns/imagezoom.md) when users need to inspect fine product or diagram details without loading oversized assets upfront.

### Reference and Copyable Output
- **Frequently Asked Questions (FAQ) vs. Copy Box:** Use [Frequently Asked Questions (FAQ)](../patterns/frequently-asked-questions-faq.md) to answer recurring user questions in a scannable, self-serve format (avoiding bloated accordions when direct documentation works better). Use [Copy Box](../patterns/copybox.md) whenever users must copy code snippets, CLI commands, tokens, or preformatted text intact.

### Common Combinations
- **Enterprise data grid:** [Table Filter](../patterns/tablefilter.md) + [Sort By Column](../patterns/sortbycolumn.md) + [Alternating Row Colors](../patterns/alternatingrowcolors.md)
- **Catalog or marketplace search:** [Autocomplete](../patterns/autocomplete.md) + [Search Filters](../patterns/livefilter.md) + [Image Zoom](../patterns/imagezoom.md)
- **Developer documentation:** [Copy Box](../patterns/copybox.md) + [Frequently Asked Questions (FAQ)](../patterns/frequently-asked-questions-faq.md)

## Complete Pattern Reference

| Pattern | Subcategory | Selection Cue |
|---|---|---|
| [Alternating Row Colors](../patterns/alternatingrowcolors.md) | Tables | Apply subtle zebra striping to help users track values horizontally across wide tables. |
| [Sort By Column](../patterns/sortbycolumn.md) | Tables | Reorder table rows by column values to find extremes, group matches, or compare items. |
| [Table Filter](../patterns/tablefilter.md) | Tables | Narrow table rows by selecting categorical values across one or more columns. |
| [Copy Box](../patterns/copybox.md) | Formatting data | Display preformatted code, commands, or tokens with whitespace preserved and one-click copy. |
| [Dashboard](../patterns/dashboard.md) | Formatting data | Consolidate key metrics and status summaries from multiple sources on one scannable screen. |
| [Frequently Asked Questions (FAQ)](../patterns/frequently-asked-questions-faq.md) | Formatting data | Provide scannable, self-serve answers to common recurring user questions. |
| [Gallery](../patterns/gallery.md) | Images | Browse a collection of images sequentially while maximizing screen space for each frame. |
| [Image Zoom](../patterns/imagezoom.md) | Images | Inspect high-resolution image details on demand without forcing heavy upfront downloads. |
| [Slideshow](../patterns/slideshow.md) | Images | Present a compact sequence of featured still images in a limited layout slot. |
| [Autocomplete](../patterns/autocomplete.md) | Search | Suggest matching queries or entities as the user types to aid recall and prevent typos. |
| [Search Filters](../patterns/livefilter.md) | Search | Provide contextual facets to progressively narrow overwhelming search result sets. |

## Cross-Cutting Notes

### Accessibility
- **Semantic table structure:** Use `<table>`, `<thead>`, `<th>` with `scope="col"` / `scope="row"`, and `aria-sort` on [Sort By Column](../patterns/sortbycolumn.md) headers so screen readers announce active sort direction.
- **Autocomplete ARIA pattern:** Implement [Autocomplete](../patterns/autocomplete.md) using the ARIA combobox pattern (`role="combobox"`, `aria-expanded`, `aria-activedescendant`) with full Arrow-key, Enter, and Escape support.
- **Zoom and copy alternatives:** Provide keyboard-accessible zoom controls (not hover-only) for [Image Zoom](../patterns/imagezoom.md), and announce copy confirmation via a polite live region on [Copy Box](../patterns/copybox.md) buttons.
- **Contrast in striped tables:** Ensure [Alternating Row Colors](../patterns/alternatingrowcolors.md) maintain at least 4.5:1 text contrast on both odd and even row backgrounds.

### Responsive Behavior
- **Wide tables on narrow screens:** Support horizontal scroll containers with sticky first columns, or switch dense tables to stacked key-value cards on small viewports while keeping [Table Filter](../patterns/tablefilter.md) and [Sort By Column](../patterns/sortbycolumn.md) accessible in a compact toolbar or drawer.
- **Filter drawers:** Collapse multi-facet [Search Filters](../patterns/livefilter.md) sidebars into a toggleable filter sheet on mobile with a clear active-filter count and "Apply" or live-update feedback.

### Anti-Patterns to Avoid
- **Unbounded dashboard clutter:** Packing a [Dashboard](../patterns/dashboard.md) with dozens of competing charts and gauges that obscure actionable metrics.
- **Filter resets without state:** Clearing active [Search Filters](../patterns/livefilter.md) or [Table Filter](../patterns/tablefilter.md) selections on pagination or back-navigation.
- **FAQ as a substitute for clear UI:** Dumping unresolved product confusion into [Frequently Asked Questions (FAQ)](../patterns/frequently-asked-questions-faq.md) instead of fixing unclear labels or workflows.
