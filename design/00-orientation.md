# 00 · Orientation: How a Designer Thinks

> **The short version.** Design is not decoration applied after the thinking. It is the disciplined act of deciding how something should work, what it should mean, and how it should feel — for real people, in real conditions. This manual trains the five capabilities that make that possible: perception, judgment, craft, systems thinking, and stewardship. The goal is not to make output that "doesn't look like AI." The goal is to make output that is *right for this brief*, and to be able to explain why.

## 1. What design is — and what it is not

Paula Scher describes graphic design as "organising information in ways that people read it and understand it." Dieter Rams insists that a product is bought to be used, that it must satisfy functional, psychological, and aesthetic criteria, and that "less, but better" is not a style preference but a concentration on what matters. Marty Neumeier defines a brand as "a person's gut feeling about a product, service, or organisation" — not a logo, an identity, or a product. Different disciplines, same centre of gravity: **design is a decision system that serves people.**

It is not:

- **Decoration.** Ornament may be part of a design, but it must earn its place by supporting meaning, hierarchy, emotion, or use. "Because it looks nice" is a valid start of a conversation and an insufficient end of one.
- **Self-expression alone.** A designer's taste is an instrument, not the brief. The question is never "Do I like this?" but "Does this work for these people, for this purpose, in this context — and is it distinctive enough to be remembered?"
- **A collection of screens.** A screen is an artefact. The design is the relationship between content, behaviour, states, time, and context.
- **A trend report.** Trends are data about the present, not instructions for the future. A trend is useful when it clarifies a need; it is dangerous when it replaces a decision.
- **A one-shot performance.** Senior designers are not people who get it right on the first try. They are people who have run enough loops of *make → look → diagnose → revise* that they know where to look and what to change next.

### The classical triad, translated for screens

Vitruvius's triad for architecture — *firmitas, utilitas, venustas* (firmness, utility, delight), often rendered "commodity, firmness, delight" — remains a useful audit for digital work:

| Classical quality | Digital translation | Question to ask |
| --- | --- | --- |
| Firmness | Robustness, performance, accessibility, maintainability | Does it hold up on a broken phone, a keyboard, a slow network, and in six months? |
| Utility | Human usefulness and clarity | Can the person do the thing they came to do, without instruction? |
| Delight | Aesthetic and emotional quality | Does it feel considered, credible, and memorable — rather than merely "not broken"? |

A design that fails any one of these is weaker than it looks.

## 2. The problem this manual was written to solve

Left to their own devices, language models converge. Anthropic's own design guidance calls this **distributional convergence**: during sampling, models predict tokens from statistical patterns in training data, and "safe" choices — the ones that work everywhere and offend no one — dominate. The result is a recognisable house style: default typefaces, safe accent colours, identical card grids, the same fade-up on every section, copy that could belong to any company.

The critique is not that these outputs are ugly. Many are clean, polished, and superficially professional. The problem is that **polish arrives before judgment**. As the design researcher and writer John Maeda argues, AI can generate endlessly, but taste — what feels right, what is timely, what is worth making — remains a matter of human judgment that designers must learn to make legible and repeatable. An agent that cannot explain its decisions can only reproduce averages.

The research assembled in this repository points to a more precise diagnosis than "AI uses purple gradients":

1. **Defaults go unchosen.** Anti-slop studies disagree on surface tells — purple gradients, centred heroes, three-card rows, and little uppercase labels appear on plenty of human-made sites too — but they consistently find that generated pages are built from unmodified kit defaults: type, spacing, radii, shadows, easing curves, and copy that nobody selected on purpose.
2. **One idea is dressed in many skins.** Generating ten variants of a hero does not produce ten directions. If the composition, typographic voice, density, colour stance, imagery, motion, and tone are all the same, you have ten paint jobs on one decision.
3. **The reference pool is too narrow.** An agent trained on the same component libraries and landing-page templates will keep reaching for the same references. Real design draws from editorial systems, architecture, industrial design, film, signage, fashion, public information, editorial illustration, type history, and the specific world of the product.
4. **Nobody runs the critique loop.** The first plausible render becomes the final one. Craft is what happens after that: squinting at hierarchy, testing with real copy, checking the 320px view, designing the error state, trying the other line break, reading it aloud, throwing away the clever bit that hurts the task.

So this manual does not give you a list of banned colours. It gives you a way to **see more, decide deliberately, make better, and critique honestly**.

## 3. What senior designers actually do

"Senior" is not a font choice or a portfolio count. Across product companies, agencies, and independent practice, senior designers are trusted with five things:

1. **Framing the problem.** They turn vague requests ("make it premium", "make it pop", "make it feel like Apple") into a designed problem: who is this for, what are they trying to do, what is getting in the way, what would success look like, what are we willing to trade away?
2. **Making decisions under uncertainty.** They gather only the evidence that will change a decision, then commit. They can hold two incompatible options long enough to compare them, and they know the cost of endless optionality.
3. **Execution at more than one altitude.** They can move from a brand idea to a component's focus ring in one afternoon without losing the thread. They notice that the hero is pointing two different ways, that the empty state is an afterthought, that the button label wraps awkwardly, and that the whole page shifts when the font loads.
4. **Critique.** They give and receive feedback that is specific, evidence-based, and kind. They separate the person from the work, the symptom from the cause, and the preference from the principle. They do not defend a bad idea because they made it.
5. **Stewardship.** They leave systems, documentation, and teammates better than they found them. They reduce future decisions by turning repeated judgments into tokens, components, and written principles — while knowing when a rule should be broken.

The work is recursive, not linear:

```
Frame → Study → Diverge → Decide → Build → Critique → Refine → Ship → Learn
  ↑______________________________________________|
```

Each pass through the loop makes the next pass sharper. A senior designer is not someone who skips the loop. It is someone who runs it faster and observes more.

## 4. The five capabilities this manual trains

| Capability | What it sounds like | Where it is trained | Evidence it is improving |
| --- | --- | --- | --- |
| **Perception** | "I can see why this feels muddled: three things are shouting at the same volume." | Foundations, Typography, Colour, Art Direction | You describe what is actually there before judging it; you notice optical misalignment, weak contrast, competing focal points. |
| **Judgment** | "This direction is more memorable, but it makes a high-trust task feel flippant. The quieter route is right here." | Orientation, Branding, Research, Divergence, Critique | You can name the trade-off, predict the cost, and connect each choice to people and purpose. |
| **Craft** | "The line-height is 0.04 too tight at 56px, the comma hangs outside the margin, and the button's loading state keeps its width." | Typography, Colour, Motion, Web Craft | The details hold at zoom, on a phone, with real content, keyboard-only, and at 320px. |
| **System thinking** | "This isn't a one-off card; it's one of four content shapes, and each needs a compact and roomy state." | Interface, Branding, Systems, Web Craft | The second, tenth, and hundredth page still feel like the same hand without being identical. |
| **Stewardship** | "I wrote the decision down, tested it with a screen reader, and left a note so the next person doesn't have to guess." | Research, Systems, Web Craft, Critique | Work survives handoff, iteration, and changing requirements; future decisions get cheaper. |

## 5. The stance: principles over prescriptions

This manual states strong opinions because vague advice produces vague work. But every principle here is a **default with a reason**, not a commandment. You are expected to know when to break it.

- **Usefulness is the first aesthetic.** A beautiful interface that confuses people is not a good design; it is a failed one with good lighting.
- **Every choice is a claim.** Type, colour, spacing, motion, and voice all say something about who the brand is and who it is for. If you did not choose, a default chose for you.
- **Clarity is not the enemy of expression.** The most memorable work often has a simple, legible structure underneath a strong, specific idea. Expression lives in the *how*, not in making people work to find the *what*.
- **Contrast is a resource.** Spend it on what matters. If everything is bold, bright, large, and animated, nothing is.
- **Restraint is a move, not a religion.** Minimalism is not automatically good. Maximalism is not automatically bad. The question is whether the intensity is purposeful, coherent, and usable.
- **Specificity beats novelty.** A strange idea that could belong to any product is still generic. A familiar structure with copy, imagery, and details that could only belong to *this* product can be unforgettable.
- **Borrow like an artist; don't reinvent the wheel.** Nothing worth making starts from zero. Improve, remix, and recombine what others have already made — images, 3D models, textures, type, code, and ideas — under clear licences and with credit. Originality is what you add, combine, and transform, not a ban on using what exists.
- **Accessibility is design, not compliance.** If a design only works for a young, sighted, mouse-using person on a fast connection, it is a prototype, not a finished design.
- **You are not your first draft.** Treat every output as material to be edited. The critique chapter gives you the tools.

### Six laws for the working agent

These are the compact rules. Each is expanded in the chapter named beside it.

1. **Read before you render.** Frame the problem, study real content and context, and look at actual references before choosing a visual direction. → *Orientation, Research, Inspiration.*
2. **Make decisions traceable.** For every major choice, be able to finish the sentence: "We chose X rather than Y because Z about our people, purpose, content, or constraints." → *Branding, Divergence, Critique.*
3. **Borrow like an artist, then transform.** Humans do not create from a vacuum. Audit and source real images, 3D models, textures, icons, fonts, code, and ideas from reputable, usable-licence places; study them, credit them, remix them, and add value. Never plagiarise or pass someone else's work off as your own. → *Art Direction, Divergence, Source & Remix.*
4. **Diverge widely, then commit narrowly.** On new work or redesigns, develop at least three genuinely different directions before you refine one. If they share the same skeleton, they are not directions. → *Divergence.*
5. **Build systems, not screens.** Tokens, type roles, colour roles, state matrices, and content patterns make quality repeatable. → *Systems, Web Craft.*
6. **Prove it in critique.** Test hierarchy, content extremes, accessibility, motion, and performance; fix the biggest problem first; know when to ship. → *Critique, Web Craft.*

## 6. What we learned by actually studying the sources

This repository is not a transcription of received wisdom. The ten inspiration sources named in the brief were opened, rendered, and examined; primary standards and research were read alongside them; the design of this manual was itself put through repeated critique. Several starting assumptions changed. They are recorded here because knowing *how* a designer updates their mind is part of the training.

| Starting assumption | What the evidence showed | Working conclusion |
| --- | --- | --- |
| "Good design means following the golden ratio and strict grids." | The golden ratio's aesthetic superiority is empirically fragile and widely overclaimed (Green, 1995; Markowsky; a 2024 RCT found no anxiety effect for golden-ratio rooms). Le Corbusier's Modulor was a human-scale *tool*, not a magic ratio. Müller-Brockmann's grid is a device for deferring decisions and creating rhythm, not a house style. | Proportion matters as **relationship and consistency**, not as mysticism. Use ratios deliberately; test with real content. |
| "AI slop is purple gradients and centred heroes." | Anti-slop studies disagree on colours; centred heroes, three cards, and small labels appear on curated human sites at similar or higher rates. More reliable signals are unmodified defaults, empty first screens, kit icon sets, broken spacing systems, and interchangeable copy. The New Yorker notes that beige backgrounds, italic serif accent words, and tracked-out labels have themselves become an "AI aesthetic." | Avoid **undecided defaults**, not a list of trends. Any trope can be right when it is the best answer to the brief. |
| "Senior design is mostly visual taste." | Apple's HIG spends its energy on hierarchy, harmony, adaptability, feedback, materials, accessibility, and platform conventions. Awwwards weighs usability at 30% and design at 40%. Osmo sells "100 fully accessible buttons"; Annnimate sells production provenance. | Taste is necessary but not sufficient. **Usability, accessibility, and craft carry the aesthetic.** |
| "More motion and smooth scrolling feel premium." | Material suggests 200–500ms for most transitions and faster exits; Apple asks for purposeful, brief, optional motion; `prefers-reduced-motion` is a required design state. Heavy smooth-scroll stacks add JavaScript, accessibility risk, and INP cost. | Motion is **explanation and feedback**. The best motion is often the one you remove. |
| "Type pairing is a matter of picking two pretty fonts." | Google Fonts' framework pairs for distinction *and* harmony, uses form models, optical sizes, x-height, and contrast; halation makes light-on-dark text look bolder; body line height, measure, and weight interact. | Typography is an **engineering system** judged by reading, not a mood board. |
| "One great design should fit every brand." | Details.so's featured production sites for similar digital businesses arrived in radically different visual worlds: Sphere's white, high-contrast serif restraint; Corridor's warm paper, deep green field, and blunt human headline; Motive's dark industrial instrument panel; Afternow's monochrome, monospaced B2B editorial. | Different strategies demand **different forms**. The goal is fit, not a universal style. |
| "To be original, an AI must create every asset from scratch." | Austin Kleon's *Steal Like an Artist*: "nothing is original… all creative work builds on what came before"; good theft studies, credits, remixes, transforms, and steals from many, while bad theft degrades, skims, copies one source, or plagiarises. Designers routinely use licensed photography, 3D models, textures, icons, fonts, and code — and improve them. | **Source, curate, transform, credit.** Bespoke creation is for the part that must be uniquely yours — never a fallback for lack of research. Record every sourced asset, its licence, and your changes. |

### Limits and honesty

- The inspiration libraries are large and partly subscription-gated. Details.so's full library, Osmo's Vault, Annnimate's components, MaxiBestOf's saved boards, and Dribbble's deeper archive were not purchased. Analysis is based on public pages, rendered content, and observable styles.
- Several major sites are JavaScript-heavy and dynamic. Where a screenshot was unreliable, the rendered DOM, computed styles, visible copy, and public documentation were used instead. Observations are labelled in the ledger as "observed 2026-12-22" rather than treated as timeless truths.
- Anti-slop statistics come from self-published studies with different samples and methods. They are useful as directional evidence about *how* outputs converge, not as universal laws about what all AI or all humans do.
- Web standards and guidelines evolve. WCAG 2.2 is used as the accessibility baseline because it is the current W3C Recommendation and the one referenced by legal and procurement practice; APCA is treated as a perceptual second opinion, not a replacement for conformance.
- Asset licences vary per item and change over time. "Free to download" is not the same as "free to use commercially", "no attribution required", or "cleared for logos, merchandise, or AI training". Verify the licence on the source page at download time, keep the evidence in the asset ledger, and get legal advice for high-risk uses. Nothing here is legal advice.
- No repository can make an agent a senior designer by itself. This one gives an agent the **standards, vocabulary, process, and critique habits** of one. Judgment still has to be exercised, project by project, and written back.

## 7. How to use this manual

### If you are an AI agent

1. Read [`AGENTS.md`](../AGENTS.md) first. It is the machine-facing operating contract.
2. Classify the task: **new project / landing page / product UI / brand identity / redesign / review / small change**.
3. Read the relevant chapters *before* writing production UI code, not after. For any visual task, at minimum read:
   - `01-foundations.md` (composition)
   - `02-typography.md` (type)
   - `03-color.md` (colour and contrast)
   - `11-anti-generic.md` (divergence and defaults)
   - `12-critique.md` (how to judge your own output)
4. Follow the matching playbook in [`playbooks/`](../playbooks/README.md).
5. Record the brief, directions, decisions, and critique in the project's `design-notes/` folder (templates are in [`templates/`](../templates/README.md)).
6. After shipping, add a retrospective. If you learned something generalisable, propose an update to this manual with the evidence.

### If you are a human designer

Read in this order for the fullest picture: **00 → 01 → 02 → 03 → 05 → 06 → 07 → 04 → 08 → 09 → 10 → 11 → 12 → 13**. Use the exercises at the end of each chapter. Treat the templates as rehearsal tools: fill them out even when nobody asks. The manual is designed to be read on screen; the build system in `scripts/` also turns it into a searchable static site.

### Reading paths by task

| Task | Read first | Then | Playbook |
| --- | --- | --- | --- |
| New website or landing page | 01, 02, 03, 11 | 05, 07, 10, 12 | `landing-page.md` |
| Product interface / app | 04, 05, 09 | 02, 03, 11, 12 | `product-ui.md` |
| Brand or identity | 07, 08, 11 | 01, 02, 03, 12 | `brand-identity.md` |
| Redesign | 12, 07, 11 | 01–06, 10 | `redesign.md` |
| Design review / audit | 12, 03, 04 | 05, 02, 10 | `design-review.md` |
| Full new project | All chapters, skimming 09–10 closely | — | `new-project.md` |

## 8. The exercises that matter

You do not learn design by reading about design any more than you learn to swim by reading about water. Each chapter ends with practice. Start here:

1. **Describe, then judge (10 minutes).** Open any three sites from the inspiration sources. For each, write five sentences that describe only what you see: type classification, composition, palette roles, imagery, motion, density. Then write one sentence judging what the design is trying to do. No "I like" or "I hate."
2. **Name the default (10 minutes).** Take a page you or an AI generated recently. List every value you did not deliberately choose: font, sizes, spacing, radii, shadows, easing, colours, button labels, section sequence. Highlight the three that matter most.
3. **Rewrite the brief (10 minutes).** Take a vague request ("make it sleek") and rewrite it as a design problem with people, purpose, three constraints, and one measure of success.
4. **Three hands, same words (45 minutes).** Pick a product and its real copy. Write three direction cards from Chapter 11 that differ on at least four of seven axes. Sketch one hero for each. Do not let them share a layout skeleton. Then choose one and write two sentences explaining the trade-off.

---

### Sources and further study for this chapter

- Paula Scher on design as organising information and typography as feeling: [Pentagram profile](https://www.pentagram.com/about/paula-scher), [Grafikmagazin interview](https://grafikmagazin.de/en/interview-with-paula-scher/), and collected interviews (secondary).
- Dieter Rams, *Ten principles for good design*, [Vitsœ](https://vitsoe.com/about/good-design); [Rams Foundation 2002 version](https://rams-foundation.org/foundation/design-comprehension/theses).
- Marty Neumeier, [*The Brand Gap*](https://www.martyneumeier.com/the-brand-gap) and [The Onlyness Test](https://www.martyneumeier.com/the-onlyness-test).
- Anthropic, [Improving frontend design through Skills](https://claude.com/resources/articles/improving-frontend-design-through-skills) (distributional convergence, 2025).
- John Maeda, [Design in Tech Report 2026: From UX to AX](https://www.linkedin.com/pulse/design-tech-report-2026-from-ux-ax-john-maeda-3elrc) (taste and judgment under generative abundance).
- Awwwards, [Evaluation System](https://www.awwwards.com/about-evaluation) (Design 40%, Usability 30%, Creativity 20%, Content 10%).
- Josef Albers, [*Interaction of Color*](https://www.albersfoundation.org/alberses/teaching/interaction-of-color); Christopher Green, [All That Glitters: A Review of Psychological Research on the Aesthetics of the Golden Section](https://journals.sagepub.com/doi/10.1068/p240937) (1995); [PLOS One RCT on golden ratio, feng shui and evidence-based design](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0303032) (2024).
- Full annotated list: [`references/source-ledger.md`](../references/source-ledger.md).
