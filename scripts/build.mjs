#!/usr/bin/env node
/**
 * Atelier static site build — no external dependencies.
 * Renders Markdown docs, playbooks, templates and references into `site/`,
 * copies static assets, and builds `site/assets/search.json`.
 *
 * Usage: node scripts/build.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'site-src');
const OUT = path.join(ROOT, 'site');

/* ------------------------------------------------------------------ *
 * Manifest — order here is sidebar & pager order
 * ------------------------------------------------------------------ */

const DOCS = [
  // Start here
  { file: 'design/00-orientation.md', slug: 'orientation', kind: 'Chapter', label: '00', group: 'Start here', part: 'I · Ground', nav: 'Orientation', title: '00 · Orientation: How a Designer Thinks', summary: 'Design as a decision system, the five capabilities of a senior designer, five laws for working agents, and how to use this manual.' },
  { file: 'AGENTS.md', slug: 'agent-contract', kind: 'Operating contract', label: 'AG', group: 'Start here', part: 'Operating contract', nav: 'Agent contract', title: 'AGENTS.md — Design Operating Contract', summary: 'The canonical, machine-facing rules for any AI agent working on design-facing tasks: read first, diverge, decide, build systems, prove in critique.' },

  // II Form
  { file: 'design/01-foundations.md', slug: 'foundations', kind: 'Chapter', label: '01', group: 'II · Form', part: 'II · Form', nav: 'Foundations', title: '01 · Foundations: Perception, Order & Composition', summary: 'Gestalt, CRAP, hierarchy, grids, proportion without mysticism, balance, rhythm, whitespace, architecture lessons, and seven composition archetypes.' },
  { file: 'design/02-typography.md', slug: 'typography', kind: 'Chapter', label: '02', group: 'II · Form', part: 'II · Form', nav: 'Typography', title: '02 · Typography: The Voice You Can Hear', summary: 'Anatomy, classification, choosing and pairing type, modular scales, a role table with numbers, display craft, loading, and the typographic tells of generic work.' },
  { file: 'design/03-color.md', slug: 'color', kind: 'Chapter', label: '03', group: 'II · Form', part: 'II · Form', nav: 'Colour', title: '03 · Colour: Light, Meaning & Contrast', summary: 'Colour relativity, OKLCH, palette roles, WCAG 2.2 and APCA, colour-vision deficiency, dark mode, cultural meaning, data visualization, and a disciplined workflow.' },

  // III Meaning & Use
  { file: 'design/04-research-content.md', slug: 'research-content', kind: 'Chapter', label: '04', group: 'III · Meaning & Use', part: 'III · Meaning & Use', nav: 'Research & content', title: '04 · Research, Content & Meaning: Designing From Evidence', summary: 'Human-centered commitments, JTBD, research methods, synthesis, HEART metrics, usability testing, GOV.UK-informed content design, UX writing, and an agent protocol for when there are no users to ask.' },
  { file: 'design/05-interface.md', slug: 'interface', kind: 'Chapter', label: '05', group: 'III · Meaning & Use', part: 'III · Meaning & Use', nav: 'Interface & interaction', title: '05 · Interface & Interaction: Usefulness Before Decoration', summary: 'Apple HIG, Material 3 and web conventions; usability heuristics; IA and flows; component state matrices; forms, navigation, edge states; and the WCAG 2.2 AA working checklist.' },
  { file: 'design/06-motion.md', slug: 'motion', kind: 'Chapter', label: '06', group: 'III · Meaning & Use', part: 'III · Meaning & Use', nav: 'Motion & time', title: '06 · Motion & Time: Animation as Explanation', summary: 'What motion is for, duration and easing tokens, choreography, page and scroll behaviour, a designed reduced-motion state, performance, and motion defaults to avoid.' },

  // IV Identity & World
  { file: 'design/07-branding.md', slug: 'branding', kind: 'Chapter', label: '07', group: 'IV · Identity & World', part: 'IV · Identity & World', nav: 'Brand & identity', title: '07 · Brand & Identity: Making Meaning Specific', summary: 'Brand as gut feeling, positioning and onlyness, Kapferer and Aaker models, personality with caveats, verbal identity, distinctive assets, logo craft, guidelines, digital brand, and rebrands.' },
  { file: 'design/08-art-direction.md', slug: 'art-direction', kind: 'Chapter', label: '08', group: 'IV · Identity & World', part: 'IV · Identity & World', nav: 'Art direction & imagery', title: '08 · Art Direction & Imagery: Showing, Not Decorating', summary: 'The eight art-direction decisions, photography briefs, illustration systems, iconography, data and generative visuals, image performance, and the AI-default visual language.' },

  // V System & Build
  { file: 'design/09-systems-tokens.md', slug: 'systems-tokens', kind: 'Chapter', label: '09', group: 'V · System & Build', part: 'V · System & Build', nav: 'Systems & tokens', title: '09 · Systems & Tokens: Making Quality Repeatable', summary: 'Three-tier tokens and the DTCG 2025.10 spec, naming, theme maps, component anatomy and state contracts, documentation, governance, QA, and system failure modes.' },
  { file: 'design/10-web-craft.md', slug: 'web-craft', kind: 'Chapter', label: '10', group: 'V · System & Build', part: 'V · System & Build', nav: 'Web craft', title: '10 · Web Craft: Where the Design Actually Ships', summary: 'Semantic HTML, CSS architecture, container queries, progressive JavaScript, Core Web Vitals and budgets, fonts, metadata, a QA matrix, and code patterns worth keeping.' },

  // VI Judgment & Reference
  { file: 'design/11-divergence.md', slug: 'divergence', kind: 'Chapter', label: '11', group: 'VI · Judgment & Reference', part: 'VI · Judgment & Reference', nav: 'Anti-generic & divergence', title: '11 · Anti-Generic & Divergence: Escaping the Statistical Average', summary: 'Why AI converges, the Default Audit, seven axes of art direction, the Three-Direction Engine, a full Ridge worked example, signature ideas, ethical reference use, and better prompts.' },
  { file: 'design/12-critique.md', slug: 'critique', kind: 'Chapter', label: '12', group: 'VI · Judgment & Reference', part: 'VI · Judgment & Reference', nav: 'Critique & iteration', title: '12 · Critique & Iteration: How Taste Becomes Judgment', summary: 'The senior loop, a six-step critique protocol, eighteen critique instruments, rubrics and severity, diagnostic table, case studies, AI self-critique, and the manual’s own iteration log.' },
  { file: 'design/13-inspiration.md', slug: 'inspiration', kind: 'Chapter', label: '13', group: 'VI · Judgment & Reference', part: 'VI · Judgment & Reference', nav: 'Working with inspiration', title: '13 · Working with Inspiration: The Ten Sources, and How to Use Them', summary: 'What MaxiBestOf, Annnimate, Osmo, Smooothy, Details.so, Dribbble, Awwwards, SiteOfSites, Siteinspire and Google Fonts are actually good for — observed, annotated, with a 90-minute research sprint.' },
  { file: 'design/14-glossary.md', slug: 'glossary', kind: 'Chapter', label: '14', group: 'VI · Judgment & Reference', part: 'VI · Judgment & Reference', nav: 'Glossary', title: '14 · Glossary: The Working Vocabulary', summary: 'A shared language for design decisions, from APCA and art direction to z-index scales and zoom.' },

  // Playbooks
  { file: 'playbooks/README.md', slug: 'playbooks', kind: 'Playbook index', label: 'PB', group: 'Playbooks', part: 'Playbooks', nav: 'Playbooks index', title: 'Playbooks: Step-by-Step Operating Procedures', summary: 'The seven playbooks and the universal loop: frame, study, diverge, decide, build, critique, refine, ship, learn.' },
  { file: 'playbooks/new-project.md', slug: 'playbook-new-project', kind: 'Playbook', label: 'P1', group: 'Playbooks', part: 'Playbooks', nav: 'New project, end to end', title: 'Playbook · New Project, End to End', summary: 'Phases from contract and constraints through research, divergence, systemising, a vertical slice, critique loops, and post-launch learning.' },
  { file: 'playbooks/landing-page.md', slug: 'playbook-landing-page', kind: 'Playbook', label: 'P2', group: 'Playbooks', part: 'Playbooks', nav: 'Landing page', title: 'Playbook · Landing Page', summary: 'One audience, one promise, one conversion: content-first proof, three directions, section anatomy, hero craft, build checks, and definition of done.' },
  { file: 'playbooks/product-ui.md', slug: 'playbook-product-ui', kind: 'Playbook', label: 'P3', group: 'Playbooks', part: 'Playbooks', nav: 'Product UI & flows', title: 'Playbook · Product UI & App Flows', summary: 'Design flows and state matrices, not screens: IA, component contracts, forms, empty/loading/error states, responsive adaptation, usability testing, and done criteria.' },
  { file: 'playbooks/brand-identity.md', slug: 'playbook-brand-identity', kind: 'Playbook', label: 'P4', group: 'Playbooks', part: 'Playbooks', nav: 'Brand identity', title: 'Playbook · Brand Identity', summary: 'Strategy first, verbal identity, three territories, evaluation, the complete identity system, usable guidelines, and rollout for rebrands.' },
  { file: 'playbooks/redesign.md', slug: 'playbook-redesign', kind: 'Playbook', label: 'P5', group: 'Playbooks', part: 'Playbooks', nav: 'Redesign', title: 'Playbook · Redesign Without Throwing Away What Works', summary: 'Diagnose the real trigger, audit evidence and brand equity, choose refresh/restructure/rebrand, migrate safely, and measure against baseline.' },
  { file: 'playbooks/design-review.md', slug: 'playbook-design-review', kind: 'Playbook', label: 'P6', group: 'Playbooks', part: 'Playbooks', nav: 'Design review & self-critique', title: 'Playbook · Design Review & Self-Critique', summary: 'Prepare evidence, run a structured review, write a useful report, and execute an AI self-critique loop with severity and stop rules.' },
  { file: 'playbooks/coding-agent-workflow.md', slug: 'playbook-agent-workflow', kind: 'Playbook', label: 'P7', group: 'Playbooks', part: 'Playbooks', nav: 'Coding-agent workflow', title: 'Playbook · How a Coding Agent Should Use This Repository', summary: 'Task classification, required reading, design-notes artefacts, the render-and-critique loop, hard rules, and honest handoff for any AI coding agent.' },
  { file: 'playbooks/source-and-remix-assets.md', slug: 'playbook-source-remix', kind: 'Playbook', label: 'P8', group: 'Playbooks', part: 'Playbooks', nav: 'Source & remix assets', title: 'Playbook · Source & Remix Assets Like an Artist', summary: 'Why and how to source real images, 3D models, textures, icons, fonts and code under usable licences, then crop, grade, re-light, composite and credit them — with a verified source directory, good-theft rules and a 3D delivery budget.' },

  // Templates
  { file: 'templates/README.md', slug: 'templates', kind: 'Template index', label: 'TB', group: 'Templates', part: 'Templates', nav: 'Templates index', title: 'Templates: Thinking on Paper', summary: 'The ten working templates and the minimum viable set for a landing page.' },
  { file: 'templates/creative-brief.md', slug: 'template-creative-brief', kind: 'Template', label: 'T1', group: 'Templates', part: 'Templates', nav: 'Creative brief', title: 'Creative Brief', summary: 'Frame the request behind the request: audience, JTBD, positioning, promise, proof, constraints, success, trade-offs, and assumptions.' },
  { file: 'templates/brand-strategy-canvas.md', slug: 'template-brand-strategy', kind: 'Template', label: 'T2', group: 'Templates', part: 'Templates', nav: 'Brand strategy canvas', title: 'Brand Strategy Canvas', summary: 'Market context, positioning/onlyness, Kapferer prism, Aaker perspectives, personality, voice, message architecture, and governance.' },
  { file: 'templates/content-model.md', slug: 'template-content-model', kind: 'Template', label: 'T3', group: 'Templates', part: 'Templates', nav: 'Content model & inventory', title: 'Content Model & Inventory', summary: 'User needs, page inventory, core copy sheet, content types, stress-test strings, voice, metadata, and verification.' },
  { file: 'templates/reference-analysis.md', slug: 'template-reference-analysis', kind: 'Template', label: 'T4', group: 'Templates', part: 'Templates', nav: 'Reference analysis', title: 'Reference Analysis', summary: 'Describe before judging, extract principles, state what not to copy, and synthesise a reference board.' },
  { file: 'templates/direction-card.md', slug: 'template-direction-card', kind: 'Template', label: 'T5', group: 'Templates', part: 'Templates', nav: 'Direction card', title: 'Direction Card', summary: 'A complete art-direction card across seven axes, signature idea, risks, and score.' },
  { file: 'templates/page-spec.md', slug: 'template-page-spec', kind: 'Template', label: 'T6', group: 'Templates', part: 'Templates', nav: 'Page / screen spec', title: 'Page / Screen Spec', summary: 'A page contract: purpose, content, composition, responsive behaviour, states, accessibility, performance, and acceptance criteria.' },
  { file: 'templates/decision-log.md', slug: 'template-decision-log', kind: 'Template', label: 'T7', group: 'Templates', part: 'Templates', nav: 'Decision log', title: 'Design Decision Log', summary: 'Record decisions, options, rationale, trade-offs, revisit triggers, open questions, and assumptions.' },
  { file: 'templates/critique-scorecard.md', slug: 'template-critique-scorecard', kind: 'Template', label: 'T8', group: 'Templates', part: 'Templates', nav: 'Critique & scorecard', title: 'Critique & Scorecard', summary: 'Evidence checklist, description, Awwwards lens, working rubric, priority issues, root causes, and stop decision.' },
  { file: 'templates/accessibility-audit.md', slug: 'template-accessibility-audit', kind: 'Template', label: 'T9', group: 'Templates', part: 'Templates', nav: 'Accessibility audit', title: 'Accessibility Audit (WCAG 2.2 AA Working Checklist)', summary: 'POUR-organised working checklist, manual test log, and summary for a real WCAG 2.2 AA audit.' },
  { file: 'templates/retrospective.md', slug: 'template-retrospective', kind: 'Template', label: 'T10', group: 'Templates', part: 'Templates', nav: 'Design retrospective', title: 'Design Retrospective', summary: 'Turn shipped outcomes and mistakes into transferable judgment, process improvements, and evidence-backed updates to the manual.' },
  { file: 'templates/asset-ledger.md', slug: 'template-asset-ledger', kind: 'Template', label: 'T11', group: 'Templates', part: 'Templates', nav: 'Asset ledger & credits', title: 'Asset Ledger & Credits', summary: 'Record every sourced image, 3D model, texture, icon, font, sound or code asset: source, creator, licence, date, required attribution, modifications, restrictions and status — plus a credits file and pre-launch audit.' },

  // References
  { file: 'references/source-ledger.md', slug: 'source-ledger', kind: 'Reference', label: 'R1', group: 'References', part: 'References', nav: 'Source ledger', title: 'Source Ledger', summary: 'Annotated, evidence-labelled sources behind the manual: the ten inspiration platforms, standards, research, practitioner guidance, field studies, books, and known gaps.' },
  { file: 'references/learning-log.md', slug: 'learning-log', kind: 'Reference', label: 'R2', group: 'References', part: 'References', nav: 'Learning log', title: 'Learning Log: What Changed in My Understanding', summary: 'Twelve starting assumptions, the evidence that challenged them, what changed, and what remains uncertain.' },
];

/* ------------------------------------------------------------------ *
 * Utilities
 * ------------------------------------------------------------------ */

const escapeHtml = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const escapeAttr = (s = '') => escapeHtml(s).replace(/`/g, '&#96;');

function stripInline(s = '') {
  return s
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*([^*\n]+?)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function slugify(s = '') {
  return stripInline(s)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section';
}

function normalizeInline(s = '') {
  return String(s).replace(/[ \t]+/g, ' ').trim();
}

/* ------------------------------------------------------------------ *
 * Markdown → HTML
 * ------------------------------------------------------------------ */

function splitTableRow(line) {
  let s = line.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  const cells = [];
  let current = '';
  let inCode = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '`') { inCode = !inCode; current += ch; continue; }
    if (ch === '\\' && s[i + 1] === '|') { current += '|'; i++; continue; }
    if (ch === '|' && !inCode) { cells.push(current.trim()); current = ''; continue; }
    current += ch;
  }
  cells.push(current.trim());
  return cells;
}

function isSeparatorRow(line) {
  if (!line || !line.includes('-') || !line.includes('|')) return false;
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c.trim()));
}

function isTableStart(lines, i) {
  if (i + 1 >= lines.length) return false;
  const a = lines[i].trim();
  const b = lines[i + 1].trim();
  if (!a.includes('|') || !b.includes('|')) return false;
  if (!isSeparatorRow(b)) return false;
  return splitTableRow(a).length === splitTableRow(b).length;
}

function resolveHref(href, ctx) {
  const raw = href.trim();
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith('#') || raw.startsWith('//')) {
    return { href: raw, external: /^https?:\/\//i.test(raw) };
  }
  const md = raw.match(/^([^#?]+\.md)(#.*)?$/i);
  if (!md) return { href: raw, external: /^https?:\/\//i.test(raw) };
  const relFile = md[1];
  const hash = md[2] || '';
  let resolved = path.posix.normalize(path.posix.join(path.posix.dirname(ctx.sourceFile), relFile));
  resolved = resolved.replace(/^\.\//, '');
  const target = ctx.fileToDoc.get(resolved);
  if (target) return { href: `${target.slug}.html${hash}`, external: false };
  // All .md links should resolve to a rendered document. Warn so gaps are visible.
  console.warn(`[link] Could not resolve "${raw}" from ${ctx.sourceFile}`);
  return { href: raw, external: false };
}

function makeInline(ctx) {
  return function inline(raw = '') {
    const codeTokens = [];
    const linkTokens = [];
    let text = String(raw);

    // 1. code spans
    text = text.replace(/`([^`\n]+)`/g, (_, code) => {
      const token = `\uE000C${codeTokens.length}\uE001`;
      codeTokens.push(`<code>${escapeHtml(code)}</code>`);
      return token;
    });

    // 2. markdown links
    text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
      const { href: resolved, external } = resolveHref(href, ctx);
      const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      const renderedLabel = formatEmphasis(escapeHtml(label));
      const token = `\uE000L${linkTokens.length}\uE001`;
      linkTokens.push(`<a href="${escapeAttr(resolved)}"${attrs}>${renderedLabel}</a>`);
      return token;
    });

    // 3. escape
    text = escapeHtml(text);

    // 4. emphasis
    text = formatEmphasis(text);

    // 5. restore code spans inside link labels, then link tokens, then code tokens
    linkTokens.forEach((html, i) => {
      let restored = html;
      codeTokens.forEach((codeHtml, j) => { restored = restored.replaceAll(`\uE000C${j}\uE001`, codeHtml); });
      text = text.replaceAll(`\uE000L${i}\uE001`, restored);
    });
    codeTokens.forEach((html, i) => { text = text.replaceAll(`\uE000C${i}\uE001`, html); });
    return text;
  };
}

function formatEmphasis(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+?)\*/g, '<em>$1</em>');
}

function parseList(lines, start, inline) {
  const first = lines[start].match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
  if (!first) return { html: '', next: start };
  const baseIndent = first[1].length;
  const ordered = /^\d+\.$/.test(first[2]);
  let i = start;
  let html = ordered ? '<ol>' : '<ul>';
  while (i < lines.length) {
    const m = lines[i].match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
    if (!m) break;
    const indent = m[1].length;
    const itemOrdered = /^\d+\.$/.test(m[2]);
    if (indent !== baseIndent) break;
    if (itemOrdered !== ordered) break;
    let content = m[3].trim();
    i++;
    let children = '';
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) {
        // Look ahead: allow a blank line only if a nested list continues.
        let j = i + 1;
        while (j < lines.length && !lines[j].trim()) j++;
        const ahead = lines[j]?.match(/^(\s*)([-*+]|\d+\.)\s+/);
        if (ahead && ahead[1].length > baseIndent) { i++; continue; }
        break;
      }
      const nm = line.match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
      if (nm && nm[1].length > baseIndent) {
        const res = parseList(lines, i, inline);
        children += res.html;
        i = res.next;
        continue;
      }
      if (nm && nm[1].length === baseIndent) break;
      const ind = line.match(/^(\s*)/)[1].length;
      if (ind > baseIndent) {
        content += ' ' + line.trim();
        i++;
        continue;
      }
      break;
    }
    html += `<li>${inline(content)}${children}</li>`;
  }
  html += ordered ? '</ol>' : '</ul>';
  return { html, next: i };
}

function renderMarkdown(source, doc, fileToDoc) {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const ctx = { sourceFile: doc.file, fileToDoc };
  const inline = makeInline(ctx);

  let html = '';
  let title = '';
  let firstH1Taken = false;
  const toc = [];
  const sections = [];
  let current = { id: '', heading: '', level: 0, text: '' };
  const usedIds = new Map();
  let tableCount = 0;

  const plainText = (s) => stripInline(s);

  function uniqueId(raw) {
    const base = slugify(raw);
    const count = usedIds.get(base) || 0;
    usedIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  }

  function addPlain(text) {
    const cleaned = plainText(text);
    if (cleaned) current.text += (current.text ? ' ' : '') + cleaned;
  }

  function startSection(id, heading, level) {
    if (current.text.trim() || current.heading) sections.push({ ...current, text: current.text.trim() });
    current = { id, heading, level, text: '' };
  }

  function paragraphHtml(textLines) {
    return `<p>${inline(textLines.map((l) => l.trim()).join(' '))}</p>`;
  }

  function blockStarter(line, nextLine) {
    if (!line.trim()) return true;
    if (/^```/.test(line)) return true;
    if (/^#{1,4}\s+/.test(line)) return true;
    if (/^\s*(---|\*\*\*|___)\s*$/.test(line)) return true;
    if (/^>\s?/.test(line)) return true;
    if (/^\s*([-*+]|\d+\.)\s+/.test(line)) return true;
    if (nextLine !== undefined && isTableStart([line, nextLine], 0)) return true;
    return false;
  }

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) { i++; continue; }

    // Fenced code
    if (/^```/.test(line)) {
      const lang = line.slice(3).trim() || 'text';
      const code = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) { code.push(lines[i]); i++; }
      if (i < lines.length) i++;
      const codeText = code.join('\n');
      html += `<div class="code-block"><div class="code-head"><span>${escapeHtml(lang)}</span><button type="button" class="code-copy" aria-label="Copy code to clipboard">Copy</button></div><pre tabindex="0"><code class="language-${escapeAttr(lang)}">${escapeHtml(codeText)}</code></pre></div>`;
      addPlain(codeText);
      continue;
    }

    // Headings
    const hm = line.match(/^(#{1,4})\s+(.+?)\s*#*\s*$/);
    if (hm) {
      const level = hm[1].length;
      const raw = hm[2];
      const plain = stripInline(raw);
      if (level === 1 && !firstH1Taken) {
        firstH1Taken = true;
        title = plain;
        i++;
        continue;
      }
      const id = uniqueId(raw);
      if (level === 2 || level === 3) {
        startSection(id, plain, level);
        toc.push({ id, text: plain, level });
      }
      html += `<h${level} id="${id}">${inline(raw)}</h${level}>`;
      i++;
      continue;
    }

    // Horizontal rule
    if (/^\s*(---|\*\*\*|___)\s*$/.test(line)) {
      html += '<hr>';
      i++;
      continue;
    }

    // Table
    if (isTableStart(lines, i)) {
      const headCells = splitTableRow(lines[i]);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      tableCount++;
      const tableLabel = `Table ${tableCount}: ${current.heading || doc.nav}`;
      html += `<div class="table-wrap" role="region" aria-label="${escapeAttr(tableLabel)}" tabindex="0"><table><thead><tr>`;
      headCells.forEach((c) => { html += `<th scope="col">${inline(c)}</th>`; addPlain(c); });
      html += '</tr></thead><tbody>';
      rows.forEach((row) => {
        html += '<tr>';
        for (let c = 0; c < headCells.length; c++) {
          const cell = row[c] ?? '';
          html += `<td>${inline(cell)}</td>`;
          addPlain(cell);
        }
        html += '</tr>';
      });
      html += '</tbody></table></div>';
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(line)) {
      const quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      // Split into paragraphs on blank lines
      const paras = [];
      let buf = [];
      for (const ql of quoteLines) {
        if (!ql.trim()) {
          if (buf.length) { paras.push(buf); buf = []; }
        } else buf.push(ql.trim());
      }
      if (buf.length) paras.push(buf);
      html += `<blockquote>${paras.map((p) => `<p>${inline(p.join(' '))}</p>`).join('')}</blockquote>`;
      addPlain(quoteLines.join(' '));
      continue;
    }

    // Lists
    if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
      const res = parseList(lines, i, inline);
      html += res.html;
      // add list source text to plain
      addPlain(lines.slice(i, res.next).join(' '));
      i = res.next;
      continue;
    }

    // Paragraph
    const para = [line];
    i++;
    while (i < lines.length && lines[i].trim()) {
      if (blockStarter(lines[i], lines[i + 1])) break;
      para.push(lines[i]);
      i++;
    }
    html += paragraphHtml(para);
    addPlain(para.join(' '));
  }

  if (current.text.trim() || current.heading) sections.push({ ...current, text: current.text.trim() });

  return { title, html, toc, sections };
}

/* ------------------------------------------------------------------ *
 * HTML templates
 * ------------------------------------------------------------------ */

const FONT_PRELOADS = `<link rel="preload" href="../assets/fonts/instrument-sans-normal-400-700.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="../assets/fonts/bodoni-moda-normal-400-700.woff2" as="font" type="font/woff2" crossorigin>`;

const themeBoot = `try{var t=localStorage.getItem('atelier-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t;document.documentElement.classList.add('js')}catch(e){}`;

const brandMark = `<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M16 1.5v29M1.5 16h29" stroke="currentColor" stroke-width="1"/><path d="M7.2 24.5 16 6l8.8 18.5M11.2 18.4h9.6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="square"/></svg>`;

const searchIcon = `<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.75" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m13 13 4.3 4.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;

const sunIcon = `<svg class="icon-sun" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 1.5v2.4M10 16.1v2.4M1.5 10h2.4M16.1 10h2.4M3.99 3.99l1.7 1.7M14.31 14.31l1.7 1.7M16.01 3.99l-1.7 1.7M5.69 14.31l-1.7 1.7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`;
const moonIcon = `<svg class="icon-moon" viewBox="0 0 20 20" aria-hidden="true"><path d="M16.8 12.2A7.2 7.2 0 0 1 7.8 3.2 7.2 7.2 0 1 0 16.8 12.2Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

function searchDialogHtml() {
  return `
  <dialog class="search-dialog" id="search-dialog" aria-labelledby="search-title">
    <div class="search-box">
      <div class="search-head">
        ${searchIcon}
        <h2 id="search-title" class="visually-hidden">Search the manual</h2>
        <input id="search-input" type="search" placeholder="Search chapters, playbooks, templates…" autocomplete="off" spellcheck="false" aria-controls="search-results" aria-describedby="search-hint">
        <button type="button" class="search-close" aria-label="Close search">Esc</button>
      </div>
      <div id="search-results" class="search-results" role="listbox" aria-label="Search results"></div>
      <p id="search-hint" class="search-hint"><kbd>↑</kbd><kbd>↓</kbd> to navigate <span>·</span> <kbd>Enter</kbd> to open <span>·</span> <kbd>Esc</kbd> to close</p>
    </div>
  </dialog>
  <div class="sr-live" id="sr-live" role="status" aria-live="polite"></div>`;
}

function buildGroups(docs) {
  const groups = [];
  const byName = new Map();
  for (const doc of docs) {
    if (!byName.has(doc.group)) {
      const group = { name: doc.group, docs: [] };
      byName.set(doc.group, group);
      groups.push(group);
    }
    byName.get(doc.group).docs.push(doc);
  }
  return groups;
}

function sidebarHtml(docs, currentSlug, extraClass = 'doc-sidebar') {
  const groups = buildGroups(docs);
  const tag = extraClass.includes('mobile') ? 'nav' : 'aside';
  const aria = extraClass.includes('mobile') ? '' : ' aria-label="Manual contents"';
  let html = `<${tag} class="${extraClass}"${aria}>`;
  if (!extraClass.includes('mobile')) html += '<p class="sidebar-title">Atelier / Field manual</p>';
  for (const group of groups) {
    html += `<div class="side-nav-group"><span class="side-nav-label">${escapeHtml(group.name)}</span>`;
    for (const doc of group.docs) {
      const current = doc.slug === currentSlug ? ' aria-current="page"' : '';
      html += `<a href="${doc.slug}.html"${current}><span class="nav-num">${escapeHtml(doc.label)}</span><span>${escapeHtml(doc.nav)}</span></a>`;
    }
    html += '</div>';
  }
  html += `</${tag}>`;
  return html;
}

function tocHtml(toc) {
  if (!toc.length) return '<span class="toc-title">On this page</span><p class="small-note">No sections.</p>';
  return `<span class="toc-title">On this page</span>${toc.map((h) => `<a class="toc-h${h.level}" href="#${h.id}">${escapeHtml(h.text)}</a>`).join('')}<a class="toc-back" href="#main">↑ Back to top</a>`;
}

function docPageHtml(doc, rendered, docs, prevDoc, nextDoc) {
  const pager = `<nav class="doc-pager" aria-label="Previous and next documents">
    ${prevDoc ? `<a class="pager-prev" href="${prevDoc.slug}.html"><span>← Previous</span><strong>${escapeHtml(prevDoc.nav)}</strong></a>` : '<span class="pager-empty" aria-hidden="true"></span>'}
    ${nextDoc ? `<a class="pager-next" href="${nextDoc.slug}.html"><span>Next →</span><strong>${escapeHtml(nextDoc.nav)}</strong></a>` : '<span class="pager-empty" aria-hidden="true"></span>'}
  </nav>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(doc.title)} — Atelier</title>
  <meta name="description" content="${escapeAttr(doc.summary)}">
  <meta name="theme-color" content="#f3f0e7">
  <meta property="og:title" content="${escapeAttr(doc.title)} — Atelier">
  <meta property="og:description" content="${escapeAttr(doc.summary)}">
  <meta property="og:type" content="article">
  <meta property="og:image" content="../assets/og.png">
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">
  ${FONT_PRELOADS}
  <link rel="stylesheet" href="../assets/styles.css">
  <script>${themeBoot}</script>
</head>
<body class="doc-page" data-base="../">
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="progress-bar" aria-hidden="true"></div>
  <header class="site-header site-header--doc">
    <div class="container header-inner">
      <a class="brand" href="../index.html" aria-label="Atelier home">${brandMark}<span class="brand-word">Atelier</span></a>
      <p class="header-crumb">Field manual <span>/ ${escapeHtml(doc.nav)}</span></p>
      <div class="header-tools">
        <button class="tool-btn js-search-open" type="button" aria-label="Search the manual">${searchIcon}<span class="tool-label">Search</span><kbd>⌘K</kbd></button>
        <button class="tool-btn theme-toggle" type="button" aria-label="Switch colour theme">${sunIcon}${moonIcon}</button>
      </div>
    </div>
  </header>

  <div class="doc-shell">
    ${sidebarHtml(docs, doc.slug, 'doc-sidebar')}

    <main id="main" class="doc-main" tabindex="-1">
      <details class="mobile-doc-nav">
        <summary>Manual contents · ${docs.length} documents</summary>
        ${sidebarHtml(docs, doc.slug, 'mobile-nav-body')}
      </details>
      <header class="doc-header">
        <p class="doc-meta"><span class="doc-part">${escapeHtml(doc.part)}</span><span class="dot" aria-hidden="true">·</span><span>${escapeHtml(doc.kind)} ${escapeHtml(doc.label)}</span><span class="dot" aria-hidden="true">·</span><span>${rendered.reading} min read</span></p>
        <h1 class="doc-title">${escapeHtml(doc.title)}</h1>
        <p class="doc-summary">${escapeHtml(doc.summary)}</p>
      </header>
      <article class="prose">${rendered.html}</article>
      ${pager}
      <div class="doc-footer-note"><span>Atelier · Field manual v1.0 · Dec 2026</span><a href="source-ledger.html">Source ledger</a></div>
    </main>

    <aside class="doc-toc" aria-label="On this page">${tocHtml(rendered.toc)}</aside>
  </div>

  ${searchDialogHtml()}
  <script type="module" src="../assets/app.js"></script>
</body>
</html>`;
}

/* ------------------------------------------------------------------ *
 * Home page assembly
 * ------------------------------------------------------------------ */

function readingTime(md) {
  const words = stripInline(md.replace(/```[\s\S]*?```/g, ' ').replace(/[|#*_>`~-]/g, ' ')).split(/\s+/).filter(Boolean).length;
  const tables = (md.match(/^\|/gm) || []).length;
  return { words, minutes: Math.max(1, Math.round(words / 210)) };
}

const PART_ORDER = ['I · Ground', 'II · Form', 'III · Meaning & Use', 'IV · Identity & World', 'V · System & Build', 'VI · Judgment & Reference'];

function buildHome(chapters, docs, renderedBySlug) {
  let tpl = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
  const chaptersSorted = [...chapters].sort((a, b) => PART_ORDER.indexOf(a.part) - PART_ORDER.indexOf(b.part) || a.label.localeCompare(b.label));

  const statsLine = `${chapters.length} chapters · ${docs.filter((d) => d.kind === 'Playbook').length} playbooks · ${docs.filter((d) => d.kind === 'Template').length} templates · 15 disciplines`;
  tpl = tpl.replaceAll('{{STATS_LINE}}', statsLine);

  const indexChapters = chaptersSorted.filter((c) => !['00'].includes(c.label)).slice(0, 10);
  const indexRows = indexChapters.map((c) => `<li><a href="read/${c.slug}.html"><span class="idx">${escapeHtml(c.label)}</span><span class="name">${escapeHtml(c.nav)}</span><span class="arrow" aria-hidden="true">→</span></a></li>`).join('\n            ');
  tpl = tpl.replace('{{INDEX_ROWS}}', indexRows);

  let manual = '';
  for (const part of PART_ORDER) {
    const rows = chaptersSorted.filter((c) => c.part === part);
    if (!rows.length) continue;
    const [roman, ...rest] = part.split(' · ');
    const name = rest.join(' · ');
    manual += `<section class="manual-part" aria-label="Part ${escapeHtml(roman)}: ${escapeHtml(name)}">\n`;
    manual += `  <p class="manual-part-label"><span>Part ${escapeHtml(roman)}</span> ${escapeHtml(name)}</p>\n`;
    for (const c of rows) {
      const r = renderedBySlug.get(c.slug);
      manual += `  <a class="chapter-row" href="read/${c.slug}.html"><span class="ch-num">${escapeHtml(c.label)}</span><span class="ch-title">${escapeHtml(c.nav)}</span><span class="ch-desc">${escapeHtml(c.summary)}</span><span class="ch-time">${r.minutes} min read</span><span class="ch-arrow" aria-hidden="true">→</span></a>\n`;
    }
    manual += '</section>\n';
  }
  tpl = tpl.replace('{{MANUAL_INDEX}}', manual);
  return tpl;
}

/* ------------------------------------------------------------------ *
 * Main build
 * ------------------------------------------------------------------ */

function build() {
  const fileToDoc = new Map(DOCS.map((d) => [d.file, d]));
  DOCS.forEach((d, idx) => { d.order = idx; });

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, 'read'), { recursive: true });
  fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });

  // copy static assets (including self-hosted fonts)
  const assetSrc = path.join(SRC, 'assets');
  fs.cpSync(assetSrc, path.join(OUT, 'assets'), { recursive: true });

  const renderedBySlug = new Map();
  const allSections = [];
  let totalWords = 0;
  const wordsByKind = { chapter: 0, playbook: 0, template: 0, other: 0 };

  for (const doc of DOCS) {
    const filePath = path.join(ROOT, doc.file);
    if (!fs.existsSync(filePath)) throw new Error(`Missing source file: ${doc.file}`);
    const md = fs.readFileSync(filePath, 'utf8');
    const parsed = renderMarkdown(md, doc, fileToDoc);
    if (parsed.title && !parsed.title.toLowerCase().includes(doc.nav.toLowerCase().slice(0, 6))) {
      // Title from H1 is the source of truth for the document header.
    }
    doc.title = parsed.title || doc.title;
    const { words, minutes } = readingTime(md);
    totalWords += words;
    if (doc.kind === 'Chapter') wordsByKind.chapter += words;
    else if (doc.kind === 'Playbook' || doc.slug === 'playbooks') wordsByKind.playbook += words;
    else if (doc.kind === 'Template' || doc.slug === 'templates') wordsByKind.template += words;
    else wordsByKind.other += words;
    const rendered = {
      slug: doc.slug,
      title: doc.title,
      words,
      minutes,
      reading: minutes,
      html: parsed.html,
      toc: parsed.toc,
      sections: parsed.sections,
    };
    renderedBySlug.set(doc.slug, rendered);

    // search items
    for (const sec of parsed.sections) {
      const text = sec.text.trim();
      if (text.length < 40) continue;
      const anchor = sec.id ? `#${sec.id}` : '';
      allSections.push({
        title: doc.title,
        heading: sec.heading || (sec.id ? '' : 'Overview'),
        sectionHeading: sec.heading || doc.nav,
        kicker: `${doc.kind} · ${doc.nav}`,
        group: doc.group,
        url: `read/${doc.slug}.html${anchor}`,
        text: text.slice(0, 4200),
      });
    }
  }

  // docs pages
  for (let i = 0; i < DOCS.length; i++) {
    const doc = DOCS[i];
    const rendered = renderedBySlug.get(doc.slug);
    const html = docPageHtml(doc, rendered, DOCS, DOCS[i - 1], DOCS[i + 1]);
    fs.writeFileSync(path.join(OUT, 'read', `${doc.slug}.html`), html, 'utf8');
  }

  // home
  const chapters = DOCS.filter((d) => d.kind === 'Chapter');
  const homeHtml = buildHome(chapters, DOCS, renderedBySlug);
  fs.writeFileSync(path.join(OUT, 'index.html'), homeHtml, 'utf8');

  // search.json
  const defaults = ['orientation', 'foundations', 'typography', 'color', 'divergence', 'agent-contract'].map((slug) => {
    const doc = DOCS.find((d) => d.slug === slug);
    return {
      title: doc.title,
      heading: '',
      kicker: doc.kind === 'Chapter' ? `Chapter ${doc.label} · ${doc.nav}` : `${doc.kind} · ${doc.nav}`,
      text: doc.summary,
      url: `read/${doc.slug}.html`,
    };
  });
  const searchData = { generated: new Date().toISOString().slice(0, 10), defaults, items: allSections };
  fs.writeFileSync(path.join(OUT, 'assets', 'search.json'), JSON.stringify(searchData), 'utf8');

  // 404 page (GitHub Pages)
  const notFound = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page not found — Atelier</title><meta name="description" content="The page you were looking for has moved or never existed. Return to the Atelier design manual."><meta name="robots" content="noindex"><link rel="icon" href="/assets/favicon.svg"><link rel="stylesheet" href="/assets/styles.css"><script>${themeBoot}</script></head><body class="section--paper" style="min-height:100vh;display:flex;align-items:center"><main class="container" style="padding-block:4rem"><p class="eyebrow"><span class="eyebrow-dot"></span>404 — Wrong turn</p><h1 class="statement" style="margin:1.5rem 0 1rem">This page was <em>not decided.</em></h1><p class="lead" style="max-width:48ch;margin-bottom:2rem">The link may be old, mistyped, or retired. The manual is still where you left it.</p><div class="hero-actions"><a class="btn btn--ink" href="/index.html">Open the manual</a></div></main></body></html>`;
  fs.writeFileSync(path.join(OUT, '404.html'), notFound, 'utf8');
  fs.writeFileSync(path.join(OUT, 'robots.txt'), 'User-agent: *\nAllow: /\n', 'utf8');
  fs.writeFileSync(path.join(OUT, '.nojekyll'), '', 'utf8');

  console.log(`Built ${DOCS.length} documents → site/read/`);
  console.log(`Chapters: ${chapters.length}, Playbooks: ${DOCS.filter((d) => d.kind === 'Playbook').length}, Templates: ${DOCS.filter((d) => d.kind === 'Template').length}, Search sections: ${allSections.length}`);
  console.log(`Total source words (all docs): ~${totalWords.toLocaleString()} (chapters ~${wordsByKind.chapter.toLocaleString()}; playbooks ~${wordsByKind.playbook.toLocaleString()}; templates ~${wordsByKind.template.toLocaleString()}; references/contract ~${wordsByKind.other.toLocaleString()})`);
}

build();
