# Playbook · How a Coding Agent Should Use This Repository

This is the operational loop for AI coding agents (Claude Code, Codex, Cursor, Windsurf, etc.) working on any design-facing task. `AGENTS.md` is the canonical summary; this playbook expands it.

## 0. Classify the task

| Task type | Examples | Required process |
| --- | --- | --- |
| **Small change / bug fix** | Fix contrast of one label, adjust a button label, add missing focus style, repair mobile overflow. | Read relevant chapter section; inspect; fix; re-test. No full three-direction process needed. |
| **New page / landing page** | Marketing page, campaign, pricing page, portfolio. | Brief + content → 3 directions → commit → build → critique. |
| **New project / site** | Multi-page site, app, brand + web. | Full playbook `new-project.md` + `landing-page.md`/`product-ui.md`. |
| **Product UI / flow** | Dashboard, forms, onboarding, settings, states. | `product-ui.md`; state matrix mandatory; accessibility/manual testing mandatory. |
| **Brand / identity** | Logo, identity system, guidelines, rebrand. | `brand-identity.md`; strategy canvas first; 3 territories; real applications; rollout. |
| **Redesign** | Existing site/product refresh or restructure. | `redesign.md`; evidence + equity audit; migration plan. |
| **Review / audit** | Critique a design, accessibility/UX review. | `design-review.md`; evidence-based report; no fabricated tests. |

If the task is purely backend/logic with no user-facing design impact, say so and skip design ceremony. If you're unsure, treat it as design-facing.

## 1. Load the right knowledge

Always read `AGENTS.md` first. Before writing production UI code, read the relevant chapters **fully**:

- Any visual task: `01-foundations.md`, `02-typography.md`, `03-color.md`, `11-divergence.md`, `12-critique.md`.
- Interfaces: `04-research-content.md`, `05-interface.md`, `09-systems-tokens.md`, `10-web-craft.md`.
- Motion: `06-motion.md`.
- Brand/identity: `07-branding.md`, `08-art-direction.md`.
- Inspiration/research methods: `13-inspiration.md` and `references/source-ledger.md`.
- Sourcing images, 3D, textures, icons, fonts or code: `playbooks/source-and-remix-assets.md`, `design/08-art-direction.md` §7, `references/source-ledger.md` §8.

Also inspect the project's existing design system, tokens, components, conventions, README, and git history before inventing anything new — **including existing and licensed assets** (photos, 3D/CAD, icons, fonts, illustrations, code). **Consistency with an existing good system outranks importing this manual's own visual style.** This manual teaches judgment; its homepage art direction is *one* example, not the required look.

## 2. Before coding: brief, content, directions

Create a `design-notes/` folder in the project (or use the existing docs location) with:

1. **`00-brief.md`** — from `templates/creative-brief.md`: audience, job, promise, proof, personality, constraints, success metrics, trade-offs, assumptions (labelled; no invented research).
2. **`01-content.md`** — real copy: proposition, headings, CTAs, section copy, labels/errors/empty/loading, proof (verified or `[verify]`), metadata. No lorem ipsum in anything reviewable.
3. **`assets.md`** — from `templates/asset-ledger.md`: asset audit (project/client assets + licensed sources considered) and a ledger row for every sourced image, 3D model, texture, icon, font, sound or code asset: source URL, creator, licence + URL, download date, required attribution, modifications, restrictions, status. Add `CREDITS.md` where attribution is required or good practice. If nothing is sourced, state the audit and why.
4. **`02-directions.md`** — for new/major work, three Direction Cards (`templates/direction-card.md`) differing on ≥4/7 axes, with composition sketches/descriptions, material plans (sourced vs. bespoke) and signature ideas; scores and chosen direction rationale. (For small fixes, skip and state why.)
5. **`03-decisions.md`** — as you build: key decisions, token choices, deviations from existing system, open questions.

If you have browser access to reference/inspiration sites, gather 3–6 annotated references across domains; if not, use only what you've actually read and say so. Do not claim to have looked at things you haven't.

## 3. Commit to a direction, then systemise

- State the chosen direction in one sentence (name + strategic idea + signature idea).
- Define tokens first (colour roles incl. dark mode, type roles/scale, spacing, radii, borders, focus, motion durations/easings, z-index/containers). Reuse existing tokens when present; add only what the direction needs.
- Build **vertical slices**: one complete primary journey/page end-to-end with real content, all states, responsive, accessible, performant. Then extend to other pages.
- Build reusable components with state matrices and accessible semantics (button/link, labels, focus-visible, errors, loading, empty). Avoid hard-coded values inside components.
- **Steal like an artist, then transform.** Audit and source real images, 3D models, textures, icons, fonts and code under usable licences before building weak placeholders; reserve bespoke work for the signature idea or where no suitable asset exists. Verify the exact item licence; never use Google/Pinterest images without provenance, never scrape sites that forbid it, never feed restricted assets into AI training, and never pass others' work off as yours. **Transform every download** (crop, grade, re-light, re-texture, composite, overlay, tokenise) so it belongs to the art direction; record it in `assets.md` and `CREDITS.md`. A raw download is raw material, not a finished design.
- Bespoke visuals: diagrams/illustration/type treatments/SVG/icons/patterns/3D scenes that serve the signature concept. Do not fall back on generic stock clichés, AI gloss, raw downloads, icon tiles, or random gradients. Never use emoji as UI icons. For 3D: GLB/glTF + compression, budget, lazy-load, poster/2D fallback, accessible description, reduced-motion static state.
- Motion: implement only with named intent and tokens; transforms/opacity; respect `prefers-reduced-motion`; no scroll jacking; no blocking preloader.
- Copy: write with voice principles; concrete verbs, no buzzword clusters; error/empty/loading/success messages specific; real proof only.

## 4. Critique loop with real rendering (mandatory)

Use a real browser (Playwright, Chrome/Chromium) and/or dev server with screenshots. If browser tooling truly isn't available, say so explicitly and perform static/DOM-level checks; never pretend you visually verified.

1. **Render** at 1440, 768, 390, 320; capture key states (focus-visible, menu, modal, form error, empty/loading, dark, reduced motion). Look at the images yourself, not just the DOM.
2. **Describe** what you see in 5 sentences; compare with the brief and chosen direction. Name at least 3 concrete defects/opportunities.
3. **Audit**:
   - Automated: axe/accessibility scan if available; HTML validity; console errors; link checks; Lighthouse if available.
   - Contrast: check every text/background and UI state against WCAG 2.2 AA; large/hero text with APCA as second opinion.
   - Keyboard: tab through; focus visible; menu/dialog focus trap/restore; skip link.
   - Responsive: no unintended horizontal overflow at 320; tap target sizes; images/crops.
   - Motion: `prefers-reduced-motion: reduce` via emulation; no autoplay/looping distractive motion; no hidden content.
   - Performance: image dimensions/weights/formats; font loading; JS bundle; layout shift; long tasks.
   - Content: read headings/CTAs/errors aloud; check no placeholder/fake claims/broken grammar; OG/favicon/metadata.
   - Assets & licences: every sourced asset has a ledger row and required credit is live; check transformations/visual coherence, image/3D weights and fallbacks, alt text/captions, no unknown-provenance or editorial-only assets in commercial use.
4. **Fix the top 3–5 issues by root cause** (direction → content → hierarchy/type/colour → interaction → a11y/perf → polish). Re-render and compare before/after. Repeat until no P0/P1, and no rubric criterion <2 without a recorded plan.
5. **Record** in `design-notes/`:
   - `04-critique.md` (or sections in decisions): before/after screenshots or paths, what was found, what changed, what remains, what wasn't verified.
   - `05-retro.md`: what looked generic/default, which choice worked, what evidence changed your mind, what you'd do differently.

## 5. Hard rules (do not violate without explicit user approval and recorded rationale)

- **No unexamined defaults**: default Inter-only, unmodified Tailwind/shadcn/indigo palette, gradient text, identical 3-card sections, fade-up wallpaper, icon tiles, emoji UI icons, generic stock clichés or AI proof imagery, raw downloads, etc., are disallowed unless deliberately chosen for a stated reason.
- **No fake content/research**: never invent testimonials, statistics, customer logos, study results, or user quotes. Label assumptions and `[verify]` facts.
- **Good theft only; no plagiarism**: borrow ideas from many sources and real assets under usable licences; study, credit, remix, transform and add value. Never reproduce one source's layout, illustrations, proprietary copy, logos, or trade dress; never pass others' work off as your own; never ship an asset with unknown provenance or a licence you have not read.
- **Accessibility is a gate**: semantic HTML, labels, alt text, keyboard operability, visible focus, WCAG AA contrast, reduced motion, 320px reflow, target sizes, accessible forms/auth. Do not ship known P0/P1 a11y issues.
- **Performance is a gate**: optimise hero/LCP image and fonts, avoid layout shift, keep JS intentional, respect budgets; no heavy libraries for simple effects.
- **No fake verification**: only claim tests/renders/checks you actually performed. State limitations.
- **Preserve existing good work**: use existing tokens/components/patterns where they exist; don't rewrite unrelated code; don't remove features/accessibility to make visuals easier.
- **Motion restraint**: no scroll-jacking, blocking preloaders, autoplay audio, or motion that hides content/meaning without static equivalent.
- **Ask only when necessary**: prefer making a documented, defensible assumption over blocking on questions; but ask if a decision is truly irreversible, legally sensitive, or contradicts the user's explicit requirements.

## 6. Handoff

At the end, leave:

- Working, tested implementation (dev server/build command documented).
- `design-notes/` with brief, content, asset ledger, directions, decisions, critique, retrospective; `CREDITS.md` if any third-party assets are used.
- Tokens/components documented in the project's existing style (or a short `design-notes/design-system.md`).
- A short summary to the user: what you built, the chosen direction and why, what you tested, what remains / needs user validation, and the biggest risk.

## 7. Quick checklist

- [ ] `AGENTS.md` + relevant chapters read.
- [ ] Existing design system/context inspected first.
- [ ] Brief, real content, assumptions separated; 3 directions for new/major work; direction chosen and documented.
- [ ] Tokens + components + states built; signature idea carried through; Default Audit clean.
- [ ] Real browser renders at 1440/768/390/320 + states looked at; critique loop run and fixes re-tested.
- [ ] WCAG 2.2 AA checks, reduced motion, 320px, contrast, keyboard, content extremes, performance/budgets verified (or limitations stated).
- [ ] No fake data/copied work/fake verification.
- [ ] Decision log, critique notes, retrospective written; handoff summary includes open risks.
