# Conceptual Metaphor

## 1. Pattern identity
- **Name:** Conceptual Metaphor `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Perception and memory `[Source]`
- **Subcategory:** Comprehension `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Conceptual-metaphor `[Source]`
- **Source completeness:** complete (0 screenshots noted on source page) `[Source]`

## 2. Problem summary
People understand new or abstract concepts much faster when those concepts are linked through analogy to something already familiar. `[Source]`

## 3. When to use
- Use to make an unfamiliar product, workflow, or mental model feel immediately familiar. `[Source]`
- Use when explaining abstract or technical concepts to non-expert users. `[Source]`
- Use when you want the next action in an interface to feel self-evident. `[Source]`

## 4. When not to use
- Do not force a literal physical metaphor (heavy skeuomorphism) when it restricts digital capabilities or makes workflows slower than native UI patterns. `[Inferred]`
- Do not use culturally specific idioms or metaphors that fail to translate for a global audience. `[Source]` `[Inferred]`

## 5. Solution overview
Explain unfamiliar or abstract functionality by drawing visual, functional, or structural analogies to concrete concepts users already know. `[Source]` Choose analogies that clarify how the system works, evoke positive associations, and make obvious actions intuitive. `[Source]`

## 6. Rationale and user psychology
Explored in semiotics (Charles Sanders Peirce) and cognitive linguistics (George Lakoff and Mark Johnson, *Metaphors We Live By*), conceptual metaphors let people map knowledge from a familiar domain onto an unfamiliar one. `[Source]` Though sensitive to time and culture, effective metaphors create familiarity, trigger positive emotions, capture attention, and motivate action. `[Source]`

## 7. Anatomy and visual structure
- **Source domain cue:** Familiar visual, icon, or terminology (e.g., "shopping cart", "desktop", "inbox", "folder", "sandbox"). `[Inferred]`
- **Mapped controls:** Interface actions that behave consistently with the metaphor (e.g., "add to cart", "drag to trash", "archive"). `[Inferred]`

## 8. Interaction flow and state transitions
1. User encounters an abstract digital capability (such as cloud storage, version branching, or temporary deletion). `[Inferred]`
2. Interface frames the capability using a familiar analogy (folder, tree, or trash bin). `[Inferred]`
3. User transfers existing expectations from the familiar concept to predict what clicking or dragging will do. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Reinforce the metaphor consistently across navigation labels, icons, and empty-state illustrations so users do not have to switch mental models mid-flow. `[Inferred]`

## 10. Copy and microcopy guidelines
- Use consistent metaphor vocabulary throughout UI copy, tooltips, and error messages rather than mixing competing metaphors for the same feature. `[Inferred]`
- Test metaphors across target cultures and languages, as analogies are culture- and time-sensitive. `[Source]`

## 11. Responsive and mobile adaptation
- Ensure visual metaphor icons remain recognizable at small mobile sizes and are paired with clear text labels where space permits. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Provide explicit, literal accessible names (`aria-label` or visible text) alongside metaphorical icons so assistive-technology users are never left guessing what an icon represents. `[External standard]`

## 13. Edge cases and error handling
- Clearly communicate where the metaphor ends (for example, explaining whether "Trash" permanently deletes immediately or retains items for 30 days) so users are not surprised by edge-case behavior. `[Inferred]`

## 14. Performance and loading behavior
- Not stated in source. Keep metaphor illustrations/animations lightweight (`prefers-reduced-motion` compliant) so decorative metaphor assets never delay primary interaction readiness. `[Original recommendation]`

## 15. Analytics and instrumentation
- Track feature discovery, onboarding comprehension, and support-ticket rates to verify the chosen metaphor reduces confusion. `[Inferred]`

## 16. Security and privacy considerations
- Do not use misleading metaphors (such as "vault" or "shredder") if the underlying storage or deletion does not actually provide encryption or permanent erasure. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Mixing conflicting metaphors in the same workflow (e.g., calling items "pins", "bookmarks", and "favorites" interchangeably). `[Inferred]`
- Over-stretching a physical metaphor to the point where digital convenience (like search or multi-select) is sacrificed. `[Inferred]`

## 18. Implementation checklist
- [ ] Select a concrete, culturally appropriate analogy that accurately maps to the system's behavior. `[Source]` `[Inferred]`
- [ ] Align visuals, labels, and interactions consistently around that metaphor. `[Source]` `[Inferred]`
- [ ] Clarify any important differences between the metaphor and actual system behavior (such as deletion or sharing). `[Inferred]`

## 19. Verification and testing criteria
- Test with target users (including international users if applicable) to confirm they accurately predict what actions do based on the metaphor. `[Source]` `[Inferred]`

## 20. Examples and industry usage
- E-commerce "shopping cart" and "checkout", OS "desktop", "folders", and "trash", and financial apps using "buckets" or "envelopes" for budgeting. `[Inferred]`

## 21. Related patterns
- [Picture Superiority Effect](picture-superiority-effect.md)
- [Pattern Recognition](pattern-recognition.md)
- [Storytelling](storytelling.md)

## 22. Ethical considerations
Because metaphors shape how users perceive risk and trust, never use reassuring analogies (like "private diary" or "safe deposit box") to misrepresent how user data is stored, shared, or monetized. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Conceptual-metaphor (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- George Lakoff & Mark Johnson (1980), *Metaphors We Live By*, Chicago: University of Chicago Press
- GetFeedback, *How metaphors can improve your user experience*: https://www.getfeedback.com/resources/ux/how-metaphors-can-improve-your-user-experience
- Wikipedia, *Conceptual Metaphor*: https://en.wikipedia.org/wiki/Conceptual_metaphor
- Learning Loop, *Conceptual Metaphor*: https://learningloop.io/plays/psychology/conceptual-metaphor
