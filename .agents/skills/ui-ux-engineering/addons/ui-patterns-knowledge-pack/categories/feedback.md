# Feedback

- **Category:** Feedback
- **Pattern Type:** Persuasive & Cognitive Concepts
- **Total Patterns:** 6
- **Canonical Category URL:** https://ui-patterns.com/patterns/feedback
- **Author / Publisher:** Anders Toxboe / Learning Loop ApS (`© 2007-2026 Learning Loop ApS`)
- **License:** Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (`CC BY-NC-SA 2.5 DK`) — https://creativecommons.org/licenses/by-nc-sa/2.5/dk/
- **Attribution & Adaptation Note:** Synthesized from UI-Patterns.com taxonomy and pattern cues (`https://ui-patterns.com/patterns/feedback`); structured into decision guidance and cross-checked for agent use.

> **Note on Pattern Type:** Patterns in this category are **timing, adaptation, and cause-and-effect concepts**, not standalone UI widgets. They govern *when* and *how* an interface responds, prompts, or personalizes. Pair them with concrete UI interaction patterns (such as `Input Feedback`, `Notifications`, `Preview`, or `Suggested Action`) to deliver timely, actionable guidance.

## When This Category Is Relevant

Use this category when you are:
- Deciding when to surface prompts, permission requests, upgrades, or nudges (`Kairos`, `Trigger`).
- Designing interactive calculators, sandboxes, or live previews so users can test outcomes safely (`Simulation`).
- Personalizing onboarding, recommendations, or notifications to user context (`Tailoring`).
- Helping users restart goals or build habits around meaningful calendar or lifecycle milestones (`Fresh Start Effect`, `Feedback Loops`).

## Subcategory Breakdown

- **Timing (6 patterns):** Concepts focused on delivering the right cue, feedback, personalization, or interactive simulation at the moment a user is most receptive.

## Selection and Application Guidance

### Pairing with Concrete UI Patterns
- **Right-moment prompting:** Pair `Kairos` and `Trigger` with `Permission Priming`, `Hotspot`, and `Suggested Action` so prompts appear right after a relevant user action rather than on cold page load.
- **Immediate cause and effect:** Pair `Feedback Loops` and `Simulation` with `Input Feedback`, `Password Strength Meter`, `Preview`, and interactive calculators so users see consequences before committing.
- **Contextual relevance:** Pair `Tailoring` with `Personalization Form` and `Context Setup` so subsequent UI states filter out irrelevant noise.
- **Goal resets:** Pair `Fresh Start Effect` with `Reminder Scheduler` and `Onboarding Checklist` around Mondays, new months, or project kickoffs.

### Ethical Guardrails Against Dark Patterns
- **No interruption spam:** `Trigger` and `Kairos` should respect user focus; avoid modal popups that block active tasks or repeatedly nag after dismissal.
- **Honest simulations:** `Simulation` previews (for pricing, savings, or outcomes) must use realistic assumptions rather than cherry-picked best-case numbers.
- **Transparent tailoring:** `Tailoring` should adapt to explicit user needs without hiding controls or trapping users in opaque filter bubbles.

## Complete Pattern Index (6)

| Pattern | Subcategory | Behavioral Cue |
|---|---|---|
| [Kairos](../patterns/kairos.md) | Timing | Users are far more receptive to prompts, offers, and feedback at opportune moments of readiness or transition. |
| [Feedback Loops](../patterns/feedback-loops.md) | Timing | Timely, clear information on how actions affect outcomes enables users to adjust their behavior effectively. |
| [Tailoring](../patterns/tailoring.md) | Timing | Adapting content and options to an individual's context removes noise and increases relevance. |
| [Trigger](../patterns/trigger.md) | Timing | Even motivated, capable users will not act without a well-timed cue along their natural path. |
| [Simulation](../patterns/simulation.md) | Timing | Letting users interactively test inputs and observe outcomes builds understanding better than static explanations. |
| [Fresh Start Effect](../patterns/fresh-start-effect.md) | Timing | Temporal landmarks (new weeks, months, or milestones) boost motivation to start or reset long-term goals. |
