# Curiosity

## 1. Pattern identity
- **Name:** Curiosity `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Other cognitive biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/curiosity `[Source]`
- **Source completeness:** complete (6 screenshots on the page) `[Source]`

## 2. Problem summary
Users feel a strong drive to explore and act when teased with a small fragment of intriguing information that creates a manageable knowledge gap. `[Source]`

## 3. When to use
- Use to encourage exploration, learning, and engagement by revealing just enough context to spark interest alongside a clear next step. `[Source]`
- Use in progressive onboarding, lead generation, or content discovery where users enjoy uncovering new insights. `[Source]`

## 4. When not to use
- Do not withhold essential information (pricing, terms, error details, or navigation labels) as a "mystery" teaser. `[Inferred]`
- Do not delay closing the knowledge gap for so long that curiosity turns into frustration or clickbait resentment. `[Source]` `[Inferred]`

## 5. Solution overview
Create an intentional knowledge gap by revealing an intriguing preview or unexpected detail, then offer a clear, low-friction action (expand, subscribe, or explore) that satisfies the user's curiosity. `[Source]`

## 6. Rationale and user psychology
As Loewenstein's information-gap theory explains, curiosity arises when users notice a gap between what they know and what they want to know, motivating them to seek the missing piece. `[Source]` Seeking and acquiring new knowledge is intrinsically rewarding, though withholding resolution for too long creates discomfort. `[Source]`

## 7. Anatomy and visual structure
- **Teaser / preview fragment:** A compelling snippet, unexpected visual, or partial insight that opens a knowledge gap. `[Source]`
- **Reveal trigger:** A clear button, link, or expand control to access the rest of the information. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User encounters an intriguing snippet, unexpected detail, or drip-fed preview. `[Source]`
2. User experiences a knowledge gap and clicks/expands to learn more. `[Source]`
3. System delivers the promised insight promptly, rewarding exploration. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Place the reveal action immediately below or beside the teaser so users can close the gap in a single click. `[Inferred]`

## 10. Copy and microcopy guidelines
- Write specific, honest teasers that accurately preview the payoff; avoid sensationalized clickbait that overpromises and underdelivers. `[Inferred]`

## 11. Responsive and mobile adaptation
- Ensure expandable teasers and progressive reveals work smoothly with tap targets on mobile without jarring layout jumps. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Use accessible disclosure controls (`aria-expanded`, `aria-controls`) for inline curiosity reveals so keyboard and screen reader users can access hidden details effortlessly. `[External standard]`

## 13. Edge cases and error handling
- **Paywalled or gated reveals:** State clearly upfront if the full content requires signup or payment before the user clicks through multiple steps. `[Inferred]`

## 14. Performance and loading behavior
- Load revealed content quickly on interaction so the reward of discovery feels seamless. `[Inferred]`

## 15. Analytics and instrumentation
- Track teaser click-through rate alongside post-reveal engagement (time on content, bounce rate) to ensure teasers are not misleading clickbait. `[Inferred]`

## 16. Security and privacy considerations
- If using email opt-ins for drip-fed previews, obtain explicit consent and provide one-click unsubscribe. `[External standard]`

## 17. Anti-patterns and common mistakes
- Clickbait headlines that withhold basic facts or fail to deliver on the teaser's promise. `[Inferred]`
- Dragging out a reveal across too many forced steps, causing discomfort and drop-off. `[Source]`

## 18. Implementation checklist
- [ ] Reveal enough context to spark genuine interest without confusing the user. `[Source]`
- [ ] Provide a clear, single-step path to satisfy the knowledge gap. `[Source]` `[Inferred]`
- [ ] Deliver real value upon reveal rather than bait-and-switch clickbait. `[Inferred]`

## 19. Verification and testing criteria
- Verify that clicking or activating a curiosity teaser reliably reveals the promised information. `[Inferred]`
- Verify keyboard and screen reader access for any expandable teaser content. `[External standard]`

## 20. Examples and industry usage
- The source cites Loewenstein (1994) on the psychology of curiosity, Jirout (2020), and includes 6 screenshots on the page. `[Source]`

## 21. Related patterns
- [Intentional Gaps](intentional-gaps.md) (deliberately leaving space for user curiosity and discovery) `[Inferred]`
- [Progressive Disclosure](progressivedisclosure.md) (revealing detail on demand) `[Inferred]`
- [Zeigarnik Effect](zeigarnik-effect.md) (tension from open cognitive loops) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Baiting users with deceptive curiosity hooks ("You won't believe what happened to your account") or hiding mandatory fees behind "click to reveal" flows is manipulative. `[Inferred]`
- **Informed consent:** Never disguise ads, upsells, or data-collection forms as neutral curiosity teasers. `[Inferred]`
- **Helpful vs. manipulative nudging:** Helpful nudging invites genuine learning and exploration with honest previews; manipulative nudging uses clickbait and prolonged withholding to farm clicks or leads. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/curiosity `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Loewenstein (1994); Jirout (2020); Learning Loop (Curiosity Effect). `[Source]`
