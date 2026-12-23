# Variable Rewards

## 1. Pattern identity
- **Name:** Variable Rewards `[Source]`
- **Also known as:** Positive reinforcement `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Fundamentals of rewards `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Variable-rewards `[Source]`
- **Source completeness:** complete (2 screenshots on the page) `[Source]`

## 2. Problem summary
Predictable, fixed rewards often cause users to pause activity right after receiving a reward or lose interest as they acclimate to a known schedule. `[Source]`

## 3. When to use
- Use instead of fixed rewards when users are likely to acclimate to predictable payouts and lose motivation over time. `[Source]`

## 4. When not to use
- Do not use variable rewards when users expect transparent, contractual, or predictable compensation (such as wages, billing credits, or promised milestone perks). `[Inferred]`
- Do not use slot-machine-style randomness in products serving vulnerable populations, minors, or financial/gambling-adjacent flows without strict safeguards. `[Inferred]`

## 5. Solution overview
Randomize reward timing or action thresholds around an expected average using variable ratio or variable interval schedules. `[Source]` Monitor reward velocity to avoid satiation or frustration, avoid abruptly removing established rewards (extinction), and use extrinsic variable rewards as a bridge to deeper intrinsic rewards like mastery, recognition, and personal growth. `[Source]`

## 6. Rationale and user psychology
Grounded in B.F. Skinner's operant conditioning research, variable schedules (unpredictable action counts or time intervals around an average) generate steadier, higher-rate activity than fixed schedules because every action carries the possibility of a reward. `[Source]` Fixed schedules create post-reward pauses, whereas variable schedules sustain curiosity and are much harder to extinguish. `[Source]` However, behavioral psychology has also critiqued over-reliance on extrinsic reinforcement at the expense of intrinsic motivation. `[Source]`

## 7. Anatomy and visual structure
- **Action or time trigger:** Core user behavior or check-in that may yield a reward. `[Source]`
- **Surprise reward delivery:** Unpredictable bonus, recognition, or discovery surfaced upon completion. `[Source]`
- **Balance and pacing rules:** Backend schedule controlling average payout rate and cooldowns. `[Source]`

## 8. Interaction flow and state transitions
1. User performs an action or returns after an interval with an expectation that a reward might occur. `[Source]`
2. System evaluates the variable ratio or interval rule. `[Source]`
3. On a hit, system delivers the unexpected reward clearly; on a miss, the core experience remains worthwhile on its own. `[Source]` `[Inferred]`
4. Over time, extrinsic surprises transition users toward intrinsic mastery or social connection. `[Source]`

## 9. Layout, spacing, and placement
- Present surprise rewards inline or in lightweight, dismissible toasts so they delight without blocking ongoing workflows. `[Inferred]`

## 10. Copy and microcopy guidelines
- Explain why a bonus was awarded clearly enough that it feels earned and meaningful, not random noise. `[Inferred]`

## 11. Responsive and mobile adaptation
- Keep reward celebrations brief and responsive on mobile, with easy tap-to-dismiss behavior. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Announce surprise rewards politely via `aria-live="polite"` and never steal keyboard focus unexpectedly during active typing or navigation. `[External standard]`
- Respect `prefers-reduced-motion` for celebratory animations. `[External standard]`

## 13. Edge cases and error handling
- **Extinction shock:** Never abruptly eliminate an expected reward loop; phase changes out gradually or replace them with transparent alternatives to avoid user anger. `[Source]`
- **Satiation:** Tune payout averages so rewards arrive neither too slowly (causing abandonment) nor too fast (causing boredom). `[Source]`

## 14. Performance and loading behavior
- Evaluate variable reward eligibility quickly on the server so reward reveals do not lag behind the user's action. `[Inferred]`

## 15. Analytics and instrumentation
- Track reward frequency, post-reward retention, and long-term intrinsic engagement to ensure rewards support healthy habits rather than short-term spikes. `[Source]` `[Inferred]`

## 16. Security and privacy considerations
- Compute variable reward odds and payouts server-side to prevent client tampering or farming exploits. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Abruptly cutting off a recurring reward schedule (extinction), which feels like punishment. `[Source]`
- Using "avoidance" decay mechanics (punishing inactivity by stripping status) that breed resentment. `[Source]`
- Designing pure slot-machine loops with no intrinsic value behind the core activity. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Choose variable ratio or variable interval rules calibrated around a sustainable average. `[Source]`
- [ ] Monitor reward velocity to avoid satiation or frustration. `[Source]`
- [ ] Pair extrinsic rewards with pathways to intrinsic mastery or recognition. `[Source]`
- [ ] Compute eligibility server-side and avoid abrupt reward extinction. `[Source]` `[Inferred]`

## 19. Verification and testing criteria
- Verify reward rates match target averages over simulated runs without starving or flooding users. `[Source]` `[Inferred]`
- Verify reward notifications do not hijack keyboard focus or violate reduced-motion preferences. `[External standard]`

## 20. Examples and industry usage
- The source page documents 2 screenshots and cites Lomography.com's "piggie bank" system (combining fixed ratios with variable intervals such as "photo of the day" selections) and contrasts Vimeo's fixed weekly upload quota. `[Source]`

## 21. Related patterns
- [Fixed rewards](fixed-rewards.md) (predictable goal-based alternative) `[Source]`
- [Investment Loops](investment-loops.md) (habit cycles powered by variable rewards) `[Inferred]`
- [Delighters](delighters.md) (unexpected positive surprises) `[Inferred]`
- [Hedonic Adaptation](hedonic-adaptation.md) (habituation that variable rewards help counter) `[Inferred]`

## 22. Ethical considerations
- Variable rewards are one of the highest-risk patterns for compulsion loops and behavioral addiction (similar to slot machines). `[Inferred]`
- Never combine variable rewards with real-money wagers, loot-box monetization, or "avoidance" punishment mechanics that exploit anxiety. `[Source]` `[Inferred]`
- Prioritise intrinsic motivation (autonomy, mastery, real-world value) over extrinsic dopamine loops, and give users control over notifications and pacing. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Variable-rewards `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - Jesse Schell, *The Art of Game Design: A Book of Lenses* (Carnegie Mellon University) `[Source]`
  - Gamasutra, *Behavioral Game Design* (http://www.gamasutra.com/view/feature/3085/behavioral_game_design.php) `[Source]`
  - Gamasutra, *Psychology is fun* (http://www.gamasutra.com/view/feature/6145/psychology_is_fun.php) `[Source]`
  - Wikipedia, *Reinforcement* (http://en.wikipedia.org/wiki/Reinforcement) `[Source]`
  - Chris Bateman, *Only a game* (http://onlyagame.typepad.com/only_a_game/2005/08/designing_rewar.html) `[Source]`
  - B. F. Skinner (1938), *The Behavior of Organisms: An Experimental Analysis* (Appleton-Century-Crofts) `[Source]`
  - R. G. Miltenberger (2008), *Behavioral Modification: Principles and Procedures* (Thomson/Wadsworth) `[Source]`
  - Learning Loop, *Rewards* (https://learningloop.io/plays/psychology/rewards) `[Source]`
