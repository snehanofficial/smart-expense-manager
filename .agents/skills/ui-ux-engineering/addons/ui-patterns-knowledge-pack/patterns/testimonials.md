# Testimonials

## 1. Pattern identity

- **Name**: Testimonials
- **Also known as**: None stated in source
- **Type**: UI Interaction Pattern
- **Category**: Social
- **Subcategory**: Reputation
- **Canonical URL**: https://ui-patterns.com/patterns/testimonials
- **Source completeness**: incomplete (Problem summary and Usage sections are missing on the source page)

## 2. Problem it addresses

Not stated in source (the Problem summary section is empty on the source page). Inferred problem: prospective users need credible external validation of a product's quality and trustworthiness before committing [Inferred].

## 3. Primary user goal

Not stated in source. Inferred goal: evaluate whether real customers have had positive experiences with the product or service [Inferred].

## 4. Underlying interaction model

Passive social-proof display: formal customer statements (in text or video, often paired with a portrait or attribution) are presented to reinforce credibility [Source].

## 5. How the pattern works

1. Present formal statements from customers testifying to the quality and trustworthiness of the product [Source].
2. Format testimonials as text quotes, video clips, or quotes accompanied by a photo of the sender's face [Source].

## 6. When to use it

Not stated in source (Usage section is absent on the source page). Inferred usage: use on landing, pricing, or product pages where new visitors need reassurance about legitimacy and value [Inferred].

## 7. When not to use it

Not stated in source. Avoid using fabricated, unattributed, or overly generic praise that undermines credibility [Inferred].

## 8. Conditions and prerequisites

- Genuine customer quotes or video endorsements with permission to publish [Inferred].

## 9. Common variations

- Text quote with customer name/role [Source, Inferred].
- Quote paired with a photo of the sender's face [Source].
- Video testimonial [Source].

## 10. Alternative patterns

- User reviews and ratings (for example via [Rate Content](ratecontent.md)) when uncurated peer feedback is preferred over curated quotes [Inferred].

## 11. Benefits

- Provides social proof that increases the perceived legitimacy of value claims [Source].
- Online testimonials and reviews can carry trust comparable to recommendations from people users know [Source].

## 12. Drawbacks and trade-offs

- Curated testimonials can be perceived as cherry-picked marketing if they lack specificity or credible attribution [Inferred].

## 13. User expectations

Users expect authentic, attributed statements from real customers rather than anonymous or stock-photo endorsements [Inferred].

## 14. Cognitive considerations

Leverages [Social Proof](social-proof.md): seeing peers endorse a product reduces perceived risk and builds trust [Source, Inferred].

## 15. Relevant interaction states

- Static display (text/photo quote) [Source].
- Media playback (for video testimonials) [Source, Inferred].
- Carousel or paginated rotation if multiple testimonials are cycled [Inferred].

## 16. Accessibility considerations

- Provide captions and transcripts for video testimonials, and meaningful `alt` text for customer portraits [External standard].
- Use semantic `<blockquote>` and `<cite>` markup for quoted text [External standard].
- **Keyboard & focus applicability:** Static testimonial cards require logical heading/link Tab order; if presented in a carousel or video modal, provide keyboard Next/Previous/Pause controls and focus restoration on modal close. `[External standard]`

## 17. Responsive considerations

- Stack multi-column testimonial cards into a single column or swipeable container on narrow screens [Inferred].

## 18. Content and information requirements

- Quote text or video, sender attribution, and optional portrait image [Source].
- **Information architecture placement:** Place verified quotes directly alongside pricing, signup, or feature-claim sections where trust uncertainty peaks, rather than isolating all proof on a dead-end page. `[Original recommendation]`

## 19. Typical implementation concerns

- Lazy-loading video embeds so heavy media players do not block initial page rendering [Inferred].
### Verification criteria
- Verify testimonials represent real, attributed sources (never fabricated quotes or synthetic counters), disclose any compensated partnerships, and meet `4.5:1` contrast and meaningful `alt` text for portraits. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Using fake names, stock portraits, or unverifiable claims that destroy user trust [Inferred].
- Auto-playing testimonial videos with sound [External standard].

## 21. Related patterns

- [Social Proof](social-proof.md)
- [Product page](productpage.md)
- [Pricing table](pricingtable.md)

## 22. Ethical considerations

Never fabricate testimonials or present paid/incentivized endorsements as organic customer reviews without clear disclosure [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/testimonials
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
- Note: Source page is incomplete; Problem summary and Usage are missing in the original entry.
