# Device Handoff

## 1. Pattern identity

- **Name:** Device Handoff
- **Also known as:** Continue on Another Device, Cross-device Continuity, Send to Phone, Scan to Continue
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Coming back
- **Canonical URL:** https://ui-patterns.com/patterns/DeviceHandoff
- **Source completeness:** complete

## 2. Problem it addresses

[Source] Users begin a task on one device but need or prefer a different device to complete it, causing work and motivation to be lost in the manual transition.

## 3. Primary user goal

[Source] Transfer an active task to another device in one step and resume at the exact same point without re-authenticating or re-entering data.

## 4. Underlying interaction model

[Source] Detect or offer a cross-device transition at the moment the current device is suboptimal, transfer both identity and exact task state via a short-lived single-use mechanism, and synchronize completion across both devices.

## 5. How the pattern works

1. [Source] Suggest the handoff at the exact step where another device is better suited (e.g., scanning a document with a phone camera or installing a desktop app after mobile signup), explaining why while still allowing users to continue on the current device if possible.
2. [Source] Provide a one-step transfer mechanism: a scannable QR code, a link sent to the user's verified email or phone, or a direct prompt on a second signed-in device.
3. [Source] Transfer the full task state (current step, draft inputs, active filters), not just the user's account session.
4. [Source] Show clear status on both devices: confirm on the first device that the task is open on the second, and update the first device when the step finishes.
5. [Source] Support deferred handoffs ("Email me a link to finish on my computer") and surface waiting tasks on the target device via a [Resume Prompt](resumeprompt.md).

## 6. When to use it

- [Source] When a specific step fits one device's hardware or screen better than another (e.g., mobile camera capture during desktop setup, or desktop configuration after mobile discovery).
- [Source] When users routinely discover the product on mobile and do deeper work on desktop, or vice versa.
- [Source] When the user is signed in, or can be authenticated safely, on both devices.

## 7. When not to use it

- [Source] When the task can be completed cleanly on the current device (fix that device's experience instead).
- [Source] When transferring the session could expose sensitive data on a shared or public device.

## 8. Conditions and prerequisites

- [Source] Handoff tokens (QR codes or links) must be short-lived, single-use, and require confirmation on the receiving device before opening sensitive state.
- [Inferred] Server-side state synchronization is required so progress made on the target device reflects on the originating device.

## 9. Common variations

- [Source] **QR code handoff:** Desktop displays a short-lived QR code for immediate phone camera scanning.
- [Source] **Email/SMS handoff link:** Sends a one-tap link to finish now or later on another device.
- [Source] **Same-account push:** Automatically surfaces the active task on another already-signed-in device.

## 10. Alternative patterns

- [Source] [Magic Login Link](magicloginlink.md): Transfers authentication/identity across devices, usually landing on the start page unless paired with deep task-state handoff.
- [Source] [Resume Prompt](resumeprompt.md): Resumes unfinished work after a time gap on the same or new device, without an explicit live transfer trigger.

## 11. Benefits

- [Source] Removes the friction of re-finding the product, signing in again, and navigating back to the exact step.
- [Source] Preserves user momentum at the moment they are motivated to finish.

## 12. Drawbacks and trade-offs

- [Source] A QR code or handoff link can be photographed or forwarded if not tightly scoped and short-lived.
- [Inferred] Adds state-sync complexity when users edit or advance the flow on both devices.

## 13. User expectations

- [Source] Users expect to land directly on the exact step or draft they left, with their entered data intact.
- [Source] Users expect the first device to update automatically once they finish on the second device.

## 14. Cognitive considerations

- [Source] Eliminates the memory and coordination burden of bridging multi-device workflows (Dearman & Pierce, 2008).

## 15. Relevant interaction states

- [Inferred] **Handoff offered:** Explains why switching helps and offers QR/link transfer alongside staying on current device.
- [Inferred] **Waiting / in transit:** First device indicates handoff link sent or QR active; awaits confirmation.
- [Inferred] **Active on target device:** Target device confirms account/device and restores exact state; first device reflects active handoff.
- [Inferred] **Completed / expired:** First device updates on completion, or clearly handles expired single-use tokens.

## 16. Accessibility considerations

- [External standard] Never rely solely on a QR code for handoff; always provide an accessible alternative such as an email/SMS link or manual code entry (WCAG 2.2).
- [External standard] Announce cross-device status updates on the originating screen via an ARIA live region.
- **Keyboard & focus:** Make copy-link, send-to-device, and QR-modal close controls operable via `Tab`/`Enter`/`Escape`, restoring focus to the handoff trigger when closed. `[External standard]`

## 17. Responsive considerations

- [Inferred] Tailor the handoff direction to the current viewport (e.g., show QR code on desktop to move to mobile; offer "Send link to computer" on mobile).

## 18. Content and information requirements

- [Source] Clear reason why the other device is better for the step.
- [Source] Account and device confirmation on the receiving end before exposing sensitive data.
- [Source] Live status feedback on the originating device.
- **Information architecture placement:** Surface handoff triggers contextually inside the active task header or account session menu rather than burying them in deep settings. `[Original recommendation]`

## 19. Typical implementation concerns

- [Source] Track handoff completion rate on the second device, time between handoff and resume, overall task completion compared with single-device users, and abandoned handoffs.
- [Source] Enforce short expiry and single-use consumption on handoff tokens.
### Verification criteria
- Verify handoff links/QR/codes expire safely, require proper authentication for private sessions, preserve draft state across devices, and offer a keyboard-accessible copy/email fallback. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Telling mobile users "Continue on desktop" with no link or state transfer.
- [Source] Dropping the user on the generic home page after handoff instead of the exact step.
- [Source] Leaving long-lived or reusable session tokens in QR codes or URLs.

## 21. Related patterns

- [Resume Prompt](resumeprompt.md)
- [Magic Login Link](magicloginlink.md)

## 22. Ethical considerations

- [Source] Protect user security on shared devices by confirming the target account/device and expiring handoff links quickly after single use.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/DeviceHandoff
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** Dearman, D., & Pierce, J. S. (2008). It's on my other computer! Computing with multiple devices. *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems*, 767-776. https://doi.org/10.1145/1357054.1357177
