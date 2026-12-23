# 14 · Glossary: The Working Vocabulary

> Use this as a shared language. Definitions are practical, not exhaustive; where a term is contested, the note says so. Chapter references point to where the idea is developed.

## A

**A/B test** — Comparing two (or more) live variants with real users to estimate causal impact on a metric. Requires enough sample, a pre-declared hypothesis, and guardrail metrics; tests existing ideas, not new concepts. *(04)*

**Above the fold** — Content visible without scrolling at a given viewport. Useful as a prioritisation prompt, not a universal rule; attention concentrates near the top, but people scroll. *(01, 04)*

**Accessibility (a11y)** — Designing so people with disabilities (visual, auditory, motor, cognitive, vestibular, speech, etc.) can perceive, understand, navigate, operate, and contribute. Baseline for web: WCAG 2.2 AA. *(05, 10)*

**Accordion** — A disclosure component where triggers expand/collapse content panels. Must use buttons with `aria-expanded`; don't hide essential decision information by default. *(05)*

**Affordance** — A visual/behavioural cue suggesting how something can be used (button looks pressable; underlined text looks clickable). *(05)*

**Alignment** — Placing elements along shared visible or implied lines. One of the CRAP principles; creates order and perceived relatedness. *(01)*

**Alt text (alternative text)** — Text equivalent for meaningful images; `alt=""` for decorative images. Describes content/purpose, not "image of." *(08)*

**Anticipation (motion)** — A small preparatory movement before the main action, borrowed from animation; in UI keep it short and never delay the actual operation. *(06)*

**APCA (Accessible Perceptual Contrast Algorithm)** — A candidate perceptual contrast method modelling readability by lightness, font size, and weight (Lc values). Not yet adopted in WCAG 3 (as of 2026 draft); use WCAG 2.2 for conformance and APCA as a second opinion. *(03)*

**Archetype (brand)** — A recurring character pattern (e.g. Sage, Caregiver, Hero, Outlaw, Magician, Creator, Jester, Lover, Ruler, Innocent, Explorer, Everyman) from Mark & Pearson's 12-archetype system, used to make brand meaning consistent. A lens, not a personality quiz. *(07)*

**Art direction** — The deliberate definition of a coherent visual world: medium, composition, light/tone, colour, shape/texture, subject/casting, motion, tone. More specific than mood. *(08)*

**Asset audit** — Checking what real images, 3D models, textures, icons, illustrations, fonts, code or data already exist in the project or under usable licences **before** deciding to create from scratch. The first step of sourcing; see *Steal like an artist*. *(08, Source & Remix playbook)*

**Asset ledger** — A project record of every sourced asset: source URL, creator, licence + URL, date downloaded, required attribution, modifications, restrictions and where used. Template: `templates/asset-ledger.md`. Sits beside `CREDITS.md`. *(Source & Remix playbook)*

**Attribution** — Crediting the creator/source of a work as required by its licence (e.g. CC BY: title, author, source link, licence link, indication of changes). Required attribution is a legal condition, not a courtesy; optional credit is still good practice. *(Source & Remix playbook)*

**Atomic Design** — Brad Frost's composition vocabulary: atoms → molecules → organisms → templates → pages. Useful mental model, not a rigid law. *(09)*

**Autocomplete / autofill** — Browser/OS assistance filling common fields from semantic `autocomplete` attributes; important for accessibility and form completion. *(05, 10)*

**Avatar** — Small representation of a person/entity; needs fallback for missing images, accessible label, size variants. *(05, 08)*

## B

**Balance** — Distribution of visual weight across a composition. Can be symmetrical (stable/formal) or asymmetrical (dynamic/tension); visual weight comes from size, value, density, isolation, and position. *(01)*

**Baseline grid** — Horizontal lines to which text baselines align, creating vertical rhythm, especially across columns. *(01, 02)*

**Bento grid** — A modular grid of unequal "boxes" popular in product marketing. Legitimate when content has genuinely unequal importance; a trend costume when every box is decorative. *(01, 11)*

**Bento / see Bento grid.**

**Body text** — The primary reading style of a document/page. Decide font, size, line-height, and measure first. *(02)*

**Brand** — A person's gut feeling about a product, service, or organisation (Neumeier); the sum of perceptions and associations held by audiences, shaped by every experience and cue. Not a logo. *(07)*

**Brand architecture** — How brands/sub-brands/products relate and are named (branded house, endorsed, house of brands), including shared vs. distinct identity cues. *(07)*

**Brand attributes** — 3–5 descriptive strategic qualities translated into visual/verbal behaviours and anti-behaviours. *(07)*

**Brand guidelines** — The operating manual for applying an identity: strategy summary, logo/colour/type/layout/imagery/motion/voice rules, examples, assets, accessibility, governance. *(07)*

**Brand identity** — The designed system of cues expressing a brand's strategy: name, mark, colour, type, layout, graphic language, imagery, motion, voice. *(07)*

**Brand personality** — Human-like traits associated with a brand (Aaker: sincerity, excitement, competence, sophistication, ruggedness). *(07)*

**Brand prism (Kapferer)** — Six-facet model: physique, personality, culture, relationship, reflection, self-image. A coherence checklist, not a predictive instrument. *(07)*

**Breakpoint** — A viewport/container width where layout changes. Best chosen where content breaks, not by device names. *(10)*

**Button vs. link** — Links navigate (`<a href>`); buttons perform in-page actions (`<button>`). Using the wrong element breaks keyboard/screen-reader expectations. *(05, 10)*

## C

**Call to action (CTA)** — The primary action you want people to take in a frame/section. Label with a verb + outcome; one primary per frame. *(04, 05)*

**Card** — A bounded container for a meaningful repeated content unit. Use when grouping isn't already clear; avoid nesting and reflexive shadows/rounding. *(05)*

**CC0 (Creative Commons Zero)** — A public-domain dedication allowing use, modification and commercial redistribution without attribution (e.g. Poly Haven, ambientCG, Kenney, Art Institute of Chicago Open Access). Even CC0 assets should be logged for provenance; other rights (trademarks, people, property) may still apply. *(Source & Remix playbook)*

**CC BY / BY-SA / BY-NC / BY-ND** — Creative Commons licence conditions: **BY** = attribution required; **SA** = derivative works must use the same licence (ShareAlike); **NC** = non-commercial only; **ND** = no derivatives. Combinations apply (e.g. CC BY-NC-SA). Check the exact item licence; these differ from CC0. *(Source & Remix playbook)*

**Cascade layers (`@layer`)** — CSS at-rule to organise reset, tokens, base, layout, components, utilities, overrides without specificity wars. *(10)*

**Clamp (`clamp(min, preferred, max)`)** — CSS function for fluid type/spacing within bounds; keep body measure controlled and test endpoints. *(02, 10)*

**CLS (Cumulative Layout Shift)** — Core Web Vital measuring unexpected layout movement during load. Good ≤ 0.1 at 75th percentile. *(10)*

**Cognitive load** — Mental effort required to process an interface. Reduce via clear hierarchy, grouping, recognition over recall, progressive disclosure, and removing irrelevant content. *(01, 05)*

**Color role** — A semantic assignment of colour to a function (canvas, surface, ink, border, action, focus, status) mapped to primitives per theme. *(03, 09)*

**Component** — A reusable UI unit with anatomy, variants, states, behaviour, and an accessibility contract. A product, not a picture. *(09)*

**Composition** — The arrangement of elements in a frame to create hierarchy, balance, rhythm, and meaning. *(01)*

**Container query** — CSS `@container` rule styling descendants based on their container's size/features, enabling component-level responsiveness. *(10)*

**Contrast (colour)** — Difference in luminance (and possibly hue/saturation) between foreground/background. WCAG minima: 4.5:1 text, 3:1 large text, 3:1 UI components/graphics. *(03)*

**Contrast (design)** — The principle that different things should look clearly different, creating emphasis and hierarchy. Weak contrast reads as error. *(01)*

**Core Web Vitals** — Google's user-experience metrics: LCP (loading), INP (responsiveness), CLS (visual stability), assessed at the 75th percentile. *(10)*

**CRAP** — Contrast, Repetition, Alignment, Proximity — four foundational layout principles from Robin Williams. *(01)*

**Critique** — Structured evaluation of work against a brief and evidence: describe, evaluate, diagnose, prescribe, re-critique. *(12)*

## D

**Dark mode / dark theme** — A separately designed low-light theme using tinted dark surfaces, recalibrated ink/accents/status colours, adjusted imagery, and lighter elevated surfaces. Not an inversion. *(03, 09)*

**Decorative vs. informative** — Decorative visuals add no information and are hidden from assistive tech; informative visuals require equivalents (alt text, captions, data tables). *(05, 08)*

**Design brief** — The written frame: audience, job/need, promise, proof, personality, constraints, success metrics, trade-offs. *(04, templates)*

**Design system** — Shared principles, tokens, components, patterns, docs, and governance enabling consistent, accessible, efficient design at scale. *(09)*

**Derivative work** — A new work that adapts, transforms, remixes or builds upon an existing work. Many licences require attribution, ShareAlike or permission for derivatives; "editorial-only" and "no-derivatives" terms restrict them. *(Source & Remix playbook)*

**Design token** — A named design decision stored as data (colour, dimension, typography, motion) with primitive → semantic → component layers. DTCG 2025.10 is the first stable specification. *(09)*

**Distinctive asset** — A cue (colour, shape, character, type, motion, sound, phrase) uncommon in the category, simple to repeat, meaningful, and flexibly usable, which becomes linked to a brand through consistent use. *(07)*

**Display type** — Type sized/designed for large, short headlines; often tighter tracking, shorter line-height (0.9–1.1), higher contrast; not for body copy. *(02)*

**DTCG (Design Tokens Community Group)** — W3C community group behind the design tokens format spec (stable 2025.10). *(09)*

**Dwell/INP** — See INP and Core Web Vitals.

## E

**Easing** — The rate curve of a transition (linear, ease-out, ease-in, ease-in-out/standard, emphasized, spring). Entrances usually decelerate; exits accelerate; moves within screen use standard/emphasized. *(06)*

**Elevation** — Perceived layer height, expressed via surface tint, shadow, or material. Dark themes usually raise surfaces by lightening, not adding heavy shadows. *(03, 09)*

**Editorial licence / editorial use** — A limited licence allowing use only in editorial/commentary contexts (e.g. news, criticism, documentary), not in commercial advertising, promotion or merchandising. Common on Sketchfab; check each model. *(Source & Remix playbook)*

**Empty state** — What people see when there is no data/content yet or no results. Explain the space and give a next step; distinguish "nothing yet" from "no results" and "failed." *(05)*

**Error prevention** — Designing constraints/defaults/confirmations to stop mistakes before they occur (usability heuristic 5). *(05)*

**Exit faster than entry** — Motion principle: animate elements leaving the screen faster (≈70–80% duration) than entering, so the interface feels responsive. *(06)*

## F

**F-pattern** — Eye-tracking scan pattern (top horizontal, shorter second horizontal, left vertical) common on unformatted text walls; usually a symptom of poor formatting, not a layout goal. *(01, 04)*

**Fallback metrics / size-adjust** — CSS font-face descriptors matching a fallback font's metrics to a web font, reducing layout shift when the web font swaps in. *(02, 10)*

**Figma / design tool handoff** — Not a handoff event but a shared token/component source; modern teams keep design and code aligned through tokens and specs rather than static redlines. *(09)*

**Figure/ground** — Gestalt principle: we separate foreground objects from background. Overlays dim/blur the ground; text over imagery needs a protected ground. *(01)*

**Focus visible (`:focus-visible`)** — A clearly visible keyboard/programmatic focus indicator (≥2px, ≥3:1 contrast, not obscured). Required by WCAG 2.4.7/2.4.11. *(05, 10)*

**Fitts's law** — Time to acquire a target depends on distance and target size; supports large, close/easy-to-reach touch targets and grouped actions. *(05)*

**Fluid typography** — Type sizes that scale continuously with viewport within min/max limits using `clamp()`; usually for display/headings, not body measure. *(02, 10)*

**Fold / above the fold** — See Above the fold.

**Font-display** — CSS descriptor controlling how webfonts render while loading (`auto`, `block`, `swap`, `fallback`, `optional`). Trade-offs between visible text, brand fidelity, and layout shift. *(02, 10)*

**Form validation** — Checking input and communicating errors. Validate on blur/submit where appropriate; persistent labels, inline messages, error summary, preserved data, accessible associations. *(05)*

**F-pattern / layer-cake / spotted scanning** — See Text scanning patterns.

## G

**Generative visual system** — Visuals generated from algorithms/data/seeds under a defined brand grammar, ideally meaningful, performant, accessible, with static fallback. *(08)*

**Gestalt principles** — Perception principles: proximity, similarity, common region, continuity, closure, figure/ground, symmetry/order. *(01)*

**Good theft / bad theft** — Austin Kleon's distinction in *Steal Like an Artist*: good theft honours, studies, steals from many, credits, transforms, remixes and mashes up; bad theft degrades, skims, steals from one, plagiarises, imitates and rips off. Borrow widely, add value, never pass off. *(00, 08, 11, Source & Remix playbook)*

**Golden ratio (φ ≈ 1.618)** — A mathematical ratio sometimes claimed to be universally beautiful or architecturally ubiquitous. Empirical evidence for special aesthetic superiority is fragile/contested; use proportion deliberately rather than mystically. *(01, 02, 12)*

**Grid system** — Columns/modules/gutters/margins providing alignment, rhythm, and speed; a tool to be broken intentionally. *(01)*

**Guidelines / brand guidelines** — See Brand guidelines.

## H

**Halation** — Light text on dark backgrounds appears to glow/bloat. Adjust weight, size, or contrast; avoid pure white on pure black for long reading. *(02, 03)*

**HEART framework** — Google's user-centered metrics: Happiness, Engagement, Adoption, Retention, Task success; choose Goals → Signals → Metrics plus guardrails. *(04)*

**Hero section** — The first major screen/section of a page. Must orient (what this is, for whom, why care) and offer the main next action; not merely a decorative banner. *(01, 04, 11)*

**Heuristic evaluation** — Expert review of an interface against heuristics (e.g. Nielsen's 10), logging location, issue, severity, recommendation. Fast, but not a substitute for user testing. *(05, 12)*

**Hierarchy (visual)** — The deliberate ordering of importance via scale, weight, colour/contrast, space, and position. One primary focal point per frame. *(01)*

**HIG (Human Interface Guidelines)** — Apple's design guidance across platforms (layout, typography, colour, motion, materials, accessibility, components). *(05)*

**Hotlinking** — Serving an asset directly from someone else's server/CDN. Fragile (link rot, referrer/privacy leakage), performance-unpredictable, and often against terms. Download cleared assets, optimise, and self-host. *(10, Source & Remix playbook)*

**Hover state** — Visual response when a pointer is over an element. Enhancement only; never hide essential info/actions behind hover; sticky hover can be an issue on touch. *(05)*

## I

**Icon** — A small graphical symbol used as an interface tool; best from one consistent family, on a grid, optically aligned, with labels/accessible names where needed. *(08)*

**Illustration system** — A defined visual grammar (line, shape, colour, perspective, figures, texture, detail, subjects) with reusable primitives and usage rules. *(08)*

**INP (Interaction to Next Paint)** — Core Web Vital measuring overall interaction responsiveness; good ≤ 200ms at 75th percentile. *(10)*

**Interaction states** — Default, hover, focus-visible, active/pressed, selected/current, disabled, loading, error, empty, read-only, success. Design the matrix, not just default. *(05, 09)*

**Interface inventory / UI inventory** — A structured list of all current components/patterns/screens used to find inconsistencies and decide what to consolidate. *(09)*

**Iteration** — Repeated make → critique → revise loops. Senior practice is faster, more observant loops, not first-try perfection. *(12)*

## J

**Jobs to Be Done (JTBD)** — Theory/approach that explains choices through the circumstances and progress people seek ("hiring" a product to do a job), including functional, emotional, and social dimensions and the four forces (push, pull, anxiety, habit). *(04)*

**Just-in-time (permissions/help)** — Asking or explaining at the moment of relevance instead of upfront. *(05)*

## K

**Kerning** — Pair-specific spacing adjustment built into a font; distinct from tracking. Don't hand-kern paragraphs. *(02)*

**Keyline shapes (icons)** — Reference shapes (square, circle, rectangles) used to optical-balance icons on a grid, e.g. Material's 24dp grid with 20dp live area. *(08)*

**Keyboard trap** — A component that prevents keyboard focus from leaving via standard keys; forbidden by WCAG 2.1.2. Modals should trap focus only temporarily while open and restore on close. *(05)*

## L

**Landing page** — A focused page designed around a specific audience, promise, and action (campaign, product, conversion). Content-first, one primary CTA per frame. *(playbooks/landing-page)*

**Layer-cake scanning** — Reading pattern where people scan headings/subheadings and dip into relevant body text; efficient when headings are meaningful. *(01, 04)*

**Layout primitives** — Small structural CSS abstractions (stack, cluster, grid, sidebar, container, prose) that handle spacing/responsiveness consistently. *(10)*

**Leading / line-height** — Vertical distance between baselines; CSS `line-height` is unitless multiplier. Body 1.45–1.65; display 0.9–1.1; longer measures need more leading. *(02)*

**LCP (Largest Contentful Paint)** — Core Web Vital measuring when the largest above-the-fold content renders; good ≤ 2.5s at 75th percentile. *(10)*

**Liquid Glass** — Apple's 2025–2026 dynamic material for controls/navigation layers; should not be used in the content layer. *(05)*

**LCP image** — The element determining LCP; should not be lazy-loaded; optimise/preload/high priority. *(10)*

**Logo** — An identifying mark/wordmark, part of an identity system. Must work small, monochrome, on varied backgrounds; not the whole brand. *(07)*

**Logo-swap test** — Replacing a brand name/logo mentally to see if the design/copy would still "work" for a competitor; if yes, it's too generic. *(11, 12)*

## M

**Macro / micro whitespace** — Macro: margins, section padding, large quiet zones. Micro: line-height, label gaps, icon padding, paragraph spacing. *(01)*

**Material Design 3 (M3)** — Google's design system: color roles, 30 type styles, adaptive grids, shape/motion tokens, dynamic colour. Use its systems thinking, not blindly its look. *(05, 09)*

**Measure** — Line length in characters (or ch units). Comfortable reading ~45–75 characters (55–70 typical); longer lines need more line-height. *(02)*

**Mental model** — How a person believes a system works; design should match users' existing concepts and language where possible. *(04, 05)*

**Microcopy** — Small UI copy (buttons, labels, helper text, errors, empty states, confirmations) that guides behaviour and builds trust. *(04)*

**Micro-interaction** — A small, focused interaction/feedback loop (press, toggle, copy confirmation) with triggers, rules, feedback, and loops. *(06)*

**Mirroring / reflection (brand prism)** — Reflection = the image of the customer a brand projects; self-image = how users feel about themselves through the brand. Don't confuse them. *(07)*

**Mobile-first** — Designing for small/narrow contexts first, then enhancing for larger viewports. *(10)*

**Modular scale** — A type scale produced by multiplying a base size by a constant ratio (1.125, 1.2, 1.25, 1.333, 1.414, 1.5, 1.618). Choose ratio by density/tone; round and tokenise. *(02)*

**Motion signature** — The describable, repeatable way a brand moves: easing character, timing feel, transition patterns, what never moves. *(06)*

**Model release / property release** — Permission from an identifiable person (model release) or property owner (property release) to use their likeness/place in specified contexts, especially advertising. A stock licence does not automatically include these; check the item. *(Source & Remix playbook)*

**Motion tokens** — Named durations/easings/distances for consistent, accessible motion (including reduced-motion overrides). *(06, 09)*

**Mood board** — A collection of visual references expressing a desired feel. A starting point only; not art direction until decisions and style frames are made. *(08)*

## N

**Native semantics** — Using platform/browser-native elements (`button`, `a`, `dialog`, `input`, `details`) for built-in accessibility and behaviour. *(05, 10)*

**Nielsen's 10 heuristics** — Visibility of status, match with real world, user control/freedom, consistency/standards, error prevention, recognition over recall, flexibility/efficiency, aesthetic/minimalist design, error recovery, help/documentation. *(05)*

**Noise (visual)** — Competing elements that do not help understanding or action. Removing noise is often more valuable than adding design. *(01)*

## O

**OKLCH** — Perceptual CSS colour space: Lightness (0–1), Chroma (0–~0.4), Hue (0–360°); built on OKLab (Ottosson, 2020). Useful for balanced ramps and semantic theming; watch gamut limits. *(03)*

**Onboarding** — The first-use experience guiding people to value. Prefer time-to-value, progressive disclosure, just-in-time permissions over long tours. *(05)*

**Optical alignment / optical size** — Adjusting placement/size/stroke for how it *looks*, not geometric math; optical-size axis (`opsz`) adapts type to display vs. text sizes. *(02, 08)*

**Overlay** — A layer above content (modal, sheet, popover, toast) that must manage focus, escape, scroll, and contrast. *(05)*

## P

**Pagination / infinite scroll** — Navigation through long collections. Prioritise findability, location, back-button behaviour, and keyboard access over novelty. *(05)*

**Performance budget** — Explicit limits on payloads/timings (JS, CSS, fonts, images, LCP, INP) agreed early and enforced in review/CI. *(10)*

**Persona** — An archetypal user representation. Useful only if grounded in evidence and behaviour/circumstance, not invented demographics. *(04)*

**Placeholder text** — Example/hint text inside inputs. Never a substitute for a persistent label; contrast still matters; disappears on typing. *(05)*

**Platform conventions** — Established behaviours/patterns of the target platform (web, iOS, Android, desktop). Follow unless a documented reason and test justify deviation. *(05)*

**Positioning** — The strategic slot a brand seeks in people's minds: frame of reference, target, point of difference, reasons to believe, enemy, promise; expressed by the onlyness statement. *(07)*

**POUR** — WCAG principles: Perceivable, Operable, Understandable, Robust. *(05)*

**Preload / preconnect / fetchpriority** — Resource hints controlling browser fetching priority. Use for the hero/LCP image and critical fonts only; overuse competes with critical resources. *(10)*

**prefers-reduced-motion** — CSS media feature reflecting OS motion preference; design a reduced variant with fades/instant changes, no parallax/pinning/decorative motion. *(06)*

**prefers-color-scheme** — CSS media feature for light/dark user preference; pair with an explicit, accessible theme toggle if offered. *(03, 09)*

**Progressive enhancement** — Build core content/functionality with foundational HTML/CSS so it works without JS; layer richer behaviour as enhancement. *(10)*

**Proportion** — Relationship between dimensions/scale; consistent ratios create coherence. Use systems intentionally, not superstitiously. *(01)*

**Public domain** — Works not protected by copyright (expired, waived, or ineligible), free to use without permission. Public-domain status can vary by country; trademarks, personality rights, and cultural restrictions may still apply. *(Source & Remix playbook)*

**Prototype** — A reduced-fidelity artefact built to answer a specific question; fidelity should match the question (paper for flows, code for motion/feasibility, etc.). *(playbooks/new-project)*

## Q

**Quality bar** — The agreed standard a deliverable must meet before shipping (e.g. AA a11y, CWV targets, zero P0/P1, content signed off). *(12)*

**Quantitative vs. qualitative research** — Numbers/measurement at scale vs. depth/meaning/context. They answer different questions and work best together. *(04)*

## R

**Radial layout / marquee / ticker** — Visual devices from editorial/creative-dev work. Use only when they serve the content, respect reading/motion preferences, and don't become decorative noise. *(06, 13)*

**Reduced motion** — See prefers-reduced-motion.

**Reference board** — A curated, annotated set of references for a project/direction, tagged by job and principle. Keep small, diverse, and honest about what not to copy. *(13)*

**Reflow (WCAG 1.4.10)** — Content fits 320px equivalent width without 2D scrolling for vertical content. *(05, 10)*

**Remix / mash-up** — Combining or transforming existing works, ideas, or assets into something new. Good theft remixes from many sources, credits them, and adds value; bad theft copies one source and calls it original. *(00, 11, Source & Remix playbook)*

**Responsive images (`srcset`, `sizes`, `<picture>`)** — Serving the right image size/crop for viewport/DPR/art direction; essential for performance and composition. *(08, 10)*

**Rhythm (design)** — Patterned repetition/variation across space and time: spacing, type, section pacing, motion tempo. *(01, 06)*

## S

**Safe area** — Regions of a viewport not obscured by notches/rounded corners/browser chrome; respect with padding/`env(safe-area-inset-*)` on mobile. *(05, 10)*

**Scaffold / style frame** — A real-content mockup applying a candidate art direction to key pages/screens; used to evaluate before committing. *(08, 11)*

**Scope (motion)** — An element moving/scaling in response to scroll/interaction; watch accessibility, performance, and reading. *(06)*

**Semantic HTML** — Using elements for their meaning (`header`, `nav`, `main`, `section`, `article`, `button`, `label`, headings, lists) rather than appearance. *(10)*

**Semantic tokens** — Design tokens named for role/intent (`text-muted`, `action-primary-bg`), mapped to primitives and themeable. *(09)*

**Severity rating** — Ranking issues by impact (e.g. 0–4 heuristic scale or P0–P3) to prioritise fixes. *(12)*

**ShareAlike (SA)** — A copyleft condition in licences like CC BY-SA: derivative works must be released under the same or a compatible licence. Check before editing/compositing SA assets into proprietary work. *(Source & Remix playbook)*

**Signature idea vs. commodity asset** — Originality budget principle: make bespoke work for what must be uniquely yours (mark, hero concept, key illustration, signature interaction); source and transform real licensed resources for supporting imagery, 3D props, textures, icons, fonts, and code. *(08, Source & Remix playbook)*

**Steal like an artist** — Austin Kleon's principle that nothing is original and all creative work builds on what came before: study, credit, remix, mash up, and transform; steal from many sources, not one; never plagiarise. Applied to design, it means sourcing real licensed assets and improving them with art direction instead of reinventing every wheel. *(00, 08, 11, Source & Remix playbook)*

**Stock licence** — Terms under which a stock photo/3D/illustration library permits use (e.g. Pexels, Pixabay, Unsplash, Sketchfab, CC licences). "Free" or "royalty-free" does not mean unrestricted: check commercial use, modification, attribution, resale, endorsement, trademarks, people, and AI-training terms per item. *(Source & Remix playbook)*

**Signature idea** — One memorable, ownable, strategically linked detail/rule carried across multiple touchpoints. *(11)*

**Skeleton screen** — Placeholder layout shaped like the eventual content; reduces perceived wait and CLS if dimensions match. *(05, 10)*

**Skip link** — A keyboard link at the top of a page to jump to main content (WCAG 2.4.1). *(05, 10)*

**Smooth scrolling** — Animated scrolling between positions; can help orientation for short in-page moves but harms vestibular users and keyboard/touch expectations; respect reduced motion and don't hijack native scroll. *(06)*

**Sound / sonic identity** — Audio cue/signature for a brand/product; must be optional, brief, non-startling, and never the sole carrier of meaning. *(06, 07)*

**Stable layout / CLS** — Reserving dimensions for media/fonts/ads/dynamic content to prevent unexpected movement. *(10)*

**Storybook / living style guide** — Executable documentation where components are demonstrated in states with code/docs alongside. *(09)*

**Sticky positioning** — Element stays in view while scrolling; must not obscure focused elements (WCAG 2.4.11), eat mobile viewport, or hide crucial navigation. *(01, 05, 10)*

**Style tile** — A compact visual reference (type, colour, UI samples) demonstrating a direction; faster than full comps, less decisive than a style frame. *(08, 11)*

**Sustainable web design / green UX** — Reducing energy/data cost (page weight, media, scripts, requests). Overlaps with performance; treat bytes as real-world cost. *(10)*

**SVG** — Scalable vector format for logos/icons/diagrams; optimise, use `viewBox`, inline or external; accessible naming per role. *(08, 10)*

**Symmetry** — Mirror balance; reads as stable/formal. Asymmetry balances unequal visual weight for dynamic tension. *(01)*

## T

**Tabular numerals** — Equal-width figures for aligned tables/timers/dashboards (`font-variant-numeric: tabular-nums`). *(02, 08)*

**Target size** — Clickable/tappable area including padding. WCAG 2.2 AA: ≥24×24 CSS px (with exceptions); Apple 44×44pt; Material 48×48dp. *(05)*

**Taste** — Trained judgment about what is appropriate, coherent, and excellent; not mere personal preference. Built through exposure, observation, comparison, critique, and practice. *(00, 12)*

**Text scanning patterns** — F-pattern, layer-cake, spotted, commitment, bypassing, etc. Design for scanning with meaningful headings, frontloaded content, chunking. *(01, 04)*

**Text spacing (WCAG 1.4.12)** — Content survives line-height 1.5×, paragraph 2×, letter-spacing 0.12×, word-spacing 0.16×. Avoid fixed-height/clipped text. *(02, 05)*

**Three-direction engine** — Generating three genuinely different art directions (Trusted/Translated/Unexpected) that differ on ≥4 of 7 axes, scored against the brief before committing. *(11)*

**Toast** — Transient status message. Non-critical confirmations only; announce via status region; never the only carrier of critical info. *(05)*

**Token (design)** — See Design token.

**Tracking / letter-spacing** — Uniform character spacing; tighten large display type, add positive spacing sparingly for small all-caps, never tighten body. *(02)*

**Type scale** — A set of related type sizes/roles from a ratio or hand-tuned system. Document as tokens; 4–6+ roles typical. *(02)*

**Typeface vs. font** — Design vs. specific file/weight/style. *(02)*

**Typography** — The craft of arranging type for reading, hierarchy, and voice, including micro- and macro-typography. *(02)*

## U

**Usability** — Ease/efficiency/satisfaction with which people achieve tasks. Core to Awwwards (30%) and product success. *(04, 05, 12)*

**Usability test** — Observing representative people attempt realistic tasks with a design; qualitative, task-based, 5 per round iterative. *(04)*

**User need** — A specific thing a person must find out or do in a situation; GOV.UK format: As a [who], I need to [do/find out], so that [why]. *(04)*

**User story** — Agile format for expressing needs/outcomes; useful for scope, but not a substitute for design judgment. *(04)*

**Utility-first CSS** — Styling with small utility classes (e.g. Tailwind) composed in markup. Fast; must be customised with your tokens to avoid default sameness. *(10)*

## V

**Value contrast / value structure** — Light–dark relationship; the strongest separator and the first thing that survives squinting/blurring/greyscale. *(01, 03)*

**Vanity metric** — A number that looks good but doesn't inform decisions (raw pageviews, follower count, time-on-page without task context). Pair metrics with goals and guardrails. *(04)*

**Variable font** — One font file containing continuous axes (weight, width, optical size, slant, etc.); flexible and often smaller than multiple static files. *(02, 10)*

**View Transitions API** — Browser API for animating between DOM/page states with snapshots and pseudo-elements; use with feature detection and fallbacks. *(06, 10)*

**Visual hierarchy** — See Hierarchy.

**Voice vs. tone** — Voice is the brand's consistent character; tone adapts to context/moment. *(04, 07)*

**Vestibular safety** — Designing to avoid motion that triggers dizziness/nausea (large parallax, zooming, sliding backgrounds, spinning). Use reduced motion, avoid scroll hijacking. *(06)*

## W

**WCAG 2.2** — W3C Web Content Accessibility Guidelines, current Recommendation (Dec 2024 update; 2.2 published 2023) with A/AA/AAA criteria. Baseline: AA. New 2.2 criteria include focus not obscured, dragging movements, target size, consistent help, redundant entry, accessible authentication. *(05, 10)*

**Web Vitals** — See Core Web Vitals.

**Whitespace / negative space** — Active empty space that groups, separates, paces, and signals importance. Macro and micro. *(01)*

**Wireframe** — Low-fidelity structural sketch showing layout/content/flow without final visual treatment. Useful for fast structural iteration; not proof the visual design is done. *(playbooks)*

**Wordmark** — A logo composed of the brand name, usually custom-lettered or specifically spaced. *(07)*

**WYSIWYG trap** — Assuming the design tool canvas equals real rendered output. Always verify typography, layout, contrast, interactions, and assets in the real medium/device. *(10, 12)*

## Z

**Z-index scale** — Named layer order tokens (base, sticky, dropdown, overlay, modal, toast, tooltip) to avoid stacking wars. *(09)*

**Zoom / text resize** — Users can zoom to 200% text and 400% page zoom (320 CSS px reflow) without losing content/function (WCAG 1.4.4, 1.4.10). Never disable pinch zoom. *(05, 10)*

---

*Missing a term you need? Add it here with a definition, the chapter where it is used, and a source if it is contested. A shared vocabulary is part of the design system.*
