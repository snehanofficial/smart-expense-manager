# Need for Closure

## 1. Pattern identity
- **Name:** Need for Closure `[Source]`
- **Also known as:** Need for Cognitive Closure, Need for Certainty `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Other cognitive biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Need-for-closure `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
Users experience tension from ambiguity or unfinished tasks and seek a clear, definite sense of completion and certainty. `[Source]`

## 3. When to use
- Use to motivate users through multi-step tasks by surfacing subtle completion cues and achievable small wins. `[Source]`
- Use when users face uncertainty or open-ended workflows and need a clear, predictable path to a finished state. `[Source]`

## 4. When not to use
- Do not use when the target task is inherently tedious, long-running, or cannot be broken into small, achievable successes. `[Source]`
- Do not force premature closure on complex decisions where users need time to explore alternatives carefully. `[Source]` `[Inferred]`

## 5. Solution overview
Reduce ambiguity by showing what remains unfinished, breaking work into small achievable milestones, and providing an effortless, obvious path to reach a state of completion. `[Source]`

## 6. Rationale and user psychology
Unresolved ambiguity creates frustration, whereas reaching closure brings satisfaction and removes psychological tension. `[Source]` People vary in their need for closure: high-need users prefer order and predictability, rely on early cues, and lose motivation quickly if no clear path to an answer appears; low-need users tolerate ambiguity longer. `[Source]` Too many choices stall closure and reduce conversion. `[Source]`

## 7. Anatomy and visual structure
- **Unfinished indicator:** Subtle cue highlighting remaining items or open questions. `[Source]`
- **Stepwise path:** Clear, bounded sequence of small actions leading to a definite end state. `[Source]`
- **Closure confirmation:** Distinct "Done" or "Complete" state that resolves the open loop. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User encounters a bounded task or open question with visible remaining work. `[Source]`
2. System presents a clear, low-friction next action toward completion. `[Source]`
3. User completes small milestones, experiencing progressive reduction of ambiguity. `[Source]`
4. System confirms full completion, delivering cognitive closure and satisfaction. `[Source]`

## 9. Layout, spacing, and placement
- Place completion cues and next-step actions in predictable locations so users never wonder whether a task is finished. `[Source]` `[Inferred]`

## 10. Copy and microcopy guidelines
- Use decisive, reassuring confirmation copy ("All set", "Saved and published", "2 steps left") to eliminate doubt. `[Inferred]`

## 11. Responsive and mobile adaptation
- Keep step indicators and completion confirmations visible without scrolling on mobile screens. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Announce state transitions to "complete" via `aria-live="polite"` or explicit confirmation headings so screen reader users also experience clear closure. `[External standard]`

## 13. Edge cases and error handling
- **Ambiguous saving:** Never leave users wondering if an auto-save or form submission succeeded; show explicit "Saved" vs. "Saving..." vs. "Failed" states. `[Inferred]`

## 14. Performance and loading behavior
- Resolve loading and submission states promptly with clear progress feedback so high-need-for-closure users do not abandon the flow. `[Source]` `[Inferred]`

## 15. Analytics and instrumentation
- Track abandonment at ambiguous or unconfirmed steps and measure completion uplift after adding explicit closure states. `[Inferred]`

## 16. Security and privacy considerations
- Confirm clearly when sensitive actions (like logout, data deletion, or permission revocation) are completely finished. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Leaving users in limbo after an action (no confirmation screen, no clear "done" state). `[Source]` `[Inferred]`
- Applying completion nudges to endless, uncompletable tasks, which causes frustration. `[Source]`

## 18. Implementation checklist
- [ ] Break complex workflows into small, achievable milestones. `[Source]`
- [ ] Highlight unfinished items with an effortless path to resolve them. `[Source]`
- [ ] Provide an unmistakable completion/confirmation state. `[Source]` `[Inferred]`

## 19. Verification and testing criteria
- Verify that users can tell at a glance whether a workflow is in progress, paused, or fully complete. `[Inferred]`

## 20. Examples and industry usage
- The source cites Gestalt psychology (Barlow, 1981), Kruglanski & Fishman (2009) on individual differences in need for cognitive closure, and Wikipedia. `[Source]`

## 21. Related patterns
- [Set Completion](set-completion.md) (completing grouped sets of items) `[Source]` `[Inferred]`
- [Choice Closure](choice-closure.md) (reaching finality after making a selection) `[Inferred]`
- [Zeigarnik Effect](zeigarnik-effect.md) (memory and tension for incomplete tasks) `[Inferred]`
- [Success State](successstate.md) (UI confirmation of task completion) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Manufacturing fake "incomplete" warnings (e.g., permanent notification dots or "Your account is at risk" alerts for optional upsells) exploits closure anxiety. `[Inferred]`
- **Informed consent:** Do not pressure high-need-for-closure users into rushing past important terms by hiding details behind artificial deadlines. `[Inferred]`
- **Helpful vs. manipulative nudging:** Helpful nudging removes ambiguity and gives users clear, reassuring confirmation; manipulative nudging creates artificial tension to force hasty clicks. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Need-for-closure `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Wikipedia (Need for Closure); Barlow (1981); Ghate (Design with the Principle of Cognitive Closure); Kruglanski & Fishman (2009); Learning Loop (Need for Closure). `[Source]`
