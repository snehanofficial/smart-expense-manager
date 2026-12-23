# Data Import

## 1. Pattern identity

- **Name:** Data Import
- **Also known as:** Import Tool, Data Migration, Bring Your Data
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Setting up
- **Canonical URL:** https://ui-patterns.com/patterns/DataImport
- **Source completeness:** Complete

## 2. Problem it addresses

Users migrating from spreadsheets or competing tools face an empty workspace, and the effort of recreating their existing data is a major barrier to switching `[Source]`.

## 3. Primary user goal

Bring existing records into the new product quickly and accurately without manual re-entry `[Source]`.

## 4. Underlying interaction model

Guided one-time ingestion: the user selects a source format or competitor tool, maps and previews fields, confirms the import (running large jobs asynchronously), and reviews a clear completion/error summary `[Source]`.

## 5. How the pattern works

1. Offer import as a first-class starting option alongside starting from scratch or from a template `[Source]`.
2. Support common formats (CSV, Excel, paste) and popular competing tools, organized by category with search and a way to request missing sources `[Source]`.
3. Ask where the user is migrating from (for example, "What tools are you currently using?") to surface the right import path `[Source]`.
4. Auto-map fields where possible and show a preview of how items will look before committing, allowing users to adjust mappings `[Source]`.
5. Run large imports in the background, notify on completion, report exact counts of imported vs. skipped/failed items with reasons, and make imports reversible `[Source]`.

## 6. When to use it

- When users commonly switch from spreadsheets or competing products `[Source]`.
- When the product's value depends on the user's own historical or structured data `[Source]`.

## 7. When not to use it

- When data structures are so complex that an import is likely to fail or corrupt records and damage trust; use a guided manual setup instead `[Source]`.

## 8. Conditions and prerequisites

- Parsers/importers for target file formats or competitor exports `[Source]`.
- Field-mapping UI and pre-commit preview `[Source]`.
- Rollback/undo capability for completed imports `[Source]`.

## 9. Common variations

- **File/paste import:** Drag-and-drop CSV/Excel upload or clipboard paste with column mapping `[Source]`.
- **Competitor-specific importer:** Guided migration tailored to a named competing tool `[Source]`.

## 10. Alternative patterns

- [Connected Accounts](connectedaccounts.md): Keeps two systems continuously in sync rather than copying data once `[Source]`.
- [Template Gallery](templategallery.md): Provides prebuilt starting structures when the user has no data to migrate `[Inferred]`.

## 11. Benefits

- Eliminates major switching costs `[Source]`.
- Delivers faster, more relevant first value because users immediately see their own data in the product `[Source]`.

## 12. Drawbacks and trade-offs

- Partial or silent import failures erode user trust more than having no import at all `[Source]`.
- Users may confuse a one-time import with an ongoing two-way sync `[Source]`.

## 13. User expectations

- Users expect to preview how their data will look before finalizing the import `[Source]`.
- Users expect clear reporting on any rows or fields that failed, plus a way to retry or undo `[Source]`.

## 14. Cognitive considerations

- Leverages the Endowment Effect and counters Sunk Cost Effect: bringing existing work into the new tool transfers perceived value and reduces resistance to switching `[Source]`.

## 15. Relevant interaction states

- Source selection state (grouped formats/tools + search) `[Source]`.
- Upload/mapping/preview state `[Source]`.
- Background processing state (progress/notification) `[Source]`.
- Completion summary state (imported count, skipped/error details, retry, undo) `[Source]`.

## 16. Accessibility considerations

- Ensure file dropzones also provide a standard keyboard-accessible file picker button `[External standard]`.
- Make column-mapping dropdowns and error tables navigable via keyboard and screen readers `[External standard]`.
- **Focus management:** Provide a keyboard-focusable file-picker `<button>` alongside any drag-and-drop zone, and move focus to the mapping/validation step or error summary when parsing completes. `[External standard]`

## 17. Responsive considerations

- Allow preview tables and field-mapping controls to scroll or stack cleanly on smaller screens without truncating error messages `[Inferred]`.

## 18. Content and information requirements

- Clear distinction between one-time copy (import) and ongoing sync (connected account) `[Source]`.
- Actionable error explanations for skipped rows `[Source]`.

## 19. Typical implementation concerns

- Background job queues and completion notifications for large datasets `[Source]`.
- Transactional or batch-ID-tagged imports so users can cleanly roll back an import `[Source]`, `[Inferred]`.
- Tracking import completion rate, error rate, and activation of importing vs. non-importing users `[Source]`.
### Verification criteria
- Verify large/malformed files surface row-level validation previews before commit, preserve column-mapping edits on retry, and support safe cancellation/rollback. `[Original recommendation]`
- Verify file dropzones provide a keyboard-accessible file-picker button (`WCAG 2.2 SC 2.5.7`) and announce import progress/results politely. `[External standard]`

## 20. Failure modes and anti-patterns

- **Silent partial failure:** Dropping malformed rows without telling the user what was skipped or why `[Source]`.
- **No preview:** Importing blindly and leaving users to clean up mangled fields `[Source]`.
- **Irreversible import:** Providing no way to undo a bad import `[Source]`.
- **Sync confusion:** Failing to clarify that imported data will not stay in sync with the old tool `[Source]`.

## 21. Related patterns

- [Connected Accounts](connectedaccounts.md)
- [Endowment Effect](endowment-effect.md)
- [Sunk Cost Effect](sunk-cost-effect.md)
- [Template Gallery](templategallery.md)

## 22. Ethical considerations

- Be transparent about what happens to data in both tools after import and allow clean rollback `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/DataImport
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
