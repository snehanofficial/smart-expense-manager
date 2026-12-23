# Alternating Row Colors

## 1. Pattern identity

- **Name**: Alternating Row Colors
- **Also known as**: Striped tables, Zebra striping
- **Type**: UI Interaction Pattern
- **Category**: Dealing with data
- **Subcategory**: Tables
- **Canonical URL**: https://ui-patterns.com/patterns/AlternatingRowColors
- **Source completeness**: complete

## 2. Problem it addresses

Users struggle to visually track a single row across multiple columns when rows look similar, making it easy to misread which values belong together [Source].

## 3. Primary user goal

Read and match cell values across the full width of a table row accurately without losing horizontal alignment [Source].

## 4. Underlying interaction model

Passive visual grouping: subtle alternating background fills create horizontal bands that guide the eye from left to right and back without requiring user interaction [Source].

## 5. How the pattern works

1. Apply one background color (often the page background color) to odd rows and a slightly different shade to even rows [Source].
2. Keep the contrast difference between the two row shades minimal, using low-saturation colors with similar lightness values [Source].
3. Maintain consistent text contrast across both row backgrounds [External standard].

## 6. When to use it

- Use when a table has many columns [Source].
- Use when cell values across columns look visually similar [Source].
- Use when rows wrap onto multiple lines [Source].
- Use when row heights vary across the table [Source].

## 7. When not to use it

- Do not use if heavy striping makes the table visually noisy or overpowers the data [Source, Inferred].
- Avoid on very small, sparse tables (for example, two columns and three rows) where whitespace alone already separates rows cleanly [Inferred].

## 8. Conditions and prerequisites

- Tabular or list layout with distinct horizontal rows [Source].
- A color palette that supports subtle surface stepping without violating text contrast [Source, External standard].

## 9. Common variations

- Page-background and light-tint alternation [Source].
- Subtle zebra striping combined with a distinct hover highlight on the active row [Inferred].

## 10. Alternative patterns

- Horizontal hairline borders between rows to separate entries without background fills [Inferred].
- Generous vertical row padding for compact tables [Inferred].

## 11. Benefits

- Helps users scan horizontally across wide rows and return to the next row without losing their place [Source].
- Visually frames the table as a cohesive block on the page [Source].

## 12. Drawbacks and trade-offs

- Strong or high-contrast striping turns into visual clutter and distracts from the cell data [Source, Inferred].
- Alternating backgrounds naturally box in the table, making it stand out more from surrounding page content [Source].

## 13. User expectations

Users expect subtle, gentle shading that aids reading rather than bold stripes that compete with selection, error, or hover states [Source, Inferred].

## 14. Cognitive considerations

Supports visual grouping by similarity and common region, reducing eye-tracking errors when scanning wide, dense rows [Inferred].

## 15. Relevant interaction states

- Odd row / Even row base surfaces [Source].
- Row hover state (must remain distinguishable from both alternating shades) [Inferred].
- Row selected or focused state (must clearly override alternating fills) [Inferred].

## 16. Accessibility considerations

- Verify WCAG text-to-background contrast (at least 4.5:1 for normal text) on both alternating row backgrounds [External standard].
- Do not rely on row background color alone to convey semantic status (such as errors or warnings) [External standard].
- **Keyboard & focus applicability:** Purely visual row striping has no interactive keyboard/focus behavior of its own; ensure interactive row links, checkboxes, and action buttons inside striped rows retain `>= 3:1` visible focus rings against both odd and even row backgrounds. `[External standard]` `[Original recommendation]`

## 17. Responsive considerations

- When tables collapse into stacked cards on small screens, replace zebra striping with clear card boundaries or spacing [Inferred].

## 18. Content and information requirements

- No extra text is required; styling applies directly to row containers [Inferred].

## 19. Typical implementation concerns

- Ensure dynamic filtering, sorting, or row insertion recalculates striping cleanly (for example via CSS `:nth-child`) so adjacent rows do not end up with the same shade [Inferred].
### Verification criteria
- Verify both odd and even row backgrounds maintain `>= 4.5:1` text contrast and preserve distinct hover, selected, and focus-ring states (`>= 3:1` contrast). `[External standard]`

## 20. Failure modes and anti-patterns

- Using high-saturation or high-contrast alternating colors that create a harsh "prison bars" visual effect [Source, Inferred].
- Letting hover or selected row states blend into the darker alternating shade [Inferred].

## 21. Related patterns

- [Table Filter](tablefilter.md)
- [Sort By Column](sortbycolumn.md)

## 22. Ethical considerations

Not stated in source. Not applicable beyond general presentation honesty: ensure row striping does not obscure warning/error row states or reduce contrast below `4.5:1`. `[Original recommendation]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/AlternatingRowColors
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
