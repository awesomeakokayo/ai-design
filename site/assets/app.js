/* Atelier — progressive enhancement only: theme, search, doc progress/TOC, code copy. */

const root = document.documentElement;
const body = document.body;
const base = body?.dataset.base ?? '';

/* ---------- theme ---------- */

function syncThemeLabel() {
  const isDark = root.dataset.theme === 'dark';
  document.querySelectorAll('.theme-toggle').forEach((btn) => {
    btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    btn.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  });
}
syncThemeLabel();
document.querySelectorAll('.theme-toggle').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('atelier-theme', next); } catch {}
    syncThemeLabel();
  });
});

/* ---------- code copy ---------- */

const live = document.getElementById('sr-live');
function announce(message) {
  if (!live) return;
  live.textContent = '';
  window.setTimeout(() => { live.textContent = message; }, 30);
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest?.('.code-copy');
  if (!button) return;
  const block = button.closest('.code-block');
  const code = block?.querySelector('code');
  if (!code) return;
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = 'Copied';
    announce('Code copied to clipboard.');
    window.setTimeout(() => { button.textContent = 'Copy'; }, 1600);
  } catch {
    button.textContent = 'Select & copy';
    announce('Clipboard unavailable. Select the code and copy manually.');
  }
});

/* ---------- docs progress + TOC ---------- */

const progress = document.querySelector('.progress-bar');
const tocLinks = [...document.querySelectorAll('.doc-toc a[href^="#"]')];
const headings = [...document.querySelectorAll('.prose h2[id], .prose h3[id]')];

function updateDocChrome() {
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progress.style.width = `${(ratio * 100).toFixed(2)}%`;
  }
  if (tocLinks.length && headings.length) {
    const marker = window.scrollY + 130;
    let current = headings[0].id;
    for (const h of headings) {
      const top = h.getBoundingClientRect().top + window.scrollY;
      if (top <= marker) current = h.id;
      else break;
    }
    tocLinks.forEach((a) => {
      const match = a.getAttribute('href') === `#${current}`;
      a.classList.toggle('is-active', match);
      if (match) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
}
if (progress || tocLinks.length) {
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { updateDocChrome(); ticking = false; });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateDocChrome();
}

/* ---------- search ---------- */

const dialog = document.getElementById('search-dialog');
const input = document.getElementById('search-input');
const resultsEl = document.getElementById('search-results');

if (dialog && input && resultsEl) {
  let indexPromise = null;
  let index = null;
  let active = -1;
  let currentResults = [];

  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-expanded', 'false');
  input.setAttribute('aria-autocomplete', 'list');

  function loadIndex() {
    if (index) return Promise.resolve(index);
    if (!indexPromise) {
      indexPromise = fetch(new URL('search.json', import.meta.url))
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((data) => { index = data; return data; })
        .catch((error) => { indexPromise = null; throw error; });
    }
    return indexPromise;
  }

  const escapeHtml = (s = '') => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const escapeReg = (s = '') => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  function highlight(text, terms) {
    const safe = escapeHtml(text);
    if (!terms.length) return safe;
    const re = new RegExp(`(${terms.map(escapeReg).join('|')})`, 'gi');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function snippet(text, terms) {
    if (!text) return '';
    const lower = text.toLowerCase();
    let at = -1;
    for (const term of terms) {
      const pos = lower.indexOf(term);
      if (pos !== -1 && (at === -1 || pos < at)) at = pos;
    }
    const limit = 165;
    if (at === -1) return text.length > limit ? `${text.slice(0, limit).trim()}…` : text;
    const start = Math.max(0, at - 55);
    const end = Math.min(text.length, start + limit);
    return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`;
  }

  function setActive(next) {
    if (!currentResults.length) return;
    active = (next + currentResults.length) % currentResults.length;
    resultsEl.querySelectorAll('.search-result').forEach((el, i) => {
      const on = i === active;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) {
        el.scrollIntoView({ block: 'nearest' });
        input.setAttribute('aria-activedescendant', el.id);
      }
    });
  }

  function renderDefaults(defaults = [], terms = []) {
    currentResults = defaults;
    active = -1;
    if (!defaults.length) {
      resultsEl.innerHTML = '<p class="search-empty">Start typing to search every chapter, playbook, template and source.</p>';
      return;
    }
    resultsEl.innerHTML = `<p class="search-empty" style="padding:0.5rem 0.8rem 0.35rem;font-family:var(--font-mono);font-size:0.6rem;letter-spacing:0.08em;text-transform:uppercase;color:var(--ink-3)">Start here</p>` +
      defaults.map((item, i) => `
        <a class="search-result" id="search-opt-${i}" role="option" aria-selected="false" href="${base}${escapeHtml(item.url)}">
          <span class="sr-kicker">${escapeHtml(item.kicker || 'Atelier')}</span>
          <strong>${highlight(item.title, terms)}</strong>
          <p>${highlight(item.text || '', terms)}</p>
        </a>`).join('');
  }

  function score(item, q, terms) {
    const title = (item.title || '').toLowerCase();
    const heading = (item.heading || '').toLowerCase();
    const text = (item.text || '').toLowerCase();
    const group = (item.group || '').toLowerCase();
    let s = 0;
    if (title.includes(q)) s += 26;
    if (heading.includes(q)) s += 22;
    if (text.includes(q)) s += 12;
    if (`${title} ${heading} ${text}`.toLowerCase().includes(q)) s += 4;
    for (const t of terms) {
      if (title.includes(t)) s += 8;
      if (heading.includes(t)) s += 7;
      if (text.includes(t)) s += 2;
      if (group.includes(t)) s += 2;
    }
    return s;
  }

  function runSearch(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!index) return;
    const terms = [...new Set(q.split(/\s+/).filter((t) => t.length > 1))];
    if (!terms.length) {
      input.setAttribute('aria-expanded', 'true');
      renderDefaults(index.defaults || []);
      return;
    }
    const scored = index.items
      .map((item) => ({ item, score: score(item, q, terms) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
      .slice(0, 12);

    if (!scored.length) {
      currentResults = [];
      active = -1;
      resultsEl.innerHTML = `<p class="search-empty">No results for “${escapeHtml(rawQuery.trim())}”. Try a simpler term — “type”, “contrast”, “motion”, “brief”, “critique”, “accessibility”.</p>`;
      input.setAttribute('aria-expanded', 'true');
      input.removeAttribute('aria-activedescendant');
      return;
    }

    currentResults = scored.map((x) => x.item);
    active = 0;
    input.setAttribute('aria-expanded', 'true');
    resultsEl.innerHTML = currentResults.map((item, i) => `
      <a class="search-result${i === 0 ? ' is-active' : ''}" id="search-opt-${i}" role="option" aria-selected="${i === 0 ? 'true' : 'false'}" href="${base}${escapeHtml(item.url)}">
        <span class="sr-kicker">${escapeHtml(item.kicker || '')}${item.heading ? ` · ${highlight(item.heading, terms)}` : ''}</span>
        <strong>${highlight(item.title, terms)}</strong>
        <p>${highlight(snippet(item.text, terms), terms)}</p>
      </a>`).join('');
    if (currentResults[0]) input.setAttribute('aria-activedescendant', 'search-opt-0');
  }

  let searchTimer;
  function scheduleSearch() {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(async () => {
      const q = input.value;
      if (!index) {
        resultsEl.innerHTML = '<p class="search-empty">Loading the index…</p>';
        try { await loadIndex(); } catch {
          resultsEl.innerHTML = '<p class="search-empty">The search index could not be loaded. Check that assets/search.json exists (run <code>npm run build</code>).</p>';
          return;
        }
      }
      runSearch(q);
    }, 55);
  }

  async function openSearch() {
    if (dialog.open) return;
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
    input.focus({ preventScroll: true });
    input.select();
    resultsEl.innerHTML = '<p class="search-empty">Loading the index…</p>';
    try {
      await loadIndex();
      runSearch(input.value);
    } catch {
      resultsEl.innerHTML = '<p class="search-empty">The search index could not be loaded. Check that assets/search.json exists (run <code>npm run build</code>).</p>';
    }
  }

  function closeSearch() {
    if (!dialog.open) return;
    if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
  }

  document.querySelectorAll('.js-search-open').forEach((btn) => btn.addEventListener('click', openSearch));
  input.addEventListener('input', scheduleSearch);

  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeSearch();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeSearch();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(active + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(active - 1);
    } else if (event.key === 'Enter') {
      if (active >= 0 && currentResults[active]) {
        event.preventDefault();
        window.location.href = `${base}${currentResults[active].url}`;
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    const target = event.target;
    const typing = target instanceof HTMLElement && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
    const isK = (event.key.toLowerCase() === 'k') && (event.metaKey || event.ctrlKey);
    if (isK || (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey)) {
      event.preventDefault();
      if (dialog.open) closeSearch(); else openSearch();
    }
  });
}

/* Mobile nav: close the contents drawer when a destination is chosen. */
document.querySelectorAll('.mobile-doc-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    const details = link.closest('details');
    if (details) details.open = false;
  });
});
