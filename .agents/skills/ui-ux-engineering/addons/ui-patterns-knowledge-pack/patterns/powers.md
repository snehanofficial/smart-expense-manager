# Privileges

## 1. Pattern identity
- **Name:** Privileges `[Source]`
- **Also known as:** Powers `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Game mechanics `[Source]`
- **Subcategory:** Gameplay rewards `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Powers `[Source]`
- **Source completeness:** complete (2 screenshots on the page) `[Source]`

## 2. Problem summary
Experienced or high-quality contributors outgrow standard beginner constraints and need earned capabilities that let them accomplish goals faster and help steward the community. `[Source]`

## 3. When to use
- Use to differentiate rookie, regular, and experienced power users. `[Source]`
- Use to recognize and promote users who consistently contribute high-quality content. `[Source]`
- Use when users naturally fall into distinct roles where certain capabilities belong to specific responsibilities. `[Source]`

## 4. When not to use
- Do not grant moderation or deletion powers without clear audit trails, appeals, and abuse safeguards. `[Inferred]`
- Do not withhold basic accessibility or core paid functionality as an earned "privilege." `[Inferred]`

## 5. Solution overview
Grant temporary or permanent privileges ("powers") that help trusted users reach their goals faster or curate quality within a community. `[Source]` Recognize both contributors (who create content) and curators (who vote, flag, and moderate quality), assign clear community roles (such as moderator or curator) to foster belonging, and design privileges so users experience greater autonomy, competence, and connection. `[Source]`

## 6. Rationale and user psychology
People naturally want greater agency to reach goals more efficiently. `[Source]` Grounded in Ryan and Deci's Self-Determination Theory (2000), earning privileges supports intrinsic motivation by fulfilling three core psychological needs: autonomy (going one's own way), competence (exercising mastered skills), and relatedness (holding a valued role in a community). `[Source]`

## 7. Anatomy and visual structure
- **Role or privilege badge:** Clear indicator of the user's granted role or tier (for example, Curator or Moderator). `[Source]` `[Inferred]`
- **Elevated action controls:** Extra capabilities such as weighted votes, direct publishing, specialized post formats, or moderation actions. `[Source]`
- **Privilege criteria / audit log:** Transparent rules for earning and exercising powers. `[Inferred]`

## 8. Interaction flow and state transitions
1. User builds a track record of quality contributions or curation. `[Source]`
2. System evaluates merit thresholds and grants a new privilege or community role. `[Source]`
3. System notifies the user of the newly earned capability and exposes the corresponding controls. `[Source]` `[Inferred]`
4. User exercises the privilege responsibly, reinforcing community quality and personal belonging. `[Source]`

## 9. Layout, spacing, and placement
- Integrate elevated controls seamlessly into the existing action bars where regular actions live (for example, adding moderation tools beside standard reply/flag actions) rather than scattering separate admin panels for routine curation. `[Inferred]`

## 10. Copy and microcopy guidelines
- Frame earned privileges around stewardship and capability ("You can now review flagged posts") rather than superiority over other members. `[Inferred]`

## 11. Responsive and mobile adaptation
- Keep elevated moderation or power-user actions accessible in compact overflow menus or swipe actions on mobile without crowding primary reading views. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure all privileged controls (power votes, moderation actions, specialized editors) have clear accessible labels, keyboard shortcuts or focus paths, and confirmation dialogs for destructive actions like deletion. `[External standard]`

## 13. Edge cases and error handling
- **Abuse of power:** Provide rate limits, peer review, and revocation mechanisms if a privileged user abuses deletion or downvoting powers. `[Inferred]`
- **Accidental destructive action:** Require confirmation or offer undo/soft-delete for privileged delete actions. `[Inferred]`

## 14. Performance and loading behavior
- Enforce privilege checks on the backend for every elevated API call, and cache role capabilities cleanly in the session so UI controls render without flicker. `[Inferred]`

## 15. Analytics and instrumentation
- Monitor privilege usage, moderation accuracy, and reversal/appeal rates to verify that privileged users improve rather than harm community health. `[Inferred]`

## 16. Security and privacy considerations
- Always authorize privileged actions server-side; never rely on hiding UI buttons client-side as a security boundary. `[Inferred]`
- Log moderation and deletion actions for accountability. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Granting unchecked deletion or banning powers based purely on volume of activity rather than quality. `[Source]` `[Inferred]`
- Creating an entrenched hierarchy where veteran power users drown out or gatekeep newcomers. `[Inferred]`
- Providing no transparency on how privileges are earned or lost. `[Inferred]`

## 18. Implementation checklist
- [ ] Identify meaningful contributor and curator privileges that improve workflow speed or quality. `[Source]`
- [ ] Tie privilege grants to demonstrated quality, not just raw activity counts. `[Source]`
- [ ] Enforce all privilege checks server-side with audit logging. `[Inferred]`
- [ ] Include safeguards, rate limits, and undo/appeal paths for destructive powers. `[Inferred]`

## 19. Verification and testing criteria
- Verify unauthorized users cannot invoke privileged endpoints directly. `[Inferred]`
- Verify newly promoted users see clear guidance on how to use their new powers responsibly. `[Inferred]`

## 20. Examples and industry usage
- The source page documents 2 screenshots and lists common web privileges: up/down voting, weighted "power votes" (2x-4x), deleting spam/resources, creating specialized content (polls/quizzes), and bypassing moderation queues. `[Source]`

## 21. Related patterns
- [Unlock Features](unlock-features.md) (closely paired pattern for gating capabilities behind progress) `[Source]`
- [Autonomy](autonomy.md) (self-determination need reinforced by privileges) `[Source]` `[Inferred]`
- [Status](status.md) (social standing associated with elevated roles) `[Inferred]`
- [Reputation](reputation.md) (track record that qualifies users for privileges) `[Inferred]`

## 22. Ethical considerations
- Privileges can easily create toxic power imbalances or clique gatekeeping if veteran users can silence newcomers without oversight. `[Inferred]`
- Pair every community privilege with clear codes of conduct, transparent appeals, and checks against retaliatory moderation. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Powers `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - Jesse Schell, *The Art of Game Design: A Book of Lenses* (Carnegie Mellon University) `[Source]`
  - Wikipedia, *Power-up* (https://en.wikipedia.org/wiki/Power-up) `[Source]`
  - R. M. Ryan & E. L. Deci (2000), *Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being*, American Psychologist 55(1):68-78 `[Source]`
  - Learning Loop, *Privileges* (https://learningloop.io/plays/psychology/privileges) `[Source]`
  - Anders Toxboe, *Self-Determination Theory* at Learning Loop (https://learningloop.io/glossary/self-determination-theory-sdt) `[Source]`
