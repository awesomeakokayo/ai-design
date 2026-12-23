# 12 · Critique & Iteration: How Taste Becomes Judgment

> **The short version.** Senior design is not first-try brilliance. It is a disciplined loop of making, seeing, diagnosing, changing, and comparing. Critique is the engine of that loop. Describe before you judge; judge against the brief and evidence, not personal preference; find the root cause; change one important thing; look again. Know what "done" means, and ship.

## 1. What senior designers actually do differently

The romantic image is a solitary genius struck by a perfect idea. The reality is more useful:

- **They generate more, earlier, and cheaper.** Many rough options before committing; sketches and copy before polished comps. They know the first idea is rarely the best, and the second is often a reaction to the first. The third is where it gets interesting.
- **They have a bigger library of references and criteria.** Because they have seen thousands of layouts, type pairings, identities, and interactions, they recognise when a choice is a cliché, a category convention, or a genuinely new move. They can name what is wrong, not just feel it.
- **They run the loop faster.** They render early, look carefully, ask "what is this actually doing?", and revise before defending. They don't confuse effort with quality; they kill their darlings without drama.
- **They separate the problem from the artefact.** If a stakeholder says "make it pop," they hear "I can't find the value proposition or the primary action." They fix the cause, not the adjective.
- **They observe constraints in advance.** Accessibility, performance, content length, localisation, responsiveness, legal, and maintenance are part of the design brief, not surprises at the end.
- **They know when to stop.** "Perfect" is an endless series of small refinements; "done" is when the brief is met, critical problems are resolved, the system is coherent, and further changes would be hobbyism. They ship and learn.
- **They leave a trail.** Decisions, rejected options, rationale, and open questions are written down. This is how teams avoid re-litigating the same choices and how designers themselves learn.

> **The realistic standard.** You will make errors. A senior designer is not someone who avoids mistakes; they are someone whose mistakes are caught early, fixed cleanly, and turned into rules that prevent repetition. This manual's own homepage went through multiple rounds of critique and change before it shipped (see §8).

## 2. How to critique: a protocol

Critique fails when it becomes a taste contest ("I like blue" / "I hate serif"). Use a structure that separates description, evaluation, diagnosis, and action.

### The 6-step critique protocol

1. **Frame (2 minutes).** Restate the brief: who it's for, what it must achieve, what constraints matter, what question is being asked (concept? hierarchy? usability? craft? brand fit? performance?). Without a frame, feedback is just opinion.
2. **Describe (3–5 minutes, no judgment).** What is actually there? What does the eye see first, second, third? Read the copy aloud. Where are the focal points, alignments, colour fields, type styles, motion? What does the design seem to be trying to say? Description exposes misreads: if viewers can't describe what you intended, the design isn't communicating it yet.
3. **Evaluate against criteria (5–10 minutes).** Use the brief and a rubric (below), plus evidence: screenshots at real sizes, content stress tests, accessibility checks, performance traces, user-test observations. Separate observation ("the CTA is the third-loudest element after two large images") from interpretation ("people may miss how to start").
4. **Diagnose (root cause).** Ask *why* until you hit a structural cause. "The page feels noisy" → "five sections use five different layout archetypes" → "we designed each section independently without a page rhythm" → fix: define 2–3 section patterns and a density curve. "The type looks cheap" → "three typefaces and 1.2 line-height body" → fix: type roles. "It doesn't feel premium" → often weak spacing/hierarchy/content, not a missing metallic gradient.
5. **Prescribe (3–5 priorities).** List the highest-leverage changes, each with expected effect. Distinguish must-fix (P0/P1) from polish (P2). Prefer one structural change to ten cosmetic ones.
6. **Re-critique after change.** Look again at the same conditions. Did the change fix the cause? Did it introduce a new problem? Iterate.

### Critique etiquette

- Critique the work, not the person. Use "I see / I notice / I wonder" language for exploration, "The evidence shows / This fails criterion X" for factual issues.
- Ask clarifying questions before assuming intent. "What did you want me to look at first?" "What is this line meant to do?"
- Balance strengths and weaknesses specifically ("The serif/scale decision makes the claim feel inevitable" — not "looks nice").
- When giving feedback to yourself (or an AI critiquing its own output), adopt the **hostile-but-fair editor** stance: assume nothing is justified until it proves its job. Then switch back to the **generous director** stance when deciding what to keep and how to make it better.

## 3. The critique instruments

| Instrument | What it reveals | How to run it |
| --- | --- | --- |
| **Squint / blur test** | Underlying hierarchy, value structure, dominant blocks. | Squint or blur the page heavily. What survives? Does the intended first read survive? |
| **5-second test** | First impression & proposition clarity. | Show the page for 5 seconds; ask: What is this? Who is it for? What is the main action? What do you remember? |
| **First-click test** | Whether the primary CTA/path is findable. | Ask a person to click where they would start to [primary task]. Observe; don't guide. |
| **Logo-swap test** | Distinctiveness/specificity. | Mentally replace the logo/name with a competitor. Would the page/copy/visuals still fit? If yes, too generic. |
| **Grayscale & CVD simulation** | Reliance on colour, value contrast. | Convert to greyscale; simulate protanopia/deuteranopia. Does hierarchy/meaning survive? |
| **Content stress** | Robustness to real content. | Replace copy with longest/shortest strings, long words, CJK/RTL, zero/huge numbers, missing data, empty/loaded/error states. |
| **Keyboard-only walkthrough** | Operability & focus. | Complete top tasks with keyboard only; inspect focus visibility/order; overlays; skip links. |
| **Zoom/reflow/text spacing** | Layout robustness. | 200% text zoom, 400% page zoom (320px), spacing overrides. |
| **Reduced-motion test** | Motion accessibility. | OS reduced-motion on; check content visibility, essential feedback, no parallax/pinning. |
| **Device/context shift** | Real-world rendering. | 320px phone, tablet, desktop, large screen, dark/light, bright-light/slow-network simulation, low-end CPU throttling. |
| **Heuristic evaluation** | Usability gaps. | Walk key tasks against Nielsen's 10 heuristics; log location, issue, severity 0–4. |
| **Asset & licence audit** | Whether borrowed material is legitimate, transformed and credited — or raw/unknown. | For each third-party-looking image/3D/texture/icon/font/code: bespoke, licensed + transformed, or unclear? Check ledger rows, credits, licence restrictions/releases, visual transformation, 3D budgets/fallbacks, image weight, alt text. Flag unlicensed/unknown-provenance/raw-dumped items as P0/P1. |
| **Usability test** | Actual behaviour. | 5 users per round, realistic tasks, think-aloud; success/time/errors/verbatims; severity; fix causes. |
| **Accessibility audit** | Conformance. | Automated axe/Lighthouse scan + the manual protocol in Chapter 05 §8. |
| **Performance trace** | LCP/CLS/INP causes. | Lighthouse lab + field/RUM; performance profile for long tasks; image/font/JS audits. |
| **Read-aloud edit** | Verbal craft & rhythm. | Read every heading/paragraph/CTA aloud; cut words that stumble; rewrite for breath and clarity. |
| **Cross-page coherence** | System vs. one-off. | View homepage, inner page, form, empty state, email, and error side by side. Same hand? Same principles? |
| **Portfolio thumbnail** | Memorability/silhouette. | Scale screenshots to thumbnail size; can you tell pages apart? Does one image stick? |

## 4. Scoring: making judgment comparable

Scores do not replace judgment, but they force explicit criteria and make comparing directions or iterations less arbitrary. Use two complementary lenses.

### Lens A: The Awwwards-style sanity check

Awwwards' published evaluation weights are a useful reminder of what "good" means beyond surface style:

| Criterion | Weight | What it rewards | What it punishes |
| --- | --- | --- | --- |
| **Design** | 40% | Typography, grid, colour, consistency, hierarchy, art direction, detail across all pages/states. | Template pages, incoherent visual language, low craft, clutter, poor inner pages. |
| **Usability** | 30% | Clear navigation, responsiveness, speed, accessibility, obvious interactions, orientation. | Confusing nav, tiny targets, motion sickness, slow loads, scroll-jacking, hidden actions. |
| **Creativity** | 20% | An original idea that could not be moved to another brand; concept carried into interaction/motion/visuals. | Trend copying, gratuitous effects, ideas disconnected from the work. |
| **Content** | 10% | Real, specific, well-written copy and imagery integrated with the design. | Lorem ipsum, generic filler, fake proof, stock cliché. |

Note the weighting: **Design + Usability = 70%**. Creativity is the multiplier that makes a solid experience memorable, not a substitute for clarity. (Awwwards also uses large juries and drops outlier scores; a single judge's taste does not decide.)

### Lens B: The working designer's scorecard (0–4 anchors)

Use this for any project; for marketing/brand sites weight "Fit & distinctiveness" and "Craft"; for product surfaces weight "Usefulness & interaction" and "Accessibility & content." Record evidence beside each score.

| Criterion (weight) | 0 — Fails | 1 — Weak | 2 — Competent | 3 — Strong | 4 — Exemplary |
| --- | --- | --- | --- | --- | --- |
| **Fit to brief & usefulness (15)** | Solves a different/imagined problem; harms users. | Vague connection to brief; weak value. | Meets stated requirements; clear core task. | Specific, evidenced fit; makes the hard thing easier. | Unmistakably right for this audience/promise; shifts how people see the problem. |
| **Hierarchy & composition (15)** | No focal point; chaotic or inert. | Flat/unbalanced; eye wanders or misses key info. | Clear hierarchy; consistent alignments; some rhythm. | Assured focal order; deliberate tension/balance; strong scroll silhouette. | Inevitable-feeling composition with memorable structure at every breakpoint. |
| **Typography (15)** | Unreadable / default / mismatched. | Inconsistent scale; weak body/readability or pairing. | Clear scale/roles, decent measure/leading, 1–2 families. | Distinctive pairing, composed display lines, refined micro-type, holds everywhere. | Type is inseparable from the brand/idea; reads beautifully at every level. |
| **Colour & contrast (10)** | Contrast/meaning failures; colour arbitrary. | Generic/timid or overbusy; weak role clarity. | Coherent palette with roles; AA contrast mostly met. | Distinctive colour idea, disciplined proportion, light/dark designed. | Colour does strategic work; every state/context is calibrated and accessible. |
| **Distinctiveness & coherence (15)** | Interchangeable with any brand; or incoherent. | Recognisable category template with a few tweaks. | Some ownable choices; coherent within page. | Clear point of view; signature idea across carriers; not another brand's skin. | Unmistakably this brand; every touchpoint feels like one authored world. |
| **Interaction & motion (10)** | Broken/obstructive; motion harms. | Generic defaults; missing states; distraction. | Functional states, purposeful minimal motion, reduced motion respected. | Choreography explains change; feels tactile/quick; authored motion signature. | Interaction itself becomes part of the idea; joy without cost to task. |
| **Accessibility & content (10)** | Blockers; fake/generic copy. | Basic a11y gaps; placeholder/copy weak. | AA baseline mostly met; real copy, clear labels, states written. | Robust AA, manual tests passed, inclusive language, content sharp. | Accessibility and content are models of clarity; edge cases designed with dignity. |
| **Craft & performance (10)** | Broken assets, slow, layout shift, sloppy edges. | Noticeable misalignments, heavy payload, missing metadata. | Clean build, budgets roughly met, assets handled, OG/favicons. | Fast, resilient, pixel-clean, polished edge states and handoff. | Exceptional craft at every zoom/device/state; nothing arbitrary, nothing wasted. |

**Interpretation:** Score each criterion, total /100. Use the number to compare options and track iteration, never as the final arbiter. A direction scoring 65 with one 0 (e.g. accessibility blocker) is worse than a 78 with no critical failures. Note the **shape** of the scores: high Design + low Usability is an award-bait warning; high Usability + low Distinctiveness is a competent commodity.

### Severity scale for issues

| Severity | Meaning | Action |
| --- | --- | --- |
| **P0 / Blocker** | Task impossible, content inaccessible, legal/ethical harm, site broken on a target device, data loss. | Stop; fix before anything else. |
| **P1 / Major** | Significant confusion, failed task, WCAG AA failure, performance threshold missed, brand/positioning misread. | Must fix before ship. |
| **P2 / Minor** | Noticeable friction/quality issue; workaround exists; small craft misses. | Fix if time; batch in polish pass. |
| **P3 / Polish** | Tiny refinements that improve delight/craft without changing function. | Fix when cheap; log the rest. |

## 5. What to look for first: a diagnostic table

When a design feels "off" but you can't say why, start here.

| Symptom | Likely root causes | First moves |
| --- | --- | --- |
| **"It feels AI-generated / generic"** | Unchosen defaults; same heading+3 cards sequence; generic copy; stock/AI blobs; no signature idea. | Default Audit; revisit direction; real copy/assets; one ownable idea across carriers. |
| **"It feels busy / cluttered"** | Too many focal points; weak grouping; inconsistent spacing; decoration competing with content. | One primary focus per frame; cut/subsume; enforce proximity hierarchy; remove containers/decor. |
| **"It feels empty / hollow / flat"** | Weak content; no real imagery; low contrast everywhere; no rhythm; minimalism without a strong idea. | Strengthen proposition/proof; add material (type/image/colour); introduce macro contrast; one bold move. |
| **"It feels cheap / amateur"** | Inconsistent alignment/spacing; mismatched type; poor image quality; default shadows/radii; typos; weak microcopy. | Typography + spacing system; image quality/art direction; clean up states/labels; read aloud; simplify. |
| **"It feels cold / corporate / unfriendly"** | Generic sans; dense jargon; sterile imagery or none; rigid symmetry without warmth; no human presence. | Humanist type/voice; real people/places or warm illustration; soften structure via readable measure/space; plain language. |
| **"It feels untrustworthy / sketchy"** | Low contrast; hidden pricing; fake proof; inconsistent details; broken links; aggressive motion/popups; unclear ownership/contact. | Transparency (pricing/contact/privacy); real proof; consistent craft; calm motion; visible errors/contact routes. |
| **"It feels overdesigned / exhausting"** | Every element loud; multiple fonts/colours/motion styles; effects without jobs; no quiet passages. | Choose one loud axis; remove 30%; unify type/colour/motion; add quiet whitespace; motion audit. |
| **"It feels like a template / another site"** | One reference copied; category codes only; generic layout; no brand truth. | Reference matrix from multiple domains; signature idea; change structure not just skin; logo-swap test. |
| **"It feels forgotten / unmemorable"** | Competent but safe; no distinct type/colour/image/motion/voice; generic hero. | One risk: a stronger type voice, a bolder field, a signature illustration/motion, a sharper verbal POV — executed with craft. |
| **"It doesn't work on my phone"** | Desktop-first fixed layouts; tiny type/targets; overflow hidden; untested interactions. | Mobile-first mobile pass; content reading order; container queries; test 320/375; separate mobile art direction. |
| **"It's slow / janky / jumps around"** | Heavy images/JS/fonts; unsized media; layout-animating properties; third parties. | Core Web Vitals audit; budget; compress/size/lazy; transform/opacity; defer scripts; reserve space. |
| **"People don't get it"** | Proposition buried/vague; unclear audience; too much cleverness; jargon; no example/proof. | 5-second test; rewrite H1/deck with specific outcome; show mechanism/proof; remove inside-out language. |
| **"People don't act"** | CTA lost/weak/ambiguous; too many choices; low motivation/trust; friction. | One primary CTA per frame; action-specific label; reduce steps; add proof/risk reversal; test first click. |

### Iteration sequences: fix in this order

1. **Direction / concept / brief fit** (if wrong, polish is wasted).
2. **Content & structure** (message, flow, hierarchy of information).
3. **Composition & typography** (focal order, grid, scale, measure, line breaks).
4. **Colour & material** (roles, contrast, imagery/illustration/icons).
5. **Interaction, states, motion** (flows, feedback, edge cases, reduced motion).
6. **Accessibility & performance** (continuous, but final audits here).
7. **Micro-craft** (punctuation, optical alignment, easing refinements, easing of copy).
8. **Ship, measure, learn.**

Fixing step 7 before step 1 is the classic junior trap; fixing step 1–2 after step 5 is rework. Run cheap checks early (content, concept, low-fi structure), expensive checks later.

## 6. Real critique case studies

### Case 1: Four production sites, one category, four valid worlds

The Details.so-featured sites in Chapter 07 (Sphere, Corridor, Motive, Afternow) are a natural experiment in divergence. Each had a clear strategic posture and matching visual world; none would score well if judged against another's genre expectations:

- Judging **Corridor** by "modern SaaS minimalism" would call its warm paper + green field + serif outdated; judged against its own goal (trusted human advisor vs. faceless insurer), it is coherent and differentiated.
- Judging **Sphere** by "fintech should feel bold and high-energy" would call its white space and quiet serif weak; against its goal (authoritative global tax compliance), its restraint is the message.
- Judging **Motive** by consumer warmth would fail it; against industrial integration and reliability, its dark instrument-like typography is evidence.
- Judging **Afternow** by "agency sites need flashy 3D portfolios" would miss its B2B operational seriousness.

**Lesson:** critique against the brief. Distinctiveness without fit is self-indulgence; fit without distinctiveness is invisible.

### Case 2: What Smooothy, Osmo, and Annnimate teach about craft

- **Smooothy** turns a technical slider API into an interactive instrument: visible speed/current/target/progress, events, toggles, lerp/damp explanation, and candid voice. Critique that would normally apply to developer docs ("too dry", "no demo") is solved by making the product's internals the interface. The preloader is an aesthetic choice; a critique would test whether it blocks access to content and whether it respects reduced motion — craft and usability are both in view.
- **Osmo Supply** has enormous visual ambition (GSAP, Lenis, Barba, WebGL resources, page transitions, circular marquees) but also explicitly ships **accessible button resources** and reduced-motion-aware demos; its credibility comes from showing actual production use ("Made with Osmo" with resource counts) rather than claiming taste. Critique would watch payload and INP: heavy creative toolkits must ensure the marketing site itself remains usable.
- **Annnimate** is candid about provenance ("shipped on a real brand site before it reached the library") and honest that some components are originals. The catalogue is enormous (187 components); critique would ask whether each category earns its existence or just fills a grid. The strong idea is **motion as a production-tested library organised by job** — not motion as spectacle.

**Lesson:** craft is not the opposite of usability. The best work makes technical excellence visible through a clear idea, then removes every obstacle to using it.

### Case 3: Golden ratio and the humility to change your mind

A designer who begins with "use the golden ratio for all layout decisions" should encounter Green's 1995 review, Markowsky's critiques, and the 2024 PLOS One trial and update their rule. The evidence does not prove proportion is meaningless; it proves the *claim* was too strong. The corrected principle ("use consistent proportional relationships and human-scale modules; don't mystify φ") is more useful, more honest, and still supports beautiful work. A senior designer treats strongly held rules as hypotheses. When better evidence arrives, the rule changes.

## 7. When an AI agent critiques its own work

An agent cannot rely on "feeling" that a page is good. It must build explicit self-critique steps into the workflow:

1. **Render and look.** Use a real browser (e.g. Playwright) to screenshot the page at 1440px, 768px, 390px, and 320px; capture key states (hover/focus/menu/modal/empty/error/loading) and at least one inner page. Read the screenshots visually, not just the DOM.
2. **Describe before judging.** Write 5 sentences describing what the screenshot actually shows (first read, second read, dominant colour/type, visible defects). Compare that to what you intended.
3. **Run the audits.** Programmatic contrast/a11y checks (axe), keyboard tab-through, focus visible, no horizontal scroll at 320, title/sizes, reduced motion, link checks, image dimensions/weights, font loading, HTML validity. Measure Lighthouse/CWV where possible.
4. **Read copy aloud** (or simulate reading order): headings only, buttons, errors, empty states. Cut filler; verify every claim against the brief; no invented facts.
5. **Score with evidence.** Use the rubric; write specific evidence per criterion. Identify the lowest scores and P0/P1 issues.
6. **Make a short fix list** (max 5 changes for the next pass) with root cause and expected improvement. Implement, re-render, compare before/after. Keep iterating while the biggest issue is still P0/P1 or a criterion is <2.
7. **Write the decision log/retrospective.** What changed and why; what still needs real user testing; what was an assumption.

**Agent self-critique guardrails:**

- Don't accept "looks clean" as evidence. Look for specifics: focal element, alignment, line breaks, contrast ratios, missing states.
- Don't confuse "different from my first draft" with "better." Compare against the brief and criteria.
- Don't silently rewrite the whole design on every critique pass; preserve what works, fix causes.
- Don't claim accessibility/performance/research results that were not actually verified.

## 8. Iteration log: building this manual

*(This section is updated after the site's own critique passes; it is intentionally specific so you can see the loop rather than only its polished result.)*

The site was designed, built, rendered in Chromium via Playwright, reviewed from screenshots at desktop and mobile sizes, audited, and revised. This is the actual record from the final passes (22 Dec 2026). It deliberately includes mistakes, not just the polished outcome.

**Starting direction.** Cobalt field, Bodoni Moda display, Instrument Sans text, IBM Plex Mono metadata, bone paper, acid-lime and vermilion accents; asymmetric editorial hero; a live "One brief, three hands" specimen; dark method grid; ledger-style manual index. We rejected an earlier instinct toward the now-common beige + italic serif + orange palette because it was drifting toward a different uniform, and because a saturated field gave the manual a clearer public, architectural character.

| Pass | What we saw in the rendered page | Root cause | Change | Re-test |
| --- | --- | --- | --- | --- |
| **1 · Fonts as a render gate** | Externally loaded Google Fonts took long enough that a hidden panel's new face (Newsreader) delayed/blocked review screenshots; console showed nothing but render timing was unpredictable. | Four families loaded from a third party, and Newsreader only requested on tab switch. | Self-hosted eight subset WOFF2 files (Bodoni Moda roman/italic, Instrument Sans roman/italic, IBM Plex Mono 400/500, Newsreader subset roman/italic); preload only the two critical faces; added `@font-face` with `font-display: swap`. | Fonts loaded locally; hidden panel rendered immediately; first screenshot review became dependable. |
| **2 · Docs table of contents** | Right rail rendered all TOC links as one underlined, concatenated paragraph, with default browser link styling. | CSS targeted `.toc`, but the HTML class was `.doc-toc`; global `.prose a` did not apply and no block display was set. | Scoped selectors under `.doc-toc` for title, links, h3 indentation, active state, and back link. | TOC rendered as a calm scannable rail with active section. |
| **3 · TOC scroll-spy** | While testing at section 6, the active marker still pointed at section 1. | `offsetTop` was measured relative to the wrong ancestor box; comparing it to document scroll did not reflect actual heading position. | Compute heading position with `getBoundingClientRect().top + window.scrollY` on each scroll tick. | At section 6, active link correctly read "Building a type system…"; progress bar read 42%. |
| **4 · Page title collisions** | Bodoni Moda at line-height 1.0 (then 1.08) looked tight on desktop and collided/clipped ascenders at 390px ("Voice" touching the first line). | Generic display leading ignored this face's tall ascenders/descenders at small widths. | Reduced doc title max size to 3.85rem, raised leading to 1.13 (1.12 on mobile) and set the mobile max to 2.7rem; fixed spacings after the mobile contents disclosure. | 2× crops showed clean separation; mobile title no longer touches the line above. |
| **5 · Search Escape** | Pressing Escape after typing a query left the search dialog open. | `<input type="search">` consumed the first Escape to clear its value before the native dialog cancel. | Added an explicit dialog-level Escape handler calling `closeSearch()` and restoring body scroll; kept arrow/Enter handling. | Escape closes the dialog and clears `body` overflow lock. |
| **6 · Search snippets** | Every snippet repeated the section heading ("1. Why typography comes first On most interfaces…"). | Section plain-text collector appended heading text to body text. | Stop appending headings to section body; headings remain in the kicker. | Snippet begins with the actual body sentence. |
| **7 · Automated accessibility audit** | axe-core across 14 states (home × 3 visible panels, dark home, six docs, dark docs, mobile home, mobile docs) reported 23 violations. | (a) Search shortcut `kbd` used reduced opacity, failing 4.5:1; (b) `<aside>` landmarks were nested inside other landmarks; (c) every scrollable table region was labelled "Table", so landmark names were not unique. | Removed `kbd` opacity; replaced nested asides with non-landmark `div`/`role="group"`; numbered table labels by count and section heading. | Re-ran axe in all 14 states: **0 violations**. |
| **8 · Skip link robustness** | Element screenshots occasionally exposed the skip link while hidden; Tab focus transition was not immediate. | Hidden only by transform and animated on focus. | Added `opacity: 0; pointer-events: none` while hidden, removed transition so focus appearance is instant. | First Tab shows the skip link at top 10px, opacity 1; Enter moves focus to `main`. |
| **9 · No-JS state** | Search and theme buttons were visible but inert with JavaScript disabled. | JS-only controls lacked a no-JS fallback. | Hide `.js-search-open` and `.theme-toggle` when the html element lacks the `.js` boot class; direction tabs are pure CSS radio inputs, default Ledger remains visible. | No-JS run: content, hero, default direction and full docs + sidebar render; JS-only buttons hidden; 19/19 interaction checks pass; no console errors. |

**Final verification evidence (22 Dec 2026):**

- Static checker: 39 HTML files, 3,760 local references checked; no broken internal links, missing anchors, duplicate IDs, or missing titles/h1s/lang; OG image and favicon present.
- axe-core (wcag2a/2aa/21a/21aa/22aa + best practice): 0 violations across home (all three panels), dark home, docs (light/dark/mobile).
- Interaction suite (Playwright): 19/19 checks — skip link, focus ring, arrow-key direction switching, search open/filter/Escape/Enter navigation, TOC active/navigation, copy-to-clipboard, theme persistence, reduced motion, no-JS, text-spacing override, focus-visible, console cleanliness.
- Responsive: document scroll width equals viewport at 1440, 390 and 320; wide tables/code scroll inside labelled, focusable wrappers; hero decorative clipping does not create page overflow.
- Self-hosted fonts: 8 subset files, ~348KB total (Newsreader is still the heaviest at ~157KB for one specimen panel — a documented performance trade-off and candidate for further subsetting).

**What remains honest to improve:** Newsreader's subset files could be trimmed further or the Canopy specimen could use a narrower variable range; search results rank by simple token scoring rather than semantic relevance; real-user testing of the manual's comprehension and wayfinding has not been done; a screen-reader session (NVDA/VoiceOver) should complement the automated and keyboard checks. These are listed rather than hidden.

## 9. Exercises

1. **Critique without adjectives.** Look at a design for 60 seconds. Write five sentences of pure description, then three sentences of evaluation tied to the brief. No "nice," "clean," "modern," or "I like."
2. **Root-cause ladder.** Take one vague complaint about your work ("feels cheap," "not premium," "too busy"). Ask "why?" five times, each answer tied to an observable property. End with one concrete change.
3. **Score two directions.** Use the working rubric to score two Direction Cards before building. Compare the shapes. Which risk would you rather carry, and why?
4. **Re-critique under constraints.** Look at your design at 320px, with reduced motion, in greyscale, and with the longest copy. List what breaks; fix the highest-severity issue.
5. **Red-team your own rationale.** Write the strongest possible argument that your chosen direction is wrong for the brief. Then either answer it with evidence or change the direction.
6. **Iteration in public.** Take one section through three Screenshot → Critique → Fix cycles. Keep the before/after images and a three-line note per cycle. This practice is worth more than reading ten chapters.

## 10. Critique checklist

- [ ] The brief/audience/success criteria were restated before evaluation.
- [ ] Description preceded judgment; screenshots at real sizes were actually examined.
- [ ] Issues are ranked P0–P3, with root causes identified; priority is direction → content → composition → type → colour → interaction → a11y/perf → polish.
- [ ] Evidence exists: 5-second test/first-click, squint, logo-swap, content stress, keyboard, zoom, reduced motion, contrast/CVD, Lighthouse/INP/CLS, screen reader smoke test, real-device check.
- [ ] Asset & licence audit run: every sourced asset licensed, logged, transformed and credited; 3D budgets/fallbacks verified; no unknown-provenance, raw-dumped or editorial-only-in-commercial assets.
- [ ] Rubric scores recorded with evidence; no critical failures hidden by a good average.
- [ ] Self-critique does not accept "clean" as evidence; screenshots are looked at; results are re-checked after fixes.
- [ ] Strengths are named and preserved, not destroyed in a rewrite spiral.
- [ ] No fabricated user testing, accessibility claims, or performance numbers.
- [ ] Stop rule agreed: brief met, no P0/P1, usable/accessible/performant, coherent system, remaining issues logged for later.
- [ ] Decision log and retrospective written; learnings fed back into the project or this manual.

---

### Sources and further study for this chapter

- Awwwards, [Evaluation System](https://www.awwwards.com/about-evaluation) (Design 40%, Usability 30%, Creativity 20%, Content 10%).
- Jakob Nielsen, [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/); [How to Conduct a Heuristic Evaluation](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation).
- Nielsen Norman Group, [Design Taste vs. Technical Skills in the Era of AI](https://www.nngroup.com/articles/taste-vs-technical-skills-ai) (2024).
- John Maeda, [Design in Tech Report 2026: From UX to AX](https://www.linkedin.com/pulse/design-tech-report-2026-from-ux-ax-john-maeda-3elrc).
- web.dev [Web Vitals](https://web.dev/articles/vitals); [LCP](https://web.dev/articles/lcp); [INP](https://web.dev/articles/inp); [CLS](https://web.dev/articles/cls).
- W3C [WCAG 2.2](https://www.w3.org/TR/wcag22); [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/).
- Details.so featured production sites inspected 2026-12-22: [Sphere](https://www.getsphere.com/), [Corridor](https://corridoradvisors.com/), [Motive](https://motiveone.com/), [Afternow](https://afternow.co/).
- Observed motion/tooling sites: [Smooothy](https://smooothy.federic.ooo/), [Osmo Supply](https://www.osmo.supply/), [Annnimate](https://annnimate.com/), [Details.so](https://www.details.so/inspo).
- Research on evidence updating: Green (1995), [All That Glitters](https://journals.sagepub.com/doi/10.1068/p240937); PLOS One (2024), [Golden Ratio/Feng Shui/Evidence-Based Design RCT](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0303032).
