# Connected Accounts

## 1. Pattern identity

- **Name:** Connected Accounts
- **Also known as:** Integrations Setup, App Connections, OAuth Connect
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Setting up
- **Canonical URL:** https://ui-patterns.com/patterns/ConnectedAccounts
- **Source completeness:** Complete

## 2. Problem it addresses

A product may only become useful once it can access data and actions in the user's existing tools, yet connecting external accounts feels technical and risky `[Source]`.

## 3. Primary user goal

Link relevant external tools safely, with a clear understanding of what data is accessed and immediate proof that the connection works `[Source]`.

## 4. Underlying interaction model

Guided OAuth integration: the user sees a curated list of relevant apps, reviews a plain-language scope explanation, authorizes via the provider, and immediately sees imported or synced items `[Source]`.

## 5. How the pattern works

1. Present a short, curated list of familiar tools (grouped by purpose such as calendar, files, or assistants) with recognizable logos, one-line descriptions, and dedicated Connect buttons, plus a "See all apps" option `[Source]`.
2. Before opening the provider's permission screen, explain in plain language what the product will read or do, and what it will never do `[Source]`.
3. Request only the narrowest permissions needed for the immediate feature `[Source]`.
4. Immediately after connecting, display the resulting imported events, files, or items to prove value `[Source]`.
5. Keep the step optional/skippable and make disconnecting easy to find later `[Source]`.

## 6. When to use it

- When first value depends on live data or actions in another service (calendar, file store, issue tracker) `[Source]`.
- When users already work in tools your product integrates with `[Source]`.
- When connecting eliminates tedious manual data entry `[Source]`.

## 7. When not to use it

- When the connection can wait until after the user experiences first value `[Source]`.

## 8. Conditions and prerequisites

- OAuth or API integration with target external services `[Inferred]`.
- Plain-language pre-consent explanation `[Source]`.
- Reversible disconnect flow `[Source]`.

## 9. Common variations

- **Goal-recommended integration cards:** Highlighting 1 to 3 top integrations side by side during onboarding `[Source]`.
- **Categorized app directory:** Grouping integrations by function with search and "See all apps" `[Source]`.

## 10. Alternative patterns

- [Data Import](dataimport.md): Performs a one-time copy of data rather than keeping two systems in sync `[Source]`.
- [Social Login](sociallogin.md): Links an external account strictly for authentication identity `[Source]`.
- [Context Setup](contextsetup.md): Manages what an AI assistant reads and remembers across connected tools and attached files `[Source]`.

## 11. Benefits

- Reduces perceived risk by explaining permissions before the OAuth screen `[Source]`.
- Delivers immediate, personalized value by pulling live user data `[Source]`.
- Saves manual setup work `[Source]`.

## 12. Drawbacks and trade-offs

- Requesting broad permissions upfront causes users to abort at the consent screen `[Source]`.
- Asking for connections before demonstrating value feels like an unwarranted risk `[Source]`.

## 13. User expectations

- Users expect to know what the product will read or modify before being redirected to an external consent dialog `[Source]`.
- Users expect to see synced items right away after connecting `[Source]`.
- Users expect to be able to skip during onboarding and disconnect anytime `[Source]`.

## 14. Cognitive considerations

- Leverages Kairos: requesting the connection right when the product demonstrates why it needs it makes the ask feel natural `[Source]`.
- Showing immediate synced results rewards effort and builds trust `[Source]`.

## 15. Relevant interaction states

- Curated integration list (Connect CTA + skip option) `[Source]`.
- Pre-permission explanation state `[Source]`.
- External OAuth authorization flow `[Inferred]`.
- Connected state showing live synced items and disconnect option `[Source]`.
- **Pending / syncing:** Indicate OAuth handoff and initial data-sync progress clearly with non-blocking status feedback and partial-sync error recovery. `[Original recommendation]`

## 16. Accessibility considerations

- Provide clear accessible button labels that include the app name (for example, "Connect Google Drive" rather than generic "Connect") `[External standard]`.
- Announce connection success or failure cleanly upon return from OAuth `[External standard]`.
- **Keyboard & focus:** Operate Connect/Disconnect/Sync buttons via keyboard `Enter`/`Space`, confirm destructive revocations accessibly, and restore focus to the integration row after OAuth return or modal close. `[External standard]`

## 17. Responsive considerations

- Present integration cards as scannable stacked rows on mobile viewports `[Inferred]`.

## 18. Content and information requirements

- App name, logo, and one-line value description `[Source]`.
- Plain-language scope summary (what will be read/written, and what will not) `[Source]`.
- Clear distinction between one-time import and ongoing sync `[Source]`.

## 19. Typical implementation concerns

- Incremental OAuth scopes so initial onboarding asks for minimal access `[Source]`.
- Graceful handling of OAuth cancellation, expired tokens, and partial sync errors `[Inferred]`.
- Tracking connection rate, failure rate, and activation of connected vs. unconnected users `[Source]`.
### Verification criteria
- Verify OAuth connection flows show clear scope permissions before redirect, handle denied/failed grants with recovery instructions, and allow clean disconnect/revocation. `[Original recommendation]`
- Verify pending sync states, token-expiration errors, and connection statuses announce cleanly via keyboard-accessible controls and live regions. `[External standard]`

## 20. Failure modes and anti-patterns

- **Surprise OAuth screen:** Redirecting to a dense provider permission dialog without prior explanation `[Source]`.
- **Kitchen-sink directory:** Showing dozens of logos instead of recommending the 1 to 2 most relevant integrations `[Source]`.
- **Over-broad scopes:** Asking for write/delete permissions "just in case" `[Source]`.
- **Silent connection:** Returning to the app after OAuth without showing what was imported or synced `[Source]`.

## 21. Related patterns

- [Data Import](dataimport.md)
- [Social Login](sociallogin.md)
- [Context Setup](contextsetup.md)
- [Kairos](kairos.md)

## 22. Ethical considerations

- Request only the minimum scopes required, state clearly what will never be done with the data, and keep disconnection straightforward `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/ConnectedAccounts
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
