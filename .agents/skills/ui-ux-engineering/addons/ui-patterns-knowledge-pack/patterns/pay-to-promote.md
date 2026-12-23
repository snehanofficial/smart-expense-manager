# Pay To Promote

## 1. Pattern identity

- **Name:** Pay To Promote `[Source]`
- **Also known as:** Boost post `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Community driven `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/pay-to-promote `[Source]`
- **Source completeness:** incomplete `[Source]`

## 2. Problem summary

Users or businesses want to pay to elevate their own content or profile above organic feed algorithms to gain greater visibility and reach. `[Source]`

## 3. When to use

- Use in social feeds, marketplaces, or community platforms where organic reach is algorithmically limited and creators/businesses are willing to pay for guaranteed placement. `[Source]`
- Use when promoted items can match the native card/post format while remaining clearly labeled as paid. `[Source]`

## 4. When not to use

- Do not disguise paid placements as organic content without a clear "Sponsored" or "Ad" label. `[Source]`
- Do not let paid promotions completely bury essential user-requested search results or critical system notices. `[Inferred]`

## 5. Solution mechanics

1. Provide a clear "Boost" or "Promote" entry point on the user's own post, listing, or profile (or via a paid membership tier). `[Source]`
2. Let the user choose budget/duration/audience parameters (or a fixed boost package) and complete payment. `[Inferred]`
3. Inject the promoted item into feed slots above or alongside organic content using the platform's native card layout. `[Source]`
4. Clearly mark the promoted item with a visible "Sponsored" or "Advertisement" label. `[Source]`

## 6. Rationale and user psychology

Not stated in source (source entry is incomplete and omits a Rationale section). `[Source]` Inferred: Native-format promotion preserves feed visual consistency for readers while giving creators a direct, self-serve lever to bypass algorithmic uncertainty. `[Inferred]`

## 7. Interaction states and lifecycle

- **Eligible Content:** Creator sees a "Boost post" / "Promote" CTA on their published item. `[Source]`
- **Configuring / Checkout:** User selects budget/reach and confirms payment. `[Inferred]`
- **Active Promotion:** Item renders in target feeds with a "Sponsored" badge and optional performance metrics for the author. `[Source]` `[Inferred]`
- **Completed / Expired:** Promotion ends and item reverts to normal organic visibility. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Match the visual structure of organic feed items (native advertising) while placing an unmistakable "Sponsored" / "Promoted" / "Advertisement" badge in a consistent header or metadata slot. `[Source]`

## 9. Copy and microcopy guidance

- Use unambiguous disclosure labels ("Sponsored", "Promoted", or "Advertisement") rather than vague euphemisms. `[Source]`

## 10. Validation, feedback, and error recovery

- Validate payment authorization, content policy compliance, and budget limits before activating promotion. `[Inferred]`

## 11. Keyboard and focus behavior

- Standard keyboard navigation across the "Promote" trigger, checkout flow, and feed item controls. `[External standard]`
- **Focus management:** Keep promotion budget/duration selectors and disclosures keyboard-accessible, moving focus cleanly into any confirmation dialog and restoring it on cancel. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.3.1 (Info and Relationships):** Ensure the "Sponsored" / "Advertisement" label is exposed as readable text in the DOM (not a CSS background image or `::before` pseudo-element alone) so screen-reader users also know it is paid content. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure boost configuration controls and payment confirmations work cleanly on mobile viewports with >= 24x24 CSS px (prefer 44x44 CSS px) targets. `[External standard]`

## 14. Performance and perceived latency

- Avoid layout shifts (CLS) when injecting sponsored items into feeds; reserve or render them alongside organic feed items on initial fetch. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Enforce content-moderation and ad-policy checks before promoted items reach broader feeds so paid spam or scams cannot buy amplification. `[Inferred]`
- Respect user privacy and advertising disclosure regulations (FTC/EU DSA transparency rules). `[External standard]`

## 16. Edge cases and failure modes

- **Policy rejection after payment:** Refund or hold authorization until the promoted post passes moderation. `[Inferred]`
- **Deleted or edited post:** Automatically pause/stop billing if the underlying post is deleted. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Hiding or omitting the "Sponsored" / "Advertisement" disclosure label. `[Source]`
- Charging users without showing estimated reach/duration or allowing them to cancel an active boost. `[Inferred]`

## 18. Implementation notes for agents

- Separate organic ranking from sponsored-slot injection, attach an explicit `isSponsored: true` metadata flag rendered as visible text, and gate promotion activation behind payment + policy checks. `[Source]` `[Inferred]`

## 19. Verification and test checklist

- Verify every promoted item displays a visible, screen-reader-accessible "Sponsored" or "Advertisement" label. `[Source]` `[External standard]`
- Verify only the content owner (or authorized team member) sees and can trigger the "Promote" action. `[Inferred]`
- Verify deleting a promoted item halts its promotion. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 2 screenshot examples and references Quora, Twitter, Facebook, OKCupid, and LinkedIn. `[Source]`

## 21. Related patterns

- [Vote to Promote](votetopromote.md): community-driven organic promotion via user votes rather than payment. `[Inferred]`
- [Rate Content](ratecontent.md): quality-driven ranking through user ratings. `[Inferred]`
### Suitable alternatives & selection trade-offs
- **Organic [Vote To Promote](votetopromote.md) / Curated Spotlight:** Keep organic merit ranking separate from clearly labeled Sponsored slots, or use editorial curation when paid boosts would destroy community trust. `[Original recommendation]`

## 22. Open gaps and unknowns

- Source entry is marked `incomplete`: `Rationale` section is absent, and the 2 screenshots are not transcribed. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/pay-to-promote `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
