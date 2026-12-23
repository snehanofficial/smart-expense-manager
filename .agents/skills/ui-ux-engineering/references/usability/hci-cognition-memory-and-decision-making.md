# Evidence-Based HCI, Cognition, Memory, Error Prevention, and Decision-Making

## 1. Scope
Synthesizes peer-reviewed cognitive psychology, human-factors error theory, behavioral decision research, and foundational HCI principles governing:
- Human working memory and chunking limits
- Cognitive load architecture
- Choice overload and decision-time scaling
- Human error mechanisms (slips vs. mistakes) and prevention
- Core HCI interaction control rules

Excludes speculative "neuromarketing" claims and unverified UX folklore.

## 2. Original Source Identity
- **Cowan, Nelson (2001):** *The magical number 4 in short-term memory: A reconsideration of mental storage capacity*, *Behavioral and Brain Sciences*, 24(1), 87-114 (`https://pmc.ncbi.nlm.nih.gov/articles/PMC2864034/`)
- **Miller, George A. (1956):** *The magical number seven, plus or minus two: Some limits on our capacity for processing information*, *Psychological Review*, 63(2), 81-97 (classic chunking baseline reconsidered by Cowan 2001)
- **Sweller, John (1988):** *Cognitive load during problem solving: Effects on learning*, *Cognitive Science*, 12(2), 257-285
- **Hick, W. E. (1952) & Hyman, R. (1953):** *On the rate of gain of information* (*Quarterly Journal of Experimental Psychology*, 4(1), 11-26) and *Stimulus information as a determinant of reaction time* (*Journal of Experimental Psychology*, 45(3), 188-196)
- **Iyengar, Sheena S. & Lepper, Mark R. (2000):** *When choice is demotivating: Can one desire too much of a good thing?*, *Journal of Personality and Social Psychology*, 79(6), 995-1006
- **Chernev, Alexander; Bockenholt, Ulf; Goodman, Joseph (2015):** *Choice overload: A conceptual review and meta-analysis*, *Journal of Consumer Psychology*, 25(2), 333-358
- **Norman, Donald A. (1983 / 2013):** *Design rules based on analyses of human error* (*Communications of the ACM*, 26(4), 254-258) and *The Design of Everyday Things* (slips vs. mistakes; Gulf of Execution & Evaluation)
- **Reason, James (1990):** *Human Error*, Cambridge University Press (skill-based slips/lapses vs. rule/knowledge-based mistakes; Swiss-cheese defense-in-depth)
- **Shneiderman, Ben (1986 / 2016):** *Designing the User Interface* (Eight Golden Rules of Interface Design)
- **W3C COGA Task Force:** *Making Content Usable for People with Cognitive and Learning Disabilities*, W3C Working Group Note (`https://www.w3.org/TR/coga-usable/`)

## 3. Authority Classification
- **Tier 3 (Evidence-Based Research & Informative W3C Guidance, `[Recommendation]`):** Grounded in peer-reviewed cognitive/HCI literature and the informative W3C COGA Note.
- Note carefully: do not misstate Miller's `7 +/- 2` as a rigid "max 7 menu items" rule; Cowan (2001) demonstrates central working memory holds roughly `4 +/- 1` unchunked items under blocked rehearsal, and hierarchical categorization mitigates flat-list limits.

## 4. Key Concepts

### 4.1 Working Memory and Chunking (Cowan 2001, Miller 1956)
- Unassisted central working memory holds approximately **3 to 5 chunks** (`4 +/- 1`, Cowan 2001) simultaneously, and decays rapidly when interrupted.
- **Chunking** packs related low-level items into meaningful higher-level units (grouping a 16-digit card number into 4-digit blocks, grouping form fields into thematic sections, grouping navigation items under clear headings).
- Interfaces must offload memory onto the display (visible state, persistent labels, inline summaries, comparison views) rather than asking users to carry codes or criteria between screens.

### 4.2 Cognitive Load Architecture (Sweller 1988; W3C COGA)
- Total mental effort combines:
  - **Intrinsic load:** Inherent complexity of the domain task.
  - **Extraneous load:** Friction introduced by poor presentation (split attention across distant panels, redundant re-entry, ambiguous jargon, visual clutter).
  - **Germane effort:** Mental construction of durable user mental models.
- Design goal: minimize extraneous load and **split-attention** (keep instructions, labels, validation, and related controls spatially co-located) so working memory stays focused on the user's real goal.

### 4.3 Decision Latency and Choice Overload (Hick-Hyman; Iyengar & Lepper; Chernev et al.)
- **Hick-Hyman Law:** Decision time scales logarithmically with the number and entropy of equally plausible alternatives when options are unsorted or unfamiliar. Meaningful grouping, ranking by frequency, and smart defaults compress search time.
- **Choice Overload Boundary Conditions (Chernev et al. 2015):** Large choice sets do *not* always harm users, especially experts who know exactly what they want. Choice overload occurs primarily when **choice-set complexity is high**, **decision task difficulty is high**, **user preferences are uncertain**, or **comparison attributes are hard to evaluate**.
- Mitigations: recommend a clear default, narrow options via progressive filtering, limit ungrouped primary calls-to-action, and provide structured side-by-side comparison for multi-attribute choices.

### 4.4 Human Error Theory and Defense-in-Depth (Norman; Reason)
- **Gulf of Execution:** How hard it is for users to figure out what actions are possible and how to perform them.
- **Gulf of Evaluation:** How hard it is to perceive what changed after acting.
- **Slips and Lapses (execution failures):** Right intention, wrong physical execution or memory drop during an automated routine. Prevent via spatial separation of destructive actions from primary submits, constrained inputs, physical affordances, and undo.
- **Mistakes (planning or mental-model failures):** Wrong goal formed from misleading cues or hidden consequences. Prevent via plain-language outcome previews, domain-accurate defaults, and explicit confirmation naming affected records.

### 4.5 Shneiderman's Eight Golden Rules (Operational HCI Baseline)
1. Strive for consistency across sequences, terminology, and layout.
2. Enable frequent users to use shortcuts and accelerators.
3. Offer informative, proportional feedback for every action.
4. Design multi-step dialogs to yield explicit closure (clear start, progress, completion confirmation).
5. Prevent errors and offer simple, localized recovery.
6. Permit easy reversal of actions (Undo, Cancel, Back without data loss).
7. Keep users in control (user-initiated actions, no surprise auto-redirects or forced lock-ins).
8. Reduce short-term memory load via consolidated displays and visible cues.

## 5. Agent Decision Procedures

### Procedure A: Cognitive Load & Split-Attention Check
1. Inspect each workflow screen for **split attention**: are labels, format constraints, error messages, and active state separated from the controls they govern? If yes, co-locate them.
2. Count ungrouped peer elements (nav items, toolbar buttons, form fields, card metrics). Whenever ungrouped items exceed 4 to 5 items, organize them into named visual chunks or logical sub-sections.
3. Check cross-screen memory demands: does Step 2 require recalling an ID, total, or setting from Step 1? If yes, render a persistent summary or auto-populate it (also aligning with WCAG `3.3.7` Redundant Entry).

### Procedure B: Choice Architecture Decision Gate
1. Evaluate the user's decision context:
   - *High preference uncertainty or complex attribute trade-offs (pricing tiers, multi-parameter configuration):* Provide a sensible default, highlight recommended differences cleanly, and use progressive filtering rather than dumping 20 raw options equally.
   - *Known-item lookup by expert users (country selector, command palette, table filter):* Keep full searchable/sortable access rather than artificially hiding options.

### Procedure C: Error-Defense Audit (Slips vs. Mistakes)
1. For every destructive or state-changing control:
   - Check *slip risk*: Is "Delete" or "Reset" visually identical to or immediately adjacent to "Save"/"Confirm"? Separate spatially and differentiate styling.
   - Check *mistake risk*: Can a user predict the exact outcome before clicking? Add explicit action verbs ("Delete project X" rather than "OK") and preview impact counts on batch actions.

## 6. Application Scenarios
- **Complex multi-page configuration wizard:** Group into 3 to 5 clear stages with a persistent summary rail of prior choices, clear step closure, and safe back navigation preserving entered data.
- **Pricing or plan comparison:** Limit primary side-by-side tiers or provide structured comparison rows with a highlighted default fit instead of 15 undifferentiated feature bullets per card.
- **Command or bulk-action interface:** Separate irreversible delete actions from routine edit buttons, show exact count of selected targets ("Archive 14 selected items"), and offer immediate Undo where reversible.

## 7. Common Failures
- Treating Miller's `7 +/- 2` as a rigid rule that bans 8+ categorized links (flat uncategorized lists fail much earlier; well-grouped lists scale far larger).
- Placing primary "Submit" and destructive "Clear/Reset" buttons side-by-side with identical visual weight.
- Forcing users to copy reference IDs or totals across tabs/steps because the interface fails to display persistent context.
- Using ambiguous confirmation copy ("Are you sure? [Yes] [No]") that fails to prevent mental-model mistakes.

## 8. Implementation-Independent Requirements
- Group related controls, fields, and navigation choices into clearly labeled visual chunks rather than flat walls of ungrouped options.
- Co-locate labels, rules, and error explanations with their target controls to avoid split attention.
- Preserve context across steps and views so users do not need to memorize transient values.
- Support reversible actions via Undo or safe Back/Cancel, and protect irreversible actions with explicit consequence-stating confirmations separated from routine actions.

## 9. Verification Guidance
- **Cognitive walkthrough:** Step through unfamiliar user scenarios asking at every step: (1) Will the user try the right action? (2) Is the control visible and clear? (3) Does the feedback confirm progress toward the goal?
- **Split-attention & memory test:** Verify no workflow requires writing down or memorizing values from a prior step, tooltip, or disabled state.

## 10. Limitations
- Experimental memory and choice-overload effects depend heavily on domain familiarity and user expertise; expert operators often outperform novice bounds through domain chunking.
- Does not cover perceptual visual grouping laws or motor target sizing in detail (covered in [perception-and-visual-hierarchy.md](../visual-design/perception-and-visual-hierarchy.md) and [responsive-ergonomics-and-reflow.md](../responsive/responsive-ergonomics-and-reflow.md)).

## 11. Related References
- [nng-heuristics-and-workflows.md](nng-heuristics-and-workflows.md)
- [nng-ia-navigation-and-data-heavy-uis.md](nng-ia-navigation-and-data-heavy-uis.md)
- [../visual-design/perception-and-visual-hierarchy.md](../visual-design/perception-and-visual-hierarchy.md)
- [../responsive/responsive-ergonomics-and-reflow.md](../responsive/responsive-ergonomics-and-reflow.md)

## 12. Licensing and Attribution Notes
- Grounded in peer-reviewed psychology and HCI publications (Cowan 2001 via PMC Open Access; Sweller 1988; Hick 1952; Hyman 1953; Iyengar & Lepper 2000; Chernev et al. 2015; Norman 1983/2013; Reason 1990; Shneiderman 1986/2016) and the W3C COGA Working Group Note (W3C Document License).
- Summarized in original engineering prose without reproducing copyrighted books or articles.
