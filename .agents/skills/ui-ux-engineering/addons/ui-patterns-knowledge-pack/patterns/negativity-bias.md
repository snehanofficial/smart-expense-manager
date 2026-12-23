# Negativity bias

## 1. Pattern identity
- **Name:** Negativity bias `[Source]`
- **Also known as:** Negativity Effect `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Loss Aversion `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Negativity-bias `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
Users pay disproportionately more attention to, and weigh more heavily, negative information, errors, and bad experiences than positive ones of equal intensity. `[Source]`

## 3. When to use
- Use to audit and smooth out high-friction moments in the user journey before confusion or errors damage trust. `[Source]`
- Use to design error states, alerts, and critical feedback so negative moments are resolved quickly and do not overshadow positive progress. `[Source]`

## 4. When not to use
- Do not use negative or alarmist messaging to manipulate users into clicking or upgrading. `[Inferred]`
- Do not suppress genuine error messages or critical warnings just to keep the UI looking positive. `[Inferred]`

## 5. Solution overview
Audit which negative messages are truly necessary, separate positive news from negative feedback so bad news does not eclipse good news, consolidate unavoidable negative notices, and pair every negative message with an immediate, low-effort fix. `[Source]`

## 6. Rationale and user psychology
As Baumeister et al. summarized, "bad is stronger than good": unpleasant events, negative feedback, and social friction have a stronger, longer-lasting psychological impact than neutral or positive equivalents. `[Source]` While loss aversion applies to perceived value, negativity bias applies to negative information itself, meaning a few bad interactions can undo an otherwise strong reputation. `[Source]`

## 7. Anatomy and visual structure
- **Error / warning message:** Clear, scannable explanation of what went wrong. `[Source]` `[Inferred]`
- **Immediate recovery action:** A direct button or link (e.g., "Retry", "Undo", "Fix field") right next to the negative feedback. `[Source]`
- **Journey touchpoint map (design artifact):** Identifies emotional dips where confusion or failure occurs. `[Source]`

## 8. Interaction flow and state transitions
1. System detects an error, limitation, or negative state. `[Inferred]`
2. If non-critical, system avoids interrupting positive flow; if critical, system consolidates the issue clearly. `[Source]`
3. System pairs the negative message with an immediate one-click recovery path. `[Source]`
4. User resolves the issue quickly, turning a negative moment into a positive recovery experience. `[Source]`

## 9. Layout, spacing, and placement
- Place inline error messages directly beside the affected control with the recovery action immediately reachable. `[Inferred]`
- Keep positive milestone celebrations separate from warnings or billing notices so positive news is not diluted. `[Source]`

## 10. Copy and microcopy guidelines
- Use calm, constructive, blame-free language when reporting errors (explain what happened and how to fix it). `[Inferred]`
- Avoid stacking multiple separate error banners when one consolidated summary is clearer. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Ensure error summaries and recovery buttons remain visible above the keyboard on mobile forms. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Announce dynamic error messages via `aria-live="polite"` or `role="alert"` and move or link focus to the actionable fix. `[External standard]`

## 13. Edge cases and error handling
- **Repeated failures:** Escalate gracefully to human support or an offline fallback instead of repeating the same generic error banner. `[Inferred]`

## 14. Performance and loading behavior
- Validate inputs and surface recoverable issues early (e.g., inline validation) rather than failing after a long submission. `[Inferred]`

## 15. Analytics and instrumentation
- Track error frequency, time-to-recovery, and post-error drop-off across key user journeys to pinpoint reputation-damaging friction. `[Source]` `[Inferred]`

## 16. Security and privacy considerations
- Keep error messages informative enough to help the user recover without leaking internal stack traces or sensitive account details. `[External standard]`

## 17. Anti-patterns and common mistakes
- Mixing a promotional or celebratory message with a negative warning in the same banner, causing the negative note to dominate. `[Source]`
- Showing dead-end error dialogs ("Something went wrong") with no recovery action. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Map the user journey to identify and fix high-friction negative moments early. `[Source]`
- [ ] Separate positive feedback from negative notices. `[Source]`
- [ ] Pair every unavoidable error or warning with an immediate recovery action. `[Source]`
- [ ] Use calm, blame-free, accessible error messaging. `[Inferred]` `[External standard]`

## 19. Verification and testing criteria
- Verify that every error state provides a clear explanation and a working recovery path. `[Source]` `[Inferred]`
- Verify screen readers announce error states and recovery controls cleanly. `[External standard]`

## 20. Examples and industry usage
- The source cites psychological research (Baumeister et al., 2001; Rozin & Royzman, 2001), political smear campaigns outpulling positive ones, and customer journey mapping to prevent bad experiences. `[Source]`

## 21. Related patterns
- [Loss Aversion](loss-aversion.md) (closely related asymmetry for value rather than information) `[Source]`
- [Framing](framing.md) (how positive vs. negative presentation shapes judgment) `[Source]` `[Inferred]`
- [Peak-End Rule](peakend-rule.md) (how intense negative moments disproportionately shape overall memory) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Deliberately amplifying negative framing, fear, or outrage to drive engagement (e.g., doomscrolling feeds or scareware alerts) exploits negativity bias at the user's expense. `[Inferred]`
- **Informed consent:** Critical risks must be communicated clearly, without sensationalizing minor issues to force upgrades. `[Inferred]`
- **Helpful vs. manipulative nudging:** Helpful nudging anticipates and resolves negative friction quickly; manipulative nudging weaponizes anxiety or outrage to capture attention or force compliance. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Negativity-bias `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Wikipedia (Negativity bias); Psychology Today (Our brain's negative bias); The Decision Lab (Negativity Bias); Baumeister et al. (2001); Rozin & Royzman (2001); Festinger, Schacter & Back (1950); Learning Loop (Negativity Bias). `[Source]`
