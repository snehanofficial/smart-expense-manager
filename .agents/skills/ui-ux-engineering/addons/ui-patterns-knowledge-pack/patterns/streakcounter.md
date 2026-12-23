# Streak Counter

## 1. Pattern identity

- **Name:** Streak Counter
- **Also known as:** Streaks, Activity Streak, Habit Streak
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Coming back
- **Canonical URL:** https://ui-patterns.com/patterns/StreakCounter
- **Source completeness:** complete

## 2. Problem it addresses

[Source] Repeated behavior is hard to perceive over time, so users cannot see the habit they are forming and every return session feels like starting over.

## 3. Primary user goal

[Source] Maintain a visible, rewarding rhythm of recurring activity without feeling punished for an occasional missed day.

## 4. Underlying interaction model

[Source] Count consecutive active intervals (days or weeks) in a unit matched to the behavior, display the broader activity pattern alongside the count, and provide recovery mechanisms when a period is missed.

## 5. How the pattern works

1. [Source] Choose a counting unit that fits the real cadence of the behavior (daily for short lessons, weekly for activities that require rest days like running).
2. [Source] Show the streak at zero right after signup paired with an invitation to log the first activity, or introduce the streak immediately after the user's first completed session.
3. [Source] Display both the consecutive count and a visual history (such as a calendar or week column) showing active periods and the current open period.
4. [Source] Place the streak indicator right next to the action that extends it.
5. [Source] Provide built-in recovery (such as streak freezes or history-preserving restarts) and celebrate key milestones modestly ([Success State](successstate.md)).

## 6. When to use it

- [Source] When product value depends on a regular, recurring behavior such as exercise, learning, or writing.
- [Source] When a missed day or week is meaningful but recoverable.

## 7. When not to use it

- [Source] When the underlying user behavior is naturally irregular or sporadic.
- [Source] When losing a streak would cause more anxiety or guilt than the habit is worth.

## 8. Conditions and prerequisites

- [Inferred] Clear, deterministic rules for what counts as completing an interval, including timezone handling so users are not penalized unfairly across midnight or travel.

## 9. Common variations

- [Source] **Daily streak with freezes:** Counts consecutive days and grants limited freeze tokens (e.g., upfront protection for missed days).
- [Source] **Weekly streak with activity calendar:** Counts consecutive weeks containing at least one qualifying activity, paired with a daily icon calendar.
- [Source] **Zero-state invitation:** Shows `0` at signup with a direct "Start your streak" CTA.

## 10. Alternative patterns

- [Source] [Reminder Scheduler](reminderscheduler.md): Prompts return at user-chosen times without tracking consecutive intervals.
- [Inferred] [Resume Prompt](resumeprompt.md): Helps users continue an interrupted task without framing it as a recurring habit.

## 11. Benefits

- [Source] Makes invisible repetition tangible and rewarding.
- [Source] Gives returning users a clear, small reason to act in the current interval.

## 12. Drawbacks and trade-offs

- [Source] Can turn a voluntary habit into a stressful obligation driven by fear of losing a number.
- [Source] Rigid daily counters punish healthy rest days if the cadence does not fit the activity.

## 13. User expectations

- [Source] Users expect to know exactly what action keeps the streak alive and how much time remains in the current interval.
- [Inferred] Users expect fair handling of timezones and clear rules for how freezes or recoveries work.

## 14. Cognitive considerations

- [Source] Relies on [Loss Aversion](loss-aversion.md): once a streak is built, losing it feels worse than gaining one more day feels good.
- [Source] Habit research indicates an occasional miss does not break a forming habit, so recovery supports long-term formation better than punishment.

## 15. Relevant interaction states

- [Source] **Zero / unstarted:** Invitation to complete the first qualifying action.
- [Source] **Active / open interval:** Current streak count plus visual cue that today/this week is still open to fill.
- [Source] **Protected / frozen:** Missed interval covered by a freeze without resetting the count.
- [Inferred] **Broken / restartable:** Clear option to start a new streak while preserving past history.

## 16. Accessibility considerations

- [External standard] Do not rely solely on flame colors or icons to show active versus missed days; include text labels or `aria-label` descriptions on calendar cells and streak counts (WCAG 2.2).
- **Keyboard & focus:** Ensure any streak details popover/tooltip opens via keyboard (`Enter`/`Space`) and closes on `Escape` without stealing focus when passive streak updates render. `[External standard]`

## 17. Responsive considerations

- [Inferred] Keep the streak badge compact in mobile headers or home cards, and ensure calendar grids remain legible on narrow screens.

## 18. Content and information requirements

- [Source] Current streak count and unit (days or weeks).
- [Source] Visual history of active and open intervals.
- [Source] Direct link or button to the qualifying action, plus clear explanation of any recovery/freeze rules.
- **Information architecture placement:** Display streak status unobtrusively in profile/overview headers rather than crowding primary task toolbars. `[Original recommendation]`

## 19. Typical implementation concerns

- [Source] Track return frequency and compare retention after a broken streak versus an intact streak.
- [Inferred] Handle user local timezones and offline activity sync gracefully so completed work is not lost at interval boundaries.
### Verification criteria
- Verify streak milestones use accurate timezone boundaries, provide pause/grace mechanisms without punitive guilt copy, and expose text alternatives for icons/progress indicators. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Using guilt-inducing "you're behind" copy or harsh resets with no recovery path.
- [Source] Forcing users to hunt for what action counts toward the streak.
- [Source] Applying daily streaks to behaviors that naturally happen weekly or irregularly.

## 21. Related patterns

- [Success State](successstate.md)
- [Reminder Scheduler](reminderscheduler.md)
- [Resume Prompt](resumeprompt.md)
- [Loss Aversion](loss-aversion.md)

## 22. Ethical considerations

- [Source] Streaks leverage [Loss Aversion](loss-aversion.md) and must be designed for recovery rather than anxiety or compulsive obligation. Avoid manipulative guilt copy or punishing unavoidable breaks.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/StreakCounter
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** Learning Loop behavioral design tools guide (https://learningloop.io/guides/behavioral-design-tools/), Persuasive Patterns reference (https://learningloop.io/playbook-collections/persuasive-patterns/), Habits & Engagement deck (https://shop.learningloop.io/products/persuasive-patterns-habits-engagement).
