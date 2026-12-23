# Status

## 1. Pattern identity

- **Name:** Status `[Source]`
- **Also known as:** None `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Social `[Source]`
- **Subcategory:** Social biases `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Status `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users continuously evaluate how their actions raise or lower their standing relative to others or their personal best, and adjust their behavior to earn and protect status. `[Source]`

## 3. When to use

- Use in communities, learning platforms, and collaborative tools to recognize positive contributions and guide members toward helpful norms. `[Source]`
- Use to reward pro-social acts (mentoring, verified answers, quality curation) with meaningful, non-hierarchical or multi-track recognition. `[Source]`

## 4. When not to use

- Do not link status labels or public standing to undesirable, risky, or obsessive behaviors. `[Source]`
- Do not force users into public status rankings when they prefer privacy or quiet personal progress. `[Inferred]`
- Do not create pay-to-win status tiers that demean non-paying contributors in peer communities. `[Inferred]`

## 5. Solution mechanics

1. **Let users gauge and express standing:** Provide clear feedback loops showing progress and let users display earned recognition if they choose. `[Source]`
2. **Reward positive, model behavior:** Highlight constructive acts so newcomers see what the community values, and reinforce peers who follow suit. `[Source]`
3. **Show relative context without rigid hierarchy:** Status only has meaning relative to peers or personal bests; consider branching multi-role recognition tracks (e.g., Mentor, Reviewer, Builder) rather than a single rigid ladder. `[Source]`
4. **Protect status fairly:** Never put users in humiliating "status jeopardy" over trivial misses or uncontrollable events. `[Source]`

## 6. Rationale and user psychology

Humans have a deep need for belonging and social standing. `[Source]` In social psychology, perceived status shapes confidence, group conformity, and willingness to contribute (Bickman, 1974; Baron & Branscombe, 2012). `[Source]` Status can be both personal (tracking personal bests) and public (scores, titles, badges), and people act strongly when their standing feels either celebrated or threatened. `[Source]`

## 7. Interaction states and lifecycle

- **Baseline:** User understands how standing or roles are earned transparently. `[Inferred]`
- **Progression:** Constructive actions update personal milestones or community recognition. `[Source]`
- **Display (optional):** User chooses whether to showcase badges or titles on their profile. `[Inferred]`
- **Maintenance:** Standing reflects sustained positive contribution without arbitrary or punitive drops. `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Keep status badges compact and legible next to author names or profiles without overpowering actual content. `[Inferred]`
- Use distinct, accessible icons and text labels for different contribution tracks (non-hierarchical roles). `[Source]`

## 9. Copy and microcopy guidance

- Describe status titles constructively ("Community Mentor", "Verified Contributor") and explain clearly how each level is earned. `[Inferred]`
- Avoid shaming copy when a user's activity slows down or a streak resets. `[Source]`

## 10. Validation, feedback, and error recovery

- Let users control visibility of public status indicators and badges in profile settings. `[Inferred]`
- Provide clear appeal paths if automated moderation or anti-spam rules affect a user's standing. `[Inferred]`

## 11. Keyboard and focus behavior

- Ensure status tooltips, badge details, and profile visibility toggles are keyboard-focusable and operable. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.1.1 (Non-text Content):** Give status icons and tier badges descriptive `alt` or `aria-label` text (never rely solely on gold/silver/bronze colors). `[External standard]`
- **WCAG 2.2 SC 1.4.3 (Contrast):** Ensure badge text and tier labels meet 4.5:1 contrast. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Truncate or collapse secondary badges gracefully on narrow viewports so comment headers and cards stay readable. `[Inferred]`

## 14. Performance and perceived latency

- Cache computed status tiers cleanly and update personal progress indicators promptly after qualifying actions. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Prevent status farming (low-effort spam, mutual upvote rings) through quality thresholds and server-side validation. `[Inferred]`
- Ensure cosmetic status titles cannot be spoofed to impersonate staff, moderators, or verified experts. `[Inferred]`

## 16. Edge cases and failure modes

- **Status anxiety:** Threatening status loss drives burnout or toxic gatekeeping. `[Source]`
- **Elitism / Gatekeeping:** High-status veterans intimidating newcomers out of participation. `[Inferred]`
- **Perverse incentives:** Rewarding raw volume (comment count) instead of quality degrades community signal. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Tying status to unhealthy usage volume (e.g., shaming users who take a break). `[Source]`
- Allowing paid subscriptions to masquerade as earned community merit. `[Inferred]`
- Creating a single rigid hierarchy that makes 95% of users feel low-status. `[Source]`

## 18. Implementation notes for agents

- Support multi-track, role-based recognition alongside personal-best tracking so users can succeed in different ways. `[Source]`
- Separate staff/moderator verification badges visually from community achievement badges to prevent impersonation. `[Inferred]`
- Combine thoughtfully with [Reputation](reputation.md), [Levels](levels.md), and [Achievements](achievements.md). `[Inferred]`

## 19. Verification and test checklist

- Verify status criteria are documented and linked to genuinely positive behaviors. `[Source]`
- Verify users can hide or customize public status displays if desired. `[Inferred]`
- Verify status badges have accessible text labels and do not rely solely on color. `[External standard]`
- Verify staff/verified badges cannot be forged via user-editable profile fields. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 0 screenshots on the page. `[Source]`
- Source cites Bickman (1974) "The Social Power of a Uniform", Baron & Branscombe (2012) *Social Psychology*, and Learning Loop *Status*. `[Source]`

## 21. Related patterns

- [Reputation](reputation.md): long-term trust track record in communities and marketplaces. `[Inferred]`
- [Competition](competition.md): status drive fuels competitive engagement. `[Source]`
- [Levels](levels.md): structured progression tiers. `[Inferred]`
- [Achievements](achievements.md) / [Collectible Achievements](collectibleachievements.md): milestone badges. `[Inferred]`

## 22. Ethical considerations

- **Status anxiety and coercion:** Never weaponize fear of losing status to compel unhealthy screen time, spending, or risky behavior. `[Source]`
- **Toxic hierarchy:** Avoid designs that encourage elitism, gatekeeping, or public shaming of newcomers. `[Inferred]`
- **Transparency:** Keep earning rules transparent and prevent pay-to-win deception in merit-based communities. `[Inferred]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Status `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: Bickman (1974) "The Social Power of a Uniform"; Baron & Branscombe (2012) *Social Psychology*; Learning Loop *Status* (`https://learningloop.io/plays/psychology/status`). `[Source]`
