# Reciprocation

## 1. Pattern identity

- **Name:** Reciprocation `[Source]`
- **Also known as:** Reciprocity `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Social `[Source]`
- **Subcategory:** Social biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Reciprocation `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

People feel socially obligated to return a favor, gift, or gesture of goodwill after receiving something of value first. `[Source]`

## 3. When to use

- Use when offering genuine, unconditional upfront value (such as free tools, tutorials, templates, or sample access) before asking users to sign up, subscribe, or refer others. `[Source]`
- Use in peer-to-peer social features (likes, thank-yous, mutual referral bonuses) that foster goodwill. `[Source]`
- Use when celebrating user milestones with unexpected, delighting perks that strengthen loyalty. `[Source]`

## 4. When not to use

- Do not use "free" gifts with hidden strings, surprise billing, or bait-and-switch terms attached. `[Source]`
- Do not overload users with oversized favors designed to guilt or coerce them into disproportionate commitments. `[Source]`
- Do not make the ask immediately in the same breath as the gift if it makes the interaction feel purely transactional. `[Source]`

## 5. Solution mechanics

1. **Deliver genuine value first:** Provide useful content, functionality, or a thoughtful gesture upfront with no immediate demand. `[Source]`
2. **Communicate clearly without strings:** Make it obvious the user is receiving real value freely, and state any limits or terms upfront. `[Source]`
3. **Time the follow-up ask thoughtfully:** Reciprocity decays rapidly over time (studies show steep drops over weeks/months), so place the gentle invitation in a "Goldilocks" window: not so instant that it feels transactional, and not so late that the goodwill is forgotten. `[Source]`
4. **Keep the ask optional and proportional:** Ensure the user can decline the follow-up request easily without guilt or penalty. `[Source]`

## 6. Rationale and user psychology

Social norms teach people from childhood to return favors and feel uncomfortable leaving debts unreturned. `[Source]` When a product or peer provides genuine value first, users become significantly more receptive to a subsequent request. `[Source]` However, field research on charitable giving (Chuan, Kessler, & Milkman, 2018) shows that reciprocity decays rapidly over time, meaning timing matters. `[Source]` Conversely, perceived unfairness triggers negative reciprocity ([Retaliation](revenge.md)). `[Source]`

## 7. Interaction states and lifecycle

- **Gift / Value delivery:** User receives useful content, tool access, or a peer gesture without friction. `[Source]`
- **Value realization:** User experiences the benefit and forms positive goodwill. `[Inferred]`
- **Goldilocks follow-up:** After value is experienced, interface presents a clear, optional next step (subscribe, share, review, or upgrade). `[Source]`
- **Accept or decline:** User can freely engage or dismiss without losing the value already received. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Present upfront free resources cleanly without cluttering them with aggressive upgrade banners. `[Inferred]`
- Visually separate the delivered value from any optional follow-up CTA, and keep dismiss/decline controls clear and unhidden. `[Inferred]`

## 9. Copy and microcopy guidance

- State upfront if an offering is genuinely free or has specific conditions (e.g., "Free 14-day access, no card required" or "Free chapter, full book available for purchase"). `[Source]`
- Use warm, non-guilting language for follow-up asks ("Enjoying this? Support our work" rather than "We gave you this for free, now pay"). `[Inferred]`

## 10. Validation, feedback, and error recovery

- Honor promised freebies immediately without broken promo codes or unexpected paywalls. `[Inferred]`
- Allow users to dismiss follow-up prompts permanently or snooze them cleanly. `[Inferred]`

## 11. Keyboard and focus behavior

- Ensure gift claims, referral actions, and "No thanks" / dismiss buttons are keyboard-focusable and clearly labeled. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 2.4.4 (Link Purpose) / SC 3.3.2 (Labels or Instructions):** Make terms, trial durations, and dismiss options unambiguous in text for screen-reader users. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Keep accept and decline actions equally easy to tap (at least 24x24 CSS px, prefer 44x44 CSS px) without sneaky placement. `[External standard]`

## 14. Performance and perceived latency

- Deliver free tools, downloads, or unlocked perks quickly; slow or broken delivery destroys the goodwill before it starts. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Do not require excessive personal data or contact-list scraping in exchange for a supposedly "free" gift. `[Inferred]`
- Protect referral and gifting endpoints against promo abuse or automated farming. `[Inferred]`

## 16. Edge cases and failure modes

- **Skepticism from "too good to be true" offers:** Oversized or vague freebies make users suspect a hidden catch. `[Source]`
- **Reciprocity decay:** Waiting too long to invite next steps loses the goodwill window. `[Source]`
- **Bait-and-switch backlash:** Surprising users with mandatory payment or spam after a "free" offer triggers anger and negative word of mouth. `[Source]`

## 17. Anti-patterns and common mistakes

- Manipulative gifting: calling something a "free gift" while hiding mandatory subscriptions or conditions in fine print. `[Source]`
- Confirmshaming: using guilt-tripping dismiss copy ("No thanks, I hate saving money"). `[Inferred]`
- Turning every interaction into a transactional tit-for-tat demand. `[Source]`

## 18. Implementation notes for agents

- Build the "give value first" step so it works completely on its own before any conversion gate appears. `[Source]`
- Track when value was delivered so follow-up prompts appear after meaningful completion rather than immediately on page load. `[Source]`
- Combine thoughtfully with [Liking](liking.md), [Self-Expression](self-expression.md), or [Peak-End Rule](peakend-rule.md) (such as a bonus gift at the end of a flow). `[Source]`

## 19. Verification and test checklist

- Verify all conditions tied to a free offer are disclosed upfront in plain language. `[Source]`
- Verify users can decline follow-up asks easily without guilt or loss of the promised gift. `[Source]`
- Verify follow-up prompts do not interrupt users before they have experienced the upfront value. `[Source]`

## 20. Source examples and evidence

- Source page notes 4 screenshots on the page. `[Source]`
- Source discusses Foursquare mayorship takeovers (negative reciprocity), Facebook likes, Dropbox's mutual referral bonus, and Chuan, Kessler, & Milkman's (2018) study on reciprocity decay. `[Source]`

## 21. Related patterns

- [Retaliation](revenge.md): negative reciprocity when users feel treated unfairly. `[Source]`
- [Liking](liking.md): pairing goodwill gifts with personal warmth and referrals. `[Source]`
- [Self-Expression](self-expression.md): personalizing gifts increases their perceived value. `[Source]`
- [Peak-End Rule](peakend-rule.md): delivering a bonus perk at the end of an experience. `[Source]`
- [Curiosity](curiosity.md): surprising milestones or easter eggs spark engagement. `[Source]`
- [Nostalgia Effect](nostalgia-effect.md): surfacing shared memories as a thoughtful gift. `[Source]`

## 22. Ethical considerations

- **Manipulative gifting:** Never present an offer as a no-strings gift while hiding obligations, auto-renewals, or data-harvesting conditions. `[Source]`
- **Guilt and coercion:** Users must feel completely free to accept value and decline any follow-up request without pressure or shame. `[Source]`
- **Proportionality:** Avoid engineering artificial debt to extract disproportionate financial or personal commitments. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Reciprocation `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Weiksner *Six Patterns for Persuasion in Online Social Networks*; Chuan, Kessler, & Milkman (2018) "Field study of charitable giving reveals that reciprocity decays over time"; Coglode *Reciprocity Decay*; Goldstein, Cialdini, & Griskevicius (2008); Regan (1971); Cialdini et al. (1975); Gouldner (1960); Thaler (1985); Learning Loop *Reciprocity* play (`https://learningloop.io/plays/psychology/reciprocity`). `[Source]`
