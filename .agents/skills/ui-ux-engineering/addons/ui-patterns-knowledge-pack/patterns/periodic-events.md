# Periodic Events

## 1. Pattern identity
- **Name:** Periodic Events `[Source]`
- **Also known as:** Traditions `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay design `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/periodic-events `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
Engagement fades when every day in a product feels identical; users need recurring, anticipated moments that create rhythm, belonging, and a reason to return. `[Source]`

## 3. When to use
- Use when you want users to return repeatedly around a predictable cadence rather than one-off campaigns. `[Source]`
- Use when shared rituals or seasonal moments can strengthen community belonging. `[Source]` `[Inferred]`

## 4. When not to use
- Do not manufacture fake "special events" every day, which destroys novelty and trains users to ignore them. `[Inferred]`
- Do not require attendance at fixed hours across global timezones without asynchronous or local-time alternatives. `[Inferred]`

## 5. Solution overview
Establish recurring traditions, rituals, or scheduled moments (such as weekly tips, monthly summaries, or annual events) that users can anticipate and look forward to. `[Source]` Make the experience shared across individuals or groups to foster belonging, and wrap each event in a clear narrative so users understand what it means and what action to take when it arrives. `[Source]`

## 6. Rationale and user psychology
Anticipation itself is a powerful motivator that gives users a bounded window to prepare for action or commitment. `[Source]` Events temporarily create a "special space" distinct from everyday routines, making them effective moments to break old patterns, start new habits, or shift attitudes. `[Source]`

## 7. Anatomy and visual structure
- **Cadence schedule:** Visible indicator of when the recurring event occurs (weekly, monthly, seasonal). `[Source]` `[Inferred]`
- **Event container:** Distinct visual theme, banner, or digest marking the event as special. `[Source]` `[Inferred]`
- **Shared or summary artifact:** Report card, recap, or community activity users can view or share. `[Source]`

## 8. Interaction flow and state transitions
1. System announces or previews the upcoming periodic event to build anticipation. `[Source]`
2. Event window opens with a distinct visual framing and clear call to action. `[Source]` `[Inferred]`
3. Users participate, review their progress, or share the experience with peers. `[Source]`
4. Event closes cleanly and sets expectations for the next scheduled recurrence. `[Inferred]`

## 9. Layout, spacing, and placement
- Surface upcoming or active periodic events in a dedicated banner, digest card, or calendar slot without obscuring core navigation. `[Inferred]`

## 10. Copy and microcopy guidelines
- Name recurring events consistently so they become recognizable traditions (for example, "Monthly Review" or "Weekly Digest"). `[Source]` `[Inferred]`
- State the exact schedule and timezone or local-time window clearly. `[Inferred]`

## 11. Responsive and mobile adaptation
- Present event recaps and participation cards in a single-column vertical flow on mobile, with easy opt-in calendar or reminder actions. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure event countdowns or live updates do not use rapid auto-updating ARIA live regions that interrupt screen readers; announce key state changes politely. `[External standard]`
- Provide keyboard-accessible controls for dismissing, snoozing, or joining event views. `[External standard]`

## 13. Edge cases and error handling
- **Timezone differences:** Anchor recurring events to the user's local timezone or provide a generous participation window so global users are not excluded. `[Inferred]`
- **Missed events:** Offer a graceful recap or catch-up summary rather than punishing users who were away. `[Inferred]`

## 14. Performance and loading behavior
- Pre-compute heavy periodic summaries (such as monthly report cards) asynchronously so event-day traffic spikes do not degrade response times. `[Inferred]`

## 15. Analytics and instrumentation
- Track repeat participation across consecutive cycles, anticipation clicks before launch, and opt-out rates to measure genuine value vs. fatigue. `[Inferred]`

## 16. Security and privacy considerations
- Keep personal periodic summaries private by default; require explicit user action before sharing recaps publicly. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Running "limited periodic events" so frequently that they feel like permanent marketing noise. `[Inferred]`
- Creating exclusionary schedules that penalize users in different timezones or with irregular availability. `[Inferred]`

## 18. Implementation checklist
- [ ] Define a clear, sustainable cadence (weekly, monthly, seasonal, or annual). `[Source]`
- [ ] Give the event a recognizable name, narrative, and distinct visual framing. `[Source]`
- [ ] Support shared or social reflection where appropriate to build belonging. `[Source]`
- [ ] Respect local timezones and provide opt-out controls for event notifications. `[Inferred]`

## 19. Verification and testing criteria
- Verify event windows open and close accurately across timezones. `[Inferred]`
- Verify users can participate or dismiss the event cleanly without blocking core tasks. `[Inferred]`

## 20. Examples and industry usage
- The source page notes 0 screenshots and cites weekly tips, monthly report cards, "Throwback Thursdays," and Black Friday sales as examples. `[Source]`

## 21. Related patterns
- [Appointment Dynamic](appointment-dynamic.md) (requiring return at a set time, often with penalties for missing) `[Inferred]`
- [Storytelling](storytelling.md) (narrative framing that gives meaning to events) `[Source]` `[Inferred]`
- [Fresh Start Effect](fresh-start-effect.md) (temporal landmarks motivating new habits) `[Inferred]`
- [Event Calendar](eventcalendar.md) (UI pattern for displaying scheduled events) `[Inferred]`

## 22. Ethical considerations
- Use periodic events to create genuine shared value, reflection, or celebration rather than artificial scarcity or FOMO-driven spending pressure. `[Inferred]`
- Avoid punishing users who miss a cycle due to life, health, or work obligations. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/periodic-events `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - Benckendorff & Pearce (2012), *The Psychology of Events*, in S. Page & J. Connell (Eds.), *Handbook of Events* (Routledge) `[Source]`
  - S. Filep et al. (2015), *On Positive Psychology of Events*, Event Management 19(4):495-507 `[Source]`
  - Learning Loop, *Periodic Events* (https://learningloop.io/plays/psychology/periodic-events) `[Source]`
