# 05 · Interface & Interaction: Usefulness Before Decoration

> **The short version.** A product interface is a conversation between what a person wants and what a system can do. Your job is to make that conversation short, predictable, forgiving, and accessible. Design flows, states, and content — not isolated screens. Follow platform conventions unless you have a reason not to; give immediate feedback; prevent errors; make recovery obvious; and never treat accessibility as a final checklist.

## 1. The posture: calm, clear, in service

Apple's Human Interface Guidelines describe layout as grounding people in content from the moment they open an app: familiar relationships between controls and content help people use and discover features; negative space, grouping, and clear hierarchy keep essential information findable. The HIG's foundational themes are **hierarchy, harmony, consistency, and adaptability** — plus an explicit ethical stance that design should be inclusive, accessible from the start, and respectful of platform conventions.

Material Design 3 approaches the same problem through roles and systems: color roles, type roles (display, headline, title, body, label, each in large/medium/small plus emphasized variants — 30 styles in total), a grid adapting across compact/medium/expanded window classes, and motion patterns that connect states and views. Neither system is a style to paste onto everything. They are evidence of how senior teams turn principles into constraints.

**Useful interface design is decided by questions like these:**

- What is the person trying to accomplish on this screen, and what is the single most likely next action?
- What does the system know, and how does the person know the system knows?
- What happens when the data is missing, slow, wrong, too long, or in another language?
- Can someone complete the task with a keyboard, a screen reader, 200% zoom, one hand, or a slow connection?
- What does this control promise, and does it keep that promise immediately?

## 2. Platform conventions: what to take from each system

### Apple Human Interface Guidelines (iOS, iPadOS, macOS, watchOS, tvOS, visionOS)

Current at the time of writing (2026):

- **Typography:** recommended default/minimum sizes — iOS/iPadOS 17pt / 11pt; macOS 13pt / 10pt; tvOS 29pt / 23pt; visionOS 17pt / 12pt; watchOS 16pt / 12pt. Support text enlargement up to at least 200% (140% on watchOS). Minimise typeface count. Keep hierarchy when text sizes change.
- **Layout:** group related items; use negative space, background shapes, colours, materials, or separators to show relationships; give essential information enough space; align and indent to show hierarchy; adapt to size classes, orientation, window resizing, and multitasking.
- **Controls / touch:** general button hit region of at least **44×44pt** on iOS/iPadOS (60×60pt on visionOS). The accessibility table lists iOS default control size 44×44pt (minimum 28×28pt) and macOS default 28×28pt (minimum 20×20pt). Use native semantics where the platform expects them; don't shrink icon-only buttons below comfortable hit regions.
- **Colour:** colours must work in light, dark, and increased-contrast contexts; avoid using the same colour for different meanings; system colours adapt. Text contrast minimums reflect WCAG: 4.5:1 for text up to 17pt, 3:1 at ≥18pt or any bold size. (Platform guidance is not a substitute for WCAG conformance on the web.)
- **Motion:** purposeful, not gratuitous; optional; realistic feedback aligned with gestures; brief and precise; avoid motion as the only carrier of information. Provide alternatives via haptics/audio or static states where relevant.
- **Materials / hierarchy:** Apple's 2025–2026 language adds **Liquid Glass** as a functional layer for controls and navigation (e.g. tab bars, sidebars) that float above content, while **standard materials** belong in the content layer. The rule is not "glass everywhere"; it is "keep functional chrome distinct from content, and keep content legible."
- **Accessibility:** support larger text, reduced motion, sufficient contrast, VoiceOver names/traits/actions, switch control, captions, etc. Test with real assistive technology.

**Use Apple's HIG as a model of rigour, not as a skin.** A web app that copies iOS tab bars and SF-style typography without the iOS context usually gets the worst of both worlds.

### Material Design 3 (Android, web, cross-platform)

- **Colour:** baseline + dynamic colour schemes; 45+ colour roles (primary, secondary, tertiary, error, surfaces, on-*, containers, outline, inverse, scrim, shadow); algorithmic accessible pairings; light/dark themes. On the web, borrow the *role model*, not necessarily the tonal palette algorithm.
- **Type:** 15 baseline + 15 emphasized styles grouped into display/headline/title/body/label roles; use tokens, not ad-hoc sizes. Body large baseline: 16px/24px; labels 11–14px/16–20px; line-height ≈1.2 for large roles recommended.
- **Layout & density:** 8dp grid for components, 4dp grid for icons/type alignments; adaptive breakpoints/window size classes; margins and gutters change with size class.
- **Icons:** 24dp baseline (20, 24, 40, 48 optical sizes), 20dp live area, 2dp stroke at weight 400, keyline shapes (square 18×18, circle Ø20, vertical rectangle 16×20, horizontal 20×16); optical alignment and optical size matter more than pixel-perfect centring; consistent icon family.
- **Touch targets:** at least **48×48dp** (~9mm) for most platforms, with ~8dp spacing between targets; 44pt is Apple's recommendation. WCAG 2.2 AA requires at least 24×24 CSS px or adequate spacing/equivalent (see §8).
- **Motion:** transitions should follow reduced-motion settings, use subtle fades instead of slides/scales, disable decorative parallax/shape morphing; consistent transition types, stable layouts (skeletons, no jumps), unified direction.

### Web conventions (when neither native platform applies)

- Links navigate; buttons perform actions. Do not make a `<div>` clickable when a `<button>` or `<a>` is correct.
- Navigation is predictable: logo returns home; main nav in a consistent place; current page/location indicated.
- Browser expectations: back button works, URLs are meaningful, scroll works normally, `Cmd/Ctrl+F` works for text, focus visible, zoom works, forms autofill.
- Native controls (inputs, selects, checkboxes) have built-in keyboard and screen-reader behaviour. Restyle them without discarding their semantics.

## 3. The ten usability heuristics, translated into design moves

Jakob Nielsen's ten heuristics (1994, reviewed 2024) are broad rules of thumb, not checklists for every detail — but they remain the fastest expert-evaluation frame.

| Heuristic | What it means | Design moves |
| --- | --- | --- |
| **1. Visibility of system status** | Keep people informed with timely feedback. | Loading indicators tied to what's loading; optimistic UI with rollback; selected/current states; step progress; save status; confirmation of destructive actions; disabled + reason; skeleton layout stability. |
| **2. Match between system and the real world** | Speak the people's language; follow real-world conventions and logical order. | Use domain terms people use, not internal jargon; map controls spatially to reality (e.g. calendar, seat map); natural reading order; familiar icons with labels. |
| **3. User control and freedom** | Provide clear exits, undo, and redo. | Cancel/close/back everywhere; preserve drafts; undo for destructive/non-undoable-feeling actions; don't trap people in wizards; don't hijack back button; easy newsletter/consent/preferences exit. |
| **4. Consistency and standards** | Same words/actions mean the same thing; follow platform and product conventions. | One primary button style; consistent CTA naming; consistent placement of search, nav, help; consistent date/number formats; shared tokens/components. |
| **5. Error prevention** | Prevent mistakes before they happen. | Constrain inputs (date pickers, allowed formats), smart defaults, inline hints, confirmation for irreversible actions, disable impossible options with explanation, autosave, previews. |
| **6. Recognition rather than recall** | Make options and information visible; reduce memory load. | Persistent labels, visible context, recent items, autocomplete, compare views, show selected filters as chips, keep the user's place. |
| **7. Flexibility and efficiency of use** | Provide accelerators for experts without blocking novices. | Keyboard shortcuts, bulk actions, saved views, filters, sensible defaults, "skip to content", command menus, copy/paste support. |
| **8. Aesthetic and minimalist design** | Remove irrelevant information that competes with relevant information. | One primary action per view; progressive disclosure; remove decorative chrome from task surfaces; strong hierarchy; real content density matched to context. |
| **9. Help users recognise, diagnose, and recover from errors** | Plain-language error messages that identify the problem and suggest a solution. | Specific inline errors, error summary, preserve inputs, explain cause, offer next step, don't blame the person, don't use codes alone (or explain codes). |
| **10. Help and documentation** | Ideally unnecessary; when needed, easy to search and focused on the task. | Contextual help, examples, field hints, empty-state guidance, keyboard shortcut reference, searchable docs, contact/support routes. |

### Heuristic evaluation in practice

Use 3–5 evaluators independently (including someone familiar with accessibility), each walking the key tasks against the ten heuristics, logging: location, problem, heuristic, evidence, severity (0–4), recommendation. Then consolidate duplicates and rank. An expert review is fast and useful; it is **not** a substitute for testing with real people.

## 4. Information architecture and flows

### Start from the job, not the menu

1. **List top tasks** — the 3–7 things most people come to do (documented from research/evidence).
2. **Group by mental model** — card sorting/tree testing studies or evidence; use people's labels, not org-chart labels.
3. **Name things clearly.** The best nav label is the one users would use to describe the destination. Avoid clever internal names ("Solutions Hub", "Resources Center") when plain labels ("Pricing", "Guides", "Help") are more findable.
4. **Design entry points.** People arrive from search, ads, email, social, direct, and back buttons — not only the homepage. Each entry page must orient: where am I, what is this, what can I do next?
5. **Keep primary navigation short** — typically 4–7 primary items; group secondary items under clear labels or progressive disclosure. A mega-menu can work for large catalogues if it is organised around tasks/audiences and keyboard accessible.
6. **Show location.** Current page state in nav, breadcrumbs on deep hierarchies, page titles that match the link that led there. "Lostness" is a design failure.
7. **Multiple ways to find things** (WCAG 2.4.5): global navigation + search + internal links/sitemap for multi-page sites, except linear process steps.
8. **Flows include failure paths.** For each task, map happy path, empty state, loading, partial data, errors, permission denied, session expiry, and cancellation/return. The flow diagram is not finished when only the happy path is drawn.

### Page and flow spec checklist

- Primary task and primary CTA; secondary actions clearly subordinate.
- Entry points and expected contexts (search result, email link, deep link).
- Data needed and source; loading/empty/error/partial states.
- Permissions and authentication states; what happens if session expires.
- Destructive actions and undo/confirmation; data preservation.
- Keyboard path and focus order; focus target on navigation/transition.
- Responsive behavior: what collapses, what moves, what is hidden (and whether hiding loses meaning).
- Content: headings, labels, helper text, errors, buttons, metadata.

## 5. Components: anatomy, behavior, and states

A component is not a static rectangle. It is a **contract** between content, visual states, interaction behavior, and accessibility semantics. Design the contract, not the mock-up.

### The state matrix every component needs

Not every state applies to every component, but the matrix must be considered. Missing states are where AI-generated UIs most often break.

| State | Trigger | Visual / behavioural treatment | Semantic / implementation notes |
| --- | --- | --- | --- |
| **Default / rest** | Idle | Base appearance; affordance visible without hover. | Should be focusable if interactive with correct role. |
| **Hover** | Pointer over (pointer devices) | Subtle surface/ink change; cursor pointer only on interactive things. | Never essential content; must not "stick" on touch. |
| **Focus-visible** | Keyboard/programmatic focus | Clearly visible ring (≥2px, offset, ≥3:1 contrast; double ring if needed across backgrounds). | Use `:focus-visible` with fallback; focus must never be removed. Focus order follows visual/reading order. |
| **Active / pressed** | Pointer/touch down | Immediate tactile shift (darker, inset, slight scale ≤2%); release triggers action. | Do not wait for long animation before acknowledging press. |
| **Selected / current** | Toggle, tab, nav item, option | Not just colour: fill/border/check/weight + `aria-selected`, `aria-current`, or `checked` state. | State must be programmatically exposed. |
| **Disabled** | Temporarily unavailable | Muted but readable; cursor not-allowed; no hover/active. | Native `disabled` or `aria-disabled`; explain *why* and how to enable when possible. Avoid hiding critical actions behind opacity 0.3. |
| **Loading / busy** | Async action in flight | Keep width stable; spinner + "Saving…" or progress text; block double-submit. | `aria-busy="true"`, status text; keep focus stable; announce completion. |
| **Error / invalid** | Validation or failure | Border + icon + message near field; error summary; not colour alone. | `aria-invalid="true"`, `aria-describedby`; announce errors; preserve entries. |
| **Empty** | No data/items yet | Clear explanation + next step, not just an illustration. | Distinguish "nothing yet" from "no results" and "failed to load." |
| **Partial / stale** | Some data unavailable, cached, or delayed | Show what's available; mark stale/partial with timestamp/status; retry option. | Don't silently pretend data is complete. |
| **Success** | Action completed | Confirm outcome, what happens next, where to go; transient toast if safe, or persistent message if important. | `role="status"`/`aria-live` for transient messages; don't rely on toast disappearance for critical information. |
| **Read-only** | Viewable, not editable | Different from disabled: normal text, no edit affordance, still focusable/copyable. | `readonly` / `aria-readonly`. |

### Buttons and actions

- **Hierarchy:** one primary action per view/section; secondary actions use secondary/tertiary styles; destructive actions use danger styling and confirmation where appropriate. Avoid multiple filled buttons competing in one frame.
- **Labels:** verb + object, specific to outcome: "Save changes," "Start free trial", "Download invoice". Avoid "Submit", "Go", "OK", "Learn more" when the destination is known. Button label should match the confirmation ("Delete 3 plans" → "Deleted 3 plans").
- **Sizes / hit areas:** visual height 40–48px typical web; touch targets at least 44×44pt (iOS) / 48×48dp (Material) / 24×24 CSS px minimum (WCAG 2.2 AA with exceptions). Icon-only buttons need accessible names, tooltips, and generous hit areas (often 40–48px square even if the icon is 20–24px).
- **Icons in buttons:** icons should support the label, not replace it for anything non-obvious. Arrow icons usually point in the direction of the action/flow; don't animate arrows constantly.
- **Loading:** keep the button width; replace/augment label ("Saving…") with spinner, keep focus, prevent repeat submission; on failure restore the action and explain. Do not show a global spinner when only one component is busy.
- **Disabled buttons:** if a button is disabled, tell people what is missing ("Add an email to continue") rather than leaving them stuck. Consider leaving it enabled and showing validation on press instead.
- **Link vs button:** if it navigates to a URL, use `<a href>`; if it performs an action in the page (open modal, submit, toggle), use `<button>`. Never use a link as a JS button or vice versa.

### Forms

Forms are where trust and conversion are won or lost.

- **Labels:** persistent, visible labels above fields (or beside in dense desktop layouts) — not placeholder-only. Placeholder text disappears as soon as typing starts, fails accessibility, and lowers completion.
- **Structure:** one column by default; group related fields with visible headings/fieldsets; logical order; avoid asking for information twice in the same process (WCAG 3.3.7 Redundant Entry).
- **Input types & autocomplete:** use `type="email"`, `inputmode="numeric"`, `autocomplete="email"`, `"name"`, `"one-time-code"`, `"current-password"`, etc. to trigger the right mobile keyboard and browser autofill. (WCAG 1.3.5 Identify Input Purpose.)
- **Helper text:** explain *why* before the person types (e.g. why you need a phone number), input format, and constraints. Keep it visible or provide it at the point of need.
- **Validation timing:** validate on blur for formatting, on submit for required fields; don't shout an error while someone is still typing. On submit, show an error summary at top (focus it) and inline messages next to fields; link summary to fields.
- **Error copy:** what went wrong, how to fix it, preserve data, no blame, no codes alone. E.g. "That postcode doesn't look right. Check it's in the format SW1A 1AA." "We couldn't send your quote because the email bounced. Check the address or try again."
- **Required vs optional:** mark optional fields when most are required, or mark required when most are optional — pick the lower-friction convention. Don't rely on a red asterisk alone.
- **Progressive disclosure:** split long forms into meaningful steps with progress and the ability to go back without losing data. Don't split into so many micro-steps that progress feels endless.
- **Destructive and irreversible:** confirm with specifics ("This deletes the workspace and its 14 projects. This can't be undone."); offer undo where possible; never autoplay destructive actions.
- **Accessible authentication (WCAG 3.3.8):** don't require solving puzzles, memorising, transcribing codes, or performing cognitive tests unless an alternative/mechanism exists. Allow password managers/paste, show/hide password, support passkeys/OTP autofill, offer email links.
- **Success state:** say what happened, what happens next, and how to change/cancel. Don't just show a toast that disappears.

### Navigation, search, and menus

- **Primary nav:** clear, not overloaded, current page marked, consistent order. Mobile: a visible menu trigger with accessible name/state; focus handling inside drawers; Escape closes; return focus to trigger.
- **Header behavior:** sticky headers can be useful but must not obscure focused items (WCAG 2.4.11) or eat mobile viewport. If hiding on scroll, show immediately on scroll-up/focus.
- **Search:** visible when search is a primary task; label/placeholder describes what can be searched; suggestions should clarify scope; empty/no-results state helps refine; recent/popular queries help recall. Command palette (⌘K) is an accelerator, not a replacement for visible navigation.
- **Tabs:** only for parallel, related content views; not for sequential steps (use a stepper instead) and not for primary page navigation. Arrow keys move between tabs in WAI-ARIA tabs pattern; activation may be automatic or manual — keep consistent.
- **Accordions:** useful for FAQs and long secondary content; don't hide essential pricing/feature info needed for decision-making inside collapsed sections on desktop. Trigger must be a button with `aria-expanded`, focusable, keyboard-friendly.
- **Mega-menus:** need clear categories, keyboard navigability, hover-intent delay, click fallback on touch, Escape to close, focus returns; avoid giant menus that feel like a sitemap dump.

### Cards, lists, tables, and dashboards

- **Cards:** use when content is a meaningful, repeated unit with its own boundary. A card with a single link should have one obvious click target and a clear whole-card focus/click state (with care for nested interactive elements). Don't nest cards inside cards; don't give every card a shadow and rounded border by reflex. Avoid identical three-card marketing grids as a substitute for thinking.
- **Lists/tables:** numbers right-aligned, text left-aligned, consistent decimal precision, unit labels in headers, tabular numerals. Sticky headers aid long tables but must not cause focus obscuring. On small screens, choose an intentional pattern: horizontal scroll with clear affordance, priority-column reduction, or stacked key-value rows — not accidental clipping.
- **Dashboards:** answer "what should I do now?" not "here are 20 charts." Prioritise summary/status, exceptions, actions. Avoid 12 equal KPI cards with no hierarchy. Show time period, source, freshness, and empty/error states. Every chart needs a clear title stating the insight, not just the metric name.
- **Toasts / notifications:** transient, non-critical confirmations only; they must not auto-dismiss if they contain an action/information people need. Use `role="status"`/`aria-live="polite"` for updates; error summaries may use assertive announcing with care. Make them dismissible and not cover focused elements.

### Modals, sheets, and dialogs

- Use a modal only when the task demands focused interruption (confirmation, short form, detail that preserves context) and inline/side-panel alternatives won't do.
- Use native `<dialog>` or an accessible library: `role="dialog"`/`aria-modal="true"`, accessible name via `aria-labelledby`, initial focus on the first meaningful control (or heading), focus trapped within while open, Escape closes, backdrop click closes only if no data is lost, focus returns to trigger on close, background scroll locked without layout jump, underlying content inert.
- Don't put critical information only in a modal. Don't stack modals. On mobile, bottom sheets can be more ergonomic than centered dialogs, but must be scrollable, dismissible, and not clipped by keyboards.
- Avoid "fake" modal patterns that visually dim the page but leave background controls keyboard-focusable.

## 6. Empty, loading, error, and edge states

A product is only as good as its non-happy paths. Design these before polishing the hero:

- **First-use / empty:** explain what this space is for, what will appear, and one clear action. Avoid empty illustrations with no path forward.
- **Loading:** prefer skeletons shaped like the final content for page-level loads (reduces perceived wait and CLS); for action-level, inline busy state. Avoid spinners that replace entire layouts; avoid showing "0 items" while data loads; avoid layout shift when content arrives. Do not fake loading progress.
- **Errors:** distinguish user input errors, system errors, offline/timeouts, permission errors, not-found, and rate limits. Each needs a specific message and next step (retry, edit, contact support, sign in). Include a reference code only as an optional detail, alongside a human explanation. Preserve user work; avoid dead ends.
- **Offline / slow network:** show connection state, allow retry, don't lose draft entries; avoid blocking entire experiences unnecessarily.
- **Permission / auth:** explain why access is needed at the moment it is needed, not as a wall at first launch; offer a path to request access or switch accounts.
- **Long/short content stress:** test 2-character names, 120-character names, 40-word labels, missing avatars, huge numbers, zero, negative, multi-currency, long URLs, emoji, RTL text, CJK. Ensure truncation has tooltips/full access (not as the only way for essential data).

## 7. Onboarding, trust, and settings

- **Time to first value** beats feature tours. Let people do the core job quickly; defer account creation/profile completion until value is visible where the business allows.
- **Progressive disclosure:** teach in context when a feature is first relevant; a five-screen carousel on first open is usually skipped. Onboarding checklists can work when they show real progress and allow skipping.
- **Permissions:** ask just-in-time with a plain-language reason ("Allow notifications so we can alert you when a payment fails") rather than requesting everything upfront.
- **Trust markers:** real security/privacy explanations, clear pricing, cancellation terms, contact routes, real testimonials with names/photos used with permission. Trust is built by removing surprises, not by adding padlock icons.
- **Settings:** group by mental model; make changes take effect immediately or clearly show a Save/Discard state; explain consequences of destructive toggles; persist preferences; don't hide essential controls only in account settings.

## 8. Accessibility: the baseline for every interface

Accessibility is not a separate project; it is part of every decision. The baseline for web work is **WCAG 2.2 Level AA**, the current W3C Recommendation. Native platform apps should follow platform accessibility APIs (VoiceOver, TalkBack, etc.) with equivalent intent.

### Key WCAG 2.2 AA obligations at a glance

This is a working summary, not legal advice. Grouped by the four POUR principles; verify against the current specification.

**Perceivable**
- **1.1.1 Non-text Content (A):** meaningful images have equivalent alt text; decorative images are ignored (`alt=""`); icon-only controls have accessible names.
- **1.2.x Captions/Audio Description (A/AA):** captions for recorded/live audio-video; audio description for prerecorded visual info; transcripts where required.
- **1.3.1 Info and Relationships (A):** headings, lists, tables, labels, and groups are conveyed in code, not only visually.
- **1.3.5 Identify Input Purpose (AA):** autocomplete tokens for common personal data fields.
- **1.4.1 Use of Color (A):** colour isn't the only meaning carrier.
- **1.4.3 Contrast (AA):** 4.5:1 text, 3:1 large text.
- **1.4.4 Resize Text (AA):** 200% zoom without loss.
- **1.4.5 Images of Text (AA):** real text, not screenshots of text (except logos/essential).
- **1.4.10 Reflow (AA):** 320px equivalent width with no 2D scrolling (except content needing 2D, e.g. maps/data tables).
- **1.4.11 Non-text Contrast (AA):** 3:1 for control states and meaningful graphics.
- **1.4.12 Text Spacing (AA):** survives increased spacing overrides.
- **1.4.13 Content on Hover or Focus (AA):** tooltips/popovers are dismissible (Escape), hoverable, and persistent until dismissed/unfocused.

**Operable**
- **2.1.1 Keyboard (A):** all functionality operable via keyboard; custom controls implement expected keys.
- **2.1.2 No Keyboard Trap (A):** focus can leave any component with standard keys.
- **2.1.4 Character Key Shortcuts (A):** single-key shortcuts can be turned off/remapped or work only on focus.
- **2.2.1 Timing Adjustable (A):** time limits can be extended/turned off (exceptions for real-time limits).
- **2.2.2 Pause, Stop, Hide (A):** moving/auto-updating content lasting >5s can be paused/stopped/hidden if it starts automatically and runs alongside other content.
- **2.3.1 Three Flashes or Below Threshold (A):** no content flashing >3 times/second.
- **2.4.1 Bypass Blocks (A):** skip link/landmarks/main content shortcut.
- **2.4.3 Focus Order (A):** focus order preserves meaning and operation.
- **2.4.4 Link Purpose (A):** link text + context explain destination; avoid "click here."
- **2.4.6 Headings and Labels (AA):** descriptive.
- **2.4.7 Focus Visible (AA):** visible focus indicator.
- **2.4.11 Focus Not Obscured — Minimum (AA, new in 2.2):** focused component is at least partly visible; no sticky header/banner entirely hides it.
- **2.5.7 Dragging Movements (AA, new in 2.2):** any drag interaction has a single-pointer alternative (click/tap) unless dragging is essential.
- **2.5.8 Target Size — Minimum (AA, new in 2.2):** pointer targets ≥24×24 CSS px, or adequate spacing (24px-diameter circles centred on targets don't overlap other targets), or equivalent/inline/UA/essential exceptions. Note: AAA 2.5.5 asks 44×44; Apple asks 44×44pt, Material 48×48dp. Aim for 44–48px where practical.

**Understandable**
- **3.1.1 Language of Page (A)** and **3.1.2 Language of Parts (AA):** correct `lang` attributes.
- **3.2.3 Consistent Navigation (AA)** and **3.2.4 Consistent Identification (AA):** same things named and located consistently.
- **3.2.6 Consistent Help (A, new in 2.2):** help mechanisms appear in a consistent relative order across pages.
- **3.3.1 Error Identification (A):** errors described in text.
- **3.3.2 Labels or Instructions (A):** labels/instructions provided for input.
- **3.3.3 Error Suggestion (AA):** suggest corrections where known.
- **3.3.4 Error Prevention (Legal/Financial/Data) (AA):** reversible/checked/confirmed for important submissions.
- **3.3.7 Redundant Entry (A, new in 2.2):** don't ask for the same information twice in a process (unless re-entering is essential or auto-filled).
- **3.3.8 Accessible Authentication — Minimum (AA, new in 2.2):** no cognitive function test (remembering, transcribing, puzzle) for login unless alternative/assistance exists; allow paste/password managers; object-recognition/cognitive alternatives.

**Robust**
- **4.1.2 Name, Role, Value (A):** custom controls have accessible names, roles, states, and property changes exposed to assistive tech.
- **4.1.3 Status Messages (AA):** important status changes are announced without moving focus (e.g. `role="status"`/`aria-live`), when not focusable.

### Manual accessibility test protocol

Automated tools catch only a minority of issues. Run all of these before shipping:

1. **Keyboard only:** unplug/tab away from mouse. Can you reach and operate every control? Is focus always visible? Is the order logical? Does Escape close overlays and return focus? Any traps?
2. **Screen reader smoke test:** VoiceOver/Safari (macOS/iOS), NVDA + Firefox/Chrome (Windows), or TalkBack (Android). Navigate landmarks/headings, fill a form, submit, check errors and status announcements. Are icon-only controls named? Are charts/labels understandable? (Some screen reader bugs are browser-specific.)
3. **Zoom & reflow:** 200% text zoom; 400% browser zoom (320 CSS px) on key pages. Check clipped text, horizontal scrolling, hidden controls.
4. **Text spacing bookmarklet/override:** line-height 1.5, paragraph spacing 2em, letter spacing 0.12em, word spacing 0.16em. Nothing should clip.
5. **Reduced motion:** OS reduced-motion setting on. No parallax, auto-scroll, large slide/scale, or essential info conveyed only by animation.
6. **Colour & contrast:** scan every text/background pair and control state; greyscale/CVD simulation; dark and light; forced-colors/high-contrast mode if target allows.
7. **Forms:** placeholder-free labels, autocomplete, error summary + inline errors, no redundant entry, paste allowed in password/OTP fields, no cognitive puzzle without alternative.
8. **Touch:** target size, spacing, orientation lock off unless essential, gestures have simple alternatives, content doesn't rely on hover.
9. **Content:** heading hierarchy, descriptive links, meaningful alt text, captions/transcripts, plain language, page language.
10. **Motion/photosensitivity:** no >3 flashes/sec; pause controls for auto-moving content; no uncontrolled motion.

Accessibility is also a craft opportunity: constraints such as keyboard focus, contrast, and reduced motion produce clearer, more coherent interfaces for everyone.

## 9. AI defaults and failure modes in interfaces

| Default / failure | What it looks like | Why it fails | Better move |
| --- | --- | --- | --- |
| **Screens instead of states** | Beautiful default mockups; no loading/empty/error/partial states. | Real products spend much of their life in non-happy states. | Design the state matrix first for every component and priority flow. |
| **Card-grid product thinking** | Three feature cards, six identical dashboard KPI cards, card-in-card. | Equal weight destroys prioritisation; UI looks like a landing page template. | Lead with the primary task/status; group by user job; vary hierarchy by importance. |
| **Icon-only toolbars** | Unlabelled 16px icons, ambiguous symbols. | Recall burden, inconsistent meanings, inaccessible names. | Labels or tooltips + accessible names; 20–24px icons in 40–48px hit areas. |
| **Placeholder-only forms** | Labels disappear while typing; no helper text. | Accessibility and completion failure. | Persistent labels, helper text, autocomplete, inline errors. |
| **Disabled primary CTA** | Greyed "Continue" with no reason. | Dead end; users can't tell what's missing. | Explain requirements; validate on press; enable with clear error. |
| **Everything is a modal** | Modals for details, forms, confirmations, onboarding. | Breaks flow, focus management, mobile keyboards. | Inline expansion, side panels, dedicated pages; reserve modals for focused interruption. |
| **Toast as the only feedback** | Critical success/error only in a disappearing toast. | Missed by screen readers and distracted users. | Persistent inline confirmation/summary for important outcomes; toasts only for low-stakes confirmation. |
| **Hover-only affordances** | Actions/key info appear only on mouseover. | Touch and keyboard users lose access. | Always-visible affordances on touch/keyboard; hover as enhancement. |
| **Tiny targets** | 28px icon buttons with 12px icons, close buttons in corners. | Motor accessibility failure; frustration. | ≥44–48px target where feasible, ≥24px absolute WCAG floor; generous spacing. |
| **Invented dashboards** | Charts with no axis labels, fake live data, "98% faster" claims. | Generic, misleading, unusable. | Real data semantics, labels, sources, time periods, empty/loading/error states. |
| **Fake personalization / dark patterns** | Pre-checked consent, hidden fees, confirmshaming, roach-motel cancellation. | Erodes trust and may be unlawful. | Honest defaults, symmetric cancel/sign-up effort, plain terms. |

## 10. Interface exercises

1. **State matrix drill.** Pick a button, a text field, and a data card. Fill in every applicable state from §5 with visual treatment, copy, and semantic requirements. Implement at least focus-visible, loading, error, and disabled states.
2. **Flow autopsy.** Choose a signup/checkout flow. Map every step including errors, empty states, back navigation, session expiry, and return visits. Mark one place where the flow can be shortened or made more forgiving.
3. **Keyboard-only hour.** Use a site you admire for 30–60 minutes without a mouse. Note every focus failure; then inspect its focus styles. What does it teach?
4. **Rewrite five errors.** Collect five error messages from real products and rewrite them using the error formula. What information was missing in the originals?
5. **Widget critique.** Evaluate a dashboard or admin UI using the 10 heuristics and the state matrix. What is the single highest-severity issue? Propose a fix that removes something rather than adding.
6. **Convention deviation memo.** Pick one convention you want to break (e.g. unusual nav, non-standard form). Write the user benefit, the cost, and how you'll test whether it's worth it.

## 11. Interface checklist

- [ ] Primary task per screen/flow is explicit; one primary action; secondary actions clearly subordinate.
- [ ] Platform conventions followed or deliberately deviated with justification; web semantics correct (`a` vs `button`, labels, landmarks).
- [ ] Flow map covers happy path, loading, empty, partial, error, permission, session expiry, cancel/return.
- [ ] State matrix completed for every interactive component; no "default only" components.
- [ ] Forms: persistent labels, autocomplete, helper text, accessible validation, error summary, preserved data, no redundant entry, accessible auth.
- [ ] Touch targets meet 44–48px where feasible (≥24px WCAG minimum + adequate spacing).
- [ ] Focus visible everywhere, focus order logical, overlays trap and restore focus, sticky elements don't obscure focus.
- [ ] Screen reader names/roles/states correct; status messages announced.
- [ ] Empty/loading/error/success states have clear copy and next steps; no dead ends.
- [ ] Content stress tests passed (long/short/zero/many/localized/RTL/CJK/currency/dates).
- [ ] WCAG 2.2 AA audit run and documented; dark mode, 200% zoom, 320px reflow, reduced motion verified.
- [ ] No dark patterns; destructive actions explicit; consent/pricing/cancellation honest.
- [ ] Interface has a coherent visual hierarchy and brand voice — usefulness and beauty are not opposites.

---

### Sources and further study for this chapter

- Apple Human Interface Guidelines: [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles); [Layout](https://developer.apple.com/design/human-interface-guidelines/layout); [Typography](https://developer.apple.com/design/human-interface-guidelines/foundations/typography); [Color](https://developer.apple.com/design/human-interface-guidelines/color); [Motion](https://developer.apple.com/design/human-interface-guidelines/motion); [Materials](https://developer.apple.com/design/human-interface-guidelines/materials); [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility); [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons).
- Material Design 3: [Color roles](https://m3.material.io/styles/color/roles); [Typography](https://m3.material.io/styles/typography); [Icons](https://m3.material.io/styles/icons/designing-icons); [Grids & spacing](https://m3.material.io/foundations/layout/grids-spacing/grids); [Designing: structure / target sizes](https://m3.material.io/foundations/designing/structure); [Accessibility designing](https://m3.material.io/foundations/accessible-design/accessibility-basics).
- Nielsen Norman Group: [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) (Jakob Nielsen, 1994; reviewed 2024); [Heuristic Evaluations: How to Conduct](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation); [Error-Message Guidelines](https://www.nngroup.com/articles/error-message-guidelines/).
- W3C, [WCAG 2.2](https://www.w3.org/TR/wcag22); [What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/); [Understanding Target Size (Minimum) 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum); [Understanding Focus Not Obscured (Minimum) 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum); [Understanding Dragging Movements 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements); [Accessible Authentication 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum).
- Design system state references: [Texas Design System: Interaction States](https://dir.texas.gov/txds/accessibility/interaction-states); [Agriculture Design System: Loading, empty and error states](https://design-system.agriculture.gov.au/patterns/loading-error-empty-states).
- Android Accessibility Help: [Touch target size](https://support.google.com/accessibility/android/answer/7101858?hl=en).
