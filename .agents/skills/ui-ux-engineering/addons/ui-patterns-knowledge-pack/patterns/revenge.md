# Retaliation

## 1. Pattern identity

- **Name:** Retaliation `[Source]`
- **Also known as:** Revenge, Negative Reciprocity `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Social `[Source]`
- **Subcategory:** Social biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/revenge `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users tend to repay perceived fairness or unfairness in kind, and negative slights or broken trust trigger disproportionately strong pushback. `[Source]`

## 3. When to use

- Use in playful, low-stakes competitive mechanics (such as friendly game challenges or leaderboards) where "getting someone back" is mutually opted-in and fun. `[Source]`
- Use as a structured community moderation signal (such as downvoting or flagging harmful content) paired with clear rules and safeguards. `[Source]`
- Use as a design diagnostic to ensure the product always gives fair value before asking for payment, data, or commitment. `[Source]`

## 4. When not to use

- Do not use when competitive retaliation can escalate into harassment, toxic feuds, or personal vendettas. `[Source]`
- Do not use negative feedback mechanics without rate limits, moderation, and appeal paths. `[Source]`
- Do not extract value (money, attention, data) unfairly before delivering value, as users will retaliate through churn and public backlash. `[Source]`

## 5. Solution mechanics

1. **Give before asking:** Deliver clear, upfront value before requesting payment, registration, or personal data so users perceive a fair exchange. `[Source]`
2. **Design safe playful rivalry:** In games or challenges, allow friendly turn-based "takeovers" or rematches with explicit opt-in and clear boundaries. `[Source]`
3. **Channel dissatisfaction constructively:** Provide structured reporting, rating, or feedback mechanisms rather than leaving users to vent externally. `[Source]`
4. **Add safeguards and balance:** Pair any negative feedback or competitive strike mechanism with cooldowns, rate limits, and positive reinforcement channels. `[Source]`

## 6. Rationale and user psychology

Retaliation (negative reciprocity) is driven by the human desire for fairness and equity. `[Source]` Because of loss aversion, a perceived loss or unfair treatment hurts roughly twice as much as an equivalent gain feels good, so users retaliate more intensely to perceived exploitation than they reward generosity. `[Source]` Fehr and Gachter's research shows people routinely incur personal costs to punish unfair behavior, which translates digitally into negative reviews, boycotts, or community downvoting. `[Source]`

## 7. Interaction states and lifecycle

- **Trigger:** User experiences an unfair exchange, a rule violation, or a playful competitive challenge. `[Inferred]`
- **Response window:** User seeks an action to restore balance (rematch, downvote, report, or public review). `[Inferred]`
- **Safeguard check:** System enforces rate limits, cooldowns, or moderation rules before applying impact. `[Source]`
- **Resolution / Appeal:** Affected parties receive transparent context and a fair path to respond or appeal. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Avoid making negative actions (downvote, report, strike) visually dominant over positive or constructive actions. `[Source]`
- In playful rivalry UIs, use lighthearted framing (rematch badges, friendly challenge banners) rather than hostile or aggressive language. `[Inferred]`
- Clearly display community guidelines near rating or reporting controls. `[Source]`

## 9. Copy and microcopy guidance

- Frame competitive prompts playfully ("Challenge back" or "Reclaim your spot") rather than aggressively. `[Inferred]`
- Explain clearly why a moderation or negative action occurred and how the affected user can appeal or resolve it. `[Source]`
- Encourage constructive, specific feedback when users leave low ratings or reports. `[Source]`

## 10. Validation, feedback, and error recovery

- Enforce per-user rate limits and cooldowns on downvotes, flags, or negative reactions to prevent brigading. `[Source]`
- Provide an accessible appeal workflow and transparent status updates when a user's content or account is penalized. `[Source]`

## 11. Keyboard and focus behavior

- Ensure reporting, voting, rematch, and appeal controls are keyboard-accessible with clear focus indicators. `[External standard]`
- Require explicit confirmation for high-impact moderation or account actions to prevent accidental triggers. `[Inferred]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 3.3.4 (Error Prevention):** Confirm or allow reversal for consequential negative actions (such as blocking or formal reporting). `[External standard]`
- **WCAG 2.2 SC 4.1.2 (Name, Role, Value):** Expose vote/report states and counts accurately to assistive technologies. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Separate positive and negative action targets with adequate spacing and at least 24x24 CSS px (prefer 44x44 CSS px) hit areas to prevent accidental taps. `[External standard]`

## 14. Performance and perceived latency

- Process abuse/brigading detection asynchronously on the server while giving the submitting user immediate confirmation of their report or vote. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Prevent coordinated brigading, sockpuppet accounts, and automated mass-downvoting through anomaly detection and identity/rate checks. `[Source]`
- Keep reporter identities confidential where appropriate to prevent retaliatory harassment against whistleblowers. `[Inferred]`

## 16. Edge cases and failure modes

- **Pile-on / Groupthink:** Visible downvote counts can trigger cascading pile-ons against minority viewpoints. `[Source]`
- **Weaponized reporting:** Users may abuse flagging or negative reviews to settle personal grudges or silence competitors. `[Source]`
- **Toxic escalation:** Unchecked retaliation loops drive away newcomers and burn out active contributors. `[Source]`

## 17. Anti-patterns and common mistakes

- Asking for payment, contacts, or intrusive permissions before delivering any value, triggering user resentment and backlash. `[Source]`
- Shipping unmoderated downvote or "callout" mechanics with no cooldowns or anti-abuse limits. `[Source]`
- Hiding or blocking legitimate user dissatisfaction instead of providing fair resolution channels. `[Inferred]`

## 18. Implementation notes for agents

- Build anti-brigading guards (rate limits, cooldown windows, anomaly flags, human review queues) into any negative feedback or community moderation feature. `[Source]`
- Balance negative signals with prominent positive recognition mechanisms so community sentiment does not skew hostile. `[Source]`
- Audit monetization and data-collection flows for perceived fairness to avoid triggering user retaliation outside the app (reviews, churn). `[Source]`

## 19. Verification and test checklist

- Verify rate limits and cooldowns block rapid or coordinated negative actions. `[Source]`
- Verify affected users receive clear reasons and a working appeal path. `[Source]`
- Verify playful rivalry features include opt-out or mute controls. `[Inferred]`
- Verify reporting and voting controls are keyboard-operable and screen-reader accessible. `[External standard]`

## 20. Source examples and evidence

- Source page notes 0 screenshots on the page. `[Source]`
- Source discusses Foursquare mayorship takeovers (playful rivalry), Reddit downvoting (community curation and pile-on risk), and eBay buyer/seller reputation accountability. `[Source]`

## 21. Related patterns

- [Reciprocation](reciprocation.md): positive counterpart; give value first before asking. `[Source]`
- [Loss Aversion](loss-aversion.md): explains why perceived slights hurt more than equivalent gains. `[Source]`
- [Social Proof](social-proof.md): visible crowd reactions can amplify negative pile-ons. `[Source]`
- [Commitment and Consistency](commitment-consistency.md): public negative stances tend to harden over time. `[Source]`
- [Reputation](reputation.md): negative feedback directly shapes trust scores. `[Source]`
- [Flagging and Reporting](flagging-and-reporting.md): structured UI pattern for content moderation. `[Inferred]`

## 22. Ethical considerations

- **Harassment and cyberbullying:** Never enable unguarded retaliation mechanics that can be weaponized for personal vendettas or targeted abuse. `[Source]`
- **Suppressing minority voices:** Guard against groupthink and pile-on effects where visible negative counts silence legitimate dissent. `[Source]`
- **Fair value exchange:** Never use deceptive fees, hidden terms, or dark patterns; users deserve fair, transparent treatment and accessible redress. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/revenge `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Fehr & Gachter (2000) "Fairness and Retaliation"; Smith & Doe (1985); Brosnan & De Waal (2003); Johnson & White (1990); Perez & Lee (2000); Gouldner (1960); Kahneman & Tversky (1979); Learning Loop *Retaliation* play (`https://learningloop.io/plays/psychology/retaliation`). `[Source]`
