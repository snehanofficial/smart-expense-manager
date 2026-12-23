# Account Registration

## 1. Pattern identity

- **Name:** Account Registration
- **Also known as:** Sign up wall, Sign-In Wall, User Sign-Up
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Getting in
- **Canonical URL:** https://ui-patterns.com/patterns/AccountRegistration
- **Source completeness:** Complete

## 2. Problem it addresses

The product needs to identify the active user to deliver personalized experiences, save user-specific data, protect private information, or enable transactions, without prematurely blocking browsing or overwhelming newcomers with unnecessary form fields `[Source]`.

## 3. Primary user goal

Gain persistent access to saved state, personalized content, restricted features, or purchase workflows with minimal friction and clear understanding of what registration provides `[Source]`, `[Inferred]`.

## 4. Underlying interaction model

Gate-and-authenticate model: the user transitions from an anonymous or unauthenticated state to an identified session by submitting credentials (or linking an external identity) when they reach an action or area that requires identity `[Source]`.

## 5. How the pattern works

1. Place visible, clearly labeled "Sign up" and "Sign in" entry points at persistent navigation locations and at key points of action (such as commenting or checkout) `[Source]`.
2. Communicate concrete user benefits for creating an account (for example, order tracking, saving preferences, or managing reservations) `[Source]`.
3. Keep form requirements minimal: collect only essential fields (typically email/username and password) and explain any non-obvious data requests `[Source]`.
4. Provide inline validation, such as real-time username availability checks and a password strength meter, so errors are caught before submission `[Source]`.
5. Support password recovery ("Forgot password") and optionally offer social sign-in to bypass creating a new password `[Source]`.
6. After authentication completes, redirect the user back to the exact page or action they came from `[Source]`.

## 6. When to use it

- When access to specific content or features must be restricted or role-controlled `[Source]`.
- When contextual or personalized experiences depend on user identity, location, timezone, preferences, or prior activity `[Source]`.
- When user-owned data (such as wish lists, billing details, or saved work) must be persisted across sessions and protected `[Source]`.
- When pricing, permissions, or displayed information vary per user `[Source]`.

## 7. When not to use it

- Before users have had a chance to explore what the product offers (premature sign-in walls on browsing) `[Source]`.
- When the typical user workflow is anonymous and does not require a persistent relationship or saved account state `[Source]`.
- When a lower-friction entry pattern such as guest checkout or deferred registration can satisfy the immediate task `[Source]`, `[Inferred]`.

## 8. Conditions and prerequisites

- Backend authentication, session management, and secure credential storage `[Inferred]`.
- Clear privacy and data-usage rationale for every requested personal field `[Source]`.
- Return-to-origin redirect handling so users do not lose context after signing in `[Source]`.

## 9. Common variations

- **Inline or modal sign-in at point of action:** Triggering registration/login only when the user attempts a gated action like commenting or saving `[Source]`.
- **Dedicated registration page:** Full-page form with benefit statements, validation feedback, and social login alternatives `[Source]`, `[Inferred]`.
- **Hybrid registration with social login:** Offering third-party identity providers alongside traditional email/password fields `[Source]`.

## 10. Alternative patterns

- [Lazy Registration](lazyregistration.md): Lets users interact and accumulate value before creating an account `[Source]`, `[Inferred]`.
- [Social Login](sociallogin.md): Replaces new username/password creation with an existing identity provider `[Source]`.
- [Magic Login Link](magicloginlink.md): Replaces passwords with a one-time email link or code `[Inferred]`.
- [Guest Access](guestaccess.md): Lets recipients act on shared items without registering `[Inferred]`.

## 11. Benefits

- Identifies users, visit frequency, and usage patterns `[Source]`.
- Enables persistent storage of user preferences, billing info, wish lists, and saved work `[Source]`.
- Supports differentiated access rights, pricing, and personalized content `[Source]`.

## 12. Drawbacks and trade-offs

- Creating a username and password imposes cognitive load and interrupts the user's primary task `[Source]`.
- Overly strict password rules or excessive profile questions cause abandonment and distrust `[Source]`.
- Requiring registration too early drives away visitors who have not yet seen the product's value `[Source]`.

## 13. User expectations

- Users expect to browse and evaluate a site before being asked to register `[Source]`.
- Users expect clear explanations for why personal data (such as a phone number) is requested `[Source]`.
- Users expect to be returned to their previous page or pending action immediately after signing in `[Source]`.

## 14. Cognitive considerations

- Inventing a new username and password diverts attention away from the user's actual goal `[Source]`.
- Instant feedback (availability checks, password strength meters) reduces trial-and-error frustration compared to post-submit error pages `[Source]`.
- Privacy skepticism increases when forms ask for details unrelated to the immediate benefit `[Source]`.

## 15. Relevant interaction states

- Unauthenticated browsing state (clear Sign-in / Sign-up triggers visible) `[Source]`.
- Active form entry (real-time availability and password strength feedback) `[Source]`.
- Validation error or recovery state (clear error messages, "Forgot password" link) `[Source]`, `[Inferred]`.
- Post-authentication redirect state (returning to the originating action) `[Source]`.

## 16. Accessibility considerations

- Associate every input with a programmatic `<label>`, clear format instructions, and `aria-describedby` error/requirement messages `[External standard]`.
- Ensure password strength indicators and real-time availability statuses are announced to screen readers via live regions and not conveyed by color alone `[External standard]`.
- Support keyboard navigation and password managers via standard `autocomplete` attributes (`username`, `new-password`, `current-password`) `[External standard]`.
- **Focus management:** Move focus to the first invalid field or an error summary banner on failed submit so keyboard and screen-reader users locate corrections immediately. `[External standard]`

## 17. Responsive considerations

- Keep form fields single-column with large touch targets and appropriate mobile keyboard types (`type="email"`) `[External standard]`.
- Avoid hiding primary Sign-in / Sign-up controls behind collapsed menus on key action screens `[Inferred]`.

## 18. Content and information requirements

- Explicit benefit statements explaining why registration helps the user `[Source]`.
- Plain-language username and password rules displayed up front `[Source]`.
- Justification copy for any sensitive or optional personal fields `[Source]`.
- Clear labels for primary actions ("Register new account", "Sign in", "I forgot my password") `[Source]`.

## 19. Typical implementation concerns

- Matching password complexity rules to actual security risk rather than arbitrary restrictions `[Source]`.
- Preserving intended destination URL or pending form payload across the login/registration redirect `[Source]`.
- Asynchronous username/email availability checks without leaking sensitive account enumeration details in high-security contexts `[Inferred]`.
### Verification criteria
- Verify all required fields have persistent visible labels, specific inline error messages (`aria-describedby`), and preserved input values on server/validation error. `[External standard]` `[Original recommendation]`
- Verify keyboard focus moves logically through fields, password visibility/rules, and submit action without unexpected focus jumps. `[External standard]`
- Verify duplicate-submit protection during registration requests and server-side validation parity. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **Premature sign-in wall:** Forcing registration before users can browse products or see value `[Source]`.
- **Hidden entry points:** Burying Sign-in or Sign-up buttons where returning or ready users cannot find them `[Source]`.
- **Interrogation forms:** Asking for phone numbers, income, or marketing interests during initial signup `[Source]`.
- **Context loss:** Dropping the user on a generic homepage instead of returning them to the comment, cart, or page they started from `[Source]`.

## 21. Related patterns

- [Social Login](sociallogin.md)
- [Magic Login Link](magicloginlink.md)
- [Lazy Registration](lazyregistration.md)
- [Deferred Verification](deferredverification.md)
- [Password Strength Meter](passwordstrengthmeter.md)

## 22. Ethical considerations

- Never collect personal data without a legitimate functional need and transparent explanation `[Source]`.
- Avoid dark-pattern walls that trap users into creating accounts for tasks that could remain anonymous `[Source]`, `[Inferred]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/AccountRegistration
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
