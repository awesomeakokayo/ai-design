# 03 · Colour: Light, Meaning, and Contrast

> **The short version.** Colour is relative — a colour is changed by what sits next to it — and it is never only decorative. It carries hierarchy, meaning, state, brand, and access. Build a small palette of clear roles, tune it in a perceptual space such as OKLCH, test it in context (not on isolated swatches), and make contrast a non-negotiable constraint. One committed colour idea, carried through with discipline, will beat six tasteful accent colours every time.

## 1. First principle: colour is relational

Josef Albers opened *Interaction of Color* by arguing that "in visual perception a color is almost never seen as it really is — as it physically is. This fact makes color the most relative medium in art." His exercises — making one colour look like two, making two colours look alike — demonstrate that what we perceive is not the pigment value but the **interaction** between a colour and its neighbours. A mid-grey looks darker on white and lighter on black. A warm red makes its neighbours look cooler; a saturated field makes a muted accent look washed out.

This has immediate practical consequences:

- **Test colours in composition.** A brand palette that looks harmonious as five isolated swatches can fall apart when a light blue sits on mid-grey, or a bright accent is used as body text on cream.
- **Design relationships, not swatches.** Decide what each colour must *do*: separate a surface, signal a link, mark an error, carry the brand, recede. Then pick values that perform that role in context.
- **Simultaneous contrast is always active.** Two mid-tone colours with similar lightness but different hue will vibrate or lose their boundary. A pale yellow highlight on white can disappear even though the hue is strong.
- **Check value first.** Squinting or converting to greyscale reveals the underlying light/dark structure. If a design relies on hue to separate things of equal value, it will fail in greyscale, for colour-blind users, and in poor viewing conditions.

Johannes Itten's seven colour contrasts provide a useful checklist for deliberately creating or avoiding separation:

1. **Hue contrast** — pure different hues (yellow / red / blue).
2. **Light–dark contrast** — different values; the strongest and most reliable separator.
3. **Cold–warm contrast** — relative temperature; warm generally advances, cool recedes, but this is context-dependent.
4. **Complementary contrast** — near-opposite hues; maximum vibrancy when adjacent, neutral when mixed.
5. **Simultaneous contrast** — the perceived shift caused by neighbouring colours; a grey looks warm beside blue and cool beside orange.
6. **Saturation contrast** — vivid against muted; a saturated accent stands out against a desaturated field.
7. **Extension (proportion) contrast** — relative area. A small strong colour can balance a large quiet one; a large loud field can overwhelm everything.

## 2. Colour models: what to use when

| Model | What it is | Strengths | Limitations | Use for |
| --- | --- | --- | --- | --- |
| **sRGB / HEX** | The default web colour space, 0–255 per channel or 6-digit hex. | Universal, simple, familiar. | Not perceptually uniform; same "lightness" in HSL ≠ same perceived lightness; gamut limited. | Final fallbacks, legacy systems, simple tokens. |
| **HSL / HSV** | Hue, saturation, lightness/value as a cylinder/cone. | Easy to manipulate hue in code; intuitive "make it lighter." | Perceptual lying: pure yellow at 50% HSL lightness is far brighter than pure blue at 50%; naive HSL ramps shift hue and look muddy. | Quick experiments only; avoid for serious ramp generation. |
| **OKLab / OKLCH** | Perceptual colour space published by Björn Ottosson (2020), adopted in CSS Color 4. OKLCH = Lightness (0–1), Chroma (0–~0.4), Hue (0–360°). | Lightness steps look roughly equal; hue stays steadier when lightening/darkening/saturating; easier to build balanced ramps and dark modes. | Not a "set and forget" guarantee — wide-gamut chroma values must be clipped to sRGB or P3; maximum chroma depends on hue and lightness. | Palette generation, ramps, theme mapping, CSS `oklch()` tokens. |
| **Display P3** | Wider-gamut RGB space used by modern displays; CSS `color(display-p3 ...)`. | More vivid saturated colours on capable screens. | Not all displays show P3; colours clip or shift on sRGB screens. Need fallback/token strategy. | Brand accents where vividness matters; test fallback. |
| **Print / CMYK / Pantone** | Subtractive ink / spot colour systems. | Accurate control for physical brand applications. | Many vivid screen colours are unreproducible; paper and finish change appearance. | Packaging, print collateral, environmental graphics. |

CSS `oklch()` is now supported in all major browser engines, and the Design Tokens Community Group's 2025.10 stable specification supports modern colour spaces including OKLCH and Display P3. Use OKLCH for design reasoning and token authoring; ensure a sensible fallback if your audience includes older browsers (a plain sRGB hex fallback alongside or via `@supports`).

### Why HSL ramps betray you

A naive blue ramp made by keeping HSL hue fixed and moving lightness 90→10 often turns purple/grey in the middle, looks too dark at 60%, and produces inconsistent contrast jumps. In OKLCH you can hold hue steady, gently reduce chroma near the ends, and get a ramp whose steps feel evenly spaced to the eye. Even in OKLCH, chroma may need reduction as lightness approaches 0 or 1 to stay in gamut; pure blue at high lightness becomes pastel/desaturated.

### A practical ramp recipe

For each hue family (neutral, brand primary, accent, success, warning, danger):

1. Choose a hue angle (e.g. cobalt ≈ 264° in OKLCH, depending on the exact blue; verify visually).
2. Choose a chroma ceiling appropriate to the role: loud accent can go 0.20–0.30, surface tints 0.02–0.06, neutrals 0.005–0.02 (a tiny brand-tinted neutral often feels more cohesive than pure grey).
3. Generate steps by lightness: roughly 0.98, 0.94, 0.86, 0.74, 0.62, 0.50, 0.40, 0.30, 0.22, 0.14, 0.09. Don't treat these as universal; adjust for hue.
4. Reduce chroma smoothly toward the very light and very dark ends.
5. Check contrast for each actual pairing (foreground/background), not just ramp steps.
6. Name primitives (`cobalt-600`) separately from semantic roles (`action-primary-bg`).

## 3. Building a palette with intent

### Start with a colour idea, not "blue = trust"

Generic colour psychology lists ("blue = trust, green = nature, red = urgency") are weak design tools. They produce the same blue every fintech, the same green every wellness brand, and the same red every food delivery app. Colour meaning is **contextual and cultural**: it depends on category conventions, the specific hue/value/saturation, accompanying type and imagery, and the audience's associations.

Start with a concrete colour idea tied to the brief:

- **Material or place:** the particular ochre of a building, the sodium glow of streetlights, the ink of a receipt, the green of a hospital corridor, the blue of an airline tail.
- **Emotional temperature:** quiet warmth, clinical precision, midday clarity, dusk intimacy, playful acidity, ceremonial depth.
- **Category stance:** align with the category's trust codes (e.g. financial calm) or deliberately break from them (a benefit company in grass green and paper, not corporate blue).
- **Proportion:** decide the dominant field, the ink, and the signal. A palette is a hierarchy of areas before it is a list of swatches.

Write a **colour story** in one or two sentences. Example:

> "Warm paper and dense black ink, with one cobalt field that behaves like a printed stamp and one vermilion signal reserved for the primary action. Neutrals are slightly warm; status colours are present but never compete with cobalt."

This is a decision. It tells you when to say no.

### Typical palette sizes and roles

A working brand/UI palette usually has:

- **Neutral family:** 6–10 steps (paper/surface through ink), often subtly tinted toward the brand hue.
- **Brand primary:** 1 core hue with 5–8 tints/shades (cobalt family).
- **Accent / signal:** 1 hue used sparingly for emphasis/primary action (vermilion, lime, etc.).
- **Functional status:** success, warning, danger, info — each with foreground and background treatment. These are UI utilities, not brand playthings; they must be distinguishable and accessible.
- **Optional secondary brand hue** for illustration/data/campaigns, never equal-weight to the primary by default.

Guidelines for the guideline: core brand colours 5–8 (including neutrals), plus shades/tints. A palette with 15+ equally important brand colours is usually a sign of indecision.

### Dominance ratios

The old 60-30-10 heuristic (60% dominant, 30% secondary, 10% accent) is crude but useful as a starting sanity check, not a law:

- A calm editorial/utility brand might be 80% paper, 15% ink, 5% accent, with a bold colour field used only on hero/section moments.
- A confident consumer brand might invert it: 70% saturated brand colour field, 20% paper, 10% ink.
- A dark technical product might be 85% dark neutrals, 10% muted surfaces/type, 5% luminous accent.

Proportion creates hierarchy. If every colour gets a big area, no colour reads as an event.

### Palette construction table

| Role | What it does | Typical value strategy | Test |
| --- | --- | --- | --- |
| **Canvas** | The base surface of pages/screens. | Light: L ≈ 0.95–0.985, low chroma. Dark: L ≈ 0.10–0.16, tinted. | Does it feel like the brand's world, not default `#fff` or `#000`? |
| **Surface raised/contained** | Panels, cards, overlays. | Slightly lighter/darker or tinted; avoid stacking shadows. | Is the boundary clear without heavy borders? |
| **Ink primary** | Main text, logo. | Light: L ≈ 0.12–0.22 (not necessarily pure black). Dark: L ≈ 0.92–0.97. | Contrast ≥ 4.5:1 on all surfaces it appears on (normally much higher). |
| **Ink secondary/muted** | Supporting copy, captions. | L ≈ 0.40–0.50 on light (rough); verify. On dark, L ≈ 0.72–0.82. | Still ≥ 4.5:1 for normal text; 3:1 only for large text. Don't use opacity blindly. |
| **Primary/brand** | Identity fields, active states, links, primary buttons. | One or two strong steps plus light/dark containers. | Contrast of text on brand (e.g. white on cobalt) ≥ 4.5:1; focus ring visible. |
| **Accent/signal** | Primary action or emphasis, used sparingly. | High chroma, distinct hue from primary. | Does it remain special? Is its text contrast sufficient? |
| **Border/rule** | Structure and grouping. | Subtle borders for grouping, stronger for focus/inputs. | Non-text contrast ≥ 3:1 where required (inputs, controls, meaningful graphics). |
| **Status** | Success/warning/danger/info. | Conventional hues adjusted to palette temperature. | Distinguishable in greyscale; never colour alone; consistent meaning. |
| **Focus** | Keyboard focus indicator. | High-contrast ring, often two-colour halo. | ≥ 3:1 between focused and unfocused states; visible on every background. |

> **Field rule.** Use semantic tokens in code: `--canvas`, `--ink`, `--ink-muted`, `--surface`, `--border`, `--action-bg`, `--action-ink`, `--focus-ring`, `--danger-bg`, `--danger-ink`. Never scatter raw hex values through components. Chapter 09 shows the token architecture.

## 4. Contrast, readability, and accessibility

### WCAG 2.2: the conformance baseline

WCAG 2.2 is the current W3C Recommendation at the time of writing and the baseline used by legal and procurement practice. The key colour criteria:

| Criterion | Level | Requirement | Practical notes |
| --- | --- | --- | --- |
| **1.4.3 Contrast (Minimum)** | AA | Text & images of text: **4.5:1** against background; large text **3:1**. | Large text = 18pt (24px) regular or 14pt (≈18.66px) bold, or larger. Incidental/decorative text, inactive controls, and logotypes are excepted. Placeholder text is still text; don't use low-contrast grey. |
| **1.4.11 Non-text Contrast** | AA | UI components' visual states and meaningful graphical objects: **3:1** against adjacent colours. | Input borders, toggle tracks, icons that convey meaning, chart series boundaries, focus indicators. Inactive controls are excepted. |
| **1.4.1 Use of Color** | A | Colour is not the only way to convey information. | Pair status colours with labels/icons; underline links in prose; use shape/pattern in charts. |
| **1.4.4 Resize Text** | AA | Text resizes up to 200% without loss of content or function. | Avoid text in images and fixed-height text boxes. |
| **1.4.10 Reflow** | AA | At 320px equivalent width, no horizontal scrolling for vertical content. | Test 400% zoom on desktop; tables/maps excepted. |
| **1.4.12 Text Spacing** | AA | Content survives increased line/letter/word/paragraph spacing. | Use relative line heights, avoid clipping containers. |
| **2.4.7 Focus Visible** | AA | Keyboard focus indicator is visible. | Never `outline: none` without a clearly stronger replacement. |
| **2.4.11 Focus Not Obscured** | AA (new in 2.2) | Focused control is not entirely hidden by author-created overlays/sticky headers. | Test tabbing through sticky nav and bottom banners. |

**Computing WCAG contrast ratio.** For sRGB colours, relative luminance uses linearised channels: `c = channel/255`, then `c ≤ 0.03928 ? c/12.92 : ((c+0.055)/1.055)^2.4`; `L = 0.2126 R + 0.7152 G + 0.0722 B`; contrast ratio = `(L_lighter + 0.05) / (L_darker + 0.05)`. The ratio is symmetric (1:1 to 21:1). For translucent colours, composite against the actual background first, then measure; do not measure foreground alpha separately.

**Common traps:**

- **Muted grey subtext** that looks elegant on a bright designer monitor but fails 4.5:1. Start by darkening ink-muted until it passes; refine hue/temperature rather than lightness.
- **Text on photography/gradients**: measure the worst area behind the text, not the average. Add a scrim/field if needed.
- **Text on brand colour fields**: white on cobalt may pass while white on lime or orange fails disastrously. Check each pairing; choose ink-on-accent where necessary.
- **Ghost buttons / disabled states**: inactive controls are exempt, but if it is still interactive or essential to understanding, it needs contrast. Don't make placeholder text look disabled.
- **Focus rings**: a thin 1px grey ring on a light background rarely reaches 3:1. Use a 2px visible ring with offset and/or a two-tone ring that works on light and dark surfaces.

### APCA: a perceptual second opinion

The **Accessible Perceptual Contrast Algorithm (APCA)** is a candidate method (developed by Andrew Somers / Myndex, associated with WCAG 3 exploration) that models perceived contrast using font size and weight, rather than a simple ratio. As of the 2026 WCAG 3 draft, the contrast algorithm is still undecided, so **do not claim APCA conformance instead of WCAG 2.2**. Use it as a second opinion, especially for large display type on dark fields, where WCAG's ratio can be misleading.

APCA's commonly cited use-case levels:

- **Lc 90** — preferred for fluent/body text (reference: 14px weight 400 or larger; thin/small combinations need more).
- **Lc 75** — minimum for body/column text (reference: 18px/400, 16px/500, 14px/700).
- **Lc 60** — minimum for non-body content text that should still be read (reference: 24px/400, 21px/500, 18px/600, 16px/700).
- Large display text can need less; very large bold light-on-dark text can have too *much* contrast (halation/glare) — Lc 90 is suggested as a maximum for very large bold fonts and large colour areas.

Practical approach: **meet WCAG 2.2 AA as the hard floor; check APCA for large display/hero text and dark UI; then look at it with your own eyes on real screens.**

### Colour vision deficiency and grayscale

About **8% of men and 0.4–0.5% of women** of Northern European ancestry have some form of red–green colour vision deficiency (the common form); the NIH summarises it as roughly 1 in 12 men. Red–green confusion is the most common; blue–yellow and total colour blindness are rare. Other users experience acquired colour-vision changes with age, cataracts, or medication.

Design accordingly:

- **Never use hue as the only differentiator.** Statuses need text/icon/shape; links in paragraphs need underline; chart series need direct labels or patterns; selected states need more than a slight hue change.
- **Test in greyscale.** If the hierarchy collapses, add value contrast.
- **Simulate protanopia and deuteranopia** (browser devtools, Stark, Figma plugins, Colour Blindness Simulator). Check that brand colours and data viz remain distinguishable.
- **Red and green on dark backgrounds** are especially treacherous; use lightness differences and iconography.

## 5. Dark mode is a separate design, not an inversion

Simply swapping `#fff` and `#000` produces harsh contrast, halation, broken brand colours, and illegible images. A proper dark theme is built with the same care as the light theme:

- **Avoid pure black and pure white for large reading surfaces.** A dark canvas around L 0.10–0.16 with a slight hue tint (e.g. `oklch(0.14 0.02 260)`) and ink around L 0.90–0.95 feels calmer and reduces glare. Pure white text on pure black can bloom, especially for light-on-dark readers with astigmatism.
- **Elevation goes lighter, not more shadowed.** In dark UI, raised surfaces are generally lighter than the base surface, with subtle tint/border; shadows are less visible.
- **Reduce chroma of accents** where necessary. Saturated colours on dark backgrounds appear more luminous; a cobalt good on paper may vibrate on near-black.
- **Recalibrate status colours** — success greens, danger reds, warning ambers — against the dark surfaces; don't reuse light-theme values.
- **Dim imagery and handle transparent assets.** Photos with bright white backgrounds glare; logos and illustrations need dark variants. Use `filter` sparingly or supply proper assets.
- **Keep contrast**: secondary text still needs 4.5:1, borders/inputs 3:1. Dark mode is not an excuse for low-contrast grey-on-black aesthetics.
- **Respect the system and the user.** Support `prefers-color-scheme` and/or an explicit, persisted toggle with `color-scheme: light dark`; make the toggle's state accessible. Apple HIG notes colours should work in light, dark, and increased-contrast contexts; test all three.

## 6. Colour meaning and culture

Colour meanings are learned, overlapping, and context-dependent. A few widely encountered associations (not universals):

- **Red:** danger/error/stop in many interface contexts; luck, celebration, and prosperity in Chinese cultures; passion/love in many Western contexts; also associated with debt ("in the red").
- **Green:** nature, health, sustainability, success/go in many UI contexts; in some cultures/contexts sacred or associated with luck; can mean "new" or "inexperienced."
- **Blue:** trust, calm, reliability, corporate technology; can also signal sadness, coldness, or authority depending on value and context.
- **Yellow:** caution/attention, optimism, youth, warmth; in some contexts royalty or sacredness; low contrast on white is a practical hazard.
- **White:** purity, cleanliness, minimalism in many Western contexts; mourning in parts of East Asia; paper/blank space in design.
- **Black:** luxury, authority, sophistication, mourning, formality; can feel heavy or oppressive in large fields.

Rules of thumb:

- Research the actual audience and category rather than trusting a single chart.
- When working across cultures, avoid relying on a single colour for a crucial meaning; use words and symbols.
- Interrogate your own first instinct: "Is this colour specific to this brand's world, or is it a generic category reflex?"
- Status colours should be conventional *within the product's context* (red for destructive/error is widely learned, but still pair with text/icon) unless the domain has strong different conventions (finance in some East Asian markets historically uses red for gains and green for losses).

## 7. Colour in data visualization

Colour in charts is a **coding system**, not decoration. Start with the question the chart answers, then choose encodings:

- **Categorical (identity):** distinct qualitative hues for unordered groups. Keep categories to about 5–7 plus "Other"; never rely on 12 similar pastels. Use a palette checked for colour-vision deficiency, and direct labels at the line/bar ends so colour isn't the only cue.
- **Sequential (magnitude):** one hue (or multi-hue like Viridis) progressing monotonically in lightness from low to high. Ensure the lightest steps remain visible on the chart background.
- **Diverging (polarity around a meaningful midpoint):** two hues with a neutral center (e.g. loss ← zero → gain). Make the midpoint meaningful (zero, target, average), not arbitrary.
- **Highlight vs. context:** grey out everything except the series or data point that carries the insight. One accent colour on a quiet categorical background often beats a full rainbow.
- **Consistency:** semantic colours should mean the same thing across the product (the same series/tier/status keeps its colour across charts). Define chart tokens.
- **Never** use colour alone for meaning; include labels, annotation, direct values, patterns, or shapes.
- Avoid 3D pie charts, unnecessary gridlines, and color-by-category when the real comparison is magnitude.
- Test charts on the actual background, in greyscale, and under CVD simulation. Print charts if relevant.

## 8. A disciplined palette workflow

1. **Write the colour story.** One or two sentences connecting palette to brief, audience, and brand idea.
2. **Choose 2–4 anchor colours** by eye in a tool or code, then translate to OKLCH. Inspect them together in large fields and small accents. Iterate hue/chroma/lightness in context.
3. **Build ramps** for anchors and neutrals. Keep hue stable; adjust chroma gently at ends; verify in-gamut.
4. **Assign roles and tokens** (canvas, surface, ink, ink-muted, brand, accent, status, border, focus). Map light and dark themes separately.
5. **Verify contrast programmatically** for every text/background and UI/background pairing that will actually ship. Do not trust a single swatch pair.
6. **Apply in real compositions**: hero, body, form error, table stripe, disabled button, chart, modal overlay, dark mode. Adjust chroma/temperature as the context demands.
7. **Test constraints:** greyscale, protan/deutan simulation, high-contrast mode, bright sunlight (phone), low-quality screen, print approximation if relevant.
8. **Document** what each colour means and where it may be used. Remove unused colours; every extra swatch is a future inconsistency.

## 9. AI defaults and anti-patterns

| Default / anti-pattern | Why it fails | Better move |
| --- | --- | --- |
| Unmodified indigo-to-violet gradient | Training-data default; signals "generic tech" before content loads. | Choose a colour stance from the brand story; if blue/purple is right, pick specific hue/value/proportion and pair it with an ownable accent or material. |
| Gradient text on headlines | Adds visual noise; often fails contrast; makes type look like a template. | Use solid ink; create drama through scale, space, and composition. |
| Low-contrast grey body text ("#999 on #fff") | Fails WCAG; hard to read in sunlight; looks "sleek" only on a studio monitor. | Use a real ink-muted token that passes 4.5:1. |
| Many muted mid-tone colours at equal weight | No hierarchy; everything recedes or competes. | Commit to a dominant field + ink + one signal; keep secondary colours subordinate. |
| Neon accent on pure black for everything | The "AI dark mode" costume; causes halation and fatigue; brand becomes a palette costume. | If dark, design material via layered surfaces and calibrated ink; use accent as an event, not a wash. |
| Semantic colours applied without labels/icons | Inaccessible; easily confused; inconsistent across themes. | Build status components with text + icon + colour; define tokens. |
| Copying a palette from a trend site | The result belongs to that site, not your brief. | Extract the *relationship* (e.g. warm paper, dark ink, single saturated field) and rebuild from your own strategy. |
| Forgetting hover/focus/disabled/dark variants | Components break outside the hero. | Design every state in both themes and check contrast. |

## 10. Colour exercises

1. **Albers test.** Pick one mid-tone colour. Place it on white, black, cobalt, and lime. Write down how its value, temperature, and apparent saturation change. Adjust one role to exploit or neutralise the effect.
2. **One-colour brand.** Build a full landing page palette using only one chromatic hue plus neutrals and tints/shades. Solve hierarchy without a second accent. Then add one accent and note what it buys you.
3. **Gradient autopsy.** Find a hero gradient you find generic. Rebuild the same emotional goal ("calm", "energy", "premium") using a flat field, one accent, and a textured/distinctive element. Compare.
4. **Contrast sweep.** List every foreground/background pair in a real project. Calculate WCAG ratios; mark those that pass 4.5:1 / 3:1. Fix every fail by changing value/temperature, not by shrinking the text.
5. **Dark-mode translation.** Take a light UI palette and build a dark theme from scratch in OKLCH, selecting new L/C values per role. Check large text with APCA and WCAG.
6. **Chart palette.** Recolour a multi-series chart using one highlight colour and a muted context palette with direct labels. Test greyscale and CVD simulation.

## 11. Colour checklist

- [ ] Colour story written: dominant field, ink, accent, temperature, meaning.
- [ ] Palette is small, role-based, and named by semantics in code.
- [ ] Every normal-text pairing ≥ 4.5:1; large text ≥ 3:1; UI components/graphics ≥ 3:1 (WCAG 2.2).
- [ ] Large/hero text checked with APCA as a second opinion; no excessive glare on dark.
- [ ] Information never relies on colour alone; tested greyscale + protan/deutan simulation.
- [ ] Status colours are consistent and paired with text/icon.
- [ ] Focus ring visible (≥ 3:1) on every surface; inputs/borders distinguishable.
- [ ] Dark mode is designed separately (surfaces, accent chroma, status, images, pure black/white avoided).
- [ ] Colour over imagery has a protected ground checked at worst-case region.
- [ ] Charts use semantic, accessible encodings with direct labels and restrained palettes.
- [ ] Palette documented with usage rules; unused colours removed.

---

### Sources and further study for this chapter

- Josef Albers, [*Interaction of Color*](https://www.albersfoundation.org/alberses/teaching/interaction-of-color); [Yale University Press edition](https://yalebooks.yale.edu/book/9780300179354/interaction-of-color/); [Yale News overview](https://news.yale.edu/2023/02/17/book-color-never-fades).
- Johannes Itten's seven colour contrasts: [Getty Research Institute, Bauhaus colour](https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/form_color/color); [Itten's seven colour contrasts — review, JAIC](https://www.aic-publishing.org/ojs/index.php/JAIC/article/download/287/274/548).
- Björn Ottosson, [A perceptual color space for image processing (OKLab)](https://bottosson.github.io/posts/oklab) (2020); CSS Color 4, [OKLab/OKLCH](https://www.w3.org/TR/css-color-4/#ok-lab); [MDN `oklch()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch).
- Design Tokens Community Group, [Color Module 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-color-20251028); [Design Tokens Format Module 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028).
- W3C, [WCAG 2.2](https://www.w3.org/TR/wcag22); [Understanding Contrast (Minimum) 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html); [Understanding Non-text Contrast 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html); [Understanding Use of Color 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).
- APCA: [APCA in a Nutshell](https://git.apcacontrast.com/documentation/APCA_in_a_Nutshell); [APCA Contrast Calculator](https://apcacontrast.com/); W3C [WCAG 3.0 Working Draft](https://www.w3.org/TR/wcag3) (algorithm undecided in the 2026 draft).
- Colour vision deficiency prevalence: [National Eye Institute](https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness/types-color-vision-deficiency); [Webvision/NCBI Table 1](https://www.ncbi.nlm.nih.gov/books/NBK11538/table/ch28kallcolor.T1).
- Apple HIG: [Color](https://developer.apple.com/design/human-interface-guidelines/color); [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility); [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode).
- Material Design 3: [Color system](https://m3.material.io/styles/color/system/overview); [Color roles](https://m3.material.io/styles/color/roles); [Choosing a colour scheme](https://m3.material.io/styles/color/choosing-a-scheme).
