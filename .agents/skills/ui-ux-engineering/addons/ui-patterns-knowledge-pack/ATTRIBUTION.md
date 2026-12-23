# Attribution & Provenance Record

This document records the source provenance, attribution requirements, inline claim tagging, and known source-completeness gaps for `ui-patterns-knowledge-pack`.

---

## 1. Primary Source & Author Credit

- **Source Library:** [UI-Patterns.com](https://ui-patterns.com/patterns)
- **Author / Maintainer:** Anders Toxboe / Learning Loop ApS
- **Copyright:** `© 2007-2026 Learning Loop ApS. All rights reserved.`
- **Collection Date:** `2026-12-01`
- **License:** Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (`CC BY-NC-SA 2.5 DK`)
- **License URL:** https://creativecommons.org/licenses/by-nc-sa/2.5/dk/

---

## 2. Corpus Inventory & Corrected Counts

- **Total Canonical Patterns:** `203`
  - **UI Interaction Patterns:** `124` across `6` categories (`getting-input`: 29, `onboarding`: 42, `navigation`: 26, `dealing-with-data`: 11, `ui-social`: 11, `miscellaneous`: 5)
  - **Persuasive & Cognitive Concepts:** `79` across `5` categories (`cognition`: 25, `game-mechanics`: 19, `perception-and-memory`: 12, `feedback`: 6, `persuasive-social`: 17)
- **Category Guides:** `11` (`categories/*.md`), each carrying explicit author, copyright, canonical URL, license, and adaptation notices. *(Note: `categories/ui-social.md` and `categories/persuasive-social.md` both reference `https://ui-patterns.com/patterns/social`, which hosts both groups on UI-Patterns.com.)*
- **Redirect Aliases Deduplicated:** `3`
  1. `FeatureAnnouncement` -> `FeatureSpotlight`
  2. `MagicLink` -> `MagicLoginLink`
  3. `OnboardingSurvey` -> `PersonalizationForm`
- **Source Completeness Breakdown:**
  - **Complete source entries:** `191`
  - **Incomplete source entries:** `12` *(correcting an earlier note that stated 10)*:
    1. `coachmarks` (missing `Usage`)
    2. `frequently-asked-questions-faq` (missing `Rationale`)
    3. `friend` (missing `Rationale`)
    4. `guided-tour` (missing `Rationale` and `Discussion`)
    5. `leaderboard` (missing `Rationale`)
    6. `morphing-controls` (missing `Rationale` and `Discussion`)
    7. `notifications` (missing `Rationale`)
    8. `pay-to-promote` (missing `Rationale`)
    9. `settings` (missing `Rationale` and `Discussion`)
    10. `storytelling` (missing `Usage`)
    11. `tailoring` (missing `Usage`; empty `Discussion`)
    12. `testimonials` (missing `Problem summary` and `Usage`)

---

## 3. Inline Provenance Tagging in Pattern Files

Every file in `patterns/*.md` separates original source claims from standards, platform behaviors, adaptations, and pack-authored recommendations using explicit tags:

- `[Source]` (**Original research**): Statement derived directly from the UI-Patterns.com pattern entry (`Anders Toxboe / Learning Loop ApS`).
- `[External standard]` (**Official standards**): Guidance corroborated against official specifications (such as W3C WCAG 2.2, WAI-ARIA 1.2 / APG, or HTML Living Standard).
- `[Platform convention]` (**Existing platform conventions**): Established browser, OS, or native widget behaviors (such as OS permission prompts, Web Share / clipboard fallbacks, or browser history navigation).
- `[Inferred]` (**Adapted guidance**): Agent-oriented implementation, edge-case, responsive, security, or state-lifecycle guidance adapted from the source mechanics.
- `[Original recommendation]` (**Original recommendations**): New evaluation criteria, selection trade-offs, applicability rules, or verification checks authored specifically for this pack.
- `Not stated in source`: Explicit disclosure where the original UI-Patterns.com page omitted a section; never fabricated.

---

## 4. Required Citation Format

Whenever referencing specific pattern material from this pack in design specifications, audit reports, or documentation, preserve:
1. **Pattern / Category Name & Canonical URL** (e.g., `Wizard` — `https://ui-patterns.com/patterns/Wizard`)
2. **Author / Publisher:** `Anders Toxboe / Learning Loop ApS (UI-Patterns.com)`
3. **License & Link:** `CC BY-NC-SA 2.5 DK` (`https://creativecommons.org/licenses/by-nc-sa/2.5/dk/`)
4. **Adaptation Notice (if modified):** State that the reference was adapted into agent-oriented engineering guidance.
