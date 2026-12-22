# 09 · Systems & Tokens: Making Quality Repeatable

> **The short version.** A design system is the infrastructure that lets good decisions survive the second page, the second developer, the second year. Tokens name decisions by role; components encode anatomy, states, behaviour, and accessibility; documentation teaches usage; governance keeps the system alive. Build only what repeats, name things by what they mean, and design the system as a product for its users (designers, engineers, content people) — not as a slideshow.

## 1. Why systems thinking is a senior skill

The first page of a project can be hand-crafted with taste. The tenth page, the empty state, the dark-mode variant, the German translation, and the error message are where quality is usually lost. Systems thinking asks: **what decisions will recur, and how do we encode them once so the next person gets them right by default?**

A design system has three intertwined layers:

1. **Principles & standards:** the shared criteria for decisions (accessibility, brand attributes, content voice, interaction feel).
2. **Tokens & assets:** named values — colour roles, type roles, spacing, radii, shadows, motion, icons, illustrations, logos.
3. **Components, patterns & templates:** reusable UI/logic units and content/layout patterns, with states and usage rules.
4. **People & process (governance):** ownership, contribution, review, versioning, adoption, communication. (This is the layer most often skipped and the reason systems die.)

> **Brad Frost's Atomic Design** (atoms → molecules → organisms → templates → pages) is a useful vocabulary for composition, not a law. The right component boundary is determined by content, behaviour, accessibility, and ownership — not by forcing every button and input into a "molecule."

## 2. Tokens: from primitives to roles to components

A **design token** is a named design decision stored as data. The Design Tokens Community Group (DTCG) published the first stable version of its specification (2025.10) in October 2025: vendor-neutral JSON with `$type`, `$value`, `$description`, aliases, groups, composite typography tokens, and modern colour spaces including OKLCH and Display P3. Material Design 3 similarly separates **reference tokens** (raw options like `md.ref.palette.secondary90` → `#E8DEF8`) from **system tokens** (roles such as `md.sys.color.primary`), which components use.

### The three-tier token model

| Layer | Question it answers | Example names | Who edits |
| --- | --- | --- | --- |
| **Primitive / reference** | What raw values exist in our palette/scale? | `color.cobalt.600`, `color.paper.50`, `space.4`, `font.size.400` (or `ref.color.cobalt.600`) | Design system core team |
| **Semantic / system** | What role does a value play in the interface? | `color.text.primary`, `color.surface.raised`, `color.action.primary.bg`, `color.border.subtle`, `color.focus.ring`, `type.body`, `space.section`, `motion.duration.fast`, `motion.ease.enter` | System team, with theme mappings |
| **Component** | What does this specific component need? | `button.primary.bg.default`, `button.primary.bg.hover`, `button.primary.ink`, `button.height.md`, `input.border.error`, `card.padding` | Component authors; aliases to semantic tokens whenever possible |

**Rule:** components consume semantic or component tokens, not raw primitives or literal values. A button should never say `background: #1734D1`; it should say `background: var(--color-action-primary-bg)`. When the brand or theme changes, the role remaps and every component follows.

### Naming principles

- **Name by role/intent, not by appearance.** `text-muted` survives a palette change; `gray-500-text` does not. `danger-bg` survives a hue adjustment; `red-bg` lies when the danger hue becomes crimson.
- **Be consistent and hierarchical.** `category.concept.variant.state` or `category-concept-variant`; pick one separator convention for CSS custom properties (`--color-text-primary`) and stick to it.
- **Keep primitive names descriptive, semantic names human-readable.** `cobalt-600` is a map coordinate; `action-primary-bg` is a job.
- **Avoid synonyms and duplicates.** `text-secondary` vs `text-subtle` vs `text-muted` should not all mean roughly the same thing. Define their exact role and usage.
- **Use aliases, not copies.** Themes (dark, high contrast, sub-brand) remap semantic tokens to primitives; don't duplicate every component token per theme.

### What gets tokenised

| Category | Typical tokens | Notes |
| --- | --- | --- |
| **Colour** | Primitives (hue ramps); semantic roles (`canvas`, `surface`, `ink`, `ink-muted`, `border`, `action`, `focus`, `status.*`); optional component tokens; chart palette; overlay/scrim. | Map light/dark/high-contrast themes semantically; store modern colour values plus fallback. |
| **Typography** | Font families, sizes, weights, line heights, tracking, measure; composite text styles (body, lead, h1–h4, caption, label, code). | Use composite tokens (DTCG `$type: "typography"`) so roles stay together. |
| **Space** | A small scale (e.g. 0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px), plus semantic spacing (section padding, gutter, inline gap). | Use 4/8px base as a discipline; allow optical exceptions at the component level with documented reasons. |
| **Size** | Control heights, icon sizes, avatar sizes, container widths, breakpoints, measure (`ch`). | Breakpoints are often better as container/component tokens than global device tokens. |
| **Radius** | Small set (0, 2, 4, 8, 12, 24, full/pill) or a coherent shape system. | Do not use 11 different radii; every radius is part of the brand's shape language. |
| **Border / stroke** | Widths (1px, 2px, focus ring), styles, semantic border colours. | Focus ring is a token; don't bury it in component code. |
| **Elevation / shadow** | 2–4 levels, ideally tinted to the background hue; dark mode may use surface lightness instead. | Fewer levels; avoid random 0 2px 4px rgba(...) everywhere. |
| **Motion** | Durations (fast/base/slow or Material-style roles), easings (enter/exit/move/emphasized/spring if needed), distances, reduced-motion overrides. | Chapter 06 gives starting values. |
| **Opacity** | Disabled, scrim, muted overlays, image overlays. | Disabled opacity must still leave text legible; check contrast. |
| **Layer / z-index** | Named scale: base, sticky nav, dropdown, overlay/scrim, modal, toast, tooltip. | Never arbitrary `z-index: 9999`; tooltips/top layers have rules. |
| **Breakpoints / containers** | Small set based on content and layout shifts; container query sizes per component. | Use `rem`/`em` for media queries where browser zoom should trigger them. |

### Example token file (DTCG-style, simplified)

```json
{
  "color": {
    "cobalt": {
      "600": { "$type": "color", "$value": "oklch(0.48 0.22 264)", "$description": "Primary brand blue" },
      "500": { "$type": "color", "$value": "oklch(0.57 0.21 264)" }
    },
    "paper": {
      "50": { "$type": "color", "$value": "oklch(0.97 0.012 90)" }
    },
    "ink": {
      "900": { "$type": "color", "$value": "oklch(0.19 0.015 70)" }
    },
    "semantic": {
      "canvas": { "$type": "color", "$value": "{color.paper.50}" },
      "ink-primary": { "$type": "color", "$value": "{color.ink.900}" },
      "action-primary-bg": { "$type": "color", "$value": "{color.cobalt.600}" },
      "action-primary-ink": { "$type": "color", "$value": "{color.paper.50}" }
    }
  },
  "space": {
    "4": { "$type": "dimension", "$value": { "value": 16, "unit": "px" } },
    "6": { "$type": "dimension", "$value": { "value": 24, "unit": "px" } },
    "16": { "$type": "dimension", "$value": { "value": 64, "unit": "px" } },
    "section-padding": { "$type": "dimension", "$value": "{space.16}" }
  },
  "type": {
    "body": {
      "$type": "typography",
      "$value": {
        "fontFamily": "Instrument Sans",
        "fontSize": { "value": 1.0625, "unit": "rem" },
        "fontWeight": 400,
        "letterSpacing": { "value": 0, "unit": "px" },
        "lineHeight": 1.55
      }
    }
  }
}
```

*(Illustrative snippet; real files should conform to the full DTCG schema, including required units and group validity.)*

### Semantic token map for light and dark themes

```css
:root {
  color-scheme: light dark;

  /* primitives (OKLCH) */
  --ref-paper-50: oklch(0.97 0.012 90);
  --ref-paper-100: oklch(0.94 0.015 90);
  --ref-ink-900: oklch(0.19 0.015 70);
  --ref-ink-600: oklch(0.43 0.015 70);
  --ref-cobalt-600: oklch(0.48 0.22 264);
  --ref-cobalt-400: oklch(0.67 0.17 264);
  --ref-orange-500: oklch(0.66 0.20 38);

  /* semantic — light */
  --canvas: var(--ref-paper-50);
  --surface-raised: oklch(0.99 0.008 90);
  --ink-primary: var(--ref-ink-900);
  --ink-muted: var(--ref-ink-600);
  --action-bg: var(--ref-cobalt-600);
  --action-ink: var(--ref-paper-50);
  --signal: var(--ref-orange-500);
  --border-subtle: oklch(0.86 0.015 90);
  --focus-ring: var(--ref-orange-500);

  /* motion */
  --dur-fast: 120ms;
  --dur-base: 240ms;
  --dur-slow: 420ms;
  --ease-enter: cubic-bezier(0.05, 0.7, 0.1, 1);
  --ease-exit: cubic-bezier(0.3, 0, 0.8, 0.15);
  --ease-move: cubic-bezier(0.2, 0, 0, 1);
}

:root[data-theme="dark"] {
  --canvas: oklch(0.16 0.012 260);
  --surface-raised: oklch(0.21 0.014 260);
  --ink-primary: oklch(0.94 0.01 90);
  --ink-muted: oklch(0.75 0.012 90);
  --action-bg: var(--ref-cobalt-400);
  --action-ink: oklch(0.14 0.012 260);
  --signal: oklch(0.72 0.17 38);
  --border-subtle: oklch(0.30 0.014 260);
  --focus-ring: oklch(0.82 0.17 95);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    /* same semantic remapping as above; avoid duplicating values by using a shared custom property block or generated CSS */
  }
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --dur-fast: 1ms;
    --dur-base: 1ms;
    --dur-slow: 1ms;
  }
}
```

In production, generate this CSS from a single source of truth (DTCG JSON, Figma variables, Style Dictionary, or your design tooling) so design and code cannot drift. The repository demonstrates the CSS side; teams should pick one pipeline.

## 3. Component architecture

### Anatomy, variants, and API

A well-designed component has:

- **Anatomy:** named parts (container, label, leading icon, trailing icon, helper text, error text, counter, close button, etc.). Only include parts that are needed; each part must have a reason and a fallback when absent.
- **Variants:** meaningful combinations of *intent/hierarchy* (primary, secondary, ghost, destructive), *size* (sm, md, lg where needed), *state* (see matrix), *content density/icon presence*. Avoid combinatorial explosions like `padding=compact|cozy|roomy|spacious × tone=10 colours × radius=4`. Use tokens for spacing and shape so variants stay few.
- **API (design & code):** how content is passed, what is optional, what slots exist, what events are emitted, whether it renders as `<button>` or `<a>`, how it forwards attributes/refs, how it is labelled for assistive tech.
- **Behaviour:** click/keyboard/touch handling, focus behavior, async states, animation, disabled/readonly semantics, controlled/uncontrolled patterns if relevant.
- **Accessibility contract:** role, accessible name computation, keyboard map, ARIA state, announcements, contrast, target size, reduced motion. This belongs in the spec, not in someone's head.

**Composition over configuration.** Prefer composable child components/slots (`<Card><Card.Header>…`) over adding a boolean for every layout variation. A component that takes 30 props is usually three components wearing a trench coat.

### Example: Button spec

| Property | Primary | Secondary | Tertiary / ghost | Destructive |
| --- | --- | --- | --- | --- |
| Purpose | Main action, one per view | Supporting action | Low-emphasis action / toolbar | Irreversible or dangerous action |
| Background | `action-bg` | transparent / surface with border | transparent | `danger-bg` |
| Ink | `action-ink` | `ink-primary` | `action-text` | `danger-ink` |
| Border | none / 1px transparent | 1px `border-strong` | none or subtle | none |
| Hover | predefined darker/lighter semantic token | surface tint + border | surface tint | danger hover token |
| Focus-visible | 2px focus ring + 2px offset, high-contrast on all backgrounds | same | same | same |
| Active | pressed surface/inset, immediate | pressed | pressed | pressed |
| Loading | label stays + spinner/"Saving…", width stable, disabled repeat presses, `aria-busy` | same | same | rare; confirm first |
| Disabled | disabled token, not-allowed cursor, explanation nearby if action seems blocked | same | same | use with care; explain |
| Height / target | md 44–48px visual, ≥44px target | same | same | same |
| Typography | label role, weight 500–600, no wrap if avoidable | same | same | same |
| Icon | optional leading/trailing, 18–20px, optically aligned | same | same | optional |

The spec also lists keyboard behavior (Enter/Space activate `<button>`, links activate with Enter), accessible name rules (visible label preferred; icon-only requires `aria-label` and tooltip), content guidelines (verb + object, sentence case, max label length, loading text), and do/don't examples.

### Component inventory and prioritisation

Do not build 80 components on day one. Start with the smallest set that covers the core flows:

- **Foundations/tokens** (colour, type, spacing, radii, focus, motion).
- **Layout primitives** (container, stack, cluster, grid, section).
- **Typography components** (heading/eyebrow roles, prose styles).
- **Actions:** button, icon button, link.
- **Forms:** field/label/helper/error wrapper, input, textarea, select/combobox, checkbox, radio, switch, file upload, validation summary.
- **Feedback:** inline alert/status, toast, spinner/busy, skeleton, progress.
- **Navigation:** header/nav, footer, breadcrumbs, tabs, pagination, sidebar, mobile drawer.
- **Content containers:** card, list item, table, dialog/sheet, tooltip, accordion, popover/menu.
- **Empty/error/loading patterns** and **page templates**.

Add components when a pattern repeats (rule of three) or when inconsistency creates real user/brand cost. Every component carries maintenance cost; unneeded components are design debt.

## 4. Documentation: write for the next person under deadline

Great system documentation answers, in order:

1. **What is it / when to use it** (and when *not* to).
2. **Live examples** with real content, all states, light/dark, responsive.
3. **Anatomy & anatomy optional parts.**
4. **Content guidelines** (labels, length, tone, error copy).
5. **Interaction & accessibility behaviour** (keyboard, focus, ARIA, announcements).
6. **Design tokens & specs** used by the component.
7. **Code usage** (copy-paste examples, framework notes, props table).
8. **Do / Don't examples** (visual, specific).
9. **Changelog / version / status** (stable, beta, deprecated).

Documentation should live close to the code/examples where possible (Storybook, docs site, Figma linked to code) and be searchable. If a doc has not been updated in a year, mark its freshness rather than letting it mislead.

**Content patterns documentation** matters as much as visual components: how to write an empty state, an error, a confirmation, a pricing table, a case study, a form intro. Many teams tokenise colour but leave copy to chance — which is where brand voice and clarity go to die.

## 5. Governance: a design system is a product and a service

- **Ownership:** a named core team (even if part-time) owns tokens/core components; contributors propose changes via a clear process (issue → proposal → design/code review → release). Avoid "design police" gatekeeping; aim for enablement with guardrails.
- **Contribution criteria:** accessibility AA, responsive behaviour, all states, content rules, dark mode where applicable, tests (visual/interaction/axe), docs, changelog. Accept contributions that meet the bar; help contributors meet it.
- **Versioning & releases:** semantic versioning for the package/tokens; visual changes documented; codemods or migration notes for breaking changes; deprecation policy with timeline.
- **Adoption & feedback:** track component usage, accessibility defects, duplicate implementations, time-to-ship, and pain points from designers/engineers. Treat "system friction" as a product problem.
- **Design–code parity:** one source of truth for tokens; tokens generated into CSS/JS/JSON; visual regression tests; design kit updated from the same release. Drift between Figma and code is a bug.
- **Themes & multi-brand:** keep semantic tokens as the contract; theme files only remap semantics; test every theme with contrast and visual QA. Don't fork components per brand unless structure genuinely differs.
- **Exceptions:** allow a documented "local" exception when a product need falls outside the system, with a note on why and whether it should become a system pattern. A system that cannot be escaped will be bypassed wholesale.

## 6. System QA

Before releasing a component or a theme:

- [ ] All applicable states designed and implemented (default, hover, focus-visible, active, selected, disabled, loading, error, empty, read-only).
- [ ] Content stress-tested (long/short labels, no icon, both icons, wrapped text, RTL/CJK/expanded translations, number extremes).
- [ ] Keyboard, screen-reader name/role/state, focus order/trap/return, target size, contrast verified.
- [ ] Reduced motion and dark/high-contrast variants verified.
- [ ] Responsive behaviour uses container queries or content-driven breakpoints; tested at narrow panel widths and 320px.
- [ ] Tokens used (no raw hex/px/ms except primitives); CSS custom properties documented.
- [ ] Visual regression snapshots and automated axe/a11y checks in CI; manual checks still required.
- [ ] Docs, usage examples, do/don't, changelog updated; migration notes if breaking.
- [ ] Performance: no unnecessary JS, no layout shifts, fonts/assets within budget.

## 7. Common system failure modes

| Failure | Symptom | Fix |
| --- | --- | --- |
| **Token soup** | 400 tokens with overlapping names; nobody knows which to use. | Cut to roles people need; retire unused tokens; documentation with examples per token. |
| **Raw values everywhere** | Components hard-code hex/px; themes break. | Lint for raw values; enforce semantic tokens in review. |
| **Snowflake components** | Every page has its own card/button. | Pattern audit; consolidate via variants/composition; refactor highest-use components first. |
| **God components** | One component with 30 props and 12 visual modes; fragile and confusing. | Split by purpose; compose children; reduce options by using layout primitives/tokens. |
| **Library defaults** | shadcn/Tailwind defaults unmodified; all products look alike. | Customise theme tokens, radius, density, type, states, copy; treat library as raw material. |
| **Docs without behaviour** | Pretty thumbnails, no keyboard/error/loading/content guidance. | Add behaviour, states, a11y, and content sections; make live examples interactive. |
| **No governance** | Contributions stall or bypass; system drifts. | Named owner, clear contribution path, release cadence, adoption feedback loop. |
| **Over-engineering** | Six months building foundations, zero product shipped. | Ship the smallest useful system; evolve from real product patterns; measure time-to-first-page. |

## 8. System exercises

1. **Token audit.** Take a project's CSS. List every unique colour, font size, line-height, radius, shadow, spacing value, and transition duration. Group near-duplicates. Reduce to a coherent token set, and note what decisions you had to make.
2. **Theme remap.** Build semantic tokens for light and dark from the same primitives. Do not duplicate component tokens. Check every text/background pairing for contrast.
3. **Component contract.** Pick a component you use often (button, input, card). Write its anatomy, variants, state matrix, content rules, accessibility contract, and do/don't. Implement the states you usually skip.
4. **Docs test.** Ask someone unfamiliar with your system to build a small form/screen using only the documentation. Watch where they get stuck; fix the docs, not just their understanding.
5. **Dark-mode stress.** Switch a real page to dark mode by changing only semantic tokens. What breaks (images, shadows, charts, brand colour, logos)? Fix at the right layer.

## 9. Systems checklist

- [ ] Tokens exist in three tiers (primitive → semantic → component) with role-based names; components use semantic tokens only.
- [ ] Token source of truth generates CSS (and other platforms if needed); no manual drift with Figma.
- [ ] Typography roles, colour roles, spacing, radii, borders, elevation, motion, z-index, and breakpoints tokenised.
- [ ] Light/dark/high-contrast themes remap semantics; every theme passes contrast and visual QA.
- [ ] Component inventory is small, prioritised, and covers all core flows and states; every component has anatomy, variants, content rules, a11y contract, code examples, changelog.
- [ ] Layout primitives and content patterns are documented alongside components.
- [ ] Governance: owner, contribution process, accessibility acceptance criteria, semver/release, deprecation, adoption feedback, exceptions path.
- [ ] Automated checks (axe, visual regression, lint for raw values) run in CI; manual QA remains required.
- [ ] System docs are usable by a newcomer under deadline; examples use real content.
- [ ] The system ships value early: smallest useful foundation first, evolved from real product needs.

---

### Sources and further study for this chapter

- Design Tokens Community Group: [Design Tokens Format Module 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028); [Color Module 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-color-20251028); [Stable specification announcement (Oct 2025)](https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version); [GitHub: design-tokens/community-group](https://github.com/design-tokens/community-group).
- Material Design 3: [Design tokens overview](https://m3.material.io/foundations/design-tokens/overview); [Color roles](https://m3.material.io/styles/color/roles); [Typography](https://m3.material.io/styles/typography).
- Brad Frost, *Atomic Design* (atoms → molecules → organisms → templates → pages).
- Component state references: [Texas Design System: Interaction States](https://dir.texas.gov/txds/accessibility/interaction-states); [Uber Base states](https://base.uber.com/6d2425e9f/p/65ae6d); [Dynatrace interaction states](https://developer.dynatrace.com/design/foundations/interaction-states/).
- W3C WAI-ARIA Authoring Practices Guide (APG) patterns for components (tabs, dialogs, comboboxes, switches, etc.): [w3.org/WAI/ARIA/apg](https://www.w3.org/WAI/ARIA/apg/).
- WCAG 2.2 [Name, Role, Value 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html), [Status Messages 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
