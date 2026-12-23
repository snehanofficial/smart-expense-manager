# Dashboard

## 1. Pattern identity

- **Name**: Dashboard
- **Also known as**: Cockpit
- **Type**: UI Interaction Pattern
- **Category**: Dealing with data
- **Subcategory**: Formatting data
- **Canonical URL**: https://ui-patterns.com/patterns/dashboard
- **Source completeness**: complete

## 2. Problem it addresses

Users need to absorb and monitor key data from multiple sources at a glance without hunting through separate reports [Source].

## 3. Primary user goal

Monitor system health or business metrics in real time, spot urgent issues or actionable trends quickly, and make informed decisions [Source].

## 4. Underlying interaction model

Single-view telemetry aggregation: a curated, goal-focused layout surfaces high-priority metrics at the top, supporting either immediate monitoring or drill-down into detailed views [Source].

## 5. How the pattern works

1. Define a single clear goal for the dashboard and ruthlessly prioritize only metrics that serve that goal [Source].
2. Place items requiring urgent attention at the top and less critical statistics lower down [Source].
3. Present data visually with minimal distraction so status and trends are immediately legible [Source].
4. Separate operational, strategic/executive, and analytical needs into distinct views when users have different tasks [Source].

## 6. When to use it

- Use when users need a high-level overview of multi-source data to spot actionable trends and monitor core system functions [Source].

## 7. When not to use it

- Do not use as a dumping ground for every available metric, or mix unrelated operational and analytical goals into one cluttered screen [Source, Inferred].

## 8. Conditions and prerequisites

- Reliable, timely data feeds (real-time or near real-time for operational dashboards; periodic for strategic dashboards) [Source].
- Clearly defined KPIs or operational thresholds [Source, Inferred].

## 9. Common variations

- **Operational Dashboard**: real-time or near real-time day-to-day monitoring (uptime, daily sales, support queue) [Source].
- **Strategic / Executive Dashboard**: periodic KPI tracking (revenue, costs, pipeline vs. prior period) [Source].
- **Analytical Dashboard**: combines operational or strategic data with interactive drill-down for deeper exploration [Source].

## 10. Alternative patterns

- [Table Filter](tablefilter.md) and [Sort By Column](sortbycolumn.md) for record-level inspection rather than high-level summaries [Inferred].
- [Activity Stream](activitystream.md) when chronological event updates matter more than aggregated metrics [Inferred].

## 11. Benefits

- Enables fast, informed decision-making at a glance [Source].
- Surfaces urgent anomalies early when visual hierarchy is respected [Source].

## 12. Drawbacks and trade-offs

- Overloading a dashboard with competing widgets destroys scannability and confuses users [Source].
- Mixing operational monitoring with deep analytics in one view compromises both tasks [Source].

## 13. User expectations

Users expect up-to-date metrics, clear time-range context, obvious status indicators for urgent issues, and predictable drill-down paths where deeper analysis is supported [Source, Inferred].

## 14. Cognitive considerations

Minimize distractions and visual clutter so users can perceive patterns and urgent alerts immediately without cognitive overload [Source].

## 15. Relevant interaction states

- Live / updated (with timestamp or refresh indicator) [Inferred].
- Alert / threshold breached (urgent items highlighted at top) [Source, Inferred].
- Drilling down / filtering (for analytical dashboards) [Source].
- Loading, empty, or stale-data error states [Inferred].

## 16. Accessibility considerations

- Do not convey metric status (good/warning/critical) by color alone; pair with icons, text labels, or patterns [External standard].
- Provide accessible text summaries or data tables for charts and KPI visualizations [External standard].
- **Keyboard & focus:** Ensure widget drill-down links, timeframe filters, and refresh buttons follow logical reading Tab order without trapping focus inside embedded chart canvases. `[External standard]`

## 17. Responsive considerations

- Reflow multi-column widget grids into a prioritized single-column stack on smaller screens, keeping urgent top-level metrics first [Inferred].

## 18. Content and information requirements

- Metric label, current value, comparison or trend context, units, and data freshness [Source, Inferred].

## 19. Typical implementation concerns

- Query performance and caching across multiple data sources so the dashboard loads quickly [Inferred].
- Avoiding misleading chart scales or inconsistent time windows across widgets [Inferred].
### Verification criteria
- Verify KPI cards/charts handle loading, partial failure (isolated error boundaries), empty, and stale-data states cleanly, provide text/table alternatives for visual charts, and reflow without horizontal overflow from `320px` to `1920px`. `[External standard]` `[Original recommendation]`

## 20. Failure modes and anti-patterns

- "Everything on one screen" dashboards that lack a single goal and bury urgent signals [Source].
- Decorative gauges or animations that add noise without aiding comprehension [Source, Inferred].

## 21. Related patterns

- [Activity Stream](activitystream.md)
- [Table Filter](tablefilter.md)
- [Usage Meter](usagemeter.md)

## 22. Ethical considerations

Not stated in source. Avoid misleading chart scales (e.g., truncated Y-axes without clear axis markers) or selective metric hiding that misrepresents operational or financial risk. `[Original recommendation]`

## 23. Original source references

- Canonical URL: https://ui-patterns.com/patterns/dashboard
- Attribution: Anders Toxboe / Learning Loop ApS, UI-Patterns.com, licensed under CC BY-NC-SA 2.5 DK.
- Additional sources listed in raw entry:
  1. "Four Cognitive Design Guidelines for Effective Information Dashboards" by Shilpi Choudhury (uxmag.com).
  2. "Designing and Building Great Dashboards - 6 Golden Rules to Successful Dashboard Design" by Nick Smith (geckoboard.com).
