# Playthrough

## 1. Pattern identity

- **Name:** Playthrough
- **Also known as:** Interactive Tutorial, Warm-Up Exercise
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Finding your way
- **Canonical URL:** https://ui-patterns.com/patterns/playthrough
- **Source completeness:** Complete

## 2. Problem it addresses

Users need to learn how an application's core interactions work without risking mistakes in the full product `[Source]`.

## 3. Primary user goal

Learn core product skills safely by performing real tasks with lightweight guidance and earning an early success `[Source]`.

## 4. Underlying interaction model

Guided sandbox / starter level: before entering the full workspace, the user completes a short sequence of authentic core actions with modeless text assistance and basic goals, carrying earned progress into the real product `[Source]`.

## 5. How the pattern works

1. Provide a dedicated, risk-free starter environment modeled on the real interface `[Source]`.
2. Guide the user through a short set of core tasks using modeless text prompts and clear goals so they learn by doing `[Source]`.
3. Carry any artifacts or achievements earned during the playthrough seamlessly into the full product `[Source]`.
4. Always provide a visible "Skip" option so experienced users can jump straight in while keeping whatever they already completed `[Source]`.
5. Keep the playthrough short and focused strictly on core interactions `[Source]`.

## 6. When to use it

- When you want to introduce core interactions before users enter the full product `[Source]`.
- When learning by doing prevents costly or discouraging early mistakes `[Source]`.
- When you want to provide modeless assistance and an early sense of competence `[Source]`.
- When early user curation or input is needed to get the product working `[Source]`.

## 7. When not to use it

- When users will perceive the tutorial as excessive hand-holding; if used, always allow skipping `[Source]`.

## 8. Conditions and prerequisites

- Interactive starter environment that mirrors real product mechanics `[Source]`.
- State transfer so artifacts/achievements carry over into the main workspace `[Source]`.

## 9. Common variations

- **Game-style starter level:** Modeless prompts over a safe starter sandbox `[Source]`.
- **Interactive onboarding carousel:** Combines slide navigation with hands-on tasks on each step `[Inferred]`.

## 10. Alternative patterns

- [Guided Tour](guided-tour.md): Triggers contextual hints inside the live product as the user explores `[Inferred]`.
- [Onboarding Carousel](onboardingcarousel.md): Explains concepts passively via screens rather than hands-on tasks `[Source]`.
- [Sample Data](sampledata.md): Populates the real workspace with example content without a separate starter sequence `[Inferred]`.

## 11. Benefits

- Prevents early failure and builds core competence safely `[Source]`.
- Engages users immediately through real action and early success `[Source]`.
- Improves retention of interface mechanics compared to passive reading `[Inferred]`.

## 12. Drawbacks and trade-offs

- Higher engineering effort to build and maintain an interactive starter flow `[Inferred]`.
- Feels patronizing if too long or unskippable `[Source]`.

## 13. User expectations

- Users expect to learn by interacting with real controls rather than reading walls of text `[Source]`.
- Users expect a "Skip" button and expect progress/rewards from the playthrough to persist `[Source]`.

## 14. Cognitive considerations

- Active learning by doing builds procedural memory faster than passive explanation `[Inferred]`.
- Early success creates positive momentum and confidence `[Source]`.

## 15. Relevant interaction states

- Active playthrough step (modeless prompt, target interaction, skip control) `[Source]`.
- Step completion feedback `[Source]`.
- Transition state (carrying artifacts/achievements into the full product) `[Source]`.
- Skipped state `[Source]`.

## 16. Accessibility considerations

- Ensure modeless prompts do not trap keyboard focus or obscure the interactive control the user is asked to operate `[External standard]`.
- Provide keyboard-accessible equivalents for any drag-and-drop or gesture tasks in the playthrough `[External standard]`.

## 17. Responsive considerations

- Adapt starter tasks to touch interactions on mobile and pointer/keyboard interactions on desktop `[Inferred]`.

## 18. Content and information requirements

- Concise, modeless goal prompts `[Source]`.
- Clear "Skip" control `[Source]`.

## 19. Typical implementation concerns

- Testing playthrough length with real users to find the right cutoff `[Source]`.
- Persisting playthrough outputs and achievements into the live user account `[Source]`.
### Verification criteria
- Verify sandbox interactions operate safely without mutating real production data, allow resetting/exiting at any time, and support keyboard + single-pointer equivalents (`WCAG 2.2 SC 2.5.7`). `[External standard]` `[Original recommendation]`
- Verify transitioning from playthrough to the real workspace preserves orientation and never traps focus. `[External standard]`

## 20. Failure modes and anti-patterns

- **Forced unskippable tutorial:** Trapping experienced users in a mandatory walkthrough `[Source]`.
- **Too long:** Dragging out edge-case features instead of focusing on core interactions `[Source]`.
- **Discarded progress:** Deleting what the user created or earned when the playthrough ends `[Source]`.

## 21. Related patterns

- [Collectible Achievements](collectibleachievements.md)
- [Onboarding Carousel](onboardingcarousel.md)
- [Guided Tour](guided-tour.md)
- [Walkthrough (Tour)](tour.md)

## 22. Ethical considerations

- Respect user autonomy by making the playthrough genuinely skippable at any point `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/playthrough
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
- Additional sources cited:
  - MK Cook, "UX Flows: How to Turn Onboarding into an Amazing First Date with Your User" (http://www.dtelepathy.com/blog/design/ux-flows-onboarding)
  - Creative Bloq, "UI design pattern tips: walkthroughs and coach marks" (http://www.creativebloq.com/ux/ui-design-pattern-tips-walkthroughs-and-coach-marks-101413265)
  - Krystal Higgins, "Patterns for new user experiences" (http://www.kryshiggins.com/patterns-for-new-user-experiences/#playthrough)
