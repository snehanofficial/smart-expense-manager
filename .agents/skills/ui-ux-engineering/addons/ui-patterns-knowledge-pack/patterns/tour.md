# Walkthrough

## 1. Pattern identity

- **Name:** Walkthrough
- **Also known as:** Intro Tour, Joyride, Guided Tour
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Finding your way
- **Canonical URL:** https://ui-patterns.com/patterns/Tour
- **Source completeness:** Complete

## 2. Problem it addresses

Prospective or new users need to understand what a product offers and how it helps them before committing time or money to using it `[Source]`.

## 3. Primary user goal

Evaluate whether the product solves their problems, understand key workflows, and resolve upfront concerns before signing up or purchasing `[Source]`.

## 4. Underlying interaction model

Pre-use feature and value showcase: the user views a concise, structured presentation (slideshow, video, or sectioned pages) with direct links into relevant product areas `[Source]`.

## 5. How the pattern works

1. Present the core value proposition and essential user tasks before or at the start of the product experience `[Source]`.
2. Keep it short and skippable, focusing on fundamental user problems rather than showing off minor bells and whistles `[Source]`.
3. Show real screenshots, illustrations, or short video clips so users can picture how the UI actually works `[Source]`.
4. Include direct links between walkthrough sections and the corresponding live product areas `[Source]`.
5. Address common adoption concerns upfront (such as data safety, import ease, and data exportability) `[Source]`.

## 6. When to use it

- When users need insight into a product before spending time or money on it `[Source]`.
- When supporting an informed purchase or signup decision `[Source]`.
- When teaching common tasks, uncommon features, or domain concepts outside the UI `[Source]`.

## 7. When not to use it

- When users can immediately try the product safely and learn by doing without pre-use persuasion `[Inferred]`.

## 8. Conditions and prerequisites

- Accurate product screenshots or video assets `[Source]`.
- Clear navigation links back and forth between the walkthrough and the live product `[Source]`.

## 9. Common variations

- **Static or animated slideshow:** Concise sequence of illustrated or screenshot-based cards `[Source]`.
- **Video walkthrough:** Short narrated clip demonstrating core workflows `[Source]`.
- **Multi-page feature tour:** Sectioned overview pages linked directly to product features `[Source]`.

## 10. Alternative patterns

- [Guided Tour](guided-tour.md): Triggers contextual hints directly inside the live UI `[Inferred]`.
- [Onboarding Carousel](onboardingcarousel.md): Short pre-entry slide deck `[Inferred]`.
- [Playthrough](playthrough.md): Interactive starter sandbox `[Inferred]`.

## 11. Benefits

- Demonstrates product capability and task fit without requiring upfront signup `[Source]`.
- Reduces purchase anxiety by answering key questions (security, import/export) `[Source]`.

## 12. Drawbacks and trade-offs

- Users frequently skip or skim walkthroughs to get started immediately `[Source]`.
- Overly detailed walkthroughs can intimidate or bore prospective users `[Source]`.

## 13. User expectations

- Users expect to see real product visuals and practical tasks rather than marketing fluff `[Source]`.
- Users expect to jump straight into the product or specific sections easily `[Source]`.

## 14. Cognitive considerations

- Balancing essentials against full detail prevents cognitive overload while still giving enough evidence to decide `[Source]`.
- Visual references help users build an accurate mental model of where controls live `[Source]`.

## 15. Relevant interaction states

- Overview / slideshow browsing state `[Source]`.
- Section jump / direct product link transition `[Source]`.
- Skipped / dismissed state `[Source]`.

## 16. Accessibility considerations

- Provide captions/transcripts for video walkthroughs and accessible controls for slideshows `[External standard]`.
- Ensure keyboard users can navigate sections and activate "Skip" or "Get started" links `[External standard]`.
- **Focus management:** Move focus into the walkthrough container when launched, keep `Next`/`Previous`/`Skip` in logical Tab order, support `Escape` to exit, and restore focus to the launching control or main landmark. `[External standard]`

## 17. Responsive considerations

- Scale screenshots/videos cleanly and keep section navigation usable on smaller viewports `[Inferred]`.

## 18. Content and information requirements

- Task-focused explanations of core benefits `[Source]`.
- Visual references (screenshots, illustrations, or video clips) `[Source]`.
- Answers to top trust/switching objections (safety, import, export) `[Source]`.
- Direct links to referenced product areas `[Source]`.

## 19. Typical implementation concerns

- Keeping screenshots and links synchronized as the live UI evolves `[Inferred]`.
### Verification criteria
- Verify the walkthrough is skippable from step 1, supports keyboard navigation across steps, pauses any motion (`prefers-reduced-motion`), and routes cleanly into the live product. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **Feature bloat showcase:** Highlighting flashy minor features instead of core user problems `[Source]`.
- **Text-only tour:** Describing workflows without visual screenshots or clips `[Source]`.
- **Wall of detail:** Explaining every edge case and scaring users away `[Source]`.

## 21. Related patterns

- [Guided Tour](guided-tour.md)
- [Onboarding Carousel](onboardingcarousel.md)
- [Playthrough](playthrough.md)
- [Coachmarks](coachmarks.md)

## 22. Ethical considerations

- Represent product capabilities honestly and answer data portability/safety questions transparently `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Tour
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
- Additional sources cited:
  - Martin van Welie, "Guided tour" design pattern (http://welie.com/patterns/showPattern.php?patternID=guided-tour)
  - *Submit now: Designing persuasive web sites*, New Riders, 2003
