# Reminder Scheduler

## 1. Pattern identity

- **Name:** Reminder Scheduler
- **Also known as:** Scheduled Reminder, Plan Your Next Session, Reminder Setup
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Coming back
- **Canonical URL:** https://ui-patterns.com/patterns/ReminderScheduler
- **Source completeness:** complete

## 2. Problem it addresses

[Source] After a positive first session, users often intend to return, but without a specific time attached to that intention, it fades and they forget.

## 3. Primary user goal

[Source] Choose a specific time and cadence to be reminded so returning fits naturally into their existing routine.

## 4. Underlying interaction model

[Source] Prompt the user right after a meaningful success to pick when and on which days they want to return, confirm the schedule is saved, and deliver the reminder on their terms.

## 5. How the pattern works

1. [Source] Present the scheduler right after a first success, when motivation to return is highest (while also keeping it accessible in settings).
2. [Source] Explain briefly why consistency helps, and ask the user to choose a specific time and days (using concrete groupings like "On weekdays" or "Every day" rather than seven separate checkboxes).
3. [Source] Where the product knows the user's routine, suggest a moment tied to an existing event rather than an arbitrary clock time.
4. [Source] Show an explicit confirmation message once saved (e.g., "Meditation reminders enabled.").
5. [Source] Provide a simple toggle to pause or turn off reminders and an easy way to change the time later.

## 6. When to use it

- [Source] When product value depends on recurring behavior.
- [Source] When the behavior pairs naturally with an existing daily or weekly routine (such as a commute, morning start, or post-meeting block).

## 7. When not to use it

- [Source] When usage is naturally spontaneous, one-off, or irregular.
- [Inferred] When the user has not yet experienced any value and has no reason to want to come back.

## 8. Conditions and prerequisites

- [Source] If reminders rely on OS push notifications, pair with [Permission Priming](permissionpriming.md) first so the user grants notification permission before choosing a time.
- [Inferred] Store the user's timezone so reminders fire at the intended local time.

## 9. Common variations

- [Source] **Time + day-group picker:** Lets users pick a clock time and preset day groups ("Weekdays", "Every day").
- [Source] **Routine-anchored prompt:** Suggests a trigger tied to an existing habit or calendar event (e.g., after a weekly team meeting).

## 10. Alternative patterns

- [Source] [Permission Priming](permissionpriming.md): Asks *whether* the product may send notifications; Reminder Scheduler asks *when*.
- [Source] [Resume Prompt](resumeprompt.md): Helps users pick up unfinished work *after* they return, rather than bringing them back at a scheduled time.

## 11. Benefits

- [Source] Converts vague good intentions into concrete implementation intentions ("when X happens, I will do Y").
- [Source] Frames reminders as user-chosen cues rather than unwanted product interruptions.

## 12. Drawbacks and trade-offs

- [Source] Defaulting the time picker to the current clock time can accidentally schedule reminders for whenever the user happened to sign up rather than when they actually want to practice.
- [Source] Reminders that keep firing after a user stops benefiting become annoying noise.

## 13. User expectations

- [Source] Users expect reminders to arrive only at the times and days they selected.
- [Source] Users expect a clear confirmation that their schedule was saved, plus an easy way to edit or disable it later.

## 14. Cognitive considerations

- [Source] Leverages implementation intentions: specifying when and where a behavior will occur substantially increases follow-through compared with general intent.
- [Source] Anchoring to an existing routine supports habit formation.

## 15. Relevant interaction states

- [Inferred] **Unconfigured:** Offering to set a reminder time right after first success.
- [Inferred] **Active / confirmed:** Reminder saved with visible schedule summary and confirmation feedback.
- [Inferred] **Paused / disabled:** Single-toggle off state that stops notifications cleanly.

## 16. Accessibility considerations

- [External standard] Ensure time pickers, day-group selectors, and the on/off toggle are keyboard-operable and properly labeled for screen readers (WCAG 2.2).
- [External standard] Announce the saved confirmation message via an ARIA live region or visible status text.
- **Focus management:** Keep day/time pickers and save/pause toggles keyboard-navigable, returning focus cleanly if a schedule picker opens in a popover or modal. `[External standard]`

## 17. Responsive considerations

- [Inferred] Use native or touch-friendly time selectors on mobile and keep day-group chips large enough for comfortable tapping.

## 18. Content and information requirements

- [Source] Brief reason explaining why scheduling helps.
- [Source] Time selector and simplified day-group options.
- [Source] Explicit confirmation text and accessible edit/disable controls.

## 19. Typical implementation concerns

- [Source] Track the share of users who set a reminder and compare their return rate at the scheduled time against users who did not set one.
- [Inferred] Choose sensible defaults (or require an explicit choice) rather than defaulting blindly to the current timestamp.
### Verification criteria
- Verify reminder cadence, timezone, and opt-out controls are keyboard-accessible, preserve inputs on save error, and honor unsubscribe/pause immediately on the server. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Asking for a generic "turn on notifications" switch and then sending reminders at arbitrary times.
- [Source] Defaulting the reminder time to the current moment without prompting the user to pick their actual routine time.
- [Source] Burying the opt-out toggle when users want to stop reminders.

## 21. Related patterns

- [Permission Priming](permissionpriming.md)
- [Resume Prompt](resumeprompt.md)
- [Streak Counter](streakcounter.md)
- [Success State](successstate.md)

## 22. Ethical considerations

- [Source] Respect the user's chosen schedule strictly: never use reminder opt-in as a license to send unrelated marketing or promotional pushes.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/ReminderScheduler
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** None listed.
