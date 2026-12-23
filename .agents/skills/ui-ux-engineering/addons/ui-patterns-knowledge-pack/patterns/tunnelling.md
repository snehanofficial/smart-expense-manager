# Tunnelling

## 1. Pattern identity
- **Name:** Tunnelling `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Perception and memory `[Source]`
- **Subcategory:** Attention `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Tunnelling `[Source]`
- **Source completeness:** complete (3 screenshots noted on source page) `[Source]`

## 2. Problem summary
Guiding users through a structured, step-by-step experience removes distractions and creates opportunities to inform or persuade them along the way. `[Source]`

## 3. When to use
- Use when you want to close off detours from a target behavior or completion goal. `[Source]`
- Use when the user has already decided to carry out an action and needs help staying focused until completion. `[Source]`
- Use when designing a conversion, onboarding, or multi-step setup flow where competing navigation links would cause drop-off. `[Source]` `[Inferred]`

## 4. When not to use
- Do not use when users need to compare options freely, explore non-linearly, or jump between unrelated tasks. `[Inferred]`
- Do not trap users in a tunnel they did not choose to enter, or hide essential exit or cancel controls. `[Inferred]`

## 5. Solution overview
Lead users through a predetermined sequence of steps while removing unnecessary navigation, sidebars, and unrelated actions that could pull attention away from completing the flow. `[Source]` Keep the user's sense of agency intact by making entry voluntary and progress transparent. `[Source]` `[Inferred]`

## 6. Rationale and user psychology
Once people freely commit to a process, they value consistency and tend to follow through with each step rather than abandon it partway. `[Source]` By narrowing the environment to a single path, the interface reduces decision fatigue and exposes users to key information they might otherwise skip. `[Source]` `[Inferred]`

## 7. Anatomy and visual structure
- **Focused viewport:** Main content area stripped of global navigation, promotional banners, and secondary links. `[Source]` `[Inferred]`
- **Step container:** Single-purpose screen or card presenting one decision or input group at a time. `[Inferred]`
- **Progress indicator:** Step counter or bar showing current position and remaining steps. `[Inferred]`
- **Primary and exit controls:** Prominent "Continue" / "Next" action paired with a clear, non-deceptive way to go back or cancel. `[Inferred]`

## 8. Interaction flow and state transitions
1. User voluntarily initiates a goal-oriented flow (such as checkout, signup, or guided setup). `[Source]` `[Inferred]`
2. Interface transitions into a distraction-free, linear sequence of steps. `[Source]`
3. At each step, the user views focused information or completes a single action before advancing. `[Source]`
4. Upon completing the final step, the tunnel concludes with a confirmation state and restores normal navigation. `[Inferred]`

## 9. Layout, spacing, and placement
- Center the step content in a clean, single-column layout with generous whitespace to reinforce focus. `[Inferred]`
- Replace the full site header with a minimal header (logo, step progress, and exit/help link) so users do not accidentally navigate away. `[Inferred]`

## 10. Copy and microcopy guidelines
- Keep step headings action-oriented and specific to the current decision. `[Inferred]`
- Explain why each step matters, especially if you introduce educational or persuasive content mid-flow. `[Source]` `[Inferred]`
- Label exit or back actions honestly rather than using guilt-inducing ("confirm-shaming") copy. `[Inferred]`

## 11. Responsive and mobile adaptation
- Use full-screen step views on mobile with sticky bottom primary actions so users can advance comfortably with one thumb. `[Inferred]`
- Keep each step short enough to avoid excessive vertical scrolling on small viewports. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure logical focus order across steps, moving focus to the new step heading or main container when advancing. `[External standard]`
- Provide keyboard-accessible back and cancel controls, and announce step changes to screen readers using live regions or updated page titles. `[External standard]`

## 13. Edge cases and error handling
- Preserve entered data if the user steps backward or temporarily leaves the tunnel so progress is not lost. `[Inferred]`
- Validate inputs inline at each step rather than waiting until the end of the tunnel to surface errors. `[Inferred]`

## 14. Performance and loading behavior
- Preload or transition smoothly between steps so momentum is not broken by slow full-page reloads. `[Inferred]`

## 15. Analytics and instrumentation
- Track step-by-step entry, completion, back-navigation, and drop-off rates to identify where friction or persuasive copy causes abandonment. `[Inferred]`

## 16. Security and privacy considerations
- If the tunnel collects sensitive personal or payment details, clearly indicate secure handling and allow users to review data before final submission. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Removing the back button or close button so users feel trapped. `[Inferred]`
- Stuffing unrelated upsells or forced opt-ins into a tunnel that the user entered for a different purpose. `[Inferred]`
- Breaking user trust by hiding total costs or terms until the final step. `[Inferred]`

## 18. Implementation checklist
- [ ] Verify that entry into the tunnel is triggered by an explicit user choice. `[Source]` `[Inferred]`
- [ ] Strip non-essential navigation and competing links from tunnel views. `[Source]`
- [ ] Provide clear step progress, back navigation, and an obvious exit path. `[Inferred]`
- [ ] Persist user state across step transitions and accidental refreshes. `[Inferred]`

## 19. Verification and testing criteria
- Confirm users can complete the flow end-to-end without encountering dead ends or unexpected detours. `[Inferred]`
- Verify keyboard-only and screen-reader users can advance, go back, and exit cleanly. `[External standard]`
- Measure whether completion rates improve compared to an unguided flow without increasing post-completion regret or cancellations. `[Inferred]`

## 20. Examples and industry usage
- Multi-step e-commerce checkouts, guided fitness or onboarding programs, and structured account setup flows. `[Source]` `[Inferred]`

## 21. Related patterns
- [Wizard](wizard.md)
- [Steps Left](stepsleft.md)
- [Reduction](reduction.md)
- [Sequencing](sequencing.md)
- [Commitment & Consistency](commitment-consistency.md)

## 22. Ethical considerations
Tunnelling intentionally restricts user freedom and exposes users to predetermined logic and persuasive messaging. `[Source]` Use it only when the user has freely chosen the goal and benefits from a streamlined path. `[Source]` `[Inferred]` Never use tunnelling as a dark pattern to hide cancellation controls, sneak in unwanted subscriptions, or coerce users into commitments they cannot easily reverse. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Tunnelling (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- Amanda Shiga, *Persuasion and Information Architecture*
- B.J. Fogg, *Persuasive Technology: Using Computers to Change What We Think and Do*, Morgan Kaufmann, 2003
- Learning Loop, *Tunneling* persuasive technique: https://learningloop.io/plays/psychology/tunneling
