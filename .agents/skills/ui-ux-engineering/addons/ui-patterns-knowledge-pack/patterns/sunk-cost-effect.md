# Sunk Cost Effect

## 1. Pattern identity
- **Name:** Sunk Cost Effect `[Source]`
- **Also known as:** Sunk Cost Fallacy `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Loss Aversion `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/sunk-cost-effect `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
Users hesitate to abandon an activity, subscription, or project once they have already invested money, time, or effort into it, even when continuing is no longer rational. `[Source]`

## 3. When to use
- Use to encourage follow-through on bookings, memberships, or durable purchases by reminding users of the value they have already committed to. `[Source]`
- Use to support upsells or complementary maintenance services after users have established an active investment. `[Source]`
- Use to help users recognize sunk-cost bias when they need to make an objective, forward-looking decision comparing future costs to future benefits. `[Source]`

## 4. When not to use
- Do not exploit sunk-cost guilt to trap users in unused subscriptions or make cancellation difficult. `[Inferred]`
- Do not encourage users to throw good money after bad on failing financial or high-risk decisions. `[Inferred]`

## 5. Solution overview
Surface reminders of prior commitment (booked events, active membership value, or durable-product ownership) at relevant moments to increase utilization and complementary adoption, or explicitly surface forward-looking cost-benefit comparisons when helping users overcome the fallacy. `[Source]` `[Inferred]`

## 6. Rationale and user psychology
Driven by loss aversion, people feel that stopping an endeavor turns past investments of money, time, or effort into a permanent "loss." `[Source]` To avoid that psychological pain, users evaluate decisions backward (protecting unrecoverable past costs) rather than forward (weighing future utility). `[Source]`

## 7. Anatomy and visual structure
- **Investment / progress summary:** Displays booked value, elapsed setup, or accumulated history. `[Source]` `[Inferred]`
- **Actionable reminder:** Timely prompt before an event or service milestone with options to attend, use, or transfer. `[Source]`
- **Complementary offer:** Optional check-up, add-on, or upgrade tied to the existing commitment. `[Source]`

## 8. Interaction flow and state transitions
1. User invests money, time, or effort (e.g., books an event, subscribes, or configures a product). `[Source]`
2. Before usage drops or an event approaches, the system sends a timely reminder highlighting the reserved value. `[Source]`
3. User either engages, transfers the booking (e.g., gifts an unused ticket), or receives a relevant maintenance/upgrade suggestion. `[Source]`

## 9. Layout, spacing, and placement
- Show reminders in notification centers, calendar prompts, or account dashboards rather than intrusive blocking modals. `[Inferred]`

## 10. Copy and microcopy guidelines
- Keep reminders helpful and forward-looking (e.g., "Your workshop starts tomorrow; transfer your seat if you can't make it") rather than guilt-tripping. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Ensure event/booking reminders sent via mobile push or email link directly to a one-tap check-in, reschedule, or transfer screen. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure reminder banners and action links (attend, reschedule, cancel) are keyboard-focusable and clearly labeled. `[External standard]`

## 13. Edge cases and error handling
- **Unable to attend:** Provide an easy option to reschedule or gift admission to someone else so the user's investment is not wasted. `[Source]`

## 14. Performance and loading behavior
- Trigger pre-event or post-purchase reminders via scheduled background jobs rather than blocking client-side rendering. `[Inferred]`

## 15. Analytics and instrumentation
- Track attendance/utilization rates, reschedules, and renewal satisfaction after reminder notifications. `[Inferred]`

## 16. Security and privacy considerations
- Protect personal booking and purchase history in reminder emails/notifications by avoiding sensitive details on lock-screen previews. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Reminding users of past spending during a cancellation flow to guilt them into staying on an unused plan. `[Inferred]`
- Designing onboarding flows that require excessive upfront labor solely to lock users in. `[Inferred]`

## 18. Implementation checklist
- [ ] Provide timely, helpful reminders for booked events or underused benefits. `[Source]`
- [ ] Offer transfer or reschedule options when users cannot use a booking. `[Source]`
- [ ] Allow users to evaluate ongoing plans based on future value without manipulative friction. `[Source]` `[Inferred]`

## 19. Verification and testing criteria
- Verify that users can act on a reminder (attend, transfer, or cancel) in minimal steps without dead ends. `[Inferred]`

## 20. Examples and industry usage
- The source cites Richard Thaler (1980) on paid usage increasing utilization, Hal Arkes and Catherine Blumer (1985) on non-monetary investments, pre-event booking reminders, and check-up services for durable goods. `[Source]`

## 21. Related patterns
- [Loss Aversion](loss-aversion.md) (underlying fear of losing past investments) `[Source]`
- [IKEA effect](ikea-effect.md) (effort invested in creation increases attachment) `[Source]`
- [Endowment Effect](endowment-effect.md) (increased valuation of owned items) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Weaponizing sunk costs in cancellation flows ("Look how much you've built, you'll lose it all if you leave") or hiding data export tools is manipulative lock-in. `[Inferred]`
- **Informed consent:** Users should be able to cancel or switch services based on forward-looking value without artificial penalties. `[Inferred]`
- **Helpful vs. manipulative nudging:** Helpful nudging reminds users to get full value from something they already paid for (or helps them transfer it); manipulative nudging guilts users into continuing unwanted spend. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/sunk-cost-effect `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Thaler (1980); Arkes & Blumer (1985); Decision Lab (Sunk Cost Fallacy); Venture Harbour (Sunk Cost Bias); Wikipedia (Sunk cost); Coglode (Sunk Cost Effect); Learning Loop (Sunk Cost Effect). `[Source]`
