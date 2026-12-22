# 13 · Working with Inspiration: The Ten Sources, and How to Use Them

> **The short version.** Inspiration is raw material, not instruction. The ten sources in the brief do different jobs: some are **libraries of taste** (MaxiBestOf, Siteinspire, Awwwards, Details.so, Dribbble), some are **libraries of implementation** (Annnimate, Osmo, Smooothy), one is **tools** (Google Fonts), and one is **curation infrastructure** (SiteOfSites). Use each for what it is actually good at. Collect references by the *job they do*; analyse structure separately from surface; combine several into a direction that belongs to your brief. Never copy one source.

## 1. The research method behind these notes

On 22 December 2026, each listed site was opened in a real browser (and via HTTP fetch where available). Because many are JavaScript-heavy, dynamic, or partly subscription-gated, observations were drawn from a mix of:

- Rendered DOM and visible copy (what a visitor can read).
- Computed styles at a 1440px-wide viewport (font families, sizes, weights, tracking, colours, background colours, corner radii, document height).
- Public page navigation, counts, tags, scripts loaded, and descriptions/FAQ text.
- Screenshots where the page loaded reliably. Where a site was blocked or failed to capture, this is stated and only verified observations are used.

This is not a complete visual or UX audit of any third-party product, and no account was purchased. It is enough to extract **principles and evidence of range**; not enough to copy (nor should we). Specific figures and features reflect the pages on that date and may change.

A second, deeper layer of research came from primary standards and guidance — Apple HIG, Material Design 3, W3C WCAG 2.2, Google Fonts Knowledge, Nielsen Norman Group, GOV.UK, web.dev, plus design history and research papers. Those are listed in the [`source-ledger.md`](../references/source-ledger.md). The purpose of this chapter is to show how the ten inspiration sources fit into a working designer's routine.

## 2. The ten sources at a glance

| Source | What it actually is | Best used for | Not good for | Main risk |
| --- | --- | --- | --- | --- |
| [MaxiBestOf](https://maxibestof.one/) | Curated library of websites, sections, and the fonts they use; updated weekdays; sector filters and AI-agent MCP. | Finding references by sector + section + typeface combination; studying font pairings in real sites. | Deep UX evidence; production code; guaranteed current screenshots. | Copying a featured site's style instead of extracting the decision. |
| [Annnimate](https://annnimate.com/) | Production GSAP motion components for React/Vue/HTML; 187 components in 9 categories, copy-paste; agent docs. | Choosing/implementing motion patterns by job (menus, scroll, page transitions, etc.); production-grade coding reference. | Free code (paid library); basic static sites; untested custom choreography. | Over-animating because a catalogue is exciting; copying without adapting to brand/context. |
| [Osmo Supply](https://www.osmo.supply/) | Creative developer toolkit: Vault, Page Transition Course, 100 accessible buttons, Easings, Icons, Showcase. | Page-transition thinking; accessible button states; easing systems; "made with" social proof; creative-dev brand voice. | Free full library; a light performance budget; beginners seeking a single framework. | Letting heavy GSAP/Lenis/Barba/WebGL stacks hurt content-site performance and accessibility. |
| [Smooothy](https://smooothy.federic.ooo/) | Open-source, configurable slider/carousel API + WebGL utilities; interactive docs. | Slider behaviour, lerp/damping, drag physics, API telemetry, candid developer brand personality. | Whole-site art direction; content-heavy experiences; general component library. | Letting an instrument-panel aesthetic become another formula; ignoring touch/keyboard slider accessibility. |
| [Details.so / Inspo](https://www.details.so/inspo) | Library of 3,800+ hand-tagged, production-captured website details (hero, footer, nav, transitions, etc.); 10k+ members. | Surgical research for one detail (one footer, one button, one page transition); remixing multiple references. | Full access (paid); broad strategic/copy guidance. | Copying a captured "detail" without understanding its context; mistaking a detail for a whole design. |
| [Dribbble](https://dribbble.com/) | Visual discovery + hiring platform; shots, designers, services; strong in branding/illustration/motion/UI shots. | Visual vocabulary: logo marks, illustration styles, brand identity presentation, motion frames, visual craft. | Real product UX, accessibility, performance, content, engineering constraints. | "Dribbble design" — polished fake dashboards/mockups that don't survive real content or implementation. |
| [Awwwards](https://www.awwwards.com/) | Award showcase + jury evaluation + collections/academy/market; sites of the day/month/year. | Calibrating the high ceiling of concept, craft, and motion; studying what juried design rewards; tech/category discovery. | A universal rubric for every client (award-bait ≠ business fit); guaranteed usability. | Assuming "award-style" intensity suits every brief; ignoring accessibility/perf trade-offs. |
| [SiteOfSites](https://www.siteofsites.org/) | Social bookmarking/curation: save links into public/private groups, follow curators, keyword filters. | Building a trusted, organised research library with people; collecting "useful" sites rather than pretty ones. | Visual polish inspiration; instant large-scale search. | Groupthink/popularity bias; library becomes a junk drawer without annotations. |
| [Siteinspire](https://www.siteinspire.com/) | Curated showcase of websites + designer/agency profiles + fonts; style/type/subject filters. | Studying coherent whole-site art direction, typographic sites, grid/unusual layouts, agency and portfolio work. | Production code; interaction/i18n details; analytics evidence. | Letting a curated aesthetic (minimal/typographic) become your only reference world. |
| [Google Fonts](https://fonts.google.com/) | Catalog of 1,961 open-source font families + Knowledge + icons + API. | Selecting and pairing type systematically; open-source licences; variable fonts; web-loading guidance. | The entirety of type design (paid foundries, custom lettering); a substitute for testing with real copy. | Defaulting to the most familiar families; choosing by specimen beauty over reading performance. |

## 3. Source-by-source: what was observed and what to take

### 3.1 MaxiBestOf — a searchable library of taste

**What it is / observed.** MaxiBestOf positions itself as "Web Design Inspiration, Sections & Fonts" with "hand-picked references for client work," updated every weekday. The rendered homepage (1440px) shows a compact white page, black text, Diatype body at 16px, H1 at 24px/32px weight 400 with −0.432px letter-spacing, small 10px-radius controls, and a long grid of site preview cards. Categories carry real counts: Agency & consulting 2.7k, E-commerce 1.6k, Portfolio 1.5k, Design 1.3k, Fashion 941, Technology 843, Food & drink 653, Japanese 603, Branding 594, Startup 546, Application 509, Architecture 453, Photography 437, Finance 425, Culture & education 392, Magazine/newspaper/blog 392, SaaS 369, AI 259, Typography 144, Type foundry 56, and more. Each featured entry lists its typefaces — e.g. Minifundi (HEX Franklin, Overused Grotesk), Studio Azjax (PP Kyoto), Office of Joe Diver (TWK Lausanne), L'Autre Atelier (Lyon Text, T-Star), Bocage Traiteur (Bradley Hand ITC, Raftwork, Roboto, Roboto Mono), Office of Overview (ABC Diatype), Attio (Inter, Inter Display, Tiempos), Palé Hall (Dia, Saol Text), Xoxo (Inter, Source Serif 4), Grain (Geist, Suisse Int'l, Suisse Int'l Mono), Offform (Arial, Courier New — a deliberate "anti-design" pairing). It also advertises an MCP connection: "Give your AI agent better taste… search real product interfaces for design references," and lets visitors browse sections (hero, footer, newsletter etc.).

**What to learn.**

- **Typeface choice is metadata, not an afterthought.** MaxiBestOf treats fonts as a first-class filter because type is one of the fastest ways to recognise a design world. When you collect a reference, record its typefaces (even if you won't use them) and ask *why these faces fit this brief*.
- **Curation can be quiet.** The interface barely "performs design": small H1, neutral sans, tight spacing. Its confidence is in the density and quality of the collection. This is the "ledger/archive" archetype in action.
- **Taxonomy is design.** Sector + section + typeface + interactions/fonts axes let people find relevant references fast. The lesson for your own research: tag references by **job** (hero, pricing, footer), **sector**, **density**, **type voice**, and **mechanism**, not "cool/inspiration."
- **Range is the point.** The list includes austere Swiss sans (Diatype), expressive serifs (Saol Text), hand-drawn type (Bradley Hand ITC), plain Arial/Courier (Offform) — all curated. There is no single "good font." Fit rules.

**Use it like this.** Search by the sector and section you're designing; pull 5–8 references; for each, note the type pairing, the composition logic, and one principle you can use without copying; combine across at least three sources. Do not lift a full page composition from a single listing.

**Caveats.** Popularity in a curated gallery is not proof of effectiveness. Preview screenshots may lag behind live changes. The full power (saving boards, AI search) needs an account; respect the service's terms and don't scrape behind auth.

### 3.2 Annnimate — motion as a production-tested library

**What it is / observed.** Annnimate describes itself as "Production GSAP motion components for React and Vue," by Good Fella, with 187 components in 9 categories: Buttons 8, Scroll 39, UI Components 41, Experimental 12, Shaders 15, Menus 6, Sections 42, Page Transitions 15, Section Transitions 9. Each component is billed as shipped on a real brand site before reaching the library (or a Good Fella original, with honest provenance on the detail page). It offers React (`useGSAP` + refs), Vue 3 (`script setup` + template refs), and HTML/CSS/JS formats; copy-paste, not an npm dependency; `gsap` is the only runtime dependency. It exposes developer/agent resources: `agents.md`, OpenAPI spec, MCP manifest, `llms.txt`, `llms-full.txt`, and Markdown twins.

Rendered homepage: dark charcoal `rgb(20,19,20)` with off-white `rgb(238,238,238)`, aktivGrotesk (fallback Geist/system) at 17.7px body, H1 46.4px weight 500 with tight −1.62px tracking, section H2 32.16px with −1.29px tracking. Its copy positions the motion as the same quality used for major brands, and the interface is a showcase-first dark catalogue.

**What to learn.**

- **Sell/show outcomes by job, not by effect name.** The nine categories map to where a designer actually needs motion (menus, scroll, page transitions, UI components, buttons). Organise your own motion library by job and context.
- **Provenance builds trust.** "Shipped on a real brand site before it reached the library" is a stronger claim than "beautiful animations." Whatever your medium, show real use.
- **Progressive disclosure and honesty about limits** (some components originals, some first shipped elsewhere) are good product ethics.
- **Agent-readable documentation** (`agents.md`, `llms.txt`, MCP, OpenAPI) is itself a design decision in 2026: make your product usable by the tools your customers use. (Our `AGENTS.md` follows the same principle.)
- **Dark, tight-tracked grotesque + one accent-able canvas** is a recognisable "creative dev" visual world. It is effective here; it is also becoming a template. If you use dark + tight grotesque + neon, ask whether it's chosen for *this* brand or just category costume.

**Use it like this.** When you know the job (e.g. "pricing table hover", "full-screen menu", "section transition"), study 2–3 patterns for how they handle entrance/exit/reduced-motion, then implement the idea with your own tokens and constraints. If you buy/licence the library, adapt code to your system; don't paste untested bundles into a performance-sensitive page.

**Caveats.** Paid; components require GSAP and careful integration; production sites can afford heavier motion than your context. Catalogue excitement is not a mandate to animate.

### 3.3 Osmo Supply — a toolkit and a brand that practices what it sells

**What it is / observed.** Osmo Supply calls itself "Dev Toolkit / Built to Flex": "Platform packed with Webflow & HTML resources, icons, easings and a page transition course," built by Dennis Snellenberg and Ilja van Eck. Products: The Vault (ever-growing resource dashboard), Page Transition Course, Button Pack ("100 fully accessible buttons made together with Eduard Bodak"), Easings, Icon Library, Community. It showcases real sites using Osmo resources (Daddy Yankee 4 resources, PSP Production 7, ST-UDIO 10, Hanna Stína Interior Architecture 6, Simon Tacke 6, Sony Walkman 2026 13, Landgoed van Maurik 10, etc.) with creator credits and links. Testimonials include GSAP's Cassie Evans ("This gets the official GSAP stamp of approval") and other practitioners.

Rendered homepage: light `rgb(244,244,244)` with dark `rgb(32,29,29)` ink, Haffer VF body + Haffer XH display + Haffer Mono + Brisa Pro accent; H1 77.8px and later H2 104.17px weight 400 with ≈−0.05em tracking; tiny 11px body/navigation captured at 1440 due to its scaling system; product cards, cut-out founders, circular marquees/badges, micrographics, light/dark demo vault images. Scripts loaded: Outseta, analytics, Barba (page transitions), GSAP core + Draggable, Inertia, ScrollTrigger, SplitText, CustomEase, Observer, Lenis smooth scroll, HLS.js, jQuery/Webflow.

**What to learn.**

- **Package craft into products.** Osmo turns easings, buttons, icons, page transitions, and a learning course into a coherent toolkit. The lesson for any designer: reusable elements with clear names and demonstrations are more valuable than one-off tricks.
- **Accessibility can be a selling point.** "100 fully accessible buttons" with a named collaborator is specific, credible, and rare in creative-dev marketing.
- **Social proof through artefacts.** Showing which real sites used how many resources is more convincing than generic five-star quotes. Let the work be the testimonial.
- **One superfamily + extreme scale contrast** can carry an entire brand (Haffer VF/XH/Mono at small body vs. 100px display). You don't need many fonts; you need conviction in scale, tracking, and spacing.
- **Light/dark variants as first-class assets** (demo vault dark/light) signal product completeness.
- **Micrographics/badges/circular motifs** create a distinct visual language that ties hero, cards, and details together without photographic hero imagery.

**Caveats.** The site loads a heavy creative stack (Barba, GSAP plugins, Lenis, HLS, jQuery/Webflow). That may be appropriate for a motion-toolkit brand, but copying it for a content site risks INP, LCP, reduced-motion, and keyboard issues. Use the *principles* — motion system, accessibility specificity, social proof via artefacts, scale bravery — not the payload.

### 3.4 Smooothy — technical candour as a design language

**What it is / observed.** Smooothy is Federico Vallafederico's open-source "Configurable customisable extendable smooth bring your own whatever slider API" (version 0.0.35 captured; GitHub `vallafederico/smooothy`). The rendered homepage is black (`rgb(0,0,0)`) with white ink, Geist body (14px) + Geist Mono, tiny 10–12px labels, large 41.6px section headings, "0000 … 0015" numbered slides, a line-drawn wiggly Smooothy wordmark, and a tiny preloader indicator. Copy is candid and funny: "A smoothie", "Configurable customisable extendable smooth bring your own whatever slider (or carousel?) API", "set / Configure. get / Read parameters for state and animation.", "Works everywhere. I think. Kinda tested it around in all major frameworks/platforms, and made some hooks.", "open / AKA fix it yourself.", "source / AKA fix it yourself."

The page exposes an interactive demo settings panel (ENABLE / SNAP / INFINITE toggles) and a live READ telemetry readout (`SPEED`, `CURRENT`, `TARGET`, `PROGRESS`) plus events (`[SLIDE] SETTLED`, `[SLIDER] IN VIEW`, `[SLIDER] INITIALISED`), driver/parallax/WebGL utilities, framework notes (Vanilla, React, Vue, Webflow), and a "In Use" list (Hishaam, Iyo AI, Cleo, Rio Property, Risk Film, More Nutrition, Siena Film, VisualBusiness).

**What to learn.**

- **Interactive documentation is product marketing.** Instead of describing that you can configure snapping/infinite mode, let visitors toggle it and watch the real telemetry change. The interface *is* the proof.
- **Make engineering legible.** Exposing internal state (`speed`, `current`, `target`, `progress`) as a designed readout turns complexity into reassurance. This works for APIs, developer tools, complex products with an "instrument" metaphor — not for every brand.
- **Voice can be a differentiator in a dry category.** Self-aware humour ("I think. Kinda tested it.") and blunt headings ("AKA fix it yourself") humanise a technical tool without undermining credibility, because the API, docs, and GitHub are real.
- **A strict palette and mono type can carry huge personality** through the logo, numbers, layout rhythm, and voice; no photography or colour needed.
- **Don't overstay the loader.** The preloader felt long enough that a 8–10s headless capture still caught it; for real users, measure time-to-content. A creative loader works only if content is immediately accessible, skippable/prefers-reduced-motion safe, and quick. Treat this as a critique prompt, not a pattern to copy.

**Use it like this.** For developer/technical brands, ask what can be made manipulable on the page; show real state; use plain, confident voice. For sliders, study lerp/damping and events, and always add keyboard/drag-alternative/reduced-motion support (WCAG 2.5.7 / 2.2.2).

### 3.5 Details.so / Inspo — study the part, not the whole

**What it is / observed.** Details.so calls itself "The details behind the world's best websites. Exceptional design inspiration for you and your AI. Updated weekly." It claims 10k+ members and 3,800+ examples. Its differentiator: every example is captured from a live production site, hand-tagged by the exact detail it shows: All, Hero, Footer, SaaS, Button, About, Services, Navigation, Scroll Animations, Page Transitions, Section Transitions, and more. Featured cards showed today tags and specific detail labels for **Sphere** (Dropdown Navigation; Card, Features; Hero), **Corridor** (Hero, Scroll Animations, Section Transition; Footer, Section Transition), **Motive** (CTA, Scroll Animations), **Afternow** (Footer), **Emblematica** (Pinned Scroll, Services Features). Its FAQ states the philosophy directly: use examples "as references, not templates… Study what makes an idea work, combine it with other references, and adapt it to the project's own content and brand." And: "Great work is not copied from one source. It is assembled from many good decisions." Its welcome copy includes "Never settle for the first idea" and "Create high-end websites." Rendered at 1440px: white background, Season Collection (serif-ish) 50px/54px H1 weight 560, −1px tracking, 17px body, pill filters and rounded screenshot cards; clean, editorial, content-first.

**What to learn.**

- **Tag by detail/job.** When researching, collect *one great footer*, *one great nav*, *one great pricing detail* — not just whole-site screenshots. This forces you to understand why the detail works instead of copying a whole page.
- **Production provenance matters.** "Captured from live production sites; no concept shots" is a quality filter: real content, real constraints, real polish. Apply the same filter when choosing your own references (prefer shipped work over dribbble concepts and AI moodboards).
- **Never settle for the first idea.** Details.so says it outright; Chapter 11 operationalises it with three directions.
- **A library can be an AI interface.** Its AI search prompt ("Try 'playful services section'") and remix/save flows show how inspiration tools are becoming queryable design memory. Feeding real references to an agent beats telling it to "be creative."
- **The interface itself is quiet and editorial**: the captures supply the colour; the product supplies structure. A strong product insight.

**Use it like this.** Before designing a specific moment (footer, pricing card, page transition, hero), pull 3–5 tagged production examples, write what job the detail does and how it handles edge cases (mobile, keyboard, reduced motion, content length), then design your own interpretation. Do not copy a whole captured section. Note that full access is a paid plan; monthly free views are limited.

### 3.6 Dribbble — visual vocabulary and the Dribbble caveat

**What it is / observed.** Dribbble is "Browse thousands of images for design inspiration" and a hiring platform: "Work with the world's best in web design, mobile design, motion design, product design, brand design, UX/UI design", with "Hire Talent / Get Hired" modes. Rendered 1440px: white page, Mona Sans, 16px body, H1 52px weight 600 in dark navy `rgb(13,12,34)`, pink accent line, pill-shaped "Start Your Project Brief" CTA, pink promo banner. Popular/search tags: dashboard, landing page, mobile app, portfolio, ecommerce, animation, illustration, onboarding; role tags: graphic designers, app designers, web designers, 3D designers, logo designers, UI/UX designers, product designers, brand designers. Observed shots on that date included "Navigator" (web design), "Neg Cat and Hand" / "Horse Logo" / "Scorely — Live Sports Score App Logo" / "Resonant negative-space spark logo" (brand/logo), "Talent Profile Dashboard Design" / "AI Customer Support Dashboard" / "Geospatial Intelligence Interface from Orbit to Drone Feed" (dashboards/interfaces), "2026 in Shapes — Branding Recap" / "MineralCore: Brand Identity & Packaging" / "Healthcare Branding & Visual Identity" (identity), "Fink App — Birdwatching Reimagined" / "Personal Growth & Habit Tracking Mobile App" (mobile), "Heliora — Solar Energy Company Landing Page Animation" / "Telecom Mobile Website Design" (landing pages/motion).

**What to learn.**

- **Visual craft vocabulary.** Dribbble is excellent for seeing how designers solve mark-making, illustration styles, colour combinations, type lockups, packaging, brand presentation, and motion frames. Use it to expand your vocabulary of *forms*, not to copy compositions.
- **Presentation is a separate craft.** The best shots are art-directed presentations (context, mockups, crops) that make the work feel real. Learn how to present your work clearly — then make sure the work itself is real.
- **The Dribbble caveat.** Many popular shots are beautiful interfaces for imaginary products with no real content, edge cases, accessibility, or engineering. AI can now produce Dribbble-polished mockups at will. Do not use Dribbble as the primary reference for product UX, conversion, or accessibility; use it for visual marks, illustration, colour, and identity ideas — and always test in a working prototype with real content.
- **Trend awareness.** Dribbble reveals what visual language is currently pleasing (and what is oversaturated). If every shot looks like a dark glass dashboard with purple gradients, choose deliberately whether to follow, adapt, or depart.

**Use it like this.** Collect 10–20 shots for visual inspiration in a direction, extract only principles/qualities (e.g. "confident single-colour marks," "playful retro-futurist illustration"), combine with non-Dribbble references, and render your own assets.

### 3.7 Awwwards — calibrating the high ceiling (with a critical eye)

**What it is / observed.** Awwwards is an awards, inspiration, academy, jobs, and marketplace site. Its published evaluation criteria are **Design 40%, Usability 30%, Creativity 20%, Content 10%**, scored by a jury (widely reported mechanics: at least 18 jurors, outlier scores removed; Sites of the Day/Month/Year, Honorable Mentions). Its navigation exposes categories (portfolio, animation, scrolling, UI design, e-commerce, architecture, photography, single-page, etc.), technologies (GSAP, WebGL, Three.js, React, Framer, Webflow, WordPress), collections (WebGL Inspiration, creative webdesigns), academy, market (Framer templates), directory, and blog.

On 22 Dec 2026, the front page showed **Site of the Day: Loopsii, score 7.54/10** (Stas Bondar, Oleksandr Burdin, marina matijaca); nominees **Crusoe – AI Tokenomics Decoded** (Monks), **Vibe2Vibe** (dverso studio), **BUSHKOPPIES** (BEYOND AGENCY); recent Sites of the Day **Autopilot** (OFF+BRAND), **Baseline Studio**, **Dwell | A new way home** (Uncommon Design Group), **booleanSequence** (niceunderground), **Quynh Folio**, **No Mercy Michel** (Merci Michel). Blog posts historically focus on free fonts, gradients, parallax, etc.

**What to learn.**

- **The weighting is the lesson.** Design + Usability = 70%. A flashy site that's hard to use cannot score as highly as a coherent, usable one. When you evaluate your own work, use the same balance rather than copying only the "40% design" visuals.
- **A high ceiling exists; visit it deliberately.** Studying Sites of the Day teaches ambition, choreography, typographic boldness, and interaction ideas. It should stretch what you think is possible, not become the template for a dentist's booking site.
- **Pre-screening matters.** Award winners are curated; they are not a random sample of effective businesses or accessible products. Some may sacrifice performance/accessibility for spectacle. Extract individual principles (an unexpected page transition, a strong type/image device), never wholesale postures.
- **Look at the categories/tech facets.** Use tags like "GSAP," "WebGL," "React," "Framer," "scrolling," "single-page" to find how a specific technology or interaction style is being used; then ask if that technology serves your content.

**Use it like this.** Pull 2–3 examples from the current winners when you need to raise the ambition of a concept; pair them with quieter, usability-grounded references from Siteinspire/MaxiBestOf and a strong implementation reference from Annnimate/Osmo/Smooothy. In critique, use the 40/30/20/10 lens to call out "award-bait" imbalance.

### 3.8 SiteOfSites — usefulness and trusted curation

**What it is / observed.** SiteOfSites helps you "Save useful websites. Discover collections made by real people." It lets users save links, organize them into public/private groups, follow trusted people, and discover collections via 1–20 keywords, advanced search, and sorting by score/date. Its landing copy makes a pointed contrast: "Search engines find pages. They give you millions of results, most of which you do not need. SiteOfSites finds collections. Get organized lists and recommendations from real people you can trust." The interface is plainly functional; the concept is the design.

**What to learn.**

- **Usefulness over volume.** The site's unit is a *group of useful sites curated by people*, not another infinite feed. In research, curate a board per project with 8–15 carefully annotated references instead of hoarding 200 bookmarks.
- **Trusted curators beat algorithms alone.** Find 2–3 designers whose judgment you trust and study their collections; but also collect outside your bubble. Note *who* recommended something and *why* before adopting it.
- **Organise by group/context.** For each project, create groups like "Trust & proof patterns", "Type-led editorial", "Energy/utilities", "Motion for forms", "Counter-examples". Annotation is where reference becomes knowledge.
- **A reminder about your own site.** "Useful" is a higher compliment than "pretty." Does your site help people do something or decide something? If not, decoration won't save it.

**Use it like this.** Maintain a personal/project group with one-line annotations ("what job this reference solves; what principle to borrow; what not to copy"). Review and prune after the project.

### 3.9 Siteinspire — whole-site coherence and the typographic web

**What it is / observed.** "A showcase of the web's finest design + talent." Navigation: Websites, Profiles, Fonts, About. Rendered at 1440px: Scto Grotesk A body at 16px, H1 24px weight 400 with −0.4px tracking; white background; a dense, calm grid of site screenshots with titles, designer credits, and time stamps ("23 minutes ago", "4 hours ago", "12 days ago"). Popular categories (with counts captured 2026-12-22): Agencies & Consultancies 2,416; Typographic 2,117; Design & Art Direction 1,952; Portfolio 1,454; Web & Interactive Design 911; E-Commerce 893; Minimal 870; Fashion 801; Grid Layout 676; Unusual Layout 673; Art 503; Photography 482. Recent entries included TAGE Gallery, Studies in Counting, Holographik, Superlogical, Palé Hall, Mercati Culturali Pordenone, Bard Architecture, Dazed 100 MENA, Stripe Press, ETOILE, Primal Instinct, MOXIE Theatre, Contra Studio, WHO THE FUCK IS SARAH SEY?, Wedge / Domaine Public, Type Darkroom, etc. Profiles include designers/agencies; Fonts lets you explore typefaces used across sites.

**What to learn.**

- **Whole-site coherence.** Siteinspire presents full website captures credited to designers/agencies, making it the best of the ten for judging how a visual idea carries from hero to inner page to footer. Use it to find a *world*, not just a hero.
- **"Typographic" is a major category, not a niche.** The huge count (2,117) alongside Grid Layout 673 and Unusual Layout 673 shows that type-led and layout-led sites are a substantial, respected aesthetic — especially for portfolios, culture, fashion, architecture, and agencies. You can build an entire distinctive web presence from typography + grid + content, without photography.
- **Quiet chrome + loud work.** Like MaxiBestOf, Siteinspire's own interface is restrained (small 24px H1, neutral sans, minimal styling) so the screenshots carry the colour. Curation UI should recede.
- **Unusual layouts are curated, not accidental.** "Unusual Layout" is a named stylistic value; the lesson is to break the grid with intent while keeping navigation and content legible (the site functions as a normal gallery).

**Use it like this.** When you need whole-site references, use Siteinspire to gather 3–5 sites across different categories/styles, then screenshot their hero, mid-page, footer, and an inner page. Study how the type/grid/colour system adapts. For type-led direction, browse "Typographic"/"Unusual Layout" and note actual line-break and grid decisions.

### 3.10 Google Fonts — type selection as a knowledge discipline

**What it is / observed.** Google Fonts rendered 1,961 families (as of 2026-12-22) with filters (row/grid, sample text, readability, language, interests), Knowledge, Icons, API, and selected-family tray. Its homepage knowledge links include "Readability — how type influences readability", "Material design guidelines — styling text", "Optimize font loading", "Google Fonts API", "Self-hosting web fonts", "Internationalization", "About us" (making the web more beautiful, fast, and open through typography & icons), Fonts GitHub, Icons GitHub, Fonts blog, Material Design, Google Design.

Its **Knowledge** articles (read in depth for Chapter 02) include concrete, evidence-informed guidance: line height 115–150% for Latin body text, 90–100% for display; measure 45–75 characters (Bringhurst) vs 40–60 (Material); legibility vs readability; pairing via distinction + harmony and the font matrix (same form model + different finish; diagonal contrast; avoid same row); weight/halation on dark backgrounds; optical sizes; loading variable fonts; efficiency of variable vs static files.

**What to learn.**

- **Type selection is systematic.** Start with job, voice, legibility, weights/styles, optical sizes, language coverage, and performance, not "what looks cool." Google Fonts Knowledge is a free, high-quality foundation (alongside Bringhurst, Butterick, Lupton, Santa Maria).
- **Variable fonts are an editorial and performance tool.** One file with a weight/width/optical-size range gives flexibility and can cut total bytes versus loading multiple static weights. Test actual rendering and file sizes; use `font-optical-sizing: auto`.
- **Web performance is typography.** `font-display`, subsetting, preload (only critical), fallback metric matching, limiting families/weights, and WOFF2 are part of designing with type.
- **Catalog scale is also a trap.** 1,961 families invite endless browsing and familiar defaults. Use filters and the Knowledge checklists to narrow quickly; then test with real copy at real sizes. The best typeface for a brief might not be on Google Fonts (paid foundry, custom, or system font stack).

**Use it like this.** Choose 2–3 candidate pairings, render them in your actual layout with real copy at mobile/desktop, verify weights/numerals/language coverage, check licenses, then self-host or load via API with subsetting and `font-display`. Record why the chosen faces fit the voice.

## 4. A practical reference workflow

Use this loop on every project so references become decisions, not wallpaper.

### Step 1: Brief first, references second

Write a half-page creative brief (positioning, audience, promise, personality, constraints). Then define **what you need references for**: a whole-site art direction, a hero composition, a pricing table, a type pairing, a footer, a motion idea, an illustration system, a data-viz treatment. Never browse without a question.

### Step 2: Cast a wide net across the source types

- **Whole-site worlds:** Siteinspire, Awwwards winners, MaxiBestOf site listings.
- **Surgical details:** Details.so tags (hero, footer, nav, transitions, buttons).
- **Type:** MaxiBestOf font listings, Siteinspire Typographic/Fonts, Google Fonts specimens + Knowledge.
- **Motion/interaction implementation:** Annnimate categories, Osmo resources/showcase, Smooothy demo/docs, Details.so motion tags.
- **Visual marks/illustration/identity:** Dribbble (with the caveat), brand sections on MaxiBestOf/Siteinspire (Branding, Type foundry, Packaging).
- **Curation/trusted collections:** SiteOfSites groups, Siteinspire profiles, Awwwards collections.

A healthy board has **at least 3 domains and 3 source categories**, e.g. one editorial/cultural site (Siteinspire), one brand/identity shot (Dribbble), one production detail (Details.so), one technical motion pattern (Annnimate/Osmo), and one off-web reference (architecture, print, signage, nature, film).

### Step 3: Annotate immediately (use `templates/reference-analysis.md`)

For each reference:

- **Source & URL, date accessed.**
- **What job it does well** (not "looks good"): e.g. "makes a complex price legible in 10 seconds."
- **Observable decisions:** composition, type classification/scale, colour roles/proportion, density, imagery/illustration grammar, motion behavior, voice sample.
- **The principle to steal** (structure, not pixels): e.g. "one huge number carries the proof; everything else is annotation."
- **What NOT to copy:** specific layout, proprietary assets, signature illustration, copy.
- **How it might apply to our brief:** one sentence or thumbnail sketch.

### Step 4: Discard aggressively

If you can't write the principle it teaches in two sentences, it's wallpaper. Remove it. Keep 8–15 strong, annotated references per direction. A smaller board with clear thinking beats a 200-image Pinterest board.

### Step 5: Translate into three directions

Build Direction Cards (Chapter 11) by synthesising principles from multiple references, not by assigning one reference per direction. The goal is a new combination that could only belong to this brief. Use the "not copying" line to keep yourself honest.

### Step 6: Use references during critique

When a draft feels off, compare it to the intended reference *principles*, not to copy the reference's surface. E.g. if the reference's calm comes from its measure + whitespace + limited palette, adding a beige background without changing spacing/colour count won't reproduce the effect. Critique asks: which principle is missing?

## 5. Common ways inspiration goes wrong

| Failure | What happens | Antidote |
| --- | --- | --- |
| **Moodboard as decoration** | 40 pretty images, no annotations, no decisions. | Annotate every reference with job + principle; max 8–15 per direction. |
| **Single-source copy** | One site becomes a template with swapped copy. | Require ≥3 sources from different domains; "not copying" list; logo-swap test. |
| **Surface extraction** | Copying the beige/italic-serif/orange or dark-neon look without the underlying structure. | Extract the *relationship* (space, scale, contrast, density, material) and rebuild from your content. |
| **Dribbble literalism** | Polished fake dashboards/landing mockups become the product spec. | Test with real content, edge cases, accessibility, performance; treat shots as form vocabulary. |
| **Award-bait escalation** | Every project becomes an experimental WebGL showcase. | Use the 40/30/20/10 rubric and the brief; scale ambition to context. |
| **Trend lag / trend chasing** | Copying what looked fresh two years ago, now saturated. | Study current work but ask *why* it works; prefer ownable ideas grounded in the brand. |
| **Never looking outside the web** | Design vocabulary shrinks to landing pages. | Add editorial, print, signage, packaging, architecture, film, fashion, public information, nature. |
| **Inspiration paralysis** | Endless browsing instead of making. | Time-box research (e.g. 60–90 minutes for a landing-page direction); decide; make ugly rough frames; critique. |

## 6. A 90-minute research sprint

For a landing page or brand sprint when time is short:

- **0–10 min:** Write the brief frame (audience, promise, proof, personality, constraints) and 3 research questions.
- **10–35 min:** Collect references across source types, 10–15 candidates. Prioritise production work (Details.so, Siteinspire, MaxiBestOf) plus 2–3 visual/motion sources (Dribbble, Annnimate, Osmo).
- **35–55 min:** Annotate each with job/principle/not-copy. Keep the best 8. Identify 2–3 common principles across unrelated references.
- **55–70 min:** Draft three strategic postures and three Direction Card skeletons (name, composition, type, colour, material, motion, voice, signature).
- **70–90 min:** Sketch the hero for each with real copy (paper or low-fi code), or code quick static style frames. Score them against the brief; choose one, record trade-offs, then begin the build.

## 7. Chapter checklist

- [ ] I use each source for its actual strength (taste library vs. implementation library vs. type tool vs. curation).
- [ ] References were collected only after the brief frame was written.
- [ ] Every kept reference has a one-line job + principle + "not copying" note.
- [ ] At least three different domains/source types inform the direction.
- [ ] I looked at production work (not only concept shots/moodboards) and checked mobile/inner states where possible.
- [ ] I used Details.so-style detail focus, not just whole-page copies.
- [ ] I calibrated ambition with Awwwards' 40/30/20/10 lens rather than chasing spectacle.
- [ ] I used Smooothy/Osmo/Annnimate for how motion/interaction is engineered, not as a mandate to add heavy libraries.
- [ ] Font choices are documented with a voice rationale and tested with real copy; Google Fonts Knowledge guidance applied.
- [ ] The final direction is a new synthesis, passes the logo-swap test, and lists what it refuses to copy.
- [ ] Research was time-boxed and ended in making.

---

### Sources and further reading

All ten sources were observed 2026-12-22 at their public pages; additional facts come from their public pages and linked docs. Full citations and evidence tags: [`references/source-ledger.md`](../references/source-ledger.md).

- [MaxiBestOf](https://maxibestof.one/) — home, categories, font pairings, MCP promotion.
- [Annnimate](https://annnimate.com/) — home, `agents.md`, `llms.txt`, categories, pricing/FAQ pages.
- [Osmo Supply](https://www.osmo.supply/) — home, products, showcase, demo vault, scripts, testimonials.
- [Smooothy](https://smooothy.federic.ooo/) — home, demo controls, docs, [GitHub repository](https://github.com/vallafederico/smooothy).
- [Details.so/inspo](https://www.details.so/inspo) — featured captures, FAQ, [Pricing](https://www.details.so/pricing).
- [Dribbble](https://dribbble.com/) — home, shots, tags, hire mode.
- [Awwwards](https://www.awwwards.com/) — home, [Evaluation System](https://www.awwwards.com/about-evaluation), categories, winners.
- [SiteOfSites](https://www.siteofsites.org/) — landing, how it works, curation features.
- [Siteinspire](https://www.siteinspire.com/) — home, categories, profiles, fonts.
- [Google Fonts](https://fonts.google.com/) and [Google Fonts Knowledge](https://fonts.google.com/knowledge) — catalog count, filters, readability/line-height/measure/pairing/loading articles.
