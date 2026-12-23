# Playbook · Design Review & Self-Critique

Use to review an existing page/product, run a team critique, or perform structured self-critique as an AI agent. The goal is not a verdict; it is a prioritised path to a better design.

## 1. Prepare

- **Brief frame:** audience, promise, success criteria, constraints, target platform. If reviewing without a brief, reconstruct one from the site's content and state it as an assumption.
- **Scope:** pages/flows in scope; states to inspect (landing, inner pages, forms, empty/loading/error, mobile menu, focus states, dark mode).
- **Evidence kit:** desktop 1440, tablet 768, mobile 390 and 320 screenshots; full-page scroll strip; 5-second/first-click test with 2–3 fresh people if possible; keyboard capture; axe/Lighthouse results; contrast/CVD/greyscale/greyscale; reduced-motion screenshots; content-extreme tests; performance trace/field data.
- **Rules:** critique the work, not the person. Describe before judging. No fabricated evidence. Time-box the session (60–90 min).

## 2. Run the session

1. **Frame (2 min):** restate brief and the question(s) for this review (concept, hierarchy, usability, craft, a11y, conversion).
2. **Silent look + describe (5 min):** each reviewer writes what they see: first read, second read, dominant colours/type, copy gist, what's missing. Share descriptions; misreads are data.
3. **Heuristic/state/accessibility sweep (20–30 min):**
   - Walk top tasks against Nielsen's 10 heuristics; log issues.
   - Check component state coverage; forms/labels/errors; navigation/focus; content stress.
   - Run accessibility checks (keyboard, zoom, contrast, reduced motion, targets, names) and performance signals.
   - Apply the Default Audit (Chapter 11) and logo-swap test.
   - **Asset & licence audit:** for every third-party-looking image, 3D model, texture, icon, font, code or illustration, check whether it is (a) genuinely bespoke, (b) licensed and transformed, or (c) unclear/bad theft. Verify ledger rows, credits, editorial/no-AI/release restrictions, image/3D performance, fallbacks, alt text, and whether raw downloads were art-directed or merely dumped in. Flag unknown-provenance or unlicensed assets as P0/P1 (`playbooks/source-and-remix-assets.md`, `templates/asset-ledger.md`).
4. **Score with evidence (10 min):** use the working rubric (Chapter 12 §4). Each criterion gets 0–4 + one line of evidence. Note the score shape (e.g. high design/low usability).
5. **Diagnose & prioritise (10–15 min):** cluster issues by root cause; assign P0–P3; choose top 3–5 fixes with highest leverage. Separate structural changes from polish. Avoid laundry lists of 40 nitpicks.
6. **Present & agree next steps (10 min):** strengths to preserve, top issues with evidence, recommended fixes, what success looks like after fixes, what needs user testing vs. expert judgment.

## 3. Report format

```markdown
# Design Review — [project], [date]
**Reviewer:** … **Brief frame:** one paragraph.
**Scope & evidence:** pages, viewports, tests run, limitations.

## Verdict (one paragraph)
Does it meet the brief? Biggest strength, biggest risk, overall score.

## Scorecard
| Criterion | Score (0–4) | Evidence |
| ... | ... | ... |

## What to keep
- Specific strengths with reasons.

## Priority issues
| # | Severity | Area | Evidence / location | Root cause | Recommended fix |
| P0/P1... |

## What to test with users
- Riskiest remaining assumptions, proposed tasks/participants.

## Polish / later (P2–P3)
- Short list, not a novel.

## Appendix
- Screenshots before/after, audit outputs, details.
```

## 4. AI-agent self-critique loop (make → look → fix)

1. **Screenshot real pages** at 1440, 768, 390, 320; also key states: mobile menu open, focus-visible on CTA/nav, form error, empty/loading/error, dark mode, reduced motion. Include at least one inner page/flow page, not just home.
2. **Look at the images.** Write 5 sentences describing what is actually visible. Compare with intended hierarchy/message. Note at least 3 concrete things to improve (no vague "looks clean").
3. **Run automated checks + manual checks you can execute:**
   - axe-core/accessibility scanner, HTML validators, link checks, Lighthouse/WebPageTest;
   - computed contrast of every text/background pairing in critical states;
   - tab order/focus visibility; 320px overflow; heading outline; missing labels/alts;
   - image dimensions/weights, font loading, JS console errors, reduced-motion behavior.
4. **Read the copy**: headings alone, buttons, errors, empty states, meta title/description. Check claims against brief; flag any unverified/invented fact.
5. **Score the rubric with evidence**; identify lowest criteria and all P0/P1 issues.
6. **Fix the top ≤5 issues** (root cause → change). Re-screenshot and compare before/after. Repeat until no P0/P1 and no criterion below 2 without a recorded plan.
7. **Write a decision log**: what changed, why, rejected options, open questions / what needs real user testing. Update the project retrospective.

## 5. Severity & stop rules

| Severity | Examples | Action |
| --- | --- | --- |
| **P0** | Task impossible; page blank without JS; form loses data; WCAG blocker (keyboard trap, no focus, unlabelled critical control); legal/trust harm; site broken at target breakpoint/browser. | Fix immediately; re-test. |
| **P1** | Critical contrast fail; unreadable body/mobile layout; confused proposition; key state missing (error/loading/empty); CLS/LCP/INP threshold failure; brand misread. | Fix before shipping. |
| **P2** | Noticeable friction; inconsistent component states; weak hierarchy in a secondary section; copy awkwardness; missing polish. | Fix in a polish pass or log. |
| **P3** | Micro-refinements with negligible user impact. | Fix only if cheap. |

**Stop when:** the brief is met, no P0/P1 issues remain, accessible/usable/performant at target levels, system coherence holds across key pages/states, and remaining P2/P3 issues are logged. Further polishing without a hypothesis is procrastination.

## 6. Review checklist

- [ ] Brief frame and scope stated; relevant pages/states/viewports actually inspected.
- [ ] Description preceded judgment; screenshots genuinely looked at (including mobile/inner pages/states).
- [ ] Tests run: 5-second/first-click, squint, logo-swap, Default Audit, keyboard, zoom, contrast/CVD, reduced motion, content stress, performance, copy read-aloud.
- [ ] Issues clustered by root cause and ranked P0–P3; top 3–5 fixes chosen; strengths to preserve named.
- [ ] Rubric scored with evidence; no fabricated tests/metrics.
- [ ] Asset ledger/credits checked; every sourced asset licensed, recorded, transformed and credited; no unknown-provenance or raw-dumped assets.
- [ ] Fixes implemented and re-tested; before/after captured.
- [ ] Open questions and user-research needs recorded in a decision log.
