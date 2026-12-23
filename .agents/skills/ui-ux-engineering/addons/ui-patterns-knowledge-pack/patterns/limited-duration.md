# Limited duration

## 1. Pattern identity
- **Name:** Limited duration `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Scarcity `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Limited-duration `[Source]`
- **Source completeness:** complete (4 screenshots on the page) `[Source]`

## 2. Problem summary
Users act much faster and prioritize a decision when an offer, discount, or opportunity is only available for a clearly bounded window of time. `[Source]`

## 3. When to use
- Use for genuinely time-bounded events (seasonal sales, early-bird ticket windows, expiring cart reservations, or limited-time trials) to help users act before a real deadline passes. `[Source]` `[Inferred]`

## 4. When not to use
- Do not use fake or perpetually resetting countdown timers ("Offer ends in 14:59" on every page reload). `[Inferred]`
- Do not impose artificial time pressure on complex financial, legal, or health decisions where rushed choices harm the user. `[Source]` `[Inferred]`

## 5. Solution overview
Communicate genuine time constraints clearly (using an accurate end date, duration, or countdown) so users understand when the opportunity ends and can decide before the window closes. `[Source]` `[Inferred]`

## 6. Rationale and user psychology
Grounded in [Scarcity](scarcity.md) and Robert Cialdini's principle of reactance against lost freedom, people value opportunities more as they become less available in time. `[Source]` Time-based scarcity creates urgency to act now rather than risk missing out, even when users have not fully evaluated every alternative. `[Source]`

## 7. Anatomy and visual structure
- **Deadline / countdown indicator:** Displays the exact end timestamp or remaining time (days, hours, minutes). `[Source]` `[Inferred]`
- **Offer summary:** Clear statement of what changes or expires when the timer reaches zero. `[Inferred]`

## 8. Interaction flow and state transitions
1. User views an offer with a genuine, server-backed expiration timestamp. `[Source]` `[Inferred]`
2. UI displays the remaining duration or end date clearly. `[Source]` `[Inferred]`
3. User either acts before expiration or, once the deadline passes, the UI cleanly expires the offer. `[Inferred]`

## 9. Layout, spacing, and placement
- Place the expiration date or timer near the offer price or primary CTA without obscuring key terms or total costs. `[Inferred]`

## 10. Copy and microcopy guidelines
- State exact deadlines with timezone or clear relative duration ("Ends May 31 at 11:59 PM UTC") and state clearly what happens afterward. `[Inferred]`

## 11. Responsive and mobile adaptation
- Keep countdown banners compact on mobile so they do not crowd out product details or navigation. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Do not use `aria-live="assertive"` on ticking second-by-second countdowns, which floods screen readers; update live announcements only at meaningful milestones or expose static end-time text. `[External standard]`

## 13. Edge cases and error handling
- **Expiration during checkout:** If a limited-time offer expires while a user is mid-checkout, clearly notify them of the price change before charging rather than silently billing the higher price. `[Inferred]`

## 14. Performance and loading behavior
- Derive countdowns from a server-synced UTC timestamp to avoid client clock skew and unnecessary re-renders. `[Inferred]`

## 15. Analytics and instrumentation
- Track conversion before deadline alongside post-purchase refunds/cancellations and [Inaction Inertia Effect](inaction-inertia-effect.md) after the window closes. `[Inferred]`

## 16. Security and privacy considerations
- Enforce offer expiration on the backend; never trust client-side timers for pricing or eligibility. `[External standard]`

## 17. Anti-patterns and common mistakes
- Evergreen/fake countdowns that reset for every new visitor or session. `[Inferred]`
- Keeping an "expired" offer active at the same price right after the deadline, which destroys credibility. `[Inferred]`

## 18. Implementation checklist
- [ ] Tie all limited-duration offers to real, server-enforced expiration timestamps. `[Inferred]`
- [ ] Display the exact end time and timezone clearly. `[Inferred]`
- [ ] Expire the offer cleanly when the deadline passes. `[Inferred]`
- [ ] Avoid screen-reader spam from ticking countdown timers. `[External standard]`

## 19. Verification and testing criteria
- Verify that the offer actually expires at the stated deadline on both UI and backend, and cannot be bypassed by refreshing. `[Inferred]`

## 20. Examples and industry usage
- The source cites Robert Cialdini (1993) and includes 4 screenshots of time-limited offers on the page. `[Source]`

## 21. Related patterns
- [Scarcity](scarcity.md) (broader principle covering quantity, time, and access limits) `[Source]` `[Inferred]`
- [Trial Countdown](trialcountdown.md) (UI pattern for expiring free trials) `[Inferred]`
- [Inaction Inertia Effect](inaction-inertia-effect.md) (post-expiration reluctance to buy at a higher price) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Fake countdown timers ("Only 10 minutes left!" that reset on refresh) are a classic deceptive dark pattern and violate consumer protection rules in many regions. `[Inferred]`
- **Informed consent:** Time pressure should never be used to rush users past cancellation terms, auto-renewal disclosures, or total pricing. `[External standard]`
- **Helpful vs. manipulative nudging:** Helpful nudging gives users transparent notice of real deadlines (event cutoffs, seasonal sales); manipulative nudging fabricates false urgency to prevent thoughtful comparison. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Limited-duration `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Cialdini (1993), Influence: Science and practice (3rd edn). `[Source]`
