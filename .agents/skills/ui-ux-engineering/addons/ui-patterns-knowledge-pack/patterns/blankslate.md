# Blank Slate

## 1. Pattern identity

- **Name:** Blank Slate
- **Also known as:** Empty State
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Reaching first value
- **Canonical URL:** https://ui-patterns.com/patterns/BlankSlate
- **Source completeness:** complete

## 2. Problem it addresses

[Source] First-time users or users who have cleared all items land on an empty screen with no data, leaving them unsure what the page is for, what it will look like once populated, and what action to take next.

## 3. Primary user goal

[Source] Understand the purpose of an empty view and take a clear first step toward populating it with useful content.

## 4. Underlying interaction model

[Source] Replace an empty container with an instructional and motivational placeholder that previews the populated state and provides a direct entry point to create or import the first item.

## 5. How the pattern works

1. [Source] Detect when a view, workspace, or list has zero user items.
2. [Source] Render a purposeful empty state instead of a blank area or bare table headers.
3. [Source] Explain what the page is for and what will appear once data exists, optionally showing a sample preview or illustration.
4. [Source] Provide concise getting-started guidance and one primary call to action (and optionally a secondary path such as exploring sample data).
5. [Inferred] Transition the view to its normal populated layout immediately after the user creates or imports the first item.

## 6. When to use it

- [Source] When the interface feels lifeless or confusing before the user enters data.
- [Source] When new users need motivation, expectations, or best-practice guidance to start using a feature.
- [Inferred] When a user deletes or archives all items in a view and needs a clear path to recreate content.

## 7. When not to use it

- [Inferred] When the product's value only becomes visible with many records at once (pair with or prefer [Sample Data](sampledata.md)).
- [Inferred] When the view is a transient loading state rather than a genuinely empty state.

## 8. Conditions and prerequisites

- [Inferred] The system must distinguish between "no data yet", "all data filtered out", and "failed to load data" so the right message is shown.
- [Inferred] The user must have permission to create or import the first item if a creation CTA is shown.

## 9. Common variations

- [Source] **Sample preview:** Displays a screenshot or mockup of how the page looks when filled with content.
- [Source] **Quick tutorial / inline help:** Embeds short tips or answers to "What is this?" and "What do I do now?".
- [Source] **Dual-action blank slate:** Offers both "Create your first item" and "Explore with sample data".

## 10. Alternative patterns

- [Source] [Sample Data](sampledata.md): Fills the screen with clearly labeled example records when value only appears with multiple items.
- [Inferred] [Template Gallery](templategallery.md): Offers ready-made starting structures when users do not want to build from scratch.

## 11. Benefits

- [Source] Sets accurate expectations for what the product or view will look like in regular use.
- [Source] Reduces first-time user intimidation, frustration, and confusion.
- [Source] Builds early trust and encourages users to stay and complete their first action.

## 12. Drawbacks and trade-offs

- [Inferred] Overly long explanations or decorative illustrations can push the primary action below the fold on smaller screens.
- [Inferred] Showing a creation prompt to read-only users creates dead-end frustration.

## 13. User expectations

- [Source] Users expect to understand what a screen does and what to do next within seconds of landing on it.
- [Inferred] Users expect the primary button in the empty state to start the creation or import flow directly.

## 14. Cognitive considerations

- [Source] Reduces uncertainty and fear of doing something wrong on an unfamiliar screen.
- [Inferred] Keeps cognitive load low by presenting one clear next step instead of a wall of documentation.

## 15. Relevant interaction states

- [Inferred] **First-time empty:** User has never created items in this view.
- [Inferred] **Cleared empty:** User deleted or archived all existing items.
- [Inferred] **Read-only empty:** User lacks permission to add items and should see an informational state without a create button.

## 16. Accessibility considerations

- [External standard] Use semantic headings and concise text so screen reader users understand the empty state without navigating decorative elements (WCAG 2.2).
- [External standard] Mark purely decorative illustrations with `alt=""` or `aria-hidden="true"`, and ensure the primary action button has a clear accessible name and keyboard focus.

## 17. Responsive considerations

- [Inferred] Center the empty-state message and action cleanly within the available viewport without requiring horizontal scrolling.
- [Inferred] Scale down or hide large preview screenshots on narrow mobile screens so the call to action remains visible.

## 18. Content and information requirements

- [Source] A plain-language explanation of what belongs in the view.
- [Source] Guidance on how to get started and what to expect once data is added.
- [Inferred] A clear, action-oriented CTA label (e.g., "Create your first project").

## 19. Typical implementation concerns

- [Inferred] Separate empty-state rendering from zero-search-result states so users do not get onboarding copy when a filter simply matched nothing.
- [Inferred] Track conversion from blank-slate CTA clicks to completed first items.
### Verification criteria
- Verify empty views distinguish "no data yet" from "no filter matches", "permission restricted", and "load error", presenting a clear primary CTA and keyboard-accessible action. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Leaving an empty table or blank white space with no explanation or next step.
- [Inferred] Using vague copy like "Nothing here" without explaining how to add content.

## 21. Related patterns

- [Sample Data](sampledata.md)
- [Template Gallery](templategallery.md)
- [Suggested Action](suggestedaction.md)

## 22. Ethical considerations

- [Inferred] Avoid misleading previews that depict paid-only features as part of the user's current plan without clear labeling.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/BlankSlate
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** Getting Real by 37signals (http://gettingreal.37signals.com/toc.php)
