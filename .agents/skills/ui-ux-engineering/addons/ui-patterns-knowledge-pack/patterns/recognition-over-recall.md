# Recognition over Recall

## 1. Pattern identity
- **Name:** Recognition over Recall `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Perception and memory `[Source]`
- **Subcategory:** Comprehension `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Recognition-over-recall `[Source]`
- **Source completeness:** complete (12 screenshots noted on source page) `[Source]`

## 2. Problem summary
People are far better at recognizing items they have seen before when presented with cues than recalling information unaided from memory. `[Source]`

## 3. When to use
- Use when collecting user preferences, tastes, or profile data where blank text fields would require effortful recall. `[Source]`
- Use when you want to reduce cognitive energy spent on data entry and navigation. `[Source]`
- Use when you want broader, richer preference signals than users typically volunteer from memory. `[Source]`

## 4. When not to use
- Do not force users to hunt through massive unsearchable option lists when they already know an exact value and can type it faster (pair with autocomplete instead). `[Inferred]`
- Do not omit an "Other" or free-text fallback when predefined choices may not cover every user's reality. `[Inferred]`

## 5. Solution overview
Replace or supplement open-ended, blank-slate inputs with visible, selectable cues such as menus, multiple-choice chips, ratings, visual thumbnails, or autocomplete suggestions. `[Source]` Just as graphical user interfaces replaced memorized command-line syntax with visible menus, surfacing options directly in the UI eliminates the need to memorize commands, syntax, or past choices. `[Source]`

## 6. Rationale and user psychology
Recognition operates with contextual cues: seeing an option triggers memory search and retrieval effortlessly, much like recognizing a song on the radio or answering a multiple-choice question. `[Source]` Recall operates without cues, requiring active memorization, practice, and retrieval, which is slow and error-prone. `[Source]` Recognition memory also persists longer than recall memory. `[Source]`

## 7. Anatomy and visual structure
- **Visible option cues:** Clickable chips, thumbnails, dropdown menus, or recent-item lists displaying concrete choices. `[Source]` `[Inferred]`
- **Autocomplete / typeahead overlay:** Dynamic list of matching suggestions appearing as the user types. `[Source]` `[Inferred]`
- **Optional custom input:** Fallback field or "Other" option when predefined choices are insufficient. `[Inferred]`

## 8. Interaction flow and state transitions
1. User reaches a decision or input point (such as selecting interests, choosing a command, or searching). `[Source]` `[Inferred]`
2. Interface presents recognizable options, recent history, or visual examples instead of an empty box. `[Source]`
3. User scans and clicks or taps matching items, or types a few characters to filter autocomplete suggestions. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Display common or recently used options directly inline before hiding less frequent choices behind search or overflow menus. `[Inferred]`
- Pair icon-only controls with text labels or tooltips so users recognize functions immediately without memorizing symbols. `[Inferred]`

## 10. Copy and microcopy guidelines
- Use familiar, concrete terms in option lists rather than internal jargon or abstract codes. `[Inferred]`

## 11. Responsive and mobile adaptation
- Tapping recognizable chips or list items is significantly faster and less error-prone on mobile touch keyboards than typing free text from memory. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure autocomplete lists, chip groups, and custom menus support standard keyboard navigation (arrow keys, Enter, Escape) and proper ARIA roles (`combobox`, `listbox`, `option`). `[External standard]`

## 13. Edge cases and error handling
- If an autocomplete query returns no matches, offer a helpful fallback or allow creating a new entry rather than leaving the user stuck. `[Inferred]`

## 14. Performance and loading behavior
- Debounce remote autocomplete lookups and cache recent selections locally so recognition cues appear without noticeable lag. `[Inferred]`

## 15. Analytics and instrumentation
- Measure completion rate and time-to-complete for recognition-based selectors versus free-text inputs, plus how often users fall back to "Other". `[Inferred]`

## 16. Security and privacy considerations
- Be cautious when surfacing "recent items" or autocomplete history on shared devices; never expose sensitive values (such as passwords or private queries) in shared suggestion lists. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Presenting a blank search box or empty form field when a short list of curated or recent options would solve 90% of cases. `[Source]` `[Inferred]`
- Using cryptic, unlabeled icons that force users to recall what each symbol means. `[Inferred]`

## 18. Implementation checklist
- [ ] Replace pure recall inputs with menus, selectable chips, visual previews, or autocomplete where appropriate. `[Source]`
- [ ] Surface recent or popular items to speed up repeat selections. `[Inferred]`
- [ ] Provide keyboard and screen-reader support for all suggestion lists and selectors. `[External standard]`

## 19. Verification and testing criteria
- Confirm users can complete tasks without memorizing syntax, IDs, or exact labels. `[Source]` `[Inferred]`
- Test keyboard navigation and screen-reader announcements in autocomplete and chip-selection components. `[External standard]`

## 20. Examples and industry usage
- Graphical menus replacing CLI commands, onboarding interest pickers with clickable topic tags, and search bars showing recent queries and live autocomplete. `[Source]` `[Inferred]`

## 21. Related patterns
- [Autocomplete](autocomplete.md)
- [Personalization Form](personalizationform.md)
- [Picture Superiority Effect](picture-superiority-effect.md)
- [Good Defaults](gooddefaults.md)

## 22. Ethical considerations
When presenting predefined choices to capture user preferences or consent, ensure the options are balanced and include fair neutral or decline choices rather than steering users with loaded options. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Recognition-over-recall (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- William Lidwell et al., *Universal Principles of Design*, Rockport Publishers, 2003
- Getmentalnotes.com, *Recognition over recall*: http://getmentalnotes.com/cards/recognition_over_recall
- Peter Morville, *Recognition Over Recall*: http://www.flickr.com/photos/morville/sets/72157623092498715/
- Nielsen Norman Group, *Recognition over Recall*: http://www.nngroup.com/articles/recognition-and-recall/
- Doctor Disruption, *Principles of Design #38 - Recognition Over Recall*: http://www.doctordisruption.com/design/principles-of-design-38-recognition-over-recall/
- J. R. Bettman (1979), *Memory Factors in Consumer Choice: A Review*, Journal of Marketing, p. 37
- Learning Loop, *Recognition over Recall*: https://learningloop.io/plays/psychology/recognition-over-recall
