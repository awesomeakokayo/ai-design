# Playbook · Product UI & App Flows

Use for dashboards, tools, SaaS apps, mobile apps, internal systems, or any multi-step interactive product. The unit of design is the **flow and its states**, not a screen.

## 1. Frame & research

1. **Users & top tasks:** who, in what context/device, trying to complete which 3–7 jobs; what are their existing mental models/workarounds?
2. **Current state audit:** existing screens/components, analytics drop-offs, support tickets, error logs, user language. Inventory real data shapes/extremes (empty, partial, huge, missing, stale, permissions).
3. **Constraints:** platform(s), framework/component library, auth roles, integrations, offline, performance budgets, accessibility level, i18n, legal/compliance.
4. **Asset audit:** what real icons, illustrations, empty-state art, 3D/product renders, avatars, textures, fonts, data or code already exist under project ownership or usable licences? Prefer open-source primitives/icon families and art-directed licensed material over weak from-scratch placeholders; keep bespoke work for signature moments. Log sourced items in `design-notes/assets.md` (`playbooks/source-and-remix-assets.md`).
5. **Metrics:** define primary task success (HEART/Goals-Signals-Metrics), guardrails (error rate, support contacts, cancellations), instrumentation. Assumptions explicitly labelled.

## 2. Information architecture & flows

- Map **navigation model** (top-level areas, hierarchy, global vs. local navigation, search, settings). Group by user mental model (card sort/tree test if available), not org chart.
- For each priority task, write the **flow**: entry points, steps, decisions, data needs, happy path, alternate paths, validation, loading, empty, partial, error, permission, session expiry, cancel/back, confirmation/undo.
- Identify the **single primary action** per screen/state and the "next best thing" when the task can't proceed.
- Choose **screen patterns** by task: dedicated page vs. side panel vs. modal vs. inline expansion. (Reserve modals for focused interruptions; use dedicated pages for complex work.)
- Design **onboarding**: first-run empty states, setup checklist, just-in-time permissions, time-to-first-value. Avoid feature tours that users skip.

## 3. Direction & visual system

Product UI still needs a point of view, but utility comes first:

- Choose an art direction register fit for product surfaces (e.g. calm editorial utility, precise instrument, warm humanist, neutral enterprise with one distinctive device) and define brand moments vs. utility surfaces (Chapter 07 §6).
- **Tokens first:** colour roles (light/dark/high-contrast), type roles (body, label, title, data, code), spacing, control heights, radii, borders, elevation, motion (durations/easings), focus, z-index, breakpoints/containers.
- **Typography:** 14–16px base for dense UI, 16–18px for comfortable consumer UI; tabular numerals for data; clear label/data hierarchy; one or two families max. Use size + weight + colour sparingly to create hierarchy; content is the hero.
- **Layout:** consistent page shell (nav, header/page title, content area, actions); content-driven grid; appropriate density (compact for expert tools, comfortable for consumer); responsive patterns defined for each breakpoint/container.
- **Data visualisation:** design chart tokens/semantics consistently; every chart has insight title, period, units, source; no colour-only encoding; accessible tabular alternative.
- **Sourced & bespoke assets:** use reputable icon libraries as a base (customise key icons/stroke to the brand), source or commission illustrations/3D/textures under clear licences, and log source/licence/credit. Never hotlink, dump raw downloads, ship untouched library defaults, or mix icon families. If using 3D/product renders, apply the 3D budget, lazy-load, poster/fallback and reduced-motion rules (`design/10-web-craft.md` §5).

## 4. Component & state design

For every component in scope (button, input, select/combobox, checkbox, radio, switch, textarea, file upload, tabs, accordion, menu/popover, dialog/sheet, tooltip, table/list, card, badge/status, alert/toast, pagination, stepper, empty/loading/error patterns, charts):

- **Anatomy** and optional parts; **variants** by hierarchy/intent/size; **state matrix** (default, hover, focus-visible, active, selected, disabled, loading, error, empty, read-only) with visuals, copy, behaviour, and semantic/ARIA requirements.
- **Content stress:** long/short labels, missing data, zero/huge values, localization expansion, RTL/CJK, multiple currencies/date formats.
- **Accessibility contract:** role, name, keyboard map, focus management, announcements, target size, contrast, reduced motion.
- **Documentation & code examples** aligned with token implementation.

Prioritise components by frequency × risk; avoid a 100-component library before shipping one flow.

## 5. Screen-by-screen hygiene

- **Page header:** title matches navigation/context; breadcrumb if hierarchy deep; primary action in a predictable place; description only if needed.
- **Navigation:** current location visible; collapsible sidebar on narrow screens; active/hover/focus states accessible; keyboard operable; search discoverable.
- **Cards/tables:** prioritise the decision/action; not every field needs to be visible; sort/filter/pagination with clear current state and empty/loading/error outcomes.
- **Forms:** persistent labels, correct input types/autocomplete, helper text, inline validation + summary, preserve input on error, no redundant entry, accessible auth (paste/passkeys), clear success state.
- **Destructive actions:** explicit names/quantities; confirmation for irreversible; undo where possible; never default focus on destructive button; hide behind permission/roles correctly.
- **Empty states:** explain why empty, what will appear, next action; differentiate first-use vs. cleared vs. filtered vs. error.
- **Loading:** skeletons matching final layout; local busy states for actions; progress with meaning; no fake progress; layout stable.
- **Errors:** specific, human, actionable, preserve work; distinguish user/system/offline/permission/not-found/rate-limit; provide retry/contact routes; log for repair without leaking sensitive info.
- **Success:** confirm outcome and next step; not just a disappearing toast for important events.

## 6. Responsive & platform adaptation

- Design mobile and desktop as related but distinct compositions: what collapses, moves, becomes sticky, hides (and whether hiding loses meaning) or gets a different interaction pattern (e.g. table → stacked key-value rows, modal → full-screen sheet, hover menu → accordion/drawer).
- Respect platform conventions (iOS/Material/web) for navigation, back behavior, gestures, controls; don't mix conventions arbitrarily within one app.
- Touch targets: ≥44–48px ideally; ≥24px WCAG floor + spacing. Test one-handed reach on large phones.
- Keyboard shortcuts for expert flows (visible discoverability, remappable/disableable per WCAG 2.1.4).

## 7. Prototype, test, iterate

- Choose the **riskiest assumption** and the cheapest prototype that tests it: paper/flow clickable for structure, coded vertical slice for interaction/performance, real data for comprehension.
- Run task-based usability tests with 5 users per segment per round, including assistive-tech users for accessibility-critical flows. Record task success, time, errors, hesitation, severity. Fix causes, re-test.
- Heuristic evaluation (Nielsen 10) + state-matrix audit catch gaps users may not hit in one session.
- After launch: funnel/task telemetry, error events, support tickets, session feedback; combine with qualitative research. A/B test specific hypotheses with guardrails, not entire philosophies.

## 8. Product UI definition of done

- [ ] Top tasks and flows mapped, including all failure/empty/permission/session paths.
- [ ] User mental model reflected in IA/navigation labels; primary action clear per screen.
- [ ] Tokens/components/state matrices implemented for all in-scope UI; no default-only components.
- [ ] Platform conventions followed or justified; responsive patterns designed for mobile/tablet/desktop and zoom.
- [ ] Forms and destructive actions meet accessibility/error-prevention standards; auth accessible; no dark patterns.
- [ ] Keyboard, screen reader, focus, contrast, targets, reduced motion, zoom/reflow, text spacing verified (WCAG 2.2 AA).
- [ ] Performance budgets met (INP especially for interactive apps); no layout shift during data loading.
- [ ] Real data extremes tested; localization/RTL/CJK/currency/date formats handled.
- [ ] Sourced assets (icons, illustration, 3D, fonts, code) licensed, logged, transformed to the brand, credited; 3D budgets/fallbacks/reduced-motion verified.
- [ ] Usability testing (or clearly labelled proxy tests) done; P0/P1 issues fixed and re-tested.
- [ ] Analytics/success metrics instrumented; docs/handoff/decision log complete.
