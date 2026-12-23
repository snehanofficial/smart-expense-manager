# Delay Discounting

## 1. Pattern identity
- **Name:** Delay Discounting `[Source]`
- **Also known as:** Hyperbolic discounting `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Other cognitive biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/delay-discounting `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
Users strongly prefer smaller rewards delivered immediately over larger rewards that require waiting, because perceived value decays rapidly with delay. `[Source]`

## 3. When to use
- Use to motivate immediate action by delivering tangible value right away (e.g., instant previews, immediate free shipping perks, or quick onboarding wins) rather than promising distant benefits. `[Source]` `[Inferred]`
- Use to break a large, delayed goal into small, immediate milestone rewards. `[Source]`

## 4. When not to use
- Do not use deferred-payment hooks ("buy now, pay later") to obscure total cost or encourage unaffordable debt. `[Inferred]`
- Do not sacrifice long-term product reliability or user well-being for short-term dopamine hits. `[Inferred]`

## 5. Solution overview
Prioritize immediate, concrete utility and fast delivery over marginally cheaper but delayed alternatives, and break long-horizon conversions into smaller, near-term wins. `[Source]`

## 6. Rationale and user psychology
Under hyperbolic/delay discounting, willingness to act decays sharply as the wait time for a reward increases. `[Source]` Users perceive immediate relief from friction (such as waived shipping today or delayed billing) as far more valuable than larger abstract savings later, and often pay a premium for faster delivery or instant access. `[Source]`

## 7. Anatomy and visual structure
- **Immediate reward cue:** Highlights what the user receives right now (e.g., "Instant access", "Arrives tomorrow"). `[Source]` `[Inferred]`
- **Milestone breakdown:** Splits a long journey into short-term, immediately rewarding steps. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User evaluates an action with either a distant payoff or an immediate benefit. `[Source]` `[Inferred]`
2. System surfaces an immediate win or fast-delivery option alongside clear total terms. `[Source]` `[Inferred]`
3. User acts promptly because the reward is tangible in the present. `[Source]`

## 9. Layout, spacing, and placement
- Place immediate value indicators (delivery date, instant download, first-step reward) directly beside the primary call to action. `[Inferred]`

## 10. Copy and microcopy guidelines
- State exact delivery times or immediate benefits clearly ("Get your report in 30 seconds" rather than vague future promises). `[Inferred]`

## 11. Responsive and mobile adaptation
- Keep immediate-value badges and milestone progress concise so they fit cleanly above the fold on mobile. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure dynamic delivery estimates or instant-reward status updates are exposed via accessible text rather than icon-only badges. `[External standard]`

## 13. Edge cases and error handling
- **Missed immediacy:** If an "instant" or fast-delivery promise cannot be met, notify the user proactively and offer an immediate remedy or refund. `[Inferred]`

## 14. Performance and loading behavior
- Deliver immediate digital rewards (previews, confirmations, starter templates) with minimal latency so the sense of immediacy is genuine. `[Inferred]`

## 15. Analytics and instrumentation
- Track time-to-first-value, step-by-step conversion across chunked milestones, and cancellation rates on deferred-payment offers. `[Inferred]`

## 16. Security and privacy considerations
- Ensure "instant access" flows still enforce proper authentication and transparent consent before billing or data processing. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Promising "instant" results followed by a hidden waitwall or manual approval delay. `[Inferred]`
- Using deferred payments to mask high interest rates or recurring fees. `[Inferred]`

## 18. Implementation checklist
- [ ] Front-load tangible user value in onboarding and checkout flows. `[Source]` `[Inferred]`
- [ ] Break multi-week goals into immediate, verifiable micro-wins. `[Source]`
- [ ] Disclose future costs plainly whenever offering delayed payment. `[Inferred]`

## 19. Verification and testing criteria
- Verify that promised immediate rewards or fast-delivery options actually execute within the stated timeframe. `[Inferred]`

## 20. Examples and industry usage
- The source cites Richard Thaler (1981) on dynamic inconsistency, free-shipping thresholds that reward immediate cart additions, delayed payment options, and premium fast-delivery services. `[Source]`

## 21. Related patterns
- [Present Bias](present-bias.md) (closely related preference for immediate wants over future shoulds) `[Source]`
- [Temptation Bundling](temptation-bundling.md) (pairing immediate rewards with long-term beneficial tasks) `[Inferred]`
- [Fixed Rewards](fixed-rewards.md) (delivering predictable rewards on action completion) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Exploiting delay discounting with high-interest "pay later" traps, addictive micro-rewards, or hidden future charges harms users who struggle with self-control. `[Inferred]`
- **Informed consent:** Any offer that delays payment or shifts costs to the future must show the full future obligation clearly at the moment of commitment. `[External standard]`
- **Helpful vs. manipulative nudging:** Helpful nudging removes friction and delivers real immediate value (or breaks hard goals into rewarding steps); manipulative nudging baits users with instant gratification while hiding long-term costs. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/delay-discounting `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Thaler (1981), Some Empirical Evidence on Dynamic Inconsistency; Hardman (2009), Judgment and decision making; Learning Loop (Delay Discounting). `[Source]`
