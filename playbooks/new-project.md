# Playbook · New Project, End to End

Use for a new website, product surface, or brand+site engagement. Scale the ceremony to the size of the project; never skip framing, divergence, or critique entirely.

## Phase 0 — Contract & constraints

**Inputs:** request, stakeholders, budget/timeline, technical context, existing brand assets.

1. Restate the request as a **design problem** (not an output order): who, job, obstacle, promise, success metric, constraints, trade-offs.
2. List **hard constraints** (stack, brand, legal, deadline, accessibility) and **soft preferences** (stakeholder taste) separately.
3. Name **unknowns/assumptions** with confidence and how you'll test them. If access to users is unavailable, say so; do not invent research.
4. Agree the **definition of done** (quality bar, pages/flows in scope, accessibility level, performance targets, review cadence).

**Deliverable:** `design-notes/00-brief.md` from [`templates/creative-brief.md`](../templates/creative-brief.md).
**Gate:** A stranger can read the brief and explain what success looks like.

## Phase 1 — Study

1. **Evidence:** existing analytics/search/support data, current site/product, customer language, stakeholder interviews, public research/standards. Keep a source ledger.
2. **Category & analogues:** audit 5–8 competitors/adjacent products. Note conventions (table stakes), clichés, gaps. Look outside the web too.
3. **Content:** inventory real copy/assets; list required content by surface; note what is missing/must be authored/verified. Write the core copy (proposition, H1, deck, CTAs, proof, key sections, labels).
4. **Technical reconnaissance:** framework, routing, styling system, component library, fonts/images, performance baseline, browser support, CMS, analytics/consent, auth/payment integrations.
5. **User model:** jobs, top tasks, anxieties, entry points, mental model. If possible, talk to 3–5 real people; otherwise label assumptions.
6. **Asset audit:** inventory existing client/project assets (photos, product renders, 3D/CAD, icons, fonts, brand illustrations, code); identify what can be sourced under usable licences (CC0, stock, open-source, museum open access) and what must be bespoke for the signature idea. Record provisional sources/licences in `design-notes/assets.md` (`templates/asset-ledger.md`); read `playbooks/source-and-remix-assets.md`.

**Deliverables:** `design-notes/01-research.md` (source ledger, audit matrix, jobs/tasks, content model, assumptions, success metrics) and `design-notes/assets.md` (asset audit + ledger).
**Gate:** Content and key flows are understood; riskiest assumptions are explicit.

## Phase 2 — Diverge

1. Define **3 strategic postures** (Trusted / Translated / Unexpected or equivalent).
2. Fill a [`direction-card.md`](../templates/direction-card.md) for each: composition, type, colour, material/imagery (what is sourced/licensed vs. bespoke), motion, voice, signature idea, risk, "not copying / good theft plan."
3. Make a fast visual/verbal sketch or style frame for each using **real content at desktop and mobile widths**.
4. Score against the working rubric (Chapter 12); compare shapes, not just totals.
5. Choose a lead direction; record rejected alternatives and why. Do not average into mush unless the hybrid is re-evaluated as its own direction.

**Gate:** Directions differ on ≥4/7 axes; chosen direction has a signature idea and a documented trade-off.

## Phase 3 — Systemise

1. Translate the direction into tokens: palette roles (light/dark), type scale/roles, spacing, radii, borders/elevation, motion durations/easings, focus/state colours. Use DTCG/JSON or code as source of truth.
2. Define **components & states** needed for scope; start with layout primitives, type/buttons/links, forms, feedback, navigation, content containers, templates.
3. Design key **flows and screens** as vertical slices (not just homepage comps): landing → conversion, core product task, forms/errors, empty/loading states, permissions, 404, confirmation.
4. Create **art direction assets**: source real material under usable licences (photos, 3D, textures, icons, illustrations, fonts, code), log each in the asset ledger, then transform and integrate it (crop, grade, re-light, re-texture, composite, overlay) alongside bespoke signature work — diagrams, illustration, type treatment, OG/social cards, favicons. If no photo budget, source CC0/open-access material and/or make typography/diagram/illustration carry the identity. No raw downloads or hotlinks; credit in `CREDITS.md`.
5. Write **content** for every priority surface; error/empty/loading/confirmation microcopy; metadata. Use `[verify: …]` for claims rather than inventing facts.
6. Document components (anatomy, states, content, a11y contract) and tokens in the project's `design-notes/`.

**Gate:** System covers all in-scope flows/states; tokens compile; no placeholder content in reviewable designs.

## Phase 4 — Build a vertical slice

1. Implement tokens, global styles/layout, header/footer, and **one complete primary journey** end-to-end before spreading across pages.
2. Semantic HTML, accessible components, real content, responsive layout with container queries/fluid type, images optimised, fonts preloaded/subset, reduced-motion variants, metadata/OG.
3. Add motion as designed; keep transforms/opacity, respect reduced motion, ensure interruptibility, measure INP.
4. Use progressive enhancement; no empty shell.

**Gate:** Vertical slice works keyboard-only, at 320/390/768/1440, with reduced motion, and with real content; Lighthouse/CWV reasonable.

## Phase 5 — Critique loop

Run at least two full rounds (see `design-review.md`):

1. Screenshot actual pages at 1440, 768, 390, 320 + states (focus, menu, modal, error, empty, loading).
2. Describe → evaluate against brief/rubric → diagnose root causes → fix top ≤5 issues.
3. Run audits: keyboard, screen reader smoke, zoom/reflow, text spacing, contrast/CVD, reduced motion, content stress, link/HTML checks, performance trace, no-JS/font-block.
4. Compare before/after. Preserve strengths; stop rewriting what works.
5. Re-test after every structural fix.

**Gate:** No P0/P1; scorecard ≥3 on every criterion or documented exception; WCAG 2.2 AA checks pass; CWV targets met or measured plan.

## Phase 6 — Ship & learn

1. Final QA on real devices/browsers; metadata/sitemap/robots/redirects; analytics/consent working; error pages; share previews.
2. Handoff: decision log, token/component docs, content ownership, known issues, next steps, how to run tests/deploy.
3. Post-launch: monitor Web Vitals/errors/funnel/feedback; run usability tests with real users; fix observed issues.
4. Retrospective: what looked generic, what decision worked, what evidence changed your mind, what to add/change in this manual.

**Output artefact:** `design-notes/05-retro.md` from [`templates/retrospective.md`](../templates/retrospective.md) if available, or a short section in the decision log.
