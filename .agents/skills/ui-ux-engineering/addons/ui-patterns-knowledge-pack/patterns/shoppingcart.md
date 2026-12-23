# Shopping Cart

## 1. Pattern identity

- **Name**: Shopping Cart
- **Also known as**: Cart
- **Type**: UI Interaction Pattern
- **Category**: Miscellaneous
- **Subcategory**: Shopping
- **Canonical URL**: https://ui-patterns.com/patterns/ShoppingCart
- **Source completeness**: complete

## 2. Problem it addresses

Online shoppers need a familiar, physical-world metaphor for collecting, reviewing, and adjusting multiple items before committing to payment [Source].

## 3. Primary user goal

Collect desired products across browsing, adjust quantities or remove items freely, see total costs (including shipping and taxes), and proceed to checkout when ready [Source].

## 4. Underlying interaction model

Deferred-commitment staging container: users add items via "Add to cart" actions, inspect or modify the staged collection at any time via "Show cart", and transition to checkout/payment when ready [Source].

## 5. How the pattern works

1. Provide a visible "Add to cart" action wherever a purchasable product is displayed [Source].
2. Maintain a persistent "Show cart" link/control so users can inspect cart contents at any time [Source].
3. Inside the cart, allow users to add, remove, or change quantities of each item [Source].
4. Display item subtotals alongside shipping charges, VAT/taxes, and total cost [Source].
5. Offer clear paths at all times to either continue shopping or proceed to checkout (final order review and payment options) [Source].

## 6. When to use it

- Use when shoppers can buy multiple products or multiple quantities of a product [Source].
- Use when users may browse across sessions and return later to continue shopping or pay [Source].

## 7. When not to use it

- Do not use when selling only a single product or plan where buying multiple items at once makes no sense (such as single-account SaaS upgrades) [Source].

## 8. Conditions and prerequisites

- Persistent cart state (session/account-backed) and transparent calculation of subtotals, shipping, and taxes [Source, Inferred].

## 9. Common variations

- Dedicated cart page vs. slide-over mini-cart drawer [Inferred].
- Persistent header cart badge showing item count and quick access [Inferred].

## 10. Alternative patterns

- Direct "Buy now" / single-item checkout flow when only one product or plan can be purchased [Source, Inferred].
- [Pricing table](pricingtable.md) for subscription tier selection [Inferred].

## 11. Benefits

- Uses a universally understood supermarket metaphor that separates browsing/collecting from final payment commitment [Source].

## 12. Drawbacks and trade-offs

- Adds extra steps compared to one-click checkout for single-product sites [Source, Inferred].
- Cart abandonment rises when unexpected shipping costs, mandatory account creation, or unclear return policies appear late [Source].

## 13. User expectations

Users expect items to persist if they navigate away, clear quantity/remove controls, upfront shipping/tax visibility, and an easy path back to shopping [Source, Inferred].

## 14. Cognitive considerations

The physical cart metaphor reduces purchase anxiety because adding an item is reversible and non-binding until checkout [Source].

## 15. Relevant interaction states

- Empty cart (with clear link back to shop) [Inferred].
- Populated cart (updating quantities, removing items) [Source].
- Calculating shipping/taxes/coupons [Source, Inferred].
- Proceeding to checkout [Source].
- **Pending / recalculation:** Show non-blocking pending states during quantity updates, tax/shipping calculation, or inventory checks without wiping cart items on transient network error. `[Original recommendation]`

## 16. Accessibility considerations

- Announce cart additions, quantity updates, and removal confirmations via `aria-live` regions, and label quantity/remove buttons with the specific product name (e.g., "Remove Blue Mug from cart") [External standard].
- **Keyboard & focus:** Keep quantity steppers, remove buttons, and checkout CTAs keyboard-operable; when an item is removed from the DOM, move focus cleanly to the next item, undo banner, or empty-cart heading. `[External standard]`

## 17. Responsive considerations

- Keep checkout CTA, item quantity controls, and total cost clearly visible without horizontal scrolling on mobile [Inferred].

## 18. Content and information requirements

- Item title, thumbnail, unit price, quantity control, remove button, subtotal, shipping/VAT breakdown, total, "Continue shopping", and "Proceed to checkout" [Source].
- **Information architecture placement:** Maintain a persistent cart indicator/count in global header navigation linking to either a slide-over mini-cart or dedicated `/cart` review page before checkout. `[Original recommendation]`

## 19. Typical implementation concerns

- Persisting cart contents across guest-to-authenticated transitions and handling stock changes between cart addition and checkout [Inferred].
### Verification criteria
- Verify quantity updates, item removal (with undo or clear confirmation), subtotal/fee transparency, async stock/price validation errors, and keyboard-accessible controls with live-region total updates. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Forcing a cart flow on single-product or SaaS-upgrade sites [Source].
- Springing surprise shipping fees or forced registration only at the final checkout step [Source].
- Sneaking unrequested items or add-ons into the cart [Inferred].

## 21. Related patterns

- [Product page](productpage.md)
- [Coupon](coupon.md)
- [Pricing table](pricingtable.md)
- [Guest Access](guestaccess.md)

## 22. Ethical considerations

Never inject unrequested items or hidden fees into the cart, and diagnose real checkout friction (shipping, returns, account gates) rather than relying on artificial urgency cues [Source, Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/ShoppingCart
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. Learning Loop's behavioral design tools guide (learningloop.io).
  2. Persuasive Patterns reference (learningloop.io).
