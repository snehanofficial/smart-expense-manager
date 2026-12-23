# Limited Choice

## 1. Pattern identity
- **Name:** Limited Choice `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Scarcity `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Limited-choice `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
Users are far more likely to make a confident decision and feel satisfied with it when presented with a small, curated set of options rather than an overwhelming array. `[Source]`

## 3. When to use
- Use when users face analysis paralysis in pricing, onboarding, navigation, or checkout funnels and need a clear, decisive path forward. `[Source]`
- Use to simplify complex interfaces by reducing visible options to the most relevant few. `[Source]`

## 4. When not to use
- Do not strip away essential options or force a single narrow choice when users have genuinely diverse needs that require filtering or search. `[Inferred]`
- Do not hide cheaper or free alternatives just to make a paid option look like the only choice. `[Inferred]`

## 5. Solution overview
Curate and reduce the number of simultaneous choices to a manageable set, sequence complex decisions before simple ones, and use progressive filtering or smart defaults when a large catalog is unavoidable. `[Source]` `[Inferred]`

## 6. Rationale and user psychology
Human working memory and strategic processing capacity are strictly limited. `[Source]` As Iyengar and Lepper (2000) demonstrated, while large assortments attract initial curiosity, too many roughly equal options create mental fatigue, fear of choosing wrong, and lower conversion (choice overload / analysis paralysis), especially under time pressure. `[Source]`

## 7. Anatomy and visual structure
- **Curated option set:** A small, scannable group of distinct choices (typically 3 to 5). `[Inferred]`
- **Clear differentiators:** Concise attributes highlighting how each option differs so users do not compare near-identical items. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User arrives at a decision point with a compact, clearly differentiated set of options. `[Source]` `[Inferred]`
2. If more options exist in the catalog, the system presents a short primary selection or simple filter first rather than dumping everything at once. `[Inferred]`
3. User evaluates options quickly without fatigue and commits to a choice with higher satisfaction. `[Source]`

## 9. Layout, spacing, and placement
- Present curated options with generous whitespace and clear visual hierarchy so each choice is distinct. `[Inferred]`

## 10. Copy and microcopy guidelines
- Use plain, differentiating labels ("For individuals", "For small teams") rather than subtle jargon that makes options feel interchangeable. `[Inferred]`

## 11. Responsive and mobile adaptation
- Avoid long scrolling lists of near-identical cards on mobile; surface top recommended picks first with an optional "Show all" toggle. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Fewer, well-structured options reduce tab-stop fatigue and cognitive load for keyboard and screen reader users alike. `[External standard]`

## 13. Edge cases and error handling
- **Power users / edge needs:** Provide a secondary "View all plans" or search/filter escape hatch so curating the default view never blocks users with specific requirements. `[Inferred]`

## 14. Performance and loading behavior
- Rendering fewer initial items also improves initial page load and reduces client-side rendering work. `[Inferred]`

## 15. Analytics and instrumentation
- Track decision time, funnel completion, and post-selection regret/returns when reducing option counts. `[Inferred]`

## 16. Security and privacy considerations
- Keep privacy/cookie consent choices simple and balanced (e.g., "Accept all", "Reject all", "Customize") rather than burying rejection inside dozens of toggles. `[External standard]`

## 17. Anti-patterns and common mistakes
- Presenting 15+ nearly identical plans or 30+ form options simultaneously without grouping or curation. `[Source]` `[Inferred]`
- Hiding the "No thanks" or "Free tier" option to artificially limit choice. `[Inferred]`

## 18. Implementation checklist
- [ ] Audit decision screens and remove redundant or near-duplicate options. `[Source]`
- [ ] Present complex or high-level choices before granular ones. `[Source]`
- [ ] Provide a clean escape hatch ("Show all" or search) for large catalogs. `[Inferred]`

## 19. Verification and testing criteria
- Verify that users can identify the differences between options and make a selection quickly without confusion. `[Source]` `[Inferred]`

## 20. Examples and industry usage
- The source cites Hertwig & Todd (2003) on cognitive limits, Iyengar & Lepper (2000) ("When choice is demotivating"), and Liraz Margalit on the psychology of choice. `[Source]`

## 21. Related patterns
- [Status-Quo Bias](statusquo-bias.md) (limiting choice increases adoption of sensible defaults) `[Source]`
- [Decoy Effect](decoy-effect.md) (using 3 options to reduce choice anxiety) `[Source]`
- [Progressive Disclosure](progressivedisclosure.md) (revealing secondary options only when requested) `[Inferred]`
- [Tunnelling](tunnelling.md) (guiding users through a focused sequence) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Artificially restricting choices to hide legitimate lower-cost options, opt-outs, or cancellation paths is manipulative obstruction. `[Inferred]`
- **Informed consent:** Curating options for clarity must still preserve genuine alternatives (including "no" or "free"). `[External standard]`
- **Helpful vs. manipulative nudging:** Helpful nudging reduces cognitive clutter so users can decide confidently; manipulative nudging removes options that do not benefit the business. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Limited-choice `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Hertwig & Todd (2003); Iyengar & Lepper (2000); Margalit (2014); Learning Loop (Limited Choice). `[Source]`
