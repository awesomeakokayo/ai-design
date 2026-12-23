# 10 · Web Craft: Where the Design Actually Ships

> **The short version.** A design does not exist until it renders correctly in a real browser, for a real person, on a real connection. Start with semantic HTML, layer CSS driven by tokens, add only the JavaScript you need, and treat accessibility and performance as design materials. Aim for WCAG 2.2 AA, Core Web Vitals "good" (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at the 75th percentile), reflow at 320px, and a layout that still makes sense with fonts blocked, images broken, JS off, motion reduced, and text zoomed.

## 1. The web is its own medium

A Figma frame has no scroll, no keyboard, no network, no zoom, no localization, no dark-mode user, no slow CPU. The web has all of them. Respecting the medium means:

- **Semantic structure first.** HTML is the API for browsers, assistive tech, search engines, and future maintainers.
- **CSS does the layout and theming.** Use modern layout (Grid, Flexbox, container queries, `clamp()`, logical properties) instead of pixel-perfect absolute positioning.
- **JavaScript is progressive enhancement.** Core content, navigation, and forms should work before JS; enhancements (rich animation, command palette, live filtering) layer on top.
- **Performance is a design constraint from the first line.** Fonts, images, scripts, and third-party tags are design decisions with user-visible cost.
- **Accessibility is correctness.** Keyboard, focus, names, roles, states, contrast, motion, and zoom are part of the build, not a later audit.

## 2. Semantic HTML: the foundation

### Document structure

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ridge — Home energy, made clear</title>
  <meta name="description" content="Ridge reads your existing meter and turns your bill into a plain-English plan for using less energy.">
  <link rel="canonical" href="https://example.com/">
  <meta property="og:title" content="Ridge — Home energy, made clear">
  <meta property="og:description" content="…">
  <meta property="og:image" content="https://example.com/og/ridge.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="theme-color" content="#f4f1e8">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <a class="brand" href="/" aria-label="Ridge home">…</a>
    <nav aria-label="Primary">…</nav>
  </header>
  <main id="main" tabindex="-1">
    <h1>Your home uses less. You barely notice.</h1>
    …
  </main>
  <footer>…</footer>
  <script type="module" src="/app.js"></script>
</body>
</html>
```

Rules:

- **One `<main>` per page**; skip link targets it (`tabindex="-1"` ensures focus can move there).
- **One `<h1>` per page**, then a logical `<h2>`/`<h3>` order with no skipped levels. Headings describe sections; don't pick heading tags for their size. Use CSS classes/roles for visual styles.
- **Landmarks:** `<header>`, `<nav aria-label="Primary">`, `<main>`, `<footer>`, `<aside>`, `<section aria-labelledby="…">` where it helps. Multiple `<nav>` elements need distinct labels.
- **Links vs buttons:** `<a href>` for navigation; `<button type="button">` for actions. A link without `href` is not a link; a `<div onclick>` is neither.
- **Forms:** every control has a `<label for="id">` or wrapping label; use `<fieldset>`/`<legend>` for groups (radios, checkboxes, address, date); use `name`, `autocomplete`, `type`, `inputmode`; `required` plus visible "optional/required" info; errors via `aria-describedby` and `aria-invalid="true"`.
- **Images:** `<img src alt width height>`; `alt=""` for purely decorative; meaningful alt describes content/purpose, not appearance. Use `<figure>`/`<figcaption>` for captioned media. Avoid inline SVG without `aria-hidden="true"` (decorative) or `role="img"` + `<title>` (meaningful).
- **Lists:** `<ul>/<ol>/<dl>` for lists; screen readers announce item counts. Don't use lists purely for layout unless semantically a list.
- **Tables:** real `<table>` with `<caption>`, `<thead>`, `<th scope="col|row">` for data; not for layout. On mobile, make wide tables horizontally scrollable in a labelled region (`tabindex="0"`, `role="region"`, `aria-label`), not clipped.
- **Native elements first:** `<details>/<summary>`, `<dialog>`, `<button>`, `<input type="checkbox">`, `<progress>`, `<meter>` give keyboard and semantics free. Enhance them; don't rebuild them worse.
- **Language:** `<html lang="en">`; wrap foreign-language inline text in `lang="…"`; set `dir="rtl"` for RTL languages and use logical CSS properties (`margin-inline-start`, `padding-block`, `inset-inline`).

## 3. CSS architecture

### Tokens, layers, and names

Use CSS custom properties for every design decision (see Chapter 09). Organise styles with cascade layers so resets and utilities don't fight components:

```css
@layer reset, tokens, base, layout, components, utilities, overrides;

@layer reset {
  *, *::before, *::after { box-sizing: border-box; }
  * { margin: 0; }
  html { -webkit-text-size-adjust: 100%; }
  img, picture, video, canvas, svg { display: block; max-width: 100%; height: auto; }
  input, button, textarea, select { font: inherit; color: inherit; }
  button { background: none; border: 0; }
  p, h1, h2, h3, h4, li, dt, dd { overflow-wrap: break-word; }
}

@layer base {
  html { color-scheme: light; scroll-behavior: smooth; }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
  body {
    background: var(--canvas);
    color: var(--ink-primary);
    font-family: var(--font-text);
    font-size: var(--text-body);
    line-height: var(--leading-body);
    -webkit-font-smoothing: antialiased; /* optional; test on your font */
  }
  h1, h2, h3, h4 { font-family: var(--font-display); text-wrap: balance; }
  p { text-wrap: pretty; }
  a { color: var(--action-text); text-underline-offset: 0.16em; text-decoration-thickness: 0.08em; }
  :focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 3px; border-radius: 2px; }
  ::selection { background: var(--selection-bg); color: var(--selection-ink); }
}

@layer components {
  .btn { /* component styles, tokens only */ }
  .btn:hover { background: var(--action-bg-hover); }
  .btn:active { transform: translateY(1px); }
  .btn:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 3px; }
  .btn[disabled], .btn[aria-disabled="true"] { opacity: var(--opacity-disabled); cursor: not-allowed; }
}

@layer utilities {
  .visually-hidden {
    position: absolute !important; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
  }
}
```

**Naming approaches:** BEM (`.card__title--compact`), utility-first (Tailwind et al.), or CSS Modules — any can produce excellent work. What matters: consistent convention, tokens instead of magic values, no specificity wars, no `!important` unless truly necessary, and styles scoped by component responsibility. If using a utility framework, customise its theme/design tokens; unmodified defaults are the fastest route to looking like everyone else.

### Layout primitives

Instead of bespoke margins on every element, build a few layout primitives (popularised by *Every Layout* by Andy Bell and Heydon Pickering):

```css
/* Stack: vertical rhythm; every child except the last gets a gap */
.stack > * + * { margin-block-start: var(--stack-space, 1.5rem); }

/* Cluster: horizontal grouping that wraps */
.cluster { display: flex; flex-wrap: wrap; gap: var(--cluster-gap, 1rem); align-items: var(--cluster-align, center); }

/* Grid: content-driven responsive grid */
.grid { display: grid; gap: var(--grid-gap, 1.5rem); grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--grid-min, 18rem)), 1fr)); }

/* Container: page shell with a measure cap */
.container { inline-size: min(100% - 2 * var(--gutter, 1.25rem), var(--container-max, 72rem)); margin-inline: auto; }

/* Prose: readable text block */
.prose { max-inline-size: 68ch; }
.prose > * + * { margin-block-start: var(--flow-space, 1em); }
```

### Responsive layout: content-driven, not device-driven

Breakpoints should be chosen where the **content** breaks, not because "iPad is 768." Useful defaults to test (not worship): 320px (minimum reflow), ~480–640px (mobile → wide mobile / single-column forms), ~768–900px (tablet / two-column splits), ~1024–1200px (full desktop nav/grid), 1440–1920px (wide layouts; cap text measure and maybe container width).

- **Mobile-first** CSS with `min-width` media queries for layout changes; add `max-width` overrides only when necessary.
- **Container queries** for components: `container-type: inline-size` on a wrapper, then `@container (min-inline-size: 36rem) { … }` so a card or form adapts to the space it's in (sidebar vs main column), not the viewport. This is now well supported and prevents fragile global breakpoints.
- **Fluid type** for display levels: `font-size: clamp(2.5rem, 1.4rem + 4.5vw, 5rem);` Keep body measure controlled with `ch`; don't use pure `vw` type (zoom and ultrawide distortion).
- **Viewport units:** avoid `100vh` for full-screen sections on mobile (browser chrome changes height). Use `min-height: 100svh` (small viewport) or `100dvh` with fallbacks; `svh` is often safer for hero sections that must not overflow under browser UI.
- **Aspect ratio & media:** `aspect-ratio` boxes; `object-fit: cover` with `object-position` art direction; `<picture>` for breakpoint-specific crops.
- **No fixed heights for text containers**; use `min-height`; allow wrapping. Test zoom. Avoid `overflow-x: hidden` on `body` as a way to hide layout bugs — fix the overflow source.

### Hidden vs accessible hidden

- `display: none` / `[hidden]` removes from accessibility tree — use for inactive panels/closed menus (unless animating with care).
- `.visually-hidden` (sr-only) keeps content for screen readers — use for skip links, icon-button labels, extra context.
- `aria-hidden="true"` removes from accessibility tree while remaining visible — only for decorative icons/duplicate text, never focusable elements.

### Reduced motion, contrast, forced colors

- Wrap non-essential motion in `@media (prefers-reduced-motion: no-preference)` or provide explicit `reduce` overrides; test with OS setting.
- For high-contrast/forced-colors mode: don't rely solely on background images for icons/meaning; use `currentColor`, borders, and system colours where supported; test Windows High Contrast Mode if target.
- `prefers-contrast: more` can be used to strengthen borders/underlines (progressive enhancement).
- Do not disable zoom: never set `user-scalable=no` or `maximum-scale=1` in viewport meta.

## 4. JavaScript: only what the design needs

- **Progressive enhancement:** navigation, forms, content, and core interactions work without JS. Example: a mobile menu can be a `<details>`/anchor list that JS enhances into a dialog/drawer; search can be a normal form that submits to a results page, with live filtering as an enhancement. Avoid client-rendered empty HTML shells for content sites; SSR/SSG or static markup.
- **Keep bundles small and intentional.** For content/marketing sites, initial JS under roughly 100–170KB compressed (framework + app) is a sensible budget; many excellent sites use far less. Question every dependency: date libraries, carousel libraries, animation libraries, icon packs, analytics, chat widgets. Prefer native APIs (`<dialog>`, `<details>`, IntersectionObserver, View Transitions, WAAPI) and small modules.
- **Defer non-critical JS** (`type="module"` or `defer`); inline only tiny critical boot code if needed. Code-split heavy experiences (3D, editors, video players) and load on interaction/viewport. Avoid third-party scripts before content; load analytics/chat after consent and interaction where possible.
- **Event handling & INP:** keep event handlers light; break long tasks (`scheduler.yield()` where supported or `setTimeout(0)`/`requestAnimationFrame` chunks); avoid layout thrash (batch DOM reads then writes); use event delegation for lists; passive listeners for touch/wheel where appropriate; don't attach heavy scroll handlers.
- **Accessibility in JS widgets:** use established patterns (WAI-ARIA Authoring Practices) or accessible primitives (Radix, Headless UI, React Aria, Zag, etc.) rather than hand-rolling complex focus management from scratch. If hand-rolling, implement roles/states, keyboard map, focus trap/restore, click-outside + Escape, and test with screen reader.
- **State & routing:** preserve scroll/focus on navigation; update `document.title` and focus heading/main on SPA route changes; announce route changes; handle back/forward; avoid history traps that break expected Back behavior. Deep links should work.
- **Errors and resilience:** handle failed fetches with user-facing messages, timeouts/retries, loading states; don't let a failed third-party script block core content; avoid unhandled promise rejections breaking UI; test offline/slow network.
- **No fake lorem/API data in production UI.** Use real endpoints or clearly marked demo data; never let error logs or API keys leak to client.

## 5. Performance: Core Web Vitals as design requirements

Google's Core Web Vitals thresholds at the 75th percentile (mobile and desktop segmented):

| Metric | Good | Needs improvement | Poor | What it measures |
| --- | --- | --- | --- | --- |
| **LCP** (Largest Contentful Paint) | ≤ 2.5s | 2.5–4.0s | > 4.0s | Loading: when the largest above-the-fold content rendered. |
| **INP** (Interaction to Next Paint) | ≤ 200ms | 200–500ms | > 500ms | Responsiveness: latency of interactions across the page's life. |
| **CLS** (Cumulative Layout Shift) | ≤ 0.1 | 0.1–0.25 | > 0.25 | Visual stability: unexpected layout movement during load. |

### LCP

- **Server speed/TTFB:** fast hosting, caching, CDN, compression (Brotli/gzip), minimal redirects.
- **Find the LCP element** (hero image, headline, video poster). Don't lazy-load it; give it `fetchpriority="high"`; preload if it's a background/image discovered late; avoid client-side rendering the LCP content.
- **Image optimisation:** AVIF/WebP, responsive `srcset`/`sizes`, correct dimensions, compressed, CDN image resizing; a hero image under ~150–250KB is a useful target on modern formats (less for small viewports).
- **Fonts:** self-host or preconnect; preload only critical fonts; WOFF2/subset; `font-display: swap`/`optional` with fallback metric overrides; don't block render on multiple display faces. A page whose hero waits for three font files loses LCP and CLS simultaneously.
- **CSS:** critical CSS inline for large sites or keep CSS small; remove unused CSS; avoid blocking third-party CSS before first paint.
- **Render-blocking JS/third parties:** defer/async; audit tag managers, chat widgets, A/B tools.

### INP

- Ship less JS; split/lazy-load heavy modules and widgets on interaction.
- Reduce long tasks (>50ms); break up initialisation; defer hydration where framework supports it (islands/partial hydration).
- Keep event handlers quick; debounce/throttle expensive work; move heavy computation to Web Workers; use `requestIdleCallback`/`scheduler.yield` for non-urgent work.
- Avoid excessive DOM size (thousands of nodes) and expensive CSS selectors/animations; virtualise huge lists/tables.
- Make navigation fast: View Transitions/M PA-like navigation with prefetch on intent, but respect data and don't over-fetch; keep interactive feedback immediate.

### CLS

- Always set `width`/`height` or `aspect-ratio` on images, videos, iframes, embeds; reserve space for ads/banners/cookie notices.
- Font fallback metric matching; avoid swapping fonts late in viewport layout; test slow network.
- Don't inject content above existing content after load (banners, "NEW" ribbons, late-loading notices); overlay them instead if unavoidable.
- Animate only `transform`/`opacity`; `width`/`top`/`height` animations can shift layout; use FLIP/transform for size-like transitions.
- Avoid layout-triggering skeleton→content mismatches; skeleton dimensions should match final content.

### Resource budgets (starting points, adapt to context)

- HTML: < ~100KB compressed for content pages (ideally much less).
- CSS: < ~50–80KB compressed; unused CSS purged.
- JS initial: as little as possible; < 150–200KB compressed for typical content sites, more only for genuinely app-like experiences.
- Fonts: 1–2 families, 2–4 files, ≤ ~150–250KB total (subset variable fonts can be much smaller).
- Hero image: ≤ ~200–300KB; lazy below-fold images sized appropriately.
- Third parties: each one must have a named owner and justification; audit quarterly.
- Measure with Lighthouse in CI for lab baselines, but prioritise **real-user field data** (CrUX/RUM, web-vitals) at 75th percentile.

### 3D models, textures, and sourced assets on the web

Sourcing real images, 3D models, textures, icons and code is smart; shipping them raw is not. Optimise and integrate every downloaded asset as carefully as bespoke work (see `playbooks/source-and-remix-assets.md` and `design/08-art-direction.md` §7–8).

- **3D delivery format:** prefer **glTF 2.0 / GLB**; compress geometry with **Draco** or **Meshopt**, textures with **KTX2 / Basis Universal** where supported; remove unused animations/cameras and oversized textures. Starting budget: a hero GLB around **≤ 1.5–3MB** and **≤ 75–150k triangles**; props/background models far smaller. If a 2D image or SVG explains the idea better, don't ship WebGL at all.
- **Load late, render only when needed:** keep Three.js / React Three Fiber / model-viewer out of the critical path; dynamically import the 3D chunk and load the model only near the viewport or after a "View in 3D" action. Show a poster image first; use `frameloop="demand"` or stop the render loop when offscreen/hidden; `IntersectionObserver` to pause/resume; `dispose()` geometries, materials, textures and render targets on unmount; handle WebGL context loss with a static fallback.
- **Accessible by construction:** give the canvas/container an accessible name and description; provide a 2D image or text spec that carries the essential information; never hide critical data only in WebGL; make essential interactions keyboard-operable; no forced auto-rotation; use a static poster under `prefers-reduced-motion: reduce`; avoid mouse-following 3D/camera parallax that triggers discomfort.
- **Hotlinking vs. hosting:** download licensed assets, optimise and self-host them. Hotlinking stock CDNs or random URLs is fragile, leaks referrers, can break the layout and may violate terms. Keep unmodified masters outside the public build; ship only final derivatives.
- **Images, textures, icons, fonts, code:** responsive `srcset`/`sizes`, modern formats, explicit dimensions, `alt`, lazy-loading below fold; 2D textures sized to on-screen resolution (not 8K); icon libraries tree-shaken or SVG-sprited; font subsets; open-source libraries wrapped in your components/tokens with licence notices retained. Audit third-party embeds (3D viewers, maps, chat, video) for weight, privacy/consent, INP, and fallbacks.
- **Measure it:** bundle analysis, Lighthouse/WebPageTest lab runs, real-device throttling, and field RUM. A beautiful sourced asset that adds 3 seconds to LCP or 1MB of JS has hurt the design.

## 6. Typography and colour implementation details

### Fonts

```css
@font-face {
  font-family: "Instrument Sans";
  src: url("/fonts/InstrumentSans-Variable.woff2") format("woff2-variations");
  font-weight: 400 700;
  font-style: normal;
  font-display: swap; /* or optional if CLS risk; pair with fallback metrics */
  /* optional metric overrides on a fallback face */
}
@font-face {
  font-family: "Instrument Sans Fallback";
  src: local("Arial");
  size-adjust: 101%;           /* compute with Fontaine/capsize; example value only */
  ascent-override: 92%;
  descent-override: 24%;
  line-gap-override: 0%;
}
:root {
  --font-text: "Instrument Sans", "Instrument Sans Fallback", Arial, sans-serif;
}
h1, .display { font-optical-sizing: auto; font-synthesis: none; }
.numeric { font-variant-numeric: tabular-nums; }
```

- Preload only fonts used in the first viewport: `<link rel="preload" href="/fonts/…woff2" as="font" type="font/woff2" crossorigin>`.
- `font-optical-sizing: auto` on variable serif/display families with `opsz`.
- `font-synthesis: none` prevents ugly faux bold/italic; make sure real styles exist before using them.
- Don't set `letter-spacing` in px for responsive headings; use `em` so tracking scales with font-size. If a design tool gives you %, convert appropriately (−2% = −0.02em).
- `text-wrap: balance` for headings (limited lines; check support); `text-wrap: pretty` for paragraphs; set `hyphens: auto` only with correct `lang`, and always review.

### Focus and targets

```css
:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
  border-radius: var(--radius-xs, 2px);
}
/* On unpredictable backgrounds, use a two-tone ring: */
.focus-halo:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px var(--focus-contrast, white);
}
```

- Never `outline: none` without an equally visible or stronger replacement.
- Sticky headers/footers must not cover focused elements: use `scroll-margin-top` equal to header height on anchor targets/focusables; test Tab navigation through a sticky nav.
- WCAG target size: 24×24 CSS px minimum with spacing/equivalent exceptions; design for 44–48px on touch controls.

## 7. Metadata, social sharing, and findability

- **Title & description:** unique per page; descriptive; ~50–60 characters for titles, ~140–160 for descriptions as rough display guidance (search engines may truncate). Write them for people, not keyword robots.
- **Canonical URL** on every page; consistent trailing slash/trailing `.html` conventions; avoid duplicate content via parameters where possible.
- **Open Graph/Twitter cards:** `og:title`, `og:description`, `og:image` (absolute URL, 1200×630, under a few hundred KB), `og:url`, `og:type`, `twitter:card=summary_large_image`. Design the share visual as part of the brand system. Test with social preview debuggers.
- **Favicons & app icons:** SVG favicon + PNG fallbacks (32, 180 Apple touch, 192/512 for manifest), `site.webmanifest`, `theme-color`; test in browser tabs and dark mode.
- **Structured data:** JSON-LD (`Organization`, `Product`, `Article`, `FAQPage` only when truthfully an FAQ, `BreadcrumbList`, etc.) matching visible content.
- **robots.txt & sitemap.xml** for public sites; ensure staging is noindexed; handle 404s with a helpful page (search, top links), redirects for moved URLs.
- **Performance & accessibility are SEO inputs too** (mobile usability, Core Web Vitals as ranking signal), but never let SEO tricks degrade the human experience.

## 8. QA matrix before shipping

| Test | How | Pass criteria |
| --- | --- | --- |
| **Semantic/HTML validity** | W3C validator, manual landmarks/headings audit | No critical errors; logical outline; one H1; labelled controls. |
| **Keyboard** | Unplug mouse; Tab/Shift+Tab/Enter/Space/Esc/Arrow keys through every task | Everything operable, focus visible, logical order, no traps, overlays restore focus. |
| **Screen reader** | VoiceOver + Safari, NVDA + Chrome/Firefox (at least one per target OS; ideally both) | Names/roles/states announced; headings/landmarks navigable; errors/status announced; images meaningful alt. |
| **Zoom/reflow** | 200% text zoom, 400% browser zoom (≈320px) | No clipped content, no two-dimensional scrolling for vertical content; forms usable. |
| **Text spacing** | Inject WCAG spacing override | No clipping/overlap/loss. |
| **Colour/contrast** | Automated scan + manual pair check + greyscale/CVD sim | WCAG AA met; meaning not colour-only. |
| **Motion** | OS reduced motion + inspect transitions | Reduced variant designed; no essential info lost; no pause-less motion >5s. |
| **Touch** | Real phone/tablet; target audit | Targets ≥44–48px where possible, ≥24px floor + spacing; hover-only info accessible elsewhere. |
| **Dark/light/high contrast** | Toggle themes/OS settings | Contrast passes both; images/assets adapt; forced-colors usable. |
| **Responsive** | 320, 375, 390, 768, 1024, 1280, 1440, 1920 widths; landscape phone; large text | No unintended horizontal scroll; layout adjusts; type stays readable. |
| **Content stress** | Longest/shortest real strings, localized expansion, RTL/CJK, zero/huge numbers, missing data | No broken layouts or truncation without access. |
| **Performance** | Lighthouse/WebPageTest lab + throttled CPU/network; field RUM if available | LCP/INP/CLS targets met or clear plan; budgets respected. |
| **Resilience** | Disable JS, block fonts, block images, offline after load | Core content and navigation still usable; fallbacks look intentional. |
| **Cross-browser** | Chrome, Safari (macOS/iOS), Firefox, Edge | Layout/interaction consistent; known engine quirks handled. |
| **Links/metadata** | Crawl link checker, social preview debugger, 404 page | No broken links; OG cards/favicons render everywhere. |
| **Privacy/consent** | Check cookies/analytics/embeds load only as permitted | Consent respected; no dark patterns; privacy copy matches reality. |

## 9. Common web-craft failures (and fixes)

| Failure | Why it happens | Fix |
| --- | --- | --- |
| `<div>` soup / `<div onclick>` | Fast generation without semantics. | Use landmarks, buttons, links, headings, lists, labels. Test with keyboard/screen reader. |
| `outline: none` | Aesthetics over access. | Use `:focus-visible` custom ring with ≥3:1 contrast; never hide focus. |
| Placeholder-only labels | "Clean" forms. | Persistent labels + helper text; placeholder only for example format. |
| `overflow-x: hidden` on body masking layout bugs | Lazy fix. | Find offending widths/min-content (`min-width: 0` on flex/grid children, `overflow-wrap`, responsive tables/images) and fix. |
| `height: 100vh` hero cutting off on mobile | Desktop assumption. | Use `min-height: 100svh`/`dvh`; test mobile browser chrome. |
| Layout shifts from unsized images/fonts/ads | Missing dimensions/fallbacks. | Set width/height/aspect-ratio; font fallback metrics + preload; reserve ad/banner space. |
| Hero lazy-loaded or client-rendered | Framework defaults. | Preload/high priority; SSR/SSG hero content. |
| Animation on width/height/box-shadow everywhere | Naive motion. | Animate transform/opacity; use FLIP/scale techniques; keep motion short. |
| Missing OG image/favicon | Afterthought. | Design them as part of the system; test social previews. |
| Heavy smooth-scroll/GSAP for simple page | Copying award sites. | Use CSS transitions/IntersectionObserver/View Transitions; add libraries only where needed; lazy-load. |
| Unmodified Tailwind/shadcn defaults | Speed over decisions. | Theme tokens, type, radius, spacing, states, copy, icons; make it yours. |
| Third-party tag soup | Marketing adds scripts. | Audit owners/impact; load after consent/interaction; set budgets; measure INP. |
| Content empty until JS runs | SPA-only rendering for content. | Static/SSR content first; hydrate only interactive islands. |

## 10. Code patterns worth keeping

**Accessible icon button:**

```html
<button type="button" class="icon-btn" aria-label="Close dialog">
  <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20">
    <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
  </svg>
</button>
```

**Error summary + field pattern:**

```html
<div class="error-summary" role="alert" tabindex="-1" aria-labelledby="error-summary-title">
  <h2 id="error-summary-title">There are 2 problems with your email</h2>
  <ul>
    <li><a href="#email">Enter an email address</a></li>
    <li><a href="#postcode">Enter a postcode in the format SW1A 1AA</a></li>
  </ul>
</div>
<label for="email">Work email</label>
<p id="email-help" class="hint">We'll send your plan here. No marketing emails.</p>
<input id="email" name="email" type="email" autocomplete="email" inputmode="email"
       aria-describedby="email-help email-error" aria-invalid="true" required>
<p id="email-error" class="error">Enter an email address, like name@company.com.</p>
```

**Accessible dialog (native `<dialog>`):**

```html
<dialog id="confirm-delete" aria-labelledby="confirm-title" aria-describedby="confirm-desc">
  <h2 id="confirm-title">Delete 3 saved plans?</h2>
  <p id="confirm-desc">This can't be undone.</p>
  <form method="dialog">
    <button value="cancel">Cancel</button>
    <button value="confirm" class="btn btn--danger">Delete 3 plans</button>
  </form>
</dialog>
```

```js
const dialog = document.getElementById('confirm-delete');
const trigger = document.querySelector('[data-open-delete]');
trigger.addEventListener('click', () => { dialog.showModal(); });
dialog.addEventListener('close', () => {
  if (dialog.returnValue === 'confirm') { /* perform deletion */ }
  trigger.focus();
});
```

*(Native `<dialog>` handles focus trapping, Escape, and backdrop in modern browsers; style `::backdrop`; ensure focus moves to a meaningful element when opened. For non-native implementations, use a vetted accessible library and verify behaviour.)*

**Fetch with visible loading/error and no layout shift:** disable actions, keep button width, show inline status, preserve data, announce result in `role="status"`; retry on failure.

## 11. Web craft checklist

- [ ] Semantic landmarks, heading order, lists, labels, buttons/links correct; skip link present.
- [ ] Content visible without JS; core flows progressively enhanced; no empty client-rendered shells for content.
- [ ] CSS uses tokens, cascade layers/low-specificity patterns, layout primitives, container queries, fluid type within limits.
- [ ] Focus-visible ring on every interactive element; sticky elements don't obscure focus; scroll margins set.
- [ ] Touch targets meet 24px AA floor and 44–48px where practical; spacing adequate.
- [ ] Forms: persistent labels, autocomplete, error summary + inline messages, accessible auth/paste, preserved entries.
- [ ] Motion: reduced-motion variant tested; transforms/opacity; interruptible; no scroll hijack; no autoplay audio.
- [ ] Images: AVIF/WebP + fallbacks, srcset/sizes, width/height/aspect-ratio, hero preload/high priority, lazy below fold, alt text.
- [ ] Sourced assets self-hosted/optimised, transformed into the art direction, licence/credits recorded; 3D uses GLB + compression, lazy loading, poster/2D fallback, accessible description, reduced-motion static state.
- [ ] Fonts: WOFF2, subset/variable, limited files, preload critical, font-display + fallback metrics, no faux styles.
- [ ] Core Web Vitals targets & budgets set; third parties audited; INP/long tasks managed; CLS sources eliminated.
- [ ] Metadata: titles/descriptions, canonical, OG image, favicon/app icons, sitemap/robots, structured data where true.
- [ ] Full QA matrix run: keyboard, screen reader, zoom/reflow, text spacing, contrast/CVD, reduced motion, dark/light, 320→1920, cross-browser, no-JS/font-block/image-block, slow network.
- [ ] A11y and performance issues logged in the design notes; P0/P1 blockers resolved before "done."

---

### Sources and further study for this chapter

- web.dev: [Web Vitals](https://web.dev/articles/vitals); [LCP](https://web.dev/articles/lcp); [INP](https://web.dev/articles/inp); [CLS](https://web.dev/articles/cls); [How the Core Web Vitals thresholds were defined](https://web.dev/defining-core-web-vitals-thresholds); [Optimize web fonts](https://web.dev/learn/performance/optimize-web-fonts); [Best practices for fonts](https://web.dev/articles/font-best-practices); [Reduce web font size](https://web.dev/articles/reduce-webfont-size); [Optimize images](https://web.dev/learn/performance/image-optimization).
- MDN: [CSS container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries); [Getting started with CSS container queries](https://developer.mozilla.org/en-US/blog/getting-started-with-css-container-queries); [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion); [`font-display`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40font-face/font-display); [Using media queries for accessibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility).
- W3C: [WCAG 2.2](https://www.w3.org/TR/wcag22); [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/); [HTML validator](https://validator.w3.org/).
- Andy Bell & Heydon Pickering, *Every Layout* — [every-layout.dev](https://every-layout.dev/).
- Chrome for Developers: [Responsive design — Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/css/responsive-design); [Motion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion).
- Google Search Central: [Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals).
- Google Fonts: [Loading variable fonts on the web](https://fonts.google.com/knowledge/using_type/loading_variable_fonts_on_the_web); [Web font comparisons: variable vs static](https://fonts.google.com/knowledge/using_variable_fonts_on_the_web/web_font_comparisons_variable_vs_static).
