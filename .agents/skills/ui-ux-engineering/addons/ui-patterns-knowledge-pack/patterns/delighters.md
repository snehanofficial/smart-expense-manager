# Delighters

## 1. Pattern identity
- **Name:** Delighters `[Source]`
- **Also known as:** Exciters, Novelty & Surprise `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay rewards `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/delighters `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
Products that only meet baseline functional expectations blur together in crowded markets and fail to create memorable emotional impressions. `[Source]`

## 3. When to use
- Use to differentiate a product from similar competitors in a crowded market. `[Source]`
- Use to create memorable, positive moments that strengthen recall and word-of-mouth. `[Source]`

## 4. When not to use
- Do not add playful surprises or humor to critical failure, security, medical, financial-loss, or emergency states where users need calm clarity. `[Inferred]`
- Do not prioritize delighters before core usability, reliability, and performance work properly. `[Inferred]`

## 5. Solution overview
Introduce small, unexpected, playful touches (such as witty microcopy, subtle easter eggs, thoughtful gifts, or celebratory moments) in moderation. `[Source]` Keep novelty calibrated so it refreshes attention and overcomes habituation without overwhelming the user or turning into visual noise. `[Source]`

## 6. Rationale and user psychology
In the Kano model, delighters ("exciters") are unstated, unexpected qualities that generate strong satisfaction when present without causing dissatisfaction when absent. `[Source]` Grounded in intrinsic motivation and Self-Determination Theory, moderate novelty and surprise stimulate curiosity, exploratory behavior, and positive recall, whereas excessive novelty becomes aversive and overwhelming. `[Source]`

## 7. Anatomy and visual structure
- **Core functional baseline:** Reliable, expected workflow that works without the delighter. `[Source]` `[Inferred]`
- **Unexpected touch:** Subtle micro-interaction, copy detail, easter egg, or bonus gift surfaced at an opportune moment. `[Source]`
- **Non-blocking delivery:** Lightweight presentation that never interrupts the user's primary task. `[Inferred]`

## 8. Interaction flow and state transitions
1. User completes a routine action or explores an area of the interface. `[Source]` `[Inferred]`
2. System reveals a small, unexpected, context-appropriate delight (such as a warm compliment, subtle animation, or easter egg). `[Source]`
3. User experiences a brief positive surprise without losing task momentum. `[Inferred]`

## 9. Layout, spacing, and placement
- Tuck delighters into natural resting moments (empty states, completion confirmations, loading transitions, or subtle secondary corners) rather than obstructing active forms. `[Inferred]`

## 10. Copy and microcopy guidelines
- Keep playful copy brief, warm, and human; never sacrifice clarity of the primary message for a joke. `[Inferred]`

## 11. Responsive and mobile adaptation
- Ensure animations or easter eggs do not trigger accidental taps, layout shifts, or battery drain on mobile devices. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Respect `prefers-reduced-motion` for all celebratory animations or visual surprises. `[External standard]`
- Ensure decorative delighters do not clutter screen reader output (`aria-hidden="true"` for purely visual flourishes) and never hijack focus. `[External standard]`

## 13. Edge cases and error handling
- **Overuse:** Rotate or retire seasonal/novelty touches before repetition turns them stale or annoying. `[Source]` `[Inferred]`
- **Context sensitivity:** Suppress playful microcopy automatically when the user encounters repeated errors or urgent issues. `[Inferred]`

## 14. Performance and loading behavior
- Keep delighter assets (SVGs, micro-animations) lightweight and lazy-loaded so they never slow down core Time to Interactive. `[Inferred]`

## 15. Analytics and instrumentation
- Measure qualitative sentiment, sharing/word-of-mouth referrals, and task-completion impact to confirm delighters help rather than distract. `[Source]` `[Inferred]`

## 16. Security and privacy considerations
- Do not use invasive personal data to manufacture "creepy" surprise personalization. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Flooding every screen with animations, confetti, and jokes ("too much novelty"). `[Source]`
- Adding cute error messages that fail to explain how to fix a real problem. `[Inferred]`
- Shipping delighters while basic performance or reliability is broken. `[Inferred]`

## 18. Implementation checklist
- [ ] Confirm core functionality and usability are solid first. `[Inferred]`
- [ ] Place small, unexpected touches in low-friction, appropriate moments. `[Source]` `[Inferred]`
- [ ] Keep novelty moderate so it never overwhelms the interface. `[Source]`
- [ ] Respect `prefers-reduced-motion` and keep surprises non-blocking. `[External standard]`

## 19. Verification and testing criteria
- Verify delighters never block keyboard navigation, screen readers, or core task completion. `[External standard]`
- Verify animations respect `prefers-reduced-motion: reduce`. `[External standard]`

## 20. Examples and industry usage
- The source page notes 0 screenshots and cites the Kano model (such as complimentary champagne on arrival, hotel/plane Wi-Fi when it was novel, or early touchscreens) alongside playful microcopy, easter eggs, and virtual gifts. `[Source]`

## 21. Related patterns
- [Hedonic Adaptation](hedonic-adaptation.md) (habituation that moderate novelty helps overcome) `[Source]` `[Inferred]`
- [Praise](praise.md) (affirming user effort) `[Inferred]`
- [Storytelling](storytelling.md) (memorable narrative spectacles) `[Inferred]`
- [Variable Rewards](variable-rewards.md) (unpredictable surprises) `[Inferred]`
### Suitable alternatives & selection trade-offs
- **Core reliability & [Praise](praise.md):** Fix baseline usability, speed, and clear confirmation states first; Delighters enhance already solid workflows and fail badly when used to mask broken mechanics. `[Original recommendation]`

## 22. Ethical considerations
- Delighters should create genuine, harmless joy without disguised upsells, manipulative guilt, or coercive engagement traps. `[Inferred]`
- Never use fake "surprise gifts" (such as pre-selected paid add-ons or disguised trial traps) as dark patterns. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/delighters `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - Jared Spool (2013), *Using the Kano Model to Build Delightful UX* (http://talks.ui-patterns.com/videos/jared-spool-on-using-the-kano-model-to-build-delightful-ux) `[Source]`
  - Jean Claude Grosjean (2009), *The KANO model... so good for User Experience* `[Source]`
  - Ludden, Schifferstein & Hekket (2008), *Surprise as a design strategy*, Design Issues 24(2):28-38 `[Source]`
  - E. Deci & R. Ryan (1985), *Intrinsic Motivation and Self-Determination in Human Behavior* (Plenum Press) `[Source]`
  - Learning Loop, *Delighters* (https://learningloop.io/plays/psychology/delighters) `[Source]`
  - Anders Toxboe, *Self-Determination Theory* at Learning Loop (https://learningloop.io/glossary/self-determination-theory-sdt) `[Source]`
