# Chat

## 1. Pattern identity

- **Name**: Chat
- **Also known as**: Inbox, Direct Messaging, Private Messaging, Group Chat
- **Type**: UI Interaction Pattern
- **Category**: Social
- **Subcategory**: Social interactions
- **Canonical URL**: https://ui-patterns.com/patterns/direct-messaging
- **Source completeness**: complete

## 2. Problem it addresses

Users need a private, direct way to communicate with other individuals, groups, or the system itself inside the application [Source].

## 3. Primary user goal

Send, receive, and manage private text messages with specific people, groups, or automated assistants without leaving the platform [Source].

## 4. Underlying interaction model

Threaded or inbox-based messaging: dedicated views (or split panes) handle incoming messages (Inbox), sent history (Outbox/Sent), and message composition (New message) [Source].

## 5. How the pattern works

1. Provide an **Inbox** view listing recent messages received from other users [Source].
2. Provide an **Outbox / Sent** view (or unified thread view) showing messages sent by the user [Source].
3. Provide a **New message** composer where the user selects recipients, enters text, and triggers "Send" [Source].
4. Support one-on-one conversations, group chats, or system/bot interactions as needed [Source].

## 6. When to use it

- Use when users need to contact other users inside your system [Source].
- Use when private person-to-person or group communication is required [Source].

## 7. When not to use it

- Do not use when communication is meant to be public commentary on shared content (use comments or feeds instead) [Inferred].

## 8. Conditions and prerequisites

- Authenticated user identities and message delivery/notification infrastructure [Inferred].

## 9. Common variations

- Classic Inbox / Sent / Compose email-style views [Source].
- Real-time split-pane direct & group chat [Source, Inferred].
- Conversational bot/system chat interface for tasks or support [Source].

## 10. Alternative patterns

- [Activity Stream](activitystream.md) for public or semi-public broadcast updates [Inferred].
- [Tip A Friend](tipafriend.md) for one-off external email referrals [Inferred].

## 11. Benefits

- Supports private, direct collaboration and intimate social interaction without exposing personal contact details like email or phone numbers [Source, Inferred].

## 12. Drawbacks and trade-offs

- Requires moderation, spam/blocking controls, and unread-notification management [Inferred].

## 13. User expectations

Users expect reliable delivery, clear unread indicators, chronological message order, and controls to mute, block, or report unwanted senders [Inferred].

## 14. Cognitive considerations

Separating Inbox, Sent, and active thread views keeps conversation context clear and reduces missed replies [Source, Inferred].

## 15. Relevant interaction states

- Unread vs. read thread [Inferred].
- Composing / sending / failed-to-send message [Inferred].
- Empty inbox [Inferred].
- **Pending / delivery states:** Distinguish sending, sent, failed-to-send (with one-click retry and preserved draft text), and offline/reconnecting states clearly. `[Original recommendation]`

## 16. Accessibility considerations

- Announce incoming messages in active chats politely via `aria-live` without stealing focus from the message composer [External standard].
- Support keyboard navigation between conversation list and composer [External standard].

## 17. Responsive considerations

- Collapse desktop split-pane (thread list + active chat) into a two-step drill-down view on mobile screens [Inferred].

## 18. Content and information requirements

- Sender/recipient identity, message body, timestamp, and read/delivery status [Source, Inferred].

## 19. Typical implementation concerns

- Real-time transport (WebSockets/SSE) or polling, message persistence, and XSS sanitization of message text [Inferred].
### Verification criteria
- Verify incoming messages announce politely without stealing focus from the composer, preserve unsent drafts on network failure/retry, prevent duplicate message sends, and collapse master-detail panes cleanly on `320px` mobile viewports. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Allowing unsolicited direct messages from strangers with no block or privacy settings [Inferred].
- Losing unsent draft text when switching threads or losing connectivity [Inferred].

## 21. Related patterns

- [Friend list](friend-list.md)
- [Friend](friend.md)
- [Notifications](notifications.md)

## 22. Ethical considerations

Provide blocking, reporting, and privacy controls (such as restricting who can initiate chats) to prevent harassment and spam [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/direct-messaging
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
