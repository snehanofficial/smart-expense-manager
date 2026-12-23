# Rate Content

## 1. Pattern identity

- **Name:** Rate Content `[Source]`
- **Also known as:** None `[Source]`
- **Type:** UI Interaction Pattern `[Source]`
- **Category:** Getting input `[Source]`
- **Subcategory:** Community driven `[Source]`
- **Canonical URL:** https://ui-patterns.com/patterns/RateContent `[Source]`
- **Source completeness:** complete `[Source]`

## 2. Problem summary

Users want to evaluate and rate content items (products, media, reviews) so the community can collaboratively separate high-quality items from low-quality ones. `[Source]`

## 3. When to use

- Use when users face risk or uncertainty (spending time or money) and benefit from peer quality signals. `[Source]`
- Use on platforms with a large, active user base where enough ratings accumulate to produce meaningful averages. `[Source]`
- Use when quantitative scores paired with written reviews help future users make informed decisions. `[Source]`

## 4. When not to use

- Do not use in small or brand-new communities with too few users to generate representative ratings. `[Source]`
- Do not use without clarifying *what* is being rated (e.g., product quality vs seller trustworthiness vs price); ambiguous targets reduce review usefulness. `[Source]`

## 5. Solution mechanics

1. Provide a clear rating control (most commonly a 1-5 scale, where 1 is lowest and 5 is highest), limiting each user to one rating per item with optional review text. `[Source]`
2. Give immediate confirmation feedback when a user submits or updates their rating. `[Source]`
3. Display the aggregate average rating (and rating count) alongside qualitative user reviews so nuances are visible. `[Source]`
4. Surface top-rated items in curated lists and boost high-quality items in search and tag browsing. `[Source]`
5. Optionally recommend related items based on what other high-raters also liked, and let users rate the helpfulness of reviews ("Was this review helpful?"). `[Source]`

## 6. Rationale and user psychology

Ratings act as a risk-reduction mechanism for users deciding where to invest time or money, while encouraging community participation. `[Source]` Qualitative comments explain *why* an item was rated high or low, since one user's dealbreaker may be irrelevant to another. `[Source]`

## 7. Interaction states and lifecycle

- **Unrated:** Shows current average rating, total review count, and an interactive control to rate. `[Source]` `[Inferred]`
- **Hover / Focus Preview:** Highlights stars/score up to the hovered/focused value. `[Inferred]`
- **Rated / Submitted:** Records the user's score, updates/confirms submission, and allows editing or adding a written review. `[Source]` `[Inferred]`

## 8. Layout, hierarchy, and visual cues

- Display the aggregate score, visual star/bar summary, and total count prominently near the item title, and place detailed reviews lower on the page. `[Inferred]`
- If multiple dimensions matter (e.g., cleanliness, location, value), break ratings into clearly labeled sub-ratings. `[Source]`

## 9. Copy and microcopy guidance

- Label clearly what is being rated ("Rate this seller" vs "Rate this product"). `[Source]`
- Show exact numeric context alongside visual stars (for example, "4.3 out of 5 (128 reviews)"). `[External standard]` `[Inferred]`

## 10. Validation, feedback, and error recovery

- Confirm rating submission immediately ("Your rating has been saved") and let users update their rating later if allowed. `[Source]` `[Inferred]`

## 11. Keyboard and focus behavior

- Implement star ratings as a native radio group (`<fieldset>` + `<input type="radio">` 1 through 5) so Arrow keys step through ratings naturally and Screen Readers announce "3 of 5 stars". `[External standard]`
- **Focus management:** Implement star/scale ratings as a semantic radio group (`ArrowLeft`/`ArrowRight` to select, `Tab` to exit) with visible focus rings and clear score labels. `[External standard]`

## 12. Accessibility and WCAG 2.2 requirements

- **WCAG 2.2 SC 1.3.1 (Info and Relationships) & SC 4.1.2 (Name, Role, Value):** Never build star ratings out of clickable `<span>` or `<i>` icons without radio semantics and clear accessible labels ("1 star", "2 stars", etc.). `[External standard]`
- **WCAG 2.2 SC 1.4.1 (Use of Color):** Display numeric averages and review counts in text, not only colored stars. `[External standard]`

## 13. Touch, mobile, and responsive behavior

- Space rating stars/buttons generously (at least 24x24 CSS px, prefer 44x44 CSS px) so touch users do not accidentally tap 3 stars when aiming for 4. `[External standard]`

## 14. Performance and perceived latency

- Pre-compute or cache aggregate averages and review counts on write rather than running full-table `AVG()` aggregations on every read. `[Inferred]`

## 15. Security, privacy, and abuse considerations

- Defend against self-promotion, competitor review-bombing, and coordinated brigading by limiting one rating per user/verified purchase, rate-limiting activity, detecting suspicious spikes, or weighting trusted reviewers. `[Source]`

## 16. Edge cases and failure modes

- **Low sample size:** A single 5-star rating should not outrank an item with 4.9 stars across 500 reviews; use Bayesian/Wilson score smoothing for ranking. `[Inferred]`
- **Ambiguous rating target:** If users rate shipping delays on a product review, separate Seller vs Product ratings. `[Source]`

## 17. Anti-patterns and common mistakes

- Launching star ratings in a tiny community where most items have 0 or 1 ratings. `[Source]`
- Leaving the rating target ambiguous (seller vs product vs price). `[Source]`
- Using inaccessible icon `<div>`s instead of radio inputs. `[External standard]`

## 18. Implementation notes for agents

- Build the rating input as a styled radio group (`1..N`) with clear `<label>`s, store `{ userId, targetId, dimension, score, comment }`, and rank lists with sample-size-adjusted scoring + abuse rate limits. `[Source]` `[External standard]`

## 19. Verification and test checklist

- Verify keyboard Arrow keys select 1-5 stars and submit/save cleanly. `[External standard]`
- Verify one user cannot cast duplicate ratings for the same item. `[Source]`
- Verify confirmation feedback appears when a rating is recorded. `[Source]`
- Verify rating target (product vs seller) is explicitly labeled. `[Source]`

## 20. Source examples and evidence

- Source page notes 33 screenshot examples and cites Boxes and Arrows ("On a scale from 1-5") and [Vote To Promote](votetopromote.md). `[Source]`

## 21. Related patterns

- [Vote To Promote](votetopromote.md): promotes what is interesting/popular rather than scoring quality on a scale. `[Source]`
- [Flagging & Reporting](flagging-and-reporting.md): handles abusive or fake reviews/content. `[Inferred]`
- [Pay To Promote](pay-to-promote.md): paid visibility vs organic quality-based ranking. `[Inferred]`

## 22. Open gaps and unknowns

- Specific UIs from the 33 source screenshots are not transcribed in the raw text. `[Source]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/RateContent `[Source]`
- Author / Publisher: Anders Toxboe / Learning Loop ApS (`ui-patterns.com`) `[Source]`
- License: Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (CC BY-NC-SA 2.5 DK) `[Source]`
- Additional sources in raw JSON:
  - Alex Kirtland and Aaron Schiff, "On a scale from 1-5" at Boxes and Arrows (http://boxesandarrows.com/view/on-a-scale-of-1-to-5) `[Source]`
  - Anders Toxboe, "Vote To Promote design pattern" at ui-patterns.com (http://ui-patterns.com/patterns/VoteToPromote) `[Source]`
