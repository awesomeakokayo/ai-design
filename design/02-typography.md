# 02 · Typography: The Voice You Can Hear

> **The short version.** Typography is not "which font looks nice." It is the design of reading and voice. Start with the body text, not the logo. Choose one or two families for a reason, build a small scale with clear steps, set line length around 45–75 characters, give body text 1.45–1.65 line-height, use tight tracking and leading on large display type, and edit every line break. A typeface is a commitment; most generic-looking work begins with a typeface nobody actually chose.

## 1. Why typography comes first

On most interfaces, **words are the interface**. People come to read, decide, compare, fill in, confirm, and recover from errors. Type carries hierarchy, tone, pace, and brand before a single image loads. It also carries almost all accessibility risk: too small, too faint, too tight, too wide, or poorly structured text excludes people directly.

Web typography has four primary controls for body text, as Matthew Butterick's *Practical Typography* puts it: **font, size, line spacing, and line length.** Everything else — weights, tracking, alignment, colour, OpenType features — refines the relationship among those four. Get the four right before styling the headline.

## 2. The anatomy you need to name what you see

You cannot critique what you cannot describe. The essential terms:

| Term | What it is | Why it matters on screen |
| --- | --- | --- |
| **Typeface vs font** | A typeface is the design (e.g. Instrument Serif); a font is a specific file/weight/style of it. | Licensing and loading happen at the font level. |
| **Baseline** | The invisible line on which most letters sit. | Vertical rhythm and optical alignment are measured from it. |
| **x-height** | Height of lowercase letters like *x*. | A large x-height reads bigger at the same point size but can crowd small sizes; two fonts at 16px can look 14px and 18px. |
| **Cap height** | Height of uppercase letters. | Affects the visual size of labels, buttons, and all-caps settings. |
| **Ascender / descender** | Parts of letters that rise above the x-height or drop below the baseline. | Tight line-height makes them collide; check lines with *g, j, p, q, y* above lines with *b, d, h, l* or accents. |
| **Counter** | The enclosed or partly enclosed space inside letters (*o, a, e, g*). | Open counters aid legibility; closed counters fill in at small sizes or heavy weights. |
| **Aperture** | The opening of letters like *c, e, s, a*. | Open apertures make shapes more distinguishable, especially at small sizes. |
| **Stroke contrast** | Difference between thick and thin strokes. | High-contrast didone serifs need large sizes; low-contrast sans and text serifs hold up better in body copy. |
| **Stress / axis** | The angle of thick-to-thin transition. | Vertical stress reads more rational/geometric; oblique stress reads more humanist/old-style. |
| **Terminal** | How a stroke ends (flat, angled, sheared, rounded). | A major source of a typeface's personality. |
| **Kerning** | Adjustment of space between specific pairs (*AV, To, Wa*). | Good fonts have built-in kerning; don't manually kern whole paragraphs. |
| **Tracking (letter-spacing)** | Uniform spacing applied across a range of characters. | Large display text often needs slightly negative tracking; small all-caps often needs positive. Body text usually needs none. |
| **Leading (line-height)** | Vertical distance between baselines. | The single biggest determinant of comfortable reading after measure. |
| **Measure** | Line length, usually expressed in characters per line. | 45–75 characters for a comfortable single-column text block; longer lines need more leading. |
| **Optical size** | Sizes of a typeface designed for small text vs display. | Small optical sizes: sturdier, lower contrast, wider spacing; display sizes: finer, tighter. Variable fonts can expose this as an `opsz` axis. |
| **Halation** | Light text on dark ground appears to glow/bloat. | Light-on-dark text may need a slightly lighter weight or larger size; avoid pure white on pure black for long reading. |
| **Tabular numerals** | Numerals with equal widths. | Essential for tables, prices, timers, and aligned dashboard figures. |

## 3. Classification for decisions, not trivia

Typography classification is useful when it helps you predict how a face behaves at different sizes and what it communicates. Treat the categories as families of tendencies, not rigid boxes.

| Family | Common traits | Voice | Best roles | Risks |
| --- | --- | --- | --- | --- |
| **Old-style / humanist serif** | Moderate contrast, oblique stress, calligraphic roots (e.g. Newsreader, Source Serif, EB Garamond). | Warm, literate, trustworthy, editorial. | Long-form body text, publishing, civic and cultural brands, quiet authority. | Can feel nostalgic or institutional if overused without a modern counterweight. |
| **Transitional / didone / modern serif** | Higher contrast, vertical stress, refined hairlines (e.g. Bodoni Moda, Playfair Display, Instrument Serif). | Elegant, fashion, cultural, confident, dramatic. | Display headlines, luxury, editorial covers, premium launches. | Hairlines disappear at small sizes; not for body copy or thin light-on-dark text. |
| **Slab serif** | Heavy rectangular serifs, low contrast (e.g. Roboto Slab, Zilla Slab, Alkaline). | Sturdy, mechanical, warm, editorial-utilitarian. | Headlines, labels, technical-editorial hybrids, packaging-like systems. | Can feel dated or heavy if used for long body copy. |
| **Grotesque / neo-grotesque sans** | Low contrast, closed-ish apertures, neutral construction (e.g. Helvetica Now, Suisse Int'l, ABC Diatype, Archivo). | Modern, rational, institutional, cool, precise. | UI, corporate identity, editorial display, wayfinding. | "Neutral" becomes invisible; at small sizes closed apertures can reduce legibility. |
| **Humanist sans** | Low contrast, open apertures, calligraphic modulations (e.g. Frutiger, Source Sans, Instrument Sans, Public Sans). | Friendly, clear, approachable, public-service. | UI and body copy, healthcare, education, government, products needing warmth without whimsy. | Can read as safe or generic if not paired with a distinctive display voice. |
| **Geometric sans** | Near-circular bowls, simple construction (e.g. Futura, Avenir, Poppins, DM Sans). | Optimistic, clean, modern, sometimes playful. | Display, tech brands, headlines, short UI labels. | Closed round shapes reduce distinction at small sizes; can feel trendy or childlike. |
| **Monospace** | Fixed-width glyphs, code heritage (e.g. IBM Plex Mono, JetBrains Mono, Geist Mono, Fragment Mono). | Technical, candid, archival, data-literate, raw. | Code, metadata, labels, technical instruments, small doses of brand voice. | Poor for long reading; all-mono layouts quickly become a costume. |
| **Display / decorative** | Designed for personality at large sizes (e.g. Bricolage Grotesque, Fraunces, Anton, Gloock). | Distinctive; the face is already an opinion. | Hero lines, posters, packaging, campaign titles. | Almost never appropriate for body or dense UI; can overpower content. |
| **Script / handwritten** | Connected or handwritten forms. | Personal, artisanal, ceremonial, playful. | Signature-like accents, packaging, invitations, small expressive moments. | Hard to read, hard to localise, easy to make cloying. |

## 4. Choosing a typeface systematically

Do not start with a font name. Start with the job and the voice. A practical sequence:

1. **Define the typographic job.** Is this a 10,000-word reading experience, a 60-character hero, a dense data table, a mobile form, a logo, or all of the above? Most projects need a workhorse for body/UI and optionally a display voice.
2. **Write three voice adjectives and their opposites.** E.g. "precise, warm, unhurried — not corporate, not cute, not nostalgic." Adjectives are weak on their own; pair each with a visual consequence ("precise → generous grid, restrained palette, low-contrast sans with slightly open spacing").
3. **Decide on structure.** One family with many weights can carry a whole system (e.g. Instrument Sans plus Instrument Serif as a designed pair; IBM Plex superfamily; Geist Sans + Mono). Two families work when they have clear division of labour: an expressive display face and a quiet text face.
4. **Check the practical requirements.** Body text quality (open counters, even colour, comfortable spacing), weights (at least Regular, Medium/Semibold, Bold; true italic if needed), numerals (lining vs old-style, tabular if data), punctuation, currency, language coverage, diacritics, math if relevant, variable axes, screen hinting, file size, license.
5. **Test with real copy.** Set the actual headline, a long paragraph, a form label, an error, a table row, a price, a date, and a non-Latin name if the product needs it. Test at 16px, 24px, 48px, and 96px. Google Fonts' specimen previews only show glyph shapes; they don't show how a face behaves in your layout.
6. **Test legibility deliberately.** Compare these pairs at target size: `I l 1 |`, `O 0 o`, `rn m`, `cl d`, `a e o c`, `G C`, `B 8`, `5 S`. Check line-height extremes and the actual colour contrast. Legibility is the ability to distinguish the letterforms; readability is the ease of reading them in context. They are related but not identical.
7. **Check performance and license early.** Every weight is bytes; licenses have terms. A free Google Font is not automatically the right choice, and a paid font is not automatically better. See §9.

### The practical legibility checklist

From Google Fonts' readability guidance and professional practice:

- **Size:** body text on the web typically starts at 16–20px (Butterick suggests 15–25px; Apple's iOS default is 17pt, with 11pt as an absolute minimum for secondary text). Never use tiny type to make a layout feel refined.
- **Line height:** generous enough that lines do not collide and the eye can find the next line, not so open that lines detach. Google Fonts' general range is 115–150% for Latin body text; 1.45–1.65 is a reliable web range for 16–20px body copy. Smaller sizes and longer measures need more leading; display sizes need less (often 0.9–1.05).
- **Measure:** Robert Bringhurst's widely cited 45–75 characters for a single-column serif page; Material's 40–60 for screen body text; Butterick's looser 45–90. Aim for **55–70 characters** as a default reading measure, and treat 45–80 as the outer range. Longer lines require more line-height; very narrow lines cause excessive wrapping and rhythm breaks.
- **Weight:** Regular (400) is usually right for long body copy. Light weights below 300 are for large display only. On dark backgrounds, light type appears to glare and bloat — Google Fonts calls this *halation*; choose 350–400+ or reduce contrast slightly rather than going thinner.
- **Case:** lowercase has more word-shape recognition cues. ALL CAPS IS HARDER TO READ beyond a few words; use it for short labels and display lines, never paragraphs. Small caps are a typographic feature, not a substitute for all-caps styling.
- **Tracking:** default for body. Tighten large display text slightly (often −0.01 to −0.04em depending on the face); add positive tracking to small all-caps labels (often 0.06–0.12em); never apply tight tracking to body copy or small light text.
- **Spacing inside the face:** open apertures, distinct counters, and comfortable default spacing matter more than x-height alone. A large x-height can look efficient but reduce word-shape contrast at small sizes.

## 5. Pairing typefaces without guesswork

Google Fonts' pairing guidance, drawing on Jason Santa Maria's *On Web Typography*, frames pairing as a balance between **distinction and harmony**: the secondary face must be different enough to be clearly other, but not so different that it competes. The "font matrix" offers three concrete rules:

1. **Same form model, different finish works.** Two faces built on similar skeletons but with different flesh — e.g. a serif and sans from the same superfamily — harmonise easily.
2. **Diagonal combinations work.** Very different skeleton and finish — e.g. a dynamic, high-contrast display serif with a calm geometric or humanist sans — create strong contrast without conflict.
3. **Different form models with the same finish usually fail.** Two faces that look superficially similar in weight/width/contrast but come from different constructions create a subtle, irritating "almost the same but not quite" effect. This is the pair that looks like a mistake.

### Pairing strategies, ranked by simplicity

- **One family, well used.** A single variable family with a wide weight range plus italic can do everything, especially with optical sizing. This is often the most coherent choice for product UI.
- **Designed superfamily.** Pair siblings: Instrument Sans + Instrument Serif; IBM Plex Sans + Serif + Mono; Source Sans + Source Serif; Geist + Geist Mono. Shared skeletons guarantee harmony; contrast comes from role.
- **Contrast pairing.** Expressive display serif/didone + neutral text sans, or strong grotesque display + humanist text, or condensed display + mono utility. Keep the display face for display; let the text face do the reading.
- **Utility third face (optional).** A monospace for code, labels, numbers, or metadata. Use it as a spice, not a paragraph style. Three families is usually the ceiling for a web product without a dedicated type system.

### Sample pairing recipes by voice

These are starting points to test, not endorsements. Many are Google Fonts families; always test at real sizes.

| Desired voice | Display | Text / UI | Utility | Notes |
| --- | --- | --- | --- | --- |
| **Editorial authority** | Bodoni Moda / Newsreader / Instrument Serif | Source Serif 4 or Instrument Sans | IBM Plex Mono | High-contrast display only at large sizes; body stays sturdy. |
| **Warm civic / public service** | Newsreader or Fraunces (moderate optical size) | Public Sans / Source Sans 3 | Public Sans labels | Open apertures, generous leading, little or no all-caps. |
| **Technical instrument** | Archivo / Instrument Sans (tight, large) | Instrument Sans / Geist | IBM Plex Mono / Geist Mono | Strong tabular numerals; mono restricted to metadata. |
| **Luxury / fashion** | Bodoni Moda / Cormorant Garamond | Archivo / Instrument Sans (small, wide tracking for labels) | DM Mono | Whitespace and restraint; avoid gold-on-black cliché. |
| **Humanist product** | Instrument Serif or Newsreader italic accents | Instrument Sans / DM Sans | Geist Mono | Watch for serif-italic-word-in-sans-headline becoming an AI trope; use only if genuinely right. |
| **Playful / cultural** | Bricolage Grotesque / Fraunces | Instrument Sans / Karla | Space Mono | Let one face be loud; keep body calm and readable. |
| **Brutalist / direct** | Anton / Archivo Black (short lines) | Arial / Helvetica / system sans | Courier New / IBM Plex Mono | High impact, low detail; works only with strong concept and real content. |

> **Taste note.** In 2026, certain faces — Inter, Geist, Space Grotesk, Instrument Serif, Fraunces — are common in both human and AI-generated work. Popularity is not guilt. The question is: *did you choose this face because it serves the brief, or because it was the first token that came to mind?* If you choose a common face, make it yours through pairing, spacing, weight, scale, and customisation. If the voice is distinctive and the default face cannot carry it, audition less familiar families or commission/licence something.

## 6. Building a type system (scale, roles, metrics)

### Start with the body

Decide body font, size, line-height, and measure first. Everything else is a relationship to body. A typical web baseline:

```css
:root {
  --font-text: "Instrument Sans", "Helvetica Neue", Arial, sans-serif;
  --text-body: 1.0625rem;      /* 17px */
  --leading-body: 1.55;
  --measure-body: 66ch;
}
```

- 16px minimum for primary body copy; 17–18px is comfortable for editorial reading; 18–20px for hero body or high-comfort marketing. Apple uses 17pt as the iOS default; Material's body-large is 16/24.
- On large screens, do not let paragraphs run full width. Set `max-inline-size: 60–72ch`; this is more reliable than guessing pixel widths.
- For dense UI (tables, sidebars, labels), 13–15px is acceptable when contrast, weight, and line-height support it; never make critical instructions or error text smaller just to fit.

### Choose a ratio deliberately

A modular scale multiplies a base size by a constant ratio. Common ratios:

| Ratio name | Value | Character | Typical use |
| --- | --- | --- | --- |
| Minor second | 1.067 | Almost invisible steps | Rarely useful for headings |
| Major second | 1.125 | Whisper-quiet | Dense UI, documentation |
| Minor third | 1.200 | Compact but clear | Apps, dashboards, content-dense products |
| Major third | 1.250 | Balanced, familiar | General product/marketing systems |
| Perfect fourth | 1.333 | Clear, editorial | Blogs, marketing, portfolios |
| Augmented fourth | 1.414 | Strong | Magazine-feel, expressive pages |
| Perfect fifth | 1.500 | Dramatic | Display-led landing pages |
| Golden ratio | 1.618 | Very dramatic, fast growth | Hero-only, never for dense UI |

**Computed example — Perfect Fourth from 17px:**

| Step | Calculation | Rounded value | Suggested role |
| --- | --- | --- | --- |
| −2 | 17 ÷ 1.333² | 9.6px | Legal/micro (avoid) |
| −1 | 17 ÷ 1.333 | 12.75 → 13px | Metadata, overline labels |
| 0 | base | 17px | Body |
| +1 | 17 × 1.333 | 22.7 → 23px | Lead paragraph / large body |
| +2 | 17 × 1.333² | 30.2 → 30px | H3 |
| +3 | 17 × 1.333³ | 40.3 → 40px | H2 |
| +4 | 17 × 1.333⁴ | 53.7 → 54px | H1 |
| +5 | 17 × 1.333⁵ | 71.6 → 72px | Hero display (clamp down on mobile) |

Rules for using the scale:

- **Rounding is fine.** A 53.7px value can become 54px or 3.375rem; consistency matters more than mathematical purity. Use tokens so every heading shares one value.
- **Not every role needs its own step.** A 16-step scale with 14 sizes is not a system; it is decoration with a spreadsheet. Typically 3–5 steps cover a marketing page; product UI may need 6–8 roles including compact labels.
- **Big jumps only at display levels.** Don't use a 1.5 ratio to create the difference between body and a form label; that's a job for weight and colour. Use large-ratio drama only where a headline should dominate.
- **Fluid type, not fluid chaos.** Use `clamp()` to interpolate between a mobile and desktop size for display and h1–h2, not for body copy where readability depends on stable measure. Example: `font-size: clamp(2.75rem, 1.6rem + 5vw, 5.75rem)`. Re-check tracking and line-height at both ends, because they do not scale linearly with size.

### A starting role table (adapt after testing)

These are starting points for Latin-script web type. Adjust per font's x-height, width, and optical features. Numbers are guides, not laws.

| Role | Size range (desktop) | Mobile | Line-height | Tracking | Weight | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Display / hero | 56–120px+ | 38–64px | 0.88–1.05 | −0.02 to −0.045em | 400–600 | Large optical size; short lines; line breaks designed by hand; check descenders. |
| H1 | 36–72px | 30–44px | 1.0–1.15 | −0.015 to −0.03em | 500–700 or regular for serif display | One per page; usually the main proposition. |
| H2 | 28–44px | 24–32px | 1.1–1.22 | −0.01 to −0.02em | 500–650 | Section headings; should be scannable out of context. |
| H3 | 20–26px | 19–22px | 1.2–1.3 | −0.005 to −0.015em | 500–650 | Subsection or card title. |
| Lead / deck | 20–24px | 18–21px | 1.35–1.5 | −0.005 to 0em | 400–500 | Standfirst under H1; still limited to 45–65ch. |
| Body | 16–19px | 16–18px | 1.45–1.65 | 0 | 400 | The core reading style; measure 55–70ch. |
| Small / caption | 13–14px | 13–14px | 1.4–1.55 | 0–0.01em | 400–500 | Never for critical instructions; keep contrast high. |
| Label / overline | 11–13px | 11–13px | 1.25–1.4 | 0.06–0.12em if all caps | 500–650 | Use sparingly; tracked uppercase above *every* section is an AI tell. |
| UI button / input | 14–17px | 16px (iOS) | 1.2–1.4 | 0–0.01em | 500–600 | No size change on hover; hit target meets control-size rules. |
| Code / mono | 13–15px | 13–14px | 1.5–1.65 | 0 | 400–500 | Tabular numerals; distinguish 0/O and 1/l. |

### Why these ranges differ from print norms

- Display type on screen is usually larger relative to body than in print; tracking/leading must be compensated visually, not by copying magazine rules. Google Fonts notes that for display type, line-height *below* 100% often looks best (e.g. 72px type with 90–100% leading).
- On screen, people zoom, resize, and switch devices. Use relative units (`rem`) for type and spacing where possible so browser text-size settings work.
- On dark backgrounds, reduce weight slightly or lighten the text colour less than pure white; avoid hairlines.

## 7. The craft: line breaks, spacing, and detail

### Line breaks are a design material

Headlines are not paragraphs set in a big font. A headline's line breaks should be composed like a poster:

- Break at natural phrase or clause boundaries, not just where the text happens to wrap. Compare:
  - Awkward: "Design is not decoration / applied after."
  - Better: "Design is not decoration." / "It is the decision."
- Avoid orphan words on their own line ("a", "the", "and", a lone verb) and awkward hyphenation. Use `text-wrap: balance` for headings where supported, but always inspect manually at key widths. Use non-breaking spaces only as a targeted fix, not a blanket hack.
- In display sizes, consider intentional contrast within a line: an italic word, a different weight, a serif/sans switch, a line break before the key noun. One emphasis is stronger than three.
- Don't centre multi-line paragraphs; centre only short display lines (1–3 lines) where the ragged edges can be balanced.

### Paragraphs

- On the web, use space between paragraphs rather than first-line indents. Paragraph spacing of roughly 0.75–1.1× the body font size (12–20px at 17px body) is typical.
- Left-align ragged-right for left-to-right languages. Justified text without careful hyphenation produces rivers of whitespace; even with hyphenation, it is rarely worth it on screen.
- `text-wrap: pretty` can reduce orphans in paragraphs where supported; treat it as an enhancement, not a guarantee.
- Headings should be closer to the text they introduce than to the section above. A common failure is equal space above and below H2/H3, which makes the heading look orphaned.

### Micro-typography and marks of care

- **Punctuation:** curly quotes (“ ” ‘ ’), proper em dash (—) with no surrounding spaces or spaced en dash (–) depending on style, ellipsis (…), multiplication sign (×) for dimensions, true prime marks for feet/inches if relevant. Pick one style and apply it consistently.
- **Hanging punctuation (optical alignment):** When a line starts with a quotation mark, "T", "A", or similar, it can look indented relative to the block below. Pull it into the margin visually (negative margin) at display sizes. The opening quote marks should hang outside the alignment edge. CSS `hanging-punctuation: first` is progressive; otherwise adjust manually for hero lines.
- **Numerals:** Use tabular numerals for tables, timers, counters, and aligned figures (`font-variant-numeric: tabular-nums`); proportional old-style numerals can be more elegant in prose, if the font supports them.
- **Fractions, units, and math:** Use proper symbols (½ or `calc`), non-breaking spaces between numbers and units, and consistent decimal places.
- **Links in prose:** Underline is still the most reliable link affordance, even if colour also changes. Do not rely on colour alone. Avoid underlining only on hover (touch users lose the cue).
- **Emphasis:** Use one emphasis mechanism at a time. Bold and italic together, or italics plus colour plus underline, is shouting. Bold for strong emphasis; italic for titles, terms, and gentle stress. Never use faux bold or faux italic (synthesised by the browser) — load the real style or use a different font.
- **Optical alignment of icons:** A geometric "centre" does not always look centred. Symmetric icons may need optical shifting; icons should generally match the weight of adjacent text.
- **Text over images:** Never place text directly on a busy photo without a protected ground. Use a solid or gradient scrim, a colour field, or a crop with a quiet area. Check contrast in the worst region, not the average.

## 8. Typography as brand voice and art direction

Type is one of the fastest ways to shift a brand's perceived character. Four dials are useful when briefing yourself or a collaborator:

| Dial | One end | Other end | What changes in layout |
| --- | --- | --- | --- |
| **Warmth** | Cool, precise, technocratic | Warm, human, organic | Softer curves, humanist faces, rounder forms, more open spacing vs. tighter grid and sharper geometry. |
| **Era** | Traditional / historical | Contemporary / futuristic | Old-style serif, ornaments, small caps vs. neo-grotesque, mono, wide tracking, brutalist scale. |
| **Register** | Rational, quiet, institutional | Expressive, loud, editorial | Centred, symmetrical, small headings vs. oversized asymmetric type, mixed weights, slant, pattern. |
| **Density** | Sparse, gallery-like | Dense, broadsheet/technical | Huge margins and isolated statements vs. multi-column indexes, rules, metadata, compact tables. |

Strong identities usually pick **one loud dial and keep the others disciplined**. For example, a brand can be loud and expressive in its display headlines while remaining calm, readable, and conventional in its body and UI. If every dial is turned to maximum, nothing reads as intentional.

### Typography in the observed inspiration set

The computed styles of the listed inspiration sites show how varied the typographic choices are for digital brands:

- **MaxiBestOf** and **Siteinspire**, both curation products, use compact 24px H1s, weight 400, near-neutral sans (Diatype; Scto Grotesk A), and let content density do the talking. A small, calm heading can signal confidence and utility rather than weakness.
- **Details.so** sets its expressive statement at 50px in a distinctive serif-ish face with tight −1px tracking over a 17px body — one strong voice, no extra families.
- **Osmo** uses a single superfamily (Haffer VF/XH) and lets scale do the work: 78–104px display headings with roughly −0.05em tracking, against an 11px-ish micro-label system. Its boldness comes from proportion, not from many fonts.
- **Sphere** (featured on Details.so) pairs a high-contrast serif display line with clean sans navigation and body, black CTA, white field. The style signals "serious, intelligent, new" without generic tech blue.
- **Corridor** uses a sturdy serif (PT Serif) headline over a sans, warm paper and green fields, giving an AI-native benefits company the visual register of a trusted advisor.
- **Afternow** sets almost everything in Messina Sans and Messina Sans Mono (13–17px), with monospaced all-caps navigation. Its restraint is the point: a B2B agency that looks like a technical specification rather than a sales deck.
- **Smooothy** uses Geist + Geist Mono at a 14px base with 10–12px numeric readouts and 42px section headings — the typography mirrors the product's "instrument" metaphor.

The lesson is not "copy one of these." It is that **the same medium accommodates quiet archives, monumental editorial, technical instruments, and warm advisor brands** — and type is one of the clearest signals of which world you are in.

## 9. Implementation: loading and rendering type well

Typography craft includes how fonts arrive. Every font file is render-blocking or layout-shifting risk if handled carelessly.

- **Prefer WOFF2.** It is broadly supported, compressed, and the only format modern projects usually need. Avoid shipping TTF/EOT/WOFF alongside it unless you have a specific legacy requirement.
- **Use variable fonts when you need several weights.** Google Fonts' comparisons show a 2-weight palette dropping from 2 files/27KB to 1 file/17KB, and 4 variants across 2 axes dropping from 55KB to 17KB. A single variable file is somewhat larger than one static weight but smaller than the set, and it unlocks continuous weight/optical-size control.
- **Subset by script.** Google Fonts does this automatically for its CDN; self-hosted fonts should be subset to Latin/Cyrillic/Greek etc. as needed. Avoid loading entire CJK fonts if only a few characters are used; use unicode-range splitting or a dedicated service.
- **Limit families and files.** Two families, 2–4 files / roughly 150–250KB total before subsetting is a reasonable budget for a content site; every extra weight must justify itself. Display faces used only in a hero can be subset to the letters in the hero or swapped to a closer fallback.
- **`font-display`:** `swap` shows fallback text immediately but can cause a visible reflow when the font arrives; `optional` avoids layout shift by only using the web font if it arrives within ~100ms; `fallback` is a middle ground. For performance-first marketing pages, `optional` or `swap` with careful fallback metric matching are common. See web.dev's font guidance.
- **Match fallback metrics.** Use `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` on the fallback `@font-face`, or choose a fallback with similar x-height/width, to reduce CLS. Tools like Fontaine/capsize help compute these; even approximate matching beats Arial-vs-didone surprises.
- **Preload only critical fonts.** A `<link rel="preload" as="font" type="font/woff2" crossorigin href="...">` for the hero/body font can reduce late swap. Preloading every weight wastes bandwidth and hurts LCP.
- **Self-host when control matters.** Self-hosting avoids third-party DNS/connection cost, improves privacy, and lets you subset precisely; it requires you to keep files updated and honour licenses. Google Fonts CDN is convenient and fast but still a third-party request. Either way, confirm the license permits web embedding and self-hosting.
- **Use `font-optical-sizing: auto`** for fonts with an `opsz` axis (e.g. variable serifs), and `font-variation-settings` only when a standard property cannot reach an axis you need. Avoid overriding optical sizing arbitrarily.
- **Set language and OpenType features.** `<html lang="en">` (or the correct language) affects hyphenation, screen-reader pronunciation, and glyph selection. For tabular figures: `font-variant-numeric: tabular-nums;`. For true small caps, `font-variant-caps: small-caps;` or `all-small-caps` if supported by the font.
- **Relative units and zoom.** Use `rem`/`em` for type and spacing. Test at 200% text zoom and at 400% browser zoom (320px reflow). Layouts that break at zoom are typography failures.
- **Text spacing.** WCAG 1.4.12 requires no loss of content or functionality when line height is 1.5×, paragraph spacing 2×, letter spacing 0.12×, and word spacing 0.16× the font size. Do not set fixed-height text containers with hidden overflow.
- **Don't ship unedited text as a design.** Real headlines, real labels, real errors, real long words, real legal copy. Every typographic system looks good with 5-word headlines; it is proven by 40-word headings that wrap.

## 10. AI defaults and how to escape them

| Default | Why it happens | Better move |
| --- | --- | --- |
| Inter / Geist / system sans as the only face, unexamined | Highest-frequency training default; neutral enough to never be wrong. | If it fits, keep it but give it a distinctive partner, scale, or custom detail. Otherwise audition humanist, editorial, technical, or historical faces against the brief. |
| Tiny tracked-out uppercase label above every heading | A cheap way to add "design" without making a real editorial decision. | Use section labels only where they help scanning. Vary section entry points: a number, a rule, a pull quote, a full sentence. |
| Serif italic word dropped into a sans headline | Mimics editorial emphasis; now an overused 2025–2026 pattern. | If you use it, make it a deliberate brand rule (one emphasis per page, specific words only). Consider weight, scale, or colour instead. |
| Huge headline with weak, low-contrast paragraph under it | Drama without content. | Body text is the product. Give it 17–19px, 1.55 line-height, 60–70ch measure, and strong contrast. Let the headline earn its size. |
| Too many sizes (7+) and arbitrary weights | Each section solved in isolation. | Define 4–6 type roles as tokens; map every text element to a role. |
| Display face used for body or UI | Fewer font choices seemed simpler. | Use a text-optimised face (or optical-size axis) for reading; reserve display faces for display. |
| Line-height below 1.4 for body, or tight tracking on paragraphs | Micro-typography settings naively applied to everything. | Body: 1.45–1.65; tracking 0. Display: 0.9–1.1; tracking −0.01 to −0.04em. |
| Fake bold/italic, or 7 weights of one family with no hierarchy plan | Loading all weights feels thorough. | Pick 2–4 real styles; use size, space, and colour for hierarchy first. |
| Gradient text, decorative underlines under key words, text inside busy imagery | Adding "visual interest" at the wrong layer. | Fix composition and typography first; protect text with grounds and contrast. |

## 11. Typography exercises

1. **Alphabet test.** For three candidate body faces, set the same 80-character sentence at 17px. Measure characters per line. Compare line-height 1.45 vs 1.6. Note which one you can read fastest without squinting.
2. **Scale exercise.** Build a 5-step type scale from a 17px base using ratios 1.2, 1.333, and 1.5. Set the same hero and section in each. Which ratio matches the tone? Write one sentence linking ratio to voice.
3. **One-family challenge.** Design a page header using only one variable family (weight + width/slant if available) and see how much hierarchy you can create before adding a second face.
4. **Line-break study.** Take a 9-word headline. Write five line-break variations (1–3 lines) and choose the one with the strongest reading rhythm and most meaningful emphasis. Compare at mobile width.
5. **Fallback audit.** Load a page with webfonts blocked. If the fallback layout makes you wince, your design is dependent on the font's exact metrics rather than a robust typographic system.
6. **Read it aloud.** Edit copy for rhythm, sentence length, and clarity before touching another style. Typography begins in editing.

## 12. Typography checklist

- [ ] Body face and size chosen for reading first; body is ≥16px, line-height ~1.45–1.65, measure ~45–75ch.
- [ ] At most two families (three only with a clear utility role); every weight/file earns its bytes.
- [ ] Type scale has 4–6+ roles derived from a chosen ratio and documented as tokens.
- [ ] Display sizes have custom line-height and tracking; hero line breaks were composed, not left to chance.
- [ ] Headings are descriptive, logically ordered (`h1` → `h2` → `h3`), and not styled by skipping levels.
- [ ] One emphasis mechanism at a time; true italics/bold loaded; no faux styles.
- [ ] It holds with real copy, longest headline, longest word, error messages, table figures, and localized names.
- [ ] Text over images uses a protected ground and passes contrast in the worst region.
- [ ] Loading strategy decided: WOFF2, subset, `font-display`, preload critical only, fallback metrics considered.
- [ ] Zoom 200%, text-spacing overrides, 320px reflow, and dark mode all remain readable.
- [ ] No font size below 12px for meaningful labels; no critical text in light weights or low-contrast gray.
- [ ] Overall type has a voice you can describe in three adjectives and connect to the brief.

---

### Sources and further study for this chapter

- Google Fonts Knowledge: [How type influences readability](https://fonts.google.com/knowledge/readability_and_accessibility/how_type_influences_readability); [Choosing a suitable line height](https://fonts.google.com/knowledge/using_type/choosing_a_suitable_line_height); [Understanding measure/line length](https://fonts.google.com/knowledge/using_type/understanding_measure_line_length); [Introducing accessibility in typography](https://fonts.google.com/knowledge/readability_and_accessibility/introducing_accessibility_in_typography); [A checklist for choosing type](https://fonts.google.com/knowledge/choosing_type/a_checklist_for_choosing_type); [Pairing typefaces](https://fonts.google.com/knowledge/choosing_type/pairing_typefaces); [Pairing typefaces using the font matrix](https://fonts.google.com/knowledge/choosing_type/pairing_typefaces_based_on_their_construction_using_the_font_matrix); [Exploring weights and grades](https://fonts.google.com/knowledge/choosing_type/exploring_typefaces_with_multiple_weights_or_grades); [Choosing typefaces that have optical sizes](https://fonts.google.com/knowledge/choosing_type/choosing_typefaces_that_have_optical_sizes); [Loading variable fonts on the web](https://fonts.google.com/knowledge/using_type/loading_variable_fonts_on_the_web).
- Matthew Butterick, [*Practical Typography* — Summary of key rules](https://practicaltypography.com/summary-of-key-rules.html), [line length](https://practicaltypography.com/line-length.html), [maxims of page layout](https://practicaltypography.com/maxims-of-page-layout.html), [responsive web design](https://practicaltypography.com/responsive-web-design.html).
- Robert Bringhurst, *The Elements of Typographic Style* (measure and typographic craft).
- Jason Santa Maria, *On Web Typography* (distinction and harmony, via Google Fonts).
- Apple HIG: [Typography](https://developer.apple.com/design/human-interface-guidelines/foundations/typography) (platform default/minimum sizes, dynamic type, few typefaces).
- Material Design 3: [Typography](https://m3.material.io/styles/typography), [Applying type](https://m3.material.io/styles/typography/applying-type), [Type scale roles](https://m3.material.io/styles/typography/overview).
- web.dev: [Best practices for fonts](https://web.dev/articles/font-best-practices); [Reduce web font size](https://web.dev/articles/reduce-webfont-size); [Optimize web fonts](https://web.dev/learn/performance/optimize-web-fonts).
- Modular scale references: [modularscale-sass ratios](https://github.com/modularscale/modularscale-sass); [typescale.org](https://typescale.org/); Material's type token table (via Android Developers).
- WCAG 2.2: [Text Spacing (1.4.12)](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html), [Resize Text (1.4.4)](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [Reflow (1.4.10)](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).
