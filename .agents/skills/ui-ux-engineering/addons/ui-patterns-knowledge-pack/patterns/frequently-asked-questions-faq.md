# Frequently Asked Questions (FAQ)

## 1. Pattern identity

- **Name**: Frequently Asked Questions (FAQ)
- **Also known as**: Service Center, Help Center
- **Type**: UI Interaction Pattern
- **Category**: Dealing with data
- **Subcategory**: Formatting data
- **Canonical URL**: https://ui-patterns.com/patterns/frequently-asked-questions-faq
- **Source completeness**: incomplete (Rationale section is absent on the source page)

## 2. Problem it addresses

Users have recurring questions about a site, product, or service and need quick, self-serve answers [Source].

## 3. Primary user goal

Find an accurate answer to a specific question quickly, confirm it applies to their situation, and take the next step to resolve their issue [Source].

## 4. Underlying interaction model

Information-first self-service index: questions are grouped logically, prioritized by frequency, and paired with search or direct-question escalation when no documented answer fits [Source].

## 5. How the pattern works

1. Publish a dedicated, routinely maintained FAQ section using the language and phrasing of your users [Source].
2. Keep questions short, scannable, and easy to evaluate so users can tell at a glance if an answer applies to them [Source].
3. Prioritize the most common questions first (following the 80/20 rule where roughly 20% of answers resolve 80% of queries) [Source].
4. For larger FAQs, group questions into logical categories (validated via card sorting) and provide keyword search [Source].
5. Include clear next-step actions inside answers and provide a free-form contact or question submission path when users cannot find what they need [Source].

## 6. When to use it

- Use when users repeatedly share the same questions or concerns about a service [Source].
- Use to consolidate common answers gathered from customer support or feedback channels [Source].

## 7. When not to use it

- Do not use an FAQ as a substitute for fixing confusing UI or missing inline guidance where users actually encounter the problem [Inferred].

## 8. Conditions and prerequisites

- Ongoing maintenance to keep answers accurate as the product changes [Source].
- Access to support logs or search logs to learn the actual vocabulary users use [Source].

## 9. Common variations

- Short, single-page categorized list with anchor links or accordions [Inferred].
- Multi-page Help Center with dedicated landing-style answer pages optimized for external search engines [Source].

## 10. Alternative patterns

- [Inline Help Box](inlinehelpbox.md) for contextual help right inside a form or workflow [Inferred].
- [Resource Center](resourcecenter.md) for bundled onboarding, docs, and support links [Inferred].
- [Accordion Menu](accordionmenu.md) as a UI mechanism for expanding and collapsing individual FAQ items [Inferred].

## 11. Benefits

- Enables rapid self-service and reduces repetitive support inquiries [Source, Inferred].
- Dedicated, well-structured answer pages capture organic search traffic from users looking up questions externally [Source].

## 12. Drawbacks and trade-offs

- Rationale is not explicitly documented in the source [Source].
- Stale or overly long FAQs frustrate users and erode trust if answers no longer match the live product [Inferred].

## 13. User expectations

Users expect plain-language questions, direct answers without marketing fluff, and an easy fallback to contact support if their question is unanswered [Source, Inferred].

## 14. Cognitive considerations

Information hierarchy comes first: visual styling must not overshadow scannability [Source]. Card sorting aligns category labels with users' mental models rather than internal company jargon [Source].

## 15. Relevant interaction states

- Browsing categories / scanning top questions [Source].
- Searching FAQ entries (matching, no-match fallback) [Source].
- Expanded / collapsed answer view (if accordion-based) [Inferred].
- Escalating to free-form question submission [Source].

## 16. Accessibility considerations

- Use semantic headings for categories and questions, or accessible disclosure buttons (`aria-expanded`) if answers collapse [External standard].
- Ensure search inputs and escalation forms have proper labels and keyboard support [External standard].
- **Focus management:** Keep focus on the toggled question `<button>` on expand/collapse, and move focus to the target heading when following deep-link anchors. `[External standard]`

## 17. Responsive considerations

- Keep question lists single-column and comfortably spaced on mobile; avoid multi-column category grids that force excessive scrolling [Inferred].

## 18. Content and information requirements

- User-phrased questions, concise answers with enough standalone context for search-engine visitors, and clear action links [Source].
- A fallback form or link for asking new questions [Source].

## 19. Typical implementation concerns

- Logging internal FAQ search queries to identify missing topics and vocabulary mismatches [Source].
- Ensuring individual answer URLs are indexable and include context so visitors arriving from Google know they are in the right place [Source].
### Verification criteria
- Verify expandable Q&A items use `<button>` with `aria-expanded` (or native `<details>`/`<summary>`), allow deep-linking/scrolling to questions, and stay legible at `320px` and `200%` zoom. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Organizing categories by internal org chart instead of user mental models [Source, Inferred].
- Hiding contact/escalation options when the FAQ fails to answer a user's question [Source, Inferred].
- Letting decorative design decisions overshadow content readability [Source].

## 21. Related patterns

- [Inline Help Box](inlinehelpbox.md)
- [Accordion Menu](accordionmenu.md)
- [Resource Center](resourcecenter.md)
- [Pricing table](pricingtable.md)

## 22. Ethical considerations

Not stated in source. Avoid burying critical cancellation, refund, or privacy terms exclusively inside a hard-to-find FAQ [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/frequently-asked-questions-faq
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "FAQ Pages: Best Practices and Examples" by Cameron Chapman (noupe.com).
  2. "Card Sorting" at Usability.gov.
