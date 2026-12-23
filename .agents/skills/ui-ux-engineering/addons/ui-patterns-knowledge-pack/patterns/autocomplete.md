# Autocomplete

## 1. Pattern identity

- **Name**: Autocomplete
- **Also known as**: Auto Suggest
- **Type**: UI Interaction Pattern
- **Category**: Dealing with data
- **Subcategory**: Search
- **Canonical URL**: https://ui-patterns.com/patterns/Autocomplete
- **Source completeness**: complete

## 2. Problem it addresses

Users need recognition-aided assistance when entering search terms or values that are hard to remember, easy to misspell, or have multiple valid formats [Source].

## 3. Primary user goal

Enter an accurate search query or item selection quickly with fewer keystrokes and without memorizing exact spelling [Source].

## 4. Underlying interaction model

Predictive recognition-over-recall input: as the user types into a text box, the system filters and ranks matching suggestions in a dropdown list directly below the input for immediate keyboard, mouse, or touch selection [Source].

## 5. How the pattern works

1. Pair a clearly labeled text input with a suggestion list positioned directly beneath it, typically matching the input's width [Source].
2. As the user types, display matching items ranked by relevance (or popularity/selection frequency) at the top [Source].
3. Cap displayed suggestions for large datasets (a common standard is 10 items) and optionally group matches into categories [Source].
4. Highlight the matching substring within each suggestion and include disambiguating context where needed (for example, distinguishing airports in the same city) [Source].
5. Allow selection via keyboard arrows, mouse click, or touch, and allow dismissing the list with the `ESC` key (typing again resumes suggestions) [Source].

## 6. When to use it

- Use to resolve ambiguity when items can be entered in multiple ways [Source].
- Use when user input maps to known system records (such as spellings, email domains, or airport names) [Source].
- Use when input speed and accuracy are priorities [Source].
- Use when the option list is too large for a standard dropdown select box [Source].

## 7. When not to use it

- Do not use when users need an overview of all available options at once [Source].

## 8. Conditions and prerequisites

- A searchable dataset with fast prefix/substring matching and meaningful relevance ranking [Source].

## 9. Common variations

- Flat relevance-ranked list (up to ~10 items) [Source].
- Categorized or grouped suggestion list [Source].
- Rich suggestions with secondary metadata to disambiguate similar names [Source].

## 10. Alternative patterns

- [Search Filters](livefilter.md) for narrowing an existing result set via faceted controls rather than completing a single text query [Inferred].
- Standard dropdown `<select>` when the total option count is small enough to browse directly [Source, Inferred].

## 11. Benefits

- Speeds up data entry and cuts keystrokes [Source].
- Prevents typos and validates whether matching items exist in real time [Source].
- Supports large option sets without consuming permanent screen space [Source].

## 12. Drawbacks and trade-offs

- Poor ranking on large datasets surfaces irrelevant suggestions and slows users down [Source].
- Does not expose the full universe of choices for browsing [Source].

## 13. User expectations

Users expect instant updates as they type, highlighted matched text, arrow-key + Enter selection, and `ESC` to close the popup [Source].

## 14. Cognitive considerations

Relies on recognition over recall: users only need to remember a fragment (such as a few letters or an email domain) and recognize the right match in the list [Source].

## 15. Relevant interaction states

- Idle / empty input [Inferred].
- Typing / loading suggestions [Source, Inferred].
- Suggestions open (item highlighted via hover or arrow keys) [Source].
- Dismissed via `ESC` (reopens on further typing) [Source].
- No matching suggestions [Inferred].

## 16. Accessibility considerations

- Implement the WAI-ARIA Combobox pattern (`role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant` or roving focus) [External standard].
- Announce suggestion count changes politely via a live region for screen reader users [External standard].

## 17. Responsive considerations

- Keep the suggestion popup within viewport bounds on mobile and ensure touch targets meet minimum tap size without being obscured by the on-screen keyboard [Inferred].

## 18. Content and information requirements

- Clear input label, concise suggestion text, matched-character highlighting, and disambiguating secondary labels where needed [Source].

## 19. Typical implementation concerns

- Debouncing remote requests, cancelling stale in-flight responses, and ranking suggestions by frequency/relevance [Source, Inferred].
### Verification criteria
- Verify combobox ARIA semantics (`role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`), `ArrowUp`/`ArrowDown`/`Enter`/`Escape` keyboard behavior, debounced stale-response cancellation, and explicit empty/error states. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Showing unranked or overly long suggestion lists (more than ~10 items) that overwhelm the user [Source].
- Failing to support `ESC` dismissal or keyboard arrow navigation [Source].
- Omitting disambiguating details when multiple items share similar names [Source].

## 21. Related patterns

- [Search Filters](livefilter.md)
- [Input Feedback](inputfeedback.md)
- [Recognition over Recall](recognition-over-recall.md)

## 22. Ethical considerations

Not stated in source. Avoid steering autocomplete suggestions toward deceptive or sponsored matches without clear labeling [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Autocomplete
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "Autocomplete design pattern" at Yahoo Design Pattern Library.
  2. "Autocomplete design pattern" by Martijn van Welie (welie.com).
