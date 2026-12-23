# Magic Login Link

## 1. Pattern identity

- **Name:** Magic Login Link
- **Also known as:** Magic Link, Passwordless Login, Email Sign-in Link, One-time Code
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Getting in
- **Canonical URL:** https://ui-patterns.com/patterns/MagicLoginLink
- **Source completeness:** Complete

## 2. Problem it addresses

Users want to sign up or sign in without creating, remembering, or resetting a password `[Source]`.

## 3. Primary user goal

Authenticate quickly using only an email address, without password overhead `[Source]`.

## 4. Underlying interaction model

Out-of-band email token verification: the user submits an email address, receives a single-use, time-limited link or short code in their inbox, and exchanges it to establish an authenticated session `[Source]`, `[Inferred]`.

## 5. How the pattern works

1. Present a single email-address input instead of email plus password fields `[Source]`.
2. Send an email containing a single-use, short-lived login link and/or a short numeric code `[Source]`.
3. Immediately tell the user what to expect: sender name, subject line, expiration window, plus actions to resend or edit a mistyped email `[Source]`.
4. When the user clicks the link (or enters the code), sign them in and return them directly to the page or draft they started from `[Source]`.
5. Keep trusted personal devices signed in for a reasonable duration so users do not repeat the inbox detour frequently `[Source]`.
6. Optionally provide a secondary "Create password instead" fallback for users who cannot access email on the current device `[Source]`.

## 6. When to use it

- When users sign in infrequently and are prone to forgetting passwords between visits `[Source]`.
- When the target audience reliably checks email on the device they are using `[Source]`.
- When you want to verify the user's email address as part of the sign-in step `[Source]`.

## 7. When not to use it

- When users must log in multiple times per day or on shared devices where opening personal email is impractical `[Source]`.
- When email delivery for your audience is slow or unreliable `[Source]`.
- When the first session should start immediately without an inbox interruption `[Source]`.

## 8. Conditions and prerequisites

- Fast, reliable transactional email infrastructure with high deliverability `[Source]`, `[Inferred]`.
- Single-use, short-lived tokens (for example, 15-minute expiry) bound to the requesting session/device where possible `[Source]`.
- Protection against corporate email link scanners pre-consuming single-use URLs (by requiring a confirm button click on the landing page, or supporting numeric codes) `[Source]`.

## 9. Common variations

- **Link + numeric code:** Sending both a clickable link (for same-device email) and a short code (for cross-device entry) `[Source]`.
- **Magic link with password fallback:** Defaulting to passwordless login while keeping a secondary password option `[Source]`.

## 10. Alternative patterns

- [Social Login](sociallogin.md): Uses a third-party identity provider instead of email `[Source]`.
- [Account Registration](accountregistration.md): Traditional email and password form `[Source]`.
- [Lazy Registration](lazyregistration.md): Lets users try the product before providing an email address `[Source]`.
- [Device Handoff](devicehandoff.md): Transfers an active task across devices rather than just identity `[Source]`.

## 11. Benefits

- Eliminates password creation, password rules, and password-reset flows `[Source]`.
- Verifies the user's email address automatically during sign-in `[Source]`.
- Reduces signup to a single email field `[Source]`.

## 12. Drawbacks and trade-offs

- Switching to an inbox interrupts flow and risks distraction or spam-folder delays `[Source]`.
- Security of the account depends on the security of the user's email inbox `[Source]`.
- Corporate email security scanners can pre-fetch and invalidate single-use links `[Source]`.

## 13. User expectations

- Users expect the email to arrive within seconds, with clear sender/subject details so they can find it `[Source]`.
- Users expect to land back in the exact workflow or state they left before opening their inbox `[Source]`.
- Users expect a simple way to fix a typo in their email address or resend the link `[Source]`.

## 14. Cognitive considerations

- Removes the memory burden of inventing and recalling passwords `[Source]`.
- Context-switching to an inbox creates an attention break that must be bridged with clear post-submit instructions `[Source]`.

## 15. Relevant interaction states

- Email entry state `[Source]`.
- "Check your inbox" waiting state (showing target address, sender/subject hint, expiry, resend, and edit-email controls) `[Source]`.
- Link confirmation state (button to complete sign-in so scanners do not consume the token) `[Source]`.
- Expired/invalid token state with one-click resend `[Inferred]`.

## 16. Accessibility considerations

- Ensure the numeric code input supports autocomplete (`one-time-code`) and clear focus/error announcements `[External standard]`.
- Provide accessible status updates when a new link or code is resent `[External standard]`.
- **Keyboard & focus:** Support `Enter` form submission on the email field, keep resend/change-email controls keyboard-reachable, and announce link-sent confirmation without shifting focus unexpectedly. `[External standard]`

## 17. Responsive considerations

- Support cross-device flows via short numeric codes when a user starts on desktop and checks email on mobile (or vice versa) `[Source]`.

## 18. Content and information requirements

- Clear instructions on the waiting screen: sender address, subject line, and validity period `[Source]`.
- Explicit expiry notice inside the email itself `[Source]`.
- Secondary fallback copy if password login is offered `[Source]`.

## 19. Typical implementation concerns

- Mitigating email link-scanner pre-clicks via a two-step confirm page on the magic link URL `[Source]`.
- Monitoring link-to-signin conversion rates and time-to-signin to detect deliverability issues `[Source]`.
- Preserving pre-login application state across the email detour `[Source]`.
### Verification criteria
- Verify submitting an email shows an immediate pending state, confirms delivery without disclosing whether an account exists (where privacy policy requires), and handles expired/reused tokens gracefully. `[Original recommendation]`
- Verify cross-device link opening and resend-cooldown controls work via keyboard and announce status updates via `aria-live="polite"`. `[External standard]`

## 20. Failure modes and anti-patterns

- **Silent waiting screen:** Saying "Check your email" without stating the address, sender, subject, or offering a resend/edit option `[Source]`, `[Inferred]`.
- **Scanner-vulnerable auto-login:** Consuming the token on a raw HTTP GET request so security scanners invalidate the link before the user clicks `[Source]`.
- **State reset:** Dropping the user onto a blank home screen after they click the magic link `[Source]`.

## 21. Related patterns

- [Account Registration](accountregistration.md)
- [Social Login](sociallogin.md)
- [Deferred Verification](deferredverification.md)
- [Lazy Registration](lazyregistration.md)
- [Device Handoff](devicehandoff.md)

## 22. Ethical considerations

- Communicate clearly how long links remain valid and keep session durations transparent on shared vs. personal devices `[Source]`, `[Inferred]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/MagicLoginLink
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
