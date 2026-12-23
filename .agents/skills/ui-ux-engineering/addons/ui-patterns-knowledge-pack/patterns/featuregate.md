# Feature Gate

## 1. Pattern identity

- **Name:** Feature Gate
- **Also known as:** Locked Feature, Upgrade Prompt, Premium Preview
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Upgrades and exits
- **Canonical URL:** https://ui-patterns.com/patterns/FeatureGate
- **Source completeness:** complete

## 2. Problem it addresses

[Source] Paid features are often either hidden from free users (so they never discover them) or locked abruptly without explanation (frustrating users who click them).

## 3. Primary user goal

[Source] Understand what a paid feature does for their current task, which plan unlocks it, and continue working smoothly whether they upgrade or not.

## 4. Underlying interaction model

[Source] Keep paid features visible in context with a consistent badge; when clicked, preview the feature's value in the user's workflow, state the plan and cost clearly, and offer an easy return to the free task.

## 5. How the pattern works

1. [Source] Display the gated feature in its natural UI location with a small, consistent indicator (e.g., a crown, lock, or "Pro" badge).
2. [Source] When the user selects the gated feature, open an explanation showing what it would do (ideally with a visual preview, sample result, or short trial using the user's work).
3. [Source] State clearly which plan unlocks the feature, what it costs after any trial, and when a trial ends (promising a reminder before charging if a trial is offered).
4. [Source] Provide an easy dismiss/close action that returns the user directly to their free-plan task without losing progress.

## 6. When to use it

- [Source] When a paid feature would genuinely help the user complete their current task.
- [Source] In freemium products where paid capabilities should be discoverable inside the workspace.

## 7. When not to use it

- [Source] When the gate would block the user's very first experience of core product value.
- [Source] When the free tier feels broken or incomplete without the gated feature.

## 8. Conditions and prerequisites

- [Inferred] Plan entitlements and pricing details must be accurate and synchronized with billing so users see the exact plan required.

## 9. Common variations

- [Source] **Preview + benefit dialog:** Shows an image or live sample of the feature (e.g., a heatmap or brand kit) alongside plan requirements.
- [Source] **Trial-enabled gate:** Lets the user start a short free trial of the gated feature right from the prompt (connecting to [Trial Countdown](trialcountdown.md)).

## 10. Alternative patterns

- [Source] [Paywall](paywall.md): Stops access at a fixed boundary across the product until payment or registration; Feature Gate leaves the rest of the product open and prompts only on specific paid actions.
- [Source] [Usage Meter](usagemeter.md): Warns about approaching quantitative plan limits rather than gating discrete features.

## 11. Benefits

- [Source] Demonstrates upgrade value at the exact moment of user need rather than on an abstract pricing page.
- [Source] Makes upgrades feel like task assistance rather than an arbitrary sales interruption.

## 12. Drawbacks and trade-offs

- [Source] Scattering gates across too many controls makes the free product feel like an advertisement and erodes goodwill.

## 13. User expectations

- [Source] Users expect a "Pro" or lock badge to indicate a paid feature before they click, and expect closing the prompt to return them cleanly to their work.
- [Source] Users expect transparent pricing and trial terms upfront.

## 14. Cognitive considerations

- [Source] Pairing a gate with a short trial engages the [Endowment Effect](endowment-effect.md): users value capabilities more once they have used them on their own work.

## 15. Relevant interaction states

- [Inferred] **Badged / discoverable:** Feature visible in UI with consistent tier indicator.
- [Inferred] **Gate opened:** Preview/explanation, plan name, pricing/trial terms, upgrade CTA, and easy dismiss.
- [Inferred] **Unlocked / trial active:** Badge removed; feature works immediately without reloading or losing context.

## 16. Accessibility considerations

- [External standard] Ensure lock/Pro badges have accessible text (e.g., `aria-label="Heatmaps (Pro feature)"`) so screen reader users know a control is gated before activating it (WCAG 2.2).
- [External standard] Manage modal focus properly when opening the upgrade dialog and return focus to the triggering control on dismiss.
- **Keyboard & focus:** Keep gated buttons keyboard-focusable (using `aria-disabled="true"` or explicit upgrade triggers rather than silent disabled buttons) and restore focus cleanly if an upgrade dialog is dismissed. `[External standard]`

## 17. Responsive considerations

- [Inferred] Keep feature previews compact on mobile so the plan details, upgrade CTA, and close button are all easy to reach.

## 18. Content and information requirements

- [Source] Consistent tier badge on the feature entry point.
- [Source] Visual preview or concrete example of the feature in use.
- [Source] Required plan name, price, and trial end/reminder terms if a trial is offered.
- **Information architecture placement:** Keep gated features visible in their natural navigation/toolbar position with clear locked indicators rather than hiding them completely or scattering duplicate upsell pages. `[Original recommendation]`

## 19. Typical implementation concerns

- [Source] Track upgrade conversion rate per gate as well as drop-off or support complaints following gate encounters.
- [Inferred] Pair with [Pricing Table](pricingtable.md) when multiple plans unlock different feature sets.
### Verification criteria
- Verify gated controls clearly communicate why access is locked (`aria-disabled` or contextual explanation instead of silent no-ops), enforce entitlement server-side, and let keyboard users dismiss upgrade popovers via `Escape`. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Gating essential core actions so the free tier feels crippled.
- [Source] Locking a feature with no preview, no plan name, or no easy way back to the task.
- [Inferred] Silently disabling a button with no tooltip or explanation of why it cannot be clicked.

## 21. Related patterns

- [Paywall](paywall.md)
- [Usage Meter](usagemeter.md)
- [Trial Countdown](trialcountdown.md)
- [Pricing Table](pricingtable.md)
- [Endowment Effect](endowment-effect.md)

## 22. Ethical considerations

- [Source] Be upfront about plan names, post-trial prices, and trial end dates; never trap users in the upgrade dialog or hide the close action.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/FeatureGate
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** None listed.
