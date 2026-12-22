---
name: atelier-design
description: Designs brands, websites, landing pages, and product interfaces with senior-level judgment using the Atelier manual. Use whenever a task affects what people see, read, click, feel, or trust — new pages, redesigns, UI components, design systems, brand identities, copy, or design reviews — before writing production UI and before claiming the work is done.
---

# Atelier Design

A design operating skill. This file is the short workflow; `AGENTS.md` at the repository root is the full contract, and the chapters in `design/` hold the depth.

**Root paths in this skill are relative to the repository root** (`.cursor/skills/atelier/SKILL.md` → `../../../`).

## When to use

Use for any user-facing design work: websites, landing pages, apps, dashboards, components, forms, design systems, brand/identity, copy, motion, or design review. Pure backend/infra work does not need this workflow.

## Non-negotiables

1. **Read first.** Read `AGENTS.md`, then relevant chapters, before production UI. Minimum for any visual task: `design/01-foundations.md`, `02-typography.md`, `03-color.md`, `11-divergence.md`, `12-critique.md`. Add `05-interface.md`, `06-motion.md`, `09-systems-tokens.md`, `10-web-craft.md` for product UI; `07-branding.md`, `08-art-direction.md` for brand work.
2. **Inspect the existing system.** Reuse its tokens/components/conventions. Do not apply this repo's visual style to other products.
3. **No fake content.** Never invent research, quotes, stats, testimonials, logos or awards. Mark unknowns `[verify: …]`.
4. **Diverge then commit.** For new/major work, write **three Direction Cards** using the same real content that differ on ≥4 of 7 axes (composition, typography, colour, material/imagery, density/pace, motion, voice). Score against the brief; commit to one; record trade-offs. Skip for small fixes.
5. **No unexamined defaults.** Run the Default Audit in `design/11-divergence.md` §3. No default Inter-only, indigo gradients, gradient text, icon-card grids, fade-up on every section, card-in-card shadows, emoji UI icons, stock/AI proof imagery, or vague "Get Started/Unlock" copy without a recorded reason.
6. **Accessibility = release gate.** WCAG 2.2 AA: semantic HTML, names/roles/states, keyboard, visible non-obscured focus, 4.5:1 / 3:1 contrast, 3:1 UI states, targets ≥24px (44–48px preferred), reduced motion, 320px reflow, text spacing, accessible forms/auth. Design every applicable state.
7. **Performance = release gate.** Targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (75th percentile). Optimise hero/fonts/images, reserve dimensions, keep JS intentional, no blocking preloaders or scroll-jacking.
8. **Prove it in critique.** Render real pages in a browser; look at screenshots 1440/768/390/320 + states; run keyboard/contrast/zoom/reduced-motion/content-stress/performance checks; fix P0/P1 root causes; re-render and compare. Never claim a check you did not run.

## Workflow

```
Frame → Study → Diverge → Decide → Build → Critique → Refine → Ship → Learn
```

1. **Frame:** create `design-notes/00-brief.md` from `templates/creative-brief.md` (audience, job, promise, proof, personality, constraints, metrics, trade-offs, assumptions).
2. **Study:** write `design-notes/01-content.md` with real copy, labels, errors, empty/loading/success, proof, metadata. Gather 3–6 annotated references from different domains (job + principle + not-copying). Read `design/13-inspiration.md` if browsing is needed.
3. **Diverge & decide:** create `design-notes/02-directions.md` with three `templates/direction-card.md` cards and score them using `templates/critique-scorecard.md`. Choose one; record rejected options.
4. **Systemise & build:** tokens first (semantic colour roles incl. dark, type roles, spacing, radii, borders/focus, motion tokens), then components/states. Build one complete vertical slice end-to-end before spreading. Real copy, bespoke diagrams/illustration/type where needed, semantic HTML, progressive JS, accessible states.
5. **Critique:** render screenshots + run the checks (see `templates/critique-scorecard.md`, `templates/accessibility-audit.md`). Fix top ≤5 issues by root cause; re-render. Repeat until no P0/P1.
6. **Ship & learn:** metadata/OG/favicon, cross-browser/device QA, decision log (`templates/decision-log.md`), retrospective (`templates/retrospective.md`), honest handoff.

## Task-specific playbooks

- New site/project → `playbooks/new-project.md`
- Landing page → `playbooks/landing-page.md`
- Product UI / flows → `playbooks/product-ui.md`
- Brand / identity → `playbooks/brand-identity.md`
- Redesign → `playbooks/redesign.md`
- Review / audit → `playbooks/design-review.md`
- Agent day-to-day loop → `playbooks/coding-agent-workflow.md`

## Quality bar (done means)

- Brief met; a fresh viewer can tell what this is, who it's for, and what to do next.
- Chosen direction + signature idea carried across ≥3 carriers; Default Audit clean.
- No P0/P1; WCAG 2.2 AA checks pass; performance targets met; every applicable state designed.
- Holds at 320–1440+, 200% zoom, text-spacing override, reduced motion, dark/light, keyboard only, no-JS core content, font/image fallback, slow network.
- Tokens/components documented; decisions + open questions recorded; final summary reports only checks actually run and names what still needs real validation.

## Reference files

- `AGENTS.md` — full operating contract
- `design/00-orientation.md` — how a designer thinks; how to use the manual
- `design/11-divergence.md` — Default Audit, 7 axes, Three-Direction Engine, Ridge worked example, better prompts
- `design/12-critique.md` — critique protocol, rubrics, severity, agent self-critique
- `design/05-interface.md` — state matrix + WCAG 2.2 AA working checklist
- `templates/` — all working templates
- `references/source-ledger.md` — evidence-labelled sources and caveats
