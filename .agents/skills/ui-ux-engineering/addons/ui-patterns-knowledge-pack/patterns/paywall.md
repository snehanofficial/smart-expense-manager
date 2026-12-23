# Paywall

## 1. Pattern identity

- **Name:** Paywall
- **Also known as:** Permission Wall, Sign-Up Wall
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Upgrades and exits
- **Canonical URL:** https://ui-patterns.com/patterns/Paywall
- **Source completeness:** complete

## 2. Problem it addresses

[Source] A publisher or product needs to restrict access to content or an area of a site until the user pays or completes a qualifying exchange.

## 3. Primary user goal

[Source] Understand why access is restricted, what value lies behind the wall, and what options exist to unlock it.

## 4. Underlying interaction model

[Source] Block access to gated content or areas at a defined threshold (hard wall, metered quota, time pass, or selective freemium) and present the required monetary or non-monetary exchange to unlock it.

## 5. How the pattern works

1. [Source] Determine the access boundary strategy (full site wall, selective freemium content, metered article limit, time-limited pass, per-piece purchase, or bulk/company licensing).
2. [Source] Allow any permitted free preview or metered items up to the configured threshold.
3. [Source] When the user hits a restricted item or threshold, block full access and display the paywall prompt explaining how to unlock it.
4. [Source] Present the accepted exchange mechanism (direct payment/subscription, print-edition linkage, marketing/lead permission, survey/ad time, or social sharing).
5. [Inferred] Grant immediate access to the requested content once payment or the qualifying action completes.

## 6. When to use it

- [Source] When you need to monetize produced content directly.
- [Source] When users are willing to pay for the content and its perceived value exceeds the requested price.

## 7. When not to use it

- [Source] When the site relies purely on banner ad impressions and maximizing total pageviews is the primary business goal.

## 8. Conditions and prerequisites

- [Inferred] Entitlement state (metered count, active subscription, or single-item purchase) must be tracked reliably across sessions and enforced server-side.

## 9. Common variations

- [Source] **Hard paywall:** All content sits behind a site-wide paywall.
- [Source] **Freemium:** Core or selected content is free while premium items require payment.
- [Source] **Metered (taxometer):** Grants a fixed number of free views before triggering the paywall.
- [Source] **Time pass / archive pass:** Sells day, week, month, or year access.
- [Source] **Pay-per-piece / bulk sales:** Sells single items or company-wide licenses.
- [Source] **Non-monetary exchange:** Unlocks access via print subscription, contact/lead permission, survey/commercial viewing, or social sharing.

## 10. Alternative patterns

- [Source] [Feature Gate](featuregate.md): Keeps the overall product open and prompts only when the user clicks a specific paid feature.
- [Source] [Usage Meter](usagemeter.md): Shows remaining quota calmly before a hard limit is hit.

## 11. Benefits

- [Source] Provides a direct revenue stream independent of declining display-advertising yields.

## 12. Drawbacks and trade-offs

- [Source] Reduces raw pageviews and organic sharing when content is locked too aggressively.
- [Inferred] Poorly communicated walls frustrate users who arrived expecting free access.

## 13. User expectations

- [Inferred] Users expect clear pricing, transparent terms, and immediate access after paying, plus a clear way to sign in if they already subscribe.

## 14. Cognitive considerations

- [Inferred] Metered and freemium walls let users experience value before being asked to pay, whereas hard walls require strong prior brand trust.

## 15. Relevant interaction states

- [Inferred] **Free / metered remaining:** Content accessible (optionally showing remaining free views).
- [Inferred] **Blocked / wall active:** Content truncated or locked with unlock/sign-in options.
- [Inferred] **Unlocked:** Full content rendered immediately after payment or sign-in.
- **Pending / entitlement check:** Resolve subscription entitlement before flashing gated content or falsely showing a paywall to already-subscribed users. `[Original recommendation]`

## 16. Accessibility considerations

- [External standard] Ensure the paywall overlay or inline gate is keyboard-navigable, includes a clear heading and sign-in/subscribe controls, and does not trap screen reader users in obscured background content (WCAG 2.2).
- **Focus management:** When a paywall renders as a blocking modal/interstitial, trap focus inside, make background content `inert`, and restore focus if dismissed (for soft/metered walls). `[External standard]`

## 17. Responsive considerations

- [Inferred] Ensure pricing options, sign-in links, and payment buttons fit cleanly on mobile viewports without horizontal overflow.

## 18. Content and information requirements

- [Source] Clear explanation of what is restricted and what the user gains by unlocking.
- [Source] Explicit pricing, pass duration, or non-monetary exchange terms.
- [Inferred] Prominent "Already a subscriber? Sign in" option.

## 19. Typical implementation concerns

- [Inferred] Enforce paywall checks on the backend rather than relying solely on client-side CSS overlays.
- [Inferred] Preserve the user's destination URL across checkout or login so they return directly to the article or feature they tried to open.
### Verification criteria
- Verify paywall gates enforce entitlement server-side, present transparent pricing/billing terms, trap/restore focus cleanly if modal, and never block public legal/privacy/navigation links unexpectedly. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Inferred] Blocking a user who already has an active subscription because the "Sign in" link is hidden.
- [Inferred] Dropping the user back on the homepage after checkout instead of the content they paid to read.

## 21. Related patterns

- [Feature Gate](featuregate.md)
- [Usage Meter](usagemeter.md)
- [Trial Countdown](trialcountdown.md)
- [Pricing Table](pricingtable.md)

## 22. Ethical considerations

- [Inferred] Be transparent about recurring billing, non-monetary data/permission exchanges, and how to cancel ([Cancellation Flow](cancellationflow.md)).

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/Paywall
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** None listed.
