# Notifications

## 1. Pattern identity
- **Name:** Notifications `[Source]`
- **Also known as:** Not stated in source.
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Jumping in hierarchy `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/notifications `[Source]`
- **Source completeness:** incomplete (4 screenshots noted; Rationale section absent in source) `[Source]`

## 2. Problem summary
Users need to be informed about important, time-sensitive updates and messages directed at them while they are focused elsewhere. `[Source]`

## 3. When to use
- Use to draw attention to important updates or time-sensitive information directed specifically at the user (such as messages from friends, friend requests, or relevant nearby offers). `[Source]`

## 4. When not to use
- Do not notify users about information already visible on screen (such as an active chat conversation). `[Source]`
- Do not notify users about background technical operations that require no user involvement (such as syncing). `[Source]`
- Do not notify users about error states that resolve automatically without user action. `[Source]`

## 5. Solution overview
Deliver personalized, summarized, and timely notifications that serve as direct entry points to detailed content. `[Source]` Keep notifications dismissible, sync read/consumed state across all of the user's devices, bundle meaningful non-duplicate action buttons, and let users configure or disable notifications in [Settings](settings.md). `[Source]`

## 6. Rationale and user psychology
Not stated in source (Rationale section missing; source notes in Solution and Discussion that notifications are inherently obtrusive and interruptive, so rate and relevance must be tuned carefully to justify interrupting the user outside the active context). `[Source]`

## 7. Anatomy and visual structure
- **Notification container:** Compact alert card or system banner. `[Inferred]`
- **Summary / message:** Personalized text or grouped summary showing the count of pending items of the same type. `[Source]`
- **Action buttons (optional):** Meaningful, time-sensitive actions that let the user complete common tasks directly without opening the source screen. `[Source]`
- **Dismiss control:** Control allowing the user to clear or dismiss the notification. `[Source]`

## 8. Interaction flow and state transitions
1. A relevant, time-sensitive event occurs while the user is elsewhere. `[Source]`
2. System delivers a notification (or updates a grouped summary notification). `[Source]`
3. User either dismisses it, triggers an inline action button, or clicks the notification to jump directly to the relevant detail screen. `[Source]`
4. Once consumed on one device, the notification is marked consumed across all synced devices so it does not reappear. `[Source]`

## 9. Layout, spacing, and placement
- Group multiple notifications of the same type into a single expandable summary rather than flooding the notification tray. `[Source]`
- Distinguish notifications from [Resume Prompt](resumeprompt.md) banners: notifications reach users outside the product or current view to bring them back, whereas resume prompts appear inside the product after the user returns. `[Source]`

## 10. Copy and microcopy guidelines
- Keep notification copy personalized, concise, and specific to the event. `[Source]`
- Label action buttons clearly and unambiguously, and never duplicate the default tap action. `[Source]`

## 11. Responsive and mobile adaptation
- Sync notification consumption state across desktop and mobile devices so users can consume or revisit notifications on whichever device fits best. `[Source]`

## 12. Accessibility and keyboard navigation
- Use `role="status"` (`aria-live="polite"`) for non-critical in-app notifications and `role="alert"` only for urgent, time-sensitive messages. `[External standard]`
- Ensure dismiss and action buttons are keyboard focusable and clearly labeled for screen readers. `[External standard]`

## 13. Edge cases and error handling
- **High-frequency events:** Collapse bursts of same-type events into a single summary notification showing pending count, expandable on click. `[Source]`
- **Offline consumption:** Reconcile read/dismissed state when a device reconnects so already-handled notifications do not re-fire. `[Source]` `[Inferred]`

## 14. Performance and loading behavior
- Batch or debounce notification delivery server-side to avoid rate-limiting and notification fatigue. `[Inferred]`

## 15. Analytics and instrumentation
- Track delivery, open/click-through, inline action completion, dismissal, and opt-out rates in [Settings](settings.md) to tune notification relevance. `[Inferred]`

## 16. Security and privacy considerations
- Avoid displaying sensitive message bodies on lock screens or public banners without user opt-in. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Notifying users about content already visible on their active screen. `[Source]`
- Notifying users about silent background syncing or self-resolving errors. `[Source]`
- Repeating an already-consumed notification on another device. `[Source]`
- Providing action buttons that duplicate the default click action. `[Source]`
- Failing to provide notification controls in [Settings](settings.md). `[Source]`

## 18. Implementation checklist
- [ ] Filter out on-screen events, background syncs, and self-resolving errors. `[Source]`
- [ ] Sync consumed state across all user devices. `[Source]`
- [ ] Group same-type notifications into expandable summaries. `[Source]`
- [ ] Add non-duplicate, time-sensitive action buttons where useful. `[Source]`
- [ ] Provide dismiss controls and user preferences in [Settings](settings.md). `[Source]`

## 19. Verification and testing criteria
- Verify consuming a notification on one device clears it on other synced devices. `[Source]`
- Verify multiple same-type events collapse into a summary with accurate count. `[Source]`
- Verify users can disable or throttle notifications in [Settings](settings.md). `[Source]`

## 20. Examples and industry usage
- The source documents 4 visual examples and references Google Material Design's Notifications pattern. `[Source]`

## 21. Related patterns
- [Settings](settings.md) (where users control notification rate and opt-outs) `[Source]`
- [Resume Prompt](resumeprompt.md) (in-product alternative for returning to unfinished work) `[Source]`
- [Modal](modal-windows.md) (blocking interruption for mandatory decisions) `[Inferred]`
- [Activity Stream](activitystream.md) (passive feed of updates without active interruption) `[Inferred]`

## 22. Open questions and gaps
- Source completeness is `incomplete`: the Rationale section is missing, and the source does not define retention windows for consumed notifications or exact in-app vs. push channel rules. `[Source]` `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/notifications `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: "Notifications" Design Pattern at the Google Material Design Spec (`https://www.google.com/design/spec/patterns/notifications.html`). `[Source]`
