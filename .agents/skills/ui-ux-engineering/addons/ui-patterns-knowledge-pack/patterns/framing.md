# Framing

## 1. Pattern identity
- **Name:** Framing `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Loss Aversion `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/framing `[Source]`
- **Source completeness:** complete (1 screenshot on the page) `[Source]`

## 2. Problem summary
The way identical factual information is worded, numbered, or visually compared strongly alters how users judge value and make decisions. `[Source]`

## 3. When to use
- Use when presenting factual evidence, metrics, pricing, or trade-offs where clarity of context helps users evaluate options accurately. `[Source]` `[Inferred]`
- Use loss framing ("Don't lose your progress") when motivating users to complete an important protective action, or gain framing ("90% uptime") when highlighting reliability. `[Source]` `[Inferred]`

## 4. When not to use
- Do not use selective framing to disguise material costs, risks, or poor performance in ways that mislead users. `[Inferred]`
- Do not use fear-inducing loss frames for trivial marketing notifications. `[Inferred]`

## 5. Solution overview
Choose whether to present a fact as a gain, a loss, or a benchmarked comparison depending on the decision context, using clear words, numbers, and imagery that establish a fair reference point. `[Source]` `[Inferred]`

## 6. Rationale and user psychology
As explained by Prospect Theory, people evaluate outcomes relative to a reference point rather than in absolute terms. `[Source]` When an option is framed positively (as a gain), users tend to be risk-averse; when framed negatively (as a loss), users become more willing to take risks to avoid the loss. `[Source]` Comparing a metric against an industry or competitor benchmark further shifts perceived value. `[Source]`

## 7. Anatomy and visual structure
- **Primary statement / metric:** The core fact expressed in gain, loss, or relative terms (e.g., "90% lean" vs. "10% fat"). `[Source]`
- **Reference benchmark:** Optional comparison value (e.g., industry average or prior baseline) that anchors interpretation. `[Source]`
- **Supporting visual:** Chart, badge, or icon reinforcing the intended frame. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User views a metric, offer, or choice presented with a specific frame and reference point. `[Source]` `[Inferred]`
2. User interprets the implied value or risk based on the gain/loss wording and comparison context. `[Source]`
3. User acts on the choice (e.g., selects a plan, enables a safeguard, or dismisses an offer). `[Inferred]`

## 9. Layout, spacing, and placement
- Keep the framed claim and its underlying absolute numbers or benchmark close together so users can verify the context without hunting. `[Inferred]`

## 10. Copy and microcopy guidelines
- Use concrete, accurate numbers alongside framed headlines (e.g., pair "Save 20% annually" with the exact dollar total). `[Inferred]`
- Use loss-framed copy sparingly for genuine user-protective actions (e.g., unsaved work or expiring credits) rather than manufactured urgency. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Ensure comparison labels and benchmark figures do not wrap awkwardly or get truncated on narrow viewports, as missing context changes the frame. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Do not rely solely on red/green color coding to convey loss vs. gain frames; include explicit text labels and icons. `[External standard]`

## 13. Edge cases and error handling
- **Ambiguous percentages:** Clarify the denominator whenever presenting relative percentages (e.g., "3 out of 5 stars vs. 2-star industry average") so users are not confused. `[Source]` `[Inferred]`

## 14. Performance and loading behavior
- Load comparison benchmarks alongside primary figures so the frame does not shift abruptly after initial render. `[Inferred]`

## 15. Analytics and instrumentation
- A/B test gain vs. loss framing on key flows while monitoring not only conversion rate, but also refund, churn, and user satisfaction metrics. `[Inferred]`

## 16. Security and privacy considerations
- Present privacy and permission trade-offs neutrally (e.g., stating both what data is collected and what functionality is enabled) rather than one-sided framing. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Using misleading relative comparisons (e.g., cherry-picked baselines) to make a weak metric look strong. `[Inferred]`
- Framing a paid upsell as a "loss" of features the user never had. `[Inferred]`

## 18. Implementation checklist
- [ ] Verify all framed claims are factually accurate and include absolute numbers where helpful. `[Inferred]`
- [ ] Match gain vs. loss framing to the user's actual risk/benefit context. `[Source]`
- [ ] Ensure benchmarks and comparison baselines are fair and clearly labeled. `[Source]` `[Inferred]`

## 19. Verification and testing criteria
- Verify that users can understand both the relative frame and the underlying absolute value without confusion. `[Inferred]`
- Verify color-independent indicators for positive/negative framing. `[External standard]`

## 20. Examples and industry usage
- The source cites framing ground beef as "90% lean" vs. "10% fat", comparing a 3-star product against a 2-star competitor, and messaging "Don't lose your offer" vs. "Here's an offer" (plus 1 screenshot on the page). `[Source]`

## 21. Related patterns
- [Loss Aversion](loss-aversion.md) (why loss frames motivate action more strongly than gain frames) `[Source]`
- [Anchoring](anchoring.md) (establishing the initial reference point for comparison) `[Inferred]`
- [Negativity Bias](negativity-bias.md) (greater weight given to negative framing) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Confirmshaming ("No thanks, I hate saving money") and deceptive risk framing are manipulative uses of framing that erode trust. `[Inferred]`
- **Informed consent:** Critical disclosures (fees, cancellation terms, data collection) must use clear, neutral framing so users can give genuine informed consent. `[External standard]`
- **Helpful vs. manipulative nudging:** Helpful nudging frames complex statistics in relatable terms (e.g., "90% of similar teams chose X" or "Saves 2 hours/week") to aid comprehension; manipulative nudging distorts denominators or exploits fear to pressure a choice. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/framing `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Tversky & Kahneman (1981), The framing of decisions and the psychology of choice, Science; Gamliel & Herstein (2007), The effect of framing on willingness to buy private brands; Wikipedia (Framing effect); Learning Loop (Framing Effect). `[Source]`
