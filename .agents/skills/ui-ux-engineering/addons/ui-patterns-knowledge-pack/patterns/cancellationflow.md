# Cancellation Flow

## 1. Pattern identity

- **Name:** Cancellation Flow
- **Also known as:** Cancel Flow, Offboarding, Exit Flow
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Upgrades and exits
- **Canonical URL:** https://ui-patterns.com/patterns/CancellationFlow
- **Source completeness:** complete

## 2. Problem it addresses

[Source] Users trying to cancel a subscription or close an account often encounter either generic retention offers or deliberate friction and obstacles, neither of which respects their reason for leaving.

## 3. Primary user goal

[Source] Find the cancellation option easily, understand what happens to their billing and data, and complete the exit cleanly in a few steps.

## 4. Underlying interaction model

[Source] Place cancellation clearly in account or billing settings, optionally ask why they are leaving, offer at most one tailored alternative *beside* (never blocking) the exit, explain data retention/export, and confirm completion cleanly.

## 5. How the pattern works

1. [Source] Place the cancel or close-account option where users expect it (account or billing settings) with plain, unmistakable wording.
2. [Source] Optionally ask one skippable question about the reason for leaving.
3. [Source] Respond once with an alternative tailored to that reason (e.g., pause for low usage, lower-tier plan for price, support for technical issues), placed *beside* the cancel button rather than blocking the path.
4. [Source] Explain clearly what happens to user data, whether/how long it is kept, and offer a data export before or during exit (especially for full account closure).
5. [Source] Require a deliberate confirmation (such as password entry for account deletion), display a clear confirmation of the effective date and status (plus any grace period to undo deletion), and invite optional feedback *after* the exit.

## 6. When to use it

- [Source] Whenever users can end a paid subscription or close an account.
- [Source] When you want to understand churn reasons and present relevant alternatives without obstructing the exit.

## 7. When not to use it

- [Source] Never skip a clear cancellation flow, even when no retention offer applies; every subscription or account product needs a straightforward way out.

## 8. Conditions and prerequisites

- [Inferred] Billing cancellation and account deletion must be cleanly separated so users who only want to stop paying do not accidentally lose their account data, and vice versa.

## 9. Common variations

- [Source] **Plan cancellation / pause:** Lists "Change plan", "Pause", and "Cancel" side by side with effective dates and continued access until period end.
- [Source] **Account closure with grace period:** Exports data, confirms with password, and states the exact future deletion date with a one-click "Cancel deletion" recovery option.

## 10. Alternative patterns

- [Source] [Trial Countdown](trialcountdown.md): Provides upfront visibility and an easy exit *before* a trial converts to a paid plan.

## 11. Benefits

- [Source] Saves users who genuinely benefit from a pause, downgrade, or support fix while respecting everyone else.
- [Source] Preserves brand trust and keeps the door open for former users to return.

## 12. Drawbacks and trade-offs

- [Source] Making the exit-reason survey mandatory turns a helpful question into a gate.
- [Source] Generic offers shown before asking the reason fail to address why the user is leaving.

## 13. User expectations

- [Source] Users expect cancelling to take roughly as few steps as signing up, and to find it in billing/account settings.
- [Source] Users expect clear confirmation of when billing stops and what happens to their data.

## 14. Cognitive considerations

- [Source] Honest [Framing](framing.md) states real consequences of leaving (e.g., losing personalized recommendations), whereas manipulative flows abuse [Loss Aversion](loss-aversion.md) with invented losses or guilt copy.

## 15. Relevant interaction states

- [Inferred] **Settings entry:** Plainly labeled cancel/close link in billing or account settings.
- [Inferred] **Optional reason & side-by-side options:** Skippable reason prompt plus tailored alternative alongside direct exit.
- [Inferred] **Deliberate confirmation:** Final confirm step (e.g., password for account deletion) and data-export offer.
- [Inferred] **Confirmed exit / grace period:** Clear summary of effective date, data retention/grace period, one-step undo/re-open link, and optional post-exit feedback.
- **Pending / processing:** Disable duplicate submit clicks during cancellation/deletion requests, show explicit processing feedback, and handle timeout/retry without ambiguous billing state. `[Original recommendation]`

## 16. Accessibility considerations

- [External standard] Use clear, descriptive button labels ("Cancel subscription", "Keep subscription") without deceptive visual hierarchy tricks, and ensure all confirmation dialogs and post-exit status messages are keyboard- and screen-reader-accessible (WCAG 2.2).
- **Focus management:** Move focus cleanly to step headings or confirmation dialogs during multi-step cancellation, trap focus inside final delete-account confirmation modals, and return focus to settings if cancelled. `[External standard]`

## 17. Responsive considerations

- [Inferred] Stack side-by-side plan options (Change, Pause, Cancel) cleanly on mobile without hiding the Cancel option below folded marketing copy.

## 18. Content and information requirements

- [Source] Plain-language cancellation entry point.
- [Source] Effective date of cancellation and continued-access terms.
- [Source] Data deletion timeline, export option, and re-open/grace-period details.

## 19. Typical implementation concerns

- [Source] Track save rate by stated reason, return rate of former customers, and cancellation-related support complaints.
- [Inferred] Verify compliance with regional consumer-protection rules requiring simple, online cancellation parity with signup.
### Verification criteria
- Verify cancellation is discoverable from billing/account settings, requires no mandatory exit survey, preserves keyboard focus through confirmation, confirms effective date/data impact clearly, and separates plan cancellation from account deletion. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Hiding cancel links, forcing phone calls, stacking repeated confirmation screens, or using guilt-inducing ("confirmshaming") copy.
- [Source] Making the exit-reason question required before allowing cancellation.
- [Source] Inventing fake losses to scare users into staying.

## 21. Related patterns

- [Trial Countdown](trialcountdown.md)
- [Paywall](paywall.md)
- [Loss Aversion](loss-aversion.md)
- [Framing](framing.md)

## 22. Ethical considerations

- [Source] Dark-pattern obstacles, hidden exits, mandatory surveys, and guilt copy damage trust and violate consumer-protection laws in many jurisdictions. Keep exits honest, direct, and at least as easy as joining.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/CancellationFlow
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** None listed.
