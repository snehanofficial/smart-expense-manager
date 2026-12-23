# Set Completion

## 1. Pattern identity
- **Name:** Set Completion `[Source]`
- **Also known as:** Pseudo-set framing `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Other cognitive biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/set-completion `[Source]`
- **Source completeness:** complete (2 screenshots on the page) `[Source]`

## 2. Problem summary
Users feel a growing urge to finish collecting or completing all items in a grouped set as they get closer to 100% completion. `[Source]`

## 3. When to use
- Use to motivate users to finish a logical sequence of onboarding, learning, or profile-setup tasks. `[Source]` `[Inferred]`
- Use to encourage users to explore related features or content across a product by grouping them into coherent sets. `[Source]`

## 4. When not to use
- Do not invent arbitrary, bloated sets with too many steps; the source warns that prohibitively large sets demotivate users before they start. `[Source]`
- Do not use pseudo-sets to pressure users into unnecessary purchases just to "complete a collection." `[Inferred]`

## 5. Solution overview
Group related tasks or items into a logical, manageable set with visible progress toward completion, celebrate completion when reached, and optionally offer a next-level set to continue momentum. `[Source]`

## 6. Rationale and user psychology
People dislike leaving grouped items incomplete and will exert extra effort simply for the satisfaction of closure, even without external rewards. `[Source]` Logical grouping (pseudo-set framing) turns disconnected actions into a coherent goal, while manageable set sizes enable achievable wins. `[Source]`

## 7. Anatomy and visual structure
- **Set container / checklist:** Visually groups the items belonging to the set. `[Source]` `[Inferred]`
- **Progress indicator:** Shows completed vs. remaining slots (e.g., "3 of 5 completed" or empty silhouette slots). `[Source]` `[Inferred]`
- **Completion state & next-level prompt:** Celebrates finishing the set and suggests an optional follow-up set. `[Source]`

## 8. Interaction flow and state transitions
1. User sees a coherent set of items or tasks with clear remaining slots. `[Source]` `[Inferred]`
2. Completing each item fills a slot and updates the progress indicator. `[Inferred]`
3. As the set nears completion, motivation to finish the final items increases. `[Source]`
4. Upon 100% completion, the UI celebrates the milestone and optionally introduces a next-level set. `[Source]`

## 9. Layout, spacing, and placement
- Keep all items in a set visually grouped together so the boundary of "complete" is unmistakable. `[Source]` `[Inferred]`
- Size sets slightly above typical baseline completion rather than overwhelming users with dozens of items. `[Source]`

## 10. Copy and microcopy guidelines
- Name sets logically so the grouping makes immediate sense to the user (e.g., "Workspace essentials: 2 left"). `[Source]` `[Inferred]`
- Avoid nagging copy for optional items; let users dismiss or skip a set cleanly. `[Inferred]`

## 11. Responsive and mobile adaptation
- Display compact progress bars or step counts at the top of mobile checklists so users always know how close they are to finishing. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Expose set progress using semantic lists, `aria-label` counts (e.g., "3 of 5 completed"), or `<progress>` elements. `[External standard]`

## 13. Edge cases and error handling
- **Irrelevant items:** If a user skips or marks an item not applicable, update set completion or allow dismissing the set so it does not stay permanently stuck at 90%. `[Inferred]`

## 14. Performance and loading behavior
- Persist completed set items immediately so users never lose credit for finished steps. `[Inferred]`

## 15. Analytics and instrumentation
- Track set start rate, drop-off step within the set, and full completion rate to calibrate optimal set size. `[Source]` `[Inferred]`

## 16. Security and privacy considerations
- Never require sharing personal contacts or sensitive data just to "complete" an onboarding set. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Grouping unrelated tasks into an arbitrary set (bad grouping logic annoys users). `[Source]`
- Making sets so large that users refuse to start out of anticipated frustration. `[Source]`
- Leaving users stuck at 95% complete because one step requires a paid upgrade or invite. `[Inferred]`

## 18. Implementation checklist
- [ ] Group items into a logical, meaningful set. `[Source]`
- [ ] Keep set size manageable and calibrated to user behavior. `[Source]`
- [ ] Show clear visual progress and celebrate completion. `[Source]`
- [ ] Allow skipping or dismissing optional sets without penalty. `[Inferred]`

## 19. Verification and testing criteria
- Verify that completing all items triggers the completion state and accurate progress counts. `[Source]` `[Inferred]`
- Verify progress indicators are announced clearly by screen readers. `[External standard]`

## 20. Examples and industry usage
- The source cites Carey (2008) on collecting behavior, Barasz et al. (2017) on pseudo-set framing, and includes 2 screenshots on the page. `[Source]`

## 21. Related patterns
- [Completeness Meter](completenessmeter.md) (visual indicator of set/profile completion) `[Inferred]`
- [Onboarding Checklist](onboardingchecklist.md) (task-based set completion during onboarding) `[Inferred]`
- [Zeigarnik Effect](zeigarnik-effect.md) (tension from incomplete tasks) `[Inferred]`
- [Collectible Achievements](collectibleachievements.md) (badge/item collection sets) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Creating artificial "incomplete" alerts (e.g., permanent red notification badges) or gating set completion behind paid purchases or friend invites is manipulative nagging. `[Inferred]`
- **Informed consent:** Users should understand what each step in a set does and be free to skip optional steps. `[Inferred]`
- **Helpful vs. manipulative nudging:** Helpful nudging organizes genuinely useful setup or learning steps into satisfying, achievable chunks; manipulative nudging exploits completion anxiety to extract unwanted actions or spend. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/set-completion `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Carey (2008), Modeling collecting behavior; Nobel (Harvard Business School Working Knowledge); Barasz, John, Keenan, & Norton (2017), Pseudo-set framing. `[Source]`
