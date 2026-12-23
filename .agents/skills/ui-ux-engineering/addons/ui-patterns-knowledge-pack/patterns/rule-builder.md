# Rule Builder

## 1. Pattern identity

- **Name:** Rule Builder `[Source]`
- **Also known as:** Query Builder, Smart Filter, Segment Builder `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/rule-builder `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users need to construct custom, often repeatable queries or segments using a variable number of conditions and logical operators. `[Source]`

## 3. When to use

- Use when users need to combine multiple conditions to filter a dataset or define a dynamic segment. `[Source]`
- Use when the number and type of conditions are not fixed in advance. `[Source]`
- Use when saving the rule definition itself (so results update dynamically as underlying data changes) is more valuable than saving a static list of items. `[Source]`

## 4. When not to use

- Do not use when a simple text search input satisfies the user's need. `[Source]`
- Do not use when every query uses the exact same fixed set of filter fields. `[Source]`

## 5. Solution mechanics

1. Display each rule on its own horizontal row or box, stacked vertically. `[Source]`
2. Let users specify boolean logic: either a global "Match all (AND) / Match any (OR)" toggle, or per-rule required/optional operators for finer control. `[Source]`
3. Adapt the operator and value controls dynamically based on the selected field type (for example, text fields offer "contains / does not contain / matches", while numeric or date fields offer range/comparison inputs). `[Source]`
4. Provide dynamic "Add rule" and "Remove rule" controls (either a global Add button below the list, or inline Add/Remove buttons per row to insert directly beneath a specific rule). `[Source]`

## 6. Rationale and user psychology

Rule builders turn complex boolean logic into a structured visual sentence of discrete rows. `[Source]` Because rules are saved as live criteria rather than static snapshots, users can build reusable segments or automated triggers that stay accurate as datasets evolve. `[Source]`

## 7. Interaction states and lifecycle

- **Empty / Initial:** Shows one starter rule row or a clear "Add rule" CTA. `[Inferred]`
- **Configuring a row:** Selecting a field updates the available operators and value input type immediately. `[Source]`
- **Multi-rule / Grouped:** Boolean connector (`AND` / `OR` or global "All / Any" selector) clarifies how rows combine. `[Source]`
- **Applied / Saved:** Displays active rule count or live matching result count when feasible. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Align Field, Operator, Value, and Remove controls cleanly in each row so users can scan down columns. `[Inferred]`
- Visually group nested rule sets (if supported) with indentation, borders, or subtle background cards. `[Inferred]`

## 9. Copy and microcopy guidance

- Prefer plain-English logic labels ("Match all of the following" / "Match any of the following") over raw symbols (`&&` / `||`) for general audiences. `[Inferred]`
- Use unambiguous operator labels ("is", "is not", "contains", "is greater than"). `[Source]` `[Inferred]`

## 10. Validation, feedback, and error recovery

- Highlight incomplete rows (for example, a selected field with an empty value when a value is required) before saving or running the query. `[Inferred]`
- Preserve entered values when switching between compatible operators (such as switching "contains" to "does not contain"). `[Inferred]`
- Reset incompatible values cleanly when switching to a different data type (such as switching from a text field to a date field). `[Inferred]`

## 11. Keyboard and focus behavior

- When a user clicks "Add rule", move focus to the newly created row's first control (typically the field selector). `[Inferred]`
- When a user removes a row, move focus to the adjacent row or the "Add rule" button so focus is never lost. `[External standard]`
- **Keyboard & focus:** Support `Tab`/`Shift+Tab` across field/operator/value controls, `Enter`/`Space` to add or remove conditions, and move focus cleanly to the newly added condition row or previous row on deletion so focus is never lost. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.3.1 (Info and Relationships):** Provide explicit accessible labels for every control in a rule row (for example, "Rule 1 field", "Rule 1 operator", "Rule 1 value", "Remove rule 1"), even if visual column headers are omitted. `[External standard]`
- **WCAG 2.2 SC 4.1.2 (Name, Role, Value):** Announce dynamic row additions/removals or updated match counts cleanly without jarring focus jumps. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- On narrow screens, stack Field, Operator, and Value controls vertically inside each rule card instead of forcing horizontal scrolling. `[Inferred]`

## 14. Performance and perceived latency

- Debounce live query previews when users type into value inputs so the backend is not flooded on every keystroke. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Never interpolate user-built rule strings directly into SQL or database queries; translate structured rule ASTs using parameterized queries and allowlisted field/operator mappings on the server. `[Inferred]`

## 16. Edge cases and failure modes

- **Empty rule list:** Decide whether zero rules means "match everything" or "invalid/no filter" and communicate that clearly. `[Inferred]`
- **Deep nesting:** Unbounded nested groups quickly become unreadable; cap nesting depth or offer flat "All / Any" groups for most use cases. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Showing text-only operators ("contains") for numeric or boolean fields. `[Source]`
- Losing focus or scrolling to the top when adding/removing a rule row. `[Inferred]`
- Exposing raw database column names instead of human-readable field labels. `[Inferred]`

## 18. Implementation notes for agents

- Model each rule as `{ id, field, operator, value }` and define a schema registry mapping each `field` to its data type, allowed operators, and value widget. `[Source]` `[Inferred]`
- Validate rule completeness on both client and server against the field schema. `[Inferred]`

## 19. Verification and test checklist

- Verify switching field types updates operators and resets incompatible values. `[Source]` `[Inferred]`
- Verify adding and removing rules maintains logical keyboard focus. `[External standard]`
- Verify "Match all" (AND) vs "Match any" (OR) produces expected query payloads. `[Source]`
- Verify server rejects non-allowlisted fields or operators. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 6 screenshot examples and credits Richard Barrett and Anders Toxboe as pattern authors. `[Source]`

## 21. Related patterns

- [Fill in the Blanks](fillintheblanks.md): natural-language alternative for simpler conditional statements. `[Inferred]`
- [Structured Format](structuredformat.md): useful for constrained rule value inputs (dates, numbers). `[Inferred]`
- [Preview](livepreview.md): showing live matching item counts or results as rules change. `[Inferred]`

## 22. Open gaps and unknowns

- Specific UI layouts from the 6 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/rule-builder `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`); pattern authors credited: Richard Barrett and Anders Toxboe `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON:
  - Two Rivers Consulting, "UI design for rule builder" (http://tworivers.com/archives/697) `[Source]`
  - UX StackExchange discussion, "Are there any patterns for a rules editor interface?" (https://ux.stackexchange.com/questions/92177/are-there-any-patterns-for-a-rules-editor-interface) `[Source]`
