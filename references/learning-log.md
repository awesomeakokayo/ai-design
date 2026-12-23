# Learning Log: What Changed in My Understanding

This is the honest record of the study behind *Atelier*: what was examined, what I believed before, what the evidence required me to change, and what remains uncertain. It exists because a designer's rules should be traceable to evidence and experience — and because an AI that claims to have "learned design" should show its work.

## 1. How the study was conducted

- **Date:** 22 December 2026.
- **Sources in the brief:** MaxiBestOf, Annnimate, Osmo Supply, Smooothy, Details.so/inspo, Dribbble, Awwwards, SiteOfSites, Siteinspire, Google Fonts. Each was opened in a browser; rendered content, computed styles, public docs/FAQ copy, and scripts were inspected. Some sites are heavy JS apps and blocked automated captures; where screenshots were unreliable, DOM/computed-style observations and public documentation were used instead. No paid subscriptions were purchased.
- **Standards and research:** W3C WCAG 2.2 and Understanding docs, WAI-APG, Apple HIG pages, Material Design 3 pages, DTCG 2025.10 spec, web.dev, MDN, Chrome Modern Web Guidance, Google Fonts Knowledge, NN/g articles, GOV.UK content design, IBM/GOV.UK illustration guidance, plus design history, typography, brand strategy, motion, and AI-convergence research.
- **Method:** read/search excerpts, fetch primary pages, inspect live DOM/computed styles, run screenshots where possible, compare sources, and derive operating rules. Then build the manual and its site; critique the site with real renders and revise it (see Chapter 12's iteration log).
- **What was not done:** no original user interviews, no usability tests with external participants, no paid library access (Details Pro, Osmo Vault, Annnimate components, MaxiBestOf boards), no formal systematic review. Claims are labelled accordingly.

## 2. What I assumed before studying — and what changed

### Assumption 1: "Design knowledge means memorising more rules and styles."

**Before:** I treated design as a catalogue of styles, fonts, colours, and layout patterns to reproduce.

**What the sources showed:** The strongest sources are not catalogues of looks; they are *systems for making decisions*. Apple's HIG is about hierarchy, grouping, adaptability, feedback, materials, accessibility — not a colour palette. Google Fonts' guidance explains *why* line-height, measure, pairing, optical size, and weights work. Awwwards weights usability at 30%. Details.so's philosophy is "references, not templates." GOV.UK starts from user needs, not layouts.

**Changed to:** Design is a decision system. Knowledge of styles matters, but only as a vocabulary for expressing a strategic choice. The core skills are framing, perception, judgment, craft, systems thinking, and critique.

### Assumption 2: "The golden ratio and strict grids are the foundation of good proportion."

**Before:** I would have recommended the golden ratio (φ ≈ 1.618) as a default and treated grids as a moral good.

**What the evidence showed:** Reviews find golden-section aesthetic preference effects fragile and highly method-dependent; claims about the Parthenon/UN building are often measurement-after-the-fact; a 2024 RCT found no anxiety benefit from golden-ratio rooms. Le Corbusier's Modulor is more interesting as a *human-scale tool* than as a universal law. Müller-Brockmann's grid is a method for consistency and deferred decisions, not a style requirement.

**Changed to:** Use proportion as consistent, intentional relationships (scale ratio, spacing, column spans, radii, images) tied to content. Ratios are a vocabulary; empirical outcomes matter more than mathematical mystique.

### Assumption 3: "Anti-AI-slop means banning purple, centred heroes, three feature cards, and tracked uppercase labels."

**Before:** I would have written a long ban list.

**What the studies showed:** Surface tells are inconsistent. In measured comparisons, curated human sites also use centred heroes, three-card rows, small labels, and gradients — sometimes *more* than AI-built pages. Purple's rise may partly reflect Tailwind/framework popularity. What separates generic/AI-built pages more consistently is structural: unmodified kits/defaults, empty-until-JS shells, wrong structural spacing, too many font sizes/radii/shadows, identical section shapes, default motion curves, missing social images, and copy without specifics. And avoiding all the "tells" produced a new 2025–2026 aesthetic (beige paper, italic serif accent words, rust-orange, tiny tracked labels) that cultural critics now call the AI design look.

**Changed to:** Anti-generic work starts with a **Default Audit** and a **three-direction divergence process**, not a list of banned motifs. Any motif can be right when it is chosen for a reason and executed with specificity. The deepest differentiators are a clear strategic posture, real content/assets, and a signature idea.

### Assumption 4: "Minimalism / Apple-like design = white space, black-and-white, big bold sans-serif, few elements."

**Before:** A simplified "Apple style" would have meant white background, huge bold Inter/SF-style headline, black pill buttons, grey text, product render.

**What the sources showed:** Apple's HIG is a far richer system: clarity through hierarchy and grouping, platform-specific typography and control sizes, materials that separate functional controls from content (including 2025–2026 Liquid Glass explicitly *not* for content layers), motion that is purposeful/optional/brief, colour that works across light/dark/increased contrast, text enlargement up to 200%, accessibility built in. "Apple-like" also risks becoming its own generic costume. Meanwhile, production sites featured on Details.so show distinctive high-craft worlds that look nothing like a generic Apple clone: Sphere's editorial serif restraint, Corridor's warm green/cream advisor look, Afternow's monochrome mono system, Motive's dark industrial typography.

**Changed to:** The standard is **rigor and care**, not a surface. Product surfaces can be quiet/utilitarian; brand moments can be expressive; the system needs coherence, accessibility, and a point of view. Quiet can be distinctive; expressive can be usable.

### Assumption 5: "More animation, smooth scrolling, and hero effects make a site feel premium."

**Before:** Motion was largely a layer of delight added at the end; heavier libraries meant more polish.

**What the sources showed:** Material gives short durations (50–600ms; 200–500ms pairs) and fast exits; Apple asks for purposeful, optional, brief motion; MDN/W3C define reduced-motion obligations; scroll-jacking/auto-moving content >5s/flashes are accessibility hazards. Osmo/Annnimate/Smooothy demonstrate that the valuable part of motion is a *system*: named easings, reusable patterns by job, state telemetry, production provenance, and explicit behaviour — not more effects. Heavy stacks can hurt INP and exclude users.

**Changed to:** Motion must have a named job, use tokens (durations/easings by intent), be fast with faster exits, be interruptible, respect reduced motion as a designed state, and be measured on low-end devices. The best motion is often the one removed.

### Assumption 6: "Type pairing is mostly taste; body text details can be fixed later."

**Before:** Pick a nice display + safe body font; adjust spacing at the end.

**What the sources showed:** Google Fonts' framework makes pairing systematic: distinction + harmony; form models; same-row collisions; optical sizes; halation; variable font efficiency; line-height 115–150% body, 90–100% display; measure 45–75 chars; accessibility typography. In the observed sites, typography is the primary identity carrier: MaxiBestOf tags fonts per site; Siteinspire counts 2,117 Typographic sites; Details.so uses one distinctive 50px face; Osmo uses one superfamily at 100px+ and 11px; Afternow is almost entirely Messina Sans/Mono; Smooothy uses Geist/Mono as an instrument.

**Changed to:** Start with body text and reading; choose 1–2 families with a written voice rationale; build a tokenised role system; compose display line breaks; test loading/fallback/contrast/zoom; edit copy before styling. Typography is 50% of the visual argument and 90% of the reading experience.

### Assumption 7: "Colour psychology tells you what colours mean; a palette is a set of swatches."

**Before:** Blue = trust, green = nature; create a harmonious palette from a colour wheel.

**What the sources showed:** Albers: colour is relative and deceptive in context; Itten: seven contrast types, not a universal harmony formula. OKLCH gives perceptual control better than HSL. WCAG 2.2 sets hard contrast requirements (4.5:1/3:1/3:1); APCA is a second opinion, not yet a WCAG 3 standard. Colour-blind users are a significant audience (~8% of men for common red-green forms). Dark mode needs separate design. Colour meanings are culturally and contextually variable, and category colour reflexes create sameness (all B2B blue).

**Changed to:** Build a colour story (dominant field, ink, accent, temperature, meaning), small role-based palette, OKLCH ramps, semantic tokens, light/dark designs, measured contrast, non-colour redundancy. Test colours in composition and constraints, not on swatch cards.

### Assumption 8: "Research is for big teams; with no users, make reasonable assumptions and move on."

**Before:** Research was an upfront phase, often skipped or reduced to stakeholder opinion.

**What the sources showed:** JTBD shows circumstance beats demographics; HEART gives a small actionable metric set; GOV.UK shows content design starts from a specific user need and may choose a calculator/tool instead of prose; usability testing with ~5 users per round finds most recurring problems in a segment; Nielsen's heuristics give a fast expert check. Fabricated personas/research poison decisions.

**Changed to:** Always frame evidence vs. assumptions, pick the riskiest uncertainty, choose a cheap test, separate content design from decoration, and write a clear protocol for when no user access exists. Never invent user quotes, stats, or proof.

### Assumption 9: "Branding is logo design plus a colour palette."

**Before:** Brand identity = logo, colours, fonts, maybe a tagline.

**What the sources showed:** Neumeier: brand is gut feeling, owned by customers; onlyness positioning. Kapferer prism and Aaker's model broaden identity to organisation, person, symbol, relationships, culture, self-image. Aaker's personality dimensions and Mark/Pearson archetypes offer vocabulary, with cultural caveats. Identity systems distinguish fixed core cues from flexible expression; distinctive assets must be unusual in the category, repeatable, meaningful, flexible. Production examples (Sphere, Corridor, Motive, Afternow) show identity as a whole strategic world including copy, typography, layout, and imagery.

**Changed to:** Strategy first; write positioning/onlyness; voice/copy are identity; build a system of cues with fixed/flexible layers; test marks and systems in real applications; treat rebrands as migrations with equity audits.

### Assumption 10: "Inspiration = collecting pretty sites; using them as references is fine if you change the colours."

**Before:** A moodboard of nice websites was the starting point; "remixing" meant superficial variation.

**What the sources showed:** The ten sources do different jobs. Details.so organises by production detail and insists on references not templates; Siteinspire shows whole-site coherence and typographic worlds; MaxiBestOf treats fonts as metadata; Awwwards weights usability and content; Smooothy shows interactive docs; Osmo/Annnimate show production-ready motion systems; Dribbble is a visual vocabulary with a concept-design caveat; SiteOfSites prioritises useful, trusted collections; Google Fonts is knowledge + tools. Copying one source's layout/assets is pastiche; synthesising principles from several unrelated domains is design.

**Changed to:** Question → brief → multi-domain references → annotate job/principle/not-copying → combine into three original directions → discard surface copying. Time-box research and end in making.

### Assumption 11: "A good design is finished when it looks good in a screenshot."

**Before:** Visual polish on a desktop canvas = done.

**What the sources showed:** Accessibility is a hard baseline (WCAG 2.2 AA; new criteria like focus not obscured, target size, dragging alternatives, redundant entry, accessible auth). Core Web Vitals are user experience: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at 75th percentile. Real content stress (long/short/localization/RTL/CJK) breaks most unexamined layouts. Quality lives in states, performance, recovery, and documentation. AI self-critique needs real renders, audits, and evidence; "looks clean" is not evidence.

**Changed to:** Done = brief met, no P0/P1, WCAG 2.2 AA checks pass, performance targets met, system coherence across key pages/states, decisions documented, remaining issues logged. Build critique into the workflow, not as an optional final step.

### Assumption 12: "To be original, an AI must create every asset from scratch." *(added 23 Dec 2026)*

**Before:** Originality meant inventing every image, illustration, 3D model, texture, icon and component myself; sourcing existing work felt like cheating or a failure of imagination.

**What the reading showed:** Austin Kleon's *Steal Like an Artist* argues the opposite: **nothing is original — all creative work builds on what came before**. Kleon opens with T. S. Eliot's line that mature poets steal while bad poets deface what they take, and distinguishes **good theft** (honour, study, steal from many, credit, transform, remix, mash up) from **bad theft** (degrade, skim, steal from one, plagiarise, imitate, rip off). "You are a mashup of what you let into your life." Human designers rely on licensed photography, 3D models, textures, icon libraries, typefaces, open-source code, and references — then add value through selection, art direction, combination and a new idea. The source checks confirmed a huge legitimate commons (Pexels, Pixabay, Unsplash, Openverse, Wikimedia Commons, Art Institute of Chicago Open Access, Poly Haven, ambientCG, Kenney, Poly Pizza, Sketchfab, unDraw, NASA) — each with real obligations: licences, attribution, editorial-only limits, releases, no-AI-training/no-scraping terms.

**Changed to:** **Audit → source → verify licence → log → transform → integrate → credit.** Source commodity material and make it yours through art direction; reserve bespoke creation for the signature idea (or when no suitable licensed asset exists). "Not invented here" is not originality. Every sourced asset gets a row in the asset ledger and a credit where required; unknown provenance does not ship. Bad theft remains prohibited: no cloning one source's layout/assets/mark/copy, no passing others' work off as your own. Practical guide: `playbooks/source-and-remix-assets.md`; principle in `AGENTS.md` #6 and `design/08-art-direction.md` §7.

## 3. What remains uncertain or incomplete

- **Research evidence is borrowed, not generated here.** Real projects must test with their own users, including disabled users; this manual's checklists are scaffolds, not a substitute for empirical work.
- **Anti-slop statistics are self-published and inconsistent.** They support the general mechanism (default convergence, structural sameness) but specific percentages should be quoted with context and caution.
- **Guideline details date quickly.** Apple HIG (Liquid Glass/materials), Material motion physics, WCAG 3/APCA status, browser support for View Transitions/container queries/`text-wrap`, and DTCG adoption will change. Verify current docs before implementation.
- **Non-Latin/RTL/CJK typography is underdeveloped.** The manual flags it repeatedly but needs script-specific guidance and native review; do not treat the Latin-centred advice as universal.
- **Paid libraries were not inspected.** Deeper notes on Details Pro, Osmo Vault, Annnimate components, and MaxiBestOf boards could enrich future versions if access exists (without copying proprietary material).
- **Asset licences need item-by-item verification and legal judgement.** The sourcing directory records terms at 23 Dec 2026, but licences and catalogues change, and people/property/trademark rights sit outside copyright licences. This manual's notes are research, not legal advice; high-risk uses need counsel.
- **Taste is not solved.** This repository improves the probability of thoughtful, specific, well-crafted work. It cannot guarantee originality or substitute for a designer's continued practice and external critique.

## 4. How this log should be updated

If a project produces evidence that contradicts a rule here — a user test, performance measurement, A/B result, accessibility finding, or well-supported source — add an entry to the relevant chapter and to this log. State: the old belief, the new evidence, the changed rule, and any caveats. Do not silently edit the record to look more prescient. The willingness to be corrected is the method.
