# Temptation Bundling

## 1. Pattern identity
- **Name:** Temptation Bundling `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Other cognitive biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/temptation-bundling `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
Users struggle to start or sustain effortful, beneficial "should" tasks unless those tasks are paired with an immediately enjoyable "want" activity. `[Source]`

## 3. When to use
- Use to help users overcome procrastination on healthy habits, learning, or necessary chores by unlocking an enjoyable reward during or immediately after the task. `[Source]`
- Use in workplace, fitness, or productivity tools where sustainable extrinsic perks make compliance more pleasant. `[Source]`

## 4. When not to use
- Do not bundle addictive or harmful "wants" (e.g., gambling-style loops) with routine tasks. `[Inferred]`
- Do not make the reward distract dangerously from safety-critical tasks (e.g., video entertainment while driving or operating machinery). `[Inferred]`

## 5. Solution overview
Pair a long-term beneficial "should" behavior (requiring willpower) with an instantly gratifying "want" (such as entertainment, treats, or exclusive content), optionally gating access to the "want" by context, location, or task completion. `[Source]`

## 6. Rationale and user psychology
When intrinsic motivation for a difficult chore is too weak in the moment, coupling it with an immediate, enjoyable extrinsic reward bridges the gap between present desire and long-term benefit. `[Source]` Research by Milkman et al. (2014) and Kirgios et al. (2020) shows that restricting a tempting audiobook or show to gym visits significantly increases exercise adherence. `[Source]`

## 7. Anatomy and visual structure
- **Core "should" task:** The beneficial activity the user wants to complete (workout, review, study session). `[Source]`
- **Bundled "want" unlock:** The enjoyable reward available only while engaging in or upon completing the task. `[Source]`
- **Context / progress trigger:** Location check, timer, or completion check that unlocks the reward. `[Source]`

## 8. Interaction flow and state transitions
1. User selects a beneficial goal or task they tend to postpone. `[Source]` `[Inferred]`
2. User pairs it with a preferred "want" reward (or the system unlocks a curated perk in the target context). `[Source]`
3. When the user enters the target location or starts the task, the bundled reward unlocks. `[Source]`
4. User completes the task while enjoying the paired reward, reinforcing repeat behavior. `[Source]`

## 9. Layout, spacing, and placement
- Display the paired reward clearly alongside the task starter so the positive association is immediate. `[Inferred]`

## 10. Copy and microcopy guidelines
- Frame the bundle positively as a self-chosen treat ("Listen to your next episode while you run") rather than a punishment or deprivation. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- On mobile, support seamless background audio or quick-access companion controls so users can enjoy the bundled reward hands-free during physical tasks. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure gated/unlocked reward states are communicated via accessible status text and do not rely on location-only triggers without an accessible manual override. `[External standard]`

## 13. Edge cases and error handling
- **Geo-fence or sensor failure:** Provide a graceful fallback (e.g., manual check-in or timer) if GPS or fitness-tracker sync fails so users are not unfairly locked out of their reward. `[Inferred]`

## 14. Performance and loading behavior
- Pre-fetch or cache the bundled media/reward when possible so starting the task is never delayed by buffering. `[Inferred]`

## 15. Analytics and instrumentation
- Track repeat adherence to the "should" behavior over weeks rather than just first-time novelty clicks. `[Inferred]`

## 16. Security and privacy considerations
- If using location/geo-fencing to unlock rewards, request minimal location permissions, process checks locally when possible, and explain why location is needed. `[Source]` `[External standard]`

## 17. Anti-patterns and common mistakes
- Bundling rewards that conflict with the task's focus requirements (e.g., pop-up video games during deep reading). `[Inferred]`
- Removing the reward abruptly without helping the user build sustainable habits. `[Inferred]`

## 18. Implementation checklist
- [ ] Let users choose or customize their own "want" reward for better personal fit. `[Inferred]`
- [ ] Gate or unlock the reward cleanly around the target behavior or location. `[Source]`
- [ ] Provide a fallback if automated triggers (GPS, sensors) fail. `[Inferred]`

## 19. Verification and testing criteria
- Verify that starting or completing the target task reliably unlocks the paired reward. `[Source]` `[Inferred]`

## 20. Examples and industry usage
- The source cites Milkman et al. (2014) ("Holding the Hunger Games Hostage at the Gym"), Kirgios et al. (2020), James Clear, and workplace examples like giving support-phone rotation staff a free coffee card. `[Source]`

## 21. Related patterns
- [Present Bias](present-bias.md) (bridging immediate wants and long-term shoulds) `[Inferred]`
- [Delay Discounting](delay-discounting.md) (using immediate rewards to overcome delayed payoffs) `[Inferred]`
- [Fixed Rewards](fixed-rewards.md) (predictable reward structures) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Using deceptive "reward" promises that require hidden spend, or bundling unhealthy/addictive hooks into essential work tools, undermines user welfare. `[Inferred]`
- **Informed consent:** Location-gated or activity-tracked bundles require explicit user opt-in and transparent data handling. `[External standard]`
- **Helpful vs. manipulative nudging:** Helpful nudging supports goals the user actively wants to achieve (exercise, study, chores); manipulative nudging exploits cravings to force engagement with unwanted ads or tasks. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/temptation-bundling `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Milkman et al. (2014); Martin (Doist); Clear (James Clear); Kirgios et al. (2020); Learning Loop (Temptation Bundling). `[Source]`
