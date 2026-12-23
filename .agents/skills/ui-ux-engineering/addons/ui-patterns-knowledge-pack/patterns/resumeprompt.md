# Resume Prompt

## 1. Pattern identity

- **Name:** Resume Prompt
- **Also known as:** Pick Up Where You Left Off, Continue Where You Left Off, Welcome Back, Continue Card
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Coming back
- **Canonical URL:** https://ui-patterns.com/patterns/ResumePrompt
- **Source completeness:** complete

## 2. Problem it addresses

[Source] Users returning after an interruption must remember what they were working on and hunt through the interface to find it again, causing many to abandon the task.

## 3. Primary user goal

[Source] Re-enter an interrupted task at the exact point where they left off in a single click.

## 4. Underlying interaction model

[Source] Surface the most likely unfinished item on the user's landing screen with brief context on where they stopped and one primary action to restore their exact state.

## 5. How the pattern works

1. [Source] Persist unfinished work reliably (via [Autosave](autosave.md)), including cursor position, scroll position, active filters, step index, or playback timestamp.
2. [Source] On the user's return, display one focused resume card or banner on the landing screen (or top of recent items) rather than a long list of everything open.
3. [Source] Name the item and exact stopping point, plus one line of context (what was done last, what remains, or time since last visit) and optionally a small preview.
4. [Source] Provide one primary "Continue" / "Pick up where you left off" action that restores the exact saved state.
5. [Source] Include a clear dismiss control and a secondary "Start something new" or discard option; stop showing an item once dismissed.

## 6. When to use it

- [Source] When tasks span multiple sessions (such as setup flows, courses, long forms, drafts, or media playback).
- [Source] When users are frequently interrupted (e.g., on mobile or between meetings).
- [Source] When the product preserves unfinished state so there is a real point to resume.

## 7. When not to use it

- [Source] When the user already finished the task or explicitly abandoned it.
- [Source] When the unfinished item contains sensitive information that others might see on a shared screen.

## 8. Conditions and prerequisites

- [Source] Requires [Autosave](autosave.md) or server-side draft/progress persistence to restore exact state.
- [Inferred] Must track dismissal and explicit discard events so the prompt does not reappear for unwanted drafts.

## 9. Common variations

- [Source] **Top-of-home continue card:** Prominent banner or card at the top of the landing screen for the most recent unfinished task.
- [Source] **Top recent-list row:** Highlights the in-progress item as the first row in a recent items list with a progress indicator.

## 10. Alternative patterns

- [Source] [Notifications](notifications.md): Reach users outside the product to bring them back; Resume Prompt waits inside the product until they return.
- [Source] [Reminder Scheduler](reminderscheduler.md): Schedules when the user wants to return, whereas Resume Prompt restores where they stopped once they arrive.

## 11. Benefits

- [Source] Eliminates search and re-orientation effort after interruptions.
- [Source] Increases completion rates of multi-session workflows and onboarding setups.

## 12. Drawbacks and trade-offs

- [Source] Repeatedly nagging users with debt-framed messages ("You're 80% done, don't lose your progress!") turns helpfulness into pressure.
- [Source] Showing the wrong or abandoned item trains users to ignore the prompt.

## 13. User expectations

- [Source] Users expect clicking "Continue" to restore the exact step, section, or timestamp they left, not just the home page.
- [Source] Users expect a dismissed prompt to stay dismissed.

## 14. Cognitive considerations

- [Source] Acts as an environmental cue to retrieve a suspended goal (Altmann & Trafton, 2002).
- [Source] Channels the Ovsiankina effect (Ovsiankina, 1928) and [Zeigarnik Effect](zeigarnik-effect.md): people naturally tend to resume interrupted tasks when given an easy, one-click path.

## 15. Relevant interaction states

- [Inferred] **Unfinished available:** Prompt visible with item name, stopping context, "Continue", "Start new", and dismiss action.
- [Inferred] **Resumed:** Restores exact editor/step/playback state.
- [Inferred] **Dismissed / discarded:** Prompt hidden and not re-shown for that item.

## 16. Accessibility considerations

- [External standard] Place the resume prompt in a logical landmark near the top of the main content so keyboard and screen reader users encounter it early without focus hijacking (WCAG 2.2).
- [External standard] Give the "Continue" and "Dismiss" buttons specific accessible names (e.g., "Continue draft: Q3 Plan").

## 17. Responsive considerations

- [Inferred] Keep the preview thumbnail, context line, and primary CTA compact on mobile so the user can still see the rest of the landing page.

## 18. Content and information requirements

- [Source] Item title and exact stopping point (step, section, or timestamp).
- [Source] One line of context (last action, remaining work, or time elapsed).
- [Source] Clear primary CTA ("Continue") and easy dismiss / "Start something new" option.

## 19. Typical implementation concerns

- [Source] Track resume click-through rate, time from return to resuming, multi-session completion rate, and dismissal rate (high dismissals indicate poor item selection).
- [Inferred] Handle concurrent edits across tabs or devices cleanly so the prompt reflects the latest saved state.
### Verification criteria
- Verify resume links point only to authorized user-owned drafts, handle deleted/expired targets gracefully with fallback navigation, and allow dismissing the prompt. `[Original recommendation]`

## 20. Failure modes and anti-patterns

- [Source] Showing a long list of every open draft instead of one most-likely item.
- [Source] Repeating guilt-tripping reminders on every visit after the user dismissed the prompt.
- [Inferred] Restoring the page without restoring scroll, step, or draft contents.

## 21. Related patterns

- [Autosave](autosave.md)
- [Reminder Scheduler](reminderscheduler.md)
- [Device Handoff](devicehandoff.md)
- [Notifications](notifications.md)
- [Zeigarnik Effect](zeigarnik-effect.md)

## 22. Ethical considerations

- [Source] Avoid pressuring or guilt-framing unfinished work; show the prompt once per return and respect dismissal.
- [Source] Do not surface sensitive unfinished items where bystanders may view the screen.

## 23. Original source references

- **Canonical URL:** https://ui-patterns.com/patterns/ResumePrompt
- **Author / Attribution:** Anders Toxboe / Learning Loop ApS
- **License:** CC BY-NC-SA 2.5 DK
- **Additional sources cited in original:**
  - Altmann, E. M., & Trafton, J. G. (2002). Memory for goals: An activation-based model. *Cognitive Science*, 26(1), 39-83. https://doi.org/10.1207/s15516709cog2601_2
  - Ovsiankina, M. (1928). Untersuchungen zur Handlungs- und Affektpsychologie. VI. Die Wiederaufnahme unterbrochener Handlungen. *Psychologische Forschung*, 11(1), 302-379. https://doi.org/10.1007/BF00410261
