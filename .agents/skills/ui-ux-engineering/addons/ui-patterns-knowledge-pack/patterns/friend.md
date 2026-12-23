# Friend

## 1. Pattern identity

- **Name**: Friend
- **Also known as**: None stated in source
- **Type**: UI Interaction Pattern
- **Category**: Social
- **Subcategory**: Social interactions
- **Canonical URL**: https://ui-patterns.com/patterns/friend
- **Source completeness**: incomplete (Rationale section is absent on the source page)

## 2. Problem it addresses

Users need to establish a mutually agreed, two-way personal connection with another person on the platform [Source].

## 3. Primary user goal

Connect symmetrically with trusted people so both parties can share richer content and interactions within a closed circle [Source].

## 4. Underlying interaction model

Symmetric mutual-consent handshake: one user sends a friend request and the other must accept it before the two-way relationship (and elevated sharing/interaction permissions) becomes active [Source].

## 5. How the pattern works

1. Allow a user to send a friend request to another user [Source, Inferred].
2. Require the recipient to accept (or decline) the request to form a mutually agreed two-way connection [Source].
3. Once connected, unlock mutual access to shared content, actions, and communication [Source].

## 6. When to use it

- Use when users need a closed, mutually consented circle of people to interact and share content with [Source].

## 7. When not to use it

- Do not use when asymmetric, topic-based, or one-way content curation is desired; use [Follow](follow.md) instead [Source, Inferred].

## 8. Conditions and prerequisites

- User accounts/profiles and a request-acceptance notification or management flow [Inferred].

## 9. Common variations

- Standard send-request / accept / decline / unfriend lifecycle [Source, Inferred].

## 10. Alternative patterns

- [Follow](follow.md) for one-way, non-mutual subscriptions to people, topics, or channels [Source].

## 11. Benefits

- Establishes mutual trust and a more personal connection than one-way following, enabling richer private sharing between both parties [Source].

## 12. Drawbacks and trade-offs

- Rationale is not explicitly documented in the source [Source].
- Requires both parties to be on the platform and agree, creating higher friction than one-way following [Source, Inferred].

## 13. User expectations

Users expect clear request status (pending vs. connected), the ability to decline or remove connections quietly, and privacy boundaries around friend-only content [Inferred].

## 14. Cognitive considerations

Mutual consent aligns with real-world reciprocal social norms, signaling higher personal trust than public following [Source, Inferred].

## 15. Relevant interaction states

- Not connected ("Add friend") [Inferred].
- Request pending (sent / awaiting response) [Inferred].
- Incoming request (accept / decline) [Inferred].
- Connected ("Friends" / unfriend option) [Source, Inferred].

## 16. Accessibility considerations

- Use clear button labels that reflect the current relationship state (e.g., "Send friend request to Alex", "Friend request sent") [External standard].
- **Keyboard & focus:** Ensure Add/Accept/Decline/Unfriend buttons are native `<button>` controls operable with `Enter`/`Space`, maintaining logical focus on the updated connection row (or confirming unfriend with focus restoration). `[External standard]`

## 17. Responsive considerations

- Keep friend request actions prominent on profile headers and easy to tap on mobile [Inferred].

## 18. Content and information requirements

- Requester identity (name, avatar, optional mutual context) and clear accept/decline controls [Inferred].
- **Information architecture placement:** Separate incoming friend requests, active connections, and blocked users into clear sub-views under Contacts/Profile. `[Original recommendation]`

## 19. Typical implementation concerns

- Handling simultaneous mutual requests cleanly and ensuring unfriending or blocking revokes shared access immediately [Inferred].
### Verification criteria
- Verify friend request, accept, decline, and unfriend controls expose explicit state labels (`aria-pressed` or clear action text), handle async errors with rollback, and enforce mutual privacy rules server-side. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Notifying someone when they are unfriended or declined, creating unnecessary social friction [Inferred].
- Conflating symmetric "Friend" access with public "Follow" access without clear privacy indicators [Inferred].

## 21. Related patterns

- [Follow](follow.md)
- [Friend list](friend-list.md)
- [Invite friends](invite-friends.md)
- [Chat](direct-messaging.md)

## 22. Ethical considerations

Allow users to decline requests, unfriend, and block others discreetly without alerting the other party [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/friend
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
