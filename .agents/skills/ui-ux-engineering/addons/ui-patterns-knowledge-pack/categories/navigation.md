# Navigation

- **Type:** UI Interaction Patterns
- **Total patterns:** 26
- **Canonical category URL:** https://ui-patterns.com/patterns/navigation
- **Author / Publisher:** Anders Toxboe / Learning Loop ApS (`© 2007-2026 Learning Loop ApS`)
- **License:** Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (`CC BY-NC-SA 2.5 DK`) — https://creativecommons.org/licenses/by-nc-sa/2.5/dk/
- **Attribution & Adaptation Note:** Synthesized from UI-Patterns.com taxonomy and pattern cues (`https://ui-patterns.com/patterns/navigation`); structured into decision guidance and cross-checked for agent use.

## When This Category Is Relevant

Use patterns in **Navigation** to help users understand where they are, move across site or app hierarchies, switch between views, and browse large content collections. This category covers:

- **Top-level and local view switching:** flat section tabs and in-container module tabs.
- **Hierarchical wayfinding and shortcuts:** breadcrumbs, home links, shortcut dropdowns, footers, modals, and notifications.
- **Menu structures:** horizontal dropdowns, vertical dropdowns, and expandable accordion menus.
- **Content browsing and organization:** lists, cards, carousels, thumbnails, tags, categories, archives, calendars, pagination, infinite scroll, progressive disclosure, and personal curation.
- **Touch refresh gestures:** pull-to-refresh for live feeds and inboxes.

## Subcategory Breakdown

| Subcategory | Patterns | Focus |
|---|---:|---|
| Tabs | 2 | Flat top-level switching and in-page container view switching |
| Jumping in hierarchy | 6 | Wayfinding, ancestor navigation, shortcuts, overlays, and alerts |
| Menus | 3 | Hierarchical navigation menus across horizontal and vertical layouts |
| Content | 14 | Browsing, chunking, categorizing, and curating collections of items |
| Gestures | 1 | Touch-based manual refresh for reverse-chronological feeds |

## Pattern-Selection Decision Guidance

### Tabs and Menus
- **Navigation Tabs vs. Module Tabs:** Use [Navigation Tabs](../patterns/navigationtabs.md) for persistent, top-level site sections that change the primary page context. Use [Module Tabs](../patterns/moduletabs.md) to switch between 2 to 9 related sub-views inside a single panel without reloading the page.
- **Horizontal Dropdown Menu vs. Vertical Dropdown Menu vs. Accordion Menu:** Use [Horizontal Dropdown Menu](../patterns/horizontaldropdownmenu.md) for wide headers with shallow (1 to 2 level) hierarchies. Use [Vertical Dropdown Menu](../patterns/verticaldropdownmenu.md) when section labels are long or numerous in a sidebar. Use [Accordion Menu](../patterns/accordionmenu.md) when users need to keep multiple parent sections open or compare subsections inside a vertical rail (and on mobile drawers).

### Hierarchical Wayfinding
- **Breadcrumbs vs. Home Link vs. Fat Footer vs. Shortcut Dropdown:** Always include [Home Link](../patterns/homelink.md) (typically on the site logo) as a universal anchor. Add [Breadcrumbs](../patterns/breadcrumbs.md) for deep hierarchies (3+ levels) where users land directly on leaf pages. Use [Shortcut Dropdown](../patterns/shortcutdropdown.md) for high-frequency destinations, and [Fat Footer](../patterns/fatfooter.md) to catch users who reach the bottom of a page.
- **Modal vs. Notifications:** Use [Modal](../patterns/modal-windows.md) sparingly when an action requires focused completion or explicit confirmation before returning to the underlying page. Use [Notifications](../patterns/notifications.md) for asynchronous, time-sensitive updates that should not block the user's current workflow.

### Browsing Large Content Sets
- **Pagination vs. Continuous Scrolling:** Use [Pagination](../patterns/pagination.md) when users compare items, need to return to a specific page, or expect to reach a footer. Use [Continuous Scrolling](../patterns/continuousscrolling.md) for discovery feeds where users consume items sequentially without needing an exact location.
- **Cards vs. Article List vs. Carousel:** Use [Cards](../patterns/cards.md) for heterogeneous items with mixed media and actions. Use [Article List](../patterns/articlelist.md) for scannable text-first editorial feeds. Use [Carousel](../patterns/carousel.md) only for space-constrained visual browsing where hiding off-screen items is acceptable.
- **Categorization vs. Tagging vs. Tag Cloud:** Use [Categorization](../patterns/categorization.md) for mutually exclusive or primary editorial buckets. Use [Tagging](../patterns/tag.md) for cross-cutting, multi-topic labels. Use [Tag Cloud](../patterns/tagcloud.md) only when relative topic frequency or popularity is itself meaningful to scan.

### Common Combinations
- **Deep content portal:** [Navigation Tabs](../patterns/navigationtabs.md) + [Breadcrumbs](../patterns/breadcrumbs.md) + [Categorization](../patterns/categorization.md) + [Pagination](../patterns/pagination.md) + [Fat Footer](../patterns/fatfooter.md)
- **Media or product catalog:** [Cards](../patterns/cards.md) + [Thumbnail](../patterns/thumbnail.md) + [Adaptable View](../patterns/adaptableview.md) + [Favorites](../patterns/favorites.md)
- **Mobile feed app:** [Pull to refresh](../patterns/pull-to-refresh.md) + [Continuous Scrolling](../patterns/continuousscrolling.md) + [Notifications](../patterns/notifications.md)

## Complete Pattern Reference

| Pattern | Subcategory | Selection Cue |
|---|---|---|
| [Module Tabs](../patterns/moduletabs.md) | Tabs | Switch between 2 to 9 related views inside a single container without page reloads. |
| [Navigation Tabs](../patterns/navigationtabs.md) | Tabs | Navigate flat, top-level site sections with a clear active-location indicator. |
| [Breadcrumbs](../patterns/breadcrumbs.md) | Jumping in hierarchy | Show current depth in a hierarchy and link directly to ancestor pages. |
| [Fat Footer](../patterns/fatfooter.md) | Jumping in hierarchy | Provide structured links to key sections and utilities at the bottom of a page. |
| [Home Link](../patterns/homelink.md) | Jumping in hierarchy | Offer a reliable, familiar anchor back to the main starting page. |
| [Modal](../patterns/modal-windows.md) | Jumping in hierarchy | Interrupt the page for a focused task or confirmation that must resolve before continuing. |
| [Notifications](../patterns/notifications.md) | Jumping in hierarchy | Surface time-sensitive updates and alerts without forcing immediate context switches. |
| [Shortcut Dropdown](../patterns/shortcutdropdown.md) | Jumping in hierarchy | Jump directly to high-frequency pages or tools without traversing the full hierarchy. |
| [Accordion Menu](../patterns/accordionmenu.md) | Menus | Expand and collapse nested subsections inline within a vertical navigation rail. |
| [Horizontal Dropdown Menu](../patterns/horizontaldropdownmenu.md) | Menus | Reveal shallow second-level links from a top horizontal navigation bar. |
| [Vertical Dropdown Menu](../patterns/verticaldropdownmenu.md) | Menus | Browse multi-level sections from a compact vertical sidebar using flyout menus. |
| [Adaptable View](../patterns/adaptableview.md) | Content | Let users switch layout density or presentation (such as grid vs. list view) on demand. |
| [Archive](../patterns/archive.md) | Content | Browse large historical collections organized chronologically by year or month. |
| [Article List](../patterns/articlelist.md) | Content | Present scannable editorial headlines, summaries, and metadata for story discovery. |
| [Cards](../patterns/cards.md) | Content | Group heterogeneous media, text, and actions into distinct, scannable containers. |
| [Carousel](../patterns/carousel.md) | Content | Cycle through visual items horizontally when space cannot show all items at once. |
| [Categorization](../patterns/categorization.md) | Content | Organize content into clear, broad editorial groups for browsing. |
| [Continuous Scrolling](../patterns/continuousscrolling.md) | Content | Load ordered feed items automatically as the user scrolls without page breaks. |
| [Event Calendar](../patterns/eventcalendar.md) | Content | Display time-bound events on a date grid for schedule-based discovery. |
| [Favorites](../patterns/favorites.md) | Content | Let users bookmark or save specific items for later reference or curation. |
| [Pagination](../patterns/pagination.md) | Content | Split large ordered datasets into numbered pages with predictable boundaries. |
| [Progressive Disclosure](../patterns/progressivedisclosure.md) | Content | Keep primary views uncluttered by revealing secondary details or options on demand. |
| [Tag Cloud](../patterns/tagcloud.md) | Content | Visualize topic tags scaled by popularity or item count for quick scanning. |
| [Tagging](../patterns/tag.md) | Content | Label items with cross-cutting keywords for non-hierarchical discovery. |
| [Thumbnail](../patterns/thumbnail.md) | Content | Preview images, videos, or documents using lightweight reduced-size visuals. |
| [Pull to refresh](../patterns/pull-to-refresh.md) | Gestures | Let touch users manually fetch new feed or inbox items with a downward pull gesture. |

## Cross-Cutting Notes

### Accessibility
- **Landmark and ARIA semantics:** Wrap primary [Navigation Tabs](../patterns/navigationtabs.md) in `<nav>` with `aria-current="page"`, and use `role="tablist"` / `role="tab"` / `role="tabpanel"` with arrow-key navigation for [Module Tabs](../patterns/moduletabs.md).
- **Hover-free menus and focus trapping:** [Horizontal Dropdown Menu](../patterns/horizontaldropdownmenu.md) and [Vertical Dropdown Menu](../patterns/verticaldropdownmenu.md) must open on click or Enter/Space (not hover alone) and close on Escape. [Modal](../patterns/modal-windows.md) dialogs must trap focus and restore it to the trigger element on close.
- **Accessible refresh alternatives:** Pair [Pull to refresh](../patterns/pull-to-refresh.md) with a visible Refresh button or automatic update mechanism for keyboard and switch users.
- **Continuous scrolling traps:** Ensure [Continuous Scrolling](../patterns/continuousscrolling.md) does not prevent keyboard users from reaching footer links; consider a "Load more" button alternative.

### Responsive Behavior
- **Menu collapse:** Transform [Horizontal Dropdown Menu](../patterns/horizontaldropdownmenu.md) and [Vertical Dropdown Menu](../patterns/verticaldropdownmenu.md) into an [Accordion Menu](../patterns/accordionmenu.md) inside a responsive drawer on small viewports.
- **Touch carousels and tables:** Support swipe gestures and visible next/previous buttons on [Carousel](../patterns/carousel.md) controls, and allow [Cards](../patterns/cards.md) to reflow from multi-column grids to single-column stacks.

### Anti-Patterns to Avoid
- **Carousel-as-hero-dump:** Hiding critical promotions or primary navigation inside an auto-advancing [Carousel](../patterns/carousel.md) that users ignore.
- **Infinite scroll with a footer:** Combining [Continuous Scrolling](../patterns/continuousscrolling.md) with a [Fat Footer](../patterns/fatfooter.md) that users can never reach because new items keep pushing it down.
- **Modal abuse:** Opening a [Modal](../patterns/modal-windows.md) for routine confirmations or non-blocking alerts that belong in [Notifications](../patterns/notifications.md) or [Progressive Disclosure](../patterns/progressivedisclosure.md).
