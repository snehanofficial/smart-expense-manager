# Capability Notice

## 1. Pattern identity

- **Name:** Capability Notice
- **Also known as:** Capabilities and Limitations, AI Caveat, What I Can Do, Expectation Setting
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** AI features
- **Canonical URL:** https://ui-patterns.com/patterns/CapabilityNotice
- **Source completeness:** complete

## 2. Problem it addresses

[Source] New users do not know what an AI assistant excels at or where it fails, causing them either to ask for impossible tasks and abandon it, or to over-rely on it in high-stakes situations.

## 3. Primary user goal

[Source] Understand what the AI can do well, what it cannot do, and when its output needs verification.

## 4. Underlying interaction model

[Source] Calibrate user trust before first use by stating specific strengths as actionable tasks and specific limits in plain language, then repeating relevant caveats in context when risky requests occur.

## 5. How the pattern works

1. [Source] Before or at first use, list two or three concrete tasks the assistant handles well, making each clickable so it doubles as a starting prompt.
2. [Source] State specific limitations in plain words (e.g., "It can't see files you haven't shared", "It can get numbers wrong") instead of a vague legal disclaimer.
3. [Source] Communicate reliability where known and tell the user what to verify (e.g., "Check dates and amounts before you send").
4. [Source] Keep a brief permanent reminder near the input, and surface targeted warnings when the user's request touches a known weak area (such as calculations, legal advice, or recent events).
5. [Source] Update the notice whenever capabilities change and highlight what is new.

## 6. When to use it

- [Source] When an AI assistant performs well on some tasks and unreliably on others, and the UI alone does not reveal the boundary.
- [Source] When users bring inflated or mismatched expectations from marketing or other AI tools.
- [Source] When an inaccurate answer would carry real cost for the user, making verification essential.

## 7. When not to use it

- [Source] As a generic, unreadable legal disclaimer that does not actually change user behavior.
- [Inferred] When the feature is deterministic and has no probabilistic failure modes to calibrate.

## 8. Conditions and prerequisites

- [Inferred] Product teams must maintain an accurate, up-to-date inventory of what the model can access, what tools it lacks, and which task types are error-prone.

## 9. Common variations

- [Source] **First-use overview + clickable tasks:** Combines capability summary, limitations, and starter prompts on the initial screen.
- [Source] **Contextual inline caveat:** Triggers a targeted warning near the input or output when a prompt involves numbers, dates, legal topics, or unshared files.

## 10. Alternative patterns

- [Source] [Source Citations](sourcecitations.md): Operates per answer after generation to show where claims came from and how certain the system is; pairs with Capability Notice for factual tasks.
- [Inferred] [Suggested Prompts](suggestedprompts.md): Shows good example requests without explicitly detailing system limitations.

## 11. Benefits

- [Source] Calibrates trust so users neither under-use helpful features nor blindly trust error-prone outputs (Lee & See, 2004).
- [Source] Improves acceptance of imperfect AI by preparing users realistically before errors occur (Kocielnik, Amershi & Bennett, 2019).

## 12. Drawbacks and trade-offs

- [Source] Overselling capabilities ("can do anything") sets up harsher disappointment on the first failure.
- [Source] Generic boilerplate ("AI can make mistakes") in tiny print is quickly tuned out and adds no real protection.

## 13. User expectations

- [Source] Users expect honest, concrete guidance on what data the AI can see and what tasks it can reliably perform.
- [Inferred] Users expect clickable capability examples to work reliably as first prompts.

## 14. Cognitive considerations

- [Source] Supports appropriate reliance on automation (Lee & See, 2004) and aligns with Human-AI Interaction Guidelines 1 and 2: make clear what the system can do and how well it can do it (Amershi et al., 2019).

## 15. Relevant interaction states

- [Source] **Pre-use / empty state:** Shows strengths (as clickable tasks) and core limits.
- [Source] **Persistent input footer:** Concise ongoing reminder near the prompt box.
- [Source] **Contextual warning:** Triggered when a user prompt enters a high-risk or unsupported domain.

## 16. Accessibility considerations

- [External standard] Ensure the notice and any contextual warnings are readable by screen readers, maintain sufficient color contrast, and do not rely solely on muted gray fine print (WCAG 2.2).
- **Focus management:** Keep expandable limitation details operable via `<button aria-expanded>` or `<details>` without hijacking focus away from the prompt input on initial load. `[External standard]`

## 17. Responsive considerations

- [Inferred] Keep the permanent input-area notice concise (one short line) on mobile so it does not crowd the keyboard or prompt box.

## 18. Content and information requirements

- [Source] Two to three specific, recognizable strength tasks.
- [Source] Plain-language list of concrete limitations and verification advice.
- [Source] Up-to-date changelog note when capabilities expand.
- **Information architecture placement:** Place concise capability framing directly inside the empty AI workspace or beneath the prompt composer rather than hiding it in external docs. `[Original recommendation]`

## 19. Typical implementation concerns

- [Source] Track the share of first requests the assistant cannot handle, user verification/correction rates in flagged areas, and retention after a user's first failed request.
### Verification criteria
- Verify capability notices explain both strengths and failure boundaries plainly, remain non-blocking and scannable on mobile, and never fabricate accuracy guarantees. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Hiding behind a generic "AI can make mistakes" footer that nobody reads.
- [Source] Promising in onboarding that the assistant can "do anything."
- [Inferred] Letting capability notices go stale after model or tool-access updates.

## 21. Related patterns

- [Source Citations](sourcecitations.md)
- [Suggested Prompts](suggestedprompts.md)
- [Context Setup](contextsetup.md)

## 22. Ethical considerations

- [Source] A capability notice must genuinely inform user reliance and verification behavior rather than serving merely as liability-shifting legal cover.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/CapabilityNotice
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:**
  - Amershi, S., et al. (2019). Guidelines for human-AI interaction. *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems*, 1-13. https://doi.org/10.1145/3290605.3300233
  - Kocielnik, R., Amershi, S., & Bennett, P. N. (2019). Will you accept an imperfect AI? Exploring designs for adjusting end-user expectations of AI systems. *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems*, 1-14. https://doi.org/10.1145/3290605.3300641
  - Lee, J. D., & See, K. A. (2004). Trust in automation: Designing for appropriate reliance. *Human Factors*, 46(1), 50-80. https://doi.org/10.1518/hfes.46.1.50_30392
