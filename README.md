# Atelier

### Taste is trained. Judgment is practiced. Design is decided.

**Atelier is a design education and operating system for AI agents — and the people who direct them.** It exists because undirected AI design converges on the statistical average: clean, polished, interchangeable, full of defaults nobody chose. This repository gives an agent the standards, vocabulary, process, and critique habits of a senior product designer, so it can make work that is **specific, coherent, useful, accessible, and memorable** — and explain why.

It is not a list of banned trends, a UI kit, or a house style. It is a field manual for making decisions.

![Atelier home page — cobalt editorial hero with Bodoni Moda and Instrument Sans](docs/preview/hero.png)

*One brief, three hands — the site's live "Ridge" specimen renders the same content in three different art directions:*

| Ledger — trusted editorial utility | Signal — technical home instrument | Canopy — warm neighbour |
| --- | --- | --- |
| ![Ledger direction](docs/preview/directions-ledger.png) | ![Signal direction](docs/preview/directions-signal.png) | ![Canopy direction](docs/preview/directions-canopy.png) |

---

## What is in this repository

| Path | What it gives you |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | **Start here (machine-facing).** The canonical operating contract for any AI agent touching user-facing design: read-first rule, 12 non-negotiables, process, quality bar, task reading paths, truthfulness. Auto-loaded by Codex, Cursor, Claude Code and other agent harnesses. |
| [`design/`](design/00-orientation.md) | **The manual — 15 chapters, ~68,900 words.** Orientation; foundations & composition; typography; colour; research & content; interface & interaction; motion; brand & identity; art direction & imagery; systems & tokens; web craft; anti-generic divergence; critique & iteration; the ten inspiration sources; glossary. |
| [`playbooks/`](playbooks/README.md) | **8 step-by-step procedures:** new project, landing page, product UI, brand identity, redesign, design review/self-critique, coding-agent workflow, and **[Source & Remix Assets](playbooks/source-and-remix-assets.md)** (a verified directory of image, 3D, texture, icon, font and code sources + licence-led workflow). |
| [`templates/`](templates/README.md) | **11 working templates:** creative brief, brand strategy canvas, content model, reference analysis, direction card, page spec, decision log, critique scorecard, accessibility audit, retrospective, and **asset ledger & credits**. |
| [`references/`](references/source-ledger.md) | **Source ledger** (evidence-labelled annotated bibliography) and the **[learning log](references/learning-log.md)** (12 assumptions the research changed, plus what remains uncertain). |
| [`site/`](site/index.html) | Built static field manual website: responsive, dark mode, search (`⌘K`), reading progress, live "One brief, three hands" art-direction specimen. |
| [`site-src/`](site-src/) + [`scripts/`](scripts/) | Editable site source, self-hosted subset fonts, dependency-free Node build/check/serve scripts. |
| [`CLAUDE.md`](CLAUDE.md) / [`GEMINI.md`](GEMINI.md) | Small entry pointers to `AGENTS.md` for those harnesses. |
| `.cursor/rules/` and `.cursor/skills/` | Cursor always-on rule and a concise `atelier` Agent Skill. |

**In numbers:** 15 chapters · 8 playbooks · 11 templates · 1 operating contract · 39 rendered documents · 560 searchable sections · ~68,900 words of chapters plus playbooks/templates/sources (~94,000 total source words) · 10 inspiration platforms observed and analysed · 200+ linked sources, standards and asset libraries.

---

## The core idea: why AI design goes generic — and what to do

Undirected generation returns the most probable answer. Anthropic calls this **distributional convergence**: safe choices dominate the training data, so they dominate output. The surface jokes are purple gradients and Inter; the deeper fingerprint is **structural**:

1. **Defaults go unchosen** — type, spacing, radii, shadows, icon sets, easing curves, section order, copy.
2. **Polish arrives before judgment** — a render looks finished before anyone asks whether it is right.
3. **Ten variants, one idea** — changing colours and copy on the same skeleton is not divergence.
4. **Nobody runs the critique loop** — the first plausible output becomes the final one.

Atelier's answer is not a longer ban list (which only produces a new uniform):

- **Diverge, then commit.** Three genuinely different directions for the same real content, differing on at least 4 of 7 axes (composition, typography, colour, material, density/pace, motion, voice). Choose against the brief, then execute one fully.
- **Steal like an artist, then transform.** Do not rebuild everything from scratch. Audit and source real images, 3D models, textures, HDRIs, icons, illustrations, fonts, data and code under usable licences; study, credit, remix, combine and add value. This is what humans do. A raw download is raw material, not a finished design: crop, grade, re-light, re-texture, composite and integrate it. Reserve bespoke creation for the signature idea — never as a fallback for laziness or lack of research. Never plagiarise, clone one source, ship unknown-provenance files, or pass others' work off as your own.
- **Make every decision traceable.** Position → promise → personality → identity cues → tokens → components → copy → motion. If you can't explain "X rather than Y because Z", it's a default.
- **Craft is evidence.** Real content, real states, real accessibility, real performance, and real screenshots at 1440/768/390/320. "Looks clean" is not evidence.
- **Critique is the engine.** Describe → evaluate against the brief → find the root cause → fix the biggest issue → re-render and compare.
- **Taste is judgment, not preference.** It is trained by exposure, frameworks, practice, and honest feedback — not by harder opinions.

The homepage runs this live: **"One brief, three hands"** renders the same fictional home-energy service (Ridge) in three coherent worlds — *Ledger* (trusted editorial utility), *Signal* (technical home instrument), and *Canopy* (warm neighbour). Same words, same promise; three different decisions. None is neutral.

### Borrowing like an artist (update, 23 December 2026)

The anti-generic principle is not "invent every pixel yourself." Austin Kleon's **[*Steal Like an Artist*](https://austinkleon.com/steal/)** makes the better distinction: nothing is original, all creative work builds on what came before, and **good theft** — honour, study, steal from many, credit, transform, remix, mash up — is how culture progresses. **Bad theft** — degrade, skim, steal from one, plagiarise, imitate, rip off — is what we refuse.

So Atelier now teaches agents to **audit before inventing**: source real, licensed photos, 3D models, HDRIs, textures, icons, fonts and code from reputable places (Pexels, Pixabay, Unsplash, Openverse, Wikimedia Commons, Art Institute of Chicago Open Access, Poly Haven, ambientCG, Kenney, Poly Pizza, Sketchfab, unDraw, NASA and others — see the verified directory and licence notes in [`playbooks/source-and-remix-assets.md`](playbooks/source-and-remix-assets.md)), verify the exact licence and releases, **record it in an asset ledger**, and transform it through art direction. Bespoke work goes where the signature idea lives — the brand mark, the hero concept, the key illustration — not into reinventing commodity raw material poorly.

This update is encoded in `AGENTS.md` #6, `design/00-orientation.md` (Six laws + learning-log Assumption 12), `design/08-art-direction.md` §7, `design/10-web-craft.md` §5 (3D delivery budgets), `design/11-divergence.md` §8, `templates/asset-ledger.md`, all relevant playbooks, the glossary, the site, and the source ledger §8.

---

## What the ten inspiration sources actually taught

All ten sources in the brief were opened, rendered and examined on **22 December 2026** (public pages; no paid subscriptions). Key findings:

- **MaxiBestOf** — fonts as first-class browsing metadata; quiet, dense archive UI; range of valid type pairings.
- **Annnimate** — 187 production-tested GSAP components in 9 job-based categories, with provenance and agent-readable docs; motion as a functional catalogue.
- **Osmo Supply** — motion/easing/accessible-button systems; social proof through real "made with" artefacts; one superfamily taken to 100px+ display scale.
- **Smooothy** — interactive docs as proof; exposing slider state/telemetry as design; candid technical voice.
- **Details.so/inspo** — production-captured, hand-tagged details; "references, not templates"; "Never settle for the first idea."
- **Dribbble** — visual vocabulary for marks, illustration, branding and UI presentation — with the caveat that concept shots are not shipped products.
- **Awwwards** — the published weighting (Design 40%, Usability 30%, Creativity 20%, Content 10%) and a high ceiling to study, not a template for every brief.
- **SiteOfSites** — useful, trusted, curated collections beat infinite search; organise research by project and annotation.
- **Siteinspire** — whole-site coherence; type-led and grid-led design as a major, respected world (2,117 Typographic sites; 676 Grid Layout; 673 Unusual Layout observed).
- **Google Fonts / Knowledge** — type selection as a systematic discipline (measure, line-height, pairing via distinction + harmony, optical size, halation, variable-font performance).

The sources also **changed the manual's own rules**. The golden ratio's aesthetic superiority proved empirically fragile; "AI tells" like centred heroes and three-card rows also appear on curated human sites, while *beige + italic serif + rust orange* has become a new AI-era uniform; Apple's HIG is far richer than white-and-black minimalism; motion is only premium when it explains, stays fast, and has a designed reduced-motion state. See [`references/learning-log.md`](references/learning-log.md).

---

## How to use it with an AI agent

### Option A — keep it beside your projects (recommended)

Push this repo to GitHub, then in each project add it as a read-only reference (submodule or sibling folder):

```bash
# inside your project repository
git submodule add <your-atelier-repo-url> .atelier
```

Then point your agent at it, or copy the short contract into your project's root:

```bash
cp .atelier/AGENTS.md ./AGENTS.md
# Optional: keep the full manual available at .atelier/
```

If your agent supports Agent Skills (Cursor/Codex), copy `.atelier/.cursor/skills/atelier/` into your project's `.cursor/skills/` or install it as a personal skill. If it reads rules, copy `.atelier/.cursor/rules/design-atelier.mdc`.

A good first prompt:

> Read `AGENTS.md` and the relevant chapters in `.atelier/design/`. Before writing any UI, create `design-notes/00-brief.md`, `01-content.md`, and three genuinely different Direction Cards (differing on at least 4 of the 7 axes). Run an asset audit first: what real photos, 3D models, textures, icons, fonts or code can we source under usable licences and transform, and what must be bespoke for the signature idea? Log sources, licences and credits. Score the directions against the brief, choose one, and explain the trade-off. Then build only that direction with tokens, real copy, transformed real assets, every state, accessibility, and responsive behaviour. Render it at 1440/768/390/320, critique it, fix P0/P1, and record what you changed. Do not use unexamined defaults, unknown-licence assets, or fake content.

### Option B — fork this repo as your design workspace

Put project work in a new folder/branch, add `design-notes/` from the templates, and let the agent edit project files while leaving `design/` untouched except for evidence-backed improvements.

### Task reading paths

| Task | Read first | Playbook |
| --- | --- | --- |
| New site / landing page | `01, 02, 03, 08, 11, 12` + `05, 06, 07, 10` for depth | [`playbook-landing-page.md`](playbooks/landing-page.md) |
| Sourcing images, 3D, textures, icons, code | `08 §7`, `11 §8`, `10 §5` | [`source-and-remix-assets.md`](playbooks/source-and-remix-assets.md) |
| Product UI / app flows | `04, 05, 06, 09, 10, 11, 12` | [`playbook-product-ui.md`](playbooks/product-ui.md) |
| Brand / identity | `07, 08, 11, 12` + `01, 02, 03` | [`playbook-brand-identity.md`](playbooks/brand-identity.md) |
| Redesign | `12, 07, 11, 10` | [`playbook-redesign.md`](playbooks/redesign.md) |
| Review / audit | `12, 05, 03, 10` | [`playbook-design-review.md`](playbooks/design-review.md) |
| Full new project | All chapters | [`playbook-new-project.md`](playbooks/new-project.md) |

Every serious visual task starts with `AGENTS.md`. Small bug fixes don't need three directions; they still need the quality gates.

---

## Preview and build the site locally

No dependencies required — just Node 18+.

```bash
npm run build      # builds site/ from Markdown docs, playbooks, templates and references
npm run serve      # serves site/ at http://localhost:4173
npm run check      # static checks: broken internal links, missing anchors, duplicate IDs, document basics
```

For the full experience (including `⌘K` search, which fetches a JSON index), run `npm run serve`. The static pages and navigation links also work when opening `site/index.html` directly. The site includes:

- Editorial home with live three-direction specimen (pure CSS radio switching — works without JS).
- 39 cross-linked documents with sidebar, "On this page" TOC, reading progress, prev/next, mobile contents drawer.
- Instant client-side search (`⌘K` / `Ctrl+K` / `/`) over 560 sections; arrow navigation and Enter to open.
- Light/dark themes with persisted preference; respects `prefers-color-scheme` by default.
- Self-hosted, subsetted variable fonts; no third-party requests at runtime.
- Progressive enhancement: content and both switching read fully without JavaScript; JS-only controls hide themselves; reduced-motion, no-JS, 320px, 200% text zoom, text-spacing override, keyboard/focus, and print styles are covered.

### Deploying to GitHub Pages

The repo includes an opt-in workflow template at [`docs/github-pages-workflow.yml`](docs/github-pages-workflow.yml). To enable automatic deployment, copy it to `.github/workflows/pages.yml`, push, and set **Settings → Pages → Source** to **GitHub Actions**. It builds the site, runs `npm run check`, and deploys `site/` on every push to `main`. If your site lives at `https://user.github.io/repo/`, relative links work automatically. Replace the relative `og:image` paths with absolute URLs once you know your final domain (some social platforms require absolute image URLs).

*(Kept as a template rather than an active workflow in this initial repo: GitHub Actions was blocked by an account billing lock when the repo was created. The site itself builds, checks, and serves fine locally; activate the workflow once Actions is available.)*

---

## Quality evidence (this repository's own site)

Built and verified in Chromium via Playwright on 22 December 2026; updated and re-verified on 23 December 2026 after the "steal like an artist" principle. See the full site-build record in [Chapter 12 §8](design/12-critique.md#8-iteration-log-building-this-manual).

- **axe-core** (WCAG 2.0/2.1/2.2 A/AA + best practice): **0 violations** across home with each direction visible, dark home, documents (including the source-remix playbook and asset ledger), dark document, mobile home and mobile document. *(Accessibility run repeated 23 Dec 2026 after the "steal like an artist" update.)*
- **Interaction suite:** **19/19** checks — skip link, keyboard focus ring, arrow-key radio switching, search open/filter/Escape/Enter-to-result, TOC active + navigation, copy-code, theme persistence, reduced motion, no-JS, text spacing, focus-visible, zero console errors.
- **Static check:** 41 HTML files, 4,138 local references; no broken internal links/anchors, duplicate IDs, missing titles/h1/lang.
- **Responsive:** document width equals viewport at 1440, 390 and 320; wide tables/code scroll inside labelled focusable regions; no page-level horizontal overflow.
- **Visual review:** screenshots at 1440, 390, 320 across home sections, all three specimen panels, docs desktop/mobile, dark mode, search, and titles. Fixed issues found: external font render dependency, TOC selector bug, TOC scroll-spy bug, mobile title leading collisions, search Escape handling, duplicated snippets, skip-link visibility, 23 accessibility violations (reduced shortcut contrast, nested landmark asides, non-unique table region labels), and inert no-JS controls. All were fixed and re-tested.
- **Not yet done / honest limits:** no real-user usability study of the manual; no screen-reader session with NVDA/VoiceOver yet (keyboard + axe done); Newsreader subset files are heavy (~157KB) for one panel; search ranking is lexical, not semantic. These are logged, not hidden.

---

## Repository map

```
AGENTS.md                  # canonical agent operating contract
README.md                  # this file
CLAUDE.md / GEMINI.md      # pointers to AGENTS.md
LICENSE                    # MIT (code & content); third-party fonts under SIL OFL
package.json               # build/serve/check scripts (no dependencies)
.cursor/
  rules/design-atelier.mdc
  skills/atelier/SKILL.md
design/
  00-orientation.md        # design as a decision system; senior capabilities; six laws incl. steal like an artist
  01-foundations.md        # perception, hierarchy, grid, proportion, balance, rhythm, composition
  02-typography.md         # anatomy, selection, pairing, scale, metrics, display craft, loading
  03-color.md              # relativity, OKLCH, palette roles, WCAG/APCA, CVD, dark mode, data viz
  04-research-content.md   # human-centred research, JTBD, HEART, usability tests, content design, UX writing
  05-interface.md          # HIG/Material/web conventions, heuristics, flows, components, states, WCAG 2.2 AA
  06-motion.md             # purposes, durations/easings, choreography, page/scroll, reduced motion, performance
  07-branding.md           # positioning, Kapferer/Aaker, personality, voice, identity systems, guidelines, rebrands
  08-art-direction.md      # photo briefs, illustration systems, icons, diagrams/data viz, §7 source/curate/transform (3D, images, assets)
  09-systems-tokens.md     # token tiers/DTCG, naming, themes, components, docs, governance
  10-web-craft.md          # semantic HTML, CSS architecture, container queries, CWV, 3D delivery budgets, QA matrix, code patterns
  11-divergence.md         # Default Audit, 7 axes, Three-Direction Engine, Ridge example, signature ideas, good theft / sourcing, prompts
  12-critique.md           # critique protocol, instruments, rubrics, diagnostics, agent self-critique, iteration log
  13-inspiration.md        # the ten sources in depth; reference workflow; 90-minute research sprint
  14-glossary.md           # working vocabulary
playbooks/                 # README + 8 procedures (including source-and-remix-assets.md)
templates/                 # README + 11 templates (including asset-ledger.md)
references/                # source-ledger.md (incl. §8 asset licences), learning-log.md (12 assumptions)
docs/
  preview/                 # screenshots used in this README (hero + three directions)
  github-pages-workflow.yml # opt-in Actions workflow for GitHub Pages deployment
scripts/
  build.mjs                # zero-dependency Markdown → site build + search index
  check.mjs                # static link/anchor/id/document checks
  serve.mjs                # local preview server
  og.html                  # social card source (rendered into site-src/assets/og.png)
site/                      # built output (committed for GitHub Pages / direct preview)
site-src/
  index.html               # homepage source with build placeholders
  assets/
    styles.css             # full design system, panels, docs, responsive, print
    app.js                 # theme, search, progress/TOC, copy, no dependencies
    favicon.svg, og.png
    fonts/                 # 8 self-hosted subset WOFF2 files
```

---

## Update and contribute

This manual is meant to be corrected. If a project, user test, accessibility finding, performance measurement, or well-supported source contradicts a rule:

1. Update the relevant chapter with the new evidence (not just opinion).
2. Add an entry to [`references/learning-log.md`](references/learning-log.md) stating old belief → new evidence → changed rule → caveats.
3. If generalisable, add the source to [`references/source-ledger.md`](references/source-ledger.md) with an evidence label.
4. Run `npm run build && npm run check` before committing.

Design is not a static body of facts. It is a practice of seeing more clearly, deciding more deliberately, and correcting yourself faster. The same applies to this repository.

---

## Licences and credits

- **Content and code:** MIT — see [`LICENSE`](LICENSE). Use it, fork it, teach with it, build on it; attribution appreciated.
- **Self-hosted fonts** (via Google Fonts, subset Latin, SIL Open Font License 1.1): **Bodoni Moda** (Owen Earl / indestructible type*), **Instrument Sans** (Rodrigo Fuenzalida, Jordan Egstad), **IBM Plex Mono** (IBM), **Newsreader** (Production Type for Google). Font files retain their own OFL terms; do not resell the fonts as fonts.
- **Quoted material** from third-party sources remains © its respective authors and is used briefly with attribution for commentary and education. The ten inspiration platforms were observed publicly for research; no proprietary assets, layouts, or code were copied.
- **Research date:** 22 December 2026. The web changes; verify current platform guidance, standards status, and third-party facts before relying on them in production.

---

*Built as a practice of the method it teaches: frame → study → diverge → decide → build → critique → refine → ship → learn.*
