# Getting input

- **Type:** UI Interaction Patterns
- **Total patterns:** 29
- **Canonical category URL:** https://ui-patterns.com/patterns/getting-input
- **Author / Publisher:** Anders Toxboe / Learning Loop ApS (`© 2007-2026 Learning Loop ApS`)
- **License:** Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (`CC BY-NC-SA 2.5 DK`) — https://creativecommons.org/licenses/by-nc-sa/2.5/dk/
- **Attribution & Adaptation Note:** Synthesized from UI-Patterns.com taxonomy and pattern cues (`https://ui-patterns.com/patterns/getting-input`); structured into decision guidance and cross-checked for agent use.

## When This Category Is Relevant

Use patterns in **Getting input** whenever users must supply, edit, validate, configure, or curate data in an interface. This category covers:

- **Form authoring and structured data entry:** text fields, dates, rich text, query rules, inline edits, and file or item manipulation.
- **Input assistance and error prevention:** defaults, placeholders, forgiving parsing, live previews, autosave, undo, and inline validation feedback.
- **Guided multi-step workflows:** breaking complex or interdependent tasks into manageable steps with clear progress indicators.
- **Community-contributed input:** ratings, voting, collaborative editing, moderation flagging, and paid promotion.

## Subcategory Breakdown

| Subcategory | Patterns | Focus |
|---|---:|---|
| Forms | 20 | Direct data entry, formatting, validation, editing, and control density |
| Explaining the process | 4 | Multi-step sequencing, progress tracking, and contextual inline help |
| Community driven | 5 | Crowd-sourced curation, evaluation, collaborative editing, and moderation |

## Pattern-Selection Decision Guidance

### Formatting and Parsing Input
- **Structured Format vs. Forgiving Format:** Pick [Structured Format](../patterns/structuredformat.md) when downstream systems require exact syntax and immediate visual chunking (such as credit card numbers or license keys). Pick [Forgiving Format](../patterns/forgivingformat.md) when users type natural human variations (dates, phone numbers, addresses, or search queries) and the system can normalize them reliably.
- **Input Prompt vs. Good Defaults:** Use [Input Prompt](../patterns/inputprompt.md) to hint at expected format inside an empty field (never as a replacement for a persistent `<label>`). Use [Good Defaults](../patterns/gooddefaults.md) when most users share a predictable starting value so they can review and skip rather than type.

### Editing Content and Rich Inputs
- **Inplace Editor vs. WYSIWYG vs. Preview:** Use [Inplace Editor](../patterns/inplaceeditor.md) for quick, single-field or short-text updates directly on a read view without context switching. Use [WYSIWYG](../patterns/wysiwyg.md) when users author formatted documents or embedded media without writing markup. Pair structured or markup-based forms with [Preview](../patterns/livepreview.md) when users need to verify rendered output before publishing.
- **Autosave vs. Undo:** Use [Autosave](../patterns/autosave.md) for long-form authoring or complex configuration where losing work is costly; pair it with [Undo](../patterns/undo.md) so automatic persistence does not trap users in accidental edits.

### Managing Complexity and Screen Space
- **Expandable Input vs. Morphing Controls:** Use [Expandable Input](../patterns/expandable-input.md) to keep secondary inputs (such as search bars or quick-add fields) compact until focused. Use [Morphing Controls](../patterns/morphing-controls.md) when a control's available actions change based on the current mode or selection, hiding mutually exclusive options.
- **Wizard vs. Fill in the Blanks vs. Rule Builder:** Use [Wizard](../patterns/wizard.md) for linear or branching multi-step tasks where later steps depend on earlier answers, paired with [Steps Left](../patterns/stepsleft.md) to set expectations. Use [Fill in the Blanks](../patterns/fillintheblanks.md) for compact, sentence-like parameter entry where isolated labels feel disjointed. Use [Rule Builder](../patterns/rule-builder.md) when power users need variable-length boolean conditions and segments.

### Community Curation
- **Rate Content vs. Vote To Promote:** Use [Rate Content](../patterns/ratecontent.md) when users evaluate quality on a scale (such as reviews or media). Use [Vote To Promote](../patterns/votetopromote.md) when the goal is democratic ranking and surfacing popular submissions in a feed. Always pair user-generated content workflows with [Flagging & Reporting](../patterns/flagging-and-reporting.md).

### Common Combinations
- **High-conversion form:** [Good Defaults](../patterns/gooddefaults.md) + [Forgiving Format](../patterns/forgivingformat.md) + [Input Feedback](../patterns/inputfeedback.md) + [Autosave](../patterns/autosave.md)
- **Multi-step setup:** [Wizard](../patterns/wizard.md) + [Steps Left](../patterns/stepsleft.md) + [Inline Help Box](../patterns/inlinehelpbox.md) + [Completeness meter](../patterns/completenessmeter.md)
- **Content creation workspace:** [WYSIWYG](../patterns/wysiwyg.md) + [Drag and drop](../patterns/drag-and-drop.md) + [Keyboard Shortcuts](../patterns/keyboard-shortcuts.md) + [Undo](../patterns/undo.md)

## Complete Pattern Reference

| Pattern | Subcategory | Selection Cue |
|---|---|---|
| [Autosave](../patterns/autosave.md) | Forms | Automatically persist work in progress during long-form authoring or editing. |
| [Calendar Picker](../patterns/calendarpicker.md) | Forms | Let users select a single date or date range visually without memorizing formats. |
| [Captcha](../patterns/captcha.md) | Forms | Verify human submissions to block automated spam when passive bot checks are insufficient. |
| [Drag and drop](../patterns/drag-and-drop.md) | Forms | Reorder items, move objects across containers, or upload files via direct manipulation. |
| [Expandable Input](../patterns/expandable-input.md) | Forms | Keep secondary input controls compact until the user focuses or activates them. |
| [Fill in the Blanks](../patterns/fillintheblanks.md) | Forms | Embed inputs inside natural-language sentences when isolated field labels feel unclear. |
| [Forgiving Format](../patterns/forgivingformat.md) | Forms | Accept natural user input variations and normalize them into structured data on the backend. |
| [Good Defaults](../patterns/gooddefaults.md) | Forms | Pre-populate predictable, common values to reduce typing and decision friction. |
| [Inplace Editor](../patterns/inplaceeditor.md) | Forms | Edit a displayed value directly on the page without opening a separate edit screen. |
| [Input Feedback](../patterns/inputfeedback.md) | Forms | Provide timely inline validation errors, warnings, and success confirmations. |
| [Input Prompt](../patterns/inputprompt.md) | Forms | Show a concise cue inside an empty control indicating expected input or format. |
| [Keyboard Shortcuts](../patterns/keyboard-shortcuts.md) | Forms | Accelerate frequent or repetitive tasks without switching between keyboard and mouse. |
| [Morphing Controls](../patterns/morphing-controls.md) | Forms | Adapt visible controls to the current interaction mode to avoid cluttering mutually exclusive actions. |
| [Password Strength Meter](../patterns/passwordstrengthmeter.md) | Forms | Guide users toward resilient passwords with real-time strength feedback and criteria. |
| [Preview](../patterns/livepreview.md) | Forms | Show live rendered output of form changes before the user commits or publishes. |
| [Rule Builder](../patterns/rule-builder.md) | Forms | Construct custom queries, filters, or segments with nested conditions and logical operators. |
| [Settings](../patterns/settings.md) | Forms | Centralize application preferences and behavioral configuration in a predictable location. |
| [Structured Format](../patterns/structuredformat.md) | Forms | Enforce strict, segmented input masks for fixed-format values like codes or card numbers. |
| [Undo](../patterns/undo.md) | Forms | Let users reverse accidental edits or deletions quickly without confirmation fatigue. |
| [WYSIWYG](../patterns/wysiwyg.md) | Forms | Author richly formatted text and embedded media without writing raw markup. |
| [Completeness meter](../patterns/completenessmeter.md) | Explaining the process | Visualize progress toward a multi-part goal (such as profile completion) and prompt the next step. |
| [Inline Help Box](../patterns/inlinehelpbox.md) | Explaining the process | Place contextual guidance directly beside unfamiliar fields or interactions. |
| [Steps Left](../patterns/stepsleft.md) | Explaining the process | Show current position and remaining steps across a linear multi-step workflow. |
| [Wizard](../patterns/wizard.md) | Explaining the process | Break complex, interdependent tasks into sequential steps with conditional branching. |
| [Flagging & Reporting](../patterns/flagging-and-reporting.md) | Community driven | Let community members report spam, abuse, or policy violations for moderation. |
| [Pay To Promote](../patterns/pay-to-promote.md) | Community driven | Allow users or businesses to pay for elevated visibility above organic feed ranking. |
| [Rate Content](../patterns/ratecontent.md) | Community driven | Collect structured quality evaluations (stars, scores, reviews) on community items. |
| [Vote To Promote](../patterns/votetopromote.md) | Community driven | Surface and rank community-submitted content democratically through upvotes. |
| [Wiki](../patterns/wiki.md) | Community driven | Enable collaborative creation, editing, and linking of shared evergreen knowledge. |

## Cross-Cutting Notes

### Accessibility
- **Persistent labels and error association:** Never rely on [Input Prompt](../patterns/inputprompt.md) placeholders as a substitute for visible `<label>` elements. Bind [Input Feedback](../patterns/inputfeedback.md) errors via `aria-describedby` and `aria-invalid="true"`.
- **Non-pointer alternatives (WCAG 2.2 SC 2.5.7):** Any [Drag and drop](../patterns/drag-and-drop.md) interaction must provide single-pointer and keyboard equivalents (such as move up/down buttons or a menu).
- **CAPTCHA alternatives:** Visual or audio [Captcha](../patterns/captcha.md) challenges create severe barriers for assistive technology users; prefer invisible risk scoring or accessible challenge-free verification wherever possible.
- **Keyboard-only parity:** [Inplace Editor](../patterns/inplaceeditor.md), [Calendar Picker](../patterns/calendarpicker.md), and [Rule Builder](../patterns/rule-builder.md) controls must support full keyboard navigation, clear focus indicators, and Escape-to-cancel behavior.

### Responsive Behavior
- **Touch targets and keyboards:** On mobile viewports, match `inputmode` and `type` attributes to the expected data (numeric, email, tel), ensure at least 44x44 CSS px tap targets for controls, and provide direct keyboard entry alongside [Calendar Picker](../patterns/calendarpicker.md) popovers.
- **Layout adaptation:** Collapse multi-column [Wizard](../patterns/wizard.md) sidebars into compact top [Steps Left](../patterns/stepsleft.md) indicators on narrow screens, and stack [Preview](../patterns/livepreview.md) panes below or behind a toggle rather than forcing cramped side-by-side splits.

### Anti-Patterns to Avoid
- **Premature validation:** Triggering error states in [Input Feedback](../patterns/inputfeedback.md) on every keystroke before the user finishes typing a field.
- **Over-constraining input:** Using [Structured Format](../patterns/structuredformat.md) masks that reject pasted values or valid international formats when [Forgiving Format](../patterns/forgivingformat.md) would succeed.
- **Hidden autosave without status:** Running [Autosave](../patterns/autosave.md) silently without a visible saved/saving indicator or an [Undo](../patterns/undo.md) path.
- **Unannounced mode shifts:** Swapping actions via [Morphing Controls](../patterns/morphing-controls.md) without clear visual state changes or screen-reader announcements.
