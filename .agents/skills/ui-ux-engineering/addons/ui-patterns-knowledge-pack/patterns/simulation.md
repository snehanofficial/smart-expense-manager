# Simulation

## 1. Pattern identity
- **Name:** Simulation `[Source]`
- **Also known as:** Computer simulation `[Source]`
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Feedback `[Source]`
- **Subcategory:** Timing `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Simulation `[Source]`
- **Source completeness:** complete (0 screenshots noted on source page) `[Source]`

## 2. Problem summary
Abstract explanations rarely convince users; giving people a safe, interactive way to see how inputs change outcomes lets them learn cause and effect firsthand. `[Source]`

## 3. When to use
- Use when you want users to explore and experiment in a safe, non-threatening sandbox without real-world risk. `[Source]`
- Use when demonstrating a clear, immediate link between cause and effect. `[Source]`
- Use when you want to educate or persuade subtly through firsthand discovery rather than lecturing. `[Source]`

## 4. When not to use
- Do not use an overly complex simulation when a simple static example or 2-sentence explanation answers the user's question faster. `[Inferred]`
- Do not present simulated projections as guaranteed real-world results without clearly stating underlying assumptions. `[Source]` `[Inferred]`

## 5. Solution overview
Build an interactive model where users can adjust inputs and immediately observe simulated outcomes. `[Source]` Use three complementary approaches depending on the goal: `[Source]`
- **Simulate cause and effect:** Let users tweak variables (sliders, toggles, scenarios) and watch results update in real time. `[Source]`
- **Simulate an environment:** Provide a safe practice space for role-playing, rehearsing new behaviors, or exploring unfamiliar situations without fear of mistakes. `[Source]`
- **Simulate context:** Show how an action plays out in the user's everyday life so abstract consequences feel concrete and personal. `[Source]`

## 6. Rationale and user psychology
Identified by BJ Fogg as a core persuasive technology strategy, simulations let users observe cause-and-effect relationships in real time. `[Source]` Because people can test behaviors they would hesitate to try in real life, simulations build understanding and confidence without preaching. `[Source]` Note that the rules and assumptions powering a simulation inherently carry persuasive weight. `[Source]`

## 7. Anatomy and visual structure
- **Interactive input controls:** Sliders, numeric inputs, toggles, or scenario presets that users can manipulate freely. `[Source]` `[Inferred]`
- **Live output display:** Chart, preview, score, or visual state that updates immediately as inputs change. `[Source]` `[Inferred]`
- **Assumptions / reset bar:** Clear disclosure of model assumptions and a one-click "Reset" button. `[Source]` `[Inferred]`

## 8. Interaction flow and state transitions
1. User enters a sandbox, calculator, or interactive preview with sensible starting values. `[Source]` `[Inferred]`
2. User adjusts one or more inputs to test a "what-if" scenario. `[Source]` `[Inferred]`
3. Output updates immediately, showing the simulated consequence. `[Source]`
4. User experiments freely or resets to baseline without permanent side effects. `[Source]` `[Inferred]`

## 9. Layout, spacing, and placement
- Place input controls and the live output side by side (or stacked closely) so the user sees the output react while adjusting an input. `[Inferred]`

## 10. Copy and microcopy guidelines
- Label simulated outputs clearly ("Estimated", "Preview", "Sandbox mode") and state key assumptions plainly so users do not mistake simulations for committed actions or guarantees. `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- On narrow screens, keep a compact summary of the live output pinned or visible above the input sliders so users do not have to scroll back and forth to see cause and effect. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure sliders and interactive controls support keyboard arrow keys and have accessible labels, and announce major output updates politely via ARIA live regions without overwhelming screen readers during continuous dragging. `[External standard]`

## 13. Edge cases and error handling
- Clamp or validate extreme input values gracefully and explain when a scenario exceeds the model's valid range. `[Inferred]`

## 14. Performance and loading behavior
- Compute lightweight simulations client-side for zero-latency feedback, or debounce server-side calculations cleanly with subtle loading indicators. `[Inferred]`

## 15. Analytics and instrumentation
- Track which input variables users experiment with most and whether interacting with the simulation increases informed conversions or reduces support questions. `[Inferred]`

## 16. Security and privacy considerations
- Keep sandbox data isolated from production accounts so experimentation never leaks or corrupts real user records. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Rigging simulation assumptions to show unrealistically rosy financial, health, or savings outcomes. `[Source]` `[Inferred]`
- Failing to distinguish "sandbox / simulation" mode from live, irreversible actions. `[Inferred]`

## 18. Implementation checklist
- [ ] Provide safe, reversible input controls paired with real-time visual or numeric output. `[Source]`
- [ ] Disclose model assumptions clearly and label results as simulated. `[Source]` `[Inferred]`
- [ ] Include a clear "Reset" control and keep sandbox state separate from live data. `[Inferred]`

## 19. Verification and testing criteria
- Verify inputs update outputs accurately across edge values and that keyboard/screen-reader users can operate all controls. `[External standard]` `[Inferred]`

## 20. Examples and industry usage
- Compound-interest and mortgage calculators, interactive product sandboxes, flight/driving simulators, and "preview your site" theme customizers. `[Inferred]`

## 21. Related patterns
- [Live Preview](livepreview.md)
- [Playthrough](playthrough.md)
- [Sample Data](sampledata.md)
- [Feedback Loops](feedback-loops.md)

## 22. Ethical considerations
Because simulation rules are built on designer assumptions, they hold significant persuasive power. `[Source]` Never bias the underlying math to exaggerate benefits or hide risks (for example, in loan, investment, or health calculators). `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Simulation (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- B. J. Fogg (2002), "Persuasive technology: using computers to change what we think and do", *Ubiquity*, Volume 2002, Issue December
- B. J. Fogg et al. (2007), *Motivating, Influencing, and Persuading Users*, Human-Computer Interaction Fundamentals, pp. 133-146: http://www.skateboardingalice.com/papers/2007_Fogg.pdf
- Learning Loop, *Simulation*: https://learningloop.io/plays/psychology/simulation
