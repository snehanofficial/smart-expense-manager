# Personalization Form

## 1. Pattern identity

- **Name:** Personalization Form
- **Also known as:** Onboarding Survey, Welcome Survey, Onboarding Quiz, Use-case Picker
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Setting up
- **Canonical URL:** https://ui-patterns.com/patterns/PersonalizationForm
- **Source completeness:** Complete

## 2. Problem it addresses

Users arrive with diverse goals, roles, and experience levels, yet a single generic onboarding path treats everyone identically `[Source]`.

## 3. Primary user goal

Receive a tailored starting workspace, template, or first task matched to their role and goal with minimal upfront effort `[Source]`.

## 4. Underlying interaction model

Branching intake form: the user answers 1 to 3 quick multiple-choice questions (or skips), and the system immediately routes them into a customized initial state `[Source]`.

## 5. How the pattern works

1. Ask 1 to 3 short questions about recognizable user goals or situations (such as "What do you want to do first?" or "What is your role?") `[Source]`.
2. Present a small set of large, clearly labeled options (with icons and a one-line explanation where helpful), plus an "Other" choice and a visible "Skip" option `[Source]`.
3. State clearly why you are asking (for example, "We will set up the right starting point for you") `[Source]`.
4. Ensure every answer visibly changes what appears next: selected templates, initial checklist tasks, sample data, or prioritized features `[Source]`.
5. Drop the user directly into the tailored starting point and let them update their preferences later in settings `[Source]`.

## 6. When to use it

- When the product serves distinct use cases, roles, or skill levels `[Source]`.
- When answers will visibly alter the initial template, first task, or guidance `[Source]`.
- When landing on the wrong starting path is costly (such as dropping a beginner into an expert workspace) `[Source]`.

## 7. When not to use it

- When answers are only collected for marketing or sales segmentation `[Source]`.
- When nearly all users share a single dominant use case `[Source]`.

## 8. Conditions and prerequisites

- Distinct, genuinely tailored post-form experiences mapped to each answer `[Source]`.
- A sensible default path built from Good Defaults when the user skips `[Source]`.
- Settings access so users can revise choices later `[Source]`.

## 9. Common variations

- **Single-question role/use-case picker:** One screen with 3 to 5 large icon cards `[Source]`.
- **Multi-step 2 to 3 question intake:** Sequential quick-tap questions covering goal, role, and team size `[Source]`.

## 10. Alternative patterns

- [Welcome Screen](welcomescreen.md): Offers a few equal starting paths without a dedicated survey `[Inferred]`.
- [Context Setup](contextsetup.md): Captures persistent instructions and reference material for an AI assistant rather than one-time onboarding routing `[Source]`.
- [Progressive Disclosure](progressivedisclosure.md): Defers non-essential role or tool questions until the user reaches the relevant feature `[Source]`.

## 11. Benefits

- Matches initial guidance, templates, and tasks to each user's actual goal `[Source]`.
- Creates a sense of ownership that increases follow-through `[Source]`.
- Replaces open-ended setup decisions with fast, scannable choices `[Source]`.

## 12. Drawbacks and trade-offs

- Susceptible to form creep as marketing, sales, and research teams add non-functional questions `[Source]`.
- New users may not yet know how to answer product-specific role questions `[Source]`.

## 13. User expectations

- Users expect every question asked during onboarding to visibly improve their immediate workspace `[Source]`.
- Users expect a way to skip without breaking the product `[Source]`.

## 14. Cognitive considerations

- Leverages Commitment and Consistency: stating a goal increases commitment to the tailored path `[Source]`.
- Leverages Limited Choice: a few large labeled options require far less effort than open-ended prompts `[Source]`.

## 15. Relevant interaction states

- Question display state (clear rationale, large options, "Other", "Skip") `[Source]`.
- Tailored landing state (visibly reflects chosen answers) `[Source]`.
- Default fallback state (when skipped, uses Good Defaults) `[Source]`.

## 16. Accessibility considerations

- Group multiple-choice option cards as proper radio groups or checkboxes with clear focus indicators and keyboard arrow/tab navigation `[External standard]`.
- Ensure icon-assisted cards rely on visible text labels rather than icons alone `[External standard]`.

## 17. Responsive considerations

- Reflow option cards cleanly into a single or two-column grid on mobile so all choices remain easy to tap `[Inferred]`.

## 18. Content and information requirements

- Goal-oriented, jargon-free question and option wording ("Share team updates" rather than "Configure workspaces") `[Source]`.
- One-line explanation of why the form is shown `[Source]`.
- Clear "Skip" action `[Source]`.

## 19. Typical implementation concerns

- Auditing every question to confirm it drives a visible UI change and removing any that do not `[Source]`.
- Tracking form completion rate and activation rate segmented by answer to verify each tailored path performs well `[Source]`.
### Verification criteria
- Verify users can skip personalization cleanly, change selections later in Settings, and navigate selectable cards/chips via keyboard with synchronized `aria-pressed` or radio/checkbox semantics. `[External standard]` `[Original recommendation]`
- Verify selected answers visibly tailor defaults or starter views without locking out other workspace capabilities. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- **Marketing interrogation:** Asking "How did you hear about us?" or company revenue before the user sees value `[Source]`.
- **Placebo personalization:** Asking questions whose answers change nothing in the resulting workspace `[Source]`.
- **Jargon questions:** Asking newcomers to pick internal product concepts they do not understand yet `[Source]`.
- **Mandatory unskippable survey:** Blocking entry when users are unsure how to answer `[Source]`.

## 21. Related patterns

- [Template Gallery](templategallery.md)
- [Onboarding Checklist](onboardingchecklist.md)
- [Good Defaults](gooddefaults.md)
- [Limited Choice](limited-choice.md)
- [Commitment and Consistency](commitment-consistency.md)
- [Progressive Disclosure](progressivedisclosure.md)
- [Context Setup](contextsetup.md)
- [Settings](settings.md)

## 22. Ethical considerations

- Do not disguise marketing or sales qualification surveys as product personalization `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/PersonalizationForm
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
