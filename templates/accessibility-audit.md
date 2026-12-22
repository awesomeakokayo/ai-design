# Accessibility Audit (WCAG 2.2 AA Working Checklist)

This is a working aid, not legal advice. Verify against the current [WCAG 2.2 specification](https://www.w3.org/TR/wcag22/) and WAI Understanding documents. Automated tools catch a minority of issues; complete manual checks.

## Project / date / auditor / scope

- **Pages/flows/states audited:**
- **Assistive tech/browsers used:**
- **Limitations:**

## 1. Perceivable

| Check | WCAG SC | Pass? | Evidence / notes | Fix |
| --- | --- | --- | --- | --- |
| Meaningful images/icons have equivalent text; decorative images ignored | 1.1.1 | | | |
| Captions/transcripts/audio description for AV | 1.2.x | | | |
| Headings, lists, tables, labels, landmarks conveyed semantically | 1.3.1 | | | |
| Sequence/meaning preserved with CSS off / reading order | 1.3.2 | | | |
| Sensory characteristics not sole instructions ("click the round green button" only) | 1.3.3 | | | |
| Orientation not locked unless essential | 1.3.4 | | | |
| Input purpose tokens (`autocomplete`) for common fields | 1.3.5 | | | |
| Colour not sole meaning carrier; greyscale/CVD tested | 1.4.1 | | | |
| Audio auto-playing >3s controllable | 1.4.2 | | | |
| Text contrast ≥4.5:1; large text ≥3:1; measured every pair/state | 1.4.3 | | | |
| Text resizes to 200% without loss | 1.4.4 | | | |
| Real text used instead of images of text (except logos/essential) | 1.4.5 | | | |
| Content reflows at 320px equivalent without 2D scroll | 1.4.10 | | | |
| Control states & meaningful graphics ≥3:1 | 1.4.11 | | | |
| Survives text-spacing overrides (LH 1.5, para 2×, LS .12em, WS .16em) | 1.4.12 | | | |
| Hover/focus content dismissible, hoverable, persistent | 1.4.13 | | | |

## 2. Operable

| Check | WCAG SC | Pass? | Evidence / notes | Fix |
| --- | --- | --- | --- | --- |
| All functionality keyboard-operable | 2.1.1 | | | |
| No keyboard traps; overlays manage & restore focus | 2.1.2 | | | |
| Single-key shortcuts can be disabled/remapped/focus-scoped | 2.1.4 | | | |
| Time limits adjustable/extendable | 2.2.1 | | | |
| Auto-moving >5s can be paused/stopped/hidden | 2.2.2 | | | |
| No flashing >3 times/sec | 2.3.1 | | | |
| Skip link/bypass mechanism works | 2.4.1 | | | |
| Page titles descriptive and unique | 2.4.2 | | | |
| Focus order logical/meaningful | 2.4.3 | | | |
| Link purpose clear from text/context | 2.4.4 | | | |
| Multiple ways to find pages (multi-page sites) | 2.4.5 | | | |
| Headings/labels descriptive | 2.4.6 | | | |
| Focus always visible | 2.4.7 | | | |
| Focused element not entirely obscured by sticky/overlay | 2.4.11 | | | |
| Dragging has single-pointer alternative | 2.5.7 | | | |
| Targets ≥24×24 CSS px (or spacing/equivalent/essential exceptions) | 2.5.8 | | | |
| Motion actuation has UI alternative and can be disabled | 2.5.4 | | | |
| Touch targets comfortable (44–48px where feasible) — internal quality bar | — | | | |

## 3. Understandable

| Check | WCAG SC | Pass? | Evidence / notes | Fix |
| --- | --- | --- | --- | --- |
| Page language set (`lang`) | 3.1.1 | | | |
| Language of parts marked | 3.1.2 | | | |
| Unusual words/abbreviations/jargon explained (where needed) | 3.1.3–3.1.4 | | | |
| Reading level appropriate / plain language | 3.1.5 | | | |
| On focus no unexpected context change | 3.2.1 | | | |
| On input no unexpected context change (warn before major changes) | 3.2.2 | | | |
| Consistent navigation across pages | 3.2.3 | | | |
| Consistent identification of components | 3.2.4 | | | |
| Changes of context only on request | 3.2.5 | | | |
| Help mechanisms in consistent order | 3.2.6 | | | |
| Errors identified in text | 3.3.1 | | | |
| Labels/instructions provided | 3.3.2 | | | |
| Error suggestions given where known | 3.3.3 | | | |
| Legal/financial/data submissions reversible/checked/confirmed | 3.3.4 | | | |
| No redundant entry in a process | 3.3.7 | | | |
| Accessible authentication: no cognitive test without alternative/support; paste allowed | 3.3.8 | | | |

## 4. Robust

| Check | WCAG SC | Pass? | Evidence / notes | Fix |
| --- | --- | --- | --- | --- |
| Custom controls expose name, role, value/state | 4.1.2 | | | |
| Status messages announced without moving focus | 4.1.3 | | | |
| HTML validity / no duplicate IDs / no ARIA misuse | best practice | | | |

## 5. Manual test log

| Test | Result | Notes / screenshots |
| --- | --- | --- |
| Keyboard-only walkthrough (all tasks) | | |
| Screen reader: landmarks/headings, nav, forms, errors, status | | |
| 200% text zoom / 400% browser zoom | | |
| Text spacing override | | |
| Reduced motion (OS setting) | | |
| Windows High Contrast / forced colors (if applicable) | | |
| Dark/light themes contrast | | |
| Greyscale & protan/deutan simulation | | |
| Touch test on real device (targets, gestures, orientation) | | |
| Content stress/localization/RTL/CJK | | |
| Automated scan results (axe/Lighthouse) & false positives triaged | | |

## Summary

- **P0/P1 issues:** (list)
- **Systemic causes & recommended fixes:**
- **Retest date/result:**
- **Remaining limitations / manual test needs:**
