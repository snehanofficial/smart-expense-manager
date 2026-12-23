# Trial Countdown

## 1. Pattern identity

- **Name:** Trial Countdown
- **Also known as:** Trial Banner, Trial Status, Days Left
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Upgrades and exits
- **Canonical URL:** https://ui-patterns.com/patterns/TrialCountdown
- **Source completeness:** complete

## 2. Problem it addresses

[Source] Users lose track of when a time-limited trial expires, resulting in an unexpected charge or a sudden loss of access.

## 3. Primary user goal

[Source] Know honestly how much trial time remains, see what happens when it ends, and decide calmly whether to upgrade, downgrade, export, or cancel.

## 4. Underlying interaction model

[Source] Keep remaining trial days visible in a compact, factual UI element linked to a transparent decision page with equal-prominence upgrade and cancellation paths, plus a pre-charge reminder.

## 5. How the pattern works

1. [Source] Display remaining trial time in a small, persistent element visible across screens (such as a top line or navigation block) using calm, factual copy ("Trial ends in 3 days").
2. [Source] Link the indicator to a trial status page explaining what happens at expiration and offering clear choices: choose a plan, stay on a free tier, export work, or cancel trial (with "Choose plan" and "Cancel trial" given equal prominence).
3. [Source] Send an advance reminder a few days before the trial ends, especially before any automatic charge, stating the exact charge amount and date.
4. [Source] Pair the countdown with evidence of what the user has accomplished during the trial so they decide based on real value rather than deadline pressure.

## 6. When to use it

- [Source] When the product offers a time-limited trial.
- [Source] When trial expiration triggers a charge or loss of access.
- [Source] When you want users to evaluate upgrading based on their actual work in the product.

## 7. When not to use it

- [Source] When there is no time-limited trial or expiration deadline.

## 8. Conditions and prerequisites

- [Source] Trial end dates, billing amounts, and reminder schedules must be accurate and honored.
- [Inferred] Must link cleanly to [Cancellation Flow](cancellationflow.md) and [Pricing Table](pricingtable.md) or [Paywall](paywall.md).

## 9. Common variations

- [Source] **Upfront trial timeline:** Shows start date, reminder date, renewal/charge date, and "Due today" amount before the trial begins.
- [Source] **First-screen short-trial banner:** Surfaces immediately on day one for very short trials (e.g., 3-day trials).

## 10. Alternative patterns

- [Source] [Usage Meter](usagemeter.md): Tracks consumption limits (credits, storage, seats) rather than elapsed calendar days.

## 11. Benefits

- [Source] Builds lasting trust through billing transparency and advance warnings.
- [Source] Reduces surprise charges, refund requests, and chargebacks at trial end.

## 12. Drawbacks and trade-offs

- [Source] Fake urgency, resetting timers, or "last chance" pressure tactics damage trust and may violate consumer-protection laws.
- [Source] Very short trials without a fast path to value leave users deciding before they have seen the product work.

## 13. User expectations

- [Source] Users expect the countdown date to be real, to receive a reminder before being charged, and to find "Cancel trial" as easily as "Choose plan".

## 14. Cognitive considerations

- [Source] Awareness of an approaching deadline engages [Loss Aversion](loss-aversion.md), which is why the countdown must remain strictly honest and informative rather than manipulative.

## 15. Relevant interaction states

- [Inferred] **Active trial:** Compact persistent indicator showing days remaining.
- [Inferred] **Pre-expiration warning:** Reminder sent a few days prior with exact charge/end date.
- [Inferred] **Expired / post-trial:** Clear transition to selected paid plan, free tier, or data-export/grace state.

## 16. Accessibility considerations

- [External standard] Ensure the persistent countdown banner or nav block does not obscure page content when zoomed and has a clear accessible link/button label (WCAG 2.2).
- **Keyboard & focus:** Ensure countdown banners expose readable text to screen readers and keep upgrade/billing links keyboard-reachable without trapping or stealing focus. `[External standard]`

## 17. Responsive considerations

- [Inferred] Keep the persistent indicator to a single compact line or badge on mobile so it does not push primary workspace controls off-screen.

## 18. Content and information requirements

- [Source] Exact days remaining and end/renewal date.
- [Source] Charge amount (if auto-renewing) and reminder timing.
- [Source] Summary of user progress/value achieved during the trial.
- [Source] Equal-prominence options to choose a plan, downgrade, export, or cancel.

## 19. Typical implementation concerns

- [Source] Track trial-to-paid conversion, refund and chargeback rates, and support complaints at trial expiration.
- [Inferred] Compute remaining days consistently in the user's or billing system's stated timezone.
### Verification criteria
- Verify countdown reflects real server-side expiration dates (never fake resetting timers), states clearly what happens on expiry (auto-charge vs. downgrade), and links directly to cancel/manage billing. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Charging a card at trial end with no advance reminder.
- [Source] Using fake or resetting countdowns that abuse [Scarcity](scarcity.md).
- [Source] Making "Choose plan" prominent while hiding "Cancel trial" in fine print.

## 21. Related patterns

- [Paywall](paywall.md)
- [Feature Gate](featuregate.md)
- [Usage Meter](usagemeter.md)
- [Pricing Table](pricingtable.md)
- [Cancellation Flow](cancellationflow.md)
- [Loss Aversion](loss-aversion.md)
- [Scarcity](scarcity.md)

## 22. Ethical considerations

- [Source] Never invent fake deadlines, reset countdowns, hide cancellation paths, or auto-charge without clear prior notice.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/TrialCountdown
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** None listed.
