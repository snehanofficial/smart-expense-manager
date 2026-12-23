# Decoy Effect

## 1. Pattern identity
- **Name:** Decoy Effect `[Source]`
- **Also known as:** Asymmetric Dominance `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Loss Aversion `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/decoy-effect `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
When choosing between two options, users often struggle to weigh trade-offs until a third, asymmetrically dominated "decoy" option shifts their preference toward a target option. `[Source]`

## 3. When to use
- Use when users face a difficult two-way trade-off and a clear reference option helps them compare attributes and avoid choice paralysis. `[Source]`
- Use in pricing tiers or feature comparisons where highlighting a target tier's superior value-for-money clarifies the decision. `[Source]` `[Inferred]`

## 4. When not to use
- Do not use to manufacture fake or useless tiers solely to trick users into overpaying for features they do not need. `[Inferred]`
- Do not add decoys to already-crowded comparison tables (4+ options), which worsens choice overload. `[Source]` `[Inferred]`

## 5. Solution overview
Present three options: a Competitor, a Target (the preferred option), and a Decoy that is clearly inferior to the Target on all key attributes while only partially inferior to the Competitor. `[Source]` The Decoy acts as an easy-to-discard reference point that makes the Target's advantages obvious. `[Source]`

## 6. Rationale and user psychology
Under asymmetric dominance, adding a third option that is strictly worse than the Target (e.g., similar price to the Target, but much less value) shifts the user's reference point. `[Source]` Because losses loom larger than gains, users focus on avoiding the clearly inferior Decoy and rationalize choosing the Target, reducing decision anxiety and regret. `[Source]`

## 7. Anatomy and visual structure
- **Competitor option:** Lower-priced or entry option with fewer features. `[Source]` `[Inferred]`
- **Decoy option:** Mid-to-high-priced option that is strictly dominated by the Target on all key dimensions. `[Source]`
- **Target option:** Highlighted option that beats the Decoy on every attribute (price-to-value ratio, features, or quality). `[Source]`

## 8. Interaction flow and state transitions
1. User compares the three presented options side by side. `[Source]` `[Inferred]`
2. User quickly identifies and discards the Decoy because it offers worse value than the Target. `[Source]`
3. User's attention anchors on the Target's superior attributes relative to the Decoy, leading them to select the Target. `[Source]`

## 9. Layout, spacing, and placement
- Display the three options in a balanced horizontal comparison (e.g., a 3-column pricing table) so attributes align row by row for easy dominance checking. `[Inferred]`

## 10. Copy and microcopy guidelines
- Keep attribute labels consistent across all three options so comparisons are apples-to-apples. `[Inferred]`
- Avoid artificial "Most Popular" badges unless backed by actual usage data. `[Inferred]`

## 11. Responsive and mobile adaptation
- On narrow screens, ensure users can still compare key differentiating attributes across all three options (e.g., compact comparison matrix or stacked cards with identical attribute order). `[Inferred]`

## 12. Accessibility and keyboard navigation
- Structure comparison tables with proper semantic `<table>`, `<thead>`, and `<th scope="col|row">` markup (or clearly labeled cards) so screen reader users can compare attributes across options. `[External standard]`

## 13. Edge cases and error handling
- **Obvious manipulation:** If the Decoy is absurdly priced or transparently useless, users may perceive the pricing as dishonest and abandon the purchase. `[Inferred]`

## 14. Performance and loading behavior
- Render all comparison tiers together without delayed price or feature hydration. `[Inferred]`

## 15. Analytics and instrumentation
- Track selection distribution across all three tiers, conversion rate, and post-purchase downgrade/cancellation rates. `[Inferred]`

## 16. Security and privacy considerations
- Ensure pricing and plan terms are identical at checkout to what was displayed in the comparison table. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Creating a decoy that is accidentally better than the target on a key dimension (failing asymmetric dominance). `[Source]`
- Adding multiple decoys, which creates clutter and triggers the paradox of choice. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Limit the comparison to three clear options (Competitor, Decoy, Target). `[Source]`
- [ ] Verify the Target outperforms the Decoy on all comparable attributes. `[Source]`
- [ ] Align attribute rows cleanly for scannability and screen reader support. `[Inferred]` `[External standard]`

## 19. Verification and testing criteria
- Verify that users can accurately compare price and feature differences across all three options. `[Inferred]`
- Verify semantic table/card structure with keyboard and screen reader testing. `[External standard]`

## 20. Examples and industry usage
- The source illustrates a \$5 option, a \$10 option, and a \$9 decoy option that shifts preference toward the \$10 option, and cites Dan Ariely's *Predictably Irrational* and Huber, Payne, & Puto (1982). `[Source]`

## 21. Related patterns
- [Loss Aversion](loss-aversion.md) (explains why users focus on avoiding the decoy's disadvantages) `[Source]`
- [Pricing Table](pricingtable.md) (common UI surface where tiered options are compared) `[Inferred]`
- [Limited Choice](limited-choice.md) (keeping option counts small to avoid overload) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Fabricating a deceptive decoy tier with hidden fees or artificially crippled specs solely to steer users into an overpriced plan erodes trust and can constitute unfair commercial practice. `[Inferred]`
- **Informed consent:** All three options must be genuine, functional offerings with transparent pricing and terms. `[Inferred]`
- **Helpful vs. manipulative nudging:** Helpful nudging structures real tiers so users can easily see when an upgrade offers genuinely better value; manipulative nudging invents throwaway options to distort perception and push unwanted spend. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/decoy-effect `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Huber, Payne & Puto (1982); Hiebert (2014); Chernev, Böckenholt, & Goodman (2015); Ariely (2009); Decision Lab (Decoy Effect); Bateman, Munro, & Poe (2008); Simonson (1989); Slaughter, Bagger, & Li (2006); Stoffel et al. (2019); Learning Loop (Decoy Effect). `[Source]`
