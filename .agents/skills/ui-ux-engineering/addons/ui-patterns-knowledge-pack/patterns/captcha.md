# Captcha

## 1. Pattern identity

- **Name:** Captcha `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Captcha `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

The application needs to verify that a form submission comes from a human user rather than an automated spam bot. `[Source]`

## 3. When to use

- Use when unauthenticated public forms (comments, sign-ups, contact forms) are targeted by automated spam or abuse bots. `[Source]`
- Use when invisible or passive bot-detection signals are insufficient and an explicit human challenge is required. `[Inferred]`

## 4. When not to use

- Do not use on authenticated, low-risk internal flows where the user is already logged in and rate-limited. `[Source]`
- Do not use distorted text-only image challenges without accessible alternatives, as they block visually impaired users. `[Source]`

## 5. Solution mechanics

1. Present a challenge that humans can solve reliably while automated scripts struggle (historically distorted characters, simple math/logic questions, or audio challenges; modern systems often use risk-based invisible checks first). `[Source]` `[Inferred]`
2. Collect the user's challenge response alongside the form submission and verify it server-side. `[Source]` `[Inferred]`
3. Allow multiple retries and easy challenge refresh in case a prompt is hard to read or hear. `[Source]`
4. Only accept and process the underlying form action after verification succeeds. `[Source]`

## 6. Rationale and user psychology

CAPTCHA ("Completely Automated Public Turing test to tell Computers and Humans Apart") acts as a gatekeeper against automated link-spam and bulk abuse. `[Source]` However, every challenge adds friction: human readability and low frustration must take priority over making challenges maximally distorted. `[Source]`

## 7. Interaction states and lifecycle

- **Idle / Ready:** Challenge loads with clear instructions and a refresh/audio option. `[Source]` `[Inferred]`
- **Verifying:** Submission waits for server-side token or answer validation. `[Inferred]`
- **Failed:** Clear error message explains the mismatch, generates a fresh challenge, and preserves all other form inputs. `[Inferred]`
- **Passed:** Form submission proceeds normally. `[Source]`

## 8. Layout, hierarchy, and visual cues

- Place the verification challenge near the primary submit button so it is encountered at the end of the form, not as a surprise after clicking submit. `[Inferred]`
- Keep refresh and audio-alternative controls clearly visible beside the challenge. `[Inferred]`

## 9. Copy and microcopy guidance

- Explain briefly why verification is needed if friction is high (for example, "Please complete this check to prevent automated spam"). `[Inferred]`
- Provide clear, non-blaming retry copy when a challenge fails ("That didn't match. Please try a new code."). `[Inferred]`

## 10. Validation, feedback, and error recovery

- Never wipe the user's entered form data (comments, registration fields) when a CAPTCHA attempt fails. `[Inferred]`
- Allow multiple attempts with fresh challenges. `[Source]`

## 11. Keyboard and focus behavior

- Ensure challenge inputs, refresh buttons, and audio playback controls are all keyboard-focusable and operable via Tab/Enter/Space. `[External standard]`
- When a challenge refreshes on error, keep focus on the challenge input or error summary rather than jumping to the top of the page. `[Inferred]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.1.1 (Non-text Content):** If a CAPTCHA is used, provide text alternatives that identify and describe the purpose of the non-text content, and provide alternative forms using output modes for different types of sensory perception (such as visual and audio). `[External standard]`
- **WCAG 2.2 SC 3.3.8 (Accessible Authentication - Minimum):** Avoid cognitive function tests (like puzzles or transcribing distorted text) for authentication unless an alternative (such as password managers, passkeys, or email links) is provided. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure challenge widgets and refresh/audio buttons fit small viewports without horizontal overflow and meet minimum 24x24 CSS px target sizes. `[External standard]`

## 14. Performance and perceived latency

- Lazy-load third-party challenge scripts only on pages that contain protected forms, or on form interaction, to avoid slowing initial page load. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Always verify the CAPTCHA token or answer on the server; client-only checks are trivially bypassed. `[Inferred]`
- Pair CAPTCHAs with server-side rate limiting, honeypots, and IP/behavioral throttling rather than relying on CAPTCHA alone. `[Inferred]`
- Consider privacy implications of third-party CAPTCHA providers and disclose them appropriately. `[Inferred]`

## 16. Edge cases and failure modes

- **Over-distorted images:** Strong distortion makes text unreadable even to humans; prioritize legibility and offer a refresh button. `[Source]`
- **Ad-blockers or strict privacy browsers:** Third-party CAPTCHA scripts may be blocked; fail gracefully with a clear message or fallback verification. `[Inferred]`
- **Token expiration:** Long form sessions can cause challenge tokens to expire before submit; refresh cleanly without losing form data. `[Inferred]`

## 17. Anti-patterns and common mistakes

- Using distorted visual-only CAPTCHAs with no audio or accessible alternative, locking out blind and low-vision users. `[Source]` `[External standard]`
- Clearing the entire form when the user mistypes a CAPTCHA. `[Inferred]`
- Placing CAPTCHAs on authenticated flows that do not need them. `[Source]`

## 18. Implementation notes for agents

- Before adding a visible CAPTCHA, consider whether invisible risk scoring, rate limiting, or email/passkey verification can stop abuse with less user friction. `[Inferred]`
- If a challenge is required, implement both visual and accessible alternatives and preserve form state across retries. `[Source]` `[External standard]`

## 19. Verification and test checklist

- Verify server-side rejection when the challenge token is missing, reused, or invalid. `[Inferred]`
- Verify form field values are preserved after a failed challenge attempt. `[Inferred]`
- Verify full keyboard navigation and accessible alternative (audio or non-cognitive fallback). `[External standard]`

## 20. Source examples and evidence

- Source page notes 13 screenshot examples of CAPTCHA implementations. `[Source]`

## 21. Related patterns

- [Structured Format](structuredformat.md): another constrained input pattern, though used for data formatting rather than bot defense. `[Inferred]`
- [Input Feedback](inputfeedback.md): clear inline feedback when challenge verification fails. `[Inferred]`

## 22. Open gaps and unknowns

- Specific implementations from the 13 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Captcha `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
