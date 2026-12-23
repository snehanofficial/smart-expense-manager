# Tip A Friend

## 1. Pattern identity

- **Name**: Tip A Friend
- **Also known as**: Tell a friend
- **Type**: UI Interaction Pattern
- **Category**: Miscellaneous
- **Subcategory**: Increasing frequency
- **Canonical URL**: https://ui-patterns.com/patterns/TipAFriend
- **Source completeness**: complete

## 2. Problem it addresses

Users want to share a specific item or formatted piece of content from a site with a peer, especially when raw copy-pasting would be awkward or lose formatting [Source].

## 3. Primary user goal

Send a readable summary or link of an interesting page/item to a friend along with a personal note [Source].

## 4. Underlying interaction model

Guided email-referral form: clicking a "Tip a friend" / "Send to a friend" trigger opens a compact form for sender/recipient details and a private message, which sends a cleanly formatted email [Source].

## 5. How the pattern works

1. Place a clear trigger link ("Tip a friend", "Send this to a friend", or "Share this with a friend") on shareable content [Source].
2. Open a form collecting the sender's info, the recipient's email, and an optional personal note [Source].
3. Send an email containing a cleanly formatted summary of the content (or link) plus the user's message [Source].

## 6. When to use it

- Use when content is formatted in a way that is hard to copy-paste cleanly into an email [Source].
- Use when users are likely to find specific items worth recommending to peers [Source].

## 7. When not to use it

- Do not use if the feature merely sends a bare link in an empty email, as users can copy-paste a URL faster on their own [Source].

## 8. Conditions and prerequisites

- Outbound email delivery with spam/rate-limit protection and content worth summarizing [Source, Inferred].

## 9. Common variations

- Formatted content digest email + personal note [Source].
- Native OS share sheet or direct social share buttons (modern equivalent for mobile/web) [Inferred].

## 10. Alternative patterns

- [Invite friends](invite-friends.md) when inviting someone to join the application itself rather than sharing a specific content item [Inferred].
- [Auto-sharing](auto-sharing.md) for automatic background sharing of routine activity [Inferred].

## 11. Benefits

- Makes sharing complex or structured content (such as listings, recipes, or comparisons) effortless and readable [Source].

## 12. Drawbacks and trade-offs

- Low utility if it only wraps a plain URL; susceptible to spam abuse if open to unauthenticated users without throttling [Source, Inferred].

## 13. User expectations

Users expect clarity on what email will be sent, confirmation after sending, and assurance that their friend's email will not be added to marketing lists [Inferred].

## 14. Cognitive considerations

Pre-formatting the shared content saves the user effort compared to manually summarizing and fixing broken copy-paste layouts [Source].

## 15. Relevant interaction states

- Trigger link visible [Source].
- Form open (entering recipient, sender, note) [Source].
- Sending / sent confirmation [Inferred].
- Validation or delivery error [Inferred].

## 16. Accessibility considerations

- Label all form fields clearly, manage focus properly if opened in a modal, and announce submission success or errors via `aria-live` [External standard].
- **Keyboard & focus:** Ensure share triggers, copy-link buttons, and email form fields operate via `Tab`/`Enter`/`Space`, and trap/restore focus if opened inside a share modal. `[External standard]`

## 17. Responsive considerations

- Present the form cleanly in a single-column layout or modal on mobile, or complement with native Web Share API where supported [Inferred].

## 18. Content and information requirements

- Clear trigger label, sender/recipient fields, optional personal message, and privacy reassurance [Source, Inferred].

## 19. Typical implementation concerns

- Preventing open-relay spam abuse (rate limiting, optional CAPTCHA/auth, escaping personal messages in HTML emails) [Inferred].
### Verification criteria
- Verify share actions include a zero-friction copy-link or OS Web Share option alongside email, never store/spam recipient emails without consent, and restore focus cleanly if opened in a modal/popover. `[External standard]` `[Platform convention]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Subscribing the recipient friend to marketing newsletters without consent [Inferred].
- Offering a multi-field form just to email a raw URL with no added formatting value [Source].

## 21. Related patterns

- [Invite friends](invite-friends.md)
- [Auto-sharing](auto-sharing.md)

## 22. Ethical considerations

Never store or market to the recipient friend's email address; use it strictly for the single requested message [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/TipAFriend
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
