# UI-Patterns Companion Knowledge Pack

- **Source:** [UI-Patterns.com](https://ui-patterns.com/patterns) (`203` canonical patterns, collected `2026-12-01`)
- **Author / Publisher:** Anders Toxboe / Learning Loop ApS (`© 2007-2026 Learning Loop ApS`)
- **License:** `CC BY-NC-SA 2.5 DK` (https://creativecommons.org/licenses/by-nc-sa/2.5/dk/) — NonCommercial & ShareAlike terms apply; see [LICENSE.md](LICENSE.md) and [ATTRIBUTION.md](ATTRIBUTION.md).

## Package Structure

- [manifest.yaml](manifest.yaml): Machine-readable package metadata, entry points, counts, and license boundaries.
- [catalogue.yaml](catalogue.yaml): Inventory of all `203` canonical patterns (`191` complete + `12` incomplete source entries, `3` deduplicated redirect aliases), preserving names, types, categories, subcategories, canonical URLs, and local paths.
- [categories/](categories/): `11` decision-oriented category guides (`6` for UI interaction patterns, `5` for persuasive and cognitive concepts).
- [patterns/](patterns/): `203` standalone, 23-section pattern specifications (`patterns/<slug>.md`).
- [LICENSE.md](LICENSE.md) & [ATTRIBUTION.md](ATTRIBUTION.md): Full attribution, file-origin classification, and usage restrictions.

## Separation of Concerns: UI Patterns vs. Persuasive Concepts

Keep concrete **UI Interaction Patterns** (`124` patterns) separate from **Persuasive & Cognitive Concepts** (`79` patterns):

- **UI Interaction Patterns** address concrete interface, layout, input, onboarding, navigation, and data-display problems (for example, `Wizard`, `Navigation Tabs`, `Table Filter`).
- **Persuasive & Cognitive Concepts** describe human psychological tendencies, perception rules, feedback timing, and game-mechanic motivators (for example, `Loss Aversion`, `Recognition over Recall`, `Goal-Gradient Effect`). Use them to explain *why* an interface choice works and to audit ethical or dark-pattern risks, never as standalone widget blueprints.

## Discovery Dimensions in `catalogue.yaml`

Each of the `203` entries in [catalogue.yaml](catalogue.yaml) is indexed by six discovery dimensions (with controlled vocabularies declared under `discovery_schema`) so agents can locate relevant patterns without bulk-loading files:

1. **User task (`user_tasks`):** 2–4 concrete user goals (for example, `reorder-items`, `verify-ai-claims-against-sources`, `narrow-table-rows-by-column`).
2. **Interaction category (`interaction_category`):** Functional role (`form-and-data-entry`, `navigation-and-wayfinding`, `data-exploration-and-display`, `onboarding-and-activation`, `feedback-and-system-status`, `access-monetization-and-exit`, `social-and-collaboration`, `ai-interaction`, `behavioral-and-cognitive-principle`).
3. **Information complexity (`information_complexity`):** `low`, `medium`, or `high` data/structure density handled by the pattern.
4. **Risk (`risk_level` & `risk_dimensions`):** `low`, `medium`, or `high` risk across `error-and-data-loss`, `accessibility-exclusion`, `cognitive-overload`, `dark-pattern-abuse`, `privacy-and-security`, `workflow-interruption`, or `low-risk`.
5. **Device and input mode (`device_and_input_modes`):** Supported targets and accessibility constraints (`desktop`, `mobile`, `pointer`, `touch`, `keyboard`, `screen-reader`, `cross-device`, `keyboard-alternative-required`, `responsive-reflow-critical`).
6. **Workflow context (`workflow_context`):** Where the pattern operates (`first-time-onboarding`, `workspace-setup`, `form-entry`, `authoring-and-editing`, `navigation-wayfinding`, `data-analysis`, `search-and-filtering`, `content-browsing`, `media-inspection`, `ai-assistance`, `checkout-and-billing`, `account-lifecycle`, `social-and-community`, `habit-and-retention`, `high-frequency-expert`, `decision-and-conversion`).

## Contextual Pattern-Selection Process

Follow these eight contextual steps rather than a rigid numeric scoring formula:

1. **Identify the user task:** Clarify what the user is trying to accomplish, how often, and under what stakes.
2. **Identify the interaction need:** Determine whether the problem involves data entry, navigation, data exploration, onboarding, feedback, access/exit, social collaboration, or AI interaction.
3. **Narrow down viable patterns:** Filter `catalogue.yaml` using the six discovery dimensions and read only the matching category guide(s) in `categories/<category>.md`.
4. **Compare meaningful alternatives:** Read `1–4` candidate files (`patterns/<slug>.md`) and compare them against sibling options and core UX trade-offs—never bulk-load all `203` files.
5. **Exclude unsuitable choices:** Eliminate patterns whose *When not to use*, risk profile, device/input limits, or complexity mismatch the user's context.
6. **Select the simplest appropriate pattern:** Prefer the least complex pattern that solves the user task reliably (or design a justified custom alternative when none fits).
7. **Adapt to the application context:** Tailor semantics, keyboard behavior, focus management, responsive adaptation, states (loading, validation, permissions, cancellation/recovery), and stack primitives to the product. For the `12` entries marked `source_completeness: incomplete`, verify all decisions against WCAG 2.2 AA and core UX engineering rules.
8. **Define verification criteria:** Adopt concrete, observable checks from each selected pattern's verification criteria and test them end-to-end.

> **Applicability Rule:** Evaluate every pattern only on the dimensions relevant to its interaction surface (for example, loading/pending states apply to asynchronous operations, validation/error states apply to user input or commands, and permission/authorization checks apply when access, roles, privacy, or OS capabilities are involved).

## Provenance Tagging in Pattern Files

Pattern files explicitly distinguish origin and authority:
- `[Source]` — Original research from UI-Patterns.com (`Anders Toxboe / Learning Loop ApS`).
- `[External standard]` — Official standards (W3C WCAG 2.2, WAI-ARIA 1.2 / APG, HTML specs).
- `[Platform convention]` — Existing OS, browser, or native widget conventions.
- `[Inferred]` — Adapted guidance synthesized for agent engineering workflows.
- `[Original recommendation]` — Original evaluation, verification, or trade-off recommendations added for this pack.
- `Not stated in source` — Explicit disclosure when the original source omitted a topic.

## Category Guides

### UI Interaction Patterns (124 patterns)

| Category | Patterns | Guide |
|---|---:|---|
| Getting input | 29 | [getting-input.md](categories/getting-input.md) |
| Onboarding | 42 | [onboarding.md](categories/onboarding.md) |
| Navigation | 26 | [navigation.md](categories/navigation.md) |
| Dealing with data | 11 | [dealing-with-data.md](categories/dealing-with-data.md) |
| Social (UI) | 11 | [ui-social.md](categories/ui-social.md) |
| Miscellaneous | 5 | [miscellaneous.md](categories/miscellaneous.md) |

### Persuasive & Cognitive Concepts (79 patterns)

| Category | Patterns | Guide |
|---|---:|---|
| Cognition | 25 | [cognition.md](categories/cognition.md) |
| Game mechanics | 19 | [game-mechanics.md](categories/game-mechanics.md) |
| Perception and memory | 12 | [perception-and-memory.md](categories/perception-and-memory.md) |
| Feedback | 6 | [feedback.md](categories/feedback.md) |
| Social (Persuasive) | 17 | [persuasive-social.md](categories/persuasive-social.md) |
