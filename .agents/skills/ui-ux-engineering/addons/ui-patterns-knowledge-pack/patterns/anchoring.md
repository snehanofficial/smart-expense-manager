# Anchoring

## 1. Pattern identity
- **Name:** Anchoring `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Perception and memory `[Source]`
- **Subcategory:** Comprehension `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Anchoring `[Source]`
- **Source completeness:** complete (12 screenshots noted on source page) `[Source]`

## 2. Problem summary
People rely heavily on the first piece of numerical or comparative information they see, using it as a reference point for all subsequent judgments of value or fairness. `[Source]`

## 3. When to use
- Use when you want to frame a price, discount, or tier as fair or good value relative to a realistic reference point. `[Source]`
- Use when you want to shape user expectations around how much to pay, donate, tip, or bid. `[Source]`

## 4. When not to use
- Do not use fabricated or inflated "original" prices to create artificial discounts, which deceives users and violates consumer-protection laws in many jurisdictions. `[Inferred]`
- Do not rely on extreme, implausible anchors that users immediately reject as unrealistic. `[Source]` `[Inferred]`

## 5. Solution overview
Introduce a plausible, higher-value reference point first (such as a regular retail price, an enterprise tier, or a suggested donation amount) before or alongside the target option. `[Source]` Keep the anchor within a credible range so users accept it as a benchmark rather than dismissing it, noting that anchoring is strongest with unfamiliar products and weaker among experienced buyers. `[Source]`

## 6. Rationale and user psychology
First identified by Muzafer Sherif (1958) and popularized by Tversky and Kahneman (1974), anchoring is one of the most robust cognitive heuristics. `[Source]` Because people struggle to judge absolute value in isolation, an initial number acts as a mental benchmark that pulls subsequent estimates toward itself (assimilation anchoring) or makes surrounding options look smaller by contrast (contrast anchoring). `[Source]` Even when people are explicitly warned about anchoring, they still adjust insufficiently from the starting value. `[Source]`

## 7. Anatomy and visual structure
- **Anchor value:** The initial reference figure (e.g., strikethrough original price, highest-tier plan, or pre-selected suggested amount) placed first in reading order. `[Source]` `[Inferred]`
- **Target value:** The primary price, offer, or option positioned next to the anchor for immediate comparison. `[Source]` `[Inferred]`
- **Comparison context:** Optional savings badge, percentage, or feature matrix explaining the difference between the anchor and target. `[Inferred]`

## 8. Interaction flow and state transitions
1. User views a pricing page, product card, or contribution selector. `[Source]` `[Inferred]`
2. Eye gaze encounters the anchor value first (leftmost column, top price, or strikethrough reference). `[Source]` `[Inferred]`
3. User evaluates the target option relative to that benchmark, perceiving greater value or adjusting their chosen amount toward the anchor. `[Source]`

## 9. Layout, spacing, and placement
- Present the anchor before the target in natural reading order (top-to-bottom or left-to-right, or highest-to-lowest pricing tiers). `[Inferred]`
- Keep the anchor and target visually close so the comparison happens effortlessly without scrolling. `[Inferred]`

## 10. Copy and microcopy guidelines
- Label reference prices clearly and truthfully (e.g., "List price", "Annual billing equivalent") rather than vague crossed-out numbers. `[Inferred]`
- Use concrete, believable figures for suggested amounts or tiers. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- When stacking multi-column pricing tables vertically on mobile, preserve the intended anchor-first order (or highlight the recommended tier clearly) so the comparison frame is not lost. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure strikethrough reference prices are not conveyed by CSS `text-decoration` alone; provide screen-reader context (such as visually hidden text "Original price:" before the strikethrough figure and "Sale price:" before the current price). `[External standard]`

## 13. Edge cases and error handling
- If a discount expires or a currency changes, update both the anchor and target values atomically so mismatched comparisons never appear. `[Inferred]`

## 14. Performance and loading behavior
- Load pricing and discount metadata together so the target price does not flash before the anchor or vice versa. `[Inferred]`

## 15. Analytics and instrumentation
- Track average order value, tier selection distribution, and custom-input amounts across different anchor sets to verify fair conversion without elevated refund rates. `[Inferred]`

## 16. Security and privacy considerations
- Validate all prices and discount calculations server-side; never trust client-submitted anchor or sale values. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Inventing fake "Was $999" prices for items that were never sold at that price. `[Inferred]`
- Setting an anchor so absurdly high that users lose trust in the brand. `[Source]` `[Inferred]`
- Pre-selecting an aggressively high donation or tip anchor that shames users who choose a lower amount. `[Inferred]`

## 18. Implementation checklist
- [ ] Place a credible, truthful reference value before or alongside the target option. `[Source]` `[Inferred]`
- [ ] Keep the anchor within a plausible range for the target audience. `[Source]`
- [ ] Add screen-reader labels for strikethrough or comparison prices. `[External standard]`

## 19. Verification and testing criteria
- Verify that reference prices reflect genuine historical or tier values and update consistently across currencies. `[Inferred]`
- Confirm screen readers distinguish clearly between reference and active prices. `[External standard]`

## 20. Examples and industry usage
- E-commerce "MSRP / Was / Now" pricing, SaaS pricing tables listing the Enterprise tier first, and charity or tipping screens with suggested preset amounts. `[Source]` `[Inferred]`

## 21. Related patterns
- [Pricing Table](pricingtable.md)
- [Decoy Effect](decoy-effect.md)
- [Framing](framing.md)
- [Isolation Effect](isolation-effect.md)
- [Value Attribution](value-attribution.md)
### Suitable alternatives & selection trade-offs
- **Transparent side-by-side comparison ([Pricing table](pricingtable.md)):** Help users evaluate genuine feature-to-value differences rather than relying on artificial high anchor prices that erode trust. `[Original recommendation]`

## 22. Ethical considerations
Anchoring works even when users are aware of it, making it easy to abuse. `[Source]` Never fabricate reference prices, conceal mandatory fees from the anchor comparison, or use manipulative presets in tipping, charity, or subscription flows. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Anchoring (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- William Poundstone (2010), *Priceless: The Myth of Fair Value (and How to Take Advantage of it)*, Hill and Wang
- Matthew Amster-Burton, *Price Anchoring, Or Why a $499 iPad Seems Inexpensive*: http://www.mint.com/blog/how-to/price-anchoring/
- A. Tversky & D. Kahneman (1974), "Judgment under uncertainty: Heuristics and biases", *Science*, 185(4157), 1124-1131
- Decision Lab, *Anchoring Bias, explained*: https://thedecisionlab.com/biases/anchoring-bias/
- Marco Carrasco Villanueva, *How Does Anchoring Impact Our Decisions?*: https://thedecisionlab.com/insights/consumer-insights/anchoring-influence-daily-decisions/
- Andrea J. Caceres-Santamaria, *The Anchoring Effect*: https://research.stlouisfed.org/publications/page1-econ/2021/04/01/the-anchoring-effect
- M. Sherif, D. Taub & C. I. Hovland (1958), "Assimilation and contrast effects of anchoring stimuli on judgments", *Journal of Experimental Psychology*, 55(2), 150-155
- Learning Loop, *Anchoring Bias*: https://learningloop.io/plays/psychology/anchoring-bias
