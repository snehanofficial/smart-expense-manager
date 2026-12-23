# Perception and memory

- **Category:** Perception and memory
- **Pattern Type:** Persuasive & Cognitive Concepts
- **Total Patterns:** 12
- **Canonical Category URL:** https://ui-patterns.com/patterns/perception-and-memory
- **Author / Publisher:** Anders Toxboe / Learning Loop ApS (`© 2007-2026 Learning Loop ApS`)
- **License:** Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (`CC BY-NC-SA 2.5 DK`) — https://creativecommons.org/licenses/by-nc-sa/2.5/dk/
- **Attribution & Adaptation Note:** Synthesized from UI-Patterns.com taxonomy and pattern cues (`https://ui-patterns.com/patterns/perception-and-memory`); structured into decision guidance and cross-checked for agent use.

> **Note on Pattern Type:** Patterns in this category are **human perceptual and memory principles**, not concrete UI components. They describe how attention, working memory, visual hierarchy, and mental models work. Pair them with concrete UI interaction patterns (such as `Wizard`, `Breadcrumbs`, `Input Prompt`, or `Structured Format`) to reduce cognitive load and improve comprehension.

## When This Category Is Relevant

Use this category when you are:
- Designing complex forms, multi-step onboarding, dashboards, or information-heavy pages.
- Establishing visual hierarchy so primary actions stand out without shouting (`Isolation Effect`, `Picture Superiority Effect`).
- Organizing navigation, lists, and menus so users recognize options rather than recalling commands (`Recognition over Recall`, `Chunking`).
- Translating unfamiliar technical or domain concepts into intuitive mental models (`Conceptual Metaphor`, `Pattern Recognition`).

## Subcategory Breakdown

- **Attention (5 patterns):** Principles governing focus, task simplification, visual salience, imagery, and the persistence of unfinished tasks in memory.
- **Comprehension (7 patterns):** Principles governing working-memory limits, reference points, list-position recall, recognition, analogies, and step ordering.

## Selection and Application Guidance

### Pairing with Concrete UI Patterns
- **Reducing cognitive load:** Pair `Chunking`, `Reduction`, and `Sequencing` with `Wizard`, `Steps Left`, `Structured Format`, and `Accordion` so large tasks feel manageable.
- **Focusing attention:** Pair `Tunnelling` and `Isolation Effect` with focused checkout flows, primary CTA styling, and `Feature Spotlight` without trapping users.
- **Improving scanability and recall:** Pair `Recognition over Recall`, `Picture Superiority Effect`, and `Serial Positioning Effect` with icon-labeled `Navigation Tabs`, `Input Prompt` suggestions, and ordered menus (placing key items first or last).
- **Resuming interrupted work:** Pair `Zeigarnik Effect` with `Onboarding Checklist`, `Resume Prompt`, and `Completeness meter` to remind users of incomplete steps cleanly.

### Ethical Guardrails Against Dark Patterns
- **Do not trap users with Tunnelling:** Linear flows (`Tunnelling`) should help users finish an intentional task, never hide the exit, back button, or opt-out path.
- **Avoid deceptive Anchoring:** Reference prices or comparison anchors (`Anchoring`) must reflect real, verifiable baselines rather than inflated "original" prices.
- **Respect accessibility:** Never rely solely on visual salience (`Isolation Effect`) or imagery (`Picture Superiority Effect`) without semantic structure, contrast, and text alternatives.

## Complete Pattern Index (12)

| Pattern | Subcategory | Behavioral Cue |
|---|---|---|
| [Tunnelling](../patterns/tunnelling.md) | Attention | Guiding users through a linear, distraction-free sequence increases completion of complex tasks. |
| [Reduction](../patterns/reduction.md) | Attention | Simplifying a task to its fewest steps raises the benefit-to-cost ratio and encourages action. |
| [Isolation Effect](../patterns/isolation-effect.md) | Attention | An item that visually or contextually stands out from similar peers is noticed first and remembered best. |
| [Picture Superiority Effect](../patterns/picture-superiority-effect.md) | Attention | People recognize and recall concepts presented with imagery far better than plain text alone. |
| [Zeigarnik Effect](../patterns/zeigarnik-effect.md) | Attention | Uncompleted or interrupted tasks remain active in memory, creating tension to finish them. |
| [Chunking](../patterns/chunking.md) | Comprehension | Grouping raw information into small, meaningful units prevents working-memory overload. |
| [Anchoring](../patterns/anchoring.md) | Comprehension | The first numerical or comparative value seen acts as a reference point for all later judgments. |
| [Serial Positioning Effect](../patterns/serial-positioning-effect.md) | Comprehension | Users remember the first and last items in a sequence far better than items in the middle. |
| [Recognition over Recall](../patterns/recognition-over-recall.md) | Comprehension | Visible cues and options are far easier to act on than recalling commands or values from memory. |
| [Pattern Recognition](../patterns/pattern-recognition.md) | Comprehension | Humans automatically seek structure and familiar visual rules to interpret complex interfaces. |
| [Sequencing](../patterns/sequencing.md) | Comprehension | Breaking a daunting activity into small, ordered actions lowers resistance to starting. |
| [Conceptual Metaphor](../patterns/conceptual-metaphor.md) | Comprehension | Analogies to familiar real-world concepts help users grasp abstract systems quickly. |
