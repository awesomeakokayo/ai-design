# 04 · Research, Content & Meaning: Designing From Evidence

> **The short version.** Human-centered design starts with evidence, not empathy theatre. Define whose life you are trying to improve and what they are trying to get done. Use research to reduce the biggest uncertainty, not to decorate a deck. Then write the actual content before you design the container. People do not read pages linearly; they scan, skip, and hunt for answers. Clear language, real specifics, and truthful structure are design materials as important as type and colour.

## 1. What "human-centered" actually requires

Human-centered design is not "being nice" or adding a smiling illustration. It is a set of commitments:

1. **The person's outcome is the success metric.** Business goals matter, but they are achieved *through* people completing their jobs. If a dark pattern raises clicks by tricking people, the design has failed the human even if the number went up.
2. **Design for the edges, not the average.** Accessibility, low bandwidth, older devices, stress, interruptions, language differences, and one-handed use are not edge cases — they are the conditions in which real people use products.
3. **Assumptions are named and tested.** An AI agent rarely has direct access to users. It must not invent research. It can interview the client, examine the product, study the category, read support tickets, and make explicit, risk-ranked assumptions with a plan to test them.
4. **People are participants, not specimens.** Consent, privacy, fair compensation, inclusive recruitment, and safe data handling are part of the work.
5. **The designer has a point of view, not a veto.** Research informs decisions; it does not outsource them. "Users said they want X" is not a design strategy. Interpret behaviour in context and make a defensible call.

> **For AI agents working without user access.** Do not write fake user quotes, fake sample sizes, or invented statistics. Instead write: "Assumption A1: [what we believe about users], confidence: low/medium, evidence: [category patterns, client brief, analytics if supplied], how to test: [method]." Design for the highest-risk assumption first. A clearly labelled assumption is honest; a fabricated insight is malpractice.

## 2. Framing the problem

Before research methods, get the question right.

### The one-page frame

- **Who** exactly is this for? (Not "everyone"; describe circumstances, not just demographics.)
- **What are they trying to get done?** (Functional, emotional, social dimensions.)
- **What is getting in the way today?** (Friction, anxiety, habit, cost, confusion, mistrust.)
- **Why now / why this?** (What changed in the world, category, or product?)
- **What does success look like** for the person, for the business, for the brand? (One outcome metric per level.)
- **What constraints are real?** (Budget, timeline, tech stack, existing brand, legal, accessibility, content availability.)
- **What are we willing to trade away?** (Design without a trade-off is a wish list.)

### Jobs to Be Done: circumstances over demographics

Clayton Christensen's Jobs to Be Done theory, popularised through the "milkshake" example, argues that people "hire" products to make progress in a particular circumstance. The fast-food chain found many morning milkshakes were bought by commuters who needed something to occupy a hand, last until mid-morning, and be tidy in a car — competing with bananas and bagels, not other milkshakes. The same product was hired for a different job in the afternoon: a treat for a child, competing with toys and sweets. Demographics predicted little; circumstance explained a lot.

For your design, write a job statement:

> **When** [circumstance], **I want to** [motivation / progress], **so I can** [expected outcome], **without** [the anxiety or friction I dread].

Example: "When I get my first energy bill in a new flat, I want to know which changes actually lower my bill without buying hardware, so I can act today and stop feeling guilty every month — without spending my weekend reading forums."

Then map the **four forces** around the switch:
- **Push** of the current situation (what is broken/frustrating).
- **Pull** of the new solution (the promise).
- **Anxiety** about the new solution (risk, effort, trust).
- **Habit** of the present (inertia, sunk cost).

Good design reduces anxiety and effort first; promises alone don't change behaviour.

## 3. The research toolkit

Choose methods by **what decision they will change**, not by what sounds rigorous.

| Method | Best for | Watch out for | Typical output |
| --- | --- | --- | --- |
| **Client / stakeholder interviews** | Goals, constraints, history, non-negotiables, success metrics. | Opinions presented as data; politics. | Brief, constraint map, decision log |
| **Desk research / literature & standards review** | Existing evidence, accessibility rules, conventions, category history. | Outdated sources; confusing generality with relevance. | Evidence notes, source ledger |
| **Competitive & analogue audit** | Category codes, conventions, gaps, distinctiveness opportunities. | Copying surface style; sampling only famous sites. | Audit matrix, opportunity map |
| **Product / analytics / search-log review** | Where people drop off, what they search for, what fails. | Metrics without "why"; tracking gaps. | Funnel issues, top tasks, question themes |
| **Support tickets / sales calls / reviews** | Language people use, objections, recurring failures. | Vocal minority bias; sensitive data. | Issue clusters, verbatim quotes (anonymised) |
| **User interviews** | Motivations, mental models, language, past behaviour. | Asking about hypothetical future behaviour ("would you use…?"). | Stories, needs, jobs, quotes |
| **Contextual inquiry / observation** | How work actually happens in the real environment. | Observer effect; sampling. | Workflow maps, interruptions, workarounds |
| **Diary studies** | Long-running behaviours and context over time. | High participant burden and drop-off. | Timeline of habits, pain moments |
| **Surveys** | Measuring prevalence and attitudes across a population. | Leading questions, low response, weak "why". | Quantified distributions |
| **Card sorting / tree testing** | How people group and find information. | Small samples; labels depend on input. | IA informed by mental models |
| **Usability tests** | Whether people can complete tasks with a design. | Leading tasks, testing preference instead of performance. | Task success, errors, friction points |
| **A/B / multivariate tests** | Causal impact of specific changes at scale. | Slow, expensive, underpowered, novelty effects; only tests existing ideas. | Effect size, guardrail metrics |
| **Heuristic evaluation** | Fast expert identification of usability problems. | Evaluator bias; not a substitute for user testing. | Severity-ranked issues |

### Reality check on sample sizes

- **Qualitative interviews:** roughly 5–10 interviews per distinct audience segment often reveal most recurring themes; the exact number depends on diversity and saturation. Stop when you stop hearing new things in the last 2–3 interviews, or when the next interview cannot change your decision.
- **Usability tests:** Jakob Nielsen's long-standing finding is that around 5 users per round uncover roughly 85% of usability problems for a homogeneous group; run iterative rounds (test 5, fix, test again) rather than one giant study. Small samples miss rare but severe accessibility issues — supplement with expert audits and testing with disabled users.
- **Surveys:** need enough respondents to support the claims you want; do not report percentages on 20 people as if they represent a market. Report n and acknowledge who is missing.
- **When there is no research budget:** use existing evidence (support logs, reviews, analytics, public research), state assumptions, run quick "hallway" tests with 3–5 people, and be honest about confidence.

### User interview guide (60 minutes)

1. **Warm-up (5 min):** thanks, consent to record, no right answers, we're testing our understanding not you.
2. **Context (10 min):** "Tell me about the last time you [did the activity]." Walk through the real incident from start to finish. Avoid "usually."
3. **Current behaviour & workarounds (15 min):** what tools, what steps, what was hardest, what did you do when it went wrong, what did you give up?
4. **Motivations & trade-offs (10 min):** what mattered most? What would you never compromise? What did you worry about?
5. **Emotional/social dimension (5 min):** how did it make you feel? Who else was involved? What would people around you think?
6. **Future/hypotheticals with caution (5 min):** only to probe concepts, not to predict adoption. Better: "What would have to be true for you to switch?" "What's the hardest part of that today?"
7. **Close (5 min):** anything I should have asked? Can I contact you for a follow-up? Introduce prototype if the session includes one.

**Never ask:** "Would you use this?" "Would you pay $20?" "Don't you think this is better?" "Do you like the blue or the green?" Ask about past behaviour, concrete examples, and trade-offs instead.

### Jobs interview add-on

Ask about the **timeline** of the last purchase/switch: first thought ("something has to change"), passive looking, active looking, deciding criteria, anxieties, moment of purchase, first use. Reconstruct the forces. The story is the data.

## 4. Synthesis: turning raw notes into decisions

Research does not become insight by summarising each transcript. It becomes insight through **comparison, pattern-finding, and interpretation**.

### A practical synthesis loop

1. **Capture evidence atoms.** One observation/quote per note, tagged with participant/context/source. Keep verbatim language (with consent/anonymisation).
2. **Cluster.** Group notes by similarity (affinity mapping). Name clusters with a verb or tension, not a noun: "Distrusts automatic renewals" beats "Trust."
3. **Look for tensions and contradictions.** The best insights often live where a cluster conflicts with another ("Wants control" vs. "Hates configuration") or where behaviour contradicts stated preference.
4. **Write insight statements in a testable form:** "**We observed** [specific pattern]. **This suggests** [interpretation about need/barrier]. **Therefore we will** [design implication]. **Confidence:** [high/medium/low]."
5. **Prioritise.** Which insights affect the primary job? Which are table stakes vs. differentiators? Map opportunities on importance vs. evidence confidence.
6. **Translate into design principles.** 3–5 memorable, opinionated sentences that can settle later arguments. Example: "People want proof before effort — show the plan before asking for data." These become design criteria.

### From research to artifacts

- **Jobs / needs statements** — stable inputs.
- **Journey map** — actions, thoughts, emotions, pain points, opportunities over time (not just a pretty curve; tie to evidence and design opportunities).
- **Service blueprint** (for multi-team services) — frontstage actions, backstage processes, support systems, failure points.
- **Task model / user flow** — the steps required to complete a job, including entry points, decisions, errors, and exits.
- **Content model** — the types of content required and where they come from (see §7).
- **Prototype test plan** — the riskiest assumptions and tasks that will test them.

> **Avoid persona theatre.** A stock-photo persona with invented demographics and hobbies often adds confidence without evidence. Prefer **behavioural archetypes / circumstance profiles** grounded in research: "Renewal Renata: has 11 days before her plan auto-renews, is comparing two options, and is worried about losing her doctor." If you use personas, every line must trace to evidence, and they must drive decisions.

## 5. Defining and measuring success: HEART

Google's HEART framework (Rodden, Hutchinson & Fu, 2010) groups user-centered metrics into five categories. Use **Goals → Signals → Metrics** to choose a small number (often 1–3 goals per project).

| Dimension | Question | Example signal | Example metric |
| --- | --- | --- | --- |
| **Happiness** | How do people feel about the experience? | Satisfaction survey responses, perceived ease of use, recommendation. | % satisfied; mean ease score |
| **Engagement** | How involved are users? | Frequency/depth of key actions. | Actions per active user per week |
| **Adoption** | Are new users/features being taken up? | First use of feature, completed setup. | % of new users completing onboarding within 7 days |
| **Retention** | Do people come back? | Return usage, churn. | 30-day return rate; churn |
| **Task success** | Can people complete tasks? | Completion, time, errors. | % task completion; median time on task; error rate |

Pair every outcome metric with a **guardrail**: e.g. increasing engagement by making cancellation hard is a failure — track cancellation completion / support contacts. Include qualitative signals (why) alongside behaviour (what). Instrument events before launch; define naming conventions; respect privacy and consent.

## 6. Usability testing that actually finds problems

### The test plan

- **Research question:** e.g. "Can small-business owners complete a benefits quote without help, and where do they lose confidence?"
- **Participants:** recruit people matching the real circumstances, including assistive-technology users and low-confidence tech users where relevant. 3–5 per round per segment.
- **Tasks:** 3–5 realistic, outcome-based scenarios using the person's language, ordered by likely use. Don't name the UI label or tell them where to click.
  - Weak: "Click the Get Started button and fill out the quote form."
  - Better: "Imagine your team just grew and you need to check whether your current health plan still fits. Using this site, find out what options you have and what the next step would be. Talk aloud as you go."
- **Probes:** "What are you thinking?" "What did you expect that to do?" "What would you do next?" Neutral, not leading.
- **Data:** task success (binary), time, errors, points of hesitation, confidence rating, verbatims, assistive-tech friction, severe accessibility blockers.
- **Severity:** 0 = not a problem; 1 = cosmetic; 2 = minor delay/confusion; 3 = major task friction/likely abandonment; 4 = blocker/critical failure or inaccessible task. Prioritise 3–4s; fix causes, not symptoms.
- **Pilot:** run one session with a colleague to catch broken tasks/prototype issues.
- **Report:** lead with the top 3–5 findings and evidence (what happened, how often, severity), then what to change, then the task-by-task table. Separate observation from interpretation.

### Debrief questions after each session

- Where did the participant's mental model differ from ours?
- What did they call this thing? What did they expect to happen?
- Where did they hesitate and why?
- What did the design make easy that we thought was hard? What did it make hard that we assumed was easy?
- Did any design choice look good but confuse? (The most important question.)

## 7. Content is design material

In too many AI-generated projects, content is filler added after the layout: lorem ipsum, generic superlatives, invented statistics. But on a website or product, content **is** the interface. As GOV.UK's content design guidance puts it, good content design helps people quickly find out what they need to know or do; it starts with user needs, considers the right amount/format/place, and is clear, plain English, accessible, and maintained. GDS's 2014 explanation is sharper still: content design is not "just writing"; it is taking a user need and presenting it in the best format possible — which might be a calculator, a tool, or a video, not just words.

### Start with the user need

GOV.UK's user-need format is excellent because it forces specificity:

> **As a** [specific person in a specific situation], **I need to** [do/find out something] **so that** [outcome].

Then ask: What is the **minimum content** required to meet that need? What is the **best format** (answer, checklist, calculator, comparison, step-by-step, table, template, video)? Where should it live? What can be removed? What must be kept up to date?

### Content-first workflow

1. **Inventory existing content** (pages, headings, labels, emails, errors, legal, support macros) and mark: keep / rewrite / merge / retire. Measure real lengths.
2. **Draft the real copy** for priority surfaces before layout: proposition, H1, deck, section headings, CTA labels, feature/benefit statements, proof, form labels/help/errors, empty/loading states, footer, metadata. No lorem ipsum except in low-fidelity wireframes that will never be shown as a design.
3. **Decide content types**: prose, definition, steps, comparison table, spec list, Q&A, data card, calculator, legal summary. Match format to the question, not to the visual template you wanted to build.
4. **Plain-language edit.** Frontload the answer; cut hedges and filler; use active voice and short sentences; define necessary technical terms; avoid buzzwords. GOV.UK's style guidance: use "buy" not "purchase," "help" not "assist," "about" not "approximately"; avoid words ending in *-ion/-ment* when a plainer verb works. "Please" and "please note" are usually unnecessary.
5. **Design with the real copy at every target width.** Read it aloud. Check longest labels/headings, wrapped buttons, translated lengths (plan for 30–40% expansion for German, for example), right-to-left scripts, CJK line breaking, number/date/currency formats.
6. **Metadata and social content:** title, meta description, canonical, Open Graph/Twitter image (1200×630 design), favicon, share copy. A missing share image makes even a strong site look unfinished in messages.
7. **Governance:** who owns content updates? What is the review cadence? What content is generated from data vs. hand-authored?

### UX writing: microcopy as behavior design

Microcopy is not decoration; it tells people what will happen, what just happened, and what to do next.

| Surface | Bad (generic / unclear) | Better (specific / useful) | Why |
| --- | --- | --- | --- |
| Primary CTA | "Get Started" / "Submit" / "Learn More" | "Start your project brief" / "Get my plan" / "See energy-saving plan" | Verbs + objects tell people what happens next and reduce uncertainty. |
| Hero headline | "Unlock the power of AI" | "Find the tax rules that apply to your next hire — in one place." | Specific outcome + audience beats abstract promise. |
| Deck / subhead | "Next-generation solutions for modern teams" | "For teams of 1–50: compare plans, enroll, and get help with a denied claim in one place." | Adds who, what, and proof. |
| Link text | "Click here", "Learn more" | "Read the 2025 benefits guide" / "See pricing for teams of 10" | Links must make sense out of context and for screen-reader link lists. |
| Form field label | Placeholder only: "Email" | Persistent label "Work email" + helper "We'll send your plan here. No marketing emails." | Labels stay visible; helper explains why; autocomplete works. |
| Error message | "Invalid input" / "Something went wrong" | "Enter an email address with @, like name@company.com. We kept the rest of your answers." | Says what happened, how to fix it, and reassures that work isn't lost. |
| Destructive confirmation | "Are you sure?" | "Delete 3 saved plans? This can't be undone." [Cancel] [Delete 3 plans] | Names the object and consequence; button repeats the action; cancel is safe. |
| Empty state | "No data." | "No plans yet. When you compare a plan, it'll show up here." [Compare a plan] | Explains the space and gives a next step. |
| Loading state | "Loading…" | "Checking your meter readings — this usually takes a few seconds." + skeleton | Tells people what is happening and sets expectations. |
| Success confirmation | "Success!" | "You're enrolled in the Gold plan. Your first payment is on 1 Jan. A confirmation is in your inbox." | Confirms outcome, date, and next expectation. |

### Voice and tone

- **Voice** is the brand's consistent character (e.g. plain, precise, dryly warm). **Tone** adapts to the moment: celebratory in a launch, calmer and shorter in an error, more careful in a high-stakes health or finance decision, lighter in an empty state.
- Define voice as 3–4 principles with concrete do/don't examples and rewrites. "Friendly" is too vague; "Explain the trade-off in plain words before asking for a choice" is usable.
- Avoid "AI voice": seamless, unlock, empower, revolutionise, supercharge, game-changing, transformative, cutting-edge, effortless, elevate, harness, journey, delve, tapestry. Many are fine in isolation; clusters of them signal that no human with a specific point of view wrote the copy.
- Let the product's specifics do the bragging: numbers, names, mechanisms, constraints, proof. If a sentence could be swapped onto a competitor's site unchanged, it is not carrying meaning.

### Writing for scanning

NNG's 2019 review of reading behaviour confirms people still scan rather than read linearly. Support scanning without lying:

- Meaningful, descriptive headings that summarise the section (not "Introduction", "Overview", "Why choose us").
- Frontload key information in paragraphs; put the conclusion first.
- One idea per paragraph, short paragraphs (2–5 sentences online), bulleted lists only where items are genuinely parallel and short.
- Bold key phrases sparingly so a reader can skim and still get the truth (don't bold every sentence; don't use bold to create false emphasis on filler).
- Captions are read; write them like content, not labels.
- Replace walls of text with chunks plus optional depth, not by deleting necessary detail.
- Use tables for true comparisons; use steps for sequential actions; use prose for nuance.

### Legal, privacy, and trust copy

- Summarise legal/privacy terms in plain English near the point of decision, with a link to the full policy. "We'll send your plan to your work email. We won't sell it."
- Consent must be freely given, specific, informed, and unambiguous; avoid pre-ticked boxes and confusing double negatives. (Design ethics and privacy laws vary by jurisdiction; follow applicable law and review with counsel.)
- Pricing: show the real total, billing cadence, currency, taxes, cancellation terms, and any trial conditions before asking for payment details. Hidden fees are a brand cost, not a conversion strategy.
- Social proof: use real, verifiable quotes and logos with permission. Never invent testimonials, ratings, user counts, or case studies. If you have no proof yet, design around honesty (e.g. product demonstration, founder note, transparent methodology) rather than fake authority.

### SEO and findability as content design

- One clear search intent per page; the H1 and title should answer it in the user's language.
- Write for people first; include the terms they actually search with naturally. Don't keyword-stuff.
- Use semantic heading hierarchy; add descriptive alt text; internal links with descriptive anchors; canonical URL; structured data where it truthfully applies; sitemap.
- Page speed and Core Web Vitals affect both usability and search; a content-rich page that loads slowly still fails users.

## 8. Designing with no direct access to users (agent protocol)

When an agent must design without live research, it should still behave like a researcher:

1. **Mine what exists.** Read the repo, current site/product, analytics if provided, support docs, issues, sales notes, existing copy, reviews, competitor pages, public standards. Quote sources you actually read.
2. **Write the Evidence / Assumption table.** Columns: belief, type (evidence/assumption), source, confidence, risk, how to test. Keep it short (5–10 rows) and prioritise the riskiest assumptions.
3. **State unaffected constraints and unknowns.** E.g. "No analytics supplied; we assume Google search is the main landing channel because the brief mentions SEO — confidence low; design must therefore make the first screen self-explanatory without assuming ad context."
4. **Choose research-light validation**: 5-second test with colleagues, first-click test, readability scores, heuristic evaluation, accessibility audit, performance checks. Report results honestly; don't call it a user study.
5. **Write copy from the brief, not from thin air.** Use the client's actual words, product details, and proof points. Mark unknown claims with `[verify: …]` rather than inventing numbers.
6. **Deliver a test plan** for the real assumptions: 3 tasks, 5 participants, what to observe, what decision each result would change.

## 9. Research & content exercises

1. **Rewrite the job.** Take a feature request ("add a chatbot") and rewrite it as a job statement + four forces. What is the real anxiety you need to design away?
2. **Five-minute research plan.** For a project you're about to design, write: riskiest assumption, one desk research source, one interview question, one usability task, one metric. If you can't complete any, label it honestly.
3. **Plain-language drill.** Take a paragraph of marketing or legal copy and rewrite it at half the length in the user's language, keeping every material fact. Read both aloud.
4. **Error message audit.** Find every error/empty/loading message in a project. Rewrite each using the formula: what happened, why, what to do now, what was preserved / what's next.
5. **Copy-only wireframe.** Sketch a landing page using only text hierarchy (no colours/images/boxes) beside a normal high-fidelity design. Does the argument still work? If not, the layout is covering weak thinking.
6. **Test tasks.** Write three realistic usability tasks for a site you use daily. Ask a friend to do them while talking aloud. Write the top three findings and their severity.

## 10. Research & content checklist

- [ ] Problem frame written: who, job, barriers, success, constraints, trade-offs.
- [ ] Evidence and assumptions are separated and labelled with confidence.
- [ ] No fabricated users, quotes, statistics, testimonials, or proof.
- [ ] Personas (if any) trace to evidence; behavioural/circumstance-based, not demographic decoration.
- [ ] Success metrics defined (HEART or equivalent) with guardrails; instrumentation planned.
- [ ] Usability tasks written as realistic scenarios; findings ranked by severity; design changes tied to evidence.
- [ ] Real content exists for every priority surface; no lorem ipsum in anything shown to stakeholders.
- [ ] Each page/section meets a specific user need; format (prose/steps/table/calculator) matches the need.
- [ ] Headings are descriptive and scannable; front-loaded answers; plain language; specific verbs.
- [ ] CTAs, labels, helper text, errors, empty/loading/success states, destructive confirmations written with care.
- [ ] Links make sense out of context; alt text is meaningful; heading order is semantic.
- [ ] Pricing, privacy, consent, and legal summaries are clear and honest.
- [ ] Content survives real lengths, localization expansion, RTL/CJK scripts, zoom, and data-driven variation.
- [ ] Metadata, Open Graph image, canonical, sitemap, structured data (where truthful) planned.

---

### Sources and further study for this chapter

- GOV.UK: [Understand content design](https://www.gov.uk/guidance/content-design/what-is-content-design); [Writing for GOV.UK](https://www.gov.uk/guidance/content-design/writing-for-gov-uk); [Identify user needs](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/identify-user-needs); [Use clear language](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language); [Create a clear structure for your content](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-structure); [Use the right tone](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/right-tone); GDS blog, [What we mean when we talk about content design](https://gds.blog.gov.uk/2014/03/14/what-we-mean-when-we-talk-about-content-design) (2014).
- Clayton Christensen et al.: [Know Your Customers' "Jobs to Be Done"](https://hbr.org/2016/09/know-your-customers-jobs-to-be-done) (HBR, 2016); [Christensen Institute: Jobs to Be Done Theory](https://www.christenseninstitute.org/theory/jobs-to-be-done); [HBS Working Knowledge: Clay Christensen's Milkshake Marketing](https://www.library.hbs.edu/working-knowledge/clay-christensens-milkshake-marketing) (2011).
- HEART framework: Rodden, Hutchinson & Fu, [Measuring the User Experience on a Large Scale: User-Centered Metrics for Web Applications](https://dl.acm.org/doi/pdf/10.1145/1753326.1753687) (2010); [Kerry Rodden: The HEART framework](https://kerryrodden.com/heart); [How to choose the right UX metrics](https://library.gv.com/how-to-choose-the-right-ux-metrics-for-your-product-5f46359ab5be).
- Jakob Nielsen / NN/g: [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/); [How People Read Online: New and Old Findings](https://www.nngroup.com/articles/how-people-read-online) (2020); [How to Conduct a Heuristic Evaluation](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation); [Heuristic Evaluation Workbook](https://media.nngroup.com/media/articles/attachments/Heuristic_Evaluation_Workbook_-_Nielsen_Norman_Group.pdf).
- Erika Hall, *Just Enough Research* (A Book Apart) — practical research planning and interviews.
- WCAG 2.2: [Error Identification (3.3.1)](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html); [Labels or Instructions (3.3.2)](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html); [Redundant Entry (3.3.7)](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html); [Consistent Help (3.2.6)](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html).
