# Social

- **Type:** UI Interaction Patterns
- **Total patterns:** 11
- **Canonical category URL:** https://ui-patterns.com/patterns/social
- **Author / Publisher:** Anders Toxboe / Learning Loop ApS (`© 2007-2026 Learning Loop ApS`)
- **License:** Creative Commons Attribution-Noncommercial-Share Alike 2.5 Denmark (`CC BY-NC-SA 2.5 DK`) — https://creativecommons.org/licenses/by-nc-sa/2.5/dk/
- **Attribution & Adaptation Note:** Synthesized from UI-Patterns.com taxonomy and pattern cues (`https://ui-patterns.com/patterns/social` (shared category URL on UI-Patterns.com for Social UI and Persuasive Social concepts)); structured into decision guidance and cross-checked for agent use.

## When This Category Is Relevant

Use patterns in **Social** when an application connects people, showcases community activity, builds trust through social proof, or motivates participation through reputation and status. This category covers:

- **Reputation and social proof:** displaying customer endorsements, ranking top contributors, and awarding milestone badges.
- **Connection models:** establishing mutual friendships, asymmetric follows, managing contact lists, and inviting off-platform peers.
- **Communication and shared activity:** live activity feeds, lightweight emotional reactions, direct messaging, and automated activity sharing.

*Note on separation of concerns:* This guide covers concrete **UI Interaction Patterns** for social features. For psychological dynamics such as social proof, competition, or status bias, consult the Persuasive & Cognitive category guide `persuasive-social.md` (when available).

## Subcategory Breakdown

| Subcategory | Patterns | Focus |
|---|---:|---|
| Reputation | 3 | Trust validation, competitive ranking, and earned achievement badges |
| Social interactions | 8 | Connection graphs, feeds, reactions, messaging, invites, and auto-sharing |

## Pattern-Selection Decision Guidance

### Connection Graph Model
- **Friend vs. Follow:** Choose [Friend](../patterns/friend.md) when relationships are symmetric, private, and require mutual consent (such as personal social networks or private messaging circles). Choose [Follow](../patterns/follow.md) when relationships are asymmetric and public (such as creators, topics, channels, or updates) so users can subscribe immediately without waiting for approval.
- **Friend list vs. Invite friends:** Pair connection graphs with [Friend list](../patterns/friend-list.md) to help users browse, search, and manage existing contacts, and [Invite friends](../patterns/invite-friends.md) when product value increases as real-world peers join.

### Feed Engagement and Communication
- **Activity Stream vs. Chat:** Use [Activity Stream](../patterns/activitystream.md) for asynchronous, broadcast-style awareness of what contacts or teammates have done recently. Use [Chat](../patterns/direct-messaging.md) for synchronous or threaded private conversation between individuals, groups, or support agents.
- **Reaction vs. Rate Content:** Use [Reaction](../patterns/reaction.md) (in this category) when you want fast, low-friction emotional expression (likes, emoji) on social posts. If you need structured quality evaluation (stars or scores) for reviews or products, use [Rate Content](../patterns/ratecontent.md) from [Getting input](getting-input.md).
- **Auto-sharing:** Use [Auto-sharing](../patterns/auto-sharing.md) only with explicit user opt-in and clear visibility controls so routine actions are never broadcast unexpectedly.

### Reputation and Motivation
- **Testimonials vs. Leaderboard vs. Collectible Achievements:** Use [Testimonials](../patterns/testimonials.md) to build external trust for prospective customers on landing or pricing pages. Use [Leaderboard](../patterns/leaderboard.md) only in genuinely competitive communities where public ranking motivates rather than discourages newcomers. Use [Collectible Achievements](../patterns/collectibleachievements.md) to reward exploration and personal milestones across non-competitive or mixed-skill audiences.

### Common Combinations
- **Collaborative workspace or community:** [Activity Stream](../patterns/activitystream.md) + [Follow](../patterns/follow.md) + [Reaction](../patterns/reaction.md) + [Chat](../patterns/direct-messaging.md)
- **Consumer social network:** [Friend](../patterns/friend.md) + [Friend list](../patterns/friend-list.md) + [Invite friends](../patterns/invite-friends.md) + [Activity Stream](../patterns/activitystream.md)
- **Learning or fitness community:** [Collectible Achievements](../patterns/collectibleachievements.md) + [Leaderboard](../patterns/leaderboard.md) + [Reaction](../patterns/reaction.md)

## Complete Pattern Reference

| Pattern | Subcategory | Selection Cue |
|---|---|---|
| [Collectible Achievements](../patterns/collectibleachievements.md) | Reputation | Reward exploration and sustained participation with earnable badges or milestones. |
| [Leaderboard](../patterns/leaderboard.md) | Reputation | Rank top performers publicly to drive engagement in competitive communities. |
| [Testimonials](../patterns/testimonials.md) | Reputation | Showcase credible user quotes and endorsements to build trust with prospects. |
| [Activity Stream](../patterns/activitystream.md) | Social interactions | Consolidate recent actions from contacts, teams, or systems into a chronological feed. |
| [Auto-sharing](../patterns/auto-sharing.md) | Social interactions | Automatically publish routine in-app activities to connected feeds with user consent. |
| [Chat](../patterns/direct-messaging.md) | Social interactions | Enable private, real-time or threaded messaging between users, groups, or support. |
| [Follow](../patterns/follow.md) | Social interactions | Let users subscribe to people, topics, or channels without mutual approval. |
| [Friend](../patterns/friend.md) | Social interactions | Establish mutual, two-way personal connections requiring consent from both parties. |
| [Friend list](../patterns/friend-list.md) | Social interactions | Provide a searchable, organized directory to view and manage personal connections. |
| [Invite friends](../patterns/invite-friends.md) | Social interactions | Let users bring real-world contacts onto the platform via shareable links or invites. |
| [Reaction](../patterns/reaction.md) | Social interactions | Offer lightweight, one-click emotional responses or emoji reactions to content. |

## Cross-Cutting Notes

### Accessibility
- **Accessible feed and chat semantics:** Structure [Activity Stream](../patterns/activitystream.md) items as semantic lists or articles with clear heading levels, and announce incoming [Chat](../patterns/direct-messaging.md) messages politely (`aria-live="polite"`) without stealing focus from the composer.
- **Toggle states on Follow/Friend/Reaction:** Use `aria-pressed` or explicit label changes (such as "Follow" vs. "Following") on [Follow](../patterns/follow.md), [Friend](../patterns/friend.md), and [Reaction](../patterns/reaction.md) buttons, and provide text alternatives for emoji reactions.
- **Badge and table semantics:** Give [Collectible Achievements](../patterns/collectibleachievements.md) icons descriptive `alt` text or labels, and render [Leaderboard](../patterns/leaderboard.md) rankings as proper semantic tables or ordered lists.

### Responsive Behavior
- **Compact feeds and chat:** Collapse multi-pane [Chat](../patterns/direct-messaging.md) thread lists and [Friend list](../patterns/friend-list.md) sidebars into master-detail views on mobile viewports.
- **Tap targets on reactions:** Ensure [Reaction](../patterns/reaction.md) pickers and [Follow](../patterns/follow.md) buttons maintain comfortable spacing and at least 44x44 CSS px touch targets so users do not trigger adjacent actions accidentally.

### Anti-Patterns to Avoid
- **Non-consensual broadcasting:** Enabling [Auto-sharing](../patterns/auto-sharing.md) by default or spamming contacts through [Invite friends](../patterns/invite-friends.md) address-book imports without explicit, granular permission.
- **Demotivating global leaderboards:** Exposing a single all-time [Leaderboard](../patterns/leaderboard.md) where new users sit at rank 50,000 with zero realistic chance of climbing; prefer time-boxed, cohort, or friend-scoped rankings.
- **Anonymous or fabricated testimonials:** Displaying generic, unverifiable [Testimonials](../patterns/testimonials.md) that undermine rather than build credibility.
