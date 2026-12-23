# Isolation Effect

## 1. Pattern identity
- **Name:** Isolation Effect `[Source]`
- **Also known as:** Von Restorff Effect, Distinctiveness Principle, Prominence Effects, Environmental Salience Effects, Novel Popout Effect `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Perception and memory `[Source]`
- **Subcategory:** Attention `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/isolation-effect `[Source]`
- **Source completeness:** complete (1 screenshot noted on source page) `[Source]`

## 2. Problem summary
Items that visually or contextually stand out from a group of similar peers are noticed first and remembered much better. `[Source]`

## 3. When to use
- Use when you want to draw attention to one primary item, plan, or call-to-action above all surrounding options. `[Source]`
- Use when helping users scan a list of comparable choices and quickly spot the recommended or most important option. `[Source]` `[Inferred]`

## 4. When not to use
- Do not isolate multiple competing elements in the same view; over-using contrast dilutes its effect and creates visual noise. `[Source]`
- Do not highlight an option without a clear, honest reason why it is singled out. `[Source]`

## 5. Solution overview
Give the single most important item or action a distinct visual treatment (using color, size, shape, position, or texture) so it contrasts sharply with its surrounding peers. `[Source]` Pair the visual distinction with a brief rationale explaining why that option is highlighted. `[Source]`

## 6. Rationale and user psychology
Identified by Hedwig von Restorff in 1933, this effect shows that an isolated, distinctive item in a homogeneous set is recalled far more reliably than uniform items. `[Source]` Salient, novel, or contrasting stimuli capture attention automatically, which is why primary call-to-action buttons look different from secondary actions. `[Source]` People also evaluate isolated items more favorably when they understand a meaningful reason for the emphasis. `[Source]`

## 7. Anatomy and visual structure
- **Uniform peer group:** A set of comparable items (cards, pricing tiers, list rows, or buttons) sharing a consistent baseline style. `[Source]` `[Inferred]`
- **Isolated target:** One item differentiated by accent color, elevation, border, badge, or scale. `[Source]` `[Inferred]`
- **Rationale cue:** Short label or badge (e.g., "Most popular", "Recommended for teams") explaining the distinction. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User scans a group of visually similar options or actions. `[Source]` `[Inferred]`
2. Eye gaze is drawn immediately to the single contrasting element. `[Source]` `[Inferred]`
3. User reads the rationale badge or label and evaluates the highlighted option as an anchor or primary choice. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Surround the isolated item with consistent, visually quieter peers so the contrast reads clearly. `[Source]` `[Inferred]`
- Avoid placing two high-contrast elements side by side unless they represent genuinely equal primary paths. `[Inferred]`

## 10. Copy and microcopy guidelines
- Include a concise, truthful reason on the highlighted item (such as "Best value" or "Primary action") rather than relying on color alone. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Maintain the visual distinction when multi-column cards stack into a single vertical column on mobile, ensuring the isolated item remains recognizable without relying solely on horizontal position. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Never rely on color alone to distinguish the isolated item; combine color with text badges, icons, borders, or structural emphasis so color-blind and screen-reader users perceive the same hierarchy. `[External standard]`
- Ensure contrast ratios between the highlighted background and its text meet WCAG AA (at least 4.5:1 for normal text). `[External standard]`

## 13. Edge cases and error handling
- If user filters or personalization hide the originally highlighted item, ensure the remaining items still form a coherent layout without broken spacing. `[Inferred]`

## 14. Performance and loading behavior
- Render the visual distinction with lightweight CSS tokens rather than heavy images or animations that could delay first paint. `[Inferred]`

## 15. Analytics and instrumentation
- Compare click-through and selection rates of the isolated item against baseline uniform layouts to verify it improves decision speed without harming user satisfaction. `[Inferred]`

## 16. Security and privacy considerations
- Not stated in source. Avoid using misleading urgency badges to fabricate isolation on sensitive consent or privacy choices. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Highlighting three or four items on the same screen, which cancels out the isolation effect and confuses users. `[Source]`
- Making the destructive or unwanted action (like "Accept all tracking" or a paid add-on) visually prominent while hiding "Decline" or "Free tier" in low-contrast text. `[Inferred]`

## 18. Implementation checklist
- [ ] Limit visual isolation to at most one primary item per decision group. `[Source]`
- [ ] Differentiate using multiple cues (color, border, badge, or scale), not color alone. `[Source]` `[External standard]`
- [ ] State a clear, honest rationale for why the item is singled out. `[Source]`

## 19. Verification and testing criteria
- Run a 5-second glance test or eye-tracking check to confirm users spot the intended element immediately. `[Inferred]`
- Verify WCAG color contrast and screen-reader announcement of any "Recommended" badge. `[External standard]`

## 20. Examples and industry usage
- Primary Call-to-Action (CTA) buttons styled distinctly from secondary buttons, and highlighted "Recommended" tiers in SaaS pricing tables. `[Source]` `[Inferred]`

## 21. Related patterns
- [Pricing Table](pricingtable.md)
- [Decoy Effect](decoy-effect.md)
- [Anchoring](anchoring.md)
- [Serial Positioning Effect](serial-positioning-effect.md)

## 22. Ethical considerations
Because visual salience strongly steers attention and perceived value, using the Isolation Effect to push users toward unfavorable defaults, hidden fees, or invasive privacy settings is a deceptive pattern. `[Inferred]` Always pair prominence with truthful, user-serving rationale. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/isolation-effect (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- Hedwig von Restorff (1933), "Über die Wirkung von Bereichsbildung im Spurenfeld", *Psychologische Forschung*, 18, 299-342
- Taylor & Fiske (1978), "Salience, attention and attribution: Top of the head phenomena", *Advances in Experimental Social Psychology*, Vol. 11, pp. 249-288
- Wikipedia, *Von Restorff effect*: https://en.wikipedia.org/wiki/Von_Restorff_effect
- Changing Minds, *The Von Restorff Effect*: https://destech.wordpress.com/about-2/the-von-restorff-effect-making-things-stand-out-from-the-background/
- Learning Loop, *Isolation Effect*: https://learningloop.io/plays/psychology/isolation-effect
