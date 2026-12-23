# Self-Monitoring

## 1. Pattern identity
- **Name:** Self-Monitoring `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay design `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/self-monitoring `[Source]`
- **Source completeness:** complete (5 screenshots on the page) `[Source]`

## 2. Problem summary
Users trying to change a habit or reach a goal often fail because they lack effortless, timely visibility into their own behavior and progress. `[Source]`

## 3. When to use
- Use when users already want to achieve a goal or modify a behavior and need clear feedback to adjust their actions in real time. `[Source]`

## 4. When not to use
- Do not use self-monitoring to coerce users into behaviors they have no intrinsic desire to perform, as tracking alone will fail. `[Source]`
- Do not turn enjoyable, intrinsically fun activities into rigid metric-tracking chores when measurement reduces enjoyment (the measurement paradox). `[Source]`

## 5. Solution overview
Eliminate the tedious manual effort of tracking by automatically capturing relevant behavior and surfacing actionable, real-time feedback. `[Source]` Help users adjust mid-course with timely cues (such as alerts when pace or heart rate drifts outside a target zone), and combine multiple behavioral and contextual signals to infer higher-level insights. `[Source]`

## 6. Rationale and user psychology
Introduced in social psychology by Mark Snyder (1974) and popularized in persuasive technology by BJ Fogg (2002), self-monitoring helps people regulate behavior toward predetermined goals. `[Source]` Understanding current performance increases the likelihood of sustaining desired actions and can support intrinsic motivation when aligned with Self-Determination Theory, though over-tracking can undermine enjoyment of naturally rewarding activities. `[Source]`

## 7. Anatomy and visual structure
- **Automated capture:** Passive logging or one-tap tracking that removes manual data entry. `[Source]` `[Inferred]`
- **Live feedback cue:** Visual, haptic, or audio indicator showing current status relative to target. `[Source]`
- **Contextual insight summary:** Combined view correlating multiple signals (for example, sleep, heart rate, and activity). `[Source]`

## 8. Interaction flow and state transitions
1. User defines or adopts a personal goal or target range. `[Source]`
2. System passively records relevant activity or environmental signals with minimal friction. `[Source]`
3. System delivers real-time or periodic feedback so the user can adjust behavior immediately. `[Source]`
4. System synthesizes multi-signal trends to help the user reflect and refine habits. `[Source]`

## 9. Layout, spacing, and placement
- Present key self-monitoring metrics in a clean, scannable dashboard or compact status widget, keeping raw logs secondary to actionable trends. `[Inferred]`

## 10. Copy and microcopy guidelines
- Use non-judgmental, informative language when reporting slips or out-of-range metrics so users feel supported rather than scolded. `[Inferred]`
- Explain inferred insights transparently (for example, showing which signals contributed to a stress or recovery alert). `[Inferred]`

## 11. Responsive and mobile adaptation
- Prioritize glanceable summary cards and quick-adjust controls on mobile and wearable viewports. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Provide text equivalents and data tables for charts or sparklines, and never rely on color alone (such as red/green) to communicate target zones. `[External standard]`
- Pair haptic or audio alerts with visible, accessible on-screen notices. `[External standard]`

## 13. Edge cases and error handling
- **Missing or noisy sensor data:** Clearly mark gaps or unverified readings instead of fabricating trends or breaking streaks unfairly. `[Inferred]`
- **Measurement fatigue:** Let users pause tracking, hide metrics, or switch to qualitative check-ins if numbers start hurting enjoyment. `[Source]` `[Inferred]`

## 14. Performance and loading behavior
- Sync background tracking data asynchronously and render cached summaries immediately on open. `[Inferred]`

## 15. Analytics and instrumentation
- Track user retention of tracking features alongside self-reported satisfaction to catch when tracking becomes a burden rather than a help. `[Inferred]`

## 16. Security and privacy considerations
- Behavioral, health, location, and productivity tracking data is highly sensitive: store it securely, minimize collection, keep it private by default, and give users full export and deletion controls. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Requiring tedious manual logging for every small action, causing immediate abandonment. `[Source]`
- Flooding users with raw numbers without explaining how to adjust behavior. `[Source]` `[Inferred]`
- Quantifying purely leisure activities in ways that trigger the measurement paradox and kill intrinsic fun. `[Source]`

## 18. Implementation checklist
- [ ] Automate data capture wherever possible to remove tracking friction. `[Source]`
- [ ] Provide real-time or timely cues that help users course-correct. `[Source]`
- [ ] Combine relevant contextual signals to surface meaningful insights. `[Source]`
- [ ] Allow users to pause, hide, or export their tracking data. `[Inferred]`

## 19. Verification and testing criteria
- Verify users can view current status and understand what adjustment (if any) is needed at a glance. `[Source]` `[Inferred]`
- Verify charts and status indicators are accessible without color vision or sight. `[External standard]`

## 20. Examples and industry usage
- The source page documents 5 screenshots and cites heart-rate monitors that vibrate when exertion is too high or too low, as well as multi-signal stress inference (elevated heart rate + low sleep + no physical exertion). `[Source]`

## 21. Related patterns
- [Feedback Loops](feedback-loops.md) (continuous action-feedback cycles) `[Inferred]`
- [Dashboard](dashboard.md) (UI container for displaying personal metrics) `[Inferred]`
- [Streak Counter](streakcounter.md) (tracking consecutive days of a target habit) `[Inferred]`
- [Goal-Gradient Effect](completion.md) (visualizing distance to a target goal) `[Inferred]`

## 22. Ethical considerations
- Self-monitoring must empower the user's own chosen goals, never serve as covert surveillance for employers, insurers, or third parties. `[Inferred]`
- Avoid shame-based alerts or obsessive "quantified self" nudges that foster anxiety, orthorexia, or burnout. `[Inferred]`
- Respect the measurement paradox: give users easy ways to enjoy activities untracked. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/self-monitoring `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - Mark Snyder (1974), *Self-monitoring of expressive behavior*, Journal of Personality and Social Psychology 30(4):526-537 `[Source]`
  - BJ Fogg (2002), *Persuasive technology: using computers to change what we think and do*, Ubiquity (Dec 2002) `[Source]`
  - Wikipedia, *Self-monitoring* (https://en.wikipedia.org/wiki/Self-monitoring) `[Source]`
  - Anders Toxboe, *Self-Determination Theory* at Learning Loop (https://learningloop.io/glossary/self-determination-theory-sdt) `[Source]`
