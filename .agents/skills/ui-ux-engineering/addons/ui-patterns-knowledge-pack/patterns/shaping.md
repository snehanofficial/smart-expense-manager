# Shaping

## 1. Pattern identity
- **Name:** Shaping `[Source]`
- **Also known as:** Conditioning `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Fundamentals of rewards `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/shaping `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
A target behavior is often too complex or intimidating for users to perform all at once, causing them to avoid starting. `[Source]`

## 3. When to use
- Use when helping users adopt an overwhelming or complex target behavior by breaking it into small, sequential steps that gradually approximate the final goal. `[Source]`

## 4. When not to use
- Do not force experienced users through elementary shaping steps they have already mastered. `[Inferred]`
- Do not use conditioning or punishment loops to coerce users into actions that conflict with their own goals. `[Inferred]`

## 5. Solution overview
Define the final target behavior clearly, then decompose it into a sequence of progressively closer approximations. `[Source]` Start with a tiny, low-effort first step and reinforce it immediately; as the user masters each stage, shift reinforcement only to behaviors closer to the final target until the full target behavior is established. `[Source]`

## 6. Rationale and user psychology
Introduced by B.F. Skinner (1953) in operant conditioning, shaping (successive approximation) builds complex behavior by rewarding early attempts that resemble the goal and gradually raising the bar. `[Source]` Unlike classical conditioning (where stimuli occur regardless of behavior), shaping ties positive or negative reinforcement directly to user actions moving closer to the target. `[Source]`

## 7. Anatomy and visual structure
- **Target behavior definition:** Clear end-state the user is working toward. `[Source]`
- **Graded step sequence:** Micro-steps ordered from easiest approximation to full target behavior. `[Source]`
- **Step-level reinforcement:** Immediate positive feedback (or removal of friction) at each stage. `[Source]`

## 8. Interaction flow and state transitions
1. System introduces the smallest, least intimidating approximation of the target behavior. `[Source]`
2. User completes the micro-step and receives immediate positive reinforcement. `[Source]`
3. System advances the requirement slightly toward a closer approximation of the target behavior. `[Source]`
4. Process repeats until the user performs the full target behavior comfortably and consistently. `[Source]`

## 9. Layout, spacing, and placement
- Present only the current approximation step prominently while showing a lightweight overview of upcoming stages so the path feels manageable. `[Inferred]`

## 10. Copy and microcopy guidelines
- Keep early prompts ultra-specific and low-stakes (for example, "Write one sentence" before "Publish your first post"). `[Inferred]`

## 11. Responsive and mobile adaptation
- Structure each approximation step as a focused single-screen or single-card interaction on mobile viewports. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure each step's controls, feedback messages, and progression indicators are keyboard-operable and announced clearly to assistive technologies. `[External standard]`

## 13. Edge cases and error handling
- **Stalled progression:** If a user repeatedly fails at a higher approximation step, let them step back to an easier practice tier instead of punishing them. `[Inferred]`

## 14. Performance and loading behavior
- Keep transitions between shaping steps instant so reinforcement feels tightly coupled to the user's action. `[Inferred]`

## 15. Analytics and instrumentation
- Measure step-by-step drop-off across the shaping funnel to identify where the jump between approximations is too steep. `[Inferred]`

## 16. Security and privacy considerations
- Store user progression states securely and avoid exposing early failed attempts publicly. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Making the first step too large or intimidating. `[Source]`
- Relying on harsh punishments rather than positive reinforcement or friction removal during learning. `[Inferred]`
- Keeping rewards permanently stuck on trivial beginner steps instead of advancing expectations. `[Source]`

## 18. Implementation checklist
- [ ] Define the exact target behavior with the user's goal in mind. `[Source]`
- [ ] Break the behavior into small, ordered approximations. `[Source]`
- [ ] Reinforce early steps immediately, then shift reinforcement toward closer approximations. `[Source]`
- [ ] Allow users to skip ahead if they already perform the target behavior. `[Inferred]`

## 19. Verification and testing criteria
- Verify novices can complete the first step with minimal friction and understand how it leads to the next stage. `[Source]` `[Inferred]`
- Verify each step's feedback fires immediately upon completion. `[Inferred]`

## 20. Examples and industry usage
- The source page notes 0 screenshots and cites public speaking as an example (starting by simply standing on stage, then saying hello, before delivering a full talk). `[Source]`

## 21. Related patterns
- [Appropriate Challenge](appropriate-challenge.md) (matching step difficulty to rising skill) `[Inferred]`
- [Levels](levels.md) (structuring graded stages) `[Inferred]`
- [Praise](praise.md) (positive reinforcement for each step) `[Inferred]`
- [Onboarding Checklist](onboardingchecklist.md) (UI pattern for staged onboarding steps) `[Inferred]`

## 22. Ethical considerations
- Conditioning techniques carry high manipulation risk if used to shape compulsive spending, excessive screen time, or non-consensual data sharing. `[Inferred]`
- Only apply shaping to goals the user has explicitly chosen (such as learning a skill, building a healthy habit, or mastering a tool), and be transparent about the progression path. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/shaping `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - B. F. Skinner (1953), *Science and human behavior*, pp. 92-93 (Macmillan) `[Source]`
  - G. B. Peterson (2004), *A day of great illumination: B.F. Skinner's discovery of shaping*, Journal of the Experimental Analysis of Behavior 82:317-328 `[Source]`
  - Wikipedia, *Operant conditioning* (https://en.wikipedia.org/wiki/Operant_conditioning) `[Source]`
  - Wikipedia, *Shaping (psychology)* (https://en.wikipedia.org/wiki/Shaping_(psychology)) `[Source]`
