# Scarcity

## 1. Pattern identity
- **Name:** Scarcity `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Scarcity `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Scarcity `[Source]`
- **Source completeness:** complete (7 screenshots on the page) `[Source]`

## 2. Problem summary
Users perceive items, access, or information as significantly more desirable and valuable when availability is limited or shrinking. `[Source]`

## 3. When to use
- Use when genuine supply, capacity, or access limits exist (e.g., limited event seats, real-time inventory, or staged beta rollouts) so users can plan accordingly. `[Source]` `[Inferred]`
- Use to convey exclusivity or encourage timely action when an opportunity is genuinely finite. `[Source]`

## 4. When not to use
- Do not fabricate fake low-stock warnings ("Only 2 left!" when inventory is unlimited), phantom viewer counts, or perpetually resetting scarcity banners. `[Inferred]`
- Do not use high-pressure scarcity on complex, high-stakes commitments (financial, medical, or long-term contracts) where users need time to deliberate. `[Inferred]`

## 5. Solution overview
Communicate genuine limits in quantity (stock scarcity), time (time-based scarcity), or exclusivity (restricted access/invites) clearly and accurately, highlighting what makes the offering unique and what the user misses if availability runs out. `[Source]` `[Inferred]`

## 6. Rationale and user psychology
As Robert Cialdini explains, scarcity works for two reasons: people use availability as a shortcut for quality, and losing freedom of choice triggers psychological reactance, making the restricted item seem more desirable. `[Source]` Newly created scarcity and scarcity driven by social competition (high demand) are especially strong, closely tied to [Loss Aversion](loss-aversion.md). `[Source]`

## 7. Anatomy and visual structure
- **Availability indicator:** Real-time stock count, remaining seats, or invite quota. `[Source]` `[Inferred]`
- **Demand / exclusivity cue:** Optional indicator of genuine demand or invite-only status. `[Source]`
- **Primary action:** Clear button to claim, reserve, or purchase while available. `[Inferred]`

## 8. Interaction flow and state transitions
1. System checks real-time inventory, capacity, or invite quota. `[Inferred]`
2. If supply is genuinely limited below a threshold, UI displays the accurate remaining count or access status. `[Source]` `[Inferred]`
3. User acts promptly to secure the item before it becomes unavailable. `[Source]`
4. Once exhausted, UI transitions cleanly to "Sold out" or "Waitlist" rather than staying stuck on "1 left." `[Inferred]`

## 9. Layout, spacing, and placement
- Place genuine stock or seat indicators directly near the item price and primary CTA so users have accurate availability before committing. `[Inferred]`

## 10. Copy and microcopy guidelines
- Be factual and specific ("3 seats remaining for May 12" or "Invite-only beta: 2 invites left") rather than vague hype ("Selling fast!"). `[Inferred]`

## 11. Responsive and mobile adaptation
- Keep availability badges compact and legible on mobile product cards without overlapping product imagery or prices. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Avoid rapidly flashing or distracting urgency badges; expose stock status as clear text for screen readers (`aria-live="polite"` only when stock changes during active checkout). `[External standard]`

## 13. Edge cases and error handling
- **Race condition at checkout:** If the last item sells out while a user is checking out, notify them immediately, release any hold cleanly, and offer a waitlist or back-in-stock alert. `[Inferred]`

## 14. Performance and loading behavior
- Fetch real-time stock counts dynamically or revalidate on cart entry so stale cached counts do not mislead users. `[Inferred]`

## 15. Analytics and instrumentation
- Monitor conversion alongside return rates, buyer's remorse cancellations, and customer trust surveys to ensure scarcity is not eroding brand credibility. `[Inferred]`

## 16. Security and privacy considerations
- Never fabricate "X people are viewing this right now" counters from random numbers; any demand indicator must reflect real aggregated data without exposing individual users. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Fake scarcity ("Only 1 left" on digital downloads or unlimited stock), which is illegal in many jurisdictions and destroys trust. `[Inferred]`
- Pushing users into rushed, uninformed purchases on complex products where they need comparison time. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Connect all stock, seat, and invite indicators to real backend inventory. `[Inferred]`
- [ ] Transition cleanly to "Sold out" or "Waitlist" when inventory hits zero. `[Inferred]`
- [ ] Avoid artificial urgency on complex, high-stakes decisions. `[Inferred]`

## 19. Verification and testing criteria
- Verify displayed stock/seat counts match backend availability and update accurately when items are reserved or sold out. `[Inferred]`

## 20. Examples and industry usage
- The source cites Gmail's invite-only beta rollout (due to real 2GB storage capacity limits), retail holiday sales, stock scarcity in web shops, and Robert Cialdini's *Influence* (plus 7 screenshots on the page). `[Source]`

## 21. Related patterns
- [Limited duration](limited-duration.md) (time-based scarcity) `[Source]` `[Inferred]`
- [Loss Aversion](loss-aversion.md) (fear of losing out forever) `[Source]`
- [Social Proof](social-proof.md) (demand-driven scarcity reinforced by others' interest) `[Source]`
- [Limited Choice](limited-choice.md) (reducing available options) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Fake scarcity (manufactured low-stock alerts, fake high-demand badges, and false countdowns) is a well-known deceptive dark pattern prohibited under consumer protection laws (e.g., FTC, EU UCPD). `[Inferred]`
- **Informed consent:** Scarcity cues must never rush users past material terms, return policies, or total costs. `[External standard]`
- **Helpful vs. manipulative nudging:** Helpful nudging informs users honestly about real capacity limits so they are not disappointed; manipulative nudging fabricates shortages to block rational evaluation. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Scarcity `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Cialdini (1984); Loss Aversion pattern; cxpartners; Schins (2014); Wikipedia (Scarcity); Novotney / APA (2014); Lynn (1989); Learning Loop (Scarcity Bias). `[Source]`
