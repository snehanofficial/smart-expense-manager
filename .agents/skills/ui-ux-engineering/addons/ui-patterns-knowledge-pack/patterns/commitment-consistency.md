# Commitment & Consistency

## 1. Pattern identity

- **Name:** Commitment & Consistency `[Source]`
- **Also known as:** Foot-in-the-Door Technique `[Inferred]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Social `[Source]`
- **Subcategory:** Social biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Commitment-consistency `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users strive to act in ways that stay consistent with their prior statements, choices, and public commitments, especially when those commitments are active and voluntary. `[Source]`

## 3. When to use

- Use when upfront full commitment is unlikely, so breaking a process into small, voluntary, sequential steps helps users build momentum. `[Source]`
- Use when helping users follow through on self-chosen goals (such as learning schedules, savings plans, or health habits) via written or public pledges. `[Source]`
- Use during onboarding to invite small, meaningful choices that personalize the experience and encourage continued engagement. `[Source]`

## 4. When not to use

- Do not use hidden, pre-checked, or involuntary "commitments" (such as pre-ticked recurring billing or forced opt-ins) to trap users. `[Inferred]`
- Do not use escalating foot-in-the-door tactics to steer users into purchases or commitments that harm their interests. `[Inferred]`
- Do not assume agreement to a trivial step implies consent to a major unrelated obligation. `[Source]`

## 5. Solution mechanics

1. **Start with a small, relevant step:** Invite a low-friction, genuinely voluntary micro-commitment (such as choosing a goal or opting into a helpful update). `[Source]`
2. **Break large asks into sequential steps:** Structure multi-part flows (like donations or setup) so users confirm intent early and progress through manageable stages. `[Source]`
3. **Make commitments active and explicit:** Use affirmative, user-initiated actions (unchecked-by-default checkboxes, written goal statements) rather than passive defaults. `[Source]`
4. **Support follow-through:** Remind users constructively of goals they set for themselves and celebrate small wins along the way. `[Source]`

## 6. Rationale and user psychology

People value appearing consistent, reliable, and rational both to themselves and to others. `[Source]` Consistent behavior also reduces cognitive load compared to re-evaluating every decision from scratch. `[Source]` Research on the foot-in-the-door technique (Freedman & Fraser, 1966) and cognitive dissonance (Festinger, 1957) shows that voluntary, active, and especially written or public commitments reshape self-perception and increase follow-through on related future actions. `[Source]`

## 7. Interaction states and lifecycle

- **Micro-commitment:** User voluntarily selects a goal, preference, or small initial step. `[Source]`
- **Affirmation / Record:** Interface acknowledges the commitment clearly (e.g., saved goal or step summary). `[Inferred]`
- **Momentum / Follow-up:** Subsequent steps or reminders reference the user's own stated preference. `[Source]`
- **Revision / Exit:** User can modify or cancel their commitment cleanly if priorities change. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Place initial small-step choices cleanly at the start of a multi-step flow with clear progress indicators. `[Source]`
- Never pre-check commitment checkboxes or disguise binding agreements as casual affirmations. `[Inferred]`

## 9. Copy and microcopy guidance

- Use positive, clear, user-owned phrasing (e.g., "Yes, set my weekly reading goal") rather than manipulative or guilt-inducing language. `[Source]`
- State plainly what each step commits the user to, and separate optional preferences from required terms. `[Inferred]`

## 10. Validation, feedback, and error recovery

- Allow users to edit, pause, or withdraw from prior commitments (such as newsletter opt-ins, pledges, or recurring plans) as easily as they joined. `[Inferred]`

## 11. Keyboard and focus behavior

- Ensure commitment checkboxes, multi-step navigation, and goal-editing controls are keyboard-operable with visible focus rings. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 3.3.2 (Labels or Instructions):** Clearly label checkboxes and step commitments so screen-reader users know exact consequences before activating them. `[External standard]`
- **WCAG 2.2 SC 3.3.4 (Error Prevention):** Provide review and confirmation before finalizing financial or legal commitments. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Keep multi-step commitment flows short on mobile and ensure checkboxes and step buttons meet at least 24x24 CSS px (prefer 44x44 CSS px) targets. `[External standard]`

## 14. Performance and perceived latency

- Save multi-step progress incrementally so users do not lose prior steps if a connection drops mid-flow. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Keep written goals or pledges private by default unless the user explicitly chooses to share them publicly. `[Inferred]`
- Record explicit consent timestamps for any marketing or legal opt-ins rather than inferring consent from unrelated steps. `[External standard]`

## 16. Edge cases and failure modes

- **Escalation fatigue:** Chaining too many micro-asks in a row feels manipulative and causes drop-off. `[Inferred]`
- **Irrational lock-in:** Users may stick with an outdated goal or plan out of consistency bias even when it no longer serves them; provide easy recalibration. `[Source]`

## 17. Anti-patterns and common mistakes

- Pre-checking consent or commitment boxes. `[Inferred]`
- Bait-and-switch escalation: getting a user to click "Yes, I want to save money" and immediately trapping them in a paid subscription. `[Inferred]`
- Making public sharing of commitments mandatory. `[Inferred]`

## 18. Implementation notes for agents

- Ensure all commitment checkboxes start unchecked and require explicit user action. `[Inferred]`
- Persist step progress cleanly in sequential flows ([Wizard](wizard.md) / [Tunnelling](tunnelling.md)) and provide a visible "Skip" or "Change later" option. `[Inferred]`
- Pair ethically with [Cognitive Dissonance](cognitive-dissonance.md) and [Positive Mimicry](positive-mimicry.md) only when aligned with user-chosen goals. `[Source]`

## 19. Verification and test checklist

- Verify commitment checkboxes are unchecked by default and clearly labeled. `[External standard]`
- Verify users can modify, pause, or cancel commitments without friction. `[Inferred]`
- Verify sequential flows clearly distinguish informational steps from binding financial/legal commitments. `[External standard]`

## 20. Source examples and evidence

- Source page notes 4 screenshots on the page. `[Source]`
- Source cites ConversionVoodoo's commitment checkbox test (+11% conversion), the Obama campaign's sequential donation flow (+5% conversion), and Freedman & Fraser's (1966) foot-in-the-door research. `[Source]`

## 21. Related patterns

- [Cognitive Dissonance](cognitive-dissonance.md): inconsistency between words and actions creates tension. `[Source]`
- [Authority Bias](authority.md): expert endorsement can initiate lasting user commitments. `[Source]`
- [Positive Mimicry](positive-mimicry.md): mirroring initial user commitments reinforces follow-through. `[Source]`
- [Retaliation](revenge.md): public stances tend to harden over time. `[Source]`
- [Tunnelling](tunnelling.md) / [Wizard](wizard.md): sequential step structures. `[Inferred]`

## 22. Ethical considerations

- **Voluntary vs. coerced consistency:** Commitments must be genuinely voluntary, active, and informed; never use pre-ticked boxes or deceptive micro-steps to lock users in. `[Source]`
- **Foot-in-the-door abuse:** Do not exploit small benign agreements to pressure users into costly or unwanted obligations. `[Inferred]`
- **Right to change mind:** Always make opting out or revising a commitment as straightforward as making it. `[Inferred]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Commitment-consistency `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: ConversionVoodoo (2010); Kyle Rush Obama campaign A/B testing; Therese Fessenden (NN/g) "The Principle of Commitment and Behavioral Consistency"; Freedman & Fraser (1966); Cialdini (2001); Kiesler (1971); Festinger (1957); Thaler & Sunstein (2008); Learning Loop *Commitment & Consistency* (`https://learningloop.io/plays/psychology/commitment-&-consistency`). `[Source]`
