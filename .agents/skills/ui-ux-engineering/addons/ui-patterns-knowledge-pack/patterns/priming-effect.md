# Priming Effect

## 1. Pattern identity
- **Name:** Priming Effect `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Other cognitive biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/priming-effect `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
Users' subsequent judgments, emotions, and choices are unconsciously influenced by words, metaphors, colors, or imagery they encountered just beforehand. `[Source]`

## 3. When to use
- Use to create cognitive fluency by introducing relevant visual metaphors, tone, or concepts before a related decision step. `[Source]`
- Use to evoke an appropriate emotional state (calm, trust, focus) that aligns with the user's upcoming task. `[Source]`

## 4. When not to use
- Do not use subliminal/masked priming or manipulative emotional triggers to steer users against their interests. `[Source]` `[Inferred]`
- Do not rely on priming as a reliable long-term behavioral lever; the source notes long-term priming effects have faced scientific scrutiny, whereas short-term semantic/associative priming is well established. `[Source]`

## 5. Solution overview
Align early interface cues (imagery, video, color, and conceptual metaphors) with the mental model and emotional tone of the target decision so downstream options feel natural and easy to process. `[Source]`

## 6. Rationale and user psychology
Exposure to a stimulus activates related concepts in memory, making subsequent related information faster to recognize and easier to process (cognitive fluency). `[Source]` The source distinguishes several forms: conceptual, semantic, non-associative semantic, perceptual, associative, masked, repetitive, and reverse priming (where users notice an overt attempt to prime them and overcorrect in the opposite direction). `[Source]`

## 7. Anatomy and visual structure
- **Priming stimulus:** Contextual hero imagery, metaphor, color palette, or introductory copy preceding a decision. `[Source]`
- **Target decision surface:** Downstream options or forms whose concepts echo the earlier cue. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User encounters an introductory visual, metaphor, or phrase. `[Source]`
2. Related associations activate in memory, increasing fluency for matching concepts. `[Source]`
3. When the user reaches the subsequent choice, aligned options feel more familiar and intuitive. `[Source]`

## 9. Layout, spacing, and placement
- Place priming cues naturally in the preceding step (e.g., onboarding welcome screen or section header) rather than jarring, unrelated banners. `[Inferred]`

## 10. Copy and microcopy guidelines
- Use consistent terminology and conceptual metaphors across introductory screens and action buttons to maintain semantic fluency. `[Source]` `[Inferred]`
- Avoid heavy-handed repetition that triggers reverse priming (user pushback). `[Source]`

## 11. Responsive and mobile adaptation
- Ensure priming imagery and headers scale cleanly without pushing core actions off-screen on mobile. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Provide meaningful `alt` text for priming imagery so screen reader users receive the same contextual framing without visual clutter. `[External standard]`

## 13. Edge cases and error handling
- **Reverse priming:** If users perceive an obvious, heavy-handed attempt to steer them, they may deliberately choose the opposite option. `[Source]`

## 14. Performance and loading behavior
- Optimize hero images and video primes so they load smoothly without delaying interactive controls. `[Inferred]`

## 15. Analytics and instrumentation
- Test whether introductory framing improves task comprehension and completion without increasing post-decision regret. `[Inferred]`

## 16. Security and privacy considerations
- Do not use personalized behavioral priming derived from sensitive or undisclosed user profiling. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Using masked/subliminal flashes or deceptive emotional imagery to induce fear or urgency. `[Source]` `[Inferred]`
- Inconsistent metaphors between the intro screen and the actual UI controls, which breaks cognitive fluency. `[Inferred]`

## 18. Implementation checklist
- [ ] Align imagery, metaphors, and vocabulary with the user's mental model. `[Source]`
- [ ] Keep priming cues subtle and authentic to avoid reverse priming. `[Source]`
- [ ] Provide descriptive `alt` text for contextual visuals. `[External standard]`

## 19. Verification and testing criteria
- Verify that introductory visuals and copy help users understand the upcoming workflow accurately. `[Inferred]`

## 20. Examples and industry usage
- The source cites semantic/associative priming research (Meyer, 2014; Reisberg, 2007), Kahneman's 2012 call for robustness checks on long-term priming, and lists 8 priming types. `[Source]`

## 21. Related patterns
- [Conceptual Metaphor](conceptual-metaphor.md) (using familiar metaphors to shape understanding) `[Source]`
- [Framing](framing.md) (shaping judgment through how facts are presented) `[Inferred]`
- [Permission Priming](permissionpriming.md) (preparing users with context before OS permission prompts) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Using masked/subliminal cues or fear-inducing imagery to bypass rational evaluation is unethical and often backfires via reverse priming. `[Source]` `[Inferred]`
- **Informed consent:** Priming should clarify context and support comprehension, not covertly steer users into unwanted purchases or data sharing. `[Inferred]`
- **Helpful vs. manipulative nudging:** Helpful nudging uses clear metaphors and calm tone to reduce cognitive friction; manipulative nudging exploits unconscious triggers to override user intent. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/priming-effect `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Wikipedia (Priming); Verywell Mind (Kendra Cherry); The Decision Lab (Priming); Reisberg (2007); Meyer (2014); Learning Loop (Priming Effect). `[Source]`
