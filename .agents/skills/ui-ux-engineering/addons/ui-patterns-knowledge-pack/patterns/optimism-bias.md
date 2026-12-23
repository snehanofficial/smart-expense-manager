# Optimism Bias

## 1. Pattern identity
- **Name:** Optimism Bias `[Source]`
- **Also known as:** Optimistic Bias, Positivity Bias, Unrealistic Optimism, Comparative Optimism `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Cognition `[Source]`
- **Subcategory:** Loss Aversion `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/optimism-bias `[Source]`
- **Source completeness:** complete (0 screenshots on the page) `[Source]`

## 2. Problem summary
Users consistently overestimate their likelihood of future success and underestimate the probability of failure or negative outcomes. `[Source]`

## 3. When to use
- Use when users are setting goals, budgets, timelines, or risk tolerances and need grounded, realistic expectations. `[Source]`
- Use in critical or irreversible workflows (e.g., security, backups, financial planning) where overconfidence causes users to skip safeguards. `[Source]` `[Inferred]`

## 4. When not to use
- Do not use to induce unnecessary fear or anxiety in low-stakes, routine tasks. `[Inferred]`
- Do not assume all users exhibit unrealistic optimism; the source notes the bias typically does not appear in people experiencing depression. `[Source]`

## 5. Solution overview
Counteract unrealistic optimism by pairing positive projections with concrete downside scenarios, anchoring users in realistic or pessimistic baselines first, and using loss-framed warnings for high-risk actions. `[Source]`

## 6. Rationale and user psychology
People compare themselves favorably against peers, extrapolate selectively from past successes, and ignore contradictory evidence when imagining future outcomes. `[Source]` While mild optimism can support healthy habits, unchecked optimism leads to poor planning and selective updating of beliefs based only on positive feedback. `[Source]`

## 7. Anatomy and visual structure
- **Dual-scenario display:** Side-by-side or stacked view showing best-case, expected, and worst-case outcomes. `[Source]` `[Inferred]`
- **Pre-mortem / risk prompt:** A short checklist or callout highlighting common failure modes before final commitment. `[Source]` `[Inferred]`
- **Safer alternative action:** A prominent secondary or default button offering a lower-risk path. `[Source]`

## 8. Interaction flow and state transitions
1. User enters an optimistic estimate, goal, or high-risk configuration. `[Inferred]`
2. System surfaces a realistic range or anchors on a conservative/pessimistic scenario first. `[Source]`
3. System highlights concrete potential losses and offers a safer default or mitigation step. `[Source]`
4. User adjusts their plan or proceeds with full awareness of downside risks. `[Inferred]`

## 9. Layout, spacing, and placement
- Place downside scenarios and mitigation options inline near the commitment action rather than buried in footnotes. `[Inferred]`
- Visually balance positive and negative projections so neither is hidden below the fold. `[Source]` `[Inferred]`

## 10. Copy and microcopy guidelines
- Use neutral, factual language to present both upside and downside probabilities (e.g., "Typical completion takes 4 to 6 weeks" alongside "Best case: 2 weeks"). `[Inferred]`
- Frame critical safeguards around tangible losses avoided (e.g., "Without a backup, deleted files cannot be recovered"). `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Stack scenario comparisons vertically on mobile with clear labels ("Conservative", "Expected", "Optimistic") so risk warnings remain legible. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure warning callouts and risk summaries use appropriate semantic roles (`role="status"` or `role="alert"` when triggered dynamically) and sufficient color contrast beyond color alone. `[External standard]`

## 13. Edge cases and error handling
- **Zero-risk illusion:** When users disable safety features (e.g., 2FA or auto-save), require a clear confirmation step explaining the specific failure mode. `[Inferred]`
- **Sensitive contexts:** Avoid harsh or catastrophic framing in health, mental health, or financial distress flows where users may already feel overwhelmed. `[Source]` `[Inferred]`

## 14. Performance and loading behavior
- Compute realistic ranges or historical benchmarks asynchronously without blocking form input, displaying a skeleton or baseline estimate immediately. `[Inferred]`

## 15. Analytics and instrumentation
- Track how often users adjust estimates or enable safeguards after viewing balanced scenario projections. `[Inferred]`

## 16. Security and privacy considerations
- Counteract optimism bias in security flows (password reuse, skipping backups, granting broad permissions) by clearly stating concrete breach or data-loss consequences. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Showing only best-case projections (e.g., "Earn up to X!" or "Finish in 5 minutes!") without realistic baselines or failure rates. `[Source]` `[Inferred]`
- Overloading users with alarmist warnings on trivial actions, causing alert fatigue. `[Inferred]`

## 18. Implementation checklist
- [ ] Present both positive and negative future scenarios in planning or risk interfaces. `[Source]`
- [ ] Anchor estimates on conservative or realistic historical data before showing best-case outcomes. `[Source]`
- [ ] Highlight concrete negative consequences for critical actions and provide a safer alternative. `[Source]`
- [ ] Avoid fear-mongering copy; keep risk framing factual and actionable. `[Inferred]`

## 19. Verification and testing criteria
- Verify that users reviewing a plan or risk dialog can accurately state both the expected outcome and the primary downside risk. `[Inferred]`
- Verify safer alternative actions are keyboard-accessible and clearly labeled. `[External standard]`

## 20. Examples and industry usage
- The source references Tali Sharot's research on optimism bias (showing both health benefits and risks of selective belief updating) and recommends pre-mortem or "future backwards" exercises. `[Source]`

## 21. Related patterns
- [Loss Aversion](loss-aversion.md) (used to make potential negative outcomes salient) `[Source]`
- [Anchoring](anchoring.md) (used to ground expectations in a realistic or pessimistic baseline first) `[Source]`
- [Framing](framing.md) (presenting identical outcomes as gains vs. risks) `[Inferred]`

## 22. Ethical considerations
- **Dark pattern risk:** Exploiting optimism bias by advertising extreme best-case outcomes while hiding typical results or fees is deceptive marketing (bait-and-switch). `[Inferred]`
- **Informed consent:** Users agreeing to financial, medical, or data risks need balanced probability and downside information, not just optimistic projections. `[External standard]`
- **Helpful vs. manipulative nudging:** Helpful nudging uses realistic baselines and pre-mortems to protect users from overconfidence; manipulative nudging amplifies unrealistic optimism to sell risky products or suppress caution. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/optimism-bias `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON: Sharot (2011), The Optimism Bias, Current Biology; Shepperd et al. (2002), Exploring the Causes of Comparative Optimism, Psychologica Belgica; Learning Loop (Optimism Bias). `[Source]`
