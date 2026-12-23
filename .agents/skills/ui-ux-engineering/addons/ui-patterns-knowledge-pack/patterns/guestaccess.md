# Guest Access

## 1. Pattern identity

- **Name:** Guest Access
- **Also known as:** Guest Mode, Recipient View, Shared Link Access
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Getting in
- **Canonical URL:** https://ui-patterns.com/patterns/GuestAccess
- **Source completeness:** Complete

## 2. Problem it addresses

Recipients of a shared link or item are often forced to create an account before viewing or acting on it, causing many to abandon the interaction `[Source]`.

## 3. Primary user goal

View, comment on, approve, book, or reply to a shared object immediately without registering `[Source]`.

## 4. Underlying interaction model

Capability-URL access: a shareable link grants scoped, unauthenticated access directly to a specific object and its primary recipient action, with optional conversion to a full account afterward `[Source]`, `[Inferred]`.

## 5. How the pattern works

1. Open the shared object directly (document, video, booking page, or update) rather than a product marketing or signup page `[Source]`.
2. Make the primary recipient action immediately available without login (reading, commenting, booking, approving, or replying) `[Source]`.
3. Display who shared the item and any accompanying message so the recipient trusts the context `[Source]`.
4. Offer a subtle, persistent account option (such as "Get started free") or prompt for an account only when it gives the guest personal value (such as saving the item or receiving reply notifications) `[Source]`.
5. If the guest later signs up, carry over their guest comments, bookings, or replies into their new account `[Source]`.

## 6. When to use it

- When recipients only need to view, comment, approve, book, or reply `[Source]`.
- When the shared object is useful on its own without the rest of the product `[Source]`.
- When recipients are prospective users whose first impression should be the working product `[Source]`.

## 7. When not to use it

- When shared content is confidential and requires strict identity verification `[Source]`.
- When anonymous access could be abused `[Source]`.

## 8. Conditions and prerequisites

- Scoped link permissions (such as view-only vs. comment-only, plus optional link expiry) `[Source]`.
- Attribution mechanism to carry guest actions over if the recipient registers later `[Source]`.

## 9. Common variations

- **Read/comment guest view:** Shared documents or videos allowing immediate viewing and commenting `[Source]`.
- **Action-specific guest page:** Booking or approval pages where guests complete a single workflow without an account `[Source]`.

## 10. Alternative patterns

- [Lazy Registration](lazyregistration.md): Lets self-directed users try the product for their own work before registering `[Source]`.
- [Account Registration](accountregistration.md): Requires authentication before access `[Inferred]`.

## 11. Benefits

- Lets recipients experience the working product immediately instead of a signup form `[Source]`.
- Increases recipient response rates, which in turn brings the original sender back and reinforces their habit `[Source]`.
- Creates natural, value-driven signup conversion after the guest has benefited `[Source]`.

## 12. Drawbacks and trade-offs

- Open links can be forwarded to unintended viewers `[Source]`.
- Requires sender controls for link scope, expiry, and action limits `[Source]`.

## 13. User expectations

- Recipients expect a shared link to show the shared content immediately `[Source]`.
- Recipients expect to see who sent the link and what action is requested `[Source]`.

## 14. Cognitive considerations

- Leverages Reciprocation: delivering immediate utility before asking for registration makes recipients more receptive to signing up later `[Source]`.
- Avoids breaking trust and momentum with unexpected gates `[Inferred]`.

## 15. Relevant interaction states

- Direct guest view (shared object + primary action + sender attribution) `[Source]`.
- Post-action state (confirmation of comment/booking + optional value-based signup prompt) `[Source]`.
- Converted user state (guest activity preserved in new account) `[Source]`.

## 16. Accessibility considerations

- Ensure the shared object and primary guest action are keyboard-accessible and clearly labeled without requiring hidden hover controls `[External standard]`.
- Clearly announce guest status and any permission limits (such as read-only or comment-only) `[External standard]`.
- **Focus management:** When a guest view switches between read-only mode and an access-request or sign-in prompt, place focus cleanly on the newly revealed dialog or heading. `[External standard]`

## 17. Responsive considerations

- Shared links are frequently opened on mobile email or messaging apps; ensure the shared object and primary action work cleanly on small screens `[Inferred]`.

## 18. Content and information requirements

- Sender name and optional personal message `[Source]`.
- Immediate access to the shared item and primary action `[Source]`.
- Low-key account CTA ("Get started free", "Get notified about replies") `[Source]`.
- **Information architecture placement:** Route shared links directly to the target artifact view with a clear scoped capability banner and unobtrusive Sign-up/Request-access path in the header. `[Original recommendation]`

## 19. Typical implementation concerns

- Implementing unguessable capability tokens, expiration dates, and granular permissions (comment vs. edit) `[Source]`, `[Inferred]`.
- Tracking recipient action rate, time to first response, and guest-to-signup conversion `[Source]`.
### Verification criteria
- Verify guest sessions enforce server-side capability boundaries (read/comment/scoped edit) without relying on hidden UI buttons alone. `[Original recommendation]`
- Verify expired, revoked, or invalid share links render an explicit recovery screen with keyboard-accessible sign-in or access-request options. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **Blurred preview wall:** Showing a blurred or truncated preview behind a mandatory signup modal `[Source]`.
- **Mid-task registration gate:** Letting a guest start replying or booking, then demanding an account before submitting `[Source]`.
- **No sender context:** Dropping recipients onto an unattributed page where they cannot tell who shared it `[Source]`, `[Inferred]`.

## 21. Related patterns

- [Lazy Registration](lazyregistration.md)
- [Reciprocation](reciprocation.md)
- [Account Registration](accountregistration.md)

## 22. Ethical considerations

- Warn senders or provide clear access controls when generating open, forwardable links for sensitive content `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/GuestAccess
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
