# Reduction

## 1. Pattern identity
- **Name:** Reduction `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Perception and memory `[Source]`
- **Subcategory:** Attention `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Reduction `[Source]`
- **Source completeness:** complete (1 screenshot noted on source page) `[Source]`

## 2. Problem summary
Complex multi-step behaviors deter users; reducing a task to its simplest possible form increases the benefit-to-cost ratio and encourages action. `[Source]`

## 3. When to use
- Use when core system tasks are complex and difficult for users to grasp all at once. `[Source]`
- Use when competing products fail to simplify the same workflow and simplicity can differentiate your product. `[Source]`
- Use when most users do not need advanced configuration up front and prefer a fast, clear path to value. `[Source]`

## 4. When not to use
- Do not use when hiding options removes critical control that expert users or regulated workflows require immediately. `[Inferred]`
- Do not oversimplify to the point where users cannot understand what the system is doing on their behalf or cannot adjust defaults later. `[Inferred]`

## 5. Solution overview
Hide non-essential complexity by reducing choices, steps, and configuration up front. `[Source]` Make informed defaults based on context or peer behavior so users receive an immediately useful result, while keeping advanced fine-tuning available afterward if needed. `[Source]` For navigation, favor broader, shallower structures over deep hierarchies. `[Source]`

## 6. Rationale and user psychology
People prefer products that deliver maximum value for minimal cognitive effort. `[Source]` Reducing friction raises the perceived benefit-to-cost ratio and boosts users' self-efficacy (their belief that they can complete the task), which leads to more positive attitudes and more frequent engagement. `[Source]`

## 7. Anatomy and visual structure
- **Primary simplified action:** A single prominent control (such as one-click checkout or instant search) representing the reduced path. `[Source]` `[Inferred]`
- **Smart defaults / pre-selections:** Pre-filled or system-selected values derived from user context or peer patterns. `[Source]`
- **Secondary "Advanced" or "Customize" disclosure:** Optional link or drawer for users who want to override defaults later. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User arrives with a complex goal (such as finding relevant content, configuring a tool, or completing a purchase). `[Source]` `[Inferred]`
2. Interface presents a streamlined primary path with pre-applied defaults or curated recommendations. `[Source]`
3. User completes the core action in one or very few steps. `[Source]`
4. User optionally refines or customizes the result afterward. `[Source]`

## 9. Layout, spacing, and placement
- Place the simplified primary action above the fold with minimal surrounding clutter. `[Inferred]`
- Keep navigation wide and shallow (fewer nested levels) rather than deep and narrow. `[Source]`

## 10. Copy and microcopy guidelines
- Use plain, outcome-focused labels that describe the result rather than the underlying mechanics. `[Inferred]`
- Briefly explain why a default or recommendation was chosen when transparency builds trust. `[Inferred]`

## 11. Responsive and mobile adaptation
- Reduction is especially valuable on mobile, where screen space and typing effort are constrained; prioritize single-tap defaults and minimal form fields. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure simplified controls retain clear accessible names and that any hidden advanced options remain reachable via keyboard and screen readers. `[External standard]`

## 13. Edge cases and error handling
- Provide an obvious "Undo" or "Edit" path when system-selected defaults or automated choices do not match a user's intent. `[Inferred]`

## 14. Performance and loading behavior
- Pre-compute or cache smart defaults and recommendations so the simplified path feels instantaneous. `[Inferred]`

## 15. Analytics and instrumentation
- Track task completion rate, time-to-first-value, and how often users override default selections to validate whether your assumptions match real user needs. `[Inferred]`

## 16. Security and privacy considerations
- When using peer behavior or personal history to simplify choices, avoid exposing other users' private data or making invasive inferences without consent. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Removing essential safeguards (such as purchase confirmation or destructive-action warnings) in the name of one-click simplicity. `[Inferred]`
- Guessing user preferences poorly and locking them in with no way to customize later. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Identify the highest-friction steps in the current workflow and eliminate or defer non-essential choices. `[Source]` `[Inferred]`
- [ ] Supply sensible defaults based on user context or common peer choices. `[Source]`
- [ ] Flatten deep navigation menus into fewer, clearer levels. `[Source]`
- [ ] Keep an accessible path to advanced settings or post-action refinement. `[Source]` `[Inferred]`

## 19. Verification and testing criteria
- Measure whether users complete the core task faster and with fewer errors than in the unreduced flow. `[Inferred]`
- Confirm that users understand what happened when defaults were applied and can easily adjust them. `[Inferred]`

## 20. Examples and industry usage
- Amazon recommending books based on similar shoppers' behavior, and Google ranking web search results using backlink signals so users do not have to filter the web manually. `[Source]`

## 21. Related patterns
- [Good Defaults](gooddefaults.md)
- [Progressive Disclosure](progressivedisclosure.md)
- [Tunnelling](tunnelling.md)
- [Chunking](chunking.md)
### Suitable alternatives & selection trade-offs
- **[Sequencing](sequencing.md) / [Wizard](wizard.md):** Use Reduction to eliminate unnecessary steps completely; use Sequencing or Wizard only when inherent domain complexity cannot be removed and must be staged. `[Original recommendation]`

## 22. Ethical considerations
Reduction relies on designers making decisions on behalf of users. `[Source]` Ensure those defaults serve the user's best interest rather than quietly opting them into higher-priced tiers, data sharing, or recurring commitments. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Reduction (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- Amanda Shiga, *Persuasion and Information Architecture*
- B.J. Fogg, *Persuasive Technology: Using Computers to Change What We Think and Do*, Morgan Kaufmann, 2003
- Learning Loop, *Reduction* persuasive technique: https://learningloop.io/plays/psychology/reduction
