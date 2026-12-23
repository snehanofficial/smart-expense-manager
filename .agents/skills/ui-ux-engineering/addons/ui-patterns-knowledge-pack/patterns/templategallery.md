# Template Gallery

## 1. Pattern identity

- **Name:** Template Gallery
- **Also known as:** Templates, Starter Templates, Template Picker
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Reaching first value
- **Canonical URL:** https://ui-patterns.com/patterns/TemplateGallery
- **Source completeness:** complete

## 2. Problem it addresses

[Source] When confronted with a blank canvas, users often do not know what a good outcome looks like or how to structure their work from scratch.

## 3. Primary user goal

[Source] Start quickly from a proven, recognizable structure and adapt it to their own needs instead of building from zero.

## 4. Underlying interaction model

[Source] Present a curated set of visual, ready-to-use starting structures that open as editable copies in one click.

## 5. How the pattern works

1. [Source] Display templates with visual previews (such as thumbnails or full-size previews) and clear titles describing what each template is for.
2. [Source] During onboarding, show a small, goal-matched subset of templates; organize the full library by category and search for later browsing.
3. [Source] Let the user pick a template and open an editable copy in a single click, pre-filled with realistic example content they can replace piece by piece.
4. [Source] Keep a "Start blank" option alongside the templates for experienced users.
5. [Source] Optionally allow users or teams to publish and share their own templates over time.

## 6. When to use it

- [Source] When users create documents, boards, projects, designs, or workflows from scratch.
- [Source] When good outcomes follow repeatable, recognizable structures.
- [Source] When you want to demonstrate product capabilities through concrete examples.

## 7. When not to use it

- [Source] When available templates would steer users toward workflows that do not fit their actual goal.
- [Inferred] When the creation task is a simple single-field or atomic action that needs no structural scaffold.

## 8. Conditions and prerequisites

- [Inferred] Templates must instantiate as independent, editable copies so users never overwrite the shared template itself.
- [Inferred] Any example content inside a template must be clearly distinguishable from the user's real content.

## 9. Common variations

- [Source] **Goal-filtered onboarding picker:** Curates a few templates based on signup or personalization answers.
- [Source] **Full-preview gallery:** Shows multi-page or full-size previews plus related ("More like this") suggestions.
- [Source] **Community template gallery:** Lets users publish and browse templates created by other users.

## 10. Alternative patterns

- [Source] [Blank Slate](blankslate.md): Explains an empty view and invites the user to create their first item from scratch.
- [Source] [Sample Data](sampledata.md): Populates a demo space for exploration and testing rather than providing a permanent starting structure.

## 11. Benefits

- [Source] Shortens time to a first meaningful result because editing is easier than creating from scratch.
- [Source] Teaches product structure and best practices by example.
- [Source] Increases user ownership as users customize the template ([IKEA Effect](ikea-effect.md)).

## 12. Drawbacks and trade-offs

- [Source] Hundreds of undifferentiated templates turn the blank-page problem into a choice-overload problem ([Limited Choice](limited-choice.md)).
- [Source] Impressive-looking templates that mismatch the user's goal force users to undo structure later.

## 13. User expectations

- [Source] Users expect to see a visual preview and a plain description of who a template suits before opening it.
- [Source] Users expect clicking "Use template" to drop them straight into an editable copy.

## 14. Cognitive considerations

- [Source] Leverages recognition over recall by showing concrete examples of finished work.
- [Source] Engages the [IKEA Effect](ikea-effect.md): adapting a template makes the result feel like the user's own work.
- [Source] Requires curating choices to avoid decision paralysis ([Limited Choice](limited-choice.md)).

## 15. Relevant interaction states

- [Inferred] **Browsing / filtering:** Scanning categories, searching, or viewing personalized recommendations.
- [Inferred] **Previewing:** Inspecting a template's full layout and description before committing.
- [Inferred] **Instantiating:** Creating an editable copy and opening it in the editor.
- **Pending / cloning:** Indicate template preview loading and workspace-creation progress cleanly while preventing duplicate template imports. `[Original recommendation]`

## 16. Accessibility considerations

- [External standard] Provide descriptive `alt` text or accessible labels for template preview thumbnails, and ensure keyboard navigation across gallery cards and category filters (WCAG 2.2).
- [External standard] Ensure preview modals trap focus appropriately and can be closed with `Escape`.

## 17. Responsive considerations

- [Inferred] Reflow gallery grids from multi-column layouts on desktop to single- or two-column scrollable cards on mobile.
- [Inferred] Keep the "Use template" and "Start blank" actions reachable without excessive scrolling on small viewports.

## 18. Content and information requirements

- [Source] Visual preview ([Thumbnail](thumbnail.md) or full preview) of the finished result.
- [Source] Clear title and short description stating what the template is for and who it suits.
- [Source] Clear labeling of placeholder/example content inside instantiated templates.

## 19. Typical implementation concerns

- [Source] Track template adoption rate, time to first meaningful result, and retention of template starters versus blank starters.
- [Inferred] Version templates carefully so updates to gallery templates do not break existing user copies.
### Verification criteria
- Verify template previews and filters operate via keyboard, handle load/clone errors without losing context, and apply templates cleanly without overwriting existing user data unannounced. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Dumping an uncurated wall of dozens or hundreds of templates during onboarding.
- [Source] Omitting a "Start blank" option, forcing experienced users to delete template content.
- [Inferred] Failing to label example content inside templates, causing users to publish placeholder text.

## 21. Related patterns

- [Blank Slate](blankslate.md)
- [Sample Data](sampledata.md)
- [Thumbnail](thumbnail.md)
- [IKEA Effect](ikea-effect.md)
- [Limited Choice](limited-choice.md)

## 22. Ethical considerations

- [Inferred] Clearly mark paid-only templates before the user invests time previewing or customizing them.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/TemplateGallery
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** None listed.
