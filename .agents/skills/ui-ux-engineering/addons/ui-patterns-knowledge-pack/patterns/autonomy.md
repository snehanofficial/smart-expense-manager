# Autonomy

## 1. Pattern identity

- **Name:** Autonomy `[Source]`
- **Also known as:** Autonomy Bias, User Control and Freedom `[Source]` `[Inferred]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Social `[Source]`
- **Subcategory:** Social biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/autonomy `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users strive to feel in control of their choices and environment; when trapped in rigid or opaque flows, they experience stress and abandon the task. `[Source]`

## 3. When to use

- Use across all user journeys to increase satisfaction, reduce anxiety, and prevent mid-flow abandonment. `[Source]`
- Use whenever guiding users through multi-step workflows ([Tunnelling](tunnelling.md), onboarding, checkout) so they still feel free to explore, undo, or exit. `[Source]`
- Use when offering customization, shortcuts, and meaningful choices that align with users' own priorities. `[Source]`

## 4. When not to use

- Do not remove essential safety confirmations on irreversible, high-risk actions (such as deleting production data or wiring funds) in the name of speed. `[Inferred]`
- Do not confuse autonomy with choice overload; offering dozens of unguided options without sensible defaults creates paralysis. `[Inferred]`

## 5. Solution mechanics

1. **Speed up interactions:** Provide instant feedback, split complex tasks cleanly, and remove unnecessary friction so users feel responsive control. `[Source]`
2. **Allow meaningful customization:** Let users tailor their environment (themes, shortcuts, favorites, notification preferences) to fit their workflow. `[Source]`
3. **Provide clear meaning and agency:** Explain why actions matter and let users choose paths aligned with their own values and goals. `[Source]`
4. **Always provide an emergency exit:** Give users obvious Cancel, Back, Skip, Undo, and Redo controls so mistakes or second thoughts never trap them. `[Source]`

## 6. Rationale and user psychology

In Deci and Ryan's Self-Determination Theory, autonomy (alongside competence and relatedness) is one of three core intrinsic human motivators. `[Source]` Feeling in control increases perceived certainty, lowers stress, and improves well-being. `[Source]` In UX practice, Jakob Nielsen's usability heuristic "User control and freedom" directly echoes this need by requiring clear emergency exits and undo support. `[Source]`

## 7. Interaction states and lifecycle

- **Entry / Choice:** User sees clear options and understands they can proceed, customize, or skip. `[Source]`
- **Active control:** Interface responds immediately to inputs and preserves user-selected preferences. `[Source]`
- **Reversal / Exit:** User can pause, go back, undo an action, or leave a flow cleanly at any step. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Keep Back, Cancel, Skip, and Close controls visible and consistently placed rather than hiding them in low-contrast text. `[Inferred]`
- Provide clear progress indicators in multi-step flows so users always know where they are and how to step back. `[Inferred]`

## 9. Copy and microcopy guidance

- Use neutral, respectful labels ("Skip for now", "Cancel", "Go back") without guilt-tripping or confirmshaming. `[Inferred]`
- Explain choices plainly so users know what each option changes before they commit. `[Inferred]`

## 10. Validation, feedback, and error recovery

- Support [Undo](undo.md) and Redo for edits, moves, and deletions wherever feasible. `[Source]`
- Preserve form inputs when a user navigates back or encounters a validation error instead of wiping their work. `[Inferred]`

## 11. Keyboard and focus behavior

- Ensure Escape reliably closes modals/drawers, Back/Cancel buttons are reachable via Tab, and keyboard shortcuts can be customized or disabled. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 2.1.4 (Character Key Shortcuts):** If single-key shortcuts are offered, allow users to turn them off or remap them. `[External standard]`
- **WCAG 2.2 SC 2.2.1 (Timing Adjustable):** Allow users to turn off, adjust, or extend time limits so they are never rushed out of control. `[External standard]`
- **WCAG 2.2 SC 3.3.4 (Error Prevention):** Support reversible actions or explicit review/confirmation for legal, financial, or data-deleting steps. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure Back, Close, and Undo toast actions are easy to tap (at least 24x24 CSS px, prefer 44x44 CSS px) and remain reachable on small screens. `[External standard]`

## 14. Performance and perceived latency

- Give immediate visual feedback (optimistic updates, pressed states, instant transitions) so the interface feels directly responsive to user agency. `[Source]`

## 15. Security, privacy, and abuse considerations

- Give users clear, granular control over privacy, tracking, notifications, and account deletion without forcing support tickets or dark-pattern mazes. `[Inferred]`

## 16. Edge cases and failure modes

- **Roach motel flows:** Easy to sign up or opt in, nearly impossible to cancel or opt out. `[Inferred]`
- **Lost state on Back:** Clicking "Back" in a wizard clears entered data, punishing the user for exploring. `[Inferred]`
- **Choice overload:** Too many unstructured customization toggles overwhelm instead of empowering. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Forced tunnels with no "Skip", "Back", or "Cancel" exit. `[Source]`
- Pre-selected defaults or hidden auto-renewals that override user intent. `[Inferred]`
- Confirmshaming dismiss buttons ("No thanks, I prefer staying unproductive"). `[Inferred]`

## 18. Implementation notes for agents

- Pair every modal, wizard, and onboarding tour with an explicit Escape/Close/Skip path. `[Source]`
- Implement non-destructive undo stacks or soft-delete grace periods for user-initiated deletions. `[Source]`
- Combine with [Good Defaults](gooddefaults.md) so users get helpful starting points while retaining full override control. `[Inferred]`

## 19. Verification and test checklist

- Verify every multi-step flow has a working Back, Skip, or Cancel exit that preserves state safely. `[Source]`
- Verify destructive or consequential actions support Undo or explicit confirmation. `[Source]`
- Verify cancellation and opt-out flows are as direct and accessible as sign-up flows. `[Inferred]`
- Verify Escape closes overlays and single-key shortcuts can be disabled/remapped. `[External standard]`

## 20. Source examples and evidence

- Source page notes 0 screenshots on the page. `[Source]`
- Source cites Deci & Ryan's Self-Determination Theory (autonomy, competence, relatedness) and Jakob Nielsen's "User control and freedom" heuristic. `[Source]`

## 21. Related patterns

- [Undo](undo.md): essential mechanism for user control and error recovery. `[Source]`
- [Tunnelling](tunnelling.md): guided flows that must still preserve emergency exits. `[Source]`
- [Self-Expression](self-expression.md): customization supports personal agency and identity. `[Inferred]`
- [Good Defaults](gooddefaults.md): sensible defaults paired with easy user override. `[Inferred]`

## 22. Ethical considerations

- **Roach motels and trapped flows:** Never trap users in subscriptions, forced onboarding, or deceptive tunnels without clear exits. `[Source]`
- **Manipulative defaults:** Do not use pre-checked boxes, hidden toggles, or confusing double negatives to subvert user intent. `[Inferred]`
- **Respecting agency:** Persuasive design should inform and empower user choice, never coerce or trick users into surrendering control. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/autonomy `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Kohler (NN/g) *Self-Determination Theory: Users Want Autonomy, Relatedness, and Competency*; Wikipedia *Self-determination theory*; Learning Loop *Autonomy Bias* (`https://learningloop.io/plays/psychology/autonomy-bias`) and *Self-Determination Theory* (`https://learningloop.io/glossary/self-determination-theory-sdt`). `[Source]`
