# Loss Aversion

## 1. Pattern identity
- **Name:** Loss Aversion `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Loss Aversion `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Loss-aversion `[Source]`
- **Source completeness:** complete (3 screenshots on the page) `[Source]`

## 2. Problem summary
Users are motivated roughly twice as strongly by avoiding a perceived loss as by acquiring an equivalent gain. `[Source]`

## 3. When to use
- Use when a decision can be framed as either avoiding a loss or acquiring a gain, especially to help users protect existing progress, data, or benefits. `[Source]` `[Inferred]`
- Use to encourage users to start with low upfront commitment (such as free trials) or to continue using a service where they have built meaningful value. `[Source]`

## 4. When not to use
- Do not use to manufacture fake countdowns, phantom inventory, or guilt-tripping cancellation flows. `[Inferred]`
- Do not rely on loss framing for routine, low-stakes interactions where constant urgency creates anxiety or banner blindness. `[Inferred]`

## 5. Solution overview
Frame key decision moments around what the user stands to lose relative to their current reference point, while applying Thaler's four value-function principles: segregate gains into smaller wins, integrate losses into a single transparent disclosure, pair small losses with larger gains, and keep small gains separate from large losses. `[Source]`

## 6. Rationale and user psychology
Under Kahneman and Tversky's Prospect Theory, the value function is steeper for losses than for gains relative to the user's reference point, with diminishing sensitivity as amounts grow larger. `[Source]` Consequently, people are risk-averse when facing sure gains and risk-seeking when trying to avoid losses, regardless of absolute wealth. `[Source]` Free trials and lazy registration work because users invest time and effort, shifting their reference point so that leaving feels like losing accumulated work. `[Source]`

## 7. Anatomy and visual structure
- **Reference-point indicator:** Shows what the user currently holds (saved work, trial benefits, or accumulated progress). `[Source]` `[Inferred]`
- **Loss-framed callout:** Clear statement of what disappears or degrades if action is not taken. `[Source]` `[Inferred]`
- **Segmented reward stream:** Multiple smaller positive milestones delivered separately rather than one bundled notification. `[Source]`

## 8. Interaction flow and state transitions
1. User establishes a reference point (e.g., starts a free trial, builds a draft, or earns benefits). `[Source]`
2. System surfaces small, distinct gains along the way to reinforce value. `[Source]`
3. When a transition or risk of loss approaches (trial end, unsaved exit, account deletion), the UI clearly summarizes what will be lost vs. retained. `[Source]` `[Inferred]`
4. User decides whether to preserve the current state or accept the change. `[Inferred]`

## 9. Layout, spacing, and placement
- Place loss-framed reminders directly at exit, cancellation, or confirmation moments where the user's reference point is top of mind. `[Inferred]`
- Present bundled costs or losses together in one clear summary rather than dripping out fees across multiple steps. `[Source]` `[Inferred]`

## 10. Copy and microcopy guidelines
- State concrete, truthful consequences (e.g., "Your 3 saved projects will be archived" rather than vague fear appeals). `[Inferred]`
- Deliver positive news as separate, specific wins; deliver unavoidable negative news transparently all at once. `[Source]`

## 11. Responsive and mobile adaptation
- Keep loss summaries concise on mobile viewports so users can read all consequences before tapping a primary confirmation button. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure warning banners and confirmation dialogs use `role="alertdialog"` or `aria-describedby` so assistive technologies announce what is at stake before confirmation. `[External standard]`

## 13. Edge cases and error handling
- **Service failures:** Replace faulty items or resolve errors immediately, as the emotional pain of a loss compounds over time. `[Source]`
- **Accidental exit:** Always warn before discarding unsaved user work and offer an auto-saved draft recovery path. `[Inferred]`

## 14. Performance and loading behavior
- Load user-owned state (saved items, trial days remaining) before rendering cancellation or exit dialogs so loss summaries are accurate. `[Inferred]`

## 15. Analytics and instrumentation
- Track trial-to-paid conversion alongside involuntary churn, chargebacks, and cancellation-flow abandonment to ensure loss framing does not cause regret-driven backlash. `[Inferred]`

## 16. Security and privacy considerations
- Never threaten permanent deletion of user data as a pressure tactic when legal retention or export options exist; always provide a clean data export before account closure. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Drip-pricing (splitting losses/fees across checkout steps instead of integrating them upfront, which violates Thaler's principle of integrating losses). `[Source]` `[Inferred]`
- Using guilt-inducing confirmshaming copy in opt-out dialogs. `[Inferred]`

## 18. Implementation checklist
- [ ] Deliver positive milestones as separate, recognizable wins. `[Source]`
- [ ] Disclose all costs or losses together in one clear summary. `[Source]`
- [ ] Frame genuine risks (unsaved work, expiring access) factually without exaggeration. `[Inferred]`
- [ ] Provide a clear path to export data or undo destructive actions. `[Inferred]`

## 19. Verification and testing criteria
- Verify that users in exit or trial-end flows can accurately identify what they keep, what they lose, and how to cancel. `[Inferred]`
- Verify all confirmation dialogs meet keyboard focus-trap and `aria-describedby` requirements. `[External standard]`

## 20. Examples and industry usage
- The source illustrates Kahneman and Tversky's value function graph, discounts, free trials, and [Lazy Registration](lazyregistration.md) (plus 3 screenshots on the page). `[Source]`

## 21. Related patterns
- [Status-Quo Bias](statusquo-bias.md) (sticking with the current baseline to avoid perceived loss) `[Source]`
- [Endowment Effect](endowment-effect.md) (valuing owned items higher due to loss aversion) `[Source]`
- [Sunk Cost Effect](sunk-cost-effect.md) (continuing to avoid losing prior investment) `[Source]`
- [Framing](framing.md) (presenting identical outcomes as gains vs. losses) `[Source]`
- [Lazy Registration](lazyregistration.md) (letting users invest effort before asking for signup) `[Source]`

## 22. Ethical considerations
- **Dark pattern risk:** Exploiting loss aversion in cancellation flows (obstruction, confirmshaming, hidden cancel buttons) or via fake urgency timers is a recognized dark pattern. `[Inferred]`
- **Informed consent:** Delayed-payment trials must clearly state renewal dates, amounts, and one-click cancellation before billing begins. `[External standard]`
- **Helpful vs. manipulative nudging:** Helpful nudging reminds users of real, user-created value (e.g., unsaved drafts or expiring credits); manipulative nudging invents artificial losses or shames users for opting out. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Loss-aversion `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Kahneman & Tversky (2000), Choices, Values, and Frames; Thaler (1999), Mental Accounting Matters; Bowman (Understanding persuasion); Decision Lab (Loss Aversion); Learning Loop (Loss Aversion). `[Source]`
