# Friend list

## 1. Pattern identity

- **Name**: Friend list
- **Also known as**: Contacts
- **Type**: UI Interaction Pattern
- **Category**: Social
- **Subcategory**: Social interactions
- **Canonical URL**: https://ui-patterns.com/patterns/friend-list
- **Source completeness**: complete

## 2. Problem it addresses

Users need a clear, manageable way to view, organize, and interact with their connections on a platform [Source].

## 3. Primary user goal

Keep track of contacts, find frequent connections quickly, and control who can see or interact with shared content [Source].

## 4. Underlying interaction model

Directory and audience-scoping list: a structured list of connected users (often linked to profiles and combined with [Follow](follow.md)) supports quick lookup, navigation, and sharing-permission control [Source].

## 5. How the pattern works

1. Display a user's connected friends or contacts in a scannable, manageable list [Source].
2. Link each entry to the person's profile page or direct interaction actions [Source].
3. Optionally integrate grouping, filtering, or privacy-list controls so users can scope what they share with specific subsets [Source, Inferred].

## 6. When to use it

- Use when helping users explore other members, often alongside profile pages [Source].
- Use when users need quick access to frequent contacts [Source].
- Use when users need to find, connect with, or message each other [Source].
- Use when users need to control who receives shared information [Source].

## 7. When not to use it

- Do not use in single-player or strictly anonymous tools where user-to-user relationships serve no purpose [Inferred].

## 8. Conditions and prerequisites

- User accounts with profiles and a connection model ([Friend](friend.md) or [Follow](follow.md)) [Source, Inferred].

## 9. Common variations

- Full contacts directory with search/filter [Inferred].
- Compact "frequent contacts" or "online friends" sidebar list [Source, Inferred].
- Audience/sharing-group list [Source].

## 10. Alternative patterns

- [Activity Stream](activitystream.md) when the focus is chronological updates from contacts rather than browsing the contacts themselves [Inferred].

## 11. Benefits

- Increases engagement by helping users see how people they know use the app [Source].
- Gives users clear control over sharing audiences and one-on-one communication [Source].

## 12. Drawbacks and trade-offs

- Large friend lists become hard to scan without search, sorting, or grouping [Inferred].

## 13. User expectations

Users expect accurate connection status, quick search/filtering for large lists, and easy access to profile, message, or unfriend/unfollow actions [Source, Inferred].

## 14. Cognitive considerations

Grouping frequent contacts or subsets reduces search effort when picking recipients or reviewing audience permissions [Source, Inferred].

## 15. Relevant interaction states

- Populated list (with search/filter) [Inferred].
- Empty state (prompting [Invite friends](invite-friends.md)) [Inferred].
- Pending connection requests (when paired with [Friend](friend.md)) [Inferred].

## 16. Accessibility considerations

- Render as a semantic list with clear accessible names for each contact link and action button (e.g., "Message Alex", "Remove Alex") [External standard].
- **Keyboard & focus:** Support `Tab`/`Enter`/`Space` on search, filter, and Remove/Block controls; after removing an entry, move focus cleanly to the next item or list heading instead of losing focus. `[External standard]`

## 17. Responsive considerations

- Use a single-column list with comfortable tap targets on mobile; collapse multi-column contact cards cleanly [Inferred].

## 18. Content and information requirements

- Contact name, avatar/thumbnail, optional status or mutual context, and primary action links [Source, Inferred].

## 19. Typical implementation concerns

- Paginating or virtualizing large friend lists and respecting user privacy settings on who can view someone's friend list [Inferred].
### Verification criteria
- Verify search/filter and remove/block actions work via keyboard, confirm destructive removals or offer undo, respect privacy/block state server-side, and announce filtered list updates politely. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Exposing a user's friend list publicly without privacy controls [Inferred].
- Rendering hundreds of contacts in an unsearchable, unpaginated dump [Inferred].

## 21. Related patterns

- [Friend](friend.md)
- [Follow](follow.md)
- [Invite friends](invite-friends.md)
- [Chat](direct-messaging.md)

## 22. Ethical considerations

Protect contact list privacy; do not expose social graphs publicly or scrape contacts without explicit permission [Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/friend-list
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
