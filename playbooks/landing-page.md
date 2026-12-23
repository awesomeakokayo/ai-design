# Playbook · Landing Page

A landing page has one job: help a specific audience understand a specific promise and take a specific next step. Everything else serves that.

## 1. Brief & content (do this before layout)

- **Audience & entry context:** where do they arrive from (search, ad, email, social, referral)? What do they already know/believe? What are they anxious about?
- **One conversion:** primary action + secondary action (if any). What happens after the click? Is it honest and low-friction?
- **Message hierarchy:**
  1. **H1 / promise:** specific outcome + audience, in their language. Not a clever abstraction. 5-second test: stranger can say who it's for and what it does.
  2. **Deck / proof:** one or two sentences adding mechanism, audience, or proof.
  3. **Primary CTA:** verb + object; optionally a micro reassurance ("Free, no card required", "Takes 3 minutes").
  4. **Proof:** testimonials, data, logos, demo, guarantee, security/privacy — only real, verifiable items.
  5. **Mechanism / pillars:** 3 (or more) concrete how-it-works points, each with proof/specific detail.
  6. **Objection handling:** price, effort, trust, switching cost, comparison, FAQ (only real questions).
  7. **Final CTA / footer:** repeat the action and reduce last-minute risk; contact/legal links.
- **Real content first:** write every headline/CTA/section/microcopy line from facts. Mark unknown facts `[verify]`; never invent stats/testimonials/logos.
- **Asset audit before invention:** list what real photos, 3D models, textures, icons, illustrations, fonts or code already exist (project/client + licensed sources such as Pexels, Pixabay, Unsplash, Poly Haven, ambientCG, Sketchfab, unDraw). Decide what is **sourced and transformed** vs. **bespoke for the signature idea**. Log every source, licence, credit and modification in `design-notes/assets.md` (see `playbooks/source-and-remix-assets.md`).
- **Success metric:** e.g. qualified CTA starts, completed form, demo bookings; add analytics events + guardrails.

## 2. Three directions

Fill three Direction Cards (Trusted / Translated / Unexpected) using the **same copy**. They must differ on ≥4/7 axes (composition, type, colour, material, density, motion, voice). Each needs a composition sketch/description, a **material plan** (what real assets are sourced/transformed, what is bespoke), and a signature idea. Score and commit. (See Chapter 11, Chapter 08 §7, the Source & Remix playbook, and the Ridge "Ledger / Signal / Canopy" example.)

Quick direction seeds for landing pages:

- **Editorial ledger/archive:** type-led, ruled sections, data as proof, square geometry, quiet motion. Great for trust, B2B, finance, utilities, research.
- **Instrument panel:** dark or high-contrast console, mono labels, live readout/diagram of the mechanism, lime/signal accent, precise motion. Great for developer tools, technical products, energy, analytics.
- **Warm neighbour/canopy:** literary serif, organic illustration, rounded forms, soft palette, gentle motion, domestic objects. Great for care, home, wellness, community, education.
- **Cinematic/editorial cover:** full-bleed image/video or huge display typography, strong colour field, narrative sequence. Great for culture, travel, fashion, launches with strong assets.
- **Radical plainness:** almost no chrome, very fast, dense facts, simple native typography, candid voice. Great for developer/utility products, anti-hype positioning, or as a deliberate contrast in an overdesigned category.

## 3. Page anatomy (functions, not a fixed order)

| Section | Job | Must include | Avoid |
| --- | --- | --- | --- |
| **Header** | Orientation + entry to key paths. | Brand link, 3–6 nav items, one primary CTA; mobile menu accessible. | Overcrowding, hidden navigation, fake app-store badges. |
| **Hero** | 5-second clarity: who/what/why/next. | H1, deck, primary CTA, optional secondary, proof hint, one visual idea. | Generic centred blob + floating dashboard; vague headline; multiple filled CTAs. |
| **Proof strip** | Reduce risk quickly. | Real logos/quotes/ratings/metrics with permission/context. | Fake logos, round-number claims with no source, endless marquee. |
| **Mechanism / features** | Show how it works in concrete terms. | 3–4 specific points, demo/diagram/screenshot, real outcome. | Identical icon cards with abstract verbs ("Empower", "Seamless"). |
| **Demonstration / product** | Let people see it. | Real UI captures, interactive demo, annotated diagram, sample output. | Fake 3D mockup screens; unlabelled dashboard soup. |
| **Proof / case study / compare** | Make belief specific. | Quotes with names/roles, numbers with method/timeframe, before/after, comparison. | Unsourced stats, stacked testimonials with no story. |
| **Objections / pricing** | Answer real hesitations. | Transparent pricing/terms, refund/trial/cancel, security/privacy, FAQ from real questions. | Hiding price; pre-checked consent; "contact sales" for everything without reason. |
| **Final CTA** | Convert at peak clarity. | Repeated primary action, risk reducer, human/contact cue. | New competing ask, surprise fees, dead-end. |
| **Footer** | Trust + utility. | Contact/company info, legal/privacy, status/help, minimal secondary links. | 40-link sitemap dump, fake social proof, missing contact. |

Not every page needs every section. **Delete ruthlessly**: if a section doesn't move understanding or trust, cut it. A shorter honest page beats a complete template.

## 4. Hero craft

- **Headline is 80% of the hero.** Write 20 candidates; pick the most specific/true. Test with someone in 5 seconds. Avoid "The future of X", "Unlock…", "X, reimagined" unless the brand owns it.
- **Composition:** choose one of the archetypes (monument, asymmetric split, ledger, cinematic, instrument, gallery). The visual should make the promise concrete: a diagram of the mechanism, a real output, a signature illustration, a typographic idea — not generic abstract shapes.
- **CTA:** one primary; label tells the outcome. Secondary is quieter (text link or outline). Place where the eye lands after reading the H1/deck. Ensure ≥44px target.
- **Nav:** simplify to what the visitor needs; primary CTA visible on desktop and in the mobile menu.
- **First screen height:** don't force everything into 100vh; put real content above the fold at common laptop and mobile heights; avoid huge top padding that pushes the H1 below fold.
- **Above-the-fold performance:** H1 text must be LCP-friendly (server-rendered, font preloaded/subset, no blocking JS), hero image preloaded/priority, no layout shift.

## 5. Build & QA specifics

- Tokens for the direction; single source of truth; components/states.
- Mobile composition deserves its own art direction: line breaks, crop/focal point, order of visual vs. copy, CTA reachability. Don't let a desktop split squash into an awkward pile.
- Motion: one signature idea; subtle scroll reveals only if designed; no fade-up wallpaper; reduced motion; content visible without JS.
- Conversion path: test the full journey (form validation, error recovery, success message, email/SMS confirmation if relevant). Reduce fields to the minimum.
- Trust/privacy: consent, analytics, pricing transparency, contact routes, data handling.
- Sourced material: transform every third-party asset into the art direction (crop, grade, composite, re-light, overlay); verify licences per item; publish credits (`CREDITS.md`); optimise images/3D; no raw downloads, hotlinks or unknown-provenance files.
- QA matrix from Chapter 10; plus 5-second test and first-click test on fresh eyes.

## 6. Landing page definition of done

- [ ] One audience, one promise, one primary conversion; H1 passes 5-second test with fresh eyes.
- [ ] Every claim is true/verifiable; copy uses specifics and brand voice; no buzzword clusters or lorem ipsum.
- [ ] Three directions considered; chosen direction has a signature idea beyond styling; Default Audit clean.
- [ ] Asset audit done; real licensed assets sourced where they beat bespoke placeholders, transformed and integrated; ledger + credits complete; signature idea genuinely bespoke.
- [ ] Section order serves the argument; unnecessary sections cut; each section has a job.
- [ ] Hero works at 1440, 1024, 768, 390, 320; real content; CTA visible; LCP/CLS optimised.
- [ ] States: form errors/success, menu open/closed, loading/empty (if relevant), focus rings, hover/active.
- [ ] Accessibility AA checks passed; reduced motion variant designed.
- [ ] Performance budgets met; OG card, favicon, metadata, analytics/consent tested.
- [ ] Real-device smoke test; decision log written.
