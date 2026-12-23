# Context Setup

## 1. Pattern identity

- **Name:** Context Setup
- **Also known as:** AI Context Setup, Custom Instructions, Memory Setup, Project Knowledge
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** AI features
- **Canonical URL:** https://ui-patterns.com/patterns/ContextSetup
- **Source completeness:** complete

## 2. Problem it addresses

[Source] An AI assistant produces generic answers until it knows about the user's work, role, and style, but users do not know what context to supply and feel hesitant to share data without clear boundaries.

## 3. Primary user goal

[Source] Give the assistant just enough relevant context to produce tailored, useful output while keeping full visibility and control over what is read and remembered.

## 4. Underlying interaction model

[Source] Request only high-impact context in a short, skippable step with explicit explanations of what will be accessed and why, demonstrate that context at work in the next response, and centralize ongoing management.

## 5. How the pattern works

1. [Source] Ask only for context that visibly improves the next answer (role/goals, key files, writing style, or a specific tool), framing each ask around its concrete benefit.
2. [Source] Before accessing anything, state plainly what will be read, what will be stored, how it will be used, and what the assistant will *not* do (e.g., "It won't send anything on your behalf").
3. [Source] Make every context request skippable, explaining what will be missed ("Answers will be more general") and where to add it later.
4. [Source] Reference the added context visibly in the very next output (e.g., "Based on your Q3 plan...") so the user sees the payoff.
5. [Source] Provide one management view where users can inspect, edit, or delete all instructions, memories, files, and connected sources, or pause memory.

## 6. When to use it

- [Source] When AI output quality depends on knowing the user's documents, role, style, schedule, or past decisions.
- [Source] When users would otherwise have to repeat the same background in every prompt.
- [Source] When users can meaningfully understand and control what is read and stored.

## 7. When not to use it

- [Source] When the assistant already delivers strong first results without any user context (let users experience value first, then ask later).
- [Source] When you cannot state clearly what will be read, stored, or used for.

## 8. Conditions and prerequisites

- [Source] Requires a transparent memory/context management UI and strict scoping of connected data permissions.
- [Inferred] Must support graceful degradation when the user skips context setup.

## 9. Common variations

- [Source] **Custom instructions / role brief:** User enters short text about role, goals, or tone.
- [Source] **File or folder attachment:** User uploads or selects project knowledge documents.
- [Source] **Scoped tool connection:** Links a calendar or inbox with explicit read-only and skip options (building on [Connected Accounts](connectedaccounts.md)).

## 10. Alternative patterns

- [Source] [Connected Accounts](connectedaccounts.md): Focuses on linking external tools; Context Setup covers instructions, files, and memory as well as what the AI does with connected data.
- [Source] [Personalization Form](personalizationform.md): Uses answers once to route onboarding, whereas Context Setup supplies persistent material for ongoing answers.
- [Source] [Smart Prefill](smartprefill.md): Infers fields from existing data automatically rather than asking explicitly first.

## 11. Benefits

- [Source] Eliminates generic first-run AI responses and avoids repetitive prompting.
- [Source] Builds trust through explicit scope explanations, skippability, and visible proof of use.

## 12. Drawbacks and trade-offs

- [Source] Asking for every tool and document upfront ("so the AI knows you") triggers privacy resistance and drop-off.
- [Inferred] Stale or unedited memory items can silently degrade future responses if users do not review them.

## 13. User expectations

- [Source] Users expect to skip context requests and still use the assistant.
- [Source] Users expect to see, edit, delete, or pause anything the assistant remembers about them.

## 14. Cognitive considerations

- [Source] Giving a specific, real reason increases willingness to share context (Langer, Blank & Chanowitz, 1978).
- [Source] Aligns with Human-AI Interaction guidelines: explain why the system acted as it did, show how user input changes future behavior, and let users customize monitoring (Amershi et al., 2019).

## 15. Relevant interaction states

- [Inferred] **Prompting / skippable:** Presenting the benefit, data scope, and Skip option.
- [Inferred] **Applied in output:** Highlighting or citing the user's context in the generated response.
- [Inferred] **Management / paused:** Central view for inspecting, editing, deleting, or pausing stored context.

## 16. Accessibility considerations

- [External standard] Ensure file pickers, instruction fields, skip buttons, and memory-delete controls are keyboard-accessible with clear labels and confirmation announcements (WCAG 2.2).
- **Focus management:** When context preferences open in a drawer or modal, move focus inside on open, close with `Escape`, and restore focus to the Context button on save or cancel. `[External standard]`

## 17. Responsive considerations

- [Inferred] Present context setup steps one at a time on mobile with clear Skip and Continue actions visible without scrolling.

## 18. Content and information requirements

- [Source] Benefit-oriented prompt copy.
- [Source] Plain-language disclosure of what is read, stored, used, and *not* done.
- [Source] Clear explanation of where to add or edit context later if skipped.
- **Information architecture placement:** Expose AI context/instructions both in first-run setup and via a persistent settings/profile drawer linked from the AI workspace header. `[Original recommendation]`

## 19. Typical implementation concerns

- [Source] Track adoption by context type, output quality (ratings, edit/regenerate rate) with vs. without context, and how often users delete items or disable memory (high deletion signals surprise).
### Verification criteria
- Verify users can inspect, edit, or clear stored AI context preferences via keyboard, with explicit disclosure of what context is persisted and used in prompts. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Demanding broad access to all tools and files as a mandatory gate before letting the user try the AI.
- [Source] Using connected data silently without showing what was read or letting users remove it.

## 21. Related patterns

- [Connected Accounts](connectedaccounts.md)
- [Personalization Form](personalizationform.md)
- [Smart Prefill](smartprefill.md)
- [Capability Notice](capabilitynotice.md)

## 22. Ethical considerations

- [Source] Never make broad personal data access the mandatory price of entry, and never obscure what is stored or used.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/ContextSetup
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:**
  - Amershi, S., et al. (2019). Guidelines for human-AI interaction. *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems*, 1-13. https://doi.org/10.1145/3290605.3300233
  - Langer, E. J., Blank, A., & Chanowitz, B. (1978). The mindlessness of ostensibly thoughtful action: The role of "placebic" information in interpersonal interaction. *Journal of Personality and Social Psychology*, 36(6), 635-642. https://doi.org/10.1037/0022-3514.36.6.635
