# Usage Meter

## 1. Pattern identity

- **Name:** Usage Meter
- **Also known as:** Usage Limit Indicator, Quota Meter, Plan Usage
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Upgrades and exits
- **Canonical URL:** https://ui-patterns.com/patterns/UsageMeter
- **Source completeness:** complete

## 2. Problem it addresses

[Source] Users hit a plan quota limit unexpectedly in the middle of active work because consumption was invisible until the hard stop.

## 3. Primary user goal

[Source] Monitor how much of a plan limit remains, understand what counts toward it and when it resets, and decide calmly how to respond before hitting a block.

## 4. Underlying interaction model

[Source] Display exact consumption alongside the total limit in a calm, persistent location, warn factually as usage approaches the threshold, and handle the limit gracefully without disrupting in-progress work.

## 5. How the pattern works

1. [Source] Show the exact amount used next to the total limit alongside a matching progress bar (e.g., `0 MB / 10 GB`), rather than a bar alone.
2. [Source] Place the meter in a predictable, non-intrusive spot such as settings or a sidebar, linked one click away to the plan/upgrade page (for brand-new accounts at zero, keep it in settings first and surface it more visibly as usage grows).
3. [Source] Label each limit clearly by what it counts and state when renewing quotas reset (e.g., session vs. weekly reset dates).
4. [Source] Warn calmly before the limit is reached (e.g., around 80% used, shifting to amber with a factual banner) and present clear options: upgrade, free up space, or wait for reset.
5. [Source] When the limit is reached, let the user finish what they are currently doing where possible; block the *next* action rather than the entire product, and show available paths forward.

## 6. When to use it

- [Source] When the plan limits seats, projects, storage, credits, or actions.
- [Source] When users can realistically reach those limits during normal use.

## 7. When not to use it

- [Source] When limits are so generous that almost no user ever approaches them.

## 8. Conditions and prerequisites

- [Inferred] Usage counts and reset timestamps must be accurate and updated promptly so users can trust the numbers.

## 9. Common variations

- [Source] **Multi-resource workspace summary:** Lists separate bars for records, attachments, and API calls.
- [Source] **Segmented breakdown bar:** Splits storage usage by content type so users see what consumes space.
- [Source] **Dual-window meter:** Displays short-term (session) and long-term (weekly/monthly) limits side by side with reset times.

## 10. Alternative patterns

- [Source] [Paywall](paywall.md): Enforces the hard stop itself; Usage Meter makes the approaching boundary predictable.
- [Source] [Feature Gate](featuregate.md): Locks specific capabilities by plan tier rather than metering consumption volume.

## 11. Benefits

- [Source] Gives users predictability and control, turning sudden interruptions into planned upgrade or cleanup decisions.
- [Source] Makes abstract plan numbers (like "50,000 records") concrete in terms of the user's real usage.

## 12. Drawbacks and trade-offs

- [Source] Displaying a prominent meter at zero during initial onboarding can feel like an early warning to users who have not yet tested the product.
- [Source] Alarming colors, flashing badges, or urgent countdowns cross from informing into pressuring.

## 13. User expectations

- [Source] Users expect to see both exact numbers and reset schedules, not just an unlabeled bar.
- [Source] Users expect advance warning before a hard stop interrupts their work.

## 14. Cognitive considerations

- [Source] Seeing a bar at 80% full makes the approaching limit tangible, activating [Loss Aversion](loss-aversion.md) naturally without artificial urgency.

## 15. Relevant interaction states

- [Source] **Normal:** Calm neutral bar with exact `used / total` figures.
- [Source] **Approaching limit (~80%):** Amber indicator and factual banner with reset date and options (upgrade, clean up, wait).
- [Source] **Limit reached (100%):** Red indicator; next new action blocked while in-progress work is protected and next steps are shown.

## 16. Accessibility considerations

- [External standard] Use semantic `<progress>` or `role="progressbar"` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`, and descriptive text; never rely on amber/red color alone to communicate warning or limit-reached states (WCAG 2.2).
- **Focus management:** Ensure interactive quota breakdown tooltips/popovers open on keyboard focus/activation and close on `Escape` without trapping focus. `[External standard]`

## 17. Responsive considerations

- [Inferred] Stack multi-resource meters vertically on mobile and keep the `used / total` label and reset date readable without truncation.

## 18. Content and information requirements

- [Source] Exact `used / total` numbers and unit.
- [Source] Clear name of what is counted and reset schedule for renewing limits.
- [Source] Actionable options when approaching or at the limit.
- **Information architecture placement:** Show summary quota indicators in billing/workspace headers and detailed breakdowns inside Plan & Usage settings. `[Original recommendation]`

## 19. Typical implementation concerns

- [Source] Compare upgrades triggered after advance warnings against upgrades after hard stops, and monitor churn following limit events.
- [Inferred] Exclude [Sample Data](sampledata.md) from counting toward real usage meters.
### Verification criteria
- Verify quota values and percentages expose accessible text/ARIA values (never color alone), warn before hard cutoffs without blocking active draft recovery, and refresh accurately after plan/usage changes. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Showing a progress bar with no numeric `used / total` values or reset date.
- [Source] Using flashing or red panic styling at 50% usage to pressure upgrades.
- [Source] Locking the user out of the entire product mid-task the instant a quota is hit.

## 21. Related patterns

- [Paywall](paywall.md)
- [Feature Gate](featuregate.md)
- [Trial Countdown](trialcountdown.md)
- [Loss Aversion](loss-aversion.md)

## 22. Ethical considerations

- [Source] Keep meters factual and calm; reserve red for limits actually reached, and never use fake urgency styling to manipulate upgrades.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/UsageMeter
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** None listed.
