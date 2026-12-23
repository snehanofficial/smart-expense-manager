# Onboarding Carousel

## 1. Pattern identity

- **Name:** Onboarding Carousel
- **Also known as:** Intro Screens, Welcome Carousel, Feature Carousel
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Getting in
- **Canonical URL:** https://ui-patterns.com/patterns/OnboardingCarousel
- **Source completeness:** Complete

## 2. Problem it addresses

Products often open with multi-screen introductions that users swipe or click through without reading, delaying their first meaningful action `[Source]`.

## 3. Primary user goal

Understand the core value or key concept needed before entering the product, and reach the main workspace quickly `[Source]`.

## 4. Underlying interaction model

Sequential pre-entry deck: the user steps through a bounded set of slides (or skips at any time) before transitioning into the main interface `[Source]`.

## 5. How the pattern works

1. Limit the sequence to three screens or fewer (or four if compact and interactive) with a clear progress indicator showing the end `[Source]`.
2. Focus each screen on one user benefit with a clear headline and a single explanatory line `[Source]`.
3. Display real screenshots or depictions of the product UI rather than generic stock illustrations `[Source]`.
4. Provide explicit Next, Back, and Skip/Close controls on every screen so users move at their own pace `[Source]`.
5. End the final screen with a direct action that launches the user into the product `[Source]`.

## 6. When to use it

- When one key mental model or concept must be understood before the first screen makes sense `[Source]`.
- When upcoming permissions or setup steps need brief benefit framing beforehand `[Source]`.

## 7. When not to use it

- When the slides merely list features `[Source]`.
- When the product can drop users directly into a meaningful first action `[Source]`.

## 8. Conditions and prerequisites

- Concrete product visuals that match what the user will see immediately afterward `[Source]`.
- Clear skip/dismissal path `[Source]`.

## 9. Common variations

- **Static benefit carousel:** 2 to 3 concise screens with product visuals and a final "Get started" CTA `[Source]`.
- **Interactive carousel / hybrid playthrough:** Carousel navigation paired with lightweight hands-on tasks on each screen `[Source]`.

## 10. Alternative patterns

- [Playthrough](playthrough.md): Lets users perform the action instead of just reading about it `[Source]`.
- [Inline Hints](inline-hints.md): Explains features in context inside the actual UI `[Source]`.
- [Hotspot](hotspot.md): Draws attention to specific controls in place `[Source]`.
- [Guided Tour](guided-tour.md) / [Walkthrough (Tour)](tour.md): Explains the live interface rather than pre-entry screens `[Source]`.

## 11. Benefits

- Sets clear expectations and makes product value easy to visualize at first launch `[Source]`.
- Keeps perceived effort small when progress indicators show a short, finite sequence `[Source]`.

## 12. Drawbacks and trade-offs

- Users frequently swipe through or skip intro screens without retaining anything `[Source]`.
- Every extra screen delays the user's first real action `[Source]`.

## 13. User expectations

- Users expect a short sequence with visible progress and an immediate option to skip `[Source]`.
- Users expect visuals in the carousel to match the real interface they enter next `[Source]`.

## 14. Cognitive considerations

- Visible step indicators reduce perceived effort via Steps Left `[Source]`.
- Passive reading before context has low retention compared to learning by doing `[Source]`.

## 15. Relevant interaction states

- Active slide state (headline, benefit text, product visual, progress segments, Back/Next/Skip) `[Source]`.
- Final slide state (primary CTA leading directly into the product) `[Source]`.
- Skipped/completed state (never shown again on normal return) `[Inferred]`.

## 16. Accessibility considerations

- Provide accessible Next, Previous, and Skip buttons rather than relying solely on swipe gestures `[External standard]`.
- Announce slide changes and current step (for example, "Step 2 of 3") to screen readers `[External standard]`.
- **Focus management:** When advancing slides via `Next`/`Previous`, move or keep focus on the active slide heading or navigation control cleanly without leaving focus stranded on hidden off-screen slides (`inert`/`aria-hidden`). `[External standard]`

## 17. Responsive considerations

- Ensure swipe gestures and tap targets for Next/Skip work cleanly across mobile and desktop viewports `[Inferred]`.

## 18. Content and information requirements

- One benefit-focused headline and one short supporting sentence per slide `[Source]`.
- Accurate UI imagery `[Source]`.
- Clear "Skip" and final start-action labels `[Source]`.

## 19. Typical implementation concerns

- Measuring skip rate, completion rate, and downstream activation against users who bypass the carousel `[Source]`.
- Ensuring permission prompts are not triggered cold inside a carousel without contextual benefit `[Source]`.
### Verification criteria
- Verify slide navigation (`Previous`, `Next`, `Skip`) works via keyboard (`Tab`/`Enter`, optional arrow keys) and swipe without auto-advancing unexpectedly (`WCAG 2.2 SC 2.2.2`). `[External standard]`
- Verify `Skip` is visible on slide 1, focus moves cleanly when advancing slides, and completing/skipping never replays the carousel on subsequent sessions. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **Feature-list slideshow:** Generic slides listing features with stock illustrations `[Source]`.
- **Bloated deck:** Five or more screens that delay the first action `[Source]`.
- **No skip control:** Trapping users in a mandatory intro sequence `[Source]`, `[Inferred]`.
- **Dead-end finale:** Closing the carousel without leading into a clear first action `[Source]`.

## 21. Related patterns

- [Playthrough](playthrough.md)
- [Guided Tour](guided-tour.md)
- [Walkthrough (Tour)](tour.md)
- [Inline Hints](inline-hints.md)
- [Hotspot](hotspot.md)
- [Steps Left](stepsleft.md)

## 22. Ethical considerations

- Respect the user's time by making the carousel genuinely skippable and removing it if metrics show it adds no activation value `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/OnboardingCarousel
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
