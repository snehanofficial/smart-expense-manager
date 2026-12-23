# Appointment Dynamic

## 1. Pattern identity
- **Name:** Appointment Dynamic `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay rewards `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/appointment-dynamic `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
Users often intend to return to a product or routine but forget or procrastinate when there is no defined time window for action. `[Source]`

## 3. When to use
- Use when building recurring habitual loops where users return on a predictable cadence. `[Source]`
- Use when breaking a larger commitment into smaller, scheduled actions to limit cognitive load. `[Source]`
- Use when starting with small scheduled commitments that can grow over time. `[Source]`

## 4. When not to use
- Do not penalize users harshly (such as destroying their saved work or progress) for missing an appointment in productivity, learning, or wellness tools. `[Inferred]`
- Do not manufacture artificial time gates on tools users need on demand. `[Inferred]`

## 5. Solution overview
Anchor user return to an explicit, recurring schedule (such as every Tuesday or the first of the month) with a clear window to act and claim a reward. `[Source]` Establish predictable traditions that are easy to remember, make the consequences of showing up vs. missing the window transparent, and state the next appointment time clearly before the user leaves. `[Source]`

## 6. Rationale and user psychology
Popularized in commercial game design by Seth Priebatsch (SCVNGR), the appointment dynamic combines a fixed schedule with urgency: knowing a specific action must happen within a bounded window creates immediacy and prompts users to plan around it. `[Source]` Pairing positive rewards for returning with potential loss for missing leverages urgency and loss aversion. `[Source]` `[Inferred]`

## 7. Anatomy and visual structure
- **Schedule / countdown window:** Clear indication of when the action window opens and closes. `[Source]`
- **Action prompt:** Specific, bounded task to complete during the appointment. `[Source]`
- **Next-appointment handoff:** Explicit reminder of the upcoming return time before session exit. `[Source]`

## 8. Interaction flow and state transitions
1. System sets a clear, recurring appointment schedule and communicates the next window. `[Source]`
2. User receives a timely reminder or returns at the scheduled time. `[Source]`
3. User completes the bounded action within the window and receives the reward. `[Source]`
4. System immediately sets expectations for the next appointment before the user exits. `[Source]`

## 9. Layout, spacing, and placement
- Display upcoming appointment times in a clean schedule card or calendar badge, with optional opt-in reminder controls nearby. `[Inferred]`

## 10. Copy and microcopy guidelines
- State exact local times and timezones clearly (for example, "Opens Tuesday at 9:00 AM your time"). `[Inferred]`
- Frame missed windows constructively rather than punitively when users return late. `[Inferred]`

## 11. Responsive and mobile adaptation
- Support one-tap calendar export or push/email reminder opt-in on mobile so users can remember appointments without checking the app constantly. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure countdowns or window timers do not spam screen readers with second-by-second live updates; announce meaningful milestones politely. `[External standard]`
- Provide keyboard-accessible controls for scheduling, snoozing, or opting out of reminders. `[External standard]`

## 13. Edge cases and error handling
- **Timezone shifts and travel:** Adjust recurring appointments gracefully to the user's current timezone or offer flexible grace periods ("streak freeze" or catch-up windows). `[Inferred]`
- **Missed appointments:** Avoid irreversible destruction of user-created content if a user misses a check-in due to illness or offline travel. `[Inferred]`

## 14. Performance and loading behavior
- Synchronize appointment windows against authoritative server time so client clock skew does not prematurely lock or unlock rewards. `[Inferred]`

## 15. Analytics and instrumentation
- Track on-time return rates, reminder opt-out rates, and churn following missed appointments to detect when penalties are driving users away. `[Inferred]`

## 16. Security and privacy considerations
- Keep user schedule and reminder preferences private, and never send unsolicited push/SMS reminders without explicit opt-in. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Destroying hard-earned user progress ("withered crops") in non-game productivity or learning apps. `[Source]` `[Inferred]`
- Scheduling appointments at inconvenient hours (such as late at night) without local-time adjustment. `[Inferred]`
- Failing to tell the user when the next window is before they leave. `[Source]`

## 18. Implementation checklist
- [ ] Define a clear, predictable recurring schedule in the user's local time. `[Source]` `[Inferred]`
- [ ] Communicate the action window and next appointment clearly before exit. `[Source]`
- [ ] Provide opt-in reminders and graceful recovery for missed windows. `[Inferred]`
- [ ] Validate appointment windows against server time. `[Inferred]`

## 19. Verification and testing criteria
- Verify appointment windows open and close accurately across timezones and daylight-saving transitions. `[Inferred]`
- Verify users can opt out of reminders or recover cleanly from a missed window. `[Inferred]`

## 20. Examples and industry usage
- The source page notes 0 screenshots and cites "Happy hour" promotions and Farmville's crop-withering penalty as classic commercial examples. `[Source]`

## 21. Related patterns
- [Periodic Events](periodic-events.md) (recurring traditions without harsh no-show penalties) `[Inferred]`
- [Reminder Scheduler](reminderscheduler.md) (UI pattern for user-controlled return reminders) `[Inferred]`
- [Streak Counter](streakcounter.md) (consecutive scheduled check-ins) `[Inferred]`
- [Loss Aversion](loss-aversion.md) (psychological driver behind no-show penalties) `[Inferred]`

## 22. Ethical considerations
- Appointment dynamics with harsh no-show penalties ("punish those who fail to re-engage on time") can create anxiety, sleep disruption, and compulsive checking. `[Source]` `[Inferred]`
- Replace punitive loss mechanics with gentle grace periods and positive encouragement, and never force users to return at unhealthy hours. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/appointment-dynamic `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - TechCrunch (2010), *SCVNGR's Secret Game Mechanics Playdeck* (https://techcrunch.com/2010/08/25/scvngr-game-mechanics/) `[Source]`
  - *Selecting Persuasive Strategies and Game Design Elements for Encouraging Energy Saving Behavior* (ResearchGate) `[Source]`
  - Seth Priebatsch (2010), *Welcome to the Decade of Games* (Harvard Business Review) `[Source]`
  - HuffPost, *Use Game Mechanics to Build Customer Loyalty* `[Source]`
  - Gamification Nation, *Gamification Mechanic Monday: appointment dynamics* `[Source]`
