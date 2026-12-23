# Liking

## 1. Pattern identity

- **Name:** Liking `[Source]`
- **Also known as:** None `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Social `[Source]`
- **Subcategory:** Social biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Liking `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users are significantly more inclined to trust, engage with, and say yes to requests from people, brands, or products they know and like. `[Source]`

## 3. When to use

- Use when a brand or product features a relatable, likable, or trusted representative that users recognize. `[Source]`
- Use when enabling users to share recommendations, invitations, comments, or reviews with their own friends and peers. `[Source]`
- Use when building rapport with new or skeptical users by highlighting genuine shared interests, values, or cooperative goals. `[Source]`

## 4. When not to use

- Do not use forced, artificial, or sycophantic friendliness that feels insincere or manipulative. `[Source]`
- Do not use over-personalization that relies on intrusive tracking and makes users feel surveilled. `[Source]`
- Do not use paid or scripted endorsements disguised as genuine personal liking. `[Source]`
- Do not assume a single persona, humor style, or aesthetic appeals equally across all demographics and cultures. `[Source]`

## 5. Solution mechanics

1. **Craft visual appeal:** Invest in clean, attractive visual design, as users transfer positive aesthetic impressions to perceived usability and trustworthiness. `[Source]`
2. **Highlight genuine similarity:** Show shared interests, backgrounds, or use cases through relatable customer stories and community spaces. `[Source]`
3. **Use sincere, proportional praise:** Acknowledge user milestones and contributions warmly without empty flattery. `[Source]`
4. **Foster positive contact and cooperation:** Create constructive community interactions and frame the product as working alongside the user toward a shared goal. `[Source]`
5. **Associate with liked concepts:** Connect the product with causes, creators, or cultural touchpoints the audience genuinely values. `[Source]`

## 6. Rationale and user psychology

People evaluate both the message and the messenger. `[Source]` Rooted in social affiliation and attraction psychology, the liking principle operates through six drivers identified by Cialdini: physical attractiveness (a positive aesthetic halo), similarity, compliments, repeated positive contact, cooperation, and conditioning/association. `[Source]` When users feel understood, welcomed, or referred by a friend, compliance with requests rises naturally. `[Source]`

## 7. Interaction states and lifecycle

- **First impression:** Clean visual polish and warm tone establish initial rapport. `[Inferred]`
- **Common ground:** Onboarding or content feeds surface relevant shared interests or peer connections. `[Inferred]`
- **Positive reinforcement:** System celebrates real user progress or enables peer reactions (likes, comments). `[Source]`
- **Referral / Request:** Requests (such as invites, upgrades, or feedback) arrive after rapport and value are established. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Maintain consistent visual polish, typography, and mascot or brand persona presence across flows rather than only on marketing pages. `[Source]`
- Present peer endorsements and friend referrals with clear attribution (real names or avatars where consented). `[Inferred]`
- Avoid cluttering screens with aggressive popups or excessive celebratory animations that break trust. `[Source]`

## 9. Copy and microcopy guidance

- Use a warm, respectful, and conversational tone that matches the audience without sounding fake or patronizing. `[Inferred]`
- Frame collaborative features using inclusive, cooperative language ("we" or shared progress) where genuine. `[Source]`
- Disclose sponsored or incentivized referrals clearly (for example, when both referrer and friend receive a reward). `[Source]`

## 10. Validation, feedback, and error recovery

- Allow users to dismiss, mute, or adjust personalization and celebratory feedback if they find it distracting. `[Inferred]`
- Ensure error states stay helpful and respectful rather than blaming the user or breaking brand warmth. `[Inferred]`

## 11. Keyboard and focus behavior

- Ensure reaction buttons, referral share controls, and personalization settings are reachable and operable via keyboard. `[External standard]`
- Do not use deceptive focus styling or hidden close buttons on friendly-looking upgrade prompts. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.4.3 (Contrast):** Ensure aesthetic polish never sacrifices text or control contrast. `[External standard]`
- **WCAG 2.2 SC 2.3.3 (Animation from Interactions):** Respect `prefers-reduced-motion` for celebratory mascots, confetti, or hover animations. `[External standard]`
- Provide clear text labels or `aria-label` values for icon-only reaction and share buttons. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Keep social reaction, follow, and invite controls at least 24x24 CSS px (prefer 44x44 CSS px) on touch screens. `[External standard]`
- Avoid notification spam on mobile devices; excessive nudges quickly invert liking into annoyance. `[Source]`

## 14. Performance and perceived latency

- Keep visual polish lightweight: optimize hero imagery, illustrations, and mascot assets so attractiveness does not degrade page load speed. `[Inferred]`
- Use optimistic UI for low-risk reactions (likes/applause) with clean rollback on failure. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Obtain explicit consent before using personal data for tailored recommendations, and explain why an item is recommended. `[Source]`
- Protect user identities and friend lists when displaying social referrals or "liked by" indicators. `[Inferred]`

## 16. Edge cases and failure modes

- **Creepy personalization:** Using inferred behavioral data too aggressively makes users feel watched rather than understood. `[Source]`
- **Cultural mismatch:** Humor, compliments, or mascots that work in one region may feel inappropriate or irritating in another. `[Source]`
- **Broken consistency:** A friendly onboarding persona paired with a hostile cancellation flow destroys accumulated goodwill. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Manufacturing fake rapport through scripted chatbots pretending to be human friends. `[Inferred]`
- Bombarding users with notifications or praise to force engagement. `[Source]`
- Hiding paid influencer sponsorships behind organic-looking endorsements. `[Source]`
- Relying on surface charm to distract from missing functionality or unfair terms. `[Inferred]`

## 18. Implementation notes for agents

- Separate genuine personalization preferences (explicitly chosen topics, saved interests) from opaque tracking. `[Inferred]`
- Pair [Reciprocation](reciprocation.md) and [Social Proof](social-proof.md) thoughtfully in referral programs (e.g., mutual storage or credit bonuses) with clear terms. `[Source]`
- Validate tone and cultural fit across target locales before shipping playful mascots or flattery-heavy copy. `[Source]`

## 19. Verification and test checklist

- Verify personalization controls allow users to view, edit, or opt out of tailored recommendations. `[Source]`
- Verify all paid or incentivized endorsements include clear disclosure labels. `[Source]`
- Verify visual polish meets WCAG contrast and `prefers-reduced-motion` requirements. `[External standard]`
- Verify tone remains consistent and respectful in error, billing, and cancellation flows. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 4 screenshots on the page: Eldorado Rum vs. DonQ Rum (visual attractiveness), Corkd.com ("drinking buddies" similarity), Facebook/Twitter likes and followers (compliments/flattery), and Applied Microphone Technology artist endorsements (conditioning and association). `[Source]`
- Source also cites IRC chat communities (contact), Apple's Mac vs. PC campaign (in-group bonding via rivalry), Duo mascot, Instagram recommendations, and Dropbox referrals. `[Source]`

## 21. Related patterns

- [Social Proof](social-proof.md): peer and friend liking amplifies trust in recommendations. `[Source]`
- [Reciprocation](reciprocation.md): mutual referral rewards combine goodwill with personal liking. `[Source]`
- [Halo Effect](halo-effect.md): positive aesthetic or brand impressions spill over to perceived product quality. `[Source]`
- [Storytelling](storytelling.md): relatable narratives and characters deepen emotional connection. `[Source]`
- [Friend](friend.md) / [Follow](follow.md): social graph mechanics that surface liked peers. `[Inferred]`

## 22. Ethical considerations

- **Artificial rapport:** Do not engineer a fake persona or deceptive warmth to manipulate users into harmful purchases or data sharing. `[Source]`
- **Surveillance and privacy:** Never exploit sensitive personal data to mirror user preferences without transparent consent. `[Source]`
- **Undisclosed sponsorships:** Always label paid, gifted, or incentivized endorsements clearly so users are not misled into thinking they are organic. `[Source]`
- **Informed consent:** Pair likable presentation with clear, factual product information so decisions are genuinely informed. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Liking `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Cialdini (1993) *Influence: Science and practice*; Norman (2004) *Emotional Design*; Berscheid & Walster (1978); Aronson, Willerman, & Floyd (1966); Byrne (1971); Festinger, Schachter, & Back (1950); Thaler & Sunstein (2008) *Nudge*; Learning Loop *Liking* play (`https://learningloop.io/plays/psychology/liking-bias`). `[Source]`
