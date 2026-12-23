# Pricing table

## 1. Pattern identity

- **Name**: Pricing table
- **Also known as**: None stated in source
- **Type**: UI Interaction Pattern
- **Category**: Miscellaneous
- **Subcategory**: Shopping
- **Canonical URL**: https://ui-patterns.com/patterns/PricingTable
- **Source completeness**: complete

## 2. Problem it addresses

Users need to compare multiple subscription plans or product tiers side by side to understand how features, limits, and prices differ [Source].

## 3. Primary user goal

Evaluate available plans quickly, identify which tier fits their needs and budget, and proceed to sign up or purchase [Source].

## 4. Underlying interaction model

Side-by-side matrix comparison: product variants (typically monthly/quarterly/yearly plans) are aligned in columns so users can scan features, resource limits, and prices across tiers, often followed by a billing FAQ [Source].

## 5. How the pattern works

1. Present product variants/plans in aligned columns comparing price and included features [Source].
2. Differentiate tiers using clear upgrade hooks: unlocked features, storage/resource caps, consumption/traffic limits, or number of allowed services/projects [Source].
3. Use visual hierarchy (sparingly varied background colors, typography scale, and emphasis) to distinguish plans and highlight a recommended tier [Source].
4. Keep the table concise, or repeat plan prices/CTAs at both top and bottom so users do not lose pricing context while scrolling [Source].
5. Place a short [FAQ](frequently-asked-questions-faq.md) directly beneath the table addressing billing, free plans, and guarantees [Source].

## 6. When to use it

- Use when offering more than one version or plan of a product [Source].
- Use when users need to compare how tiers differ in both features and price [Source].

## 7. When not to use it

- Do not use when customers buy multiple distinct products at once or browse across sessions to pay later; use [Product page](productpage.md) and [Shopping Cart](shoppingcart.md) instead [Source].

## 8. Conditions and prerequisites

- A single core product offered in distinct tiers/plans with well-defined differentiation [Source].

## 9. Common variations

- Descending-price order (most expensive on the left) vs. ascending-price order [Source].
- Three-tier "Goldilocks" layout (budget, middle recommended, premium) [Source].
- Monthly/yearly billing toggle paired with comparison matrix [Inferred].

## 10. Alternative patterns

- [Product page](productpage.md) and [Shopping Cart](shoppingcart.md) for multi-item e-commerce catalogs [Source, Inferred].

## 11. Benefits

- Clarifies tier differences and guides visitors toward selecting a paid plan [Source].

## 12. Drawbacks and trade-offs

- Long feature matrices cause users to lose sight of prices and CTAs at the top unless headers are sticky or repeated [Source].
- Aggressive decoy pricing or exaggerated feature contrasts can feel manipulative if they do not reflect real user value [Source, Inferred].

## 13. User expectations

Users expect transparent pricing, honest feature comparisons, clear billing cadence, and immediate answers to refund/cancellation questions [Source, Inferred].

## 14. Cognitive considerations

People tend to avoid extremes (Goldilocks effect), often gravitating toward a middle option when flanked by budget and premium tiers [Source]. Reading left-to-right means column order shapes anchoring [Source].

## 15. Relevant interaction states

- Default comparison view [Source].
- Billing-period toggle (monthly vs. annual) [Inferred].
- Highlighted / recommended plan [Source].
- Hover / focus on plan CTA [Inferred].

## 16. Accessibility considerations

- Use semantic `<table>` markup with `<th>` column and row headers (or clearly structured plan cards with headings) and ensure strike-through/faded unavailable features have screen-reader-accessible text (e.g., "Not included") rather than relying on visual opacity or strikethrough alone [External standard].
- **Keyboard & focus:** Ensure billing-interval toggles (Monthly/Annual) and tier CTAs operate via `Tab`/`Enter`/`Space` without shifting focus unexpectedly when prices recalculate. `[External standard]`

## 17. Responsive considerations

- Multi-column comparison tables break on mobile; stack plans as individual cards or provide a tier-selector tab view on narrow screens [Inferred].

## 18. Content and information requirements

- Plan name, price, billing interval, key differentiators/limits, clear CTA button, and supporting billing FAQ [Source].

## 19. Typical implementation concerns

- Keeping sticky headers or repeated CTAs aligned on long tables, and ensuring traffic/consumption overage fallbacks are clearly documented [Source].
### Verification criteria
- Verify semantic `<table>` or accessible comparison cards, plain disclosure of billing intervals and limits without pre-checked add-ons, clear non-color-only recommended-tier labeling, and reflow without horizontal clipping at `320px`. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Hiding prices or billing frequency behind "Contact us" for standard self-serve tiers [Inferred].
- Long tables where prices scroll out of view at the bottom [Source].
- Leaving users with no fallback path when they exceed a consumption limit [Source].

## 21. Related patterns

- [Frequently Asked Questions (FAQ)](frequently-asked-questions-faq.md)
- [Decoy Effect](decoy-effect.md)
- [Anchoring](anchoring.md)
- [Paywall](paywall.md)

## 22. Ethical considerations

Avoid manipulative decoy pricing, hidden fees, or obscuring what happens when resource limits are reached; present plan differences honestly [Source, Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/PricingTable
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "7 Useful Design Strategies for a Successful Pricing Table" at uxmovement.com.
  2. "Decoys" by Dan Lockton at Design with Intent.
  3. "Persuasive purchase behaviour - Understanding the power of the Goldilocks Effect" by Paul Seys (shortboredsurfer.com).
