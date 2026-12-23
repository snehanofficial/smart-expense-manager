# Wizard

## 1. Pattern identity

- **Name:** Wizard `[Source]`
- **Also known as:** Setup Wizard `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Explaining the process `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Wizard `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users need to accomplish a complex goal made up of interdependent sub-tasks where later steps may depend on earlier choices or domain guidance is needed. `[Source]`

## 3. When to use

- Use when a task has strictly ordered dependencies (for example, uploading an image before cropping it). `[Source]`
- Use when breaking complex data entry into smaller, sequential steps reduces errors and cognitive load. `[Source]`
- Use when users lack domain expertise and need guided decisions, or when subsequent steps branch based on earlier answers. `[Source]`

## 4. When not to use

- Do not use as the *only* path for expert/frequent users who need speed and direct access to all fields at once; offer an advanced/direct alternative when practical. `[Source]`
- Do not split a simple 1-2 step form into a wizard unnecessarily. `[Inferred]`

## 5. Solution mechanics

1. Split the goal into a logical sequence of focused steps (informed by task analysis) and present one step at a time. `[Source]`
2. Show overall progress: which steps exist, the current step, and completed steps (often paired with [Steps Left](stepsleft.md)). `[Source]`
3. Branch dynamically: skip irrelevant steps or adjust upcoming steps based on earlier user inputs. `[Source]`
4. Provide clear navigation controls: "Previous", "Next", "Finish" on the final step, and a visually separated "Cancel" option (warning if unsaved progress will be lost, or saving draft state). `[Source]`
5. Include a review/summary step before "Finish" so users can verify all choices and jump back to edit any step (especially when there are > 8-10 steps). `[Source]`
6. Pre-fill unfamiliar options with [Good Defaults](gooddefaults.md). `[Source]`

## 6. Rationale and user psychology

Chunking a complex workflow into single-purpose screens creates manageable mental spaces, prevents users from missing required dependencies, and enables untrained users to succeed without prior training. `[Source]` Unlike [Steps Left](stepsleft.md) (which primarily visualizes a fixed sequence), a Wizard actively structures interdependent and branching sub-tasks. `[Source]`

## 7. Interaction states and lifecycle

- **Step 1 (Intro/Start):** States the wizard's purpose and expected benefit clearly. `[Source]`
- **Intermediate Steps:** Validates current step before advancing; "Previous" preserves entered values. `[Source]` `[Inferred]`
- **Review / Summary Step:** Displays all entered values with direct edit links back to each step. `[Source]`
- **Completed / Cancelled:** "Finish" commits the full workflow; "Cancel" warns if data will be discarded. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Keep each step's content and navigation buttons visible above the fold without excessive vertical scrolling; if a step grows too tall, split it into two steps, while keeping total step count low enough to avoid fatigue. `[Source]`
- Visually separate "Cancel" from "Previous" and "Next" so users do not click it by accident. `[Source]`

## 9. Copy and microcopy guidance

- Put a clear, concise title on every step screen and use plain, jargon-free language tailored to non-experts. `[Source]`
- Change the final primary button from "Next" to "Finish" (or a specific action like "Create account") to signal completion. `[Source]`

## 10. Validation, feedback, and error recovery

- Validate each step on "Next" so errors are caught immediately in context rather than at the very end. `[Inferred]`
- Preserve all entered data when navigating backward ("Previous") or jumping from the Review step. `[Source]` `[Inferred]`

## 11. Keyboard and focus behavior

- On step transition, move focus cleanly to the new step's heading (`<h2>`) or first input, and announce the step change so screen-reader users know they advanced. `[External standard]`
- **Keyboard shortcuts & buttons:** Ensure `Previous`, `Next`, `Finish`, and `Cancel` are native `<button>` elements operable with `Enter`/`Space` without accidental submit on non-final steps. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 3.3.4 (Error Prevention - Legal, Financial, Data):** The Review/Summary step before "Finish" directly supports reviewing, confirming, and correcting data before final submission. `[Source]` `[External standard]`
- **WCAG 2.2 SC 2.4.6 (Headings and Labels):** Give each step a descriptive heading and indicate current step state (`aria-current="step"`). `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Keep step headers compact on mobile (e.g., "Step 2 of 5: Shipping") if a horizontal stepper overflows, and keep primary Next/Previous buttons easy to reach. `[Inferred]`

## 14. Performance and perceived latency

- Persist draft wizard state (via [Autosave](autosave.md) or session storage) between steps so accidental refreshes do not wipe multi-step progress. `[Source]` `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Re-validate all steps together on final server submission (a user or script could skip client-side step gates). `[Inferred]`

## 16. Edge cases and failure modes

- **Browser Back button:** Sync wizard steps with URL parameters/history so clicking the browser Back button goes to the previous step instead of abandoning the entire wizard. `[Inferred]`
- **Branching invalidation:** If a user goes back to Step 1 and changes a branching choice, clear or re-validate dependent answers in later steps. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Forcing users to scroll through huge, multi-screen-tall steps, or conversely splitting into 15+ micro-screens that feel endless. `[Source]`
- Discarding entered data when the user clicks "Previous". `[Inferred]`
- Offering no way for power users to bypass the wizard for routine tasks. `[Source]`

## 18. Implementation notes for agents

- Model wizard state as a central state machine or multi-step form store with per-step validation schemas, URL-synced step index, and a final Review step before commit. `[Source]` `[Inferred]`

## 19. Verification and test checklist

- Verify "Previous" and Review-step edit links preserve all previously entered data. `[Source]` `[Inferred]`
- Verify branching logic skips/updates dependent steps accurately. `[Source]`
- Verify "Cancel" warns before discarding unsaved progress. `[Source]`
- Verify browser Back/Forward buttons and keyboard focus work smoothly across step transitions. `[External standard]` `[Inferred]`

## 20. Source examples and evidence

- Source page notes 35 screenshot examples and cites Jenifer Tidwell, Martijn van Welie, Jodi Bollaert, Saul Carliner, and Bob Baxley. `[Source]`

## 21. Related patterns

- [Steps Left](stepsleft.md): visualizes progress through a linear multi-step process. `[Source]`
- [Good Defaults](gooddefaults.md): pre-populates unfamiliar wizard choices. `[Source]`
- [Autosave](autosave.md): preserves wizard progress across sessions. `[Inferred]`
- [Completeness Meter](completenessmeter.md): tracks non-sequential completion goals. `[Inferred]`

## 22. Open gaps and unknowns

- Specific UIs from the 35 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Wizard `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON:
  - Jenifer Tidwell, "Wizard design pattern" (http://designinginterfaces.com/Wizard) `[Source]`
  - Martijn van Welie, "Wizard design pattern" (http://www.welie.com/patterns/showPattern.php?patternID=wizard) `[Source]`
  - Jodi Bollaert, "Crafting a wizard" (http://www.ibm.com/developerworks/library/us-wizard/) and "More Web-based wizard tips and tricks" (http://www.ibm.com/developerworks/library/us-wizard2/) `[Source]`
  - Saul Carliner, "Designing wizards" (http://saulcarline.r.home.att.net/id/wizardsarticle.htm) `[Source]`
  - Bob Baxley, "Wizards and guides" at Boxes and Arrows (http://www.boxesandarrows.com/view/wizards_and_guides_principles_of_task_flow_for_web_applications_part_2) `[Source]`
