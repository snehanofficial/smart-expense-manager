# Self-Expression

## 1. Pattern identity

- **Name:** Self-Expression `[Source]`
- **Also known as:** Expression, Personal expression `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Social `[Source]`
- **Subcategory:** Social biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Self-expression `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users have a fundamental drive to express their identity, personality, feelings, opinions, and affiliations through personal artifacts and interactions. `[Source]`

## 3. When to use

- Use when users benefit from customizing their workspace, profile, or creations to reflect personal taste and identity. `[Source]`
- Use in social, creative, or collaborative products where users want to share opinions, reactions, comments, or original artifacts. `[Source]`
- Use when increasing long-term attachment and intrinsic motivation by letting users make a product feel uniquely theirs. `[Source]`

## 4. When not to use

- Do not force users through mandatory customization steps before they can complete a quick, utilitarian task. `[Inferred]`
- Do not expose user-created expressions publicly by default without clear privacy controls. `[Inferred]`
- Do not use expressive features as a pretext to harvest sensitive personal attributes for ad targeting. `[Inferred]`

## 5. Solution mechanics

1. **Enable meaningful customization:** Let users personalize profiles, themes, avatars, playlists, or artifacts to add a personal touch. `[Source]`
2. **Provide lightweight expressive tools:** Support posting, commenting, sharing, reactions, and emoji/emoticons where appropriate. `[Source]`
3. **Establish constructive feedback loops:** Let users see how peers respond (likes, comments, saves) to reinforce motivation positively. `[Source]`
4. **Create a stage:** Surface and celebrate notable user creations or customizations in galleries or community showcases (with user consent). `[Source]`

## 6. Rationale and user psychology

Humans are social beings who use personal expression to construct meaning and signal identity. `[Source]` Grounded in Self-Determination Theory and social psychology, creating or customizing personal artifacts increases both perceived and symbolic value for the creator and observers. `[Source]` Positive peer feedback on those expressions acts as an intrinsic and social reward that sustains engagement. `[Source]`

## 7. Interaction states and lifecycle

- **Prompt / Opportunity:** User sees an optional customization control, composer, or reaction bar. `[Inferred]`
- **Creation / Customization:** User selects themes, writes content, or personalizes an artifact with live preview. `[Inferred]`
- **Publishing / Sharing:** User chooses visibility (private, friends, public) and saves or posts. `[Inferred]`
- **Feedback loop:** Peers react or comment, and the creator receives constructive notifications. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Keep customization and expressive controls easy to find without blocking core task flows. `[Inferred]`
- Show live previews when users customize visual themes, avatars, or cards. `[Inferred]`
- Display visibility/audience indicators clearly next to any public sharing or showcase control. `[Inferred]`

## 9. Copy and microcopy guidance

- Use encouraging, open-ended prompts ("Make this space yours", "Share your perspective") rather than prescriptive templates. `[Inferred]`
- Label privacy and audience settings plainly ("Visible to everyone", "Only visible to you"). `[Inferred]`

## 10. Validation, feedback, and error recovery

- Allow users to edit, revert to defaults, or delete their customizations and posts cleanly. `[Inferred]`
- Validate uploaded media (avatars, banners, artwork) with clear format and size messages. `[Inferred]`

## 11. Keyboard and focus behavior

- Ensure theme pickers, emoji/reaction selectors, and rich-text or media uploaders are fully operable via keyboard. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.4.3 (Contrast):** When offering user-selected themes or custom colors, enforce or warn on low-contrast foreground/background combinations so text remains readable. `[External standard]`
- **WCAG 2.2 SC 1.1.1 (Non-text Content):** Prompt users to add `alt` text for uploaded images and provide accessible names for custom emoji/reactions. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure reaction buttons, color swatches, and customization controls meet at least 24x24 CSS px (prefer 44x44 CSS px) touch targets. `[External standard]`
- Support responsive previews so customizations look right on both mobile and desktop screens. `[Inferred]`

## 14. Performance and perceived latency

- Compress and resize user-uploaded avatars or showcase media on upload, and apply theme tokens via CSS custom properties for instant previews. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Sanitize all user-generated text, SVG/image uploads, and custom styling to prevent XSS and injection attacks. `[External standard]`
- Moderate public showcases and comments to prevent hate speech, harassment, or doxxing. `[Inferred]`
- Default sensitive profile expressions to private or limited visibility where appropriate. `[Inferred]`

## 16. Edge cases and failure modes

- **Broken contrast:** Custom user color choices render UI text illegible. `[External standard]`
- **Harassment on "the stage":** Featuring a user publicly without consent or moderation exposes them to abuse. `[Inferred]`
- **Decision fatigue:** Too many complex customization options during onboarding overwhelm new users. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Making profile or avatar customization mandatory before a user can try the core product. `[Inferred]`
- Highlighting user creations publicly without explicit opt-in. `[Inferred]`
- Letting negative or toxic comment loops discourage creators instead of fostering constructive feedback. `[Source]`

## 18. Implementation notes for agents

- Pair [IKEA Effect](ikea-effect.md) and [Reciprocation](reciprocation.md) (such as personalized digital gifts) responsibly to deepen attachment. `[Source]`
- Keep customization optional and progressive: offer sensible defaults first, with deeper personalization available when the user wants it. `[Inferred]`

## 19. Verification and test checklist

- Verify users can skip customization and still use the product immediately. `[Inferred]`
- Verify custom themes preserve WCAG text contrast or warn users before saving. `[External standard]`
- Verify audience/privacy settings are explicit before publishing to a public stage. `[Inferred]`
- Verify user-generated content is sanitized against XSS. `[External standard]`

## 20. Source examples and evidence

- Source page notes 0 screenshots on the page. `[Source]`
- Source cites customization, posting, commenting, following, sharing, and emoticons as primary mechanisms, grounded in Self-Determination Theory and Grey (1993). `[Source]`

## 21. Related patterns

- [IKEA Effect](ikea-effect.md): users value things more when they help customize or build them. `[Inferred]`
- [Reciprocation](reciprocation.md): personalized gifts combine reciprocity with personal expression. `[Source]`
- [Autonomy](autonomy.md): self-expression supports intrinsic motivation and user agency. `[Inferred]`
- [Role Playing](roleplaying.md): expressive personas within community norms. `[Inferred]`
- [Reaction](reaction.md): lightweight social feedback loop for expressive content. `[Inferred]`

## 22. Ethical considerations

- **Privacy and consent:** Never publish personal artifacts or profile expressions without clear user consent, and avoid using expressive inputs for covert profiling or ad targeting. `[Inferred]`
- **Social comparison and validation traps:** Do not design feedback loops (like/follower counters) to exploit insecurity or compel compulsive posting. `[Inferred]`
- **Safety on public stages:** Protect creators from harassment when featuring their work publicly, and provide easy removal/unpublish controls. `[Inferred]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Self-expression `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Weiksner *Six Patterns for Persuasion in Online Social Networks*; Grey (1993) "Individuality, conformity and collective identity"; Ryan & Deci (2000) "Self-determination theory"; Learning Loop *Self-Expression* (`https://learningloop.io/plays/psychology/self-expression`) and *Self-Determination Theory* (`https://learningloop.io/glossary/self-determination-theory-sdt`). `[Source]`
