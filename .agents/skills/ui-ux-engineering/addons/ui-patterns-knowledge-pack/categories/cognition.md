# Cognition

- **Category:** Cognition
- **Pattern Type:** Persuasive & Cognitive Concepts
- **Total Patterns:** 25
- **Canonical Category URL:** https://ui-patterns.com/patterns/cognition
- **Author / Publisher:** Anders Toxboe / Learning Loop ApS (`© 2007-2026 Learning Loop ApS`)
- **License:** Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (`CC BY-NC-SA 2.5 DK`) — https://creativecommons.org/licenses/by-nc-sa/2.5/dk/
- **Attribution & Adaptation Note:** Synthesized from UI-Patterns.com taxonomy and pattern cues (`https://ui-patterns.com/patterns/cognition`); structured into decision guidance and cross-checked for agent use.

> **Note on Pattern Type:** Patterns in this category are **behavioral and cognitive concepts**, not standalone UI widgets. They describe predictable mental shortcuts, biases, and decision-making heuristics. Pair them with concrete UI interaction patterns (such as `Good Defaults`, `Wizard`, `Completeness meter`, or `Lazy Registration`) to understand why an interface choice works and to audit for manipulative dark patterns.

## When This Category Is Relevant

Use this category when you are:
- Designing pricing tiers, upgrade prompts, checkout flows, or trial-to-paid transitions.
- Structuring defaults, choice sets, and comparison tables to prevent decision paralysis.
- Framing progress, saved work, or onboarding milestones so users feel ownership and momentum.
- Auditing existing conversion or retention flows for coercive urgency, hidden costs, or guilt-inducing copy.

## Subcategory Breakdown

- **Loss Aversion (9 patterns):** Heuristics driven by reference points, perceived ownership, and the asymmetric pain of losing vs. gaining.
- **Other cognitive biases (13 patterns):** Judgment, temporal-discounting, priming, curiosity, and closure biases that shape how users evaluate effort and value.
- **Scarcity (3 patterns):** Constraints on options, supply, or time that sharpen focus and accelerate decisions.

## Selection and Application Guidance

### Pairing with Concrete UI Patterns
- **Defaults and reference points:** Pair `Status-Quo Bias` with `Good Defaults` and `Smart Prefill` so the safest, most common configuration is preselected.
- **Ownership and effort:** Pair `IKEA effect` and `Endowment Effect` with `Lazy Registration`, `Template Gallery`, and `Personalization Form` so users customize a workspace before being asked to commit.
- **Decision simplification:** Pair `Limited Choice` and `Framing` with pricing tables, `Wizard` steps, and `Suggested Action` cards to keep comparisons scannable.
- **Ending experiences well:** Pair `Peak-end rule` and `Choice Closure` with `Success State` and confirmation screens so workflows conclude with clarity rather than doubt.

### Ethical Guardrails Against Dark Patterns
- **No fabricated scarcity:** Never use fake countdown timers (`Limited duration`) or false low-stock alerts (`Scarcity`) to pressure users.
- **No confirmshaming or Roach Motel flows:** Do not weaponize `Loss Aversion` or `Sunk Cost Effect` to hide cancellation paths or guilt-trip users leaving a service.
- **Transparent defaults:** When applying `Status-Quo Bias` or `Cashless Effect`, keep opt-ins explicit, pricing totalized upfront, and recurring charges easy to review and cancel.

## Complete Pattern Index (25)

| Pattern | Subcategory | Behavioral Cue |
|---|---|---|
| [Status-Quo Bias](../patterns/statusquo-bias.md) | Loss Aversion | Users stick with pre-selected defaults or current states instead of re-evaluating alternatives. |
| [Optimism Bias](../patterns/optimism-bias.md) | Loss Aversion | Users overestimate their likelihood of future success and underestimate risks or friction. |
| [Framing](../patterns/framing.md) | Loss Aversion | Identical facts drive different choices depending on whether they are framed as gains, losses, or comparisons. |
| [IKEA effect](../patterns/ikea-effect.md) | Loss Aversion | Users value products, workspaces, or outputs more when they helped build or customize them. |
| [Decoy Effect](../patterns/decoy-effect.md) | Loss Aversion | Adding an asymmetrically dominated third option shifts preference toward a target option in a pair. |
| [Loss Aversion](../patterns/loss-aversion.md) | Loss Aversion | Avoiding a perceived loss motivates roughly twice as strongly as acquiring an equivalent gain. |
| [Sunk Cost Effect](../patterns/sunk-cost-effect.md) | Loss Aversion | Users hesitate to abandon a tool or workflow once they have invested time, data, or money into it. |
| [Endowment Effect](../patterns/endowment-effect.md) | Loss Aversion | Users place higher value on items, profiles, or configurations they already feel they own. |
| [Negativity bias](../patterns/negativity-bias.md) | Loss Aversion | Negative errors, warnings, and bad moments outweigh positive experiences of equal magnitude. |
| [Illusion of control](../patterns/illusion-of-control.md) | Other cognitive biases | Users feel more confident and engaged when given agency over inputs, even when outcomes are constrained. |
| [Set Completion](../patterns/set-completion.md) | Other cognitive biases | Users feel a growing urge to finish a grouped set as they approach 100% completion. |
| [Present Bias](../patterns/present-bias.md) | Other cognitive biases | Users overvalue immediate rewards and convenience at the expense of long-term goals. |
| [Delay Discounting](../patterns/delay-discounting.md) | Other cognitive biases | Perceived value drops rapidly the longer a user must wait for a reward or outcome. |
| [Need for Closure](../patterns/need-for-closure.md) | Other cognitive biases | Ambiguity and unfinished tasks create mental tension that motivates users to reach a clear resolution. |
| [Curiosity](../patterns/curiosity.md) | Other cognitive biases | A small, intriguing fragment of information creates a knowledge gap that motivates exploration. |
| [Priming Effect](../patterns/priming-effect.md) | Other cognitive biases | Preceding words, visuals, or metaphors subtly steer how users interpret subsequent choices. |
| [Value Attribution](../patterns/value-attribution.md) | Other cognitive biases | Users infer product quality and worth from contextual cues like polish, price, and visible effort. |
| [Peak-end rule](../patterns/peakend-rule.md) | Other cognitive biases | Users judge an entire experience mainly by its most intense moment and how it ended. |
| [Cashless Effect](../patterns/cashless-effect.md) | Other cognitive biases | Abstract, frictionless payment methods reduce the immediate psychological pain of spending. |
| [Temptation Bundling](../patterns/temptation-bundling.md) | Other cognitive biases | Pairing an effortful "should" task with an immediately enjoyable "want" increases follow-through. |
| [Inaction Inertia Effect](../patterns/inaction-inertia-effect.md) | Other cognitive biases | Missing a highly attractive initial offer makes users less likely to accept a subsequent, still-good offer. |
| [Choice Closure](../patterns/choice-closure.md) | Other cognitive biases | A clear, tangible closing ritual after a decision reduces second-guessing and increases satisfaction. |
| [Limited Choice](../patterns/limited-choice.md) | Scarcity | Curating a small set of options reduces overwhelm and increases decision confidence. |
| [Scarcity](../patterns/scarcity.md) | Scarcity | Limited or shrinking availability increases perceived desirability and urgency. |
| [Limited duration](../patterns/limited-duration.md) | Scarcity | A clearly bounded time window accelerates prioritization and action. |
