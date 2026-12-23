# Refinement Controls

## 1. Pattern identity

- **Name:** Refinement Controls
- **Also known as:** Regenerate, Variations, Response Refinement, Steering Controls
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** AI features
- **Canonical URL:** https://ui-patterns.com/patterns/RefinementControls
- **Source completeness:** complete

## 2. Problem it addresses

[Source] Users often treat the first AI output as final and abandon the tool if it is imperfect, because they do not realize they can steer or iterate on it, or how to ask.

## 3. Primary user goal

[Source] Adjust, regenerate, or directly edit an AI-generated result quickly without having to write a brand-new prompt from scratch.

## 4. Underlying interaction model

[Source] Attach a compact set of one-click adjustment actions, a free-form follow-up input, direct editing, and version history directly to every generated output.

## 5. How the pattern works

1. [Source] Place a small set (3 to 5) of common adjustment buttons next to each result: regenerate, show variations, and frequent tweaks (e.g., "Shorter", "Elaborate", "More formal").
2. [Source] Keep a free-form text input nearby for custom adjustments not covered by preset buttons.
3. [Source] Allow direct manual editing of the output and preserve earlier versions (or offer [Undo](undo.md)) so users can revert without fear of losing a good draft.
4. [Source] Clarify whether a refinement modifies the current result in place or creates a new version.
5. [Source] During onboarding, highlight these controls right after the first result appears so users learn iterative steering as part of their first success.

## 6. When to use it

- [Source] When AI output is a draft or starting point that typically benefits from iteration.
- [Source] When users are new to AI tools and do not yet know what follow-up adjustments are possible.

## 7. When not to use it

- [Source] When the output is deterministic and has only one correct answer.

## 8. Conditions and prerequisites

- [Source] Version history or [Undo](undo.md) must be supported so experimentation feels safe.
- [Inferred] The system must retain the prior prompt and output context when applying a refinement action.

## 9. Common variations

- [Source] **Preset adjustment chips:** One-click buttons for tone, length, or format changes.
- [Source] **Regenerate / variations switcher:** Cycles or displays multiple alternative takes on the same prompt.
- [Source] **Hybrid button + follow-up bar:** Combines quick-action buttons with a free-form refinement field.

## 10. Alternative patterns

- [Source] [Suggested Prompts](suggestedprompts.md): Helps users start their *first* request; Refinement Controls help steer the *next* step after an output appears.

## 11. Benefits

- [Source] Teaches users that AI collaboration is iterative, turning an imperfect first answer into a stepping stone rather than a reason to quit.
- [Source] Lowers the effort required for the second request, where many users otherwise drop off.

## 12. Drawbacks and trade-offs

- [Source] Packing too many refinement buttons around an output creates clutter and makes it hard to see which matter.
- [Source] Overwriting a decent draft without version history discourages users from experimenting.

## 13. User expectations

- [Source] Users expect to know whether clicking a control replaces the current text or adds a new version.
- [Source] Users expect to return to an earlier version they liked.

## 14. Cognitive considerations

- [Source] Reduces the effort of formulating follow-up instructions by offering recognizable adjustment labels instead of requiring recall.

## 15. Relevant interaction states

- [Inferred] **Idle (post-output):** Refinement buttons and follow-up input visible beside the result.
- [Inferred] **Refining / streaming:** Clear loading indicator showing the adjustment is in progress while preserving prior version access.
- [Inferred] **Versioned:** Indicator (e.g., "2 / 3") or undo control allowing navigation between earlier and refined outputs.

## 16. Accessibility considerations

- [External standard] Group refinement controls in a semantic toolbar or region with descriptive button labels (e.g., "Make response shorter") and announce updated/regenerated content politely via ARIA live regions (WCAG 2.2).
- **Keyboard & focus:** Ensure refinement buttons/chips (Regenerate, Shorter, Formal) are native `<button>` controls operable via `Tab`/`Enter`/`Space`, keeping focus on the control or announcing updated output politely rather than jumping mid-edit. `[External standard]`

## 17. Responsive considerations

- [Inferred] Wrap or collapse secondary refinement chips into a compact horizontal bar or overflow menu on mobile so they do not crowd the generated content.

## 18. Content and information requirements

- [Source] 3 to 5 clear, action-oriented preset labels based on actual user needs.
- [Source] Clear distinction between in-place edits and new versions.

## 19. Typical implementation concerns

- [Source] Track refinement actions per result and compare return rates of users who refine against those who do not.
- [Inferred] Maintain clean state management for branching or sequential versions so undo/redo stays predictable.
### Verification criteria
- Verify regenerate/tone/edit controls disable or prevent conflicting concurrent requests cleanly, preserve previous response history for undo/comparison, and announce completion via `aria-live="polite"`. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Overloading the output with a dozen adjustment buttons.
- [Source] Destructively overwriting the current output with no way to recover the previous version.

## 21. Related patterns

- [Suggested Prompts](suggestedprompts.md)
- [Undo](undo.md)
- [Source Citations](sourcecitations.md)

## 22. Ethical considerations

- [Inferred] Ensure refinement controls do not silently alter factual claims without updating any attached citations or confidence indicators.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/RefinementControls
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** Amershi, S., et al. (2019). Guidelines for Human-AI Interaction (https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/). Proceedings of CHI 2019.
