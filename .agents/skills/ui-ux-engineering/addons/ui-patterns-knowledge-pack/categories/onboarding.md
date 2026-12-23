# Onboarding

- **Type:** UI Interaction Patterns
- **Total patterns:** 42
- **Canonical category URL:** https://ui-patterns.com/patterns/onboarding
- **Author / Publisher:** Anders Toxboe / Learning Loop ApS (`© 2007-2026 Learning Loop ApS`)
- **License:** Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (`CC BY-NC-SA 2.5 DK`) — https://creativecommons.org/licenses/by-nc-sa/2.5/dk/
- **Attribution & Adaptation Note:** Synthesized from UI-Patterns.com taxonomy and pattern cues (`https://ui-patterns.com/patterns/onboarding`); structured into decision guidance and cross-checked for agent use.

## When This Category Is Relevant

Use patterns in **Onboarding** to guide users from their first encounter with a product through setup, feature discovery, first value, habit formation, AI interaction, and subscription lifecycle transitions. This category covers:

- **Entry and authentication:** reducing signup friction, delaying account walls, and orienting first-time visitors.
- **Workspace and team setup:** personalizing flows, prefilling known details, importing data, inviting collaborators, and requesting OS permissions.
- **In-product guidance:** interactive learning, tours, checklists, contextual hints, and self-serve help hubs.
- **Time-to-value and retention:** empty states, templates, sample data, next-step prompts, streaks, reminders, and cross-device continuity.
- **AI onboarding and monetization boundaries:** setting AI expectations, grounding outputs, gating paid features, and handling upgrades or cancellations cleanly.

## Subcategory Breakdown

| Subcategory | Patterns | Focus |
|---|---:|---|
| Getting in | 8 | Registration, passwordless/social auth, delayed signup, and initial welcome |
| Setting up | 6 | Personalization, prefill, integrations, data migration, invites, and permissions |
| Finding your way | 9 | Interactive walkthroughs, tours, hints, checklists, spotlights, and help hubs |
| Reaching first value | 5 | Empty states, templates, demo data, next-action cues, and milestone confirmation |
| Coming back | 4 | Habit loops, scheduled reminders, session resumption, and device handoff |
| AI features | 5 | Capability framing, user context, starter prompts, iteration controls, and citations |
| Upgrades and exits | 5 | Feature gates, paywalls, quota visibility, trial timers, and cancellation flows |

## Pattern-Selection Decision Guidance

### Entry and Authentication
- **Account Registration vs. Lazy Registration vs. Guest Access:** Use [Account Registration](../patterns/accountregistration.md) upfront only when legal compliance, security, or private data requires immediate identity. Use [Lazy Registration](../patterns/lazyregistration.md) to let users try core workflows before creating an account to save their work. Use [Guest Access](../patterns/guestaccess.md) when recipients of a shared link need to view or act on a single item without joining the product.
- **Social Login vs. Magic Login Link vs. Deferred Verification:** Use [Social Login](../patterns/sociallogin.md) for fast one-click entry when users already trust an identity provider. Use [Magic Login Link](../patterns/magicloginlink.md) to eliminate password creation via email. Pair traditional email signup with [Deferred Verification](../patterns/deferredverification.md) so inbox checks do not interrupt peak signup motivation.
- **Welcome Screen vs. Onboarding Carousel:** Prefer a focused [Welcome Screen](../patterns/welcomescreen.md) with one clear action over a multi-slide [Onboarding Carousel](../patterns/onboardingcarousel.md), which users routinely swipe past without reading.

### Teaching the Interface
- **Playthrough vs. Walkthrough vs. Guided Tour vs. Coachmarks:** Use [Playthrough](../patterns/playthrough.md) when users must practice a hands-on interaction safely (such as a canvas tool or game). Use [Guided Tour](../patterns/guided-tour.md) for contextual, step-by-step tooltips triggered during real use. Reserve [Walkthrough](../patterns/tour.md) and [Coachmarks](../patterns/coachmarks.md) for brief, skippable orientations, as heavy overlays block users from acting.
- **Hotspot vs. Inline Hints vs. Onboarding Checklist:** Use [Hotspot](../patterns/hotspot.md) for subtle discovery of secondary features, [Inline Hints](../patterns/inline-hints.md) for non-blocking guidance embedded in the layout, and [Onboarding Checklist](../patterns/onboardingchecklist.md) when activation depends on completing 3 to 6 concrete setup tasks.

### Accelerating First Value
- **Blank Slate vs. Template Gallery vs. Sample Data:** Never leave an empty screen bare. Use [Blank Slate](../patterns/blankslate.md) to explain what belongs there with a primary CTA. Add [Template Gallery](../patterns/templategallery.md) when users struggle to structure work from scratch, and [Sample Data](../patterns/sampledata.md) when the product's value only becomes obvious with populated records.

### AI Feature Onboarding
- Combine [Capability Notice](../patterns/capabilitynotice.md) (what the AI can and cannot do) with [Suggested Prompts](../patterns/suggestedprompts.md) to solve blank-box paralysis, [Refinement Controls](../patterns/refinementcontrols.md) to encourage iteration, and [Source Citations](../patterns/sourcecitations.md) to support verification.

### Upgrades and Exits
- **Feature Gate vs. Paywall vs. Usage Meter:** Use [Feature Gate](../patterns/featuregate.md) to show locked paid capabilities in context with clear upgrade paths. Use [Paywall](../patterns/paywall.md) for content or area-level monetization. Pair metered plans with [Usage Meter](../patterns/usagemeter.md) and trials with [Trial Countdown](../patterns/trialcountdown.md) so limits never surprise users mid-task. Keep [Cancellation Flow](../patterns/cancellationflow.md) transparent and obstacle-free.

## Complete Pattern Reference

| Pattern | Subcategory | Selection Cue |
|---|---|---|
| [Account Registration](../patterns/accountregistration.md) | Getting in | Collect credentials cleanly when immediate identity or private storage is required. |
| [Deferred Verification](../patterns/deferredverification.md) | Getting in | Let new users enter the product immediately and verify their email later. |
| [Guest Access](../patterns/guestaccess.md) | Getting in | Allow shared-link recipients to view or collaborate without creating an account. |
| [Lazy Registration](../patterns/lazyregistration.md) | Getting in | Let users experience core value first and register only when saving or exporting. |
| [Magic Login Link](../patterns/magicloginlink.md) | Getting in | Authenticate users via a one-time email link or code without passwords. |
| [Onboarding Carousel](../patterns/onboardingcarousel.md) | Getting in | Present a brief, skippable multi-screen value overview before first use. |
| [Social Login](../patterns/sociallogin.md) | Getting in | Offer one-click sign-up and sign-in via trusted third-party identity providers. |
| [Welcome Screen](../patterns/welcomescreen.md) | Getting in | Confirm signup, orient the user, and present a single clear starting action. |
| [Connected Accounts](../patterns/connectedaccounts.md) | Setting up | Guide users through linking external tools and OAuth integrations safely. |
| [Data Import](../patterns/dataimport.md) | Setting up | Help migrating users bring existing spreadsheets or competitor data into the workspace. |
| [Permission Priming](../patterns/permissionpriming.md) | Setting up | Explain why an OS permission (notifications, camera, location) helps before the system prompt. |
| [Personalization Form](../patterns/personalizationform.md) | Setting up | Capture role, goal, or experience level to tailor the workspace and defaults. |
| [Role-based Invite](../patterns/rolebasedinvite.md) | Setting up | Clarify permission levels when inviting teammates and tailor the recipient's landing flow. |
| [Smart Prefill](../patterns/smartprefill.md) | Setting up | Auto-populate known profile, company, locale, or timezone fields to cut setup effort. |
| [Coachmarks](../patterns/coachmarks.md) | Finding your way | Highlight specific UI regions with overlaid callouts for complex layouts. |
| [Feature Spotlight](../patterns/featurespotlight.md) | Finding your way | Announce new or underused capabilities in context without derailing current work. |
| [Guided Tour](../patterns/guided-tour.md) | Finding your way | Walk users through unfamiliar interface elements step by step during active use. |
| [Hotspot](../patterns/hotspot.md) | Finding your way | Place a subtle beacon on secondary features so users can inspect them on demand. |
| [Inline Hints](../patterns/inline-hints.md) | Finding your way | Embed non-blocking tips directly inside the UI without overlays or modals. |
| [Onboarding Checklist](../patterns/onboardingchecklist.md) | Finding your way | Track 3 to 6 concrete activation steps with visible completion progress. |
| [Playthrough](../patterns/playthrough.md) | Finding your way | Teach core interactions through a safe, hands-on interactive exercise. |
| [Resource Center](../patterns/resourcecenter.md) | Finding your way | Provide an in-app hub for docs, tutorials, and support without leaving the product. |
| [Walkthrough](../patterns/tour.md) | Finding your way | Give prospective or new users a structured overview of product value and workflows. |
| [Blank Slate](../patterns/blankslate.md) | Reaching first value | Turn empty screens into clear, actionable starting points with a primary CTA. |
| [Sample Data](../patterns/sampledata.md) | Reaching first value | Populate new workspaces with realistic demo records so users see value immediately. |
| [Success State](../patterns/successstate.md) | Reaching first value | Confirm a user's first meaningful accomplishment and suggest the logical next step. |
| [Suggested Action](../patterns/suggestedaction.md) | Reaching first value | Recommend the single most impactful next step when momentum might stall. |
| [Template Gallery](../patterns/templategallery.md) | Reaching first value | Offer ready-made starting structures so users do not face a blank canvas alone. |
| [Device Handoff](../patterns/devicehandoff.md) | Coming back | Transfer an active task seamlessly across desktop and mobile devices. |
| [Reminder Scheduler](../patterns/reminderscheduler.md) | Coming back | Let users schedule a return nudge at a specific time they choose. |
| [Resume Prompt](../patterns/resumeprompt.md) | Coming back | Surface a direct shortcut back to the user's most recent in-progress work. |
| [Streak Counter](../patterns/streakcounter.md) | Coming back | Visualize consecutive active sessions to reinforce recurring habits. |
| [Capability Notice](../patterns/capabilitynotice.md) | AI features | Set realistic expectations about what the AI handles well and where it can fail. |
| [Context Setup](../patterns/contextsetup.md) | AI features | Collect user role, preferences, and knowledge boundaries to personalize AI outputs. |
| [Refinement Controls](../patterns/refinementcontrols.md) | AI features | Provide explicit controls to regenerate, adjust tone, or steer AI responses. |
| [Source Citations](../patterns/sourcecitations.md) | AI features | Link AI claims to verifiable references so users can audit accuracy. |
| [Suggested Prompts](../patterns/suggestedprompts.md) | AI features | Offer clickable starter prompts to eliminate empty-box hesitation. |
| [Cancellation Flow](../patterns/cancellationflow.md) | Upgrades and exits | Let users cancel or downgrade transparently while learning why they are leaving. |
| [Feature Gate](../patterns/featuregate.md) | Upgrades and exits | Display paid capabilities in context with clear explanations of how to unlock them. |
| [Paywall](../patterns/paywall.md) | Upgrades and exits | Restrict access to premium content or areas until the user subscribes or qualifies. |
| [Trial Countdown](../patterns/trialcountdown.md) | Upgrades and exits | Keep remaining trial time visible so users are never surprised by expiration or billing. |
| [Usage Meter](../patterns/usagemeter.md) | Upgrades and exits | Show current quota consumption before users hit a hard plan limit. |

## Cross-Cutting Notes

### Accessibility
- **Dismissible overlays and focus management:** Any [Welcome Screen](../patterns/welcomescreen.md), [Coachmarks](../patterns/coachmarks.md), or [Guided Tour](../patterns/guided-tour.md) overlay must trap focus while open, provide a keyboard-accessible Skip or Close button, and return focus cleanly on dismissal.
- **Live announcements and motion:** Announce progress updates in [Onboarding Checklist](../patterns/onboardingchecklist.md) and [Success State](../patterns/successstate.md) politely, and respect `prefers-reduced-motion` on pulsing [Hotspot](../patterns/hotspot.md) beacons and carousel transitions.
- **Screen-reader clarity for gates:** Disabled or locked controls in [Feature Gate](../patterns/featuregate.md) must remain discoverable and explain why they are locked rather than silently failing.

### Responsive Behavior
- **Mobile-first brevity:** Replace wide multi-column [Personalization Form](../patterns/personalizationform.md) layouts and multi-step [Walkthrough](../patterns/tour.md) overlays with single-column cards or bottom sheets on small viewports.
- **Avoid tooltip clipping:** Reposition [Guided Tour](../patterns/guided-tour.md) and [Coachmarks](../patterns/coachmarks.md) anchored tooltips dynamically on narrow screens, or fall back to [Inline Hints](../patterns/inline-hints.md).

### Anti-Patterns to Avoid
- **Forced upfront walls:** Using [Account Registration](../patterns/accountregistration.md) and mandatory email verification before showing any product value when [Lazy Registration](../patterns/lazyregistration.md) or [Deferred Verification](../patterns/deferredverification.md) fits better.
- **Tour overload:** Launching a 10-step blocking [Coachmarks](../patterns/coachmarks.md) sequence on first login before the user has oriented themselves.
- **Hostile exits:** Burying [Cancellation Flow](../patterns/cancellationflow.md) behind phone calls, confirmshaming, or hidden links, or hiding [Trial Countdown](../patterns/trialcountdown.md) dates until after billing occurs.
