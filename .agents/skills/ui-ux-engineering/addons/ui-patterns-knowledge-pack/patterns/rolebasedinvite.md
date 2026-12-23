# Role-based Invite

## 1. Pattern identity

- **Name:** Role-based Invite
- **Also known as:** Invite with Permissions, Role Picker, Access Levels
- **Type:** UI Interaction Pattern
- **Category:** Onboarding
- **Subcategory:** Setting up
- **Canonical URL:** https://ui-patterns.com/patterns/RoleBasedInvite
- **Source completeness:** Complete

## 2. Problem it addresses

Senders hesitate to invite collaborators when they cannot tell what level of access they are granting, and invited recipients land in a generic experience built for a different role `[Source]`.

## 3. Primary user goal

Invite teammates or external collaborators with the exact right permissions and ensure each recipient lands in an experience suited to their role `[Source]`.

## 4. Underlying interaction model

Scoped invitation and role-routed onboarding: the sender assigns a clearly defined permission role inside the invite dialog (with least-privilege defaults), and the recipient's acceptance flow routes them to a role-appropriate workspace view `[Source]`.

## 5. How the pattern works

1. Include a role selector directly inside the invite dialog with 3 to 4 clearly named roles (such as viewer, commenter, editor, admin) and a one-line explanation of what each allows `[Source]`.
2. Preselect the least-privileged role needed for the expected task (Good Defaults for permissions) `[Source]`.
3. Display existing collaborators with their current roles alongside a separate, explicit setting for link-based access (audience and permission level) `[Source]`.
4. Tailor the recipient's landing experience based on the assigned role (for example, landing a reviewer on the item to review and an admin on settings) `[Source]`.

## 6. When to use it

- When collaborators hold distinct roles (viewer, commenter, editor, admin) `[Source]`.
- When accidentally granting excessive access poses a real security or workflow risk `[Source]`.

## 7. When not to use it

- When every user in the product has the exact same permissions `[Source]`.

## 8. Conditions and prerequisites

- Role-based access control (RBAC) model in the backend `[Inferred]`.
- Role-aware onboarding/landing routing for invite links `[Source]`.

## 9. Common variations

- **Per-invitee role picker + link-sharing toggle:** Combines named email invites with a unified link-access permission control `[Source]`.

## 10. Alternative patterns

- [Invite Friends](invite-friends.md): Focuses on motivating referrals/invites rather than permission scoping `[Source]`.
- [Guest Access](guestaccess.md): Lets view/comment recipients act without creating an account `[Source]`.

## 11. Benefits

- Reduces sender hesitation by making access boundaries explicit `[Source]`.
- Prevents accidental over-sharing through least-privilege defaults `[Source]`.
- Gives recipients a relevant first-run destination instead of irrelevant admin or setup screens `[Source]`.

## 12. Drawbacks and trade-offs

- Overly complex role matrices inside an invite modal can slow down sharing `[Inferred]`.

## 13. User expectations

- Senders expect to see who already has access, what link-holders can do, and what each role permits in plain language `[Source]`.
- Recipients expect to land directly on the work or area relevant to their invited role `[Source]`.

## 14. Cognitive considerations

- Clear one-line capability summaries ("Can comment, can't edit") reduce uncertainty and decision friction `[Source]`.

## 15. Relevant interaction states

- Invite modal state (recipient input, role dropdown with descriptions, existing members list, link-sharing setting) `[Source]`.
- Recipient landing state (routed by assigned role) `[Source]`.

## 16. Accessibility considerations

- Ensure role dropdowns or radio groups clearly associate each role name with its one-line permission description via `aria-describedby` `[External standard]`.
- **Keyboard & focus:** Ensure email chip removal, role dropdown selection, and Send/Revoke buttons are keyboard-operable (`Tab`, `Enter`, `Backspace` or explicit remove button) with focus returning to the next logical item after chip removal. `[External standard]`

## 17. Responsive considerations

- Keep the member list, role picker, and link-access controls cleanly stacked and scannable on mobile dialogs `[Inferred]`.

## 18. Content and information requirements

- 3 to 4 plain-language role names with one-line capability summaries `[Source]`.
- Clear visibility of current access holders and link-access audience/level `[Source]`.
- **Information architecture placement:** Group team invitation and role assignment inside Workspace/Team Settings (and optionally one skippable onboarding step) with clear role-permission summaries inline. `[Original recommendation]`

## 19. Typical implementation concerns

- Enforcing role permissions server-side and ensuring invite tokens carry the intended role cleanly `[Inferred]`.
- Tracking invitation completion rate and recipient first-action rate segmented by role `[Source]`.
### Verification criteria
- Verify each role option explains its permissions in plain language, prevents assigning privileges above the inviter's own role server-side, and allows editing/revoking pending invites. `[Original recommendation]`
- Verify email chip input, role selector, and error states work via keyboard with explicit accessible labels and `aria-describedby` errors. `[External standard]`

## 20. Failure modes and anti-patterns

- **Over-privileged defaults:** Preselecting Admin or Edit access when Viewer or Commenter suffices `[Source]`.
- **Ambiguous role labels:** Naming roles without explaining what the invitee can and cannot do `[Source]`.
- **Hidden link access:** Burying "anyone with the link" permissions on a separate screen from email invites `[Source]`.
- **One-size-fits-all landing:** Dropping a viewer or reviewer into workspace billing/settings `[Source]`.

## 21. Related patterns

- [Good Defaults](gooddefaults.md)
- [Invite Friends](invite-friends.md)
- [Guest Access](guestaccess.md)

## 22. Ethical considerations

- Always default to least privilege so senders never inadvertently expose sensitive data or admin controls `[Source]`.

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/RoleBasedInvite
- Author / Publisher: Anders Toxboe / Learning Loop ApS (UI-Patterns.com)
- License: CC BY-NC-SA 2.5 DK
