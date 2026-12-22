#!/usr/bin/env node
/**
 * Static quality checks for the built site — no dependencies.
 * - broken internal links / missing anchors
 * - duplicate IDs
 * - missing lang/title/meta description/h1
 * - images without alt
 * - referenced local assets exist
 * Usage: node scripts/check.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = path.join(ROOT, 'site');

function walk(dir, exts) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p, exts));
    else if (exts.some((e) => entry.name.endsWith(e))) out.push(p);
  }
  return out;
}

if (!fs.existsSync(SITE)) {
  console.error('site/ does not exist. Run `npm run build` first.');
  process.exit(1);
}

const htmlFiles = walk(SITE, ['.html']);
const errors = [];
const warnings = [];
const fileIds = new Map();
const fileAnchors = new Map();

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const file of htmlFiles) {
  const rel = path.relative(SITE, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  // ids + duplicate check
  const ids = [];
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) ids.push(m[1]);
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) errors.push(`${rel}: duplicate id "${id}"`);
    seen.add(id);
  }
  fileIds.set(file, seen);

  // doc-level checks
  if (!/<html[^>]+lang="[a-z]{2}/i.test(html)) errors.push(`${rel}: missing html lang`);
  if (!/<title>[^<]{3,}<\/title>/i.test(html)) errors.push(`${rel}: missing/too-short <title>`);
  if (!/<meta[^>]+name="description"[^>]+content="[^"]{20,}"/i.test(html)) warnings.push(`${rel}: missing meta description (≥20 chars)`);
  const h1s = (html.match(/<h1\b/g) || []).length;
  if (h1s !== 1) errors.push(`${rel}: expected exactly one <h1>, found ${h1s}`);

  // images alt
  for (const m of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt=/.test(m[0])) errors.push(`${rel}: <img> without alt`);
  }

  // collect anchors (links and assets)
  const refs = [];
  for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) refs.push({ kind: 'link', value: decode(m[1]) });
  for (const m of html.matchAll(/<(?:link|script)\b[^>]*(?:href|src)="([^"]+)"/gi)) refs.push({ kind: 'asset', value: decode(m[1]) });
  for (const m of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)) refs.push({ kind: 'asset', value: decode(m[1]) });
  fileAnchors.set(
    file,
    refs.filter((r) => r.kind === 'link' && !/^(https?:|mailto:|tel:|javascript:)/i.test(r.value) && r.value.startsWith('#')).map((r) => r.value.slice(1))
  );
}

let checkedLinks = 0;
for (const file of htmlFiles) {
  const rel = path.relative(SITE, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');
  const refs = [];
  for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)) refs.push({ kind: 'link', value: decode(m[1]) });
  for (const m of html.matchAll(/<(?:link|script)\b[^>]*(?:href|src)="([^"]+)"/gi)) refs.push({ kind: 'asset', value: decode(m[1]) });
  for (const m of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)) refs.push({ kind: 'asset', value: decode(m[1]) });

  for (const { kind, value: raw } of refs) {
    if (/^(https?:|mailto:|tel:|javascript:|data:)/i.test(raw) || raw.startsWith('//')) continue;
    const [rawPath, hash = ''] = raw.split('#');
    const clean = rawPath.split('?')[0];

    // root-absolute paths: only resolve against site root for the standalone 404 page (other pages use relative URLs)
    if (clean.startsWith('/')) {
      let target = path.join(SITE, clean.replace(/^\/+/, ''));
      if (clean.endsWith('/')) target = path.join(target, 'index.html');
      if (!fs.existsSync(target)) errors.push(`${rel}: root-relative reference not found: ${raw}`);
      continue;
    }

    let target = clean === '' ? file : path.resolve(path.dirname(file), clean);
    if (clean.endsWith('/')) target = path.join(target, 'index.html');
    if (!fs.existsSync(target)) {
      errors.push(`${rel}: ${kind} target not found: ${raw}`);
      continue;
    }
    checkedLinks++;
    if (hash) {
      if (target.endsWith('.html')) {
        const ids = fileIds.get(target) || new Set([...fs.readFileSync(target, 'utf8').matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
        if (!ids.has(hash)) errors.push(`${rel}: missing anchor "#${hash}" in ${path.relative(SITE, target).replace(/\\/g, '/')} (from "${raw}")`);
      }
    }
  }
}

// Optional: check every built page is reachable from home or docs nav (basic)
const home = fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
if (!/read\/orientation\.html/.test(home)) warnings.push('Home page does not link to read/orientation.html');

console.log(`Checked ${htmlFiles.length} HTML files, ${checkedLinks} local references.`);
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  warnings.forEach((w) => console.log(`  - ${w}`));
}
if (errors.length) {
  console.error(`\nErrors (${errors.length}):`);
  errors.slice(0, 80).forEach((e) => console.error(`  - ${e}`));
  if (errors.length > 80) console.error(`  … and ${errors.length - 80} more`);
  process.exit(1);
}
console.log('No broken internal links, missing anchors, duplicate IDs, or missing document basics.');
