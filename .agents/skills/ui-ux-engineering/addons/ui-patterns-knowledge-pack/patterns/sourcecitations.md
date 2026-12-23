# Source Citations

## 1. Pattern identity

- **Name:** Source Citations
- **Also known as:** Citations, Confidence Indicators, Inferred Labels, Source Attribution
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** AI features
- **Canonical URL:** https://ui-patterns.com/patterns/SourceCitations
- **Source completeness:** complete

## 2. Problem it addresses

[Source] Users cannot tell which parts of an AI-generated answer are grounded in reliable facts and which need verification, leading them either to trust everything blindly or to distrust the entire system.

## 3. Primary user goal

[Source] Verify where specific claims came from and gauge how confident the system is before acting on an AI answer.

## 4. Underlying interaction model

[Source] Attach inline citation markers directly to the sentences or claims they support, pair them with a recognizable source list, distinguish direct facts from inferences, and express uncertainty in plain language.

## 5. How the pattern works

1. [Source] Attach a compact inline citation marker to each supported sentence or claim (grouped by sentence or paragraph rather than after every word), linked to its source.
2. [Source] Display a compact source list with recognizable titles and domains (not just a disconnected list at the bottom with no inline mapping).
3. [Source] Clearly distinguish retrieved facts from system-synthesized inferences (e.g., "inferred from 3 tickets", "based on last week's data").
4. [Source] Express uncertainty in plain language where helpful (e.g., "Confidence: medium. One source is a year old.") rather than opaque percentages.
5. [Source] Explain these citation and confidence signals during onboarding so users learn when to verify and when to rely on an output.

## 6. When to use it

- [Source] When AI outputs draw on documents, internal data, or web sources.
- [Source] When errors in the output would carry meaningful consequences for the user.
- [Source] When onboarding new users to calibrate when the system is reliable versus when to double-check.

## 7. When not to use it

- [Source] When the output is purely creative writing and makes no factual claims to verify.

## 8. Conditions and prerequisites

- [Source] Retrieval and attribution pipelines must verify that cited sources actually support the specific claim they are attached to.
- [Inferred] Source links must be accessible to the user (or clearly labeled if behind permissions) so verification is genuinely possible.

## 9. Common variations

- [Source] **Inline numbered/chip citations:** Small markers per sentence linking to a collapsible or side source list.
- [Source] **Inference / grounding badges:** Labels separating direct quotes/reads from multi-source synthesis.
- [Source] **Plain-language confidence notes:** Short caveats noting stale sources, low coverage, or conflicting evidence.

## 10. Alternative patterns

- [Source] [Capability Notice](capabilitynotice.md): Sets general expectations *before* use across the assistant; Source Citations provide per-answer evidence *after* generation.

## 11. Benefits

- [Source] Calibrates durable trust: users learn where the system excels and treat an occasional mistake as a prompt to check a source rather than a reason to abandon the product.
- [Source] Gives users fast, direct paths to verify high-stakes claims.

## 12. Drawbacks and trade-offs

- [Source] A citation that does not actually support its attached claim creates false confidence, which is worse than having no citation.
- [Source] Over-citing every few words creates visual clutter and hurts readability.

## 13. User expectations

- [Source] Users expect a cited source to actually substantiate the sentence it is attached to.
- [Inferred] Users expect clicking a citation marker to scroll to, highlight, or preview the relevant source passage.

## 14. Cognitive considerations

- [Source] Guards against [Negativity Bias](negativity-bias.md): users promised infallible answers lose all trust after a single visible error, whereas calibrated citations make occasional errors manageable.

## 15. Relevant interaction states

- [Inferred] **Cited claim:** Sentence with compact marker and linked source metadata.
- [Inferred] **Source preview / expanded:** Hovering or clicking opens the source title, domain, or excerpt.
- [Inferred] **Inferred / low-confidence:** Explicitly labeled when synthesized or based on dated/partial evidence.
- **Pending / verification:** Show whether citations are still streaming or resolving before exposing final confidence/source previews. `[Original recommendation]`

## 16. Accessibility considerations

- [External standard] Give inline citation markers descriptive accessible labels (e.g., `aria-label="Citation 1: Q3 Report"`) rather than bare numbers alone, and ensure keyboard users can open and dismiss source previews cleanly (WCAG 2.2).
- **Focus management:** When opening a citation popover or side drawer, move focus to the source excerpt/close button, support `Escape` to close, and restore focus to the exact inline citation marker. `[External standard]`

## 17. Responsive considerations

- [Inferred] On narrow screens, open source details in a bottom sheet or expandable drawer rather than a side panel that squeezes the answer text.

## 18. Content and information requirements

- [Source] Sentence- or paragraph-level inline citation markers.
- [Source] Compact source list with recognizable titles and domains.
- [Source] Plain-language inference labels and uncertainty explanations.
- **Information architecture placement:** Anchor inline markers inside the response body and show matching source details in a collapsible side/bottom panel without forcing page navigation away from the answer. `[Original recommendation]`

## 19. Typical implementation concerns

- [Source] Track how often users open cited sources and monitor error rates in decisions made with AI outputs (a sudden drop in source clicks can signal over-trust rather than satisfaction).
- [Inferred] Pair with [Suggested Prompts](suggestedprompts.md) and [Refinement Controls](refinementcontrols.md) to complete the query-verify-refine loop.
### Verification criteria
- Verify citation chips/links carry descriptive accessible names, open/preview source excerpts via keyboard and `Escape` (restoring focus), and clearly distinguish direct sources from inferences or unavailable permissions. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Attaching irrelevant or non-supporting citations that create an illusion of accuracy.
- [Source] Placing a generic bibliography at the end of a long answer without inline links to specific claims.
- [Source] Cluttering every word with citation badges.

## 21. Related patterns

- [Capability Notice](capabilitynotice.md)
- [Suggested Prompts](suggestedprompts.md)
- [Refinement Controls](refinementcontrols.md)
- [Negativity Bias](negativity-bias.md)

## 22. Ethical considerations

- [Source] Never fabricate citations or attach decorative links that do not genuinely support the claim; false confidence is more harmful than admitted uncertainty.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/SourceCitations
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** Amershi, S., et al. (2019). Guidelines for Human-AI Interaction (https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/). Proceedings of CHI 2019.
