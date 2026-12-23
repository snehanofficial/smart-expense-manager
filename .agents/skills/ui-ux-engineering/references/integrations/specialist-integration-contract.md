# Specialist Integration Contracts

> **Scope:** Defines the standard 8-part integration contract for independently maintained specialist skills and runtime tools across frontend, accessibility, browser, performance, security, and copywriting domains.
> **Primary Specialists:**
> - Google Modern Web Guidance: [../performance/modern-web-guidance-integration.md](../performance/modern-web-guidance-integration.md)
> - Anti-Slop: [anti-slop.md](anti-slop.md)
> **Non-Duplication Rule:** Never copy or reproduce any external skill's internals, rulebooks, or prompts. Discover at runtime, read `SKILL.md` first, delegate scoped work, and merge verified results.

---

## 1. Universal Discovery & Fallback Protocol

1. **Inspect Environment:** Check available skills, subagents, MCP servers, and project stack signals (`package.json`, config files, build scripts). Respect `config/defaults.yaml` (`specialist_discovery.mode`) and project `disabled_specialists`.
2. **Read First:** Before invoking any discovered skill, read its `SKILL.md` to follow its exact invocation contract.
3. **Graceful Fallback:** If a specialist or tool is missing, disabled, or blocked, apply `ui-ux-engineering` core gates + `references/` directly and log `<specialist>: skipped (<reason>)` in the Acceptance Report's `Unverified / Skipped` section. Never pretend an unexecuted check passed.

---

## 2. Domain Specialist Contracts

### 2.1 Accessibility Specialists (`accessibility`, `antislop-human`)
- **Responsibility:** Deep WCAG 2.2 A/AA auditing, ARIA/keyboard contract verification, screen-reader semantics, and measured contrast checks.
- **Activation Conditions:** Any task involving UI design, component review, restyling, accessibility remediation, or full UX/pre-merge audit.
- **Discovery Procedure:** Check available skills for `accessibility` and `antislop-human`; read their `SKILL.md` before invoking.
- **Required Inputs:** Target components/routes, `DESIGN.md` color/focus tokens, target conformance level (default: WCAG 2.2 AA).
- **Expected Outputs:** Categorized accessibility findings (criterion ID, severity, affected element/selector, remediation steps) and contrast measurements.
- **How to Use Results:** Map all confirmed WCAG 2.2 A/AA failures to Tier 1 `[Normative]` `Failed / Action Required` items; verify fixes at runtime via browser accessibility tree when available.
- **Failure / Unavailability Behavior:** Fall back to `references/accessibility/wcag-22-requirements.md` and `references/accessibility/wai-aria-apg-patterns.md`; log skipped specialist check in `Unverified / Skipped`.
- **Overlap & Ownership Boundaries:** `ui-ux-engineering` owns Tier 1 WCAG 2.2 AA enforcement and final acceptance; `accessibility` owns deep audit procedures and remediation patterns without overriding `ui-ux-engineering` IA or backend scope boundaries.

### 2.2 Browser & Runtime Verification (`browser` subagent, `chrome-devtools-mcp`)
- **Responsibility:** Live rendering verification, multi-viewport reflow (`320px`–`1920px`), interactive E2E flows, console/network zero-error checks, accessibility tree snapshots, and CLS/INP traces.
- **Activation Conditions:** Any `implementation`, `refactor`, `restyle`, `audit`, `component-review`, `pre-merge-review`, or `verify-runtime` workflow when a runnable app or URL exists.
- **Discovery Procedure:** Check available subagents for `browser` and MCP servers for `chrome-devtools-mcp`; confirm dev server / target URL is runnable.
- **Required Inputs:** Target URL/port, viewport list (`config/defaults.yaml`), user flows to exercise, expected states (`idle`, `loading`, `empty`, `error`, `success`), and console/network zero-error criteria.
- **Expected Outputs:** Observed DOM/visual state, console errors, failed network requests, accessibility snapshot findings, and viewport overflow results.
- **How to Use Results:** Record passed runtime checks in `Completed & Verified` with concrete DOM/runtime evidence; record console/network/layout failures in `Failed / Action Required`.
- **Failure / Unavailability Behavior:** **Never fake runtime verification.** If no runnable server or browser tool exists, mark live browser checks as `Unverified` with exact blocker reason (`no runnable server` / `browser tool unavailable`).
- **Overlap & Ownership Boundaries:** `browser` / `chrome-devtools-mcp` own live browser execution and telemetry; `ui-ux-engineering` owns the verification plan, acceptance thresholds, and final verdict.

### 2.3 Performance Specialists (`performance-optimization`)
- **Responsibility:** Profiling strategy, Core Web Vitals (`LCP`, `INP`, `CLS`) optimization, bundle/render bottleneck analysis, and query/API latency remediation.
- **Activation Conditions:** Tasks reporting slow renders, CWV regressions, layout shift, large bundles, or N+1 data-fetching issues; also `audit` / `pre-merge-review` when performance is in scope.
- **Discovery Procedure:** Check available skills for `performance-optimization`; read its `SKILL.md` before invoking.
- **Required Inputs:** Target routes/components, measured or suspected bottlenecks, active backend boundary (`UI-only` vs `Frontend+API` vs `Full-stack`).
- **Expected Outputs:** Prioritized bottleneck diagnosis, concrete optimization recommendations, and verification metrics.
- **How to Use Results:** Apply frontend/rendering fixes within active scope; document backend/query optimizations as recommendations if scope is `UI-only`; verify improvements via runtime trace when available.
- **Failure / Unavailability Behavior:** Fall back to `references/performance/interaction-latency-and-perceived-performance.md` and `references/performance/modern-web-guidance-integration.md`; mark live profiling as `Unverified` if unavailable.
- **Overlap & Ownership Boundaries:** `performance-optimization` owns deep profiling and optimization techniques; `ui-ux-engineering` owns perceived-performance budgets, skeleton/loading UX, and backend scope enforcement.

### 2.4 Frontend & Stack-Conditional Specialists
Includes `shadcn-ui`, `vercel-react-best-practices`, `tanstack-query-best-practices`, `vitest`, `chrome-extensions` (and equivalent stack skills discovered in the environment).
- **Responsibility:** Framework-, library-, or runtime-specific implementation idioms, component composition, server-state caching, test execution, and extension manifest constraints.
- **Activation Conditions:** **Strictly conditional** — activate **only** when matching stack signals exist in the project workspace (e.g., `components.json` for `shadcn-ui`, React/Next.js in `package.json`, `@tanstack/react-query`, `vitest` config, or Chrome MV3 `manifest.json`).
- **Discovery Procedure:** Detect stack signals during Project Inspection (`SKILL.md` Section 2), then check available skills for matching specialists and read their `SKILL.md`.
- **Required Inputs:** Detected stack context, `DESIGN.md` tokens/conventions, UI specification, and Tier 1–2 constraints.
- **Expected Outputs:** Stack-idiomatic component code, query/mutation state handling, test results, or MV3-compliant extension UI.
- **How to Use Results:** Integrate stack-idiomatic patterns into implementation while ensuring Tier 1 WCAG 2.2 AA, Tier 2 state completeness, and backend boundaries are preserved.
- **Failure / Unavailability Behavior:** Never prescribe or install unrequested frameworks; fall back to the project's existing patterns and technology-neutral `references/` + core requirements.
- **Overlap & Ownership Boundaries:** Stack specialists own framework idioms; `ui-ux-engineering` owns technology-neutral UX/IA, design-system consistency, and cross-stack acceptance criteria.

### 2.5 Security Specialists (UI Surface & Web Security)
- **Responsibility:** UI-surface security hygiene — HTML sanitization, XSS prevention, CSP/DOM safety, passkey/auth UI flows, no leaked stack traces/SQL errors in UI, and no client-side secret exposure.
- **Activation Conditions:** Forms/auth UIs, rich-text/user-generated HTML rendering, error-boundary/API error display, or security-focused reviews.
- **Discovery Procedure:** Check available skills for dedicated security specialists; for web HTML/DOM sanitization and passkeys, also check `modern-web-guidance`.
- **Required Inputs:** Target UI surfaces, auth/error handling boundaries, and backend authorization scope.
- **Expected Outputs:** Identified client-side exposure risks, sanitization/CSP recommendations, and safe error-presentation patterns.
- **How to Use Results:** Map leaked secrets/stack traces/unsafe HTML injection to Tier 2 `Critical`/`High` items in `Failed / Action Required`. Keep deep backend/infra pentesting out of scope unless `Full-stack` is explicitly authorized.
- **Failure / Unavailability Behavior:** Enforce `references/quality-requirements.md` Section 1.12 (UI security/privacy hygiene) directly; flag deep security/infra audits as `Out of Scope` or `Unverified`.
- **Overlap & Ownership Boundaries:** `ui-ux-engineering` owns UI-surface safety and honest error presentation; security specialists (when present) own deep vulnerability analysis.

### 2.6 Copywriting Specialists (`antislop-copywriting` and Copy Skills)
- **Responsibility:** Clear, natural, domain-appropriate UI microcopy, error messages, empty states, CTAs, and removal of generic AI buzzwords, fabricated claims, or em-dash prose tells.
- **Activation Conditions:** Product discovery, UI specification authoring, onboarding/empty/error state design, marketing/landing pages, or UX/copy audits.
- **Discovery Procedure:** Check available skills for `antislop-copywriting` or other copywriting specialists; read `SKILL.md` before invoking.
- **Required Inputs:** Product identity and tone from `DESIGN.md`, user role/expertise level, and target UI states (labels, errors, confirmations, empty states).
- **Expected Outputs:** Revised microcopy, flagged buzzwords/fabricated claims, and clarity/actionability improvements.
- **How to Use Results:** Apply clear, honest copy that preserves user trust (Tier 2) and matches `DESIGN.md` tone (Tier 5); never allow copy edits to weaken error specificity or accessibility labels.
- **Failure / Unavailability Behavior:** Fall back to `references/usability/nng-heuristics-and-workflows.md` (error-message clarity, match between system and real world) and Tier 2 honesty rules; log skipped specialist check.
- **Overlap & Ownership Boundaries:** `ui-ux-engineering` owns IA terminology, form error semantics, and Tier 2 honesty; copywriting specialists own prose polish and anti-AI-copy filtering.
