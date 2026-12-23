# Product page

## 1. Pattern identity

- **Name**: Product page
- **Also known as**: None stated in source
- **Type**: UI Interaction Pattern
- **Category**: Miscellaneous
- **Subcategory**: Shopping
- **Canonical URL**: https://ui-patterns.com/patterns/ProductPage
- **Source completeness**: complete

## 2. Problem it addresses

Users need comprehensive, well-organized details about a specific product to decide whether to buy it or to find support information [Source].

## 3. Primary user goal

Evaluate a product's appearance, price, variants, availability, and trustworthiness, and either purchase/add it to cart or save it [Source].

## 4. Underlying interaction model

Chunked product showcase and purchase hub: essential purchase elements (title, primary image, price, primary CTA) sit prominently above supporting details (variants, specs, reviews, trust signals, and related items) [Source].

## 5. How the pattern works

1. Always include the four core elements prominently: product title, main image, price, and primary purchase button ("Add to cart", "Place order", or "Buy") [Source].
2. Group secondary details into scannable chunks as relevant: sale price, detail photos/video, [Image Zoom](imagezoom.md), variants (size, color with variant images), stock availability, delivery time, quantity selector, wishlist/favorite, short/long descriptions, specs, SKU, labels, special offers, and support contact [Source].
3. Reinforce trust with recognizable payment/security badges, guarantees, and user reviews [Source].
4. Surface related products ("also bought" or same-category items) to aid discovery [Source].
5. Keep critical answers easy to find without hiding them behind convoluted navigation [Source].

## 6. When to use it

- Use on e-commerce stores, brand/manufacturer sites, and product comparison sites to present detailed information about a purchasable item [Source].

## 7. When not to use it

- Do not use for comparing subscription tiers of a single SaaS product; use a [Pricing table](pricingtable.md) instead [Inferred].

## 8. Conditions and prerequisites

- Accurate product metadata (price, stock, variants, SKU, delivery estimates) and high-quality imagery [Source].

## 9. Common variations

- Physical retail product page with size/color swatches, gallery, and shipping info [Source].
- Digital/customizable product page with a "Customize" flow [Source].

## 10. Alternative patterns

- [Pricing table](pricingtable.md) for subscription plan comparison [Inferred].
- [Cards](cards.md) for compact product summaries in category listings [Inferred].

## 11. Benefits

- Answers buyer questions without a live salesperson, builds trust, and converts visitors into buyers [Source].

## 12. Drawbacks and trade-offs

- Cramming too many secondary elements above the fold obscures the core title, image, price, and buy action [Inferred].

## 13. User expectations

Users expect clear pricing, accurate stock/delivery visibility, multi-angle photos (with zoom), honest reviews, and an unmistakable Add to Cart button [Source, Inferred].

## 14. Cognitive considerations

Chunking related information reduces cognitive overload and lets shoppers scan key purchase criteria before reading deep specifications [Source].

## 15. Relevant interaction states

- Default product view [Source].
- Variant selected (updates image, price, stock) [Source, Inferred].
- Out of stock / low stock [Source, Inferred].
- Added to cart / wishlisted feedback [Source, Inferred].

## 16. Accessibility considerations

- Provide `alt` text for product and variant images, accessible labels for variant selectors (color/size), and `aria-live` feedback when adding to cart or updating price/stock [External standard].
- **Keyboard & focus:** Make variant selectors (radio group or buttons), gallery thumbnails, and Add-to-Cart operable via keyboard (`Tab`, Arrow keys for radios, `Enter`/`Space`), keeping focus stable when variant availability updates. `[External standard]`

## 17. Responsive considerations

- Stack image gallery above product title, price, variant selectors, and buy button on mobile; keep the primary CTA easy to reach [Inferred].

## 18. Content and information requirements

- Core: product title, main image, price, primary CTA [Source].
- Supporting: variant options, stock/delivery info, descriptions, specs, reviews, trust badges, support contact, and related products [Source].

## 19. Typical implementation concerns

- Synchronizing variant selection with URL state, stock availability, and gallery imagery [Inferred].
### Verification criteria
- Verify variant selectors (size/color) use accessible labels/states, out-of-stock states are communicated clearly, gallery/zoom controls work via keyboard, and add-to-cart validates selection and announces feedback without blocking navigation. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- Playing hide-and-seek with essential info like shipping cost, delivery time, or return policy [Source].
- Using low-resolution photos or expert endorsements that read like paid sales pitches [Source].

## 21. Related patterns

- [Shopping Cart](shoppingcart.md)
- [Image Zoom](imagezoom.md)
- [Gallery](gallery.md)
- [Favorites](favorites.md)
- [Testimonials](testimonials.md)
- [Pricing table](pricingtable.md)

## 22. Ethical considerations

Keep pricing, stock scarcity labels ("Only a few left"), and user reviews truthful; never fabricate scarcity or hide mandatory fees [Source, Inferred].

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/ProductPage
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "Product Page" design pattern by Martin van Welie (welie.com).
  2. "10 tips on 'product page' design in time for Christmas" (econsultancy.com).
  3. "Design for trust" by Anders Toxboe (ui-patterns.com).
  4. "What people see before they buy" (cxpartners.co.uk).
