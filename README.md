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
| [`design/`](design/00-orientation.md) | **The manual — 15 chapters, ~60,000+ words.** Orientation; foundations & composition; typography; colour; research & content; interface & interaction; motion; brand & identity; art direction & imagery; systems & tokens; web craft; anti-generic divergence; critique & iteration; the ten inspiration sources; glossary. |
| [`playbooks/`](playbooks/README.md) | **7 step-by-step procedures:** new project, landing page, product UI, brand identity, redesign, design review/self-critique, and the coding-agent workflow. |
| [`templates/`](templates/README.md) | **10 working templates:** creative brief, brand strategy canvas, content model, reference analysis, direction card, page spec, decision log, critique scorecard, accessibility audit, retrospective. |
| [`references/`](references/source-ledger.md) | **Source ledger** (evidence-labelled annotated bibliography) and the **[learning log](references/learning-log.md)** (11 assumptions the research changed, plus what remains uncertain). |
| [`site/`](site/index.html) | Built static field manual website: responsive, dark mode, search (`⌘K`), reading progress, live "One brief, three hands" art-direction specimen. |
| [`site-src/`](site-src/) + [`scripts/`](scripts/) | Editable site source, self-hosted subset fonts, dependency-free Node build/check/serve scripts. |
| [`CLAUDE.md`](CLAUDE.md) / [`GEMINI.md`](GEMINI.md) | Small entry pointers to `AGENTS.md` for those harnesses. |
| `.cursor/rules/` and `.cursor/skills/` | Cursor always-on rule and a concise `atelier` Agent Skill. |

**In numbers:** 15 chapters · 7 playbooks · 10 templates · 1 operating contract · 37 rendered documents · 500+ searchable sections · ~65,500 words of chapters plus playbooks/templates/sources (~83,000 total source words) · 10 inspiration platforms observed and analysed · 100+ linked sources and standards.

---

## The core idea: why AI design goes generic — and what to do

Undirected generation returns the most probable answer. Anthropic calls this **distributional convergence**: safe choices dominate the training data, so they dominate output. The surface jokes are purple gradients and Inter; the deeper fingerprint is **structural**:

1. **Defaults go unchosen** — type, spacing, radii, shadows, icon sets, easing curves, section order, copy.
2. **Polish arrives before judgment** — a render looks finished before anyone asks whether it is right.
3. **Ten variants, one idea** — changing colours and copy on the same skeleton is not divergence.
4. **Nobody runs the critique loop** — the first plausible output becomes the final one.

Atelier's answer is not a longer ban list (which only produces a new uniform):

- **Diverge, then commit.** Three genuinely different directions for the same real content, differing on at least 4 of 7 axes (composition, typography, colour, material, density/pace, motion, voice). Choose against the brief, then execute one fully.
- **Make every decision traceable.** Position → promise → personality → identity cues → tokens → components → copy → motion. If you can't explain "X rather than Y because Z", it's a default.
- **Craft is evidence.** Real content, real states, real accessibility, real performance, and real screenshots at 1440/768/390/320. "Looks clean" is not evidence.
- **Critique is the engine.** Describe → evaluate against the brief → find the root cause → fix the biggest issue → re-render and compare.
- **Taste is judgment, not preference.** It is trained by exposure, frameworks, practice, and honest feedback — not by harder opinions.

The homepage runs this live: **"One brief, three hands"** renders the same fictional home-energy service (Ridge) in three coherent worlds — *Ledger* (trusted editorial utility), *Signal* (technical home instrument), and *Canopy* (warm neighbour). Same words, same promise; three different decisions. None is neutral.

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

> Read `AGENTS.md` and the relevant chapters in `.atelier/design/`. Before writing any UI, create `design-notes/00-brief.md`, `01-content.md`, and three genuinely different Direction Cards (differing on at least 4 of the 7 axes). Score them against the brief, choose one, and explain the trade-off. Then build only that direction with tokens, real copy, every state, accessibility, and responsive behaviour. Render it at 1440/768/390/320, critique it, fix P0/P1, and record what you changed. Do not use unexamined defaults or fake content.

### Option B — fork this repo as your design workspace

Put project work in a new folder/branch, add `design-notes/` from the templates, and let the agent edit project files while leaving `design/` untouched except for evidence-backed improvements.

### Task reading paths

| Task | Read first | Playbook |
| --- | --- | --- |
| New site / landing page | `01, 02, 03, 11, 12` + `05, 06, 07, 10` for depth | [`playbook-landing-page.md`](playbooks/landing-page.md) |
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
- 37 cross-linked documents with sidebar, "On this page" TOC, reading progress, prev/next, mobile contents drawer.
- Instant client-side search (`⌘K` / `Ctrl+K` / `/`) over 500+ sections; arrow navigation and Enter to open.
- Light/dark themes with persisted preference; respects `prefers-color-scheme` by default.
- Self-hosted, subsetted variable fonts; no third-party requests at runtime.
- Progressive enhancement: content and both switching read fully without JavaScript; JS-only controls hide themselves; reduced-motion, no-JS, 320px, 200% text zoom, text-spacing override, keyboard/focus, and print styles are covered.

### Deploying to GitHub Pages

The repo includes an opt-in workflow template at [`docs/github-pages-workflow.yml`](docs/github-pages-workflow.yml). To enable automatic deployment, copy it to `.github/workflows/pages.yml`, push, and set **Settings → Pages → Source** to **GitHub Actions**. It builds the site, runs `npm run check`, and deploys `site/` on every push to `main`. If your site lives at `https://user.github.io/repo/`, relative links work automatically. Replace the relative `og:image` paths with absolute URLs once you know your final domain (some social platforms require absolute image URLs).

*(Kept as a template rather than an active workflow in this initial repo: GitHub Actions was blocked by an account billing lock when the repo was created. The site itself builds, checks, and serves fine locally; activate the workflow once Actions is available.)*

---

## Quality evidence (this repository's own site)

Built and verified in Chromium via Playwright on 22 December 2026 — see the full record in [Chapter 12 §8](design/12-critique.md#8-iteration-log-building-this-manual).

- **axe-core** (WCAG 2.0/2.1/2.2 A/AA + best practice): **0 violations** across 14 scanned states — home with each direction visible, dark home, six documents, dark document, mobile home, mobile document.
- **Interaction suite:** **19/19** checks — skip link, keyboard focus ring, arrow-key radio switching, search open/filter/Escape/Enter-to-result, TOC active + navigation, copy-code, theme persistence, reduced motion, no-JS, text spacing, focus-visible, zero console errors.
- **Static check:** 39 HTML files, 3,760 local references; no broken internal links/anchors, duplicate IDs, missing titles/h1/lang.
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
  00-orientation.md        # design as a decision system; senior capabilities; five laws
  01-foundations.md        # perception, hierarchy, grid, proportion, balance, rhythm, composition
  02-typography.md         # anatomy, selection, pairing, scale, metrics, display craft, loading
  03-color.md              # relativity, OKLCH, palette roles, WCAG/APCA, CVD, dark mode, data viz
  04-research-content.md   # human-centred research, JTBD, HEART, usability tests, content design, UX writing
  05-interface.md          # HIG/Material/web conventions, heuristics, flows, components, states, WCAG 2.2 AA
  06-motion.md             # purposes, durations/easings, choreography, page/scroll, reduced motion, performance
  07-branding.md           # positioning, Kapferer/Aaker, personality, voice, identity systems, guidelines, rebrands
  08-art-direction.md      # photo briefs, illustration systems, icons, diagrams/data viz, generative visuals
  09-systems-tokens.md     # token tiers/DTCG, naming, themes, components, docs, governance
  10-web-craft.md          # semantic HTML, CSS architecture, container queries, CWV, QA matrix, code patterns
  11-divergence.md         # Default Audit, 7 axes, Three-Direction Engine, Ridge example, signature ideas, prompts
  12-critique.md           # critique protocol, instruments, rubrics, diagnostics, agent self-critique, iteration log
  13-inspiration.md        # the ten sources in depth; reference workflow; 90-minute research sprint
  14-glossary.md           # working vocabulary
playbooks/                 # README + 7 procedures
templates/                 # README + 10 templates
references/                # source-ledger.md, learning-log.md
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
