# Pattern Recognition

## 1. Pattern identity
- **Name:** Pattern Recognition `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Perception and memory `[Source]`
- **Subcategory:** Comprehension `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Pattern-recognition `[Source]`
- **Source completeness:** complete (0 screenshots noted on source page) `[Source]`

## 2. Problem summary
Humans naturally look for structure, order, and familiar cues to make sense of complex information, even when no explicit pattern is provided. `[Source]`

## 3. When to use
- Use when enabling users to organize, sort, tag, or categorize information, especially in playful or engaging ways. `[Source]`
- Use when designing interactive controls that need clear affordance cues so users immediately know how to act. `[Source]`
- Use when building preference or taste profiles from user choices to reduce future cognitive load. `[Source]`

## 4. When not to use
- Do not invent decorative visual patterns that mimic interactive affordances (such as underlining non-link text or styling static labels like buttons). `[Inferred]`
- Do not over-automate taste profiling without letting users correct or reset inferred preferences. `[Inferred]`

## 5. Solution overview
Support users' innate pattern-seeking behavior in three ways: provide clear affordance cues that signal how each element works, offer engaging ways for users to group or label items, and learn from their choices to surface more relevant content over time. `[Source]`

## 6. Rationale and user psychology
Drawing on cognitive science (such as Biederman's Recognition-by-Components theory) and Donald Norman's work on affordances and conventions, people rely on past experience and visual cues to decode unfamiliar interfaces. `[Source]` Recognizing structure and predicting outcomes reduces mental effort and creates a sense of mastery. `[Source]` `[Inferred]`

## 7. Anatomy and visual structure
- **Affordance cues:** Visual signifiers (button elevation, drag handles, input borders, directional arrows) showing available actions. `[Source]` `[Inferred]`
- **Organization tools:** Drag-and-drop boards, taggers, or grouping controls that let users impose order on items. `[Source]` `[Inferred]`
- **Adaptive recommendations:** Personalized feeds or filtered views shaped by the user's past selections. `[Source]`

## 8. Interaction flow and state transitions
1. User encounters an unfamiliar screen or collection of items. `[Source]` `[Inferred]`
2. Clear affordances signal what can be clicked, dragged, or categorized. `[Source]`
3. As the user organizes or selects items, the system records preference signals to refine future recommendations and lower cognitive load. `[Source]`

## 9. Layout, spacing, and placement
- Maintain consistent visual conventions across the entire product so users can transfer learned patterns from one screen to the next. `[Inferred]`

## 10. Copy and microcopy guidelines
- Pair visual affordances with concise labels where ambiguity could arise (for example, "Drag to reorder" or "Push" / "Pull" style clarity). `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Adapt desktop hover affordances (like drag handles or action menus) into visible touch targets on mobile devices. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure visual affordances have programmatic equivalents (proper `<button>`, `<input>`, or ARIA roles) and keyboard alternatives for any drag-and-drop organizing interactions. `[External standard]`

## 13. Edge cases and error handling
- If an automated taste profile misinterprets a user's one-off action, provide a simple "Not interested" or "Reset preferences" control. `[Inferred]`

## 14. Performance and loading behavior
- Keep recommendation updates responsive without jarring layout jumps while the user is actively scanning items. `[Inferred]`

## 15. Analytics and instrumentation
- Track whether users discover interactive affordances without hints and whether personalized recommendations improve engagement over unpersonalized baselines. `[Inferred]`

## 16. Security and privacy considerations
- Be transparent about how user choices are collected to build taste profiles, and give users control over behavioral tracking and personalization data. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Breaking established UI conventions (such as making clickable items look like static text) so users cannot recognize how to interact. `[Inferred]`
- Trapping users in a narrow algorithmic filter bubble based on early guesses. `[Inferred]`

## 18. Implementation checklist
- [ ] Use clear, consistent visual affordances for every interactive control. `[Source]`
- [ ] Provide structured, engaging ways for users to group, sort, or label content where appropriate. `[Source]`
- [ ] Allow users to inspect, adjust, or reset any learned taste profile. `[Inferred]`

## 19. Verification and testing criteria
- Verify in usability testing that first-time users can identify interactive elements without guessing. `[Inferred]`
- Confirm keyboard-only users can perform all organization and tagging actions. `[External standard]`

## 20. Examples and industry usage
- Streaming services building taste profiles from user ratings, kanban boards with clear drag handles, and standard UI signifiers (underlined links, raised buttons). `[Source]` `[Inferred]`

## 21. Related patterns
- [Conceptual Metaphor](conceptual-metaphor.md)
- [Categorization](categorization.md)
- [Tag](tag.md)
- [Tailoring](tailoring.md)

## 22. Ethical considerations
When building behavioral taste profiles to reduce cognitive load, avoid opaque profiling, manipulative content loops, or inferring sensitive personal attributes without explicit consent. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Pattern-recognition (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- I. Biederman (1987), "Recognition-by-components: a theory of human image understanding", *Psychological Review*, 94(2), 115-147
- Donald Norman (1999), "Affordance, conventions, and design", *Interactions*, Vol. 6, Issue 3, pp. 38-43
- Learning Loop, *Pattern Recognition*: https://learningloop.io/plays/psychology/pattern-recognition
