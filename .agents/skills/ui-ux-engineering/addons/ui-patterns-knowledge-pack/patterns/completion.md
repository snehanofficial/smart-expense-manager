# Goal-Gradient Effect

## 1. Pattern identity
- **Name:** Goal-Gradient Effect `[Source]`
- **Also known as:** Completion `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay rewards `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Completion `[Source]`
- **Source completeness:** complete (6 screenshots on the page) `[Source]`

## 2. Problem summary
Users lose momentum when an end goal feels distant or vague, but accelerate their effort as they perceive themselves getting closer to completion. `[Source]`

## 3. When to use
- Use when directing user actions toward a clear, specific end goal. `[Source]`
- Use when providing a tangible target that users can visibly work toward. `[Source]`
- Use when signaling the end of one workflow stage and transitioning cleanly to what comes next. `[Source]`

## 4. When not to use
- Do not fabricate fake or misleading progress bars (such as jumping to 80% before any real work is done) when the remaining work is still massive. `[Inferred]`
- Do not force artificial "100% completion" on open-ended creative tools that have no natural finish line. `[Inferred]`

## 5. Solution overview
Give users a clear sense of closure by setting explicit expectations (time, effort, quality, and current progress) and rewarding goal completion. `[Source]` Break large tasks into smaller sub-tasks so rewards arrive sooner, optionally seed artificial initial progress (endowed progress) to create early momentum, offer official recognition (badges, certificates, diplomas) where earned, and plan for the post-reward motivation drop. `[Source]`

## 6. Rationale and user psychology
Proposed by Clark Hull (1932) and later demonstrated in consumer loyalty studies by Kivetz et al. (2006), the goal-gradient hypothesis shows that motivation and effort intensify as distance to a goal shrinks. `[Source]` Even the illusion of initial progress (such as a 10-stamp card pre-stamped twice vs. an empty 8-stamp card) accelerates completion. `[Source]` Because motivation tends to dip immediately after a reward is reached (the post-reward reset effect), dividing large journeys into sub-goals helps sustain momentum. `[Source]`

## 7. Anatomy and visual structure
- **Goal definition:** Clear statement of what constitutes completion. `[Source]`
- **Progress indicator:** Percent-done bar, step counter, or checklist showing remaining distance. `[Source]`
- **Completion artifact:** Closure state, badge, certificate, or next-step transition. `[Source]`

## 8. Interaction flow and state transitions
1. System presents a bounded goal with clear expectations and optional endowed initial progress. `[Source]`
2. User completes sub-tasks while the progress indicator visually closes the gap to 100%. `[Source]`
3. Upon reaching 100%, system delivers closure and recognition (summary, badge, or certificate). `[Source]`
4. System bridges the post-reward reset by offering a natural pause or clear next milestone. `[Source]`

## 9. Layout, spacing, and placement
- Place progress indicators directly above or beside the active task list so remaining steps stay visible without distracting from inputs. `[Inferred]`

## 10. Copy and microcopy guidelines
- Communicate remaining effort concretely (for example, "2 steps left" or "150 words to go") rather than vague encouragement. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Use compact horizontal progress bars or step pills at the top of mobile screens so progress remains visible above the keyboard. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Use semantic `<progress>` or `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and clear `aria-label` text. `[External standard]`
- Announce milestone completion politely without stealing focus from the user's current control. `[External standard]`

## 13. Edge cases and error handling
- **Post-reward reset:** Expect motivation to drop right after completion; avoid immediately demanding another heavy commitment in the same modal. `[Source]` `[Inferred]`
- **Blocked final step:** Never let a required final step fail silently at 95%; surface clear recovery instructions. `[Inferred]`

## 14. Performance and loading behavior
- Update progress indicators immediately on client state change while syncing completion status reliably to the server. `[Inferred]`

## 15. Analytics and instrumentation
- Track completion velocity at each percentage band (0-25%, 25-50%, 50-75%, 75-100%) and post-completion retention to verify goal-gradient acceleration and manage reset drops. `[Inferred]`

## 16. Security and privacy considerations
- Keep completion records and earned certificates accurate and tamper-resistant on the server if they represent real credentials. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Setting distant, monolithic goals with no intermediate sub-task milestones. `[Source]`
- Ignoring the post-reward drop-off after a major milestone. `[Source]`
- Using deceptive progress bars that stall indefinitely at 99%. `[Inferred]`

## 18. Implementation checklist
- [ ] Define clear expectations for time, effort, quality, and progress. `[Source]`
- [ ] Break large processes into smaller sub-tasks with visible progress. `[Source]`
- [ ] Consider ethical endowed progress (a realistic head start) for cold-start onboarding. `[Source]`
- [ ] Provide meaningful closure and plan a gentle transition after completion. `[Source]`

## 19. Verification and testing criteria
- Verify progress percentages accurately reflect completed vs. remaining requirements. `[Inferred]`
- Verify progress bars expose accurate ARIA attributes to screen readers. `[External standard]`

## 20. Examples and industry usage
- The source page documents 6 screenshots and cites pre-stamped coffee loyalty cards, Duolingo's pre-ticked onboarding streak, Foursquare/Stack Overflow badges, and course certifications. `[Source]`

## 21. Related patterns
- [Need for Closure](need-for-closure.md) (drive for well-defined endings) `[Source]`
- [Completeness Meter](completenessmeter.md) (UI widget for showing percent completion) `[Inferred]`
- [Intentional Gaps](intentional-gaps.md) (using near-complete structures to motivate action) `[Inferred]`
- [Achievements](achievements.md) (recognizing completed goals) `[Source]`

## 22. Ethical considerations
- Artificial or endowed progress must be honest and harmless (such as starting a streak at day 1 on signup), never a deceptive trick to make a long, costly commitment look almost finished. `[Inferred]`
- Respect the user's right to stop once a goal is complete rather than immediately pressuring them into endless new loops. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Completion `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - Clark L. Hull (1932), *The Goal-Gradient Hypothesis and Maze Learning*, Psychological Review 39(1):25-43 `[Source]`
  - R. Kivetz et al. (2006), *The goal-gradient hypothesis resurrected: Purchase acceleration, illusionary goal progress, and customer retention*, Journal of Marketing Research 43(1):39-58 `[Source]`
  - Coglode, *Goal Gradient Effect* (https://www.coglode.com/research/goal-gradient-effect) `[Source]`
  - Laws of UX, *Goal-gradient effect* (https://lawsofux.com/goal-gradient-effect/) `[Source]`
  - Farnam Street, *Moving the Finish Line: The Goal Gradient Hypothesis* (https://fs.blog/goal-gradient-hypothesis/) `[Source]`
  - Ian Batterbee, *Designing for motivation with the goal-gradient effect* (https://uxdesign.cc/designing-for-motivation-with-the-goal-gradient-effect-c873cdf58beb) `[Source]`
  - Brad A. Myers (1985), *The importance of percent-done progress indicators for computer-human interfaces*, ACM SIGCHI Bulletin 16(4):11-17 `[Source]`
  - Cryder et al. (2013), *Goal gradient in helping behavior*, Journal of Experimental Social Psychology `[Source]`
  - Susan Weinschenk (2010), *Even The Illusion Of Progress Is Motivating* `[Source]`
  - Learning Loop, *Goal-Gradient Effect* (https://learningloop.io/plays/psychology/goal-gradient-effect) `[Source]`
