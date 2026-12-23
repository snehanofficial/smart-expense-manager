# Password Strength Meter

## 1. Pattern identity

- **Name:** Password Strength Meter `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Forms `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/PasswordStrengthMeter `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Applications need users to choose passwords strong enough to resist guessing and automated attacks while understanding what makes a password strong. `[Source]`

## 3. When to use

- Use during account registration or password change/reset flows where password quality affects account security. `[Source]`
- Use when users benefit from real-time guidance on password length and resistance to common/dictionary passwords. `[Source]`

## 4. When not to use

- Do not use on login/sign-in forms (never leak password policy hints or strength scoring during login). `[Inferred]`
- Do not use overly rigid composition rules (such as banning spaces or forcing periodic 90-day resets) that push users to write passwords on sticky notes. `[Source]` `[External standard]`

## 5. Solution mechanics

1. Measure password strength in real time as the user types, evaluating length and complexity/entropy criteria (and ideally checking against common/breached passwords). `[Source]`
2. Display a horizontal strength bar adjacent to the password field that fills proportionally to strength. `[Source]`
3. Pair the bar fill with clear semantic color and a text label (for example, Weak, Fair, Strong) so status never relies on color alone. `[Source]` `[External standard]`
4. Enforce a sensible minimum threshold without forcing needlessly complex character-substitution rules that hurt memorability. `[Source]`

## 6. Rationale and user psychology

Real-time strength feedback nudges users toward safer passwords and clarifies security expectations without trial-and-error form rejections. `[Source]` Visible security indicators also increase user confidence in the platform's security posture. `[Source]`

## 7. Interaction states and lifecycle

- **Empty:** Meter is neutral/unfilled; baseline length guidance is visible. `[Inferred]`
- **Typing (Weak / Fair / Strong):** Bar width, color, and text label update live as characters are entered. `[Source]` `[Inferred]`
- **Below minimum on submit:** Clear inline error explains what is missing (e.g., length or common-password match). `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Place the strength meter directly beneath or beside the password input so it is visible without scrolling. `[Source]`
- Use distinct bar segments or smooth width fill paired with a visible text label ("Weak", "Strong"). `[Source]` `[External standard]`

## 9. Copy and microcopy guidance

- Provide actionable, plain-English feedback (for example, "Use at least 12 characters" or "Avoid common words like 'password'") rather than cryptic rule checklists. `[Source]` `[Inferred]`
- Note that longer passphrases are often easier to remember and stronger than short passwords with forced symbol substitutions like `P@ssw0rd`. `[Source]` `[External standard]`

## 10. Validation, feedback, and error recovery

- Check against common/dictionary/breached password lists (ideally via privacy-preserving k-anonymity or server-side check) because simple client-side character-class rules miss weak substitutions like `P@ssw0rd`. `[Source]` `[Inferred]`
- Include a "Show/Hide password" toggle so users can verify typos without retyping. `[Inferred]`

## 11. Keyboard and focus behavior

- Keep the strength meter non-focusable (`div`/status text), and ensure any "Show password" toggle button is keyboard-reachable after the input. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.4.1 (Use of Color):** Never communicate password strength with red/green color alone; always pair color with bar length/segments and a visible text label. `[External standard]`
- **WCAG 2.2 SC 4.1.3 (Status Messages):** Link requirements via `aria-describedby` and announce strength level changes politely (debounced) via `aria-live="polite"`. `[External standard]`
- **WCAG 2.2 SC 3.3.8 (Accessible Authentication):** Support password managers and pasting into password fields; never block paste. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Ensure the password field, show/hide toggle, and meter stack cleanly on narrow screens with adequate touch targets (at least 24x24 CSS px). `[External standard]`

## 14. Performance and perceived latency

- Run basic length/entropy scoring (e.g., `zxcvbn`-style) synchronously or in a worker; debounce any async dictionary/breach API checks. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Never log or transmit raw passwords in analytics or plaintext strength-check endpoints; use k-anonymity hash prefixes if checking external breach databases. `[Inferred]`
- Always enforce minimum password rules on the server as well as the client. `[Inferred]`
- Avoid arbitrary maximum length limits (allow at least 64+ characters for passphrases and password-manager-generated strings). `[External standard]`

## 16. Edge cases and failure modes

- **Password managers:** Must allow pasting and autofill, and update the meter immediately when a password is pasted or autofilled. `[External standard]`
- **Unicode / spaces:** Allow spaces and Unicode characters so passphrases work naturally. `[External standard]`

## 17. Anti-patterns and common mistakes

- Blocking paste in password fields. `[External standard]`
- Relying solely on color (red vs green) with no text label or bar width change. `[External standard]`
- Showing a strength meter on the sign-in form. `[Inferred]`
- Encouraging predictable substitutions (`P@ssw0rd`) by scoring character-class checkboxes instead of actual entropy/dictionary resistance. `[Source]`

## 18. Implementation notes for agents

- Pair `<input type="password" autocomplete="new-password">` with a live strength bar (`role="progressbar"` or status text) and `aria-describedby` guidance. `[External standard]`
- Prefer entropy/dictionary-aware scoring + length guidance over rigid "1 uppercase, 1 symbol" rules. `[Source]` `[External standard]`

## 19. Verification and test checklist

- Verify strength updates on typing, pasting, and autofill. `[Inferred]`
- Verify strength is communicated via text + bar fill, not color alone. `[External standard]`
- Verify paste is permitted and long passphrases (64+ chars) are accepted. `[External standard]`
- Verify server-side validation enforces the same minimum standard. `[Inferred]`

## 20. Source examples and evidence

- Source page notes 5 screenshot examples and discusses client-side rules vs dictionary attacks and memorability trade-offs. `[Source]`

## 21. Related patterns

- [Input Feedback](inputfeedback.md): communicates validation state clearly during form entry. `[Inferred]`
- [Inline Help Box](inlinehelpbox.md): explains password guidelines in context without cluttering the field. `[Inferred]`

## 22. Open gaps and unknowns

- Specific UI designs from the 5 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/PasswordStrengthMeter `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON: None listed. `[Source]`
