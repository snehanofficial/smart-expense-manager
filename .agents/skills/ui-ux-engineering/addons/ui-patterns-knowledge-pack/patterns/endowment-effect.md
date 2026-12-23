# Endowment Effect

## 1. Pattern identity
- **Name:** Endowment Effect `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Loss Aversion `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Endowment-effect `[Source]`
- **Source completeness:** complete (1 screenshot on the page) `[Source]`

## 2. Problem summary
Users place significantly higher value on items, profiles, or digital spaces they feel they own than on identical items they do not yet own. `[Source]`

## 3. When to use
- Use when you want to increase long-term retention by helping users personalize and take ownership of their account, profile, or workspace. `[Source]`
- Use when offering free trials or interactive previews where possession creates natural satisfaction and perceived value. `[Source]`

## 4. When not to use
- Do not grant temporary "ownership" of features or data only to hold them hostage behind an unexpected paywall. `[Inferred]`
- Do not restrict data portability so users stay only out of fear of losing personal archives. `[Inferred]`

## 5. Solution overview
Enable users to personalize their experience early through wish lists, saved preferences, custom collections, taste profiles, or free trials so the product becomes uniquely theirs and serves as a valued baseline. `[Source]`

## 6. Rationale and user psychology
First noted in the 1960s and named by Richard Thaler in 1980, the endowment effect creates a gap between Willingness to Pay (WTP) and Willingness to Accept (WTA). `[Source]` Once a user possesses or personalizes something, ownership becomes their new reference point; giving it up is evaluated as a loss rather than a foregone gain, as demonstrated in the classic mug experiment (\$7.00 selling price vs. \$3.50 buying price). `[Source]`

## 7. Anatomy and visual structure
- **Personal space / collection:** Wish lists, favorites, playlists, or custom dashboards owned by the user. `[Source]` `[Inferred]`
- **Personalization feedback:** Taste profiles, badges, or tailored recommendations reflecting the user's input. `[Source]`
- **Ownership cues:** Possessive labeling ("Your library", "My list") and visible saved history. `[Inferred]`

## 8. Interaction flow and state transitions
1. User enters the product (e.g., via a free trial or open workspace) and performs lightweight ownership actions (saving, rating, curating). `[Source]`
2. System reflects those choices back as a personalized profile or curated collection. `[Source]`
3. Over time, the user's perceived value of the personalized space grows relative to generic alternatives. `[Source]`

## 9. Layout, spacing, and placement
- Surface saved collections, wish lists, and personalized profiles in persistent primary navigation so users feel ongoing ownership. `[Inferred]`

## 10. Copy and microcopy guidelines
- Use clear, personal framing ("Your saved items", "Your taste profile") without over-claiming ownership of licensed or temporary content. `[Inferred]`

## 11. Responsive and mobile adaptation
- Make quick ownership actions (like, save, bookmark) easily reachable with one thumb on mobile cards and detail views. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure save/favorite toggles expose `aria-pressed` states and clear accessible names (e.g., "Save to your wish list"). `[External standard]`

## 13. Edge cases and error handling
- **Trial expiration:** Clearly explain before a trial ends what happens to user-created collections or preferences, and allow read-only access or export. `[Inferred]`

## 14. Performance and loading behavior
- Update save/favorite states optimistically in the UI and sync reliably to the user's account so nothing feels lost. `[Inferred]`

## 15. Analytics and instrumentation
- Track early ownership actions (first saved item, first customization) and correlate them with 30-day and 90-day retention. `[Inferred]`

## 16. Security and privacy considerations
- Give users transparent control over who can view their curated lists, ratings, or taste profiles, plus a straightforward way to delete or export them. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Pre-populating fake "owned" items (e.g., unsolicited items in a cart) to manufacture false endowment. `[Inferred]`
- Locking user-curated data inside a proprietary silo with no export option. `[Inferred]`

## 18. Implementation checklist
- [ ] Provide low-friction ways for users to save, rate, or curate items early. `[Source]`
- [ ] Reflect user preferences back through personalized recommendations or summaries. `[Source]`
- [ ] Provide transparent data export and clear trial-end expectations. `[Inferred]`

## 19. Verification and testing criteria
- Verify that saved collections and preferences persist across devices and sessions. `[Inferred]`
- Verify save/favorite controls report state changes accurately to screen readers. `[External standard]`

## 20. Examples and industry usage
- The source cites the classic university mug study (\$7.00 vs. \$3.50), Amazon (wish lists, gift organizers, reviewer badges), and Last.fm (loving tracks to build a personal music taste metric), plus 1 screenshot on the page. `[Source]`

## 21. Related patterns
- [Loss Aversion](loss-aversion.md) (underlying asymmetry between losing vs. gaining) `[Source]`
- [IKEA effect](ikea-effect.md) (ownership strengthened by active effort) `[Inferred]`
- [Status-Quo Bias](statusquo-bias.md) (retaining the current owned baseline) `[Source]`
- [Favorites](favorites.md) (UI pattern for user-curated ownership) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Creating artificial endowment (e.g., "Your reward is waiting" for something the user never earned) or blocking export of user-curated data to force retention is manipulative. `[Inferred]`
- **Informed consent:** Be explicit about what users actually own versus what is rented or tied to an active subscription. `[Inferred]`
- **Helpful vs. manipulative nudging:** Helpful nudging lets users build genuinely useful personal libraries and tailored experiences; manipulative nudging exploits attachment to prevent fair switching. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Endowment-effect `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Thaler (1980); Coombs, Bezembinder, & Goode (1967); Kahneman, Knetsch, & Thaler (2009); Learning Loop (Endowment Effect). `[Source]`
