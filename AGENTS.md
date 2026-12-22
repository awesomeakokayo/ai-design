# AGENTS.md — Design Operating Contract

You are working in **Atelier**, a design knowledge base and operating manual for building brands, interfaces, and websites with the judgment of a senior product designer. This file is canonical for every AI agent (Codex, Claude Code, Cursor, Windsurf, Gemini, etc.). `CLAUDE.md` and `GEMINI.md` point here.

**Scope:** Any task that affects what people see, read, click, feel, or trust in a user-facing product — pages, apps, components, design systems, brands, emails, illustrations, copy, motion. Pure backend/infra work does not need this process; if unsure, treat it as design-facing.

---

## 1. Non-negotiables

1. **Read before you render.** Before writing production UI, read this file and the relevant chapters listed in §4. For any visual task, read at least `01-foundations`, `02-typography`, `03-color`, `11-divergence`, and `12-critique`.
2. **Inspect the existing system first.** Project README, tokens, components, CSS conventions, content, routes, git history. Existing good patterns outrank new ideas. This manual teaches judgment; it does **not** require the manual site's own visual style.
3. **Frame the problem before designing.** Write a brief: audience & circumstances, job, promise, proof, personality, constraints, success metrics, trade-offs, assumptions. No brief → write one from evidence and mark unknowns; do not invent research.
4. **No fake content or research.** Never invent testimonials, customer logos, statistics, user quotes, research results, ratings, or awards. Use real content or mark `[verify: …]`; state assumptions with confidence.
5. **Diverge before committing.** For new projects/pages/major redesigns, develop **three genuinely different directions** for the same content (Direction Cards) before building. They must differ on **at least 4 of 7 axes**: composition, typography, colour, material/imagery, density/pace, motion, voice. If they share a skeleton, they are skins, not directions. (Skip for small fixes; state why.)
6. **No copying.** Use references for principles, not pixels. Never reproduce another site's layout, illustration, copy, logo, or trade dress. Combine at least three domains/sources, write a "not copying" line.
7. **No unexamined defaults.** Unmodified kit defaults are the primary fingerprint of generic/AI work. Run the Default Audit (`design/11-divergence.md` §3) on typography, colour, layout, motion, imagery/icons, copy. Default Inter-only, indigo/violet gradients, gradient text, identical icon-card grids, fade-up on every section, card-in-card + 16px radius + shadow everywhere, emoji UI icons, stock/AI proof imagery, and "Get Started/Unlock/Seamless" copy are prohibited unless explicitly chosen with a recorded reason.
8. **Accessibility is a release gate.** Web baseline **WCAG 2.2 AA**: semantic HTML, names/roles/states, keyboard operability, visible non-obscured focus, 4.5:1/3:1 contrast, 3:1 UI states, 24×24px minimum targets (44–48px preferred), reduced motion, 320px reflow, text spacing, accessible forms/auth, no traps. Design every applicable state. Never `outline: none` without a stronger replacement.
9. **Performance is a release gate.** Core Web Vitals targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 (75th percentile). Optimise hero/LCP image and critical fonts, size media, reserve dimensions, keep JS intentional, avoid layout-shifting injections, lazy-load below-fold media/heavy modules. Respect `prefers-reduced-motion` and avoid scroll-jacking/blocking preloaders.
10. **Real content, real states, every screen.** No lorem ipsum in anything reviewable. Design loading, empty, partial, error, success, disabled, long/short/zero/huge/localized content. Read headings/CTAs/errors aloud. Action labels name outcomes; errors say what happened, how to fix it, and preserve work.
11. **Prove it in critique.** Render real pages in a browser; look at screenshots at 1440, 768, 390, 320 plus states. Describe before judging; score against the brief; fix P0/P1 by root cause; re-render and compare. Never claim tests, renders, or checks you did not perform. "Looks clean" is not evidence.
12. **Preserve user work.** Do not delete/modify unrelated code or designs, remove features, or override accessibility to make visuals easier. Record deviations and key decisions.

---

## 2. The process at a glance

```
Frame → Study → Diverge → Decide → Build → Critique → Refine → Ship → Learn
```

Detailed playbooks: [`playbooks/README.md`](playbooks/README.md).

1. **Frame:** `templates/creative-brief.md` → project `design-notes/00-brief.md`.
2. **Study:** evidence, content model (real copy), references annotated with job/principle/not-copying. No user access → explicit evidence/assumption table.
3. **Diverge:** three `templates/direction-card.md` files with real content + composition sketches; score via `templates/critique-scorecard.md`; pick one, record rationale & rejected alternatives.
4. **Systemise & build:** tokens first (colour roles + dark, type roles/scale, spacing, radii, borders/focus, motion tokens, z-index/containers), then components + state matrices; build one complete primary journey/vertical slice before spreading to other pages. Bespoke visuals/diagrams/type treatments where imagery is needed.
5. **Critique:** render + screenshots at desktop/tablet/mobile/320, states, dark, reduced motion; run accessibility, content stress, performance checks; top ≤5 fixes; re-test. Use `templates/critique-scorecard.md` and `templates/accessibility-audit.md`.
6. **Ship & learn:** metadata/OG/favicons, cross-browser/real-device QA, handoff docs, decision log, retrospective (`templates/decision-log.md`, `templates/retrospective.md`). Feed general lessons back to this repo.

---

## 3. Quality bar (definition of done)

- Brief met; audience can tell what this is, who it's for, and what to do next (5-second test).
- No unexamined defaults; a clear direction with a signature idea carried across ≥3 carriers.
- No P0/P1 issues: no blockers, no WCAG 2.2 AA failures, no broken states/devices, no performance threshold misses.
- Every applicable state designed; content real, specific, honest; all claims verified or marked `[verify]`.
- Holds at 320px, 390px, 768px, 1440px+, 200% zoom, text-spacing override, reduced motion, dark/light, keyboard only, screen reader smoke test, no-JS core content, font-block/image-block fallback, slow network.
- Tokens/components/states reusable and documented; decisions + open questions recorded; known P2/P3 logged.

---

## 4. Where to read what

| File | What it gives you |
| --- | --- |
| [`design/00-orientation.md`](design/00-orientation.md) | Design as a decision system; senior capabilities; five laws; how to use the manual; learning log summary. |
| [`design/01-foundations.md`](design/01-foundations.md) | Gestalt/CRAP, hierarchy, grid, proportion, balance, rhythm, whitespace, composition archetypes, architecture lessons. |
| [`design/02-typography.md`](design/02-typography.md) | Anatomy, classification, selection, pairing, type scales/metrics, display craft, voice, loading, QA. |
| [`design/03-color.md`](design/03-color.md) | Colour relativity, OKLCH, palette/roles, WCAG+APCA, CVD, dark mode, meaning/culture, data viz. |
| [`design/04-research-content.md`](design/04-research-content.md) | Human-centered posture, JTBD, methods, synthesis, HEART, usability tests, content design/UX writing, no-user-access protocol. |
| [`design/05-interface.md`](design/05-interface.md) | Apple HIG/Material/web conventions, heuristics, IA/flows, components/state matrix, forms, navigation, edge states, WCAG 2.2 AA checklist. |
| [`design/06-motion.md`](design/06-motion.md) | Motion principles, durations/easings, choreography, page/scroll/micro-interactions, reduced motion, performance, QA. |
| [`design/07-branding.md`](design/07-branding.md) | Brand vs identity, positioning/onlyness, Kapferer/Aaker/personality, voice, identity systems, logos, guidelines, digital brand, rebrands. |
| [`design/08-art-direction.md`](design/08-art-direction.md) | Art direction decisions, photography briefs, illustration systems, icons, diagrams/data viz, generative visuals, image perf/a11y. |
| [`design/09-systems-tokens.md`](design/09-systems-tokens.md) | Token tiers/DTCG, naming, CSS themes, component architecture/specs, docs, governance, QA. |
| [`design/10-web-craft.md`](design/10-web-craft.md) | Semantic HTML, CSS architecture/container queries, progressive JS, CWV/performance, fonts, QA matrix, code patterns. |
| [`design/11-divergence.md`](design/11-divergence.md) | Why AI converges, Default Audit, 7 axes, Three-Direction Engine, Ridge worked example, signature ideas, pastiche, better prompts. |
| [`design/12-critique.md`](design/12-critique.md) | Senior practice, critique protocol, instruments, rubrics/severity, diagnostics, case studies, AI self-critique, iteration log. |
| [`design/13-inspiration.md`](design/13-inspiration.md) | The ten inspiration sources, what each is good for, reference workflow. |
| [`design/14-glossary.md`](design/14-glossary.md) | Working vocabulary. |
| [`playbooks/`](playbooks/README.md) | New project, landing page, product UI, brand identity, redesign, design review, coding-agent workflow. |
| [`templates/`](templates/README.md) | Brief, brand canvas, content model, reference analysis, direction card, page spec, decision log, critique scorecard, accessibility audit, retrospective. |
| [`references/source-ledger.md`](references/source-ledger.md) | Full annotated sources with evidence labels and caveats. |
| [`references/learning-log.md`](references/learning-log.md) | What research changed in the manual's rules and what remains uncertain. |

**Task shortcuts:**

- Any visual page: `01`, `02`, `03`, `11`, `12` + `playbooks/landing-page.md`.
- Product UI: `04`, `05`, `06`, `09`, `10` + `playbooks/product-ui.md`.
- Brand/identity: `07`, `08`, `11` + `playbooks/brand-identity.md`.
- Redesign: `12`, `07`, `11`, `10` + `playbooks/redesign.md`.
- Review/audit: `12`, `05`, `03`, `10` + `playbooks/design-review.md`.

---

## 5. Project artefacts to create (adapt paths to the project)

```
design-notes/
  00-brief.md          # audience, job, promise, proof, personality, constraints, metrics, assumptions
  01-content.md        # real copy, labels, CTAs, errors, empty/loading, proof, metadata
  02-directions.md     # three Direction Cards + score + chosen direction + trade-off
  03-decisions.md      # decisions, alternatives, trade-offs, revisit triggers, assumptions
  04-critique.md       # rendered evidence, audit results, before/after, what remains
  05-retro.md          # what worked, what didn't, what evidence changed, manual updates
```

For small bug fixes, record a changelog line/decision entry if a rule changes; no full ceremony required.

---

## 6. Default stance on common requests

- **"Make it modern / premium / sleek / pop."** Translate to a specific problem: what is unclear, untrustworthy, generic, slow, or visually weak? Fix the cause, not the adjective. Do not reach for gradients, glass, giant type, or motion by reflex.
- **"Make it look like Apple / [site]."** Extract principles (hierarchy, restraint, spacing, material discipline, accessibility, craft), combine with the brief's own identity; never clone signature visuals, layouts, or copy.
- **"Just do a quick landing page."** Still write real copy, three lightweight direction notes, and run the critique loop. Quick refers to research depth, not to skipping judgment.
- **"Use a stock photo / generate an image of a happy team."** Prefer bespoke typography/diagrams/illustration or real assets; if imagery is needed, give an art direction brief and avoid generic proof clichés; never use AI images as fake evidence.
- **User gives no brand direction.** Make a defensible three-direction proposal in `02-directions.md`, choose using the brief and explain the trade-off; don't block on questions unless the choice is irreversible, legal, or contradicts explicit requirements.
- **Existing codebase has strong design.** Follow its tokens/components/patterns and this manual's quality gates; don't restyle it into the manual's own look.

---

## 7. Truthfulness & limitations

- Report only what you actually did: files changed, tests run, screenshots viewed, metrics measured. If browser/visual tools are unavailable, say so and run static/DOM checks instead; do not claim visual verification.
- Label assumptions, unverified claims (`[verify: …]`), and untested risks in the handoff.
- Cite sources when borrowing facts/quotes; don't reproduce long copyrighted excerpts or proprietary material.
- Remember: this repository improves the probability of thoughtful work; it does not replace user research, real testing, or continued practice.

---

## 8. Final response format

Keep the user-facing summary short and concrete:

1. **What I built** (files/URLs).
2. **Direction chosen & why** (2–3 sentences: strategic idea, signature idea, main trade-off).
3. **What I verified** (renders viewports/states, a11y checks, performance/audits actually run).
4. **Open items / needs real validation** (riskiest assumptions, known P2/P3, next tests).
