# Permission Priming

## 1. Pattern identity

- **Name:** Permission Priming
- **Also known as:** Pre-permission Prompt, Permission Rationale, Soft Ask
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Setting up
- **Canonical URL:** https://ui-patterns.com/patterns/PermissionPriming
- **Source completeness:** Complete

## 2. Problem it addresses

Operating system permission dialogs (notifications, location, camera) provide no product context, and once a user denies the system prompt, it is difficult to re-trigger `[Source]`.

## 3. Primary user goal

Understand why a permission is helpful right when it is needed, and decide comfortably before triggering the irreversible OS prompt `[Source]`.

## 4. Underlying interaction model

Two-step soft ask: the app presents a native-to-app rationale screen explaining the user benefit and offering an easy decline ("Not now"); only if the user accepts does the app invoke the OS permission dialog `[Source]`.

## 5. How the pattern works

1. Wait until the user reaches a feature that needs the permission, or right after they make a related commitment (such as setting a daily goal) `[Source]`.
2. Show your own clearly branded priming screen explaining the benefit to the user in one sentence (what they get, not what the app needs) `[Source]`.
3. Tell the user what will happen next in the OS dialog (for example, "Select Allow on the next step") `[Source]`.
4. Provide a prominent, easy-to-choose decline option ("Not now" / "Not right now") so users who are not ready do not burn the one-time OS prompt `[Source]`.
5. If the user declines the soft ask, let them continue and re-offer later in context; if they already denied at the OS level, explain how to enable it in device settings `[Source]`.

## 6. When to use it

- When a feature requires a system permission (notifications, location, camera) `[Source]`.
- When the value of granting the permission is not self-evident at the moment of asking `[Source]`.

## 7. When not to use it

- When the permission is unnecessary for what the user is currently doing `[Source]`.

## 8. Conditions and prerequisites

- OS permission APIs and detection of prior denial state (to show settings instructions instead of a dead prompt) `[Source]`, `[Inferred]`.

## 9. Common variations

- **End-of-signup priming:** Explaining notifications at the end of onboarding with general benefit copy `[Source]`.
- **Contextual / post-action priming:** Asking right after the user completes a first activity or sets a goal, tying the permission directly to that action `[Source]`.

## 10. Alternative patterns

- Asking directly with the OS dialog only when the user taps an unmistakable hardware action (such as tapping a camera shutter button) `[Inferred]`.

## 11. Benefits

- Preserves the limited OS permission prompt when users are not ready `[Source]`.
- Increases grant rates by pairing timing (Kairos) with clear user benefit `[Source]`.

## 12. Drawbacks and trade-offs

- Adds one extra screen before the OS dialog `[Inferred]`.
- If the priming screen looks manipulative or hides the decline button, it damages user trust `[Source]`.

## 13. User expectations

- Users expect to know why an app wants notifications, location, or camera access before seeing a system popup `[Source]`.
- Users expect "Not now" to work cleanly without blocking the rest of the app `[Source]`.

## 14. Cognitive considerations

- Leverages Kairos: asking at the exact moment motivation and context align yields higher acceptance `[Source]`.
- Framing around user goals ("remind you to practice so it becomes a habit") outperforms generic app requests `[Source]`.

## 15. Relevant interaction states

- Soft-ask priming state (benefit copy, accept CTA, first-class decline CTA) `[Source]`.
- OS system dialog overlay state `[Source]`.
- Deferred/declined state (app continues normally; re-prompted later in context) `[Source]`.
- Previously OS-denied state (instructions to open system settings) `[Source]`.

## 16. Accessibility considerations

- Ensure both the accept and decline buttons on the priming screen have equal keyboard reachability and clear, honest labels `[External standard]`.
- **Focus management:** If priming uses a modal/sheet before the OS prompt, trap focus while open, close on `Escape` (deferring safely), and return focus to the triggering action. `[External standard]`

## 17. Responsive considerations

- Position any visual guidance (such as pointing toward the OS "Allow" button) carefully across different OS versions and screen sizes, or rely on clear text instructions `[Inferred]`.

## 18. Content and information requirements

- One-sentence user benefit statement `[Source]`.
- Frequency/expectation cue where relevant (for example, "occasional nudge") `[Source]`.
- Brief preview of the upcoming OS dialog `[Source]`.
- Clear secondary decline label `[Source]`.
- **Information architecture placement:** Place priming immediately adjacent to the user action that requires the device capability rather than clustering unrelated permission prompts at app launch. `[Original recommendation]`

## 19. Typical implementation concerns

- Checking current OS permission status before showing the priming screen so already-granted or permanently-denied users see the right state `[Source]`, `[Inferred]`.
- Tracking both permission grant rate and actual usage of the permission-dependent feature `[Source]`.
### Verification criteria
- Verify the priming prompt explains user benefit clearly, offers a real decline/later path without dark-pattern guilt copy, and triggers the OS prompt only after explicit affirmative action. `[Platform convention]` `[Original recommendation]`
- Verify the app continues functioning gracefully and explains how to re-enable in OS/browser settings when permission is denied. `[Platform convention]`

## 20. Failure modes and anti-patterns

- **Cold launch ambush:** Triggering OS permission dialogs on first app open before the user has seen the product `[Source]`.
- **Fake system dialog:** Styling the priming screen to impersonate the OS popup `[Source]`.
- **Hidden or shamed decline:** Hiding "Not now" or using manipulative guilt copy `[Source]`.

## 21. Related patterns

- [Kairos](kairos.md)
- [Onboarding Carousel](onboardingcarousel.md)

## 22. Ethical considerations

- Never disguise a priming screen as an OS dialog or hide the decline option; respect user refusal without nagging `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/PermissionPriming
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
