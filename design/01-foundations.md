# 01 · Foundations: Perception, Order & Composition

> **The short version.** People do not read a page; they scan it, group it, and decide what it is within a glance. Composition is how you make that glance land on the right thing and keep landing in the right order. Master five levers — proximity, alignment, contrast, repetition, and space — then learn to compose with hierarchy, balance, rhythm, and proportion. A grid is a tool for consistency and speed. It is not the design.

## 1. The job of composition

A layout has three jobs at once:

1. **Orient.** Within the first second, a person should know what this is, who it is for, and where to look first.
2. **Sequence.** Guide attention through a deliberate order of importance — not every element at once.
3. **Reassure.** Signal coherence, care, and trust through consistent alignment, spacing, and treatment. The eye is exquisitely sensitive to "almost aligned."

Composition is not a matter of arranging boxes until they look tidy. It is the **distribution of visual weight and attention over time**. On a static poster you have one frame; on a page you have a sequence of frames (the first screen, the scroll, the hover, the loading state, the phone view). Design each frame and the transitions between them.

## 2. Perception first: how people actually see

### Gestalt principles that matter in interfaces

Gestalt psychology describes how the eye organises separate marks into wholes. The seven principles used most in interface work:

| Principle | What the eye does | Design consequence |
| --- | --- | --- |
| **Proximity** | Things close together are perceived as a group. | A label belongs closer to its own field than to the next field. Space *between* groups must be visibly larger than space *within* groups. |
| **Similarity** | Things sharing a visual trait (shape, colour, size) are perceived as related. | All links, all primary buttons, all destructive actions should share a consistent treatment. A one-off colour steals meaning. |
| **Common region** | Elements inside a shared boundary are seen as one group. | Cards, panels, and shaded sections group content — but every border adds a container. Use boundaries only when grouping is not already clear. |
| **Continuity** | The eye follows lines, alignments, and curves. | Shared edges and columns create reading paths. Tabs, steppers, and timelines work because they imply a line. |
| **Closure** | The eye completes incomplete shapes. | Logos, icons, and illustrations can suggest rather than draw everything. A card peeking in from the edge implies "more to the right." |
| **Figure/ground** | We separate foreground from background. | Modals, popovers, and overlays rely on dimming or blurring the ground. Text over photographs needs a protected ground (scrim, solid field, or safe area). |
| **Symmetry & order (prägnanz)** | The eye prefers the simplest, most stable interpretation. | Symmetry reads as calm, formal, and trustworthy; asymmetry creates energy and interest. Both are tools. |

### C.R.A.P. — the four workhorse principles

Robin Williams's *The Non-Designer's Design Book* popularised four principles that remain the fastest diagnosis for almost any weak layout:

- **Contrast.** If two things are different, make them *clearly* different. Weak contrast — a 28px heading above a 24px heading, two colours that are almost the same blue — creates visual noise. Contrast can come from size, weight, colour, case, position, or space.
- **Repetition.** Reuse visual treatments so similar content looks similar: the same section label, the same type roles, the same corner radius family, the same button shapes. Repeated treatments teach the reader how to read the page.
- **Alignment.** Every element should have a visual connection to something else. Invisible vertical and horizontal lines hold a page together. Random centring and drifting card widths are common reasons a layout feels amateur even when the assets are nice.
- **Proximity.** Related things go together; unrelated things get more space. When everything sits on the same 24px gap, nothing is grouped. Proximity is usually the fastest, cheapest fix for a confused section.

> **Field rule.** Before adding a border, a shadow, a colour, or an animation, ask whether the problem is actually **hierarchy, proximity, or contrast**. Most visual problems are not solved by decoration; they are solved by rearranging relationships.

### Reading is scanning, not reading

Eye-tracking work by Nielsen Norman Group shows people scan web pages in patterns. The **F-pattern** — two horizontal sweeps and a vertical scan down the left — appears on unformatted walls of text and means people are *missing* content. The **layer-cake pattern** — bouncing between headings and subheadings — is efficient and desirable when headings are meaningful. Other patterns include **spotted** (looking for a specific number or word), **commitment** (reading a relevant section fully), and **bypassing** (skipping an entire block that looks irrelevant).

Design consequences:

- Put real information in the first lines; frontload headings and key points.
- Make headings visually distinct and descriptive. A reader should be able to reconstruct the argument by reading headings only.
- Make the important thing findable by scanning, without relying on a person reading every word.
- NNG's scrolling research found the first screenful receives the largest share of viewing time, with steep attention decay below. That is an argument for putting the core proposition and primary action high — not an argument for cramming everything above the fold.

### Cognitive load and signal-to-noise

Every element on a screen competes for a fixed budget of attention. A clean design is not one with nothing on it; it is one where **everything on it is working**. Useful questions:

- Does this element help the person understand or act? If not, can it be removed?
- Does it compete with the primary thing? If yes, subordinate it or remove it.
- Is it necessary here, now, or could it be revealed later (progressive disclosure)?
- Does it add a new idea, or repeat one already established?

## 3. Hierarchy: deciding where the eye lands

**Visual hierarchy** is the deliberate ordering of importance. A page without hierarchy is a crowd; a page with hierarchy is a conversation.

### The five levers of hierarchy

| Lever | How it works | When to use it | Watch out for |
| --- | --- | --- | --- |
| **Scale** | Large elements dominate small ones. | Main proposition, key number, primary action. | Too many large elements flatten the hierarchy. Huge type can overwhelm on mobile. |
| **Weight** | Heavier strokes draw the eye. | Emphasis, headings, labels, active states. | Using bold everywhere makes nothing bold. |
| **Colour / contrast** | High-contrast elements advance; low-contrast elements recede. | Primary action, status, links, focus. | Colour alone cannot carry meaning; check grayscale and colour-vision deficiency. |
| **Space** | Isolation and generous margin confer importance. | Hero statements, a single number, a quiet pause. | Empty space that looks accidental rather than composed. |
| **Position & order** | Top, left, and first-read positions get more attention in left-to-right reading cultures. | Primary message, CTA, start of a section. | Position conventions differ by culture and by reading direction. |

### Practical hierarchy rules

1. **One primary focal point per frame.** Each viewport should have a single obvious "first look." A second focal point is fine if it is clearly subordinate. Three or more equal focal points means no hierarchy.
2. **Hierarchy does not mean "make the headline huge."** Often the strongest hierarchy comes from a restrained headline, generous whitespace, and one tiny, precise accent. Compare before deciding.
3. **Contrast must be strong or absent.** If a heading is 30px and the subheading is 26px, the difference reads as a mistake. Make them clearly different (e.g., 44px and 18px) or make them the same role.
4. **Use no more than two "loud" elements per first screen.** For example: the headline and the primary CTA. Everything else supports.
5. **Nested hierarchy needs nested spacing.** A section contains groups; a group contains items; an item contains label and value. The gap from item-to-item should be smaller than group-to-group, and smaller again than section-to-section. Use a spacing scale with distinct steps.
6. **Typography is hierarchy's main carrier.** See Chapter 02 for the actual ranges of size, weight, line-height, and tracking. Hierarchy built only from colour and boxes tends to look like a dashboard with no point of view.

### The squint test

Squint at the design (or blur it heavily / view it at 10% size). What survives? The shapes, values, and large colour areas that survive are your *actual* hierarchy. If the thing you meant to emphasise disappears when blurred, the hierarchy is not strong enough. If an unintended block dominates, something is too heavy, too bright, or too large.

### The "one idea per frame" test

Look at each viewport. Finish this sentence: **"This frame is about ____."** If you need an "and," there are two frames competing. Split the section, simplify, or subordinate one idea.

## 4. Grid, alignment, and the architecture of a page

### Why use a grid at all

Josef Müller-Brockmann's *Grid Systems in Graphic Design* codified the modernist grid, but the grid's value is practical, not ideological:

- **Alignment without micromanagement.** Columns give unrelated elements a shared backbone so everything looks related.
- **Speed.** A grid defers small decisions ("where should this start?") so you can spend judgment on bigger ones.
- **Rhythm.** Consistent gutters and margins create a calm heartbeat across sections and pages.
- **Intentional variation.** Once a structure exists, spanning two columns or breaking the grid for one full-bleed moment reads as emphasis rather than chaos.

The grid is not a style. A grid used without hierarchy still looks like a spreadsheet. Müller-Brockmann's own text is a handbook of fields and relationships, not a mandate that every page be Swiss.

### A practical web grid

- **Desktop / wide:** 12 columns, max content width often 1100–1440px (but choose from content; a text-heavy editorial page may cap reading columns at 60–75ch while allowing full-bleed imagery beyond it). Gutters commonly 24–32px; outer margins 24–64px.
- **Tablet / narrow desktop:** 8 columns, gutters 16–24px, margins 24–40px.
- **Mobile:** 4 columns, gutters 16px, margins 16–24px. Don't let body text touch the screen edge; 20–24px side padding is a comfortable default.
- **Vertical rhythm:** spacing tokens in a geometric-ish scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px (or 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8rem). Section padding should visibly exceed internal padding, often 2–4×.
- **Baseline vs optical alignment:** Align text blocks by their optical edge, not only their boxes. A headline starting with "T" may need a small negative offset to feel flush with a button below. Icons and numerals often need optical correction. Do not out-engineer this: start with tokens; fix visible optical mismatches by eye.

### The breakpoint / column test

When something feels "off," draw the column guides and edges over the layout. Common findings:

- The hero headline and body copy start on different left edges by a few pixels.
- Some cards use 24px padding and others 20px or 32px for no semantic reason.
- The section heading is aligned to the container, but the cards below use a narrower inner grid, creating a subtle step.
- Full-width images extend beyond the grid while text-only sections sit inside it, making the page feel like it shifts left and right as you scroll (sometimes intentional, often accidental).

### Symmetry and asymmetry

- **Symmetry** reads as stability, formality, ceremony, trust. Use it when the content benefits from those qualities (institutional homepages, confirmation screens, premium editorial moments, centred manifesto statements). Symmetry is not "boring"; symmetrical layouts become generic only when nothing inside them has character.
- **Asymmetry** reads as energy, modernity, editorial intelligence, movement. An asymmetric split (e.g., 7 columns of headline, 4 columns of supporting note offset lower) creates productive tension. Balance it by giving the smaller side enough weight — a number, an image, a colour field, or simply generous space.

### How to balance a composition

Visual weight is not just size. It is the sum of:

- **Area** (large shapes pull more than small ones)
- **Darkness/value** (dark shapes feel heavier than light ones; saturated colours feel heavier than muted)
- **Density/complexity** (a photo or detailed illustration outweighs a same-sized empty area)
- **Isolation** (an object surrounded by whitespace gains weight; proximity can make things feel lighter or merged)
- **Position** (elements farther from the optical centre have more leverage; a small dark block near the edge can balance a large pale block near the centre)

If a layout feels like it is "leaning" or "sliding off" to one side, first check balance with a squint; then shift weight rather than adding filler. Moving one small dark element outward or lowering a large pale block often fixes more than adding decoration.

### Proportion and scale

Proportion is the relationship between sizes. It creates coherence when the same relationships repeat at different scales — the gap between columns relates to the body line-height; the hero's spacing relates to the type size; the illustration's stroke weight relates to the icon's.

| System | Ratios | Character | Use |
| --- | --- | --- | --- |
| Simple integers | 1:2, 2:3, 3:4, 4:5 | Calm, legible, easy to implement | Layout splits, image crops, spacing multiples |
| Root-2 (ISO paper) | 1:1.414 | Practical, modular, neutral | Print-like proportion, aspect-ratio boxes, type scales |
| Musical / modular type ratios | 1.125, 1.2, 1.25, 1.333, 1.414, 1.5, 1.618 | From quiet to dramatic | Type scales (see Chapter 02) |
| Golden ratio φ | 1:1.618 | Strong contrast, classical association | Occasional layout ratios, display scale — not a rule |
| Modular / human-scale units | 8px, 4px, base-8/12 systems, Modulor-style body-derived units | Consistent rhythm | UI spacing, component sizing, responsive steps |

**Honest caveat on the golden ratio.** Claims that golden rectangles are universally preferred are empirically shaky: reviews find effects are small and highly sensitive to method, many claimed appearances in art and architecture are selected after the fact, and a 2024 randomized trial found no anxiety benefit from golden-ratio rooms. Le Corbusier's Modulor was an attempt to tie architectural dimensions to human scale; it is valuable as a *discipline of related dimensions*, not because φ is magic. Use proportion to make relationships intentional. Do not use it to justify a decision you cannot otherwise explain.

### Architecture's useful lessons for interface designers

Architecture is the discipline of making space legible and humane. The transferable ideas are not columns and arches; they are structural:

- **Structure should be visible.** A person should sense how a thing is organised (where the navigation is, where content begins, what is a container, what is an aside). Apple's HIG calls this "grounding people in your content" through clear layout and hierarchy.
- **Thresholds and wayfinding.** In buildings, thresholds signal transition. In interfaces, page entry, modal openings, and section changes need a moment of orientation: what changed, where am I now, how do I go back?
- **Circulation.** Architecture plans movement, not just rooms. A website plans attention and movement: what leads to what, where the exits and returns are, whether the path feels blocked or natural.
- **Negative space is a material.** A room with too many walls feels oppressive; a layout with every gap filled feels the same. Japanese *ma* (間) — the meaningful interval between things — is a useful word for the pause that gives content shape. John Maeda summarises simplicity as "subtracting the obvious and adding the meaningful."
- **Light and material.** On screen, "material" is tone, texture, depth, and elevation. Use contrast and layers to establish where surface sits relative to controls. Apple's HIG distinguishes functional layers (controls/navigation, where translucent materials like Liquid Glass may sit) from the content layer (where standard backgrounds belong). Blurring glass over content is not a default texture; it is a functional separation.
- **Human scale.** Touch targets, reading sizes, comfortable line lengths, and loading patience are the digital equivalents of a stair's rise and a doorway's width. Start from the body, not the artboard.

## 5. Rhythm, pacing, and whitespace

### Rhythm

Rhythm is the pattern of repetition and variation across a page. A page with no rhythm feels either monotonous (every section: heading, paragraph, three cards) or chaotic (every section a different layout). Strong pages usually alternate:

- **Quiet → loud → quiet.** A dense or energetic moment needs breathing room around it.
- **Similar → different.** Repeat a section structure when the content is parallel; change it when the content is genuinely different (a story, a data table, a manifesto, a gallery).
- **Open → contained.** Alternate full-bleed or open-space moments with structured grid sections. This makes the page feel cinematic without needing scroll-jacking.

A good test is the **scroll printout**: screenshot the page at mobile width and look at it as a long strip. The strip should have a legible silhouette: clear sections, varied density, no endless blocks of identical cards, no section that looks like it was pasted from another site.

### Whitespace

Whitespace (or negative space) is not unused space; it is an active material. There are two scales:

- **Macro whitespace:** margins, section padding, the quiet around a hero. It signals confidence, gives importance, and paces the page. Typical web section padding: 72–128px desktop, 48–72px mobile, with hero sections often 112–200px top/bottom. Choose based on content and viewport height, not habit.
- **Micro whitespace:** line-height, paragraph spacing, label-to-field gaps, icon padding. This is where readability and perceived craft live. A 4px difference in label spacing can change whether a form feels precise or sloppy.

> **The spacing rule of thumb.** Space *between* sections > space *between* groups within a section > space *between* items within a group > space *within* an item. If neighboring gaps are all 24px, grouping breaks down.

### Composition templates worth knowing

These are starting points for thinking, not templates to stamp everywhere. Choose the one that fits the content's job; vary the details through your art direction.

| Archetype | What defines it | Best for | Watch out for |
| --- | --- | --- | --- |
| **Monument / centred manifesto** | One dominant line or short block, generous space, centred or symmetrical. | Strong positioning statements, launch pages, editorial openers, luxury restraint. | Can feel empty without a distinctive typeface, image, or signature detail. Generic if headline is vague. |
| **Asymmetric editorial split** | Large content on one side, offset supporting content on the other, a strong shared baseline or alignment. | Explaining a new idea, pairing claim + proof, brand with a point of view. | Can become lopsided if the smaller column lacks weight. Needs deliberate alignment. |
| **Ledger / index archive** | Repeated rows with rules, numbers, metadata, wide margins; content-dense but calm. | Libraries, directories, documentation, catalogues, curated feeds, research. | Must still have hierarchy — a ledger without typographic contrast is a spreadsheet. |
| **Full-bleed cinematic** | Image, video, or colour field fills the frame; type sits in protected space. | Travel, fashion, film, cultural storytelling, hero moments. | Performance and legibility risk; doesn't suit dense tasks. Mobile crops must be art-directed. |
| **Instrument panel** | Structured data grid, readouts, monospace labels, precise dividers; everything looks operational. | Developer tools, dashboards, technical products, fintech, analytics, hardware. | Can feel cold or stressful; needs humane copy, clear priority, and breathing room. |
| **Covered narrative** | Magazine-like sequence: opener, sections with varied layouts, pull quotes, inserts, captions. | Long-form storytelling, case studies, annual reports, issue-led landing pages. | Requires real editorial content; falls apart with generic filler. |
| **Gallery / object study** | Work or product is the hero; chrome recedes; generous margins; inconsistent-for-a-reason scale. | Portfolios, photographers, product showcases, physical goods. | Needs exceptional assets and restraint; chatty copy or heavy chrome ruins it. |

Chapter 11 builds three complete art directions on top of these archetypes and shows how the same content changes character without changing its meaning.

## 6. Common failure modes (and the likely fix)

| Symptom | Likely root cause | First fix |
| --- | --- | --- |
| Page feels "busy but empty" | Many small elements at equal weight; no focal point | Choose one primary focus per frame; cut or subordinate competitors; increase macro whitespace |
| Everything looks "flat" or "amateur" | Weak contrast + inconsistent spacing + no hierarchy | Make type roles clearly different; put spacing on a scale; align to a grid |
| Sections look like unrelated pages | No shared rhythm or layout logic; too many section archetypes | Define 2–3 section patterns and alternate them; repeat type/colour roles |
| Layout feels like a spreadsheet | Grid without hierarchy; equal card sizes; borders everywhere | Remove nonessential containers; use scale, weight, and varied column spans |
| Feels "almost aligned" | Mixed padding, odd-pixel gaps, optical vs geometric alignment ignored | Audit all spacing values against tokens; overlay column guides; fix optical outliers |
| Headline floats, page feels top-heavy | No visual counterweight | Add a deliberate secondary element, move a block, or balance the whitespace |
| AI-generated feel | Repeated heading + paragraph + 3 identical cards; uniform 1200px container; identical spacing | Switch section archetype; introduce asymmetry, varied density, a strong point of view |

## 7. Worked micro-example: recomposing one hero

Suppose the content is: **"Ridge — Your home uses less. You barely notice."** plus a supporting sentence, a primary CTA, and three proof points.

- **Composition A (Monument):** centred Bodoni headline on paper, small caps CTA below, three proof points in a single row at the bottom. Calm and institutional; risks generic unless typography and spacing are exceptional.
- **Composition B (Asymmetric editorial split):** seven-column headline set flush left on a coloured field, with the support, CTA, and proof points stacked in a narrow right column aligned to the bottom of the headline. More editorial and opinionated; the empty middle creates tension.
- **Composition C (Instrument panel):** full-width dark console with a small brand rail down the left, headline pinned to a baseline, proof points on the right as tabular readouts with ticks and units. Technical and concrete.

Same words, same CTA, three different experiences. None is automatically better. The right one depends on what Ridge needs to feel like to the people it is for. This is exactly the exercise the manual's homepage runs live in "One brief, three hands."

## 8. Composition checklist

- [ ] I can name what each first-screen frame is "about" in one phrase.
- [ ] There is one primary focal point per frame; secondary elements are clearly subordinate.
- [ ] Squint/blur test confirms the intended hierarchy survives.
- [ ] Related items are closer than unrelated items; spacing steps are visibly different.
- [ ] Elements align to a shared grid or intentional optical axis; inconsistent gaps are fixed.
- [ ] Every container, border, and shadow groups something meaningful.
- [ ] Type, colour, and space are all contributing to hierarchy — not just size.
- [ ] The page alternates density and pace; the mobile scroll strip has a pleasing silhouette.
- [ ] Proportions are consistent and traceable to a system (scale, layout ratio, spacing tokens).
- [ ] No decorative element is present without a job.
- [ ] The layout holds with long copy, short copy, an empty state, 320px width, and 200% zoom.

---

### Sources and further study for this chapter

- Nielsen Norman Group: [5 Principles of Visual Design in UX](https://www.nngroup.com/articles/principles-visual-design); [Visual Hierarchy in UX](https://www.nngroup.com/articles/visual-hierarchy-ux-definition); [Text Scanning Patterns](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking); [The Layer-Cake Pattern](https://www.nngroup.com/articles/layer-cake-pattern-scanning); [F-Shaped Pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/); [Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention).
- Robin Williams, *The Non-Designer's Design Book* (CRAP principles); [UW–Madison DesignLab summary](https://designlab.wisc.edu/resources/design-tips-and-tricks/crap-principles).
- Josef Müller-Brockmann, *Grid Systems in Graphic Design*; [Reading Design: The Modernist Grid](https://www.readingdesign.org/modernist-grid); [Britannica: International Typographic Style](https://www.britannica.com/art/graphic-design/Graphic-design-1945-75).
- Le Corbusier's Modulor: [ETH Zurich Library](https://library.ethz.ch/en/collections-and-archives/platforms/virtual-exhibitions/fibonacci-un-ponte-sul-mediterraneo/reception-of-fibonacci-numbers-and-the-golden-ratio/le-corbusier-the-modulor.html); [Architectural Histories: Le Corbusier's Modulor and the Debate on Proportion in France](https://journal.eahn.org/article/id/7482).
- On the golden ratio caution: [Plus Maths: Myths of maths — the golden ratio](https://plus.maths.org/myths-maths-golden-ratio); Green (1995), [All That Glitters](https://journals.sagepub.com/doi/10.1068/p240937); [PLOS One (2024) randomized trial](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0303032).
- Apple HIG: [Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [Materials](https://developer.apple.com/design/human-interface-guidelines/materials).
- Material Design: [Grids & spacing](https://m3.material.io/foundations/layout/grids-spacing/grids), [Spacing methods](https://m2.material.io/design/layout/spacing-methods.html).
- John Maeda on simplicity and *ma*: [Practicing CRAFT](https://johnmaeda.medium.com/practicing-craft-keeping-ahead-of-the-machine-41abad6d25f5); [Simplicity and Agentic Experience](https://johnmaeda.medium.com/simplicity-and-agentic-experience-ax-0087553b73d8).
- Vitruvian triad: *firmitas, utilitas, venustas* (firmness, utility, delight), via Vitruvius, *De architectura*.
