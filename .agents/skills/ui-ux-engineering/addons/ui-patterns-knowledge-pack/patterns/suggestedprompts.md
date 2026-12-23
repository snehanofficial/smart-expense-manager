# Suggested Prompts

## 1. Pattern identity

- **Name:** Suggested Prompts
- **Also known as:** Starter Prompts, Prompt Suggestions, Example Prompts
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** AI features
- **Canonical URL:** https://ui-patterns.com/patterns/SuggestedPrompts
- **Source completeness:** complete

## 2. Problem it addresses

[Source] An empty natural-language prompt box forces new users to guess what the system can do and how to phrase a request before they have any experience with it.

## 3. Primary user goal

[Source] Discover effective, relevant ways to use an AI or search interface and launch a first request without writing a prompt from scratch.

## 4. Underlying interaction model

[Source] Display a small set of concrete, clickable example requests near the empty prompt box that model well-formed prompts and optionally populate the input for editing before submission.

## 5. How the pattern works

1. [Source] Show a few clickable example prompts in the empty state beside or above the prompt input.
2. [Source] Write each suggestion as a complete, well-formed request that reliably produces a strong result (e.g., "Summarize this document").
3. [Source] Tailor suggestions to common user jobs or current context (open document, connected data, or signup role).
4. [Source] Consider populating the prompt box on click rather than auto-sending, so users can adapt the request to their situation.
5. [Source] Rotate or refresh suggestions as the user's work evolves, optionally offering a compact "Refresh" control.

## 6. When to use it

- [Source] When the product accepts open-ended natural-language input (AI assistant, generator, or conversational search).
- [Source] When new users do not yet know which prompts yield good results.
- [Source] When you want to demonstrate capability breadth without forcing a tour.

## 7. When not to use it

- [Source] When suggestions would be generic and disconnected from the user's actual goal.
- [Inferred] When the interface uses structured form controls rather than open-ended text input.

## 8. Conditions and prerequisites

- [Inferred] Every suggested prompt must be tested against the live system so it consistently produces a high-quality first response.

## 9. Common variations

- [Source] **Edit-before-send chips:** Clicking fills the prompt field with editable template text.
- [Source] **One-click send cards:** Clicking submits the request immediately for zero-friction first output.
- [Source] **Context-aware / refreshable prompts:** Suggestions dynamically reflect open files or connected apps, with a refresh button to cycle more examples.

## 10. Alternative patterns

- [Source] [Input Prompt](inputprompt.md): Hints at expected formatting inside a traditional form field via placeholder text.
- [Inferred] [Capability Notice](capabilitynotice.md): Explains strengths and limitations explicitly rather than only showing example requests.

## 11. Benefits

- [Source] Lowers the barrier to the first prompt and teaches effective phrasing by example.
- [Source] Reveals what tools or context the assistant can reach without a separate tutorial.

## 12. Drawbacks and trade-offs

- [Source] Flashy "show-off" prompts that do not match real user jobs waste first-impression trust.
- [Inferred] Too many prompt cards clutter the empty state and recreate choice overload.

## 13. User expectations

- [Source] Users expect suggested prompts to work reliably and produce useful output on the first try.
- [Inferred] Users expect to be able to customize a prompt if it contains placeholder details.

## 14. Cognitive considerations

- [Source] Converts a difficult recall task (inventing a prompt from nothing) into an easy recognition task ([Recognition over Recall](recognition-over-recall.md)).

## 15. Relevant interaction states

- [Inferred] **Empty / initial state:** Prompt suggestions visible around the empty input box.
- [Inferred] **Populated / editing:** User clicked a suggestion and is customizing it in the input box.
- [Inferred] **Active conversation:** Suggestions fade or move out of the way once the user starts conversing (handing off to [Refinement Controls](refinementcontrols.md)).
- **Pending / generating:** Disable or clearly indicate pending generation when a starter prompt triggers an AI response, preventing duplicate submissions while preserving cancel/stop capability. `[Original recommendation]`

## 16. Accessibility considerations

- [External standard] Implement clickable prompt suggestions as semantic `<button>` elements with clear focus indicators and keyboard activation (WCAG 2.2).
- [External standard] If clicking populates the input field, move focus to the input field so keyboard and screen reader users can edit or submit immediately.

## 17. Responsive considerations

- [Inferred] Display 2 to 3 concise prompt chips/cards stacked or horizontally scrollable on mobile so the input box remains visible above the keyboard.

## 18. Content and information requirements

- [Source] Complete, natural-language example requests tailored to real user jobs and current context.

## 19. Typical implementation concerns

- [Source] Track the share of first-time users who start from a suggestion and compare result quality and reuse against users who typed their own first prompt.
- [Inferred] Pair with [Refinement Controls](refinementcontrols.md) and [Source Citations](sourcecitations.md) so users learn both how to steer outputs and how to verify them.
### Verification criteria
- Verify starter prompts are keyboard-focusable `<button>` elements, populate or submit cleanly without duplicate fires while generating, and wrap without horizontal overflow on `320px` screens. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Highlighting impressive-looking novelty prompts instead of practical tasks users actually came to do.
- [Inferred] Showing static suggestions that fail when the user has not yet connected the required data or file.

## 21. Related patterns

- [Recognition over Recall](recognition-over-recall.md)
- [Input Prompt](inputprompt.md)
- [Refinement Controls](refinementcontrols.md)
- [Source Citations](sourcecitations.md)
- [Capability Notice](capabilitynotice.md)

## 22. Ethical considerations

- [Inferred] Ensure suggested prompts reflect realistic, representative outputs rather than cherry-picked demos that exaggerate system reliability.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/SuggestedPrompts
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:** Amershi, S., et al. (2019). Guidelines for Human-AI Interaction (https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/). Proceedings of CHI 2019.
