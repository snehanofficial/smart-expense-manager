# Flagging & Reporting

## 1. Pattern identity

- **Name:** Flagging & Reporting `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Community driven `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/flagging-and-reporting `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Community members need a simple way to flag inappropriate, spammy, or policy-violating user-generated content for moderator review. `[Source]`

## 3. When to use

- Use on any platform with user-generated content (comments, posts, listings, profiles, wiki edits) where volume exceeds what staff can manually monitor in real time. `[Source]`

## 4. When not to use

- Do not expose a "Report" button if there is no moderation queue or process to actually review and act on reports. `[Inferred]`
- Do not let a single unverified flag automatically delete content permanently without review or threshold safeguards, as bad actors will weaponize it. `[Inferred]`

## 5. Solution mechanics

1. Place a subtle, consistently located "Report" or "Flag" action on user-generated items (often inside an overflow `...` menu or item footer). `[Source]` `[Inferred]`
2. On click, collect a brief structured reason (e.g., Spam, Harassment, Misinformation, Off-topic) and optional free-text details without forcing the user to leave the page. `[Inferred]`
3. Submit the report into a moderator triage queue and immediately confirm receipt to the reporter (optionally offering to hide/mute the item or block the author for that reporter). `[Source]` `[Inferred]`

## 6. Rationale and user psychology

Communities are generally willing to help police spam and abuse when reporting is effortless. `[Source]` Crowdsourced flagging scales moderation coverage and surfaces problematic items quickly for administrators to review, remove, or recategorize. `[Source]`

## 7. Interaction states and lifecycle

- **Idle:** "Report" / "Flag" action available on the content item. `[Inferred]`
- **Reporting Modal / Popover:** User selects a reason category and optional note. `[Inferred]`
- **Submitted:** Confirmation state ("Thanks, we'll review this") with optional mute/block follow-up; prevents duplicate flagging of the same item by the same user. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Keep the Report trigger accessible but secondary (for example, inside the item's `...` action menu or muted footer link) so it does not visually compete with primary engagement actions like Reply or Share. `[Inferred]`

## 9. Copy and microcopy guidance

- Use clear, neutral reason categories ("Spam", "Harassment or hate speech", "Copyright or legal issue", "Other") and reassure reporters that reports are confidential. `[Inferred]`

## 10. Validation, feedback, and error recovery

- Require selecting a reason before submitting, confirm receipt clearly, and handle duplicate reports gracefully ("You've already reported this item"). `[Inferred]`

## 11. Keyboard and focus behavior

- If "Report" opens a dialog/modal, trap focus inside the modal, support `Escape` to close, and return focus to the triggering button or item menu on close. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 4.1.2 (Name, Role, Value):** Give icon-only flag buttons an explicit `aria-label` (e.g., "Report post by [Author]") and wire the report dialog with `role="dialog"` and `aria-modal="true"`. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure the flag trigger and radio-button reason list inside the report sheet meet at least 24x24 CSS px (prefer 44x44 CSS px) touch targets. `[External standard]`

## 14. Performance and perceived latency

- Submit reports asynchronously via modal/drawer without navigating away from the feed or losing scroll position. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Keep reporter identity confidential from the reported author to prevent retaliation. `[Inferred]`
- Rate-limit reports per user and protect against coordinated mass-flagging attacks (brigading) by requiring moderator review or multi-factor trust thresholds before auto-hiding content. `[Inferred]`

## 16. Edge cases and failure modes

- **Weaponized reporting:** Automated thresholds that immediately suspend accounts or delete posts on N flags can be abused by coordinated groups; route to human review or require high-trust reporter weighting. `[Inferred]`
- **Deleted content:** Handle cases where the item was already deleted before the user clicks Submit. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Putting a "Report" button that sends emails to an unmonitored inbox. `[Inferred]`
- Auto-banning users based on raw flag counts from brand-new accounts. `[Inferred]`
- Making reporting require 5 screens of navigation away from the content. `[Inferred]`

## 18. Implementation notes for agents

- Store `{ reporterId, targetType, targetId, reasonCode, details, status, createdAt }` with a unique constraint on `(reporterId, targetType, targetId)` to prevent duplicate spam, and route into a prioritized moderation queue. `[Source]` `[Inferred]`

## 19. Verification and test checklist

- Verify a user can flag an item without losing their place in the feed. `[Inferred]`
- Verify duplicate reports from the same user are handled cleanly. `[Inferred]`
- Verify report modal traps focus and returns focus on Escape/Submit. `[External standard]`
- Verify reporter identity is never exposed in public API responses for the target item. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 1 screenshot example illustrating user-submitted content reporting. `[Source]`

## 21. Related patterns

- [Rate Content](ratecontent.md): quality evaluation; Flagging & Reporting handles policy/safety violations. `[Inferred]`
- [Vote To Promote](votetopromote.md): popularity curation; Flagging & Reporting removes spam/abuse. `[Inferred]`
- [Wiki](wiki.md): collaborative editing that relies on flagging/rollback against vandalism. `[Inferred]`
### Suitable alternatives & selection trade-offs
- **Pre-publish moderation queue:** Prefer pre-moderation for low-volume, high-risk regulated spaces; post-publish Flagging & Reporting scales to large communities with lower publishing friction. `[Original recommendation]`

## 22. Open gaps and unknowns

- Specific UI details from the 1 source screenshot are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/flagging-and-reporting `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
