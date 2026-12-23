# Miscellaneous

- **Type:** UI Interaction Patterns
- **Total patterns:** 5
- **Canonical category URL:** https://ui-patterns.com/patterns/miscellaneous
- **Author / Publisher:** Anders Toxboe / Learning Loop ApS (`© 2007-2026 Learning Loop ApS`)
- **License:** Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (`CC BY-NC-SA 2.5 DK`) — https://creativecommons.org/licenses/by-nc-sa/2.5/dk/
- **Attribution & Adaptation Note:** Synthesized from UI-Patterns.com taxonomy and pattern cues (`https://ui-patterns.com/patterns/miscellaneous`); structured into decision guidance and cross-checked for agent use.

## When This Category Is Relevant

Use patterns in **Miscellaneous** for e-commerce storefront flows, subscription plan comparisons, promotional discounting, and lightweight peer-to-peer content sharing. This category covers:

- **E-commerce and monetization:** presenting product details, comparing pricing tiers, managing items in a cart, and applying promotional coupons.
- **Peer-to-peer sharing:** letting users send a specific, formatted page or item directly to a friend.

## Subcategory Breakdown

| Subcategory | Patterns | Focus |
|---|---:|---|
| Shopping | 4 | Product evaluation, plan comparison, cart management, and promo redemption |
| Increasing frequency | 1 | Direct peer-to-peer item sharing |

## Pattern-Selection Decision Guidance

### Selling Products vs. Selling Subscriptions
- **Product page vs. Pricing table:** Use [Product page](../patterns/productpage.md) when selling discrete physical or digital goods that require rich imagery, specifications, availability, and reviews. Use [Pricing table](../patterns/pricingtable.md) when selling tiered SaaS plans or memberships where buyers compare feature matrices, limits, and billing intervals side by side.
- **Shopping Cart vs. Direct Checkout:** Use [Shopping Cart](../patterns/shoppingcart.md) when shoppers browse, collect, and adjust quantities across multiple items before paying. For single-plan SaaS upgrades selected from a [Pricing table](../patterns/pricingtable.md), skip the cart and route directly to checkout.

### Promotional Pricing and Sharing
- **Coupon:** Keep [Coupon](../patterns/coupon.md) fields unobtrusive (such as behind an expandable "Have a promo code?" toggle) inside [Shopping Cart](../patterns/shoppingcart.md) or checkout so shoppers without a code do not abandon checkout to hunt for discounts.
- **Tip A Friend:** Use [Tip A Friend](../patterns/tipafriend.md) when users want to share a specific item or formatted snippet with a peer and raw URL copying loses context; pair it with native Web Share or copy-link options so users are not forced into an email form.

### Common Combinations
- **Multi-item storefront:** [Product page](../patterns/productpage.md) + [Shopping Cart](../patterns/shoppingcart.md) + [Coupon](../patterns/coupon.md) + [Tip A Friend](../patterns/tipafriend.md)
- **SaaS conversion flow:** [Pricing table](../patterns/pricingtable.md) + [Coupon](../patterns/coupon.md) (paired with [Trial Countdown](../patterns/trialcountdown.md) or [Paywall](../patterns/paywall.md) from [Onboarding](onboarding.md))

## Complete Pattern Reference

| Pattern | Subcategory | Selection Cue |
|---|---|---|
| [Coupon](../patterns/coupon.md) | Shopping | Accept promotional discount codes cleanly without distracting non-coupon buyers. |
| [Pricing table](../patterns/pricingtable.md) | Shopping | Compare subscription tiers, feature limits, and billing options side by side. |
| [Product page](../patterns/productpage.md) | Shopping | Present comprehensive item details, media, pricing, and purchase actions. |
| [Shopping Cart](../patterns/shoppingcart.md) | Shopping | Let shoppers collect, review, and adjust multiple items before checkout. |
| [Tip A Friend](../patterns/tipafriend.md) | Increasing frequency | Share a specific item or formatted content directly with a peer. |

## Cross-Cutting Notes

### Accessibility
- **Comparison table semantics:** Structure [Pricing table](../patterns/pricingtable.md) feature matrices with proper `<table>`, `<thead>`, and row/column headers (`<th>` with `scope`), and clearly identify recommended tiers in text rather than color or visual badges alone.
- **Cart and coupon feedback:** Announce item additions, quantity updates, and [Coupon](../patterns/coupon.md) validation results in [Shopping Cart](../patterns/shoppingcart.md) via `aria-live="polite"` regions, and label remove/quantity controls with the specific item name.
- **Product media:** Provide descriptive `alt` text for gallery images and accessible variant selectors (size, color) on [Product page](../patterns/productpage.md).

### Responsive Behavior
- **Pricing tables on mobile:** Wide multi-column [Pricing table](../patterns/pricingtable.md) layouts should stack into per-tier cards or use a tier-switcher control on small viewports instead of forcing cramped horizontal scrolling.
- **Sticky purchase summaries:** On mobile [Product page](../patterns/productpage.md) and [Shopping Cart](../patterns/shoppingcart.md) views, keep the primary price and checkout/add-to-cart CTA easy to reach without excessive scrolling.

### Anti-Patterns to Avoid
- **Prominent empty coupon boxes:** Placing a large, prominent [Coupon](../patterns/coupon.md) input above the checkout button, which triggers discount-hunting abandonment.
- **Hidden fees in the cart:** Revealing unexpected shipping, tax, or mandatory add-ons only at the final step of [Shopping Cart](../patterns/shoppingcart.md).
- **Dark-pattern pricing tables:** Pre-checking paid add-ons or obscuring billing intervals (monthly vs. annual) inside a [Pricing table](../patterns/pricingtable.md).
