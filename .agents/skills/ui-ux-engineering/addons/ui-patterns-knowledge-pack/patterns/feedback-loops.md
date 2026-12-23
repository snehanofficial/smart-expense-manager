# Feedback Loops

## 1. Pattern identity
- **Name:** Feedback Loops `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Feedback `[Source]`
- **Subcategory:** Timing `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Feedback-loops `[Source]`
- **Source completeness:** complete (1 screenshot noted on source page) `[Source]`

## 2. Problem summary
People adjust their behavior effectively only when they receive clear, timely information showing how their actions affect outcomes toward a goal. `[Source]`

## 3. When to use
- Use when you want users to react and self-correct immediately based on the results of their previous actions. `[Source]`
- Use in habit-building, learning, health, productivity, or interactive analytics tools where continuous progress tracking guides better decisions. `[Source]` `[Inferred]`

## 4. When not to use
- Do not surface raw, noisy metrics without context or clear next steps; data without meaning does not guide behavior. `[Source]`
- Do not rely solely on amplifying positive feedback loops without stabilizing limits if runaway behavior could harm the user or system. `[Source]`

## 5. Solution overview
Design interactive systems that measure user actions and reflect outcomes back in real time using clear numbers and visual indicators. `[Source]` Structure every feedback loop around four stages (Thomas Goetz): `[Source]`
1. **Evidence:** Measure and record the behavior accurately. `[Source]`
2. **Relevance:** Present the data in an emotionally resonant, meaningful context rather than raw numbers. `[Source]`
3. **Consequence:** Connect the feedback to a larger goal and illuminate concrete paths forward. `[Source]`
4. **Action:** Give the user an immediate opportunity to recalibrate and act, closing the loop. `[Source]`

Balance **positive feedback loops** (which amplify change) with **negative feedback loops** (which stabilize behavior around a healthy equilibrium and prevent runaway extremes). `[Source]`

## 6. Rationale and user psychology
In systems thinking (Jay W. Forrester) and behavioral self-regulation (Carver & Scheier), actions produce outputs that loop back as inputs to shape future behavior. `[Source]` People cannot improve what they cannot see; translating behavior into clear, emotionally meaningful feedback closes the gap between intention and action. `[Source]`

## 7. Anatomy and visual structure
- **Measurement indicator:** Numeric counter, chart, gauge, or status bar showing current state. `[Source]` `[Inferred]`
- **Contextual benchmark:** Target line, comparison range, or color/status cue showing whether progress is on track. `[Source]` `[Inferred]`
- **Next-step action:** Clear control or recommendation enabling immediate adjustment. `[Source]`

## 8. Interaction flow and state transitions
1. User performs an action (logs a workout, edits a setting, submits a query). `[Source]` `[Inferred]`
2. System captures the event (Evidence) and translates it into a meaningful visual or numeric summary (Relevance). `[Source]`
3. Interface highlights what the result means for the user's goal (Consequence) and presents a direct way to adjust (Action). `[Source]`
4. User's next action feeds back into step 1. `[Source]`

## 9. Layout, spacing, and placement
- Place real-time feedback directly adjacent to the control or input that produced it so cause and effect feel immediate. `[Inferred]`

## 10. Copy and microcopy guidelines
- Translate raw metrics into plain-language takeaways (e.g., "You are 20% ahead of your weekly target" instead of an unexplained number). `[Source]` `[Inferred]`

## 11. Responsive and mobile adaptation
- Simplify multi-series charts into compact progress rings, sparklines, or single-metric cards on mobile screens while keeping the next action visible. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Pair visual gauges and color-coded status indicators with text summaries and ARIA live updates (`aria-live="polite"`) so screen-reader users perceive feedback changes. `[External standard]`

## 13. Edge cases and error handling
- Handle missing, delayed, or anomalous measurements gracefully without penalizing users or showing misleading spikes. `[Inferred]`

## 14. Performance and loading behavior
- Aim for near-instant feedback on direct user actions; if calculation takes time, show an immediate optimistic or loading state. `[Inferred]`

## 15. Analytics and instrumentation
- Track how quickly users adjust behavior after viewing feedback and whether long-term retention or goal attainment improves. `[Inferred]`

## 16. Security and privacy considerations
- Protect personal behavioral logs (health, finance, productivity) with appropriate access controls and avoid exposing sensitive metrics in public leaderboards by default. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Showing vanity metrics with no clear consequence or actionable next step. `[Source]` `[Inferred]`
- Using harsh, punitive negative feedback that discourages users and causes them to abandon the system. `[Inferred]`
- Leaving positive feedback loops unchecked so users burn out or game the metric. `[Source]` `[Inferred]`

## 18. Implementation checklist
- [ ] Capture and store the relevant user behavior accurately (Evidence). `[Source]`
- [ ] Present feedback visually and contextually rather than as raw numbers (Relevance). `[Source]`
- [ ] Tie feedback to the user's goal and next available actions (Consequence & Action). `[Source]`
- [ ] Include stabilizing limits so positive loops do not drive unhealthy extremes. `[Source]`

## 19. Verification and testing criteria
- Verify users can explain what the feedback means and what action to take next within seconds of seeing it. `[Source]` `[Inferred]`
- Confirm screen readers announce dynamic feedback updates cleanly. `[External standard]`

## 20. Examples and industry usage
- Roadside speed-feedback signs, fitness trackers showing daily step rings, and password strength meters updating live as a user types. `[Source]` `[Inferred]`

## 21. Related patterns
- [Self-Monitoring](self-monitoring.md)
- [Input Feedback](inputfeedback.md)
- [Fixed Rewards](fixed-rewards.md)
- [Simulation](simulation.md)
- [Usage Meter](usagemeter.md)

## 22. Ethical considerations
Feedback loops are powerful behavioral regulators. `[Source]` Design loops around goals the user genuinely chose rather than optimizing purely for compulsive engagement or addictive screen time. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Feedback-loops (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- William Lidwell et al., *Universal Principles of Design*, Rockport Publishers, 2003
- Thomas Goetz (2011), *Harnessing the power of feedback loops*, Wired: http://www.wired.com/magazine/2011/06/ff_feedbackloop/all/
- J. W. Forrester (1961), *Industrial dynamics*, Cambridge, Mass.: M.I.T. Press
- Carver & Scheier (1998), *On the self-regulation of behavior*, New York: Cambridge University Press
- Learning Loop, *Feedback Loops*: https://learningloop.io/plays/psychology/feedback-loops
