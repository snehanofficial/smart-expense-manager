# Progressive Disclosure

## 1. Pattern identity
- **Name:** Progressive Disclosure `[Source]`
- **Also known as:** Revealing Interfaces `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Navigation `[Source]`
- **Subcategory:** Content `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/ProgressiveDisclosure `[Source]`
- **Source completeness:** complete (1 screenshot noted on source page) `[Source]`

## 2. Problem summary
Users want to focus on their primary task with minimal distractions while retaining on-demand access to deeper details or advanced options. `[Source]`

## 3. When to use
- Use whenever you need to reduce user overwhelm, clutter, or cognitive load in a complex interface or multi-step task. `[Source]`

## 4. When not to use
- Do not hide essential, frequently needed information that users require immediately to complete the primary task. `[Source]` `[Inferred]`

## 5. Solution overview
Show only the minimum essential information and controls required for the user's current step or view, deferring advanced, infrequent, or detailed options behind an explicit reveal trigger (such as a "Show more" link or expandable section) or a secondary screen. `[Source]` In multi-step flows, reveal subsequent steps as earlier steps are completed while keeping prior steps visible and editable. `[Source]`

## 6. Rationale and user psychology
Progressive disclosure reduces clutter, confusion, and cognitive workload by ramping complexity from simple to advanced and from abstract to specific. `[Source]` Deferring rare or secondary options makes applications easier to learn and less error-prone, while keeping completed steps visible lets users revise earlier choices that affect later steps. `[Source]`

## 7. Anatomy and visual structure
- **Primary surface:** Essential fields, summary text, or core actions visible by default. `[Source]`
- **Disclosure trigger:** Clear link or button (e.g., "Show more", "Advanced options") inviting the user to reveal additional detail. `[Source]`
- **Disclosed region:** Secondary details, advanced controls, or next-step fields revealed on demand. `[Source]`

## 8. Interaction flow and state transitions
1. User sees only the essential controls or summary required for the immediate task. `[Source]`
2. If deeper detail or advanced options are needed, user activates the disclosure trigger (or completes the current step). `[Source]`
3. Secondary content or next step expands in place while previously completed content remains visible and editable. `[Source]`

## 9. Layout, spacing, and placement
- Place disclosure triggers directly adjacent to the summary or section they expand so the cause-and-effect relationship is obvious. `[Inferred]`

## 10. Copy and microcopy guidelines
- Use specific, descriptive trigger labels ("Show advanced filters", "Show 12 more details") rather than vague prompts. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Progressive disclosure is especially valuable on mobile screens, where collapsing secondary metadata behind "Show more" toggles keeps primary actions above the fold. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Use native `<details>`/`<summary>` or a `<button>` with `aria-expanded="true|false"` and `aria-controls` targeting the revealed container. `[External standard]`
- Keep focus on the toggle button when expanding/collapsing, or move focus cleanly into newly revealed step fields when appropriate. `[External standard]`

## 13. Edge cases and error handling
- **Validation errors inside collapsed regions:** Automatically expand any collapsed disclosure section that contains a form validation error so the user can see and fix it. `[Inferred]`
- **Collapse and discard safety:** Collapsing an expanded panel must preserve entered form inputs inside it (or warn with an undo/recovery path before reverting unsaved edits) so users can re-open without data loss. `[Original recommendation]`

## 14. Performance and loading behavior
- Defer fetching heavy secondary data until the user activates the disclosure trigger when initial payload size matters. `[Inferred]`

## 15. Analytics and instrumentation
- Track how often users open disclosed sections; if most users immediately expand a hidden option, promote it to the default primary view. `[Inferred]`

## 16. Security and privacy considerations
- Never rely on client-side hiding in a collapsed region to protect sensitive or admin-only controls; enforce permissions on the server. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Hiding critical primary-task controls behind disclosure toggles, forcing extra clicks for every user. `[Inferred]`
- Hiding previous steps in a multi-step disclosure flow so users cannot review or edit earlier inputs. `[Source]`
- Burying disclosure triggers too many levels deep (beyond 2 to 3 levels). `[Inferred]`

## 18. Implementation checklist
- [ ] Present only minimum required data and primary controls by default. `[Source]`
- [ ] Move infrequent or advanced options behind clear on-demand triggers. `[Source]`
- [ ] Keep completed steps visible and editable in multi-step flows. `[Source]`
- [ ] Use `<button aria-expanded>` or `<details>` for accessible toggling. `[External standard]`

## 19. Verification and testing criteria
- Verify primary tasks can be completed without opening secondary disclosures. `[Source]`
- Verify activating the trigger reveals secondary content and updates `aria-expanded`. `[Source]` `[External standard]`
- Verify earlier steps remain visible and editable after subsequent steps appear. `[Source]`

## 20. Examples and industry usage
- The source documents 1 visual example ("Show more" pattern) and references Jakob Nielsen and Janko Jovanovic. `[Source]`

## 21. Related patterns
- [Wizard](wizard.md) (step-by-step flow where earlier inputs shape later steps) `[Source]`
- [Accordion Menu](accordionmenu.md) (navigation-specific progressive disclosure) `[Inferred]`
- [Expandable Input](expandable-input.md) (form-specific progressive disclosure) `[Inferred]`
- [Module Tabs](moduletabs.md) (sibling organization pattern) `[Inferred]`

## 22. Open questions and gaps
- The source does not specify recommended maximum disclosure depth or criteria for deciding inline expansion vs. secondary screen navigation. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/ProgressiveDisclosure `[Source]`
- Author and license: Anders Toxboe / Learning Loop ApS, Creative Commons Attribution-NonCommercial-ShareAlike 2.5 Denmark (CC BY-NC-SA 2.5 DK). `[Source]`
- Additional sources listed in raw JSON:
  - "Progressive Disclosure" at Wikipedia (`https://en.wikipedia.org/wiki/Progressive_disclosure`). `[Source]`
  - "10 UI Design Patterns you should be paying attention to" by Janko Jovanovic (`http://www.smashingmagazine.com/2009/06/23/10-ui-design-patterns-you-should-be-paying-attention-to/`). `[Source]`
  - "Progressive Disclosure" by Jakob Nielsen (`https://www.nngroup.com/articles/progressive-disclosure/`). `[Source]`
