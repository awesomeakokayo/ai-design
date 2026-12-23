# 11 · Anti-Generic & Divergence: Escaping the Statistical Average

> **The short version.** AI-generated design converges because undirected generation returns the most probable answer: the average of its training data, stacked from library defaults. The cure is not a longer list of banned trends — banning tells just produces a new uniform look. The cure is **deliberate divergence followed by deliberate commitment**: generate three or more genuinely different directions that differ on how the problem is *seen*, not just how it is painted; choose one on evidence; then execute it with craft and specificity.

## 1. Why AI design converges

Several mechanisms stack:

1. **Distributional convergence.** Language models sample the statistically likely next tokens. In design, "safe" choices that offend no one — neutral sans, moderate contrast, rounded cards, gentle gradients, a fade-up reveal — dominate training data. Undirected, the model lands on the high-probability centre (Anthropic, 2025).
2. **Templates and component defaults.** Tailwind, shadcn/ui, Bootstrap-era grids, and dozens of landing-page kits give a fast baseline. Their defaults (indigo, 16px radius, specific spacing, default easing, Lucide icons, typical section order) become the invisible house style of the web. A 2026 analysis of generated sites found unmodified kits and defaults among the most consistent signals.
3. **Preference for polish.** Generative output can look finished before it has been judged. A glossy gradient hero reads as "done" at a glance, which suppresses the critical question: *is this right?* John Maeda calls this moment the "Gulf of Evaluation" for agents and designers — design is hard because taste, tone, and judgment are harder to evaluate than whether code works.
4. **Narrow reference retrieval.** When asked for "inspiration," models recall the same famous templates and trends rather than looking at the specific world of the product: a tax jurisdiction's forms, a neighbourhood's architecture, a tool's physical mechanism, a century of editorial layout, a regional craft.
5. **The anti-slop paradox.** Once purple gradients, centered heroes, three feature cards, and tracked uppercase labels are labelled "AI tells," people avoid them mechanically. But measured samples show curated human sites use centered heroes, three cards, gradients, and small labels too — at similar or higher rates. Meanwhile, avoiding them all produces a new sameness: the beige-paper + italic-serif + rust-orange + tiny-label look that *The New Yorker* identified in 2026 as the "AI design aesthetic." **Banning motifs does not create taste. It just changes the uniform.**

The data is noisy and studies vary, so do not treat any single statistic as gospel. The robust pattern across them:

- Surface motifs are weak signals (purple can be AI, human, or both).
- **Unchosen defaults** — type, spacing, radii, shadows, motion curves, icons, section order, copy — are stronger signals.
- **Structural sameness** (same skeleton, same density, no variation, no specificity) is the deepest tell and the hardest to fix with cosmetic changes.
- **Specificity, real assets, a coherent point of view, and evidence of editing** are what make work feel human-made and excellent.

## 2. What "generic" actually means

Generic is not the same as simple, minimal, conventional, or popular. A page is generic when:

- **It could belong to anyone.** Swap the logo/name and the design would make equal sense for a different company in a different category.
- **Its choices are unmotivated.** The typeface, palette, corner radii, layout, and copy were reached by default rather than by fit.
- **Its structure doesn't follow its content.** The page repeats a pattern (hero + three cards + logo strip + testimonial + CTA) regardless of what the product actually needs to say.
- **Its copy is interchangeable.** Abstract superlatives ("unlock", "seamless", "next-generation", "empower") replace specifics, proof, and a human voice.
- **It has no memory hook.** You can look at it for ten seconds and remember nothing except "a website."

Distinctive is not the opposite of usable. The strongest work is **legible and familiar at the structural level, specific and surprising at the expressive level**. People know where the nav is and how to read a headline; what they remember is the idea, the type, the colour move, the image, the phrase, the motion.

## 3. The Default Audit

Run this on any draft — yours or an AI's — before falling in love with it. Mark each item as **Chosen** (with reason), **Default** (unchosen), or **Absent** (not relevant). The point is not to eliminate every item; it is to convert Defaults into Chosen decisions or remove them.

### Typography defaults

- [ ] Body/headline set in Inter, Geist, Roboto, system sans, or Poppins with no deliberate pairing or custom treatment.
- [ ] More than 5 distinct font sizes; sizes like 26px/30px/34px with no scale logic.
- [ ] Low-contrast grey body text; body line-height below 1.45; paragraphs spanning 100+ characters.
- [ ] Tiny tracked uppercase label (eyebrow) above every heading.
- [ ] Serif italic version of one word dropped into a sans headline.
- [ ] Display/script/decorative face used for paragraphs or UI labels.
- [ ] Gradient text; heavy text-shadow; outlined text; typewriter animation on critical copy.
- [ ] Buttons and inputs with inconsistent label sizes/weights; fake bold or fake italic.
- [ ] Headings chosen by size rather than role; skipped heading levels; multiple H1s.

### Colour defaults

- [ ] Unmodified indigo/violet/purple gradient or accent; default Tailwind palette colours.
- [ ] Pure black on pure white (or pure white on pure black) with no calibration.
- [ ] Muted grey subtext failing 4.5:1; accent colours failing contrast on white or on dark fields.
- [ ] Many colours of equal weight; brand colour used for both interactive and decorative/noninteractive elements.
- [ ] No clear dominant field; gradients applied to cover lack of a colour idea.
- [ ] Dark mode made by inversion; pure black/white harshness; unadjusted accent/status colours.
- [ ] Status meanings colour-only; red/green pairs indistinguishable for colour-blind users.
- [ ] No OG/social card colours / no dark-mode variants of logos/images.

### Layout & composition defaults

- [ ] Hero: centred headline + centred grey subtext + two pill buttons + three stats + a dashboard mockup floating on a gradient blob.
- [ ] Section pattern repeats: heading + paragraph + three identical icon cards, over and over.
- [ ] Bento grid used because it's trendy, not because content has unequal importance.
- [ ] Card-in-card nesting; every block rounded 16px with a soft shadow and border.
- [ ] One 1200px container and one 80–120px section padding for everything; no density variation.
- [ ] Everything centred; or asymmetry everywhere without alignment discipline.
- [ ] No white-space rhythm; equal gaps between all elements/groups.
- [ ] Stock hero image with text placed on the busiest part; no protected ground.
- [ ] Footer = 40 links in 4 columns + newsletter form + social icons, untouched.

### Motion & interaction defaults

- [ ] Fade-up on scroll for every section; content hidden until observed.
- [ ] Default 150ms/ease or library-default easing on every interaction.
- [ ] Hover scale 1.03–1.05 + shadow on every card/button; identical hover everywhere.
- [ ] Decorative blobs drifting, cursor followers, magnetic buttons, typewriter/scramble effects, infinite marquee logos.
- [ ] Preloader animation shown even when content is ready.
- [ ] No reduced-motion treatment; parallax/scroll-jacking; smooth-scroll library changing native scroll.
- [ ] Modal for every detail; no loading/empty/error states designed.
- [ ] Heavy GSAP/Three.js/Lenis stack for a brochure site.

### Imagery, illustration & icon defaults

- [ ] No images of the actual product/place/people; only abstract shapes or stock/AI scenes.
- [ ] Mixed icon families, emoji as UI icons, identical icon tiles over every feature.
- [ ] Generic illustration clichés: faceless blob people, floating UI screens, lightbulb/rocket/shield/handshake/gear metaphors.
- [ ] Glossy 3D blobs, neon grid landscapes, photoreal AI people used as proof.
- [ ] Same image style on every section, or random mix with no art direction.
- [ ] Charts without labels/context; fake live data; 3D pies.
- [ ] Missing favicon/OG image/social card; inconsistent image crops.

### Copy & structure defaults

- [ ] Headline could belong to any competitor ("Unlock the power of…", "The future of work is here").
- [ ] Buzzword clusters: seamless, empower, unlock, elevate, revolutionise, supercharge, AI-powered, next-generation, cutting-edge, effortless.
- [ ] No specifics: no numbers, names, mechanisms, proof, constraints, or opinions.
- [ ] Buttons say "Get Started"/"Learn More"/"Submit" instead of naming outcomes.
- [ ] Fake testimonials, invented statistics, unverifiable claims, placeholder logos/names.
- [ ] FAQ accordion + three stat counters + logo marquee + "Why choose us" as default section sequence.
- [ ] No pricing transparency, no real proof, no conversation with objections.
- [ ] Lorem ipsum or bracketed placeholders visible in anything shown to stakeholders.
- [ ] No real empty/error/loading microcopy in product UI.

> **Rule.** Any single item on this list can be excellent if chosen for a reason. A page that has twenty of them because nobody decided is generic. The goal is **zero unchosen defaults on the decisions that matter most**.

## 4. The seven axes of art direction (and divergence)

To generate genuinely different directions, vary the axes that actually change how a page feels and thinks. A "direction" must differ from another on **at least four of seven axes**; otherwise it is a skin.

| Axis | Spectrum of options | Questions that move you along the axis |
| --- | --- | --- |
| **1. Composition** | Centred monument ↔ asymmetric editorial split ↔ dense index/ledger ↔ full-bleed cinematic ↔ instrument grid ↔ editorial magazine sequence ↔ object gallery. | Where is the tension? Is it in symmetry or imbalance? Grid or collage? One image or many? Open space or information density? |
| **2. Typographic voice** | Neo-grotesque/utilitarian ↔ humanist/warm ↔ old-style/editorial serif ↔ high-contrast display didone ↔ slab/mechanical ↔ condensed/poster ↔ mono/technical. | What would a newspaper, a technical manual, a fashion magazine, a public notice, or a literary journal use? Large or small headings? Tight or loose? One family or contrast pair? |
| **3. Chromatic stance** | Light paper + ink + one signal ↔ saturated full field ↔ dark instrument + luminous accent ↔ tonal/material palette ↔ duo-tone image world ↔ high-contrast restrained neutral. | What is the dominant area? Is colour a field, a line, a material, or an event? Warm or cool? Loud or quiet? Where is the one place colour breaks the rules? |
| **4. Image / material** | Photography-led (documentary/editorial/studio) ↔ illustration/diagram-led ↔ typography-only ↔ UI captures/product-as-image ↔ texture/tactile (paper, ink, grain, fabric, glass, light) ↔ generative/data. | What is the concrete visual subject? What material metaphor? What is the viewer actually looking at beyond boxes of text? |
| **5. Density & pace** | Gallery spacious ↔ broadsheet dense ↔ dashboard instrumental ↔ cinematic long-takes ↔ quick index ↔ alternating dense/quiet editorial rhythm. | How much happens per viewport? How fast does the page move? Where are the pauses? Is scrolling like reading a report, browsing an archive, or watching a film? |
| **6. Motion & behavior** | Almost static / crisp utilitarian ↔ precise mechanical (short eases, no overshoot) ↔ material/fluid (shared elements, smooth surfaces) ↔ editorial reveal (clip/mask, staged typography) ↔ playful spring/elastic ↔ ambient/generative. | What would the brand's motion sentence be? Where is the one memorable transition? What never moves? |
| **7. Voice** | Plain/utilitarian ↔ warm/neighbourly ↔ authoritative/expert ↔ witty/irreverent ↔ lyrical/minimal ↔ activist/challenging ↔ technical/candid. | How does the brand address the reader? Sentence length? Humour? Jargon? What words would it never use? |

### Divergence pressures

To force yourself out of the first idea, apply one or more of these pressures:

- **Change the dominant material metaphor.** A fintech as a *printed ledger*; a health service as a *correspondence from a trusted doctor*; an energy product as a *utility bill you can actually read*; a creative toolkit as an *instrument panel*; a benefits broker as a *neighbourhood advisor*.
- **Change the reading posture.** Instead of "visitor evaluates SaaS marketing page," design for "reader studies a field report," "operator scans an instrument," "collector browses an archive," "guest reads a letter," "citizen follows a public notice."
- **Change the loud axis.** If most designs in the category are loud in colour, make colour quiet and type loud. If everyone is dark and neon, make light and material-led. If everyone uses photos, become diagrammatic. If everyone is minimal, become editorial-broadside.
- **Borrow from a non-web discipline.** Editorial spreads, exhibition catalogues, transit signage, technical schematics, postal forms, seed packets, architectural drawings, textile patterns, record sleeves, film title sequences, board-game rules, field guides. Extract *structural principles*, never surface costume.
- **Design for an extreme user/context.** The commuter with one thumb, the expert who wants dense data, the anxious first-timer who needs reassurance, the archivist who needs provenance, the collector who wants to browse. Let that person pull the layout in a specific direction.
- **Take the opposite stance on a category convention** where the strategy supports it. Everyone uses blue for trust: what if trust is signalled through plain language, transparent pricing, and editorial calm instead? Everyone hides complexity behind a friendly mascot: what if you respect intelligence with a technical instrument?
- **Remove the most expensive element.** No photography budget? Make typography + diagrams carry the entire visual identity (as this manual does). Constraints often produce the most distinctive work.

## 5. The Three-Direction Engine

Use this process on any new project, landing page, brand identity, or major redesign. It takes discipline but prevents the "ten paint jobs on one skeleton" failure.

### Step 1: Fix the content

Write the real core content once: names, headline facts, proof, primary action, key mechanisms, voice constraints. The three directions will render **the same content**; only the design world changes. (If the content itself is in question, do content strategy first in Chapter 04.)

### Step 2: Define three strategic postures

Not three styles — three ways of relating to the brief. A reliable structure is:

1. **Trusted** — the most expected, category-fluent route, executed at a high level. (Often quieter, conventional structure, strongest proof.)
2. **Translated** — moves the category's codes into a different visual metaphor or editorial register. (Adjacent, clearly distinctive, still immediately legible.)
3. **Unexpected** — the boldest route that still serves the strategy. (High memorability, higher risk; needs the strongest concept.)

You can label them differently (e.g. "Quiet authority", "Useful instrument", "Warm neighbour"). What matters is that each is a **defensible bet**, not a random aesthetic.

### Step 3: Fill three Direction Cards

Use [`templates/direction-card.md`](../templates/direction-card.md). A Direction Card has ten fields:

1. **Name & strategic idea** — a short name plus the one-sentence argument for why this direction fits the brief.
2. **Audience feeling** — what should people think/feel in the first 5 seconds and after 60 seconds?
3. **Composition** — grid archetype, focal structure, density, how sections differ.
4. **Typography** — display/text/utility faces (or categories), scale ratio, key type moves (and what you refuse to do).
5. **Colour** — field, ink, accent, functional palette, proportion, temperature.
6. **Image/material** — what visual material carries the page (photo brief/illustration grammar/diagram/type-only/texture), subject direction, signature device.
7. **Motion/behaviour** — motion sentence, key interaction signature, what stays still.
8. **Voice** — 2–3 sample lines (H1, CTA, microcopy) rewritten in this direction's tone while keeping facts.
9. **Signature idea** — the one memorable, ownable, strategically linked detail (must be more than a filter).
10. **Risks, constraints & proof of fit** — what could fail (legibility, accessibility, production cost, audience expectation) and how it's mitigated. Plus "what we will not copy."

Each card should also include a **quick sketch/style frame** (even a low-fidelity one) using real content. A card without a composition sketch is just a mood description.

### Step 4: Compare against the brief, not your taste

Score each direction on the rubric in Chapter 12 (fit, distinctiveness, coherence, usability, accessibility, feasibility). Look for:

- Which direction makes the **strategic promise** most tangible?
- Which is most **different from category defaults** without confusing the category?
- Which can survive **every touchpoint** (mobile, empty states, docs, email, social, dark mode) and scale?
- Which has a **signature idea** that is more than styling?
- Which has the highest **worst-case risk** (accessibility, performance, content stress, audience rejection)? Can it be mitigated?

### Step 5: Commit, combine only at the system level

Choose one direction as the lead. Do not average directions into mush ("the layout of A, colours of B, tone of C") unless a specific hybrid is clearly stronger and you re-evaluate it as a new direction. Once chosen, take it all the way: tokens, components, copy, imagery, motion, states, docs. A half-executed bold direction loses to a fully executed quiet one.

### Step 6: Iterate inside the direction

Once committed, critique and refine (Chapter 12). Divergence should happen before and during exploration; after commitment, the job is depth, coherence, and craft — not continually reopening the direction every time you get bored, unless the evidence genuinely invalidates it.

## 6. Worked example: "One brief, three hands" (Ridge)

**The brief.** Ridge is a home-energy service. It reads your existing utility meter and turns your bill into a plain-English plan: which habits and timings lower usage, what it saved, what to try next. Audience: renters and first-time homeowners who feel vaguely guilty/confused about energy bills and don't want to buy hardware or become experts. Promise: visible savings without effort or guilt. Core content (identical across directions):

- **Brand:** RIDGE
- **H1:** Your home uses less. You barely notice.
- **Deck:** Ridge reads your meter, finds the waste, and schedules the right changes around your life.
- **Primary CTA:** See your home's plan. **Secondary:** How Ridge works.
- **Proof points:** 18% average energy cut in 30 days · 3 min to set up · $0 extra hardware
- **Mechanisms:**
  1. **Reads the whole house.** Works with the meter you already have. No smart plugs, no electrician.
  2. **Schedules the awkward stuff.** Runs heavy loads when your rate is low, pauses them when the grid asks.
  3. **Reports like a neighbour.** One plain-English note a month: what changed, what it saved, what's next.

### Direction A — "Ledger" (Trusted, translated through editorial-utility)

- **Strategic idea:** Make energy feel like a clear, honest utility statement — serious, legible, calm, on your side. Trust through transparency, not eco-guilt or gadgetry.
- **Audience feeling:** "Finally, someone explains this like an adult." Calm, in control, respected.
- **Composition:** Asymmetric 10/2 or 7/4 split on a ruled baseline; the page reads like a well-designed bill/annual report: thin black rules, large serif H1 stacked in a narrow column, proof points as a ruled data table with units, features as numbered line items with dotted leaders, no cards or floating shadows. Generous margins, square corners.
- **Typography:** High-contrast editorial serif display (e.g. Bodoni Moda) with italic for one key phrase ("barely notice."), humanist sans body (Instrument Sans), IBM Plex Mono for statement numbers and annotations. A Perfect Fourth scale, body 17px/1.55, measure ~64ch.
- **Colour:** Warm paper `#F5F0E4` field, dense ink `#141310`, cobalt `#1734D1` for rules/active/links, vermilion `#FF5B35` reserved for primary action and the single "18%" figure. Neutrals slightly warm.
- **Image/material:** Type and data as image. A fine ruled "meter trace" line across a band; tiny annotation ticks; no photos, no illustration blobs. Signature device: **the statement rule + metadata margin**, echoing a utility bill.
- **Motion/behaviour:** Crisp editorial; things arrive with quick fade + 12px rise, 320ms decelerate; underline wipes on links; no overshoot; data figures count up once when visible (reduced-motion shows final).
- **Voice sample:** "Your home uses less. *You barely notice.*" / CTA "See your home's plan" / "18% is the median drop across 2,300 homes after 30 days. Your plan shows where yours comes from."
- **Signature idea:** The page behaves like a **readable statement**: proof is presented as audited line items, not marketing badges. Cost/risk: could feel dry or institutional; mitigated by warm paper, italic warmth, and concrete human copy. Not for: a brand needing playful mass-market energy.

### Direction B — "Signal" (Unexpected, technical instrument)

- **Strategic idea:** Energy optimisation as a precise home instrument: quiet, live, engineered. Make invisible flows visible with confidence and zero fluff.
- **Audience feeling:** "This is measuring something real and telling me exactly what to do." Sharp, informed, slightly ahead.
- **Composition:** Full-viewport dark console grid: sticky top rail with mono nav; left 60% giant compressed/uppercase headline anchored to baseline; right 40% a live "home readout" panel (live load bars, rate window, next scheduled load); below, proof points as a telemetry ticker row and mechanisms as numbered spec sheets (01 / 02 / 03) separated by 1px rules, each with a small diagram. Rectangular geometry, 0–4px radii.
- **Typography:** Strong grotesque (Instrument Sans 700, tight tracking, uppercase short lines) + IBM Plex Mono for every label, number, unit, and annotation; tabular numerals everywhere. Large jumps between display and micro-type (ratio ~1.4).
- **Colour:** Graphite-black `#0B0D0C` field, chalk `#F0F3EC` ink, muted sage `#8C978C`, one high-voltage lime `#D6FF3F` reserved for live state, primary action, and the focal data bar. Functional statuses recalibrated for dark. No gradients; thin grid lines at low contrast.
- **Image/material:** UI/diagram as hero: animated (subtle) load curve, meter pulse, miniature schematics of a dishwasher/heat pump timing window; dotted grid floor; no photography. Signature device: **live readout panel** whose numbers/state animate on load and respond to time-of-use toggles.
- **Motion/behaviour:** Mechanical precision: fast 120–220ms states, `ease-out`/`emphasized decelerate`, no bounce; odometer number transitions; blinking live dot sparingly; load bars grow once, reduced motion snaps. Content readable immediately.
- **Voice sample:** "YOUR HOME USES LESS." / "You barely notice. That's the point." / CTA "Open your home's readout" / "01 — READS THE WHOLE HOUSE. Works with the meter you already have. No smart plugs. No electrician. No new hardware."
- **Signature idea:** The hero **shows the product working** — a home energy readout — instead of describing it. Cost/risk: dark/technical can alienate non-technical renters and drift toward "generic AI dark tech"; mitigated by specific domestic copy, lime restraint, and warm human phrasing. Must ensure readout is accessible text/table, not canvas-only.

### Direction C — "Canopy" (Warm neighbour / human-centred)

- **Strategic idea:** Energy savings as a gentle household habit, not a project. Encourage, don't shame; make the home feel lived-in and the change feel small.
- **Audience feeling:** "This understands my actual life. I can do this." Warm, relieved, optimistic.
- **Composition:** Airy asymmetric editorial with a large arched "window" illustration on the right (sun, leaves, a room), left-aligned rounded serif H1 with a hand-drawn arc underline, soft rounded proof chips, three feature cards shaped like everyday objects/labels with generous padding and simple line+fill spot illustrations. Organic curves, 24px radii, soft shadows used sparingly. Mobile stacks illustration after H1/deck.
- **Typography:** Warm literary serif display (Newsreader or Fraunces at moderate optical size) with friendly humanist sans body (Instrument Sans); rounded weights; body 18px/1.6 for comfort; round-number scale 1.25; no uppercase labels, no mono.
- **Colour:** Oat milk `#F8EEDB` field, deep forest ink `#203328`, leaf greens `#2F5A3D`/`#5B8A62`, apricot `#FFB37B`, butter `#F6D85A`, pale sky `#C7DDD9`; warm and low-contrast in the surfaces, high-contrast in ink. Rounded solid CTA in forest; apricot used for highlights.
- **Image/material:** Bespoke flat-geometric editorial illustration: an arched window with sunlight, a cat/plant/kettle; three simple spot illustrations for "reads the house" (meter + pulse), "schedules" (clock + dishwasher), "reports" (letter with a leaf). Grain texture very subtle; soft paper feel. Signature device: **arched window world** that recurs across sections and social.
- **Motion/behaviour:** Gentle and organic: hero illustration drifts 4px over 6s (disabled for reduced motion); cards settle with soft ease-out; no bounce beyond 2%; underline draws on load; hover lifts 2px. Nothing flashy.
- **Voice sample:** "Your home uses less. You barely notice." / "A few small shifts — a later wash, a cooler water tank — add up. Ridge finds yours." / CTA "See your home's plan" / "18% less energy in the first month, on average. No new gadgets. No guilt."
- **Signature idea:** The **arched window illustration & domestic objects** turn abstract energy into familiar home rhythms. Cost/risk: could feel juvenile or too soft for high-bills urgency; mitigate with real numbers, plain mechanism, and strong contrast. Illustration quality must be high; generic blobs would sink it.

### What the exercise demonstrates

- Same audience, same promise, same copy facts, same CTAs. Three coherent worlds: **Ledger** signals transparent stewardship; **Signal** signals precise control; **Canopy** signals warm habit change.
- The directions differ on all seven axes (composition, type, colour, imagery, density, motion, voice). They are not interchangeable skins.
- Each has a real risk and a reason it might be wrong. There is no "objectively best" direction without a strategic choice: if Ridge is sold to utility-savvy homeowners as a serious money tool, Signal/Ledger may win; if it is sold to busy renters via lifestyle channels, Canopy may win; if trust and regulatory clarity dominate, Ledger. **Design is choosing.**

The homepage of this manual includes a live interactive version of these three directions ("One brief, three hands") so you can see the content transform without any words changing.

## 7. Signature ideas: from brand truth to ownable detail

A signature idea is one memorable, ownable element or rule that carries the brand's strategic truth and can repeat across touchpoints. It is not a gimmick; it is compression.

### How to find one

1. **List concrete truths** about the brand/product/audience: mechanisms, materials, rituals, units, places, history, vocabulary, constraints, customer language, physical objects, numbers.
2. **Pick 2–3 with symbolic power** (not necessarily the most obvious). E.g. for Ridge: the utility meter, the monthly statement envelope, the window/light, the schedule/time-of-use window, the "18%" number, the local grid's demand curve.
3. **Turn the truth into a visual, verbal, or behavioural rule:**
   - **Visual:** a rule/format derived from the object (statement rules, readout lines, arch window, meter trace); logo geometry; typographic habit (italic wait—used sparingly); crop convention.
   - **Verbal:** a recurring phrase pattern, naming system, section titles, or candid annotation voice.
   - **Behavioural:** a signature interaction (live readout responding to inputs, plan builder as annotated bill, window opening on scroll) that makes the benefit tangible.
4. **Connect three carriers.** Strong signature ideas appear in at least three places: e.g. typography + hero feature + email template; or illustration motif + icon set + empty-state art; or motion curve + transition + loading feedback. A single decorative motif on the homepage is not a signature.
5. **Give it a job.** It should improve comprehension, trust, navigation, or memorability. If it makes the task harder, it is a costume.
6. **Stress it.** Does it still work at 16px, on mobile, in dark mode, in reduced motion, in black-and-white print, in another language, in an email signature, in a favicon, in an empty state? If not, simplify or make a responsive variant.

Examples from the sources (observed):

- **Sphere:** radial tick-circle mark + editorial serif display + stark white field + black pill CTA → "calm, intelligent, new" in tax compliance. The signature is a relationship between mark, type, and restraint, not a single asset.
- **Smooothy:** instrument telemetry panel + mono labels + black/white + hand-drawn logo + candid voice → makes a slider API feel like a toy you can trust. The panel is the product demo and the brand identity at once.
- **Osmo Supply:** circular micrographics/marquees + bright cut-out people + high-contrast Haffer display type + "built to flex" → turns a developer resource vault into a creative studio.
- **Corridor:** blunt, human headline + warm paper/deep green + serif authority + advisor photography/illustration → "we'll take this burden off you."
- **Details.so:** exact-detail library as product + quiet pill/tag UI + editorial serif statement → authority through curation, not decoration.

## 8. Steal like an artist: borrow, remix, transform — never plagiarise

"Good artists copy; great artists steal" is often misquoted as permission to take whatever you want. Austin Kleon's *Steal Like an Artist* gives the useful correction: **nothing is original; all creative work builds on what came before** — but there is a right and a wrong way to borrow. T. S. Eliot's line opens the book: *"Immature poets imitate; mature poets steal; bad poets deface what they take, and good poets make it into something better, or at least something different."*

| Good theft | Bad theft |
| --- | --- |
| Honours the source; studies it deeply. | Degrades or skims it. |
| Steals from **many** sources. | Steals from **one** source. |
| Credits the creator; adds something. | Plagiarises; imitates or rips off; passes it off as wholly original. |
| Remixes, mashes up, **transforms**. | Clones layout/assets/mark/copy and swaps the logo. |

This applies at two levels: **ideas** (references, principles, patterns) and **material** (photographs, 3D models, textures, icons, illustrations, typefaces, code, data). Both are legitimate to borrow; both require the same discipline.

### Working from references and ideas

1. **Collect more than three references from different categories.** A technical manual, a botanical field guide, a film title sequence, a utility bill, a Swiss poster, a pattern book. If all your references come from the same startup gallery, your output will be a median of that gallery.
2. **Analyse structure separately from surface.** For each reference write: *What problem does it solve? What is the relationship between type/colour/grid/image? What principle can I learn?* Do not lift the exact layout, distinctive illustration, copy, logo, or signature move.
3. **Write a "not copying" line in each Direction Card.** Name the moves you are not taking. E.g. "Do not reproduce [site]'s split mockup hero or its custom blob characters."
4. **Mix domains and transform.** Combine a principle from an editorial archive (marginal annotations), public information (plain-language hierarchy), and your product's material (meter trace). The combination is yours.
5. **Check the logo-swap test.** If swapping the brand name makes the design equally plausible for a competitor, it is not distinctive enough — or it is derivative.

### Borrowing real assets

6. **Audit before you invent.** Do not recreate from scratch what a real, better resource already solves. Check project/client assets first, then reputable sources for photography (Pexels, Pixabay, Unsplash, Openverse, Wikimedia Commons, open-access museums, NASA), 3D/HDRIs/textures (Poly Haven, ambientCG, Kenney, Poly Pizza, Sketchfab), illustrations/icons/fonts (unDraw, Lucide, Phosphor, Material Symbols, Google Fonts) and code (open-source libraries). Source commodity material; reserve bespoke creation for the signature idea — or when no suitable licensed asset exists. Full directory and workflow: [`playbooks/source-and-remix-assets.md`](../playbooks/source-and-remix-assets.md).
7. **Verify licence, provenance and releases per item.** Commercial use, derivatives, attribution, ShareAlike, editorial-only, no-AI-training/no-scraping terms, identifiable people, property and trademarks. Never use a Google/Pinterest image with no author or licence. If you cannot establish the licence, do not ship it. Log every asset at download time in `design-notes/assets.md` (`templates/asset-ledger.md`).
8. **Transform, integrate, credit.** A raw download is raw material, not a finished design. Crop, grade, re-light, re-texture, composite, annotate and set it inside your layout, palette, shape language and signature device. Publish required attribution in `CREDITS.md` and the site/deliverable; log provenance even where credit is optional (CC0, Pexels, Pixabay, Poly Haven). Never imply endorsement by a depicted person or brand.
9. **Respect people and restrictions.** No plagiarism, trademark misuse, living artists' styles passed off as your own, competitor trade dress, or real-person likenesses in false/endorsing contexts. No using restricted assets for AI training or automated extraction; no scraping sites whose terms forbid it. When in doubt, choose a clearer licence, commission, or make it bespoke.

> **The test.** After your theft, is there something new — a better use, a new context, a fresh combination, a clearer explanation, a more coherent world? If you only removed the watermark, it is not theft like an artist. It is just taking.

## 9. Better prompts and briefs for AI agents

Most generic AI design comes from generic instructions. "Make me a beautiful modern landing page for a fintech startup" is a request for the statistical average. Give the agent a point of view, constraints, references, and an obligation to diverge.

**Weak prompt:**
> Build a landing page for Ridge, a home energy app. Make it look modern and premium with nice animations.

**Stronger prompt:**
> Build a landing page for Ridge. Audience: renters and first-time homeowners facing their first high bill; they're anxious about money, not looking for a hobby. Promise: Ridge reads the existing meter and gives a plain-English plan that cuts usage without hardware or guilt. Proof: 18% median cut in 30 days across 2,300 homes; 3 min setup; $0 hardware. Read AGENTS.md and chapters 01, 02, 03, 05, 08, 11, 12, playbooks/landing-page.md and playbooks/source-and-remix-assets.md. First run an asset audit: what real licensed imagery, 3D models, textures, icons or code can we source and art-direct, and what must be bespoke for the signature idea? Log every sourced asset with licence and provenance. Then write a creative brief and three genuinely different Direction Cards for the same real copy (differ on at least 4 of the 7 axes), each with a composition sketch, material plan and signature idea. Score them against the brief and pick one with a paragraph explaining the trade-off. Implement only that direction as a tokenised, accessible, responsive page. Avoid the defaults in the Default Audit unless justified. Use real, licensed assets transformed into the art direction — no generic stock clichés, fake proof or AI imagery passed off as evidence; make bespoke diagrams/illustration/type where they carry the signature idea. Run self-critique with Playwright screenshots at 1440, 390 and 320, keyboard + contrast + reduced-motion checks, and record what you changed.

The agent instructions file `AGENTS.md` encodes this as the default operating procedure so users do not have to repeat it every time.

## 10. Divergence exercises

1. **Three-posture sprint.** For a real brief, write three Direction Cards using the Trusted/Translated/Unexpected frame. Ensure at least four axes differ between every pair. Sketch one style frame each. Score and choose.
2. **Axis flip.** Take your current project and flip three axes (e.g. colour quiet↔loud, type sans↔serif display, density spacious↔dense). What becomes possible? Which flip reveals that your current choice was a default?
3. **Material metaphor drill.** Write 10 non-web metaphors for a product (e.g. for a calendar: tide table, train timetable, gardener's almanac, shift roster, constellation, ledger, score, map, recipe, ritual calendar). Pick two and describe how each would change layout, type, colour, and interaction.
4. **Signature from truth.** List 15 concrete truths of a brand, pick 3, turn each into a visual/verbal/behavioural rule, then choose one to carry in at least three touchpoints.
5. **Default Audit swap.** Find a generated page you think is generic. Mark every item in the Default Audit. Fix the **five structural defaults** (not just colours) while keeping the content. Compare before/after.
6. **Copy de-genericizer.** Rewrite a generic hero (headline, deck, three feature blurbs, two CTAs) using only facts from the brief. Then rewrite it again in three different voices (Ledger/Signal/Canopy). Notice how voice changes layout needs.

## 11. Divergence checklist

- [ ] I can state why this design is right for *these people*, *this promise*, and *this context* in two sentences.
- [ ] Three genuinely different directions were considered (differing on ≥4/7 axes); the chosen one was selected against the brief, not by taste alone.
- [ ] No direction is merely a re-skin of another; each has a distinct composition, type voice, colour stance, material, motion, and tone.
- [ ] Chosen direction has a written signature idea that appears in at least three carriers and does work.
- [ ] Default Audit run; every remaining "default" is chosen for a reason or removed.
- [ ] References come from multiple domains; analysis is structural; no layout/mark/copy cloning; "not copying" stated.
- [ ] Asset audit done before inventing: real photos, 3D, textures, icons, fonts or code sourced under usable licences where they beat a bespoke placeholder; bespoke work reserved for the signature idea.
- [ ] Sourced assets are transformed and integrated into the art direction; licence/provenance/attribution recorded in the asset ledger and credits; no unknown-licence files shipped.
- [ ] Real content, real assets, real proof; no invented stats/testimonials; no generic stock clichés or AI imagery passed off as evidence.
- [ ] The direction holds for mobile, 320px, dark mode, reduced motion, empty/error states, email/social/OG cards, and long/localized content.
- [ ] It is not merely "different": it is usable, accessible, coherent, performant, and on-brief.
- [ ] Rejected alternatives and rationale are recorded so future changes don't accidentally regress to the mean.

---

### Sources and further study for this chapter

- Anthropic, [Improving frontend design through Skills](https://claude.com/resources/articles/improving-frontend-design-through-skills) (2025) — distributional convergence and why undirected output converges on Inter, purple gradients, minimal animation.
- John Maeda, [Design in Tech Report 2026: From UX to AX](https://www.linkedin.com/pulse/design-tech-report-2026-from-ux-ax-john-maeda-3elrc); [Simplicity and Agentic Experience](https://johnmaeda.medium.com/simplicity-and-agentic-experience-ax-0087553b73d8).
- Anti-slop and convergence studies (directional evidence; different samples/methods): HumanSignal, [Measuring "AI house style" across 10 frontier and open models](https://humansignal.com/blog/ai-has-a-house-style-we-measured-it-across-10-labs) (2026); Anti Web Slop, [What Gives Away an AI-Made Website: Data From 500+ Sites](https://antiwebslop.com/en/guides/what-gives-away-ai-generated-websites); Slop Patterns, [Most anti-slop advice is wrong](https://sloppatterns.com/research/most-anti-slop-advice-is-wrong) and [The Same Page](https://sloppatterns.com/research/the-same-page); Design Lounge, [How to make a website that doesn't look like AI slop](https://www.designlounge.live/ai-slop); Morphic, [Why AI-generated websites all start to look the same](https://www.getmorphic.com/resources/ai-creative-intelligence/why-ai-generated-websites-look-the-same).
- *The New Yorker*, [The A.I.-Design Aesthetic That's Taking Over the Internet](https://www.newyorker.com/culture/infinite-scroll/the-ai-design-aesthetic-thats-taking-over-the-internet) (June 2026) — beige fields, italic serif emphasis, tracked-out labels as an emerging uniform.
- NN/G, [Design Taste vs. Technical Skills in the Era of AI](https://www.nngroup.com/articles/taste-vs-technical-skills-ai) (2024); John Maeda, [The Design in Tech Report: taste matters](https://www.linkedin.com/pulse/design-tech-report-2026-from-ux-ax-john-maeda-3elrc).
- Inspiration/evidence for multiple valid worlds: [Details.so/inspo](https://www.details.so/inspo) featured sites [Sphere](https://www.getsphere.com/), [Corridor](https://corridoradvisors.com/), [Motive](https://motiveone.com/), [Afternow](https://afternow.co/), observed 2026-12-22; [MaxiBestOf](https://maxibestof.one/), [Siteinspire](https://www.siteinspire.com/), [Awwwards](https://www.awwwards.com/), [Dribbble](https://dribbble.com/).
- Details.so, [Inspo page FAQ](https://www.details.so/inspo): "Yes, as references, not templates… Great work is not copied from one source. It is assembled from many good decisions."
- Austin Kleon, [*Steal Like an Artist*](https://austinkleon.com/steal/); [The Marginalian overview](https://www.themarginalian.org/2012/03/08/steal-like-an-artist-austin-kleon-book/); [Wikipedia summary](https://en.wikipedia.org/wiki/Steal_Like_an_Artist). Asset sourcing directory and workflow: [`playbooks/source-and-remix-assets.md`](../playbooks/source-and-remix-assets.md); source licences in [`references/source-ledger.md`](../references/source-ledger.md) §8.
- Full sources: [`references/source-ledger.md`](../references/source-ledger.md).
