# Social Login

## 1. Pattern identity

- **Name:** Social Login
- **Also known as:** Social Sign-in, Single Sign-On (SSO), Sign in with Google, Sign in with Apple
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Getting in
- **Canonical URL:** https://ui-patterns.com/patterns/SocialLogin
- **Source completeness:** Complete

## 2. Problem it addresses

Users want to start using a product without inventing, typing, and remembering yet another username and password `[Source]`.

## 3. Primary user goal

Sign up or sign in quickly using an existing, trusted account with minimal typing and no new credentials to manage `[Source]`.

## 4. Underlying interaction model

Federated identity delegation: the user selects a trusted third-party identity provider, authenticates there (or uses an active session), and authorizes sharing minimal profile attributes to create or access their product account `[Source]`, `[Inferred]`.

## 5. How the pattern works

1. Place one to three relevant provider buttons above the standard email form, keeping email signup available as an option `[Source]`.
2. Label buttons predictably using the provider's standard styling and wording such as "Continue with Google" so both new and returning users can use the same button `[Source]`.
3. Request only minimum OAuth scopes at signup (typically name and email), deferring broader permissions until needed in context `[Source]`.
4. Use returned profile attributes (name, avatar, company domain) to prefill setup or suggest matching workspaces `[Source]`.
5. Detect matching email addresses across login methods to prevent duplicate empty accounts `[Source]`.

## 6. When to use it

- When your audience already holds accounts with widely trusted providers (such as Google, Apple, or Microsoft) `[Source]`.
- When signup occurs on mobile devices where typing emails and passwords is slow and error-prone `[Source]`.
- When business users expect to authenticate via corporate identity providers or SAML SSO `[Source]`.
- When profile data from the provider can meaningfully prefill initial onboarding `[Source]`.

## 7. When not to use it

- In privacy-sensitive products where linking a third-party provider raises user concern `[Source]`.
- When the target audience is unlikely to have or want to use the offered identity providers `[Source]`.

## 8. Conditions and prerequisites

- OAuth 2.0 / OIDC or SAML integration with selected identity providers `[Inferred]`.
- Account-linking logic keyed on verified email or provider subject IDs to avoid duplicate accounts `[Source]`, `[Inferred]`.
- Fallback authentication path (email/password or magic link) for users who decline third-party login `[Source]`.

## 9. Common variations

- **Consumer social login:** Google, Apple, or Facebook buttons above an email form `[Source]`.
- **Developer/B2B social login:** Providers tailored to the audience, such as Google, Slack, GitHub, Microsoft, or SAML SSO `[Source]`.

## 10. Alternative patterns

- [Magic Login Link](magicloginlink.md): Passwordless email authentication without third-party identity providers `[Source]`.
- [Account Registration](accountregistration.md): Standard email and password registration `[Source]`.
- [Lazy Registration](lazyregistration.md): Deferring account creation altogether until value is established `[Inferred]`.

## 11. Benefits

- Collapses multiple form fields and password rules into a single recognizable action `[Source]`.
- Eliminates password creation and future password-reset friction `[Source]`.
- Leverages provider brand trust and recognition over recall `[Source]`.
- Enables automatic profile prefill and workspace domain matching `[Source]`.

## 12. Drawbacks and trade-offs

- Offering too many provider buttons recreates choice overload `[Source]`.
- Users may forget which provider they used previously and accidentally create duplicate accounts `[Source]`.
- Some users distrust third-party account linking due to data-sharing concerns `[Source]`.

## 13. User expectations

- Users expect "Continue with [Provider]" to work seamlessly whether they are signing up or returning `[Source]`.
- Users expect the product to request only basic identity data and never post on their behalf without explicit consent `[Source]`.
- Users expect not to be asked again for name or email already provided by the SSO flow `[Source]`.

## 14. Cognitive considerations

- Leverages recognition over recall: users recognize familiar provider buttons and do not have to recall which email/password pair they used `[Source]`.
- Applies limited choice: 1 to 3 relevant options scan faster than a grid of 6 or 7 logos `[Source]`.

## 15. Relevant interaction states

- Initial auth screen (1 to 3 provider buttons above email fallback) `[Source]`.
- Provider consent/redirect flow `[Inferred]`.
- Post-auth prefilled setup or workspace match prompt `[Source]`.
- Returning-user hint or account-linking prompt when an email matches another method `[Source]`.
- **Pending / OAuth redirect:** Show an active loading indicator on the selected provider button, disable duplicate provider clicks while authenticating, and handle canceled/timed-out popups cleanly. `[Original recommendation]`

## 16. Accessibility considerations

- Use descriptive, provider-named button labels ("Continue with Google") rather than icon-only buttons without accessible names `[External standard]`.
- Ensure focus returns cleanly to the application after popup or redirect OAuth flows `[External standard]`.
- Maintain sufficient contrast on branded provider buttons according to provider guidelines and WCAG `[External standard]`.
- **Keyboard & focus:** Ensure provider buttons are native `<button>`/`<a>` elements operable via `Enter`/`Space`, and return focus cleanly to the login form if an OAuth popup closes or fails. `[External standard]`

## 17. Responsive considerations

- Stack provider buttons full-width with generous tap targets on mobile viewports where social login is especially valuable `[Source]`, `[External standard]`.

## 18. Content and information requirements

- Clear action labels ("Continue with [Provider]") `[Source]`.
- Brief disclosure of what data is received if users express privacy hesitation `[Source]`.
- Clear messaging when linking a new provider to an existing email account `[Source]`, `[Inferred]`.
- **Information architecture placement:** Present social sign-in buttons together with standard email/passwordless options on the primary `/login` or `/signup` view rather than burying one behind secondary tabs. `[Original recommendation]`

## 19. Typical implementation concerns

- Email collision handling when a user signs up with email/password and later clicks "Continue with Google" using the same email `[Source]`.
- Tracking signup completion and downstream activation per auth method to verify quality `[Source]`.
- Remembering or hinting the last-used sign-in method for returning users `[Source]`.
### Verification criteria
- Verify each third-party sign-in button uses a clear provider label, meets `>= 24x24` CSS px (`44x44` touch target), and operates via keyboard (`Enter`/`Space`). `[External standard]`
- Verify OAuth redirect cancellation, denied consent, or email-collision errors return cleanly to the login view with actionable recovery and no stale pending state. `[Original recommendation]`
- Verify standard email/password or passwordless fallback remains accessible when third-party cookies or provider popups are blocked. `[Platform convention]`

## 20. Failure modes and anti-patterns

- **Logo wall:** Displaying six or more provider buttons, forcing users to stop and choose `[Source]`.
- **Over-scoped permissions:** Requesting contacts, calendar, or posting rights during initial login `[Source]`.
- **Duplicate empty accounts:** Creating a second account when a returning user picks a different provider with the same email `[Source]`.
- **Redundant onboarding questions:** Re-asking for name or photo that the provider already supplied `[Source]`.

## 21. Related patterns

- [Account Registration](accountregistration.md)
- [Magic Login Link](magicloginlink.md)
- [Smart Prefill](smartprefill.md)
- [Limited Choice](limited-choice.md)
- [Recognition over Recall](recognition-over-recall.md)

## 22. Ethical considerations

- Request only minimal scopes needed for authentication and never post or access external data without explicit, contextual consent `[Source]`.
- Be transparent about what profile data is imported from the third-party provider `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/SocialLogin
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
