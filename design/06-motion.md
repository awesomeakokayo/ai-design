# 06 · Motion & Time: Animation as Explanation

> **The short version.** Motion is the grammar of change. It tells people what just happened, where things came from, what belongs together, and what to do next — or it distracts, delays, and makes them ill. Animate **transform** and **opacity** for continuity and feedback, not for decoration. Use quick, asymmetric timing (exits faster than enters), a small set of purposeful easings, and a reduced-motion version that is genuinely designed. If an animation does not explain or express something the brand needs, delete it.

## 1. What motion is for

Every animation on a screen is making one or more claims. Be able to name which:

1. **Feedback (causality):** "Your press registered." Button press states, toggle switches, ripple/subtle scale, input focus, copy confirmation.
2. **Continuity (identity through change):** "This is the same thing, moved/expanded." A card expanding into a detail view, a thumbnail becoming a hero, a dropdown growing from its trigger, a shared element between pages.
3. **Hierarchy & orientation:** "Look here next." A sheet entering from the edge, a new item sliding into a list, a staggered reveal that establishes reading order.
4. **State change / explanation:** "This changed from A to B." Number odometers, progress bars, chart transitions, undo toasts sliding away, validation message appearing next to its field.
5. **Brand expression / storytelling:** "This is how we move." Choreographed hero typography, image reveal, page transitions, scroll-driven editorial sequences. The brand's motion signature.
6. **Ambient presence:** "This is alive." A cursor blink, a gentle live indicator, an audio waveform. Easily becomes noise or triggers vestibular issues; use with extreme care.

If your animation is doing none of these, it is decoration with a performance budget. That can be legitimate in small editorial doses, but it must be named and judged as such — not hidden inside "delight."

### Three sources of motion wisdom

- **Disney's 12 principles of animation** (Frank Thomas & Ollie Johnston, *The Illusion of Life*, 1981): timing and spacing, squash and stretch, anticipation, staging, straight-ahead vs pose-to-pose, follow-through and overlapping action, slow in/slow out, arcs, secondary action, exaggeration, solid drawing, appeal. In UI we rarely stretch shapes, but the core lessons apply: timing defines weight and intent; staging makes one idea unmistakable; anticipation prepares action; follow-through gives weight; arcs feel physical; exaggeration is readable when restrained.
- **Material Design motion principles:** motion is **informative** (shows relationships, availability, outcomes), **focused** (directs attention without distraction), **expressive** (adds character to moments and interactions). Older Material guidance summarises good transitions: quick, clear, coherent, with fewer independent moving parts; elements group and move along a primary axis; skeletons keep layout stable; directions unify.
- **Apple HIG:** motion should be purposeful, optional, realistic in its feedback (a sheet sliding down from the top should dismiss consistently with that gesture), brief and precise. It should not be the only way important information is conveyed.

## 2. Timing: the felt weight of an interface

Durations are not arbitrary. Short enough to feel instant, long enough to be perceived. A useful starting framework comes from Material Design 3's duration tokens:

| Token group | Values | Typical use |
| --- | --- | --- |
| **Short** | 50, 100, 150, 200ms | Small state changes: fade in tooltips, hover styles, checkbox/toggle micro-feedback, ripple. |
| **Medium** | 250, 300, 350, 400ms | Component transitions: expanded cards, dropdowns/popovers, dialogs, small containers moving within a screen. |
| **Long** | 450, 500, 550, 600ms | Larger transitions: full-screen sheets, complex containers beginning and ending on screen. |

Material's suggested easing/duration pairs are a reliable baseline:

| Transition type | Easing | Duration |
| --- | --- | --- |
| Begin and end on screen (e.g. expand/collapse a component) | Emphasized | 500ms |
| Enter the screen (appear) | Emphasized decelerate | 400ms |
| Exit the screen (disappear) | Emphasized accelerate | 200ms |
| Begin and end on screen (standard utility) | Standard | 300ms |
| Enter the screen (standard) | Standard decelerate | 250ms |
| Exit the screen (standard) | Standard accelerate | 200ms |

Key principle: **exits are faster than entrances.** Entry needs to be legible (people need to see what appeared); exit needs to get out of the way. An exit that matches its entry duration feels sluggish and obstructive.

### Practical starting ranges (heuristic, not law)

| Interaction | Typical visual duration | Notes |
| --- | --- | --- |
| Press/active feedback | 60–120ms | Must feel instant on pointer-down; do not wait for release. |
| Hover / focus colour or underline | 120–220ms | Focus ring should be immediate or within ~100ms; never delay focus visibility. |
| Checkbox, radio, switch | 150–220ms | Small travel distance, crisp easing; respect reduced motion. |
| Tooltip show | 100–180ms after 300–500ms delay | Dismiss instantly; Escape closes per WCAG 1.4.13. |
| Dropdown / select / popover | 150–250ms | Grow/fade from trigger origin; keep it short. |
| Modal / dialog | 200–350ms | Focus moves promptly; don't animate the whole page. |
| Sheet / drawer | 250–400ms | Slide + scrim fade; exit ~70–80% of entry. |
| Toast (non-critical) | enter 150–250ms; display 4–6s; exit 150–250ms | Never the sole carrier of critical information. Pause on hover/focus. |
| Accordion / disclosure | 180–300ms | Height animation or CSS grid-rows trick; content should be readable immediately after opening. |
| Page / view transition | 250–450ms typical; up to ~600ms for cinematic routes | Back navigation should feel fast; don't block clicks/scroll. Avoid preloaders that hide content. |
| Scroll reveal | 250–500ms; travel 8–24px | Trigger early enough that content isn't missing when scrolled to; never hide content permanently if JS fails. |
| Large hero / editorial sequence | 600–1200ms total, choreographed | Split into sequenced parts; allow skip; do not delay LCP content. |
| Data number / progress change | 300–600ms | Odometer/tabular numerals; announce final value; don't fake progress. |

> **Rule of thumb.** If an animation makes someone wait to start their next action, it is too long. If they cannot perceive what changed, it is too short. The sweet spot is often 80–200ms shorter than a designer's first instinct.

## 3. Easing: the shape of movement

Easing describes how motion begins, proceeds, and ends. In the physical world, objects have mass and friction — they do not start or stop instantaneously. Linear motion looks mechanical and dead; easing gives weight.

| Easing | Shape | Use for | Avoid for |
| --- | --- | --- | --- |
| **Linear** | Constant speed | Continuous loops, progress bars, marquees (if used), opacity during steady fades. | Entering elements, handoffs, anything that starts/stops. |
| **Ease-out (decelerate)** | Fast start, slow end | Elements entering or arriving at rest; hover transitions; expanding overlays. | Exits. |
| **Ease-in (accelerate)** | Slow start, fast end | Elements leaving the screen; collapsing out. | Entrances. |
| **Ease-in-out / standard** | Slow start, fast middle, slow end | Elements moving from A to B on screen; morphs; fades. | One-directional enters/exits. |
| **Emphasized** | Designed for UI: gentle start, confident fast middle, long soft settle (Material's emphasized decelerate is `cubic-bezier(0.05, 0.7, 0.1, 1)`; accelerate `cubic-bezier(0.3, 0, 0.8, 0.15)`). | Expressive yet controlled interface transitions; large containers expanding. | Tiny state changes where a simpler ease-out is cleaner. |
| **Spring / physics** | Follows mass, stiffness, damping | Playful or physical interactions: drag release, bouncing toggles, sheets with momentum. | High-frequency, precision, or serious transactional moments unless the brand is explicitly bouncy. |
| **Sharp / snap** | Sudden acceleration/stop | Rare, stylized "cut" effects in editorial or brutalist work. | General usability motion; can feel broken. |

### Choosing easing by intent

- **Arriving** → ease-out / decelerate. The thing should feel eager to appear and settle gently.
- **Leaving** → ease-in / accelerate. It should commit to leaving.
- **Moving within the screen** → standard / ease-in-out or emphasized. It should feel controlled from start to finish.
- **Overshoot** → spring or back curve. Overshoot reads as playful, elastic, alive. Use it for small, low-stakes, brand-expressive elements (a check mark, a notification badge, a modal with personality); never for destructive confirmations, form validation, financial balances, or anything implying precision.
- **Default curve warning.** Many generated projects use a single library default easing (often Tailwind's default curve, `cubic-bezier(0.4, 0, 0.2, 1)`) on everything. It is a fine utility curve, but if every motion shares it unchanged, transitions feel like they came from a kit. Define 3–4 named easing tokens and assign them by intent.

### Duration ↔ distance

Longer travel generally needs a bit more time, but not proportionally: a large element traversing 600px shouldn't take 600ms; a tiny toggle shouldn't take 400ms. Material's tokens are grouped by the kind of transition, not by pixel distance. As a sanity check:

- Small element / small distance / low consequence → 100–250ms.
- Component / medium distance / moderate consequence → 200–400ms.
- Full-screen / complex / high expressiveness → 350–600ms.

### Stagger and choreography

Stagger is sequencing elements in a transition. Material's choreography guidance: **group elements that move together**, avoid many independent movers, and make fades coordinate with peak velocity. For lists/cards, a stagger of **20–50ms per item** with a total stagger budget under **250–300ms** usually feels crisp; longer stagger feels like waiting for a slideshow. Follow-through (overshoot/settle) is strongest on trailing elements, and should be subtle in UI.

- **One dominant motion per moment.** The container may transform while contents cross-fade; contents should not all slide in from different directions.
- **Anticipation** (a tiny pull-back/scale-down before an action) can make a press or launch feel physical; keep it under 80–120ms and never delay the actual operation.
- **Arcs** are natural for objects that swing or move around an origin; straight lines are fine for UI panels. Curved paths should be deliberate and short.

## 4. Motion choreography patterns

### Feedback and micro-interactions

- **Press:** change fill/border/inset immediately on `:active`/pointerdown; a 1–2% scale or 1px translate is plenty. Don't make people wait for an animation before performing the action.
- **Toggle:** thumb travels, track colour shifts, and if the change triggers content, keep it legible and accessible (`role="switch"`, `aria-checked`).
- **Copy / save / send:** show progress *within* the button, then a clear success state ("Copied", "Sent") with icon + text; announce via status region if it's not obvious.
- **Hover previews:** pointer-only enhancement; keep all essential info visible without hover; avoid cursor-followers and magnetic buttons unless the brand/experience genuinely demands them and they pass accessibility (keyboard/touch/reduced motion). A cursor effect is not a concept.
- **Drag:** if drag is used, provide a single-pointer alternative (WCAG 2.5.7) and clear affordances; give real-time feedback (lift, placeholder, drop target); allow cancel; keyboard alternatives for reordering (move up/down buttons).

### Overlays and containers

- **Entry direction should match origin and meaning.** A dropdown grows from its trigger; a right-side sheet enters from the right and exits to the right; a toast enters from the edge nearest its origin; a dialog scales/fades near its trigger or the centre. Apple HIG: if a view is revealed by sliding down from the top, don't dismiss it sideways.
- **Scrim:** fades in 150–250ms; modal content moves slightly less than the scrim fade feels natural. Respect reduced motion by using simple opacity changes instead of sliding/scaling.
- **Container transform:** a small container (card, list item, thumbnail) expands into a detail view; the outgoing and incoming states share a container; corners/border-radius may interpolate, content cross-fades inside; total 250–450ms. Keep the number of independently moving elements minimal. If a hero image persists between list and detail, use the same asset and preserve its position (shared-element transition).
- **Focus management:** move focus to a sensible target after opening (dialog heading/first control) and return to the trigger on close. Animation does not change focus order; don't delay focus until after a long transition.

### Page and view transitions

- **Purpose:** orient people to the new view and preserve a sense of place. Use one primary direction: forward/back (shared axis), lateral (same level, tabs/steps), top-level (moving between top-level sections). Material's transition patterns cover container transform, forward/backward, lateral, top-level, fade-through, fade.
- **Speed:** fastest on back navigation (people expect to return instantly), 250–450ms for typical routes, max ~600ms unless the site is explicitly cinematic. Never hold the user on a blocking preloader. Content should be present in the DOM and readable even if transitions don't run.
- **Web implementation options (2026):** CSS View Transitions API (same-document `document.startViewTransition` and cross-document View Transitions with `@view-transition { navigation: auto; }` where supported) plus progressive enhancement; frameworks' built-in transitions (Next.js, Nuxt, React Router, Framer Motion, Motion One, GSAP); Barba.js (as used on Osmo) for server-rendered multi-page sites. Feature-detect and ensure the no-transition experience is simply an instant navigation, not a broken blank.
- **Don't overdo shared elements.** One hero image or title morphing can be magical. Twelve elements flying around looks like a template and can disorient. Test with a screen reader: route changes need announced focus/page title updates; back button must behave.

### Scroll-driven motion

Scroll effects are powerful and easy to make hostile. Rules:

- **Don't hijack scrolling.** Changing wheel speed (custom smooth scroll), locking scroll, horizontal scroll traps, or forcing scroll-distance animations before content appears all create accessibility and performance risks. Smooth scrolling libraries (Lenis, Locomotive) can reduce friction for some users and cause motion issues for others; if used, keep native anchor behavior, respect reduced motion, and test keyboard/PgDn/Home/End/touch.
- **Reveals:** content should be visible by default or be revealed without depending on JS; if using IntersectionObserver, trigger early (e.g. rootMargin so the reveal happens before the element fully enters view), travel 8–24px, 250–500ms, ease-out, stagger 20–40ms within a group. Never leave content at `opacity: 0` if JS fails or with `prefers-reduced-motion`.
- **Pinning / sticky storytelling:** pin only when the narrative genuinely benefits (e.g. a sequence of product states explaining one mechanism); always provide a non-pinned fallback at small widths/reduced motion; keep a skip/continue affordance. Details.so tags "Pinned Scroll" and "Section Transition" as discrete craft patterns; study how the pinned content changes, not just that it pins.
- **Parallax:** small relative movement (5–15% differential) can add depth; large parallax causes motion sickness and performance cost. Disable for reduced motion and mobile if janky. Don't parallax text while reading.
- **Progress indicators:** scroll progress bars should reflect real document progress and not distract; sticky section navigation should mark current section truthfully.
- **Scroll-driven CSS animations** (`animation-timeline: scroll()` / `view()`) can be efficient and declarative where supported; still pair with fallbacks and `prefers-reduced-motion` handling.

### Motion signatures for brands

From the motion sources examined:

- **Osmo Supply** treats motion as a productised toolkit: the Vault, Page Transition Course, Easings, and "100 fully accessible buttons" (with Eduard Bodak). Its site uses GSAP + ScrollTrigger + SplitText + CustomEase + Observer, Lenis, Barba for page transitions, and circular marquees/micrographics. The lesson is a **system of reusable, named motions** — easings, transitions, components — not one-off effects.
- **Annnimate** sells 187 production GSAP components across 9 categories (Scroll 39, UI Components 41, Sections 42, Page Transitions 15, Shaders 15, Experimental 12, Section Transitions 9, Buttons 8, Menus 6), with provenance from real brand sites. The lesson is **motion as a catalogue of functional patterns with honest origin and framework-idiomatic implementation**, not copy-pasted demos.
- **Smooothy** exposes a slider's internal state (`speed`, `current`, `target`, `progress`), events (`settled`, `in view`, `initialised`), and damping/lerp settings as an interactive configuration panel. Its telemetry aesthetic and candid voice turn an engineering API into a product demo. The lesson: if motion has parameters, **show them** and let people feel the difference; lerp/damping should be frame-rate independent.
- **Details.so** curates "Scroll Animations", "Page Transitions", and "Section Transitions" as separate categories because they solve different jobs. Don't use a page transition when a within-page section transition is what the content needs.

A motion signature should be describable in one sentence and repeatable through tokens: e.g. *"Crisp and editorial: things arrive quickly with a long, soft settle; nothing overshoots; large image reveals use a clip-path wipe; interactive feedback is almost instantaneous."* Or: *"Tactile and elastic: small elements use gentle springs with tiny overshoot; containers move on a single axis; no ambient motion."*

## 5. Reduced motion is a design state, not a kill switch

`prefers-reduced-motion: reduce` detects a user's system preference to minimise non-essential motion. It does not require deleting every transition; MDN and Chrome guidance are clear that the preference means removing or replacing motion that causes discomfort or distraction, while essential feedback can remain in a safe form.

**Design the reduced-motion variant deliberately:**

- Replace large slides/scales/parallax/pinning with **instant state changes or short subtle fades** (e.g. opacity 0→1 over 100–150ms).
- Remove ambient loops, auto-playing carousels, animated backgrounds, marquees, cursor followers, and scroll-jacking.
- Disable parallax, 3D rotation/flip, shape morphing, large zoom effects.
- Keep essential state feedback (pressed, loading, error) perceivable without motion (text, colour/border change, focus).
- Ensure animations triggered by interaction can be disabled where they could cause vestibular discomfort (WCAG 2.3.3 AAA); at minimum respect the OS setting.
- Do not make motion the only carrier of meaning. Auto-moving content lasting more than 5s and running alongside other content must have pause/stop/hide controls (WCAG 2.2.2). Nothing should flash more than three times per second (2.3.1).
- A common pattern: define rich motion only inside `@media (prefers-reduced-motion: no-preference)`, or define base static styles and layer motion inside that query. Avoid `* { animation: none !important }` which also kills essential progress cues; replace thoughtfully.

```css
/* Static by default; motion is an enhancement. */
.reveal { opacity: 1; transform: none; }

@media (prefers-reduced-motion: no-preference) {
  .reveal {
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 400ms cubic-bezier(0.05, 0.7, 0.1, 1),
                transform 400ms cubic-bezier(0.05, 0.7, 0.1, 1);
  }
  .reveal.is-visible { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 1ms !important;   /* only if you also neutralize animation-iteration-count */
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
    scroll-behavior: auto !important;
  }
}
```

Use the broad override with caution: pair it with per-component static styling so nothing becomes invisible or non-functional. Test with the OS setting on, not just DevTools emulation.

## 6. Engineering motion for performance and reliability

- **Animate `transform` and `opacity`.** They can be composited without layout/paint thrash. Animating `width`, `height`, `top`, `left`, `margin`, `box-shadow` (large blurs), or `filter` on big surfaces can drop frames, especially on mobile. Where layout-affecting motion is necessary (accordion height, auto-sized container), use transforms/FLIP, grid-row tricks with care, or `ResizeObserver`/`requestAnimationFrame`; accept lower fidelity on low-end devices rather than jank.
- **Use CSS first.** Transitions/keyframes for state changes and simple reveals are smaller, declarative, and run off the main thread for transform/opacity. Use the Web Animations API for programmatic control, requestAnimationFrame loops for physics/drag, and GSAP/other libraries when you need timeline sequencing, ScrollTrigger, Flip, or complex path/shape animation. Don't ship a large motion library for a hover effect.
- **Budget your JavaScript.** Motion libraries, smooth-scroll engines, and WebGL add weight and parse/compile cost. Lazy-load heavy experiences when they enter the viewport or on interaction; split code per route; prefer CSS/View Transitions for simple navigation; measure Interaction to Next Paint (INP), not just frame rate on your laptop.
- **Frame-rate independence.** If you implement lerp/damping in JS (as Smooothy does for sliders), use delta time/exponential smoothing so behavior is consistent at 60Hz, 120Hz, and under dropped frames. Example exponential smoothing: `current += (target - current) * (1 - Math.exp(-lambda * dt))` rather than a fixed per-frame factor.
- **Interruptibility.** Users act mid-animation. Transitions must be cancelable and reversible; if a user clicks another tab mid-slide, the new state should win cleanly, not queue or fight. CSS transitions handle this well for simple states; JS timelines need `.kill()`/overwrite handling and consistent end-state logic. Use `AbortController`/cleanup on route/component unmount.
- **Avoid layout shift during animation.** Reserve space for loading content; don't animate an element from zero height without accounting for layout; use skeletons matching final dimensions; keep `aspect-ratio` and width/height on media.
- **Will-change discipline.** `will-change: transform` can promote layers and reduce jank for a known upcoming animation, but applying it to everything exhausts GPU memory. Add it just before the animation and remove after (or rely on `transform`/`opacity` transitions which browsers optimise).
- **Scroll listeners:** passive listeners, IntersectionObserver over scroll handlers, throttle via rAF when needed, avoid reading/writing layout in the same handler (layout thrash). Use CSS scroll-driven animations where supported to offload work.
- **Test on real low-end devices and with CPU/network throttling.** A smooth MacBook Pro demo can be unusable on a mid-range Android. Use Chrome DevTools performance traces, WebPageTest, and real devices where possible.

## 7. Common motion defaults and failure modes

| Default / failure | Why it's bad | What to do instead |
| --- | --- | --- |
| **Fade-up on every section** | Uniform rhythm makes the page feel generated; delays reading; can leave content hidden if JS fails. | Reveal only where it adds hierarchy or narrative; otherwise let content simply be there. Use varied, content-driven entrances. |
| **One default easing (e.g. 150ms `ease` or Tailwind default) on everything** | Actions feel both sluggish and mechanical; no sense of entering vs leaving; a fingerprint of unedited kits. | Define 3–4 easing tokens by intent and 3–4 duration tokens; use exits faster than entries. |
| **Hover scale/translate on all cards** | Becomes wallpaper; cards move when people are trying to read/click; no hierarchy. | Choose one or two interaction signatures and apply them with restraint; make them meaningful to the content. |
| **Long preloader / 2–3 second intro animation** | Blocks access to content; hurts LCP and trust; inaccessible. | Render content immediately; use skeleton/inline feedback where loading is real; make any intro skippable and under ~600ms, or remove. |
| **Scroll-jacking / forcing users through animation frames** | Breaks keyboard, trackpad, touch, reduced motion; feels manipulative. | Native scroll; optional, non-blocking reveals; pinned storytelling only when it clarifies, with fallback. |
| **Animated gradient blobs / cursor trails / magnetic buttons** | Decorative, performance-heavy, often inaccessible and generic. | Only if tied to a real brand idea and tested across keyboard/touch/low-power/reduced motion. |
| **Typewriter / text scramble on critical copy** | Delays reading; screen readers may read garbage; breaks copy/paste. | Reserve text effects for decorative, duplicated-elsewhere display text; ensure accessible text exists immediately. |
| **Spinner over entire app for local action** | Creates perceived wait and layout instability. | Inline/local busy state; keep layout stable; optimistic UI with rollback where safe. |
| **No reduced-motion design** | Excludes users with vestibular sensitivity, migraine, ADHD. | Design static variant first; layer motion only in `no-preference` or replace motion under `reduce`. |
| **Overshoot/spring on serious actions** | Trivialises high-stakes moments and can feel unstable. | Save bounce for low-stakes expressive moments; use calm decelerating motion for financial, health, destructive, or precise tasks. |
| **Heavy smooth-scroll + WebGL for a content site** | Hurts INP/LCP, accessibility, battery, SEO; often hides thin thinking. | Earn the right to heavy tech: make the core experience fast and accessible; add WebGL only when it is the product or the central brand idea. |

## 8. Motion exercises

1. **Intent sentence.** For every animation in a project, write one sentence: "This animation exists to [feedback / continuity / hierarchy / explanation / expression / ambient], because [reason]." Delete or justify anything that fails the sentence.
2. **Enter/exit timing.** Implement a dialog or sheet with entry 300ms and exit 180–220ms using decelerate/accelerate curves. Compare with same-duration enter/exit. Which feels more responsive?
3. **Easing study.** Animate the same 24px slide-in with linear, ease-out, standard, and spring. Write which one matches your brand adjectives and why.
4. **Interrupt test.** Trigger an overlay, then immediately close it and reopen quickly; trigger a page transition and press back mid-way; click tabs rapidly. Fix any visual glitch, stuck state, or double-animation.
5. **Reduced-motion audit.** Turn on OS reduced motion. Reload every page. Is all content visible? Is essential feedback still perceivable without motion? Is the layout identical in structure?
6. **Slow-motion review.** Record a 300ms transition at 60fps and scrub it frame by frame (or watch at 0.25×). Does it start immediately? Does content cross-fade cleanly? Does it settle or bounce awkwardly? Does anything jump at the end?
7. **Low-end test.** Throttle CPU 4–6× and network to Fast 3G/Slow 4G. Where do animations jank or delay interaction? Simplify until the page feels responsive.

## 9. Motion checklist

- [ ] Every animation has a named job and is tied to an interaction, state change, or brand rule.
- [ ] Duration and easing tokens exist and are applied by intent (enter decelerate, exit accelerate, move standard/emphasized, spring only for low-stakes expression).
- [ ] Exits are faster than entries; no animation blocks the next user action.
- [ ] One focal motion per moment; shared elements/container continuity used with restraint.
- [ ] Feedback is immediate (press, focus, hover); focus never delayed or obscured by motion.
- [ ] Exit/dismiss direction matches entry; focus returns correctly; overlays are cancelable mid-transition.
- [ ] Enter/exit state changes don't shift layout; skeletons and reserved dimensions used.
- [ ] Scroll reveals do not hide content without JS; no scroll-jacking; keyboard/PgDn/Home/End/touch work normally.
- [ ] Reduced-motion variant designed and tested with OS setting: content visible, essential feedback preserved, no parallax/pinning/auto-motion.
- [ ] No auto-moving content >5s without pause/stop/hide (WCAG 2.2.2); no more than 3 flashes/second (2.3.1).
- [ ] Motion communicates through more than animation alone (text/state/focus also present).
- [ ] Transform/opacity preferred; JS libraries justified and lazy-loaded; INP and low-end device tests pass.
- [ ] Animations are interruptible, reversible, clean on unmount/route change, and free of memory/listener leaks.
- [ ] Page transitions work with back/forward, direct loads, and no-JS fallback; no blocking preloader.
- [ ] A one-sentence motion signature describes how the brand moves.

---

### Sources and further study for this chapter

- Frank Thomas & Ollie Johnston, *The Illusion of Life: Disney Animation* (1981); [Arlington Museum of Art: The Twelve Principles of Animation](https://arlingtonmuseum.org/explore-more/the-twelve-principles-of-animation); [Toon Boom: About the 12 Principles](https://helpcentre.toonboom.com/hc/en-ca/articles/57087608774931-About-the-12-Principles-of-Animation); [SIGGRAPH education: Principles of Traditional Animation Applied to Computer Animation](https://education.siggraph.org/static/HyperGraph/animation/character_animation/principles/prin_trad_anim.htm).
- Material Design 3: [Easing and duration — tokens & specs](https://m3.material.io/styles/motion/easing-and-duration/tokens-specs); [Applying easing and duration](https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration); [Transitions](https://m3.material.io/styles/motion/transitions); [Applying transitions](https://m3.material.io/styles/motion/transitions/applying-transitions); Material 1 [Motion principles](https://m1.material.io/motion/material-motion.html); Material 2 [Speed](https://material.io/design/motion/speed), [Choreography](https://m2.material.io/design/motion/choreography.html), [The motion system](https://material.io/design/motion/the-motion-system.html).
- Apple HIG: [Motion](https://developer.apple.com/design/human-interface-guidelines/motion).
- W3C/MDN: [MDN `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion); [WCAG 2.2 Pause, Stop, Hide 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html); [Three Flashes 2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html); [Animation from Interactions 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html); [C39: Using prefers-reduced-motion](https://www.w3.org/WAI/WCAG22/Techniques/css/C39); [SCR40](https://www.w3.org/WAI/WCAG22/Techniques/client-side-script/SCR40).
- Chrome for Developers: [Motion — Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion) (guidance on `no-preference` vs `reduce`); web.dev [prefers-reduced-motion: Sometimes less movement is more](https://web.dev/articles/prefers-reduced-motion).
- Observed inspiration sites: [Osmo Supply](https://www.osmo.supply/) (Vault, Page Transition Course, Easings, button pack with Eduard Bodak; scripts GSAP, ScrollTrigger, SplitText, CustomEase, Observer, Lenis, Barba observed 2026-12-22); [Annnimate](https://annnimate.com/) (187 components, 9 categories, provenance); [Smooothy](https://smooothy.federic.ooo/) (configuration, lerp/damp speed, events, WebGL utilities; `vallafederico/smooothy` on GitHub).
