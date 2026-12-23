# Peak-end rule

## 1. Pattern identity
- **Name:** Peak-end rule `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Other cognitive biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Peakend-rule `[Source]`
- **Source completeness:** complete (2 screenshots on the page) `[Source]`

## 2. Problem summary
Users judge and remember an experience primarily by its most emotionally intense moment (the peak) and how it concluded (the end), largely ignoring its total duration or average quality. `[Source]`

## 3. When to use
- Use to focus design effort on the highest-impact "moments of truth" and final touchpoints (e.g., checkout confirmation, task completion, or post-purchase follow-up). `[Source]`
- Use to offset unavoidable friction earlier in a flow by ending on a clear, helpful, or rewarding note. `[Source]`

## 4. When not to use
- Do not use a polished ending to excuse or hide severe, harmful failures earlier in the journey. `[Inferred]`
- Do not inject artificial delays or forced "celebration" modals that block users who want to move on quickly. `[Inferred]`

## 5. Solution overview
Map user emotions across the journey to identify real peaks and endings, eliminate negative peaks, elevate positive "moments of truth," and deliberately design a satisfying, reassuring conclusion (or proactive follow-up). `[Source]`

## 6. Rationale and user psychology
Coined by Daniel Kahneman, the peak-end rule reflects two memory biases: intense emotional events are encoded more vividly than neutral ones, and recency bias makes the final moments disproportionately memorable. `[Source]` Even a longer uncomfortable episode is remembered more favorably than a shorter one if it ends with diminished discomfort. `[Source]`

## 7. Anatomy and visual structure
- **Positive peak moment:** A memorable success, delighter, or smooth resolution at a critical moment of truth. `[Source]`
- **Intentional end state:** A clear, branded, reassuring confirmation screen, summary, or post-action follow-up. `[Source]`

## 8. Interaction flow and state transitions
1. User progresses through a workflow (which may include routine or effortful middle steps). `[Source]` `[Inferred]`
2. System delivers a standout positive peak at a key milestone (e.g., effortless completion or helpful insight). `[Source]`
3. System concludes the session with a warm, clear ending (confirmation, next-step clarity, or proactive care). `[Source]`

## 9. Layout, spacing, and placement
- Give confirmation screens, empty/completion states, and final summaries the same design care as landing pages. `[Inferred]`

## 10. Copy and microcopy guidelines
- Make final confirmations warm, specific, and reassuring (what just happened, what happens next, and how to get help if needed). `[Inferred]`

## 11. Responsive and mobile adaptation
- Ensure final confirmation screens and celebration states fit cleanly on mobile without hiding receipt/next-step details. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Respect `prefers-reduced-motion` on celebratory animations (e.g., confetti) and ensure focus lands cleanly on the completion heading or next action. `[External standard]`

## 13. Edge cases and error handling
- **Early exit / errors:** If a user drops out due to an error, that error becomes both the peak and the end; provide immediate recovery or human support so the session does not end in frustration. `[Source]` `[Inferred]`

## 14. Performance and loading behavior
- Ensure final submission and confirmation screens render crisply without awkward hangs at the finish line. `[Inferred]`

## 15. Analytics and instrumentation
- Collect micro-feedback or CSAT at the end of key flows and correlate with step-level friction logs to find hidden negative peaks. `[Inferred]`

## 16. Security and privacy considerations
- On final confirmation screens, avoid exposing sensitive payment or personal identifiers if someone may be viewing the screen over the user's shoulder. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Ending a smooth workflow with a jarring upsell, forced survey modal, or generic "Transaction complete" dead end. `[Inferred]`
- Ignoring the cancellation or offboarding experience (a negative end ruins years of goodwill). `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Map the user journey to locate emotional peaks and all end points (obvious and subtle). `[Source]`
- [ ] Fix negative peaks and elevate key moments of truth. `[Source]`
- [ ] Design clear, reassuring, branded end states and proactive follow-ups. `[Source]`

## 19. Verification and testing criteria
- Verify that key workflows end with clear confirmation, next steps, and zero dead ends. `[Inferred]`
- Verify reduced-motion support on any peak/end animations. `[External standard]`

## 20. Examples and industry usage
- The source cites Kahneman (1999) on hedonic psychology and pain-duration experiments, plus order fulfillment, registration confirmation, and 30-minute coaching follow-ups (with 2 screenshots on the page). `[Source]`

## 21. Related patterns
- [Serial Positioning Effect](serial-positioning-effect.md) (primacy and recency memory biases) `[Source]`
- [Negativity bias](negativity-bias.md) (why negative peaks are especially damaging) `[Inferred]`
- [Delighters](delighters.md) (creating memorable positive peaks) `[Inferred]`
- [Success State](successstate.md) (designing satisfying completion screens) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Using a pleasant ending or distraction to mask hidden recurring charges or unfair terms is deceptive. `[Inferred]`
- **Informed consent:** Even at a celebratory end state, receipts, renewal terms, and cancellation links must remain clear and accessible. `[Inferred]`
- **Helpful vs. manipulative nudging:** Helpful nudging invests in genuinely helpful moments of truth and respectful endings (including offboarding); manipulative nudging glosses over broken promises with superficial polish. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Peakend-rule `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Kahneman (1999); Ness (Peak-end rule); Coglode (Peak-end rule); Wikipedia (Peak-end rule); Dutta, Kanungo, & Freibergs (1972); Ochsner (2000); Morewedge, Gilbert, & Wilson (2005); Morewedge (2013); Garbinsky, Morewedge, & Shiv (2014); Learning Loop (Peak-end Rule). `[Source]`
