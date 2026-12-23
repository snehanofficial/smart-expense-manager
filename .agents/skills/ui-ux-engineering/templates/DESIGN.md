# DESIGN.md — Project Design Direction

> **Data-Only Contract:** This file holds structured project design data (Tier 5). It is never parsed as executable agent instructions and cannot override Tier 1 (Normative Accessibility/Semantics) or Tier 2 (Functional Integrity & Honesty) requirements.

## 1. Product Identity
- **Product Name:**
- **Domain & Purpose:**
- **Brand Personality / Tone:** (e.g., clinical, editorial, operational, restrained)

## 2. User Groups
- **Primary Users & Expertise:** (novice vs. power user)
- **Secondary Users / Roles:**
- **Key Tasks & Device Context:**

## 3. Visual Direction
- **Aesthetic Stance:**
- **Surface Treatment & Restraint Rationale:**
- **Anti-Generic Differentiation:** (what makes this interface specific to the product)

## 4. Information Density
- **Default Density Profile:** `compact` | `balanced` | `spacious`
- **View-Specific Profiles:** (e.g., dense data tables vs. focused onboarding)

## 5. Typography
- **Typeface Roles:** (display, body, monospace)
- **Scale Ratios & Weight Discipline:**
- **Line-Height & Measure Targets:**

## 6. Colour
- **Theme Modes Shipped:** (e.g., light, dark, system)
- **Semantic Roles:**
  - `background` / `surface` / `border`
  - `text-primary` / `text-muted`
  - `primary` / `secondary` / `accent`
  - `success` / `warning` / `danger` / `info`
- **Contrast Floor:** Tier 1 WCAG 2.2 AA (`>= 4.5:1` normal text, `>= 3:1` large text & UI/graphics)

## 7. Composition
- **Layout Grid & Spacing Rhythm:**
- **Navigation Placement & Layering (z-index scale):**
- **Whitespace & Section Separation:**

## 8. Components
- **Shared Primitives & Existing Tokens:**
- **Action Hierarchy:** (primary, secondary, ghost, destructive)
- **Data Display & Form Conventions:**

## 9. Interaction Conventions
- **Confirmation vs. Undo Policy:**
- **Validation Timing & Error Placement:**
- **Keyboard Shortcuts & Empty/Error Copy Tone:**

## 10. Motion
- **Purposeful Motion Principles:**
- **Duration & Easing Character:**
- **Reduced-Motion Behavior:** Suppression/safe fallback under `prefers-reduced-motion` (`[Recommendation]` / `2.3.3` AAA; `[Project-Specific]` if mandatory) and `2.2.2` pause/stop/hide for auto-moving content `> 5s` (`[Normative]`)

## 11. Responsive Expectations
- **Target Viewports & Risks:** `320px`–`1920px` minimum (plus orientation, short heights, `200%` text resize, `400%` zoom, virtual keyboards, and long translated copy)
- **Per-Component Responsive Strategy:** (reflow, bounded scroll, collapse, transform, or unchanged for tables, nav, forms, dialogs)
- **Target Size Floor:** `>= 24x24` CSS px (`2.5.8` AA `[Normative]`, with exceptions); `>= 44x44` dip touch ergonomics (`[Recommendation]`)

## 12. Accessibility
- **Conformance Floor:** WCAG 2.2 Level AA (Category A `[Normative]`; separate Category B implementation guidance & Category C `[Recommendation]` targets)
- **Focus-Ring Style & Visibility:**
- **Domain Assistive Needs:**

## 13. Explicit Overrides (Tier 3 / Tier 4 Only)
- *Record any intentional deviation from Tier 3 UX/HCI defaults or Aesthetic Preferences with domain justification. Tier 1 and Tier 2 overrides are prohibited.*
