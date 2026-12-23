# Reputation

## 1. Pattern identity

- **Name:** Reputation `[Source]`
- **Also known as:** None `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Social `[Source]`
- **Subcategory:** Social biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/reputation `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users rely on an entity's or peer's track record to judge trustworthiness, and they adjust their own behavior to build and protect a positive reputation in public or peer spaces. `[Source]`

## 3. When to use

- Use in marketplaces, communities, and Q&A platforms to help users evaluate trustworthiness via transparent reviews, transaction histories, and verified expertise. `[Source]`
- Use to encourage constructive community contributions by letting members earn visible recognition for helpful, ethical behavior. `[Source]`
- Use when establishing brand credibility through verifiable track records, regulatory compliance, and honest customer feedback. `[Source]`

## 4. When not to use

- Do not use reputation displays to hide or launder a poor track record by suppressing negative reviews or cherry-picking feedback. `[Source]`
- Do not transfer reputation from one domain to make unverified claims in an unrelated domain (exploiting the halo effect). `[Source]`
- Do not expose user reputation scores in ways that enable public shaming, harassment, or permanent exclusion without recourse. `[Inferred]`

## 5. Solution mechanics

1. **Surface verifiable pillars of reputation:** Show concrete evidence across experience, verified credentials, contributions, and peer acknowledgments. `[Source]`
2. **Appeal across ethos, pathos, and logos:** Combine ethical credibility/certifications (ethos), relatable human stories (pathos), and transparent evidence like reviews and clear policies (logos). `[Source]`
3. **Let users build reputation constructively:** Reward helpful contributions (answers, reliable transactions, mentoring) with transparent reputation indicators. `[Source]`
4. **Explain how reputation works:** Make scoring criteria, verification rules, and dispute/reporting mechanisms visible to participants. `[Source]`

## 6. Rationale and user psychology

Reputation acts as a high-value cognitive shortcut when users face uncertainty or limited time, reducing perceived risk and increasing trust. `[Source]` Simultaneously, people care about how peers perceive them and regulate their behavior to earn and preserve standing. `[Source]` Negative ratings often carry asymmetrical weight compared to positive ones (Standifird, 2001), making fairness and accuracy in reputation systems critical. `[Source]`

## 7. Interaction states and lifecycle

- **Baseline / Newcomer:** User or entity starts with neutral standing and clear guidance on how trust is earned. `[Inferred]`
- **Contribution / Transaction:** Positive or negative interactions generate verifiable feedback or milestones. `[Source]`
- **Display & Inspection:** Reputation badges, ratings, and histories appear on profiles or listings with drill-down details. `[Source]`
- **Dispute / Maintenance:** Users can flag fake reviews or appeal unfair ratings through transparent moderation. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Show both summary scores and underlying evidence (review count, time active, verification status) rather than an opaque number alone. `[Source]`
- Distinguish verified transactions or peer-reviewed contributions from unverified self-claims. `[Source]`

## 9. Copy and microcopy guidance

- Explain reputation metrics plainly (e.g., "Based on 120 completed orders in the past 12 months"). `[Inferred]`
- Communicate community standards clearly so contributors know which behaviors build standing. `[Source]`

## 10. Validation, feedback, and error recovery

- Provide a clear workflow for users to report fake reviews, abuse, or inaccurate ratings, and offer a fair appeal/response mechanism. `[Source]`

## 11. Keyboard and focus behavior

- Ensure reputation tooltips, review filters, and dispute/report actions are keyboard-focusable and operable. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.1.1 (Non-text Content):** Provide descriptive text alternatives for reputation badges, star ratings, and verification icons. `[External standard]`
- **WCAG 2.2 SC 1.4.3 (Contrast):** Ensure badge labels and review timestamps meet 4.5:1 contrast. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Keep review filters, report buttons, and profile badge details at least 24x24 CSS px (prefer 44x44 CSS px) on touch screens. `[External standard]`

## 14. Performance and perceived latency

- Cache aggregated reputation scores cleanly while keeping recent review lists fresh and paginated. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Protect against fake reviews, review-bombing, sockpuppet accounts, and reputation farming. `[Source]`
- Respect user privacy when importing or linking external social identities; require explicit user authorization. `[Source]`

## 16. Edge cases and failure modes

- **Cold start problem:** New, legitimate contributors or sellers have zero history and struggle to compete against incumbents without newcomer fairness mechanisms. `[Inferred]`
- **Asymmetrical negative impact:** A single malicious or unfair negative rating can disproportionately harm a user's standing. `[Source]`
- **Gaming the metric:** Optimizing solely for points leads to low-quality spam if quality checks are absent. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Buying fake reviews or deleting legitimate negative feedback. `[Source]`
- Cherry-picking only 5-star testimonials while hiding overall rating distributions. `[Source]`
- Offering no way to report fraudulent reviews or contest unfair penalties. `[Source]`
- Reputation laundering: amplifying entities with harmful histories without accountability. `[Source]`

## 18. Implementation notes for agents

- Separate raw transaction/contribution events from computed reputation scores so scoring rules can be audited and defended against gaming. `[Inferred]`
- Include a "report/dispute" action on reviews and ratings by default. `[Source]`
- Combine thoughtfully with [Authority Bias](authority.md) and [Social Proof](social-proof.md) only when all underlying evidence is authentic. `[Source]`

## 19. Verification and test checklist

- Verify negative and positive reviews are displayed transparently without deceptive filtering. `[Source]`
- Verify users can inspect how reputation scores are calculated and report fake reviews. `[Source]`
- Verify reputation badges and ratings have accessible text equivalents. `[External standard]`

## 20. Source examples and evidence

- Source page notes 0 screenshots on the page. `[Source]`
- Source cites LinkedIn endorsements, Stack Overflow reputation points, Etsy transaction histories, Aristotle's ethos/pathos/logos, and eBay reputation research. `[Source]`

## 21. Related patterns

- [Authority Bias](authority.md): credentials and expertise reinforce reputation. `[Source]`
- [Social Proof](social-proof.md): crowd ratings and testimonials feed into reputation. `[Source]`
- [Halo Effect](halo-effect.md): reputation in one area can spill over unfairly to unrelated areas. `[Source]`
- [Retaliation](revenge.md): negative feedback impacts standing and accountability. `[Source]`
- [Value Attribution](value-attribution.md): reputation shapes perceived product value. `[Source]`

## 22. Ethical considerations

- **Fake or suppressed reviews:** Never fabricate positive reviews, purchase ratings, or suppress legitimate critical feedback. `[Source]`
- **Reputation laundering and halo abuse:** Do not let strong reputation in one area mask lack of expertise or misconduct in another. `[Source]`
- **Fairness and recourse:** Always provide transparent scoring rules and accessible dispute/appeal paths to prevent unjust reputational harm. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/reputation `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Aristotle *Rhetoric* (Jebb trans.); Manzoor et al. (2020) "Influence via Ethos"; Bequiri "Ethos, Pathos, Logos"; Bryce Glass "Designing your reputation system"; MacInnes, Li, & Yurcik (2005); Jiao, Przepiorka, & Buskens (2021); Standifird (2001); Cialdini (2001); Tversky & Kahneman (1974); Kahneman & Tversky (1979); Learning Loop *Reputation* (`https://learningloop.io/plays/psychology/reputation`). `[Source]`
