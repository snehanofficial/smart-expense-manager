# Auto-sharing

## 1. Pattern identity

- **Name**: Auto-sharing
- **Also known as**: Auto share
- **Type**: UI Interaction Pattern
- **Category**: Social
- **Subcategory**: Social interactions
- **Canonical URL**: https://ui-patterns.com/patterns/auto-sharing
- **Source completeness**: complete

## 2. Problem it addresses

Users want to share routine in-app activities (such as listening to music, uploading media, or reading articles) with their social networks without repeating manual share steps [Source].

## 3. Primary user goal

Automatically publish chosen categories of activity to internal or external social channels with minimal friction [Source].

## 4. Underlying interaction model

Pre-configured event-triggered publishing: the user grants granular sharing preferences once, and subsequent qualifying interactions automatically post updates to selected networks [Source].

## 5. How the pattern works

1. Provide granular sharing settings where users opt in to which specific interactions trigger automatic posts [Source].
2. Connect internal activity feeds or external social channels (such as connected social accounts) [Source].
3. When the user performs an enabled action (such as uploading a photo or playing a track), publish the update automatically without interrupting the primary workflow [Source].

## 6. When to use it

- Use when social sharing is an integrated part of the core product flow [Source].
- Use to remove repetitive friction for routine activities users already want to share [Source].

## 7. When not to use it

- Do not use for personal, private, or sensitive information that users would be reluctant to broadcast automatically [Source].

## 8. Conditions and prerequisites

- Connected social accounts or an internal [Activity Stream](activitystream.md) [Source, Inferred].
- Explicit user consent and granular per-action toggles [Source, Inferred].

## 9. Common variations

- In-app automatic posting to a user's [Activity Stream](activitystream.md) [Source].
- Cross-posting to external social networks via connected accounts [Source].
- Per-item override toggle at the moment of creation (for example, "Share this upload") [Inferred].

## 10. Alternative patterns

- Manual share or [Tip A Friend](tipafriend.md) when users should explicitly review and compose each share [Inferred].

## 11. Benefits

- Eliminates an extra manual step from frequent workflows [Source].
- Increases organic awareness and engagement around the product [Source].

## 12. Drawbacks and trade-offs

- Over-sharing trivial actions can annoy a user's social followers or embarrass the user if consent was unclear [Inferred].

## 13. User expectations

Users expect clear opt-in controls, visibility into what will be posted and where, and an easy way to pause or revoke auto-sharing [Source, Inferred].

## 14. Cognitive considerations

Removes the repeated decision and action cost of manual sharing once preferences are set [Source, Inferred].

## 15. Relevant interaction states

- Disabled / unlinked [Inferred].
- Enabled with granular activity toggles [Source].
- Posting / published confirmation [Inferred].
- Auth token expired / reconnect needed [Inferred].

## 16. Accessibility considerations

- Label every auto-share toggle and connected-network destination clearly for assistive technologies [External standard].
- **Keyboard & focus:** Ensure global opt-in switches and per-channel visibility toggles operate via `Space`/`Enter` with clear focus indicators and immediate state labels. `[External standard]`

## 17. Responsive considerations

- Present granular toggles in a clean, scrollable settings list with clear network badges on mobile [Inferred].

## 18. Content and information requirements

- Clear list of triggerable activities, destination networks, and preview/description of what gets shared [Source, Inferred].
- **Information architecture placement:** Keep auto-sharing controls inside Sharing/Privacy Settings and directly beside the publishing/activity trigger where users expect visibility rules. `[Original recommendation]`

## 19. Typical implementation concerns

- Handling OAuth token revocation, rate limits, and asynchronous posting failures without blocking the user's primary action [Inferred].
### Verification criteria
- Verify auto-sharing defaults to explicit opt-in (never silent default broadcasting), clearly previews what will be shared and with whom, and allows instant one-click pause or revocation via keyboard. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Enabling auto-sharing by default without explicit user opt-in [Inferred].
- Auto-sharing sensitive or embarrassing activity [Source].
- Hiding granular controls behind an all-or-nothing switch [Source, Inferred].

## 21. Related patterns

- [Activity Stream](activitystream.md)
- [Connected Accounts](connectedaccounts.md)
- [Settings](settings.md)
- [Tip A Friend](tipafriend.md)

## 22. Ethical considerations

Never enable automatic public posting by default or conceal what private/sensitive data will be broadcast; always require informed, revocable consent [Source, Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/auto-sharing
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry: None.
