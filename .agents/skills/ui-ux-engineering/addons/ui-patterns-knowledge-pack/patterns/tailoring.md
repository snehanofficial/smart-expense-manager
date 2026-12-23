# Tailoring

## 1. Pattern identity
- **Name:** Tailoring `[Source]`
- **Also known as:** Not stated in source.
- **Type:** Persuasive & Cognitive Concept `[Source]`
- **Category:** Feedback `[Source]`
- **Subcategory:** Timing `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/Tailoring `[Source]`
- **Source completeness:** incomplete (3 screenshots noted on source page; Usage and Discussion sections missing or empty in source) `[Source]`

## 2. Problem summary
Generic interfaces force users to filter through irrelevant content; adapting offerings and information to an individual's needs, abilities, and context makes systems simpler and more persuasive. `[Source]`

## 3. When to use
- Use when users have diverse goals, skill levels, or preferences and a one-size-fits-all experience creates noise. `[Inferred]`
- Use when recognizing returning users or their current context can surface more relevant content and build credibility. `[Source]`

## 4. When not to use
- Do not tailor content using sensitive personal inferences in ways that surprise or unsettle users. `[Inferred]`
- Do not hide core navigation or essential features so aggressively that users cannot find tools outside their predicted profile. `[Inferred]`

## 5. Solution overview
Adapt content, recommendations, and messaging in real time to match each user's needs, interests, personality, and situational context. `[Source]` Acknowledge returning visitors appropriately to strengthen credibility, and in collectivist or group-oriented contexts, consider surfacing group-harmony cues or peer opinions from similar users. `[Source]`

## 6. Rationale and user psychology
Tailored information changes attitudes and beliefs more effectively than generic messaging because it reduces cognitive clutter and increases personal relevance. `[Source]` People process persuasive messages either through a central route (deep cognitive evaluation) or a peripheral route (relying on heuristics like relevance and credibility), and tailoring supports both by making the interface feel built for the user. `[Source]`

## 7. Anatomy and visual structure
- **Context / profile signal:** User preferences, visit history, role, or current session intent. `[Source]` `[Inferred]`
- **Adaptive content slot:** Personalized recommendations, dynamic copy, or filtered feature set. `[Source]` `[Inferred]`
- **Preference control:** Visible link or setting allowing users to view or adjust what drives personalization. `[Inferred]`

## 8. Interaction flow and state transitions
1. User arrives or interacts, providing explicit preferences (onboarding) or implicit signals (browsing/usage history). `[Source]` `[Inferred]`
2. System adapts displayed content, defaults, or peer recommendations to fit the user's current context. `[Source]`
3. User engages with relevant items with less manual searching, and can refine preferences at any time. `[Inferred]`

## 9. Layout, spacing, and placement
- Surface tailored modules cleanly alongside stable global navigation so personalization helps without making the layout feel unpredictable. `[Inferred]`

## 10. Copy and microcopy guidelines
- Keep tailored greetings and recommendations natural and helpful (e.g., "Recommended for your workflow") rather than overly familiar or intrusive. `[Inferred]`

## 11. Responsive and mobile adaptation
- Prioritize the most contextually relevant tailored items at the top of mobile views, where screen real estate is scarce. `[Inferred]`

## 12. Accessibility and keyboard navigation
- Ensure dynamically personalized regions maintain predictable heading hierarchy and do not shift focus unexpectedly after page load. `[External standard]`

## 13. Edge cases and error handling
- Provide a graceful cold-start experience (sensible defaults or popular items) for new or signed-out users before personalization data exists. `[Inferred]`

## 14. Performance and loading behavior
- Cache user segment or preference lookups so tailored rendering does not noticeably delay Time to First Byte or Largest Contentful Paint. `[Inferred]`

## 15. Analytics and instrumentation
- Compare engagement, satisfaction, and conversion of tailored experiences against unpersonalized control groups, and monitor whether users override or reset tailored settings. `[Inferred]`

## 16. Security and privacy considerations
- Comply with consent and data-minimization standards when collecting behavioral data for tailoring, and clearly disclose how personalization works. `[Inferred]`

## 17. Anti-patterns and common mistakes
- Over-personalizing to the point where the interface feels creepy or locks users into a narrow filter bubble. `[Inferred]`
- Tailoring pricing or terms unfairly based on inferred user desperation or demographics. `[Inferred]`

## 18. Implementation checklist
- [ ] Identify key user attributes or contextual signals that genuinely improve relevance. `[Source]`
- [ ] Design a clean cold-start fallback for new or anonymous visitors. `[Inferred]`
- [ ] Give users transparent controls to adjust or turn off personalization. `[Inferred]`

## 19. Verification and testing criteria
- Test both cold-start and returning-user states to verify relevance and layout stability. `[Inferred]`
- Confirm personalization can be inspected or reset by the user. `[Inferred]`

## 20. Examples and industry usage
- Streaming homepages adapting to watch history, e-commerce "Picked for you" shelves, and role-based SaaS dashboards. `[Inferred]`

## 21. Related patterns
- [Personalization Form](personalizationform.md)
- [Pattern Recognition](pattern-recognition.md)
- [Kairos](kairos.md)
- [Social Proof](social-proof.md)

## 22. Ethical considerations
Tailoring can easily cross from helpful relevance into covert manipulation or discriminatory pricing. `[Inferred]` Never use personal data to target vulnerable users with predatory offers, and always give users meaningful control over their profile and tracking. `[Inferred]`

## 23. Original source references
- Canonical URL: https://ui-patterns.com/patterns/Tailoring (Anders Toxboe / Learning Loop ApS, CC BY-NC-SA 2.5 DK)
- Amanda Shiga, *Persuasion and Information Architecture*: http://www.nonlinearcreations.com/blog/index.php/2010/01/21/part-ii-persuasion-and-information-architecture-5-tips/
- Rilla Khaled et al., *A Qualitative Study of Culture and Persuasion in a Smoking Cessation Game*, Proceedings of the 3rd International Conference on Persuasive Technology
- B. J. Fogg (2003), *Persuasive Technology*, Morgan Kaufmann
- Learning Loop, *Tailoring*: https://learningloop.io/plays/psychology/tailoring
