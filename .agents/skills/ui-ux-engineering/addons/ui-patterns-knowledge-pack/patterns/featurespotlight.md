# Feature Spotlight

## 1. Pattern identity

- **Name:** Feature Spotlight
- **Also known as:** Feature Announcement, What's New, New Badge, Feature Discovery
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Finding your way
- **Canonical URL:** https://ui-patterns.com/patterns/FeatureSpotlight
- **Source completeness:** Complete

## 2. Problem it addresses

Users rarely discover capabilities they have not used yet, whether newly released features or existing tools that could save them manual work `[Source]`.

## 3. Primary user goal

Discover relevant capabilities at the exact moment they improve the user's current workflow, and try them in one click `[Source]`.

## 4. Underlying interaction model

Continuous contextual onboarding: the system matches spotlight format (badge, contextual hint, session-start modal, or changelog) to feature significance, triggers it based on user behavior, links directly to the feature, and retires it after trial `[Source]`.

## 5. How the pattern works

1. Trigger spotlights based on user behavior (for example, after repeating a manual workaround) so the value is self-evident at that moment `[Source]`.
2. Target spotlights only to users for whom the feature is relevant `[Source]`.
3. Match format to impact: a "New" badge for minor additions, a contextual hint/hotspot near the control, a short session-start modal for major changes, or a "What's new" changelog for full details `[Source]`.
4. Lead with the user benefit in the user's own terms before the feature name, and link directly to the live feature ready to try `[Source]`.
5. Retire the badge or hint once the user tries the feature or after a few sessions `[Source]`.

## 6. When to use it

- When an unused feature is directly relevant to the user's current work `[Source]`.
- When users rely on a slower manual workaround for something the product handles natively `[Source]`.
- When a major release changes how existing users work `[Source]`.
- For continuous onboarding beyond the first few sessions `[Source]`.

## 7. When not to use it

- When the feature is minor or relevant to very few users `[Source]`.
- When the spotlight would interrupt a task in progress `[Source]`.

## 8. Conditions and prerequisites

- Behavioral or role targeting to avoid broadcasting irrelevant announcements `[Source]`.
- Per-user retirement tracking for badges and hints `[Source]`.

## 9. Common variations

- **Contextual hint / Hotspot:** Subtle in-place pointer when the user is near the control `[Source]`.
- **"New" badge:** Low-friction label on a menu item or button `[Source]`.
- **Session-start modal:** Brief benefit-led modal with a single action for major changes `[Source]`.
- **What's New page / changelog:** Reference list linked from smaller spotlights `[Source]`.

## 10. Alternative patterns

- [Hotspot](hotspot.md): Lightweight beacon for a single UI element `[Source]`.
- [Guided Tour](guided-tour.md): Multi-step sequence better reserved for first-run onboarding `[Source]`.
- [Coachmarks](coachmarks.md): Multi-element modal overlay better kept for initial sessions `[Source]`.

## 11. Benefits

- Extends onboarding continuously as both users and the product evolve `[Source]`.
- Sparks curiosity and drives adoption by connecting features to real user work `[Source]`.

## 12. Drawbacks and trade-offs

- Overusing login modals trains users to dismiss announcements unread (spotlight fatigue) `[Source]`.
- Permanent "New" badges lose all meaning `[Source]`.

## 13. User expectations

- Users expect announcements to explain why a feature helps them and take them straight to it `[Source]`.
- Users expect dismissed or tried spotlights to disappear `[Source]`.

## 14. Cognitive considerations

- Leverages Kairos: surfacing a capability right after a user demonstrates the need makes comprehension effortless `[Source]`.

## 15. Relevant interaction states

- Targeted trigger state (badge, hint, or session-start modal) `[Source]`.
- Direct feature-launch state `[Source]`.
- Retired state (removed after trial or N sessions) `[Source]`.

## 16. Accessibility considerations

- Ensure "New" badges have accessible context (not just a visual dot) and session-start modals follow standard dialog focus trapping and `Escape` dismissal `[External standard]`.

## 17. Responsive considerations

- Keep session-start spotlight modals concise and ensure badges do not wrap or clip navigation labels on small screens `[Inferred]`.

## 18. Content and information requirements

- Benefit-first headline ("Schedule your update to send automatically") before the feature name `[Source]`.
- Single clear CTA linking directly to the feature `[Source]`.

## 19. Typical implementation concerns

- Measuring adoption of the spotlighted feature against a comparable unexposed control group `[Source]`.
- Avoiding overlapping spotlights on the same session `[Inferred]`.
### Verification criteria
- Verify spotlight announcements target relevant user roles, suppress repeat displays after dismissal, do not steal focus on page load, and maintain `>= 3:1` focus and `>= 4.5:1` text contrast. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **Modal fatigue:** Showing a popup announcement on every login `[Source]`.
- **Mid-task interruption:** Triggering a spotlight modal while the user is actively editing or submitting `[Source]`.
- **Stale "New" badges:** Leaving "New" tags on features for months `[Source]`.
- **Release-note copy:** Writing internal feature jargon instead of user outcomes `[Source]`.

## 21. Related patterns

- [Hotspot](hotspot.md)
- [Guided Tour](guided-tour.md)
- [Coachmarks](coachmarks.md)
- [Kairos](kairos.md)

## 22. Ethical considerations

- Reserve prominent modals for genuinely impactful changes rather than promotional noise `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/FeatureSpotlight
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
