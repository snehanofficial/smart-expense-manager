# Deferred Verification

## 1. Pattern identity

- **Name:** Deferred Verification
- **Also known as:** Delayed Email Verification, Verify Later
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Getting in
- **Canonical URL:** https://ui-patterns.com/patterns/DeferredVerification
- **Source completeness:** Complete

## 2. Problem it addresses

Forcing users to verify their email address before entering the product sends them to their inbox at peak motivation, causing many to get distracted and never return `[Source]`.

## 3. Primary user goal

Start using the product immediately after signup and complete email verification only when an action genuinely requires a confirmed address `[Source]`.

## 4. Underlying interaction model

Optimistic access with capability gating: an account is created and usable immediately in an unverified state, while a non-blocking reminder persists and high-risk or outbound actions are gated until email confirmation completes `[Source]`, `[Inferred]`.

## 5. How the pattern works

1. Send the verification email immediately upon signup, but drop the user straight into the product rather than a blocking "Check your inbox" wall `[Source]`.
2. Display a calm, dismissible banner showing where the email was sent and a "Resend" action `[Source]`.
3. Gate only actions that affect other people, incur cost, or export/automate data (such as sending invites, publishing, paying, or running agents) `[Source]`.
4. When a gated action is triggered, explain the specific benefit or reason verification is required right next to that action `[Source]`.
5. Once the user verifies, return them to their exact in-progress work with all prior edits preserved `[Source]`.

## 6. When to use it

- When the user's first session can deliver value without a confirmed email address `[Source]`.
- When users sign up in brief windows of opportunity (such as on mobile or between meetings) `[Source]`.

## 7. When not to use it

- When unverified accounts create immediate abuse vectors, such as sending spam invitations or messages `[Source]`.
- When the product cannot deliver any value until it contacts the user via email `[Source]`.

## 8. Conditions and prerequisites

- Clear permission boundary separating safe solo actions from gated outbound/billable actions `[Source]`.
- State preservation so work created before verification is retained seamlessly `[Source]`.
- Account retention policy communicated if an address remains unverified `[Source]`.

## 9. Common variations

- **Banner + contextual action gate:** A dismissible top banner for passive reminders paired with an inline gate when attempting restricted actions `[Source]`.
- **Time-boxed unverified grace period:** Allowing full or partial solo use for a stated period before requiring confirmation `[Source]`, `[Inferred]`.

## 10. Alternative patterns

- [Lazy Registration](lazyregistration.md): Defers creating an account altogether rather than just deferring email confirmation `[Source]`.
- [Magic Login Link](magicloginlink.md): Combines sign-in and email verification into a single step, removing any separate verification step `[Source]`.

## 11. Benefits

- Keeps the user inside the product during their initial window of high motivation `[Source]`.
- Increases willingness to verify later because the user has already invested effort in the product `[Source]`.
- Reduces drop-off caused by inbox distractions and email delivery delays `[Source]`.

## 12. Drawbacks and trade-offs

- Mistyped or unauthorized email addresses remain unconfirmed until verification occurs `[Source]`.
- Requires engineering effort to enforce capability gates across sensitive endpoints `[Inferred]`.

## 13. User expectations

- Users expect to enter the product right after signing up without an immediate inbox detour `[Source]`.
- Users expect any verification prompt to explain why it is needed for the specific action they just requested `[Source]`.
- Users expect their draft work to still be there after clicking the verification link `[Source]`.

## 14. Cognitive considerations

- Leverages Kairos (acting during the user's window of opportunity) rather than interrupting momentum `[Source]`.
- Leverages Commitment and Consistency: users who have already built something in the product are more willing to complete a small verification step to protect or extend their work `[Source]`.

## 15. Relevant interaction states

- Unverified active state (dismissible banner visible, solo features unlocked) `[Source]`.
- Contextual gate state (inline modal or prompt when attempting a restricted action) `[Source]`.
- Verified state (banner removed, all gated actions unlocked, user returned to prior context) `[Source]`.

## 16. Accessibility considerations

- Ensure the dismissible verification banner uses an appropriate non-intrusive landmark or status role and has a keyboard-accessible close and resend button `[External standard]`.
- When a gated action triggers a verification prompt, move focus cleanly to the prompt and announce the requirement `[External standard]`.

## 17. Responsive considerations

- Keep the verification banner compact on mobile viewports so it does not push core workspace controls off-screen `[Source]`, `[External standard]`.

## 18. Content and information requirements

- Banner copy naming the destination email address and offering a "Resend" link `[Source]`.
- Benefit-oriented gate copy (for example, "To run this action, confirm your email") rather than bare commands `[Source]`.
- Notice of how long unverified accounts remain active `[Source]`.

## 19. Typical implementation concerns

- Enforcing unverified-account restrictions on the server side, not just in UI controls `[Inferred]`.
- Moving reminders out of the UI into follow-up emails after a few days so the banner does not become permanent clutter `[Source]`.
- Tracking both activation rate and eventual verification rate to ensure the banner works `[Source]`.
### Verification criteria
- Verify newly registered users can reach the core workspace immediately while high-risk actions (billing, public publishing, role invites) enforce server-side verification gates cleanly. `[Original recommendation]`
- Verify persistent non-blocking verification banners remain keyboard-dismissible or focus-safe and support resending expired verification emails. `[External standard]`

## 20. Failure modes and anti-patterns

- **Alarming, non-dismissible banner:** Turning a calm reminder into a persistent, stressful blocker on every screen `[Source]`.
- **Contextless gate:** Saying "You must verify" without explaining what action or benefit it unlocks `[Source]`.
- **Losing pre-verification work:** Resetting the user's workspace or dropping them on a generic page after they click the link `[Source]`.

## 21. Related patterns

- [Lazy Registration](lazyregistration.md)
- [Magic Login Link](magicloginlink.md)
- [Account Registration](accountregistration.md)
- [Kairos](kairos.md)
- [Commitment and Consistency](commitment-consistency.md)

## 22. Ethical considerations

- Do not silently delete unverified user work without clear advance notice of account retention limits `[Source]`, `[Inferred]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/DeferredVerification
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
