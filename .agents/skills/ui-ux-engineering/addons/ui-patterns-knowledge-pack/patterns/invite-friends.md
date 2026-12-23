# Invite friends

## 1. Pattern identity

- **Name**: Invite friends
- **Also known as**: Find Friends
- **Type**: UI Interaction Pattern
- **Category**: Social
- **Subcategory**: Social interactions
- **Canonical URL**: https://ui-patterns.com/patterns/invite-friends
- **Source completeness**: complete

## 2. Problem it addresses

Users get more value from a social or collaborative application when their real-world friends are also using it, but those friends may not have joined yet [Source].

## 3. Primary user goal

Quickly invite friends to join the application so they can connect and share the experience together [Source].

## 4. Underlying interaction model

Low-friction referral flow: embedded during onboarding or in empty states, the UI lets users send an invitation link or email to known contacts with minimal steps [Source].

## 5. How the pattern works

1. Surface the invite prompt at moments where social context matters, such as during onboarding or inside a [Blank Slate](blankslate.md) [Source].
2. Keep the invitation flow short and effortless (for example, sharing an invite link or entering/selecting friend contacts) [Source].
3. Frame the invitation clearly as coming from the user, since people respond far better to requests from known peers than from strangers [Source].

## 6. When to use it

- Use when the product's value increases once a user can interact with friends [Source].
- Use when you want a low-friction way for users to bring friends onto the platform [Source].

## 7. When not to use it

- Do not force users to invite friends as a mandatory gate before they can try a product whose core value is single-player [Inferred].

## 8. Conditions and prerequisites

- A clear user benefit when friends join (more content, collaboration, or shared activity) [Source].

## 9. Common variations

- Onboarding step ("Find or invite friends") [Source].
- Empty-state / [Blank Slate](blankslate.md) prompt [Source].
- Shareable referral link or email/contact-picker form [Inferred].

## 10. Alternative patterns

- [Tip A Friend](tipafriend.md) for sharing a specific piece of content rather than inviting someone to join the application [Inferred].

## 11. Benefits

- Improves user retention and content richness by populating the user's social graph [Source].
- Drives organic user acquisition via trusted peer invitations [Source].

## 12. Drawbacks and trade-offs

- Aggressive or deceptive contact-importing flows damage user trust and feel like spam [Inferred].

## 13. User expectations

Users expect invitations to be optional, transparent about who gets contacted and what message is sent, and easy to skip [Inferred].

## 14. Cognitive considerations

People are more likely to accept requests from people they know and like, making peer-attributed invites more effective than generic marketing [Source].

## 15. Relevant interaction states

- Prompting / composing invite [Source, Inferred].
- Sending / copied invite link [Inferred].
- Skipped (when part of onboarding) [Inferred].
- Invite accepted / friend joined [Inferred].

## 16. Accessibility considerations

- Provide clear form labels, accessible skip/dismiss buttons in onboarding, and confirmation feedback via `aria-live` [External standard].
- **Keyboard & focus:** Make contact checkboxes, email inputs, copy-link buttons, and send triggers operable via keyboard, restoring focus cleanly if an invite modal closes. `[External standard]`

## 17. Responsive considerations

- Offer native share-sheet integration or one-tap link copy on mobile devices alongside email entry [Inferred].

## 18. Content and information requirements

- Clear explanation of why inviting friends helps, recipient input or shareable link, and a preview of the invitation message [Source, Inferred].
- **Information architecture placement:** Surface invite entry points inside Team/Contacts navigation and post-value collaboration moments without blocking solo workflows. `[Original recommendation]`

## 19. Typical implementation concerns

- Rate-limiting outbound invite emails to prevent abuse and tracking referral attribution cleanly [Inferred].
### Verification criteria
- Verify invites never auto-import or message entire contact lists without explicit per-contact selection, validate addresses/limits cleanly, and allow revoking pending invites. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Auto-emailing a user's entire address book without explicit per-contact confirmation [Inferred].
- Blocking onboarding progress until the user invites a quota of friends [Inferred].

## 21. Related patterns

- [Blank Slate](blankslate.md)
- [Friend](friend.md)
- [Friend list](friend-list.md)
- [Tip A Friend](tipafriend.md)

## 22. Ethical considerations

Never import contacts and send bulk invitations without explicit, informed user approval; always let users preview and control who is contacted [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/invite-friends
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
