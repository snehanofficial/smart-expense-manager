# Praise

## 1. Pattern identity
- **Name:** Praise `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay rewards `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Praise `[Source]`
- **Source completeness:** complete (2 screenshots on the page) `[Source]`

## 2. Problem summary
Users performing unfamiliar or multi-step actions often feel uncertain whether they are on the right track unless the interface explicitly affirms a job well done. `[Source]`

## 3. When to use
- Use when users need clear guidance on which behaviors are effective or desired. `[Source]`
- Use to reinforce specific positive actions over less helpful ones. `[Source]`
- Use to reassure users they are on the right path and maintain momentum. `[Source]`

## 4. When not to use
- Do not lavish exaggerated praise on trivial, mechanical clicks (such as saving a single setting), which quickly feels insincere or patronizing. `[Inferred]`
- Do not use praise as a substitute for clear, factual confirmation in high-stakes transactions (such as medical orders or financial transfers). `[Inferred]`

## 5. Solution overview
Deliver explicit positive feedback (through clear statements, graphics, micro-animations, or subtle sound effects) at moments where users need reassurance or affirmation. `[Source]` Evaluate each step in the user journey by asking what the user needs to know, what they want to feel, and whether praise reinforces the right behavior toward their own goal. `[Source]`

## 6. Rationale and user psychology
Praise is a lightweight form of positive reward feedback, standing in contrast to blame or derogation (negative feedback). `[Source]` Users interpret praise simply: the system has evaluated their action and approves, reducing uncertainty and sustaining forward momentum. `[Source]`

## 7. Anatomy and visual structure
- **Affirmation cue:** Concise positive copy, checkmark/illustration, sound, or micro-interaction. `[Source]`
- **Context link:** Brief reference to what succeeded so the feedback teaches as well as rewards. `[Inferred]`

## 8. Interaction flow and state transitions
1. User completes a meaningful action or milestone. `[Source]`
2. System evaluates the outcome and displays timely, proportionate praise. `[Source]`
3. User feels reassured and continues smoothly to the next step. `[Source]`

## 9. Layout, spacing, and placement
- Place praise inline near the completed action or in a brief success state so the user connects the affirmation directly to what they just did. `[Inferred]`

## 10. Copy and microcopy guidelines
- Keep praise authentic, specific, and proportionate to the effort (for example, "Nice! Your first report is ready to share" rather than over-the-top superlatives). `[Inferred]`

## 11. Responsive and mobile adaptation
- Keep celebratory graphics compact on mobile so confirmation messages and next-step buttons remain visible without scrolling. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Announce praise messages via `aria-live="polite"` without stealing focus, pair any audio cue with visible text, and respect `prefers-reduced-motion` for celebratory graphics. `[External standard]`

## 13. Edge cases and error handling
- **False praise on partial failure:** Never show celebratory praise if part of the submission failed or was only saved locally offline; reflect actual state accurately. `[Inferred]`

## 14. Performance and loading behavior
- Render inline confirmation and praise immediately after action completion without blocking the next interaction. `[Inferred]`

## 15. Analytics and instrumentation
- Track drop-off rates before and after key praise moments to verify reassurance improves completion rather than slowing users down. `[Inferred]`

## 16. Security and privacy considerations
- Do not include sensitive personal details in celebratory banners or shareable praise cards by default. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Overusing confetti and superlatives for every minor click until praise loses all meaning. `[Inferred]`
- Praising actions that serve the company's metric rather than the user's goal. `[Source]` `[Inferred]`
- Blaming or shaming users when an action fails instead of offering constructive guidance. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Audit key user journey moments to identify where reassurance helps most. `[Source]`
- [ ] Match praise intensity to the significance of the user's achievement. `[Inferred]`
- [ ] Pair visual or audio cues with clear, accessible text. `[External standard]`
- [ ] Ensure praise never blocks or delays the next action. `[Inferred]`

## 19. Verification and testing criteria
- Verify praise appears only when the underlying action genuinely succeeds. `[Inferred]`
- Verify screen readers announce success feedback politely and reduced-motion settings are respected. `[External standard]`

## 20. Examples and industry usage
- The source page documents 2 screenshots illustrating explicit positive feedback statements and graphics. `[Source]`

## 21. Related patterns
- [Fixed rewards](fixed-rewards.md) (parent reward category listing praise as a primary reward type) `[Source]`
- [Success State](successstate.md) (UI pattern for confirming completed actions) `[Inferred]`
- [Delighters](delighters.md) (unexpected playful positive touches) `[Inferred]`
- [Feedback Loops](feedback-loops.md) (continuous action-response reinforcement) `[Inferred]`

## 22. Ethical considerations
- Praise should feel honest and respectful; avoid sycophantic flattery or emotional manipulation designed to lower a user's guard before an upsell or data-sharing prompt. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Praise `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - Jesse Schell, *The Art of Game Design: A Book of Lenses* (Carnegie Mellon University) `[Source]`
