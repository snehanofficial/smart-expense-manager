# Authority Bias

## 1. Pattern identity

- **Name:** Authority Bias `[Source]`
- **Also known as:** None `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Social `[Source]`
- **Subcategory:** Social biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Authority `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users tend to trust and comply with perceived authority figures or recognized experts, often without scrutinizing every underlying detail. `[Source]`

## 3. When to use

- Use when promoting products, services, or guidance backed by genuine, verifiable expert endorsements. `[Source]`
- Use when explaining complex domains (such as health, finance, or security) where credible expert input reduces uncertainty and builds trust. `[Source]`
- Use when establishing brand credibility through legitimate industry certifications, awards, or recognized institutional affiliations. `[Source]`
- Use alongside social proof when aligning recommendations with respected domain standards. `[Source]`

## 4. When not to use

- Do not use when the cited authority's expertise is unrelated to the product or claim being made. `[Source]`
- Do not use when authority cues mask weak product quality or replace substantive evidence. `[Source]`
- Do not use when endorsements are fabricated, exaggerated, paid without disclosure, or outdated. `[Source]`
- Do not use in ways that patronize audiences who prefer independent research and critical evaluation. `[Source]`

## 5. Solution mechanics

1. Identify credible authorities relevant to the user's domain (for example, clinicians for health, certified engineers for security, or recognized chefs for food). `[Source]`
2. Surface verifiable authority cues such as real credentials, certifications, awards, or named expert quotes near key decision points. `[Source]`
3. Pair authority signals with substantive explanations, data, or primary evidence so users can verify the reasoning themselves. `[Source]`
4. Establish first-party authority through accurate, confident, and educational content rather than relying solely on borrowed status. `[Source]`

## 6. Rationale and user psychology

Authority bias is a cognitive shortcut where people attribute higher accuracy and credibility to claims from perceived experts or leaders, shaped by social norms and cultural conditioning. `[Source]` Symbols of authority (titles, attire, or institutional trappings) can trigger compliance rapidly, sometimes bypassing deliberate evaluation (as famously demonstrated in Milgram's obedience experiments). `[Source]` Used responsibly, expert cues help users navigate complex decisions efficiently; used irresponsibly, they encourage uncritical compliance. `[Source]`

## 7. Interaction states and lifecycle

- **Discovery:** User encounters an unfamiliar claim, recommendation, or risk decision. `[Inferred]`
- **Cue exposure:** Interface presents an expert attribution, credential badge, or institutional endorsement. `[Inferred]`
- **Verification (optional):** User clicks or expands the credential or source link to inspect qualifications and disclosures. `[Inferred]`
- **Decision:** User incorporates the trusted signal into their action (sign-up, purchase, or setting adoption). `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Place expert attributions, certification badges, or institutional logos close to the specific claim they support rather than scattered as decorative clutter. `[Inferred]`
- Visually distinguish verified third-party credentials from marketing copy or user-submitted testimonials. `[Inferred]`
- Keep badges scannable and linkable to verification details or methodology pages. `[Inferred]`

## 9. Copy and microcopy guidance

- State the exact qualification and scope of the endorsement (for example, "Reviewed by Dr. Jane Doe, Board-Certified Cardiologist" rather than vague "Doctor recommended"). `[Inferred]`
- Disclose any paid partnerships, sponsorships, or affiliations plainly next to the endorsement. `[Source]`
- Pair authoritative statements with links to supporting research or independent resources so users can evaluate further. `[Source]`

## 10. Validation, feedback, and error recovery

- Audit and refresh credential displays, certifications, and expert reviews on a regular schedule so expired or revoked endorsements are removed promptly. `[Source]`
- Provide a clear reporting or feedback mechanism if users notice an outdated or misleading credential. `[Inferred]`

## 11. Keyboard and focus behavior

- Ensure any interactive credential badge, tooltip, or verification modal is keyboard-focusable and operable with Enter/Space and Escape. `[External standard]`
- Do not trap focus inside promotional endorsement overlays. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.1.1 (Non-text Content):** Provide descriptive `alt` text for certification seals, institutional logos, and expert portraits. `[External standard]`
- **WCAG 2.2 SC 1.4.3 (Contrast):** Maintain at least 4.5:1 text contrast on credential labels and disclosure notes. `[External standard]`
- Avoid conveying trust or verification status through color or icon shape alone. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure endorsement cards and verification links have at least 24x24 CSS px (prefer 44x44 CSS px) tap targets. `[External standard]`
- Collapse long bio details behind an accessible disclosure control on narrow viewports so primary actions remain visible. `[Inferred]`

## 14. Performance and perceived latency

- Serve optimized, properly sized images for expert portraits and certification badges with explicit dimensions to prevent layout shift (CLS). `[External standard]`
- Lazy-load below-the-fold endorsement carousels or detailed credential modals. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Verify that third-party trust seals or certification badges are genuinely issued and not hotlinked or spoofed. `[Inferred]`
- Protect against impersonation or unauthorized use of an expert's name, likeness, or institutional trademark. `[Inferred]`

## 16. Edge cases and failure modes

- **Expired certifications:** Displaying an outdated award or lapsed certification erodes trust once noticed. `[Source]`
- **Domain mismatch:** Using a celebrity or unrelated expert (e.g., an athlete endorsing financial software) can trigger skepticism. `[Source]`
- **Over-reliance on symbols:** Presenting lab coats, suits, or generic "expert" icons without real substance signals manipulation. `[Source]`

## 17. Anti-patterns and common mistakes

- Fabricating or exaggerating credentials, awards, or expert consensus. `[Source]`
- Using stock-photo "doctors" or unnamed "experts" to imply medical or scientific backing. `[Inferred]`
- Hiding sponsorship or paid endorsement disclosures in fine print. `[Source]`
- Suppressing alternative viewpoints or discouraging users from doing their own research. `[Source]`

## 18. Implementation notes for agents

- Model endorsements as structured data (`reviewerName`, `credentials`, `verifiedAt`, `disclosureText`, `sourceUrl`) so expiration and disclosure rules can be enforced programmatically. `[Inferred]`
- Surface a visible "Last reviewed" date and reviewer specialty on high-stakes guidance (health, legal, financial). `[Inferred]`
- Combine responsibly with [Social Proof](social-proof.md) and [Reputation](reputation.md) only when both signals are authentic. `[Source]`

## 19. Verification and test checklist

- Verify every displayed credential, award, or endorsement is real, current, and relevant to the claim. `[Source]`
- Verify sponsorship or compensation disclosures are visible and legible alongside endorsements. `[Source]`
- Verify certification images have meaningful `alt` text and verification links work via keyboard. `[External standard]`
- Verify expired reviews or credentials are flagged or hidden automatically. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 0 screenshots on the page. `[Source]`
- Source discusses domain-aligned examples (athletes for sports gear, doctors/nurses for health sites, chefs for food) and cites Milgram's 1963 obedience study and Cialdini's three symbols of authority (titles, clothes, trappings). `[Source]`

## 21. Related patterns

- [Social Proof](social-proof.md): combining majority user validation with expert endorsement. `[Source]`
- [Commitment and Consistency](commitment-consistency.md): authority endorsements can initiate user commitment that persists over time. `[Source]`
- [Reputation](reputation.md): established track records reinforce authority cues. `[Source]`
- [Storytelling](storytelling.md): narrative framing makes expert guidance more relatable and memorable. `[Source]`
- [Source Citations](sourcecitations.md): UI pattern for linking claims directly to primary sources. `[Inferred]`

## 22. Ethical considerations

- **Fabricated or exaggerated authority:** Never invent credentials, misrepresent affiliations, or use authority symbols without real expertise behind them. `[Source]`
- **Stifling critical thinking:** Do not frame authority claims to discourage users from checking alternatives or conducting independent research. `[Source]`
- **Respecting autonomy:** Balance authoritative guidance with transparent evidence, clear disclosures, and educational context so users make informed choices. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Authority `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Cialdini (1993, 2009) *Influence: Science and practice*; Milgram (1963, 1974) obedience studies; Burger (2009); Blass (1999); Cosmides & Tooby (1992); Moe (2003); French & Raven (1959); Barber & Odean (2001); Agarwal & Day (1998); Fogg (2003); Chaiken (1980); Cialdini, Trost, & Newsom (1995); Eagly, Wood, & Chaiken (1978); Green & Brock (2000); Brown & Hauenstein (2005); Bandura (1977); Learning Loop *Authority Bias* play (`https://learningloop.io/plays/psychology/authority-bias`). `[Source]`
