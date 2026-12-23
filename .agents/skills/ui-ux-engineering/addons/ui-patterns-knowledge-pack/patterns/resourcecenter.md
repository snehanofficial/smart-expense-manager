# Resource Center

## 1. Pattern identity

- **Name:** Resource Center
- **Also known as:** Help Center Widget, Help Hub, In-app Help Menu, Help Launcher
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Finding your way
- **Canonical URL:** https://ui-patterns.com/patterns/ResourceCenter
- **Source completeness:** Complete

## 2. Problem it addresses

Users get stuck at unpredictable moments on varied questions, and leaving the product to search an external help site breaks their workflow `[Source]`.

## 3. Primary user goal

Find answers, replay onboarding guidance, or reach support right inside the product without losing their place `[Source]`.

## 4. Underlying interaction model

Persistent on-demand help drawer: a fixed, recognizable launcher ("?" or "Help") opens an in-app panel featuring plain-language search, screen-contextual suggestions, consolidated onboarding resources, and human support escalation `[Source]`.

## 5. How the pattern works

1. Place one persistent, clearly labeled help trigger ("?" or "Help") in a consistent corner or main menu `[Source]`.
2. Open a panel over the current screen with a prominent search field at the top that matches synonyms and displays answers inline `[Source]`.
3. Below search, show context-aware articles or short videos tailored to the user's current page and onboarding stage `[Source]`.
4. Consolidate other guidance tools inside the panel: replayable tours, the onboarding checklist, keyboard shortcuts, and release notes `[Source]`.
5. Keep articles inside the panel (not a new tab) so users can read while trying the steps, and end the panel with a clear path to support or community with expected reply times `[Source]`.

## 6. When to use it

- When the product is rich enough that you cannot predict or inline every question in advance `[Source]`.
- When help content (articles, videos, tours, release notes) already exists on a separate site `[Source]`.
- When users encounter new questions after their first session as they reach unfamiliar features `[Source]`.

## 7. When not to use it

- When the product has only a few screens that can explain themselves through clear labels and occasional inline hints `[Source]`.
- As an excuse to hide basic explanations that belong directly in the interface `[Source]`.

## 8. Conditions and prerequisites

- Searchable knowledge base supporting plain-language synonyms `[Source]`.
- Route/page context awareness for contextual article suggestions `[Source]`.
- Support or community escalation channel `[Source]`.

## 9. Common variations

- **Corner launcher + slide-over panel:** Persistent "?" button opening an in-place drawer `[Source]`.
- **Menu-integrated help hub:** Help trigger in the main navigation opening the same unified panel `[Source]`.

## 10. Alternative patterns

- [Inline Help Box](inlinehelpbox.md): Proactively displays one essential explanation directly on the screen without waiting to be asked `[Source]`.
- [Onboarding Checklist](onboardingchecklist.md): Finite list of setup tasks meant to be completed, often housed inside the Resource Center `[Source]`.

## 11. Benefits

- Provides help in seconds without an external tab detour `[Source]`.
- Gives users a reliable, recognizable place to revisit dismissed tours or checklists `[Source]`.
- Surfaces unanswered search queries that reveal documentation or UI gaps `[Source]`.

## 12. Drawbacks and trade-offs

- Can tempt teams to offload basic UI clarity into help articles `[Source]`.
- Requires ongoing maintenance of search synonyms and contextual mappings `[Inferred]`.

## 13. User expectations

- Users expect to find help in a consistent place, search in everyday words, read answers without leaving their task, and reach a human if stuck `[Source]`.

## 14. Cognitive considerations

- Leverages Recognition over Recall: a persistent "?" launcher means users recognize where help lives rather than remembering external URLs `[Source]`.
- Reduces task-switching cost by keeping articles open alongside the live workspace `[Source]`.

## 15. Relevant interaction states

- Collapsed launcher state (persistent "?" / "Help" button) `[Source]`.
- Open panel state (search bar, contextual suggestions, guidance links, support footer) `[Source]`.
- Inline article reading state (stays open while user interacts with the app) `[Source]`.
- Empty search / support escalation state `[Source]`.
- **Pending / search:** Show lightweight loading skeletons/spinners for help search queries and handle offline/search failures with a direct support fallback. `[Original recommendation]`

## 16. Accessibility considerations

- Ensure the launcher button has a clear accessible name ("Help" or "Resource Center"), keyboard focus returns cleanly when the panel closes, and search results are announced `[External standard]`.

## 17. Responsive considerations

- Expand the panel to a full-height sheet on mobile viewports while preserving a clear close button `[Inferred]`.

## 18. Content and information requirements

- Synonym-aware search index `[Source]`.
- Context-matched articles and short videos `[Source]`.
- Links to replayable tours, checklist, shortcuts, and changelog `[Source]`.
- Support/community link with typical response time `[Source]`.

## 19. Typical implementation concerns

- Tracking panel open rate, zero-result searches (to guide new docs), and help-to-support escalation rate `[Source]`.
- Using frequent searches from a specific screen as a signal to add an Inline Help Box or improve UI labels `[Source]`.
### Verification criteria
- Verify the help hub opens and closes cleanly via keyboard (`Escape` restores focus to the trigger), handles empty/failed doc searches gracefully, and works without overlapping primary controls on `320px` viewports. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **New-tab ejection:** Opening every help article in an external tab, breaking the user's flow `[Source]`.
- **Dead-end panel:** Offering search and articles with no way to contact support or community `[Source]`.
- **UI crutch:** Hiding basic interface clarity inside help articles `[Source]`.

## 21. Related patterns

- [Inline Help Box](inlinehelpbox.md)
- [Onboarding Checklist](onboardingchecklist.md)
- [Recognition over Recall](recognition-over-recall.md)
- [Guided Tour](guided-tour.md)
- [Keyboard Shortcuts](keyboard-shortcuts.md)

## 22. Ethical considerations

- Be honest about support response times and never use a help widget to block users from reaching human support `[Source]`, `[Inferred]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/ResourceCenter
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
- Additional source cited: Novick, D. G., & Ward, K. (2006). Why don't people read the manual? *Proceedings of the 24th Annual ACM International Conference on Design of Communication*, 11-18. https://doi.org/10.1145/1166324.1166329
