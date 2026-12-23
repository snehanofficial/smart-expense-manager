# Sequencing

## 1. Pattern identity
- **Name:** Sequencing `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Perception and memory `[Source]`
- **Subcategory:** Comprehension `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Sequencing `[Source]`
- **Source completeness:** complete (0 screenshots noted on source page) `[Source]`

## 2. Problem summary
Complex activities feel overwhelming when presented all at once; breaking them into small, ordered actions makes users far more likely to start and finish. `[Source]`

## 3. When to use
- Use when helping users complete complex, multi-part tasks. `[Source]`
- Use when you want to increase completion rates across an entire workflow. `[Source]`
- Use when creating a focused tunnel that shows only what is needed for the current step. `[Source]`

## 4. When not to use
- Do not split a trivial 2-3 field form into multiple artificial pages just to create a sequence; unnecessary clicks add friction. `[Inferred]`
- Do not force a rigid sequence on expert users performing non-linear editing or comparison tasks. `[Inferred]`

## 5. Solution overview
Decompose complex tasks into small, clearly scoped subtasks arranged in logical order, and communicate upfront how many steps remain. `[Source]` Use earlier inputs to conditionally skip or remove later steps that are no longer relevant, keeping each step focused on only what the user needs right now. `[Source]`

## 6. Rationale and user psychology
Human working memory can only hold a limited amount of information while reasoning and making decisions. `[Source]` Breaking a large goal into bite-sized subtasks with clear objectives lowers cognitive load and makes taking the next step feel manageable. `[Source]`

## 7. Anatomy and visual structure
- **Sequence header / step indicator:** Clear expectation-setter showing current step and total steps (e.g., "Step 2 of 4"). `[Source]` `[Inferred]`
- **Subtask workspace:** Focused view containing only the inputs or decisions for the current objective. `[Source]`
- **Conditional branching:** Logic that dynamically omits irrelevant downstream steps based on prior answers. `[Source]`

## 8. Interaction flow and state transitions
1. User starts a complex task and sees the total scope or initial step clearly framed. `[Source]`
2. User completes one small, well-defined subtask and advances. `[Source]`
3. System evaluates prior input and skips any unnecessary subsequent steps. `[Source]`
4. User completes the final step and receives confirmation. `[Inferred]`

## 9. Layout, spacing, and placement
- Keep each step visually uncluttered with a single primary objective and consistent placement for "Back" and "Continue" controls. `[Inferred]`

## 10. Copy and microcopy guidelines
- Give each step a clear objective title and explain how many steps remain so users know what to expect. `[Source]`

## 11. Responsive and mobile adaptation
- Sequencing is particularly effective on mobile, where splitting long forms into single-topic screens prevents endless scrolling and keyboard fatigue. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Update the page title or announce the new step heading via an ARIA live region on step transitions, and maintain logical focus management. `[External standard]`

## 13. Edge cases and error handling
- If conditional branching changes the total step count mid-flow, update the progress indicator smoothly without making the user feel like steps were added as a penalty. `[Inferred]`
- Preserve completed step data if the user navigates backward to change an earlier answer. `[Inferred]`

## 14. Performance and loading behavior
- Keep transitions between steps fast (under 200ms) so the sequence feels fluid rather than sluggish. `[Inferred]`

## 15. Analytics and instrumentation
- Track completion and drop-off per step to spot subtasks that are still too large or unclear. `[Inferred]`

## 16. Security and privacy considerations
- Not stated in source. Enforce step authorization and data validation server-side across sequenced workflows rather than assuming users execute client steps in strict order. `[Original recommendation]`

## 17. Anti-patterns and common mistakes
- Asking for information the system already knows or can derive, instead of removing unnecessary steps. `[Source]`
- Hiding the total number of steps so users have no idea how long the process will take. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Break complex workflows into small subtasks with clear individual objectives. `[Source]`
- [ ] Communicate expected length or remaining steps upfront. `[Source]`
- [ ] Conditionally skip irrelevant steps based on earlier user input. `[Source]`

## 19. Verification and testing criteria
- Verify that conditional branching accurately skips unneeded steps and preserves data when going back. `[Inferred]`
- Confirm screen readers announce step changes and progress updates clearly. `[External standard]`

## 20. Examples and industry usage
- Tax-filing wizards, insurance quote flows, and multi-step SaaS workspace onboarding that adapts to team size or role. `[Inferred]`

## 21. Related patterns
- [Wizard](wizard.md)
- [Steps Left](stepsleft.md)
- [Tunnelling](tunnelling.md)
- [Reduction](reduction.md)
- [Chunking](chunking.md)

## 22. Ethical considerations
Be honest about the length and requirements of a sequence upfront; do not lure users into a "quick 2-step" flow that secretly expands into a long series of upsells or data-collection screens. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Sequencing (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- Karl H. Pribram, George A. Miller & Eugene Galanter (1960), *Plans and the structure of behavior*, New York: Holt, Rinehart and Winston, p. 65
- B. Crandall et al. (2006), *Working Minds: A Practitioner's Guide to Cognitive Task Analysis*, MIT Press
- Interaction Design Foundation, *How to improve your UX designs with Task Analysis*: https://www.interaction-design.org/literature/article/task-analysis-a-ux-designer-s-best-friend
- Wikipedia, *Working memory*: https://en.wikipedia.org/wiki/Working_memory
- Learning Loop, *Sequencing*: https://learningloop.io/plays/psychology/sequencing
