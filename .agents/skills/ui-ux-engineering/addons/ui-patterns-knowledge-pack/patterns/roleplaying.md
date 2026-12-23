# Role Playing

## 1. Pattern identity

- **Name:** Role Playing `[Source]`
- **Also known as:** None `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Social `[Source]`
- **Subcategory:** Social biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Roleplaying `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

People adapt their behavior, attitudes, and engagement to match the social role or persona they adopt within a given context. `[Source]`

## 3. When to use

- Use when helping users explore unfamiliar perspectives, learn complex skills, or reconsider attitudes through active participation. `[Source]`
- Use when establishing clear, constructive community norms and expectations for how participants interact. `[Source]`
- Use when offering a playful or structured frame (such as mentor, reviewer, explorer, or advocate) that motivates contribution. `[Source]`

## 4. When not to use

- Do not use to trick users into advocating positions they disagree with or to manipulate beliefs covertly. `[Inferred]`
- Do not use rigid or stigmatizing role labels that lock users out of participation or create hostile status hierarchies. `[Inferred]`
- Do not use when the task requires straightforward, literal execution without persona overhead. `[Inferred]`

## 5. Solution mechanics

1. **Define clear role norms:** Frame the environment with explicit expectations and norms so users understand how their adopted role operates safely. `[Source]`
2. **Assign or invite purposeful roles:** Give users a meaningful role (such as peer reviewer, mentor, defender, or builder) that encourages active reasoning and contribution. `[Source]`
3. **Support self-persuasion through action:** Let users generate their own arguments, solutions, or choices within the role rather than lecturing them passively. `[Source]`
4. **Allow role switching and exit:** Enable users to step out of a role or switch perspectives easily, especially in educational or debate contexts. `[Inferred]`

## 6. Rationale and user psychology

How people act depends heavily on social norms and contextual roles. `[Source]` In Carl Hovland's self-persuasion research, individuals who actively role-play a position pay closer attention to supporting arguments and internalize insights more readily because the conclusions feel self-generated rather than externally imposed. `[Source]` Role playing also helps people empathize with unfamiliar situations and resolve cognitive dissonance when exploring new viewpoints. `[Source]`

## 7. Interaction states and lifecycle

- **Role selection / Assignment:** User chooses or is invited into a clearly defined role with stated norms. `[Inferred]`
- **Active participation:** Interface provides prompts, tools, and context tailored to that role. `[Inferred]`
- **Reflection / Feedback:** System or peers respond to the user's role-based actions, reinforcing learning or community norms. `[Inferred]`
- **Role exit / Transition:** User can conclude the session, switch roles, or return to their standard profile. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Display the active role and its associated permissions or norms visibly in the workspace header or profile badge. `[Inferred]`
- Visually distinguish role-play or simulation spaces from real-world account actions so users never confuse playful/sandbox roles with permanent consequences. `[Inferred]`

## 9. Copy and microcopy guidance

- Describe each role's purpose, norms, and boundaries in plain language before the user opts in. `[Inferred]`
- Use constructive, empowering role titles ("Community Mentor", "Reviewer", "Challenger") that model positive behavior. `[Inferred]`

## 10. Validation, feedback, and error recovery

- Gently remind users of community or simulation norms if an action falls outside the role's guidelines. `[Inferred]`
- Allow users to undo, edit, or reset role-play choices in learning or sandbox environments. `[Inferred]`

## 11. Keyboard and focus behavior

- Ensure role selection cards, perspective-switching controls, and interactive prompts are fully keyboard-navigable. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.3.1 (Info and Relationships):** Communicate active role state programmatically (e.g., `aria-pressed` or clear status text), not only via color or avatar styling. `[External standard]`
- **WCAG 2.2 SC 2.4.6 (Headings and Labels):** Label role descriptions and action prompts clearly for screen-reader users. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Keep role indicators compact on mobile screens so they do not crowd primary content, while keeping role-switch controls at least 24x24 CSS px (prefer 44x44 CSS px). `[External standard]`

## 14. Performance and perceived latency

- Not stated in source. Standard lightweight state updates apply when switching roles or loading role-specific prompts. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Enforce server-side authorization checks so cosmetic "role" labels never grant unintended administrative or moderation privileges. `[Inferred]`
- Moderate role-playing spaces to prevent users from adopting personas to harass, impersonate real individuals, or bypass community rules. `[Inferred]`

## 16. Edge cases and failure modes

- **Role confusion:** Users forget they are in a sandbox or simulation role and worry actions affect their real account. `[Inferred]`
- **Norm breakdown:** Without clear guidelines, playful role spaces can devolve into trolling or exclusionary cliques. `[Inferred]`
- **Coerced advocacy:** Forcing users into a role they find offensive or uncomfortable creates resentment instead of empathy. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Assigning manipulative roles designed to pressure users into purchases or data disclosure. `[Inferred]`
- Creating opaque community roles without documenting expected behavior and boundaries. `[Source]`
- Locking users into a single persona with no way to opt out or change roles. `[Inferred]`

## 18. Implementation notes for agents

- Separate cosmetic/pedagogical roles (e.g., "Debate Advocate", "Tutorial Explorer") from RBAC security roles in data models. `[Inferred]`
- Provide explicit opt-in and clear exit controls whenever a flow asks users to adopt a temporary persona. `[Inferred]`

## 19. Verification and test checklist

- Verify role norms and boundaries are visible before a user enters a role-playing flow. `[Source]`
- Verify users can switch or exit a pedagogical/playful role without losing account data. `[Inferred]`
- Verify active role indicators are announced to screen readers and keyboard-accessible. `[External standard]`
- Verify cosmetic roles cannot escalate real system permissions. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 0 screenshots on the page. `[Source]`
- Source cites Carl Hovland's 1940s-1950s self-persuasion research and Social Judgment Theory classroom applications. `[Source]`

## 21. Related patterns

- [Cognitive Dissonance](cognitive-dissonance.md): role playing can reduce dissonance when exploring opposing views. `[Source]`
- [Self-Expression](self-expression.md): personalizing how one presents a persona or role. `[Inferred]`
- [Commitment and Consistency](commitment-consistency.md): once a role is adopted, people act consistently with it. `[Inferred]`
- [Simulation](simulation.md): interactive environments where role playing often takes place. `[Inferred]`

## 22. Ethical considerations

- **Covert attitude manipulation:** Never use forced role playing to covertly steer users into commercial commitments or ideological compliance without consent. `[Inferred]`
- **Psychological safety:** In educational or community role-play, ensure sensitive scenarios include content warnings, opt-outs, and clear norms against harassment. `[Inferred]`
- **Identity and impersonation:** Prevent users from using role-play personas to impersonate real people or evade accountability. `[Inferred]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Roleplaying `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Wikipedia *Self-persuasion#Role_Playing*; Hovland et al. (1953) *Communication and persuasion*; Mallard (2010) "Engaging Students In Social Judgment Theory"; Learning Loop *Role Playing* behavioral technique (`https://learningloop.io/plays/psychology/role-playing`). `[Source]`
