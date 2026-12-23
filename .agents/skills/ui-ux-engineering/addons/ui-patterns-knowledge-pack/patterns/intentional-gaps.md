# Intentional Gaps

## 1. Pattern identity
- **Name:** Intentional Gaps `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay design `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Intentional-gaps `[Source]`
- **Source completeness:** complete (3 screenshots on the page) `[Source]`

## 2. Problem summary
Users often hesitate to start or finish tasks when choices feel open-ended or disconnected from a clear whole. Leaving deliberate, obvious gaps prompts users to step in and complete the picture. `[Source]`

## 3. When to use
- Use to show users how a single decision or input fits into a larger structure. `[Source]`
- Use to frame choices inside a clear, predefined context (such as fill-in-the-blank sentences). `[Source]`
- Use to lower cognitive load so the next required action is immediately obvious. `[Source]`

## 4. When not to use
- Do not use artificial incompleteness to nag users about optional fields they intentionally left blank. `[Inferred]`
- Do not pre-fill sensitive legal, financial, or consent choices in ways that pressure users into accepting defaults they did not review. `[Inferred]`

## 5. Solution overview
Present a partially completed structure with clear, easy-to-fill gaps so users feel motivated to resolve the unfinished state. `[Source]` Frame forms as natural-language sentences ("fill in the blanks") to improve fluency, and supply strong initial building blocks while giving users creative autonomy in how they complete the remaining gap. `[Source]`

## 6. Rationale and user psychology
Seeing an incomplete or slightly out-of-order pattern creates mild mental tension that people naturally want to resolve. `[Source]` The source links this to cognitive dissonance (discomfort with unresolved inconsistency), the Zeigarnik effect (stronger memory and pull toward unfinished tasks), and self-actualization (the drive toward completion). `[Source]` Motivation rises when the gap looks obvious, small, and close to finished. `[Source]`

## 7. Anatomy and visual structure
- **Pre-populated frame:** Surrounding context, starter blocks, or sentence scaffolding already in place. `[Source]`
- **Targeted gap(s):** Visually distinct empty slot, blank input, or missing step inviting completion. `[Source]`
- **Completion cue:** Immediate visual resolution when the gap is filled. `[Inferred]`

## 8. Interaction flow and state transitions
1. System presents a mostly structured artifact or sentence with one or a few clear gaps. `[Source]`
2. User immediately sees what is missing and why it matters in context. `[Source]`
3. User fills the gap (selecting an option, typing a phrase, or adding a final item). `[Source]`
4. System transitions the artifact to a visibly complete, coherent state. `[Inferred]`

## 9. Layout, spacing, and placement
- Keep surrounding context and inline blanks aligned on a clean baseline with enough spacing so inputs look approachable rather than cramped. `[Inferred]`
- Limit the number of simultaneous gaps per view so the task feels close to done rather than overwhelming. `[Inferred]`

## 10. Copy and microcopy guidelines
- Write natural, grammatically fluent sentences around inline inputs so users understand the exact format and meaning without reading separate help text. `[Source]`
- Keep prompts concise and action-oriented. `[Inferred]`

## 11. Responsive and mobile adaptation
- Wrap inline sentence-style inputs cleanly across lines on narrow screens and ensure each blank meets minimum touch-target sizing. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Pair every inline blank input with an explicit programmatic `<label>` or `aria-label` (for example, using `aria-labelledby` combining the surrounding sentence fragments) so screen reader users hear full context. `[External standard]`
- Ensure keyboard `Tab` order follows visual sentence order. `[External standard]`

## 13. Edge cases and error handling
- **Optional vs. required blanks:** Clearly mark optional gaps so users are not misled into thinking an optional step is mandatory. `[Inferred]`
- **Invalid inline input:** Display validation messages cleanly below the sentence without breaking inline line-wrapping. `[Inferred]`

## 14. Performance and loading behavior
- Render pre-populated templates and inline controls immediately without layout shift as options load. `[Inferred]`

## 15. Analytics and instrumentation
- Track completion rates and time-to-complete for gap-based prompts compared to standard forms to verify reduced friction. `[Inferred]`

## 16. Security and privacy considerations
- Never pre-populate or imply consent in intentional-gap forms; require explicit, informed user selection for privacy and sharing choices. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Leaving too many gaps, which turns a motivating nudge into a tedious form. `[Inferred]`
- Creating fake "incomplete" warnings (such as permanent 90% profile bars) for optional data users have no reason to provide. `[Inferred]`
- Breaking natural reading order in fill-in-the-blank layouts for screen readers or mobile viewports. `[Inferred]`

## 18. Implementation checklist
- [ ] Frame the task with clear surrounding context and starter blocks. `[Source]`
- [ ] Make the missing gap obvious and low-effort to complete. `[Source]`
- [ ] Use fluent sentence structure where appropriate, with accessible labels. `[Source]` `[External standard]`
- [ ] Allow creative or autonomous input where users benefit from control. `[Source]`

## 19. Verification and testing criteria
- Verify users can identify what is missing within seconds without extra instructions. `[Inferred]`
- Verify screen readers announce each inline blank with its full contextual meaning. `[External standard]`

## 20. Examples and industry usage
- The source page documents 3 screenshots showing fill-in-the-blank and structured gap interfaces. `[Source]`

## 21. Related patterns
- [Fill in the Blanks](fillintheblanks.md) (UI form pattern implementing sentence-style gaps) `[Source]` `[Inferred]`
- [Zeigarnik Effect](zeigarnik-effect.md) (underlying memory and tension from incomplete tasks) `[Source]`
- [Goal-Gradient Effect](completion.md) (increased motivation near completion) `[Source]` `[Inferred]`
- [Completeness Meter](completenessmeter.md) (visualizing remaining gaps toward 100%) `[Inferred]`

## 22. Ethical considerations
- Respect user intent: never manufacture false guilt or nagging reminders over skipped optional fields. `[Inferred]`
- Keep persuasive framing transparent so users still make free, informed decisions rather than being funneled into unwanted commitments. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Intentional-gaps `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - L. Festinger (1957), *A Theory of Cognitive Dissonance* (Peterson & Company) `[Source]`
  - B. Zeigarnik (1927), *Über das Behalten von erledigten und unerledigten Handlungen* (Psychologische Forschung) `[Source]`
  - Learning Loop, *Intentional Gaps* (https://learningloop.io/plays/psychology/intentional-gaps) `[Source]`
