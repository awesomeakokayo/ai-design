# Playbook · Redesign Without Throwing Away What Works

Redesigns fail when they confuse "different" with "better," discard equity customers rely on, or polish a surface while leaving structural problems untouched. A redesign is a strategic intervention with a migration plan.

## 1. Diagnose before designing

- **Why redesign now?** Business trigger (growth, new category, merger, rebrand, tech debt, accessibility/legal, declining conversion, outdated identity) — write it down. "We're bored of it" is not a business case; treat it honestly as a refresh, not a strategic overhaul.
- **Evidence audit:**
  - Analytics/RUM: top entry pages, funnels, drop-offs, search terms, device mix, Core Web Vitals, JS errors.
  - Qualitative: support tickets, sales objections, reviews, interviews, usability tests, accessibility complaints.
  - Content/SEO: top-ranking pages, backlinks, organic queries, conversion pages, legal/compliance content. Don't destroy organic equity by deleting/renaming URLs without redirects.
  - Accessibility/performance audit: WCAG 2.2 AA gaps, LCP/INP/CLS, mobile issues.
  - Technical audit: stack, CMS, components, dependencies, integrations, maintenance costs, security.
- **Equity inventory:** What do customers recognise/value? Logo, name, colours, type, mascots, taglines, URLs, brand codes, loyalty mechanics, familiar flows. Mark: **keep / evolve / retire** with reasons. "Team is tired of it" ≠ customers are.
- **Hypotheses & metrics:** state what you believe is broken and what success looks like (task success, conversion, support contacts, page speed, accessibility, brand perception). Baseline current numbers. Define guardrails.

## 2. Decide scope & approach

- **Refresh vs. restructure vs. rebrand:**
  - *Visual refresh:* new type/colour/layout/graphics, same strategy/navigation/brand name.
  - *UX restructure:* IA/navigation/flows/components changed; identity may stay.
  - *Rebrand:* name/positioning/identity change; highest risk, needs strategy/rollout.
  - Mixes are common; be explicit about what changes and what stays.
- **Preserve vs. improve:** list must-preserve pages/URLs/SEO/content, critical flows, integrations, brand anchors.
- **Phased vs. big-bang:** prefer incremental migration where possible (design system first, page templates, high-traffic pages piloted and measured) over a years-long secret rebuild.

## 3. Research & content

- Re-interview customers/stakeholders for *current* problems; review old research critically (context changes).
- Content inventory: every page/content type, owner, traffic/SEO value, quality, overlap, ROT (redundant/outdated/trivial). Decide keep/rewrite/merge/retire. Plan redirects (301s) for any changed/retired URLs.
- Define the new IA/navigation only where evidence supports change; test with tree testing/card sorting if significant.
- Identify **quick wins** (content clarity, performance, form friction, broken accessibility) that can validate direction early.

## 4. Direction & design

- Three Direction Cards as usual (Chapter 11), but each must state explicitly how it **preserves equity / improves evidence-backed problems**. Score against current baseline and brief.
- Build a new **system** (tokens/components/patterns), not just page comps. Reuse what works; don't rewrite components purely for novelty. Document what changed and why.
- Pilot high-leverage pages first (homepage, top entry pages, highest-traffic landing pages, checkout/signup, key product flow). Design states, forms, accessibility, responsive, content.
- Where preserving brand recognition matters, test new vs. old with real users (5-second recognition/meaning, preference is secondary; first-click/task tests for flows).

## 5. Migration & QA

- **Content migration:** map old→new URLs, redirects, metadata/OG, internal links, sitemap; check canonical logic; avoid redirect chains/loops.
- **Functional parity:** forms, auth, payments, search, filters, third-party integrations, time zones, pricing rules, emails/notifications, edge states. Test on staging with real data.
- **QA both old and new expectations:** usability, accessibility, performance, cross-browser/device, no-JS, slow network, localized.
- **SEO:** temporary staging noindex; production robots/sitemap correct; monitor Search Console coverage/queries for weeks after; restore/redirect anything lost.
- **Launch plan:** off-peak deploy, rollback/feature flags, monitoring (errors, RUM, analytics, funnels), customer support briefed, comms to users (explain what changed and why it helps, not just "new look"), internal docs.
- **Measure against baseline:** primary metrics + guardrails at 1 week/1 month/3 months; qualitative feedback. Iterate. Be honest about what regressed.

## 6. Redesign definition of done

- [ ] Redesign trigger & evidence documented; baseline metrics captured; must-preserve equity listed.
- [ ] Approach/scope explicit (refresh/restructure/rebrand); phased plan if possible.
- [ ] URL/content migration map with redirects; no accidental SEO loss; metadata/OG/favicons handled.
- [ ] Three directions considered with equity preservation and problem fit explicitly scored; chosen direction tested.
- [ ] System tokens/components built; new designs use real content and cover all states.
- [ ] Functional parity confirmed; integrations/payments/emails/search tested.
- [ ] Accessibility AA, performance budgets, responsive, cross-browser, no-JS, localization verified.
- [ ] Rollback/monitoring/support/comms plan in place.
- [ ] Post-launch metrics compared to baseline; P0/P1 regressions fixed; learnings recorded.
