# Coupon

## 1. Pattern identity

- **Name**: Coupon
- **Also known as**: None stated in source
- **Type**: UI Interaction Pattern
- **Category**: Miscellaneous
- **Subcategory**: Shopping
- **Canonical URL**: https://ui-patterns.com/patterns/Coupon
- **Source completeness**: complete

## 2. Problem it addresses

Merchants want to incentivize purchases, spotlight specific products, or track campaign attribution using redeemable promotional codes [Source].

## 3. Primary user goal

Enter a promotional code during checkout or cart review to receive an advertised discount, free shipping, or bonus item [Source].

## 4. Underlying interaction model

Code-validated incentive redemption: the user enters a merchant-issued promotional string into a dedicated coupon field, and the system validates eligibility and recalculates the order total transparently [Source].

## 5. How the pattern works

1. Provide a dedicated input field for entering a coupon or promotional code [Source].
2. Validate the entered code against merchant rules (discount type, minimum order size, eligible items, expiration) [Source].
3. Support common offer types: percentage discounts, fixed dollar-value discounts, free shipping (often with a minimum spend), or a free gift with qualifying purchase [Source].
4. Update the order summary immediately to show the applied discount and transparent final total [Source, Inferred].
5. Use distinct codes per campaign or channel so merchants can trace which promotion drove the order [Source].

## 6. When to use it

- Use to draw special attention to a product or service [Source].
- Use to give shoppers an incentive to complete a purchase [Source].
- Use to target specific audiences or channels (such as forum posts or print ads) and measure campaign attribution [Source].

## 7. When not to use it

- Do not place an overly prominent empty coupon field in checkout without considering whether it causes shoppers without a code to abandon checkout to search for one [Source, Inferred].

## 8. Conditions and prerequisites

- Server-side validation of coupon rules, expiration, usage limits, and transparent price recalculation [Source, Inferred].

## 9. Common variations

- Percentage-based discount code [Source].
- Fixed dollar-value discount code (often higher redemption than percentage offers) [Source].
- Free-shipping code (typically paired with a minimum order threshold) [Source].
- Free-gift promotional code [Source].
- Collapsible "Have a promo code?" disclosure link to avoid distracting shoppers who do not have one [Inferred].

## 10. Alternative patterns

- Automatic cart discounts or [Pricing table](pricingtable.md) promotional tiers when no manual code entry is needed [Inferred].

## 11. Benefits

- Motivates hesitant buyers to act before a perceived short-lived offer expires (leveraging [Loss Aversion](loss-aversion.md)) [Source].
- Enables precise campaign attribution and segmented discount rates via branched codes [Source].

## 12. Drawbacks and trade-offs

- Prominent coupon inputs can make shoppers without a code feel they are overpaying and leave checkout to hunt for discounts [Source].

## 13. User expectations

Users expect clear feedback on whether a code succeeded or why it failed (expired, minimum not met), plus an immediate breakdown of the new total [Inferred].

## 14. Cognitive considerations

Dollar-value coupons often feel more concrete than percentages because users perceive not using them as losing real money; time-limited offers trigger [Loss Aversion](loss-aversion.md) [Source].

## 15. Relevant interaction states

- Collapsed or empty input [Inferred].
- Validating code [Inferred].
- Applied (discount line item shown, remove option available) [Inferred].
- Invalid / ineligible (specific reason shown) [Inferred].
- **Pending / validation:** Indicate async promo-code validation clearly, prevent duplicate applies, and update order totals atomically once confirmed. `[Original recommendation]`

## 16. Accessibility considerations

- Label the coupon input and "Apply" button clearly, and announce discount updates or validation errors via an `aria-live` region [External standard].
- **Focus management:** When an expandable "Have a promo code?" toggle reveals the coupon input, move focus into the text field (or keep toggle state clear) and keep focus on an inline error if code validation fails. `[External standard]`

## 17. Responsive considerations

- Keep the coupon input and Apply button inline or cleanly stacked without cramped tap targets on mobile checkout screens [Inferred].

## 18. Content and information requirements

- Clear field label, apply/remove controls, discount line item, and transparent final price [Source, Inferred].

## 19. Typical implementation concerns

- Enforcing all eligibility, stacking, and expiration rules server-side; supporting case-insensitive and trimmed code entry [Inferred].
### Verification criteria
- Verify promo inputs do not dominate checkout above the primary CTA, preserve the entered code on invalid/expired error with clear reason text, prevent duplicate apply requests, and allow removing an applied code cleanly. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Hiding the final price or obscuring taxes/shipping until after coupon entry [Source].
- Giving a vague "Invalid code" message when a valid code simply requires a higher minimum spend [Inferred].

## 21. Related patterns

- [Shopping Cart](shoppingcart.md)
- [Product page](productpage.md)
- [Loss Aversion](loss-aversion.md)

## 22. Ethical considerations

Discounts and persuasive incentives must never hide or obscure the true final price; test placement honestly rather than using deceptive urgency [Source].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/Coupon
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "14 Ways to Use Offers, Coupons, Discounts and Deals to Drive Revenue and Customer Loyalty" at the Shopify blog.
  2. Tversky and Kahneman (1991), "Loss Aversion in Riskless Choice".
  3. Learning Loop's behavioral design workshop guide (learningloop.io).
