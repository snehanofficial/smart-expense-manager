# Sample Data

## 1. Pattern identity

- **Name:** Sample Data
- **Also known as:** Demo Data, Demo Workspace, Sample Project, Example Content
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Reaching first value
- **Canonical URL:** https://ui-patterns.com/patterns/SampleData
- **Source completeness:** complete

## 2. Problem it addresses

[Source] A product's value only becomes clear when it holds realistic data, but new users start with none and are unwilling to spend setup time before seeing whether the product is worth it.

## 3. Primary user goal

[Source] Explore and test how the product works with realistic data right away, without risking real records or investing upfront setup effort.

## 4. Underlying interaction model

[Source] Pre-populate a new account or isolated demo workspace with clearly labeled, realistic example records that behave like real data while remaining safely removable and excluded from real outputs.

## 5. How the pattern works

1. [Source] Populate the initial workspace or a dedicated demo space with enough realistic records (matched to the user's domain or signup role where possible) that dashboards, reports, and views look representative.
2. [Source] Label every sample item clearly (banners, record tags, unmistakable names like "Sample contact") so users never confuse sample data with real data.
3. [Source] Isolate sample records from real side effects: prevent them from sending emails, triggering billing, or counting toward plan usage limits.
4. [Source] Display a clear path beside the sample data to import, connect, or create real data.
5. [Source] Provide a single, explicit action to clear all sample data at once without deleting any real items the user has created, and confirm completion.

## 6. When to use it

- [Source] When product value only emerges with a critical mass of data (such as dashboards, analytics, pipelines, or populated inboxes).
- [Source] When importing or entering real data requires effort the user is not ready to invest in their first session.
- [Source] When users need a safe sandbox to experiment without fear of breaking their own work.

## 7. When not to use it

- [Source] When the product delivers clear value from the very first item the user creates.
- [Source] When sample records could be mistaken for real customer, financial, or operational data, or leak into real reports, invoices, or messages.

## 8. Conditions and prerequisites

- [Source] Sample records must be flagged in the data model so they can be visually badged, excluded from billing/usage quotas, and bulk-deleted cleanly without touching user-created items.
- [Inferred] Outbound integrations (email, webhooks, notifications) must suppress or sandbox sample-triggered events.

## 9. Common variations

- [Source] **Inline sample records:** Sample items live alongside real items in the main workspace with explicit "Sample" badges.
- [Source] **Separate demo workspace:** Sample data lives in a dedicated sandbox space separate from the user's production workspace.
- [Source] **Role-tailored sample data:** Example records adapt to the user's stated role or industry (e.g., campaigns for marketing, tickets for support).

## 10. Alternative patterns

- [Source] [Blank Slate](blankslate.md): Explains an empty view and prompts the user to create their first real item directly.
- [Source] [Template Gallery](templategallery.md): Provides a starting structure meant to be kept and edited rather than deleted.

## 11. Benefits

- [Source] Demonstrates product structure, key fields, and reporting value at a glance without upfront data entry.
- [Source] Lowers the perceived risk of experimenting because nothing changed is the user's real data.
- [Source] Accelerates learning through worked examples rather than trial-and-error from scratch.

## 12. Drawbacks and trade-offs

- [Source] Sample records left in a real account clutter search, skew reports, and confuse teammates who join later.
- [Inferred] Maintaining realistic domain-specific sample datasets adds engineering and content overhead.

## 13. User expectations

- [Source] Users expect to tell sample records apart from real records immediately.
- [Source] Users expect a one-click way to remove all sample data without losing any real work they added.

## 14. Cognitive considerations

- [Source] Works like a "worked example" (Sweller & Cooper, 1985): studying a solved, populated example teaches a system faster and with fewer errors than building from zero.

## 15. Relevant interaction states

- [Inferred] **Active sample mode:** Demo banner visible, sample items badged, real-data import CTA shown.
- [Inferred] **Mixed state:** User has added real items while sample items still exist; system should remind and offer to clear samples.
- [Inferred] **Cleared state:** All sample items removed; user's real items preserved and removal confirmed.
- **Pending / seeding & clearing:** Show progress while generating or clearing demo records so users do not treat half-seeded views as broken. `[Original recommendation]`

## 16. Accessibility considerations

- [External standard] Do not rely solely on color to distinguish sample records from real ones; include explicit text labels or badges (WCAG 2.2).
- [External standard] Ensure the "Clear sample data" control and its confirmation dialog are keyboard-accessible and announce state changes to screen readers.
- **Focus management:** When clearing sample data completes or closes a confirmation modal, move focus cleanly to the cleared-state heading or primary real-data CTA rather than leaving focus stranded on a removed button. `[External standard]`

## 17. Responsive considerations

- [Inferred] Keep the demo-mode banner and "Clear sample data" action compact on mobile viewports so they do not obscure the workspace content.

## 18. Content and information requirements

- [Source] Unambiguous sample labels on banners and individual records.
- [Source] Clear explanation of what the "Clear sample data" action will remove and what it will keep.
- [Source] Next-step prompt to import, connect, or create real data.

## 19. Typical implementation concerns

- [Source] Track the share of users who interact with sample data, convert to real data, time to first real data, sample-clear frequency, and support tickets about unfamiliar data.
- [Inferred] Tag sample entities with a deterministic flag at creation time so bulk deletion is atomic and safe.
### Verification criteria
- Verify demo records are clearly labeled as sample data, can be cleared/archived in one reversible action, and never mix into real production exports or billing totals. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Failing to label sample records clearly, causing users to think fake invoices, contacts, or tickets are real.
- [Source] Letting sample data count toward usage quotas, trigger real emails, or pollute real analytics.
- [Source] Offering no easy bulk-clear action, forcing users to delete sample items one by one.

## 21. Related patterns

- [Blank Slate](blankslate.md)
- [Template Gallery](templategallery.md)
- [Suggested Action](suggestedaction.md)

## 22. Ethical considerations

- [Inferred] Never count sample data toward billing limits or use it to push users prematurely toward a paid upgrade.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/SampleData
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** Sweller, J., & Cooper, G. A. (1985). The use of worked examples as a substitute for problem solving in learning algebra. *Cognition and Instruction*, 2(1), 59-89. https://doi.org/10.1207/s1532690xci0201_3
