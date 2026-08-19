// ============================================================
// NullPath — Unified Knowledge Library
// Professional, branded-free library with full article access
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { navigate } from '../router.js';
import { LIBRARY_CATEGORIES, categoryCounts, categoryTrees, searchIndex } from '../data/library-index.js';
import { renderMarkdown } from '../lib/markdown/index.js';
import { getVaultManifest } from '../data/vault.js';
import { withBase, BASE } from '../basePath.js';

// ── SVG Icon Library (professional, no emoji) ─────────────
const ICONS = {
  'shield-globe': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="10" r="3"/><path d="M12 7v0"/></svg>`,
  'server-network': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/><line x1="10" y1="6" x2="18" y2="6"/><line x1="10" y1="18" x2="18" y2="18"/></svg>`,
  'terminal': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  'windows-shield': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="5" x2="12" y2="19"/><line x1="4.5" y1="9" x2="19.5" y2="9"/></svg>`,
  'smartphone': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
  'cpu-chip': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
  'lock-key': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><circle cx="12" cy="16" r="1"/></svg>`,
  'microscope': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0-1-13"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>`,
  'eye-scan': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  'compass': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  'apple-shield': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8a2.5 2.5 0 0 0 0 5 2.5 2.5 0 0 1 0 5"/><path d="M12 8V5"/></svg>`,
  'circuit-board': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2"/><circle cx="8" cy="8" r="1.5"/><circle cx="16" cy="8" r="1.5"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/><line x1="9.5" y1="8" x2="14.5" y2="8"/><line x1="8" y1="9.5" x2="8" y2="14.5"/><line x1="16" y1="9.5" x2="16" y2="14.5"/></svg>`,
  'brain-neural': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24A2.5 2.5 0 0 1 9.5 2z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24A2.5 2.5 0 0 0 14.5 2z"/></svg>`,
  'chain-links': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  'crosshair': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>`,
  'notebook': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
  'folder': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  'file-text': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
  'search': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  'chevron-right': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  'arrow-left': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  'external': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
};

function icon(name, size = 20) {
  return `<span class="lib-icon" style="width:${size}px;height:${size}px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${ICONS[name] || ICONS['file-text']}</span>`;
}

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── Category Color Palette ────────────────────────────────
const CAT_COLORS = {
  'web-security': 'var(--accent-cyan)',
  'network-services': 'var(--accent-emerald)',
  'linux-privesc': 'var(--accent-amber)',
  'windows-ad': 'var(--accent-violet)',
  'mobile-security': 'var(--accent-rose)',
  'binary-exploitation': 'var(--accent-cyan)',
  'cryptography': 'var(--accent-emerald)',
  'reverse-engineering': 'var(--accent-amber)',
  'forensics-stego': 'var(--accent-violet)',
  'methodology-recon': 'var(--accent-cyan)',
  'macos-security': 'var(--accent-rose)',
  'hardware-iot': 'var(--accent-emerald)',
  'ai-ml-security': 'var(--accent-violet)',
  'blockchain': 'var(--accent-amber)',
  'general-hacking': 'var(--accent-cyan)',
  'my-notes': 'var(--accent-emerald)',
};

// ══════════════════════════════════════════════════════════
// Library Home — /library
// ══════════════════════════════════════════════════════════
export function renderLibraryHome() {
  const totalArticles = Object.values(categoryCounts).reduce((a, b) => a + b, 0);
  const myNotesCount = categoryCounts['my-notes'] || 0;
  const refCount = totalArticles - myNotesCount;

  setPageContent(`
    <div class="lib-home">
      <div class="lib-hero">
        <div class="lib-hero__badge">KNOWLEDGE LIBRARY</div>
        <h1 class="lib-hero__title">
          <span class="lib-hero__count">${totalArticles.toLocaleString()}</span> articles ready to deploy
        </h1>
        <p class="lib-hero__sub">${refCount.toLocaleString()} reference articles · ${myNotesCount} personal notes · Fully searchable</p>
        <div class="lib-search-wrap">
          <span class="lib-search-icon">${ICONS.search}</span>
          <input type="text" id="lib-search" class="lib-search-input"
            placeholder="Search across all articles... (e.g., SQL injection, sudo, SUID, buffer overflow)"
            autocomplete="off" spellcheck="false" />
        </div>
        <div id="lib-search-results" class="lib-search-results"></div>
      </div>

      <div class="lib-section-divider">
        <span class="lib-section-label">Reference Library</span>
      </div>

      <div class="lib-grid">
        ${LIBRARY_CATEGORIES.map(cat => {
    const count = categoryCounts[cat.id] || 0;
    if (count === 0) return '';
    const color = CAT_COLORS[cat.id] || 'var(--accent-cyan)';
    return `
            <a class="lib-card" href="/library/${cat.id}" data-link style="--card-accent: ${color};">
              <div class="lib-card__icon">${icon(cat.icon, 28)}</div>
              <div class="lib-card__body">
                <div class="lib-card__title">${cat.name}</div>
                <div class="lib-card__count">${count} articles</div>
              </div>
              <span class="lib-card__arrow">${ICONS['chevron-right']}</span>
            </a>`;
  }).join('')}
      </div>

      <div class="lib-section-divider" style="margin-top: var(--space-8);">
        <span class="lib-section-label">Personal Knowledge</span>
      </div>

      <a class="lib-card lib-card--notes" href="/library/my-notes" data-link style="--card-accent: var(--accent-emerald); max-width: 480px;">
        <div class="lib-card__icon">${icon('notebook', 28)}</div>
        <div class="lib-card__body">
          <div class="lib-card__title">My Notes</div>
          <div class="lib-card__count">${myNotesCount} notes from your Obsidian vault</div>
        </div>
        <span class="lib-card__arrow">${ICONS['chevron-right']}</span>
      </a>
    </div>
  `);
  setRightPanel('');
  setupLibrarySearch();
}

// ══════════════════════════════════════════════════════════
// Category Page — /library/:category
// ══════════════════════════════════════════════════════════
export function renderLibraryCategory(params) {
  const catId = params.category || params.id;
  const cat = LIBRARY_CATEGORIES.find(c => c.id === catId);
  const tree = categoryTrees[catId];
  const count = categoryCounts[catId] || 0;
  const color = CAT_COLORS[catId] || 'var(--accent-cyan)';

  if (!cat || !tree) {
    setPageContent(`<div class="np-empty"><div class="np-empty__title">Category not found</div></div>`);
    return;
  }

  setPageContent(`
    <div class="lib-category">
      <div class="np-page-header">
        <div class="np-page-header__breadcrumbs">
          <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <a class="np-page-header__breadcrumb-link" href="/library" data-link>Library</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <span style="color: var(--text-secondary)">${cat.name}</span>
        </div>
        <div class="lib-category__header" style="--cat-color: ${color};">
          <span class="lib-category__icon">${icon(cat.icon, 32)}</span>
          <div>
            <h1 class="lib-category__title">${cat.name}</h1>
            <p class="lib-category__count">${count} articles</p>
          </div>
        </div>
      </div>

      <div class="lib-category__search-wrap" style="margin-top: var(--space-4);">
        <span class="lib-search-icon--sm">${ICONS.search}</span>
        <input type="text" id="lib-cat-search" class="lib-cat-search"
          placeholder="Filter articles in ${cat.name}..." autocomplete="off" spellcheck="false" />
      </div>

      <div class="lib-tree" id="lib-tree">
        ${renderTree(tree, catId, '')}
      </div>
    </div>
  `);

  setRightPanel(`
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">${icon(cat.icon, 16)} ${cat.name}</div>
      <div class="np-vault-panel-stats">
        <div class="np-vault-panel-stat"><span>Articles</span><strong>${count}</strong></div>
      </div>
    </div>
  `);

  setupCategoryInteractions(catId);
}

// ══════════════════════════════════════════════════════════
// My Notes — /library/my-notes
// ══════════════════════════════════════════════════════════
export function renderMyNotes() {
  const tree = categoryTrees['my-notes'];
  const count = categoryCounts['my-notes'] || 0;

  setPageContent(`
    <div class="lib-category">
      <div class="np-page-header">
        <div class="np-page-header__breadcrumbs">
          <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <a class="np-page-header__breadcrumb-link" href="/library" data-link>Library</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <span style="color: var(--text-secondary)">My Notes</span>
        </div>
        <div class="lib-category__header" style="--cat-color: var(--accent-emerald);">
          <span class="lib-category__icon">${icon('notebook', 32)}</span>
          <div>
            <h1 class="lib-category__title">My Notes</h1>
            <p class="lib-category__count">${count} personal notes</p>
          </div>
        </div>
      </div>

      <div class="lib-category__search-wrap" style="margin-top: var(--space-4);">
        <span class="lib-search-icon--sm">${ICONS.search}</span>
        <input type="text" id="lib-cat-search" class="lib-cat-search"
          placeholder="Filter your notes..." autocomplete="off" spellcheck="false" />
      </div>

      <div class="lib-tree" id="lib-tree">
        ${tree ? renderTree(tree, 'my-notes', '') : '<div style="color:var(--text-muted);padding:var(--space-4);">No notes found.</div>'}
      </div>
    </div>
  `);

  setRightPanel('');
  setupCategoryInteractions('my-notes');
}

// ══════════════════════════════════════════════════════════
// Article Reader — /library/:category/:path
// ══════════════════════════════════════════════════════════
export async function renderLibraryArticle(params) {
  const catId = params.category;
  const articlePath = params.splat || '';
  const cat = LIBRARY_CATEGORIES.find(c => c.id === catId) || { name: catId, icon: 'file-text' };
  const color = CAT_COLORS[catId] || 'var(--accent-cyan)';

  // Find the article in search index to get serve path
  const match = searchIndex.find(a => a.c === catId && a.p.includes(articlePath));
  const servePath = match ? match.p : '';
  const title = match ? match.t : articlePath.split('/').pop();

  if (!servePath) {
    setPageContent(`
      <div class="np-page-header">
        <div class="np-page-header__breadcrumbs">
          <a class="np-page-header__breadcrumb-link" href="/library/${catId}" data-link>${ICONS['arrow-left']} Back to ${cat.name}</a>
        </div>
      </div>
      <div class="np-empty" style="margin-top:var(--space-8);">
        <div class="np-empty__title">Article not found</div>
        <p style="color:var(--text-secondary);margin-top:var(--space-2);">${esc(articlePath)}</p>
      </div>
    `);
    return;
  }

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/library" data-link>Library</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/library/${catId}" data-link>${cat.name}</a>
      </div>
    </div>
    <div class="np-section"><div class="skeleton" style="height: 400px; border-radius: var(--radius-md);"></div></div>
  `);

  try {
    const resp = await fetch(withBase(servePath));
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const md = await resp.text();

    const baseDir = servePath.slice(0, servePath.lastIndexOf('/') + 1);
    const flavor = servePath.includes('/hacktricks-source/') ? 'kb' : 'library';
    const { html, headings } = renderMarkdown(md, { flavor, baseDir, base: BASE, name: title });

    setPageContent(`
      <div class="lib-article">
        <div class="np-page-header__breadcrumbs" style="margin-bottom: var(--space-4);">
          <a class="np-page-header__breadcrumb-link" href="/library" data-link>Library</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <a class="np-page-header__breadcrumb-link" href="/library/${catId}" data-link style="color: ${color};">${cat.name}</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <span style="color: var(--text-secondary)">${esc(title)}</span>
        </div>
        <article class="lib-article__content np-doc">
          ${html}
        </article>
      </div>
    `);

    setRightPanel(tocPanel(headings, `${icon('file-text', 14)} On this page`));
  } catch (e) {
    setPageContent(`
      <div class="np-page-header">
        <div class="np-page-header__breadcrumbs">
          <a class="np-page-header__breadcrumb-link" href="/library/${catId}" data-link>${ICONS['arrow-left']} Back to ${cat.name}</a>
        </div>
      </div>
      <div class="lib-error">
        <div class="lib-error__icon">${icon('file-text', 48)}</div>
        <div class="lib-error__title">Article Unavailable</div>
        <p class="lib-error__desc">This article couldn't be loaded from local files.</p>
        <p class="lib-error__detail">${esc(e.message)}</p>
        <a class="lib-error__btn" href="/library/${catId}" data-link>
          ${ICONS['arrow-left']} Back to ${cat.name}
        </a>
      </div>
    `);
    setRightPanel('');
  }
}

// ══════════════════════════════════════════════════════════
// My Note Reader — /library/my-notes/:path
// ══════════════════════════════════════════════════════════
export async function renderMyNote(params) {
  const notePath = params.splat || '';

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/library/my-notes" data-link>My Notes</a>
      </div>
    </div>
    <div class="np-section"><div class="skeleton" style="height: 400px; border-radius: var(--radius-md);"></div></div>
  `);

  try {
    const resp = await fetch(withBase(`/vault/${notePath}`));
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const md = await resp.text();
    const manifest = await getVaultManifest();
    const note = (manifest && manifest.notes.find(n => n.path === notePath))
      || { dir: notePath.split('/').slice(0, -1).join('/') };
    const { html, headings, meta } = renderMarkdown(md, { flavor: 'vault', note, manifest: manifest || {}, base: BASE });
    const title = (note && note.title) || (meta && meta.title) || notePath.split('/').pop().replace(/\.md$/, '');

    setPageContent(`
      <div class="lib-article">
        <div class="np-page-header__breadcrumbs" style="margin-bottom: var(--space-4);">
          <a class="np-page-header__breadcrumb-link" href="/library" data-link>Library</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <a class="np-page-header__breadcrumb-link" href="/library/my-notes" data-link style="color: var(--accent-emerald);">My Notes</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <span style="color: var(--text-secondary)">${esc(title)}</span>
        </div>
        <article class="lib-article__content np-doc">
          ${html}
        </article>
      </div>
    `);

    setRightPanel(tocPanel(headings, `${icon('notebook', 14)} On this page`));
  } catch (e) {
    setPageContent(`
      <div class="lib-error">
        <div class="lib-error__icon">${icon('notebook', 48)}</div>
        <div class="lib-error__title">Note Unavailable</div>
        <p class="lib-error__desc">${esc(e.message)}</p>
        <a class="lib-error__btn" href="/library/my-notes" data-link>${ICONS['arrow-left']} Back to My Notes</a>
      </div>
    `);
    setRightPanel('');
  }
}

// ══════════════════════════════════════════════════════════
// Tree Renderer
// ══════════════════════════════════════════════════════════
function renderTree(node, catId, parentPath) {
  let html = '';

  // Render files at this level
  if (node.files && node.files.length > 0) {
    html += node.files.map(f => {
      const route = catId === 'my-notes'
        ? `/library/my-notes/${encodeURIComponent(f.relativePath)}`
        : `/library/${catId}/${encodeURIComponent(f.servePath)}`;
      return `
        <a class="lib-tree__file" href="${route}" data-link data-name="${esc(f.title.toLowerCase())}">
          <span class="lib-tree__file-icon">${icon(f.isGtfoBin ? 'terminal' : 'file-text', 14)}</span>
          <span class="lib-tree__file-name">${esc(f.title)}</span>
        </a>`;
    }).join('');
  }

  // Render subdirectories
  if (node.dirs) {
    const dirEntries = Object.entries(node.dirs).sort((a, b) => a[0].localeCompare(b[0]));
    html += dirEntries.map(([name, child]) => {
      const childCount = countFiles(child);
      const dirPath = parentPath ? `${parentPath}/${name}` : name;
      return `
        <details class="lib-tree__dir" open>
          <summary class="lib-tree__dir-toggle" data-name="${esc(name.toLowerCase())}">
            <span class="lib-tree__dir-chevron">${ICONS['chevron-right']}</span>
            <span class="lib-tree__dir-icon">${icon('folder', 14)}</span>
            <span class="lib-tree__dir-name">${esc(cleanDirName(name))}</span>
            <span class="lib-tree__dir-count">${childCount}</span>
          </summary>
          <div class="lib-tree__dir-children">
            ${renderTree(child, catId, dirPath)}
          </div>
        </details>`;
    }).join('');
  }

  return html;
}

function countFiles(node) {
  let count = (node.files || []).length;
  if (node.dirs) {
    for (const child of Object.values(node.dirs)) {
      count += countFiles(child);
    }
  }
  return count;
}

function cleanDirName(name) {
  return name
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

// ══════════════════════════════════════════════════════════
// Search
// ══════════════════════════════════════════════════════════
function setupLibrarySearch() {
  setTimeout(() => {
    const input = document.getElementById('lib-search');
    const results = document.getElementById('lib-search-results');
    if (!input || !results) return;

    let debounce;
    input.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        const q = input.value.trim().toLowerCase();
        if (q.length < 2) { results.innerHTML = ''; results.classList.remove('open'); return; }

        const matches = searchIndex
          .filter(a => a.t.toLowerCase().includes(q) || a.p.toLowerCase().includes(q))
          .slice(0, 20);

        if (matches.length === 0) {
          results.innerHTML = `<div class="lib-search-empty">No articles matching "${esc(q)}"</div>`;
          results.classList.add('open');
          return;
        }

        results.innerHTML = matches.map(m => {
          const cat = LIBRARY_CATEGORIES.find(c => c.id === m.c);
          const catName = cat ? cat.name : (m.c === 'my-notes' ? 'My Notes' : m.c);
          const color = CAT_COLORS[m.c] || 'var(--text-muted)';
          const route = m.c === 'my-notes'
            ? `/library/my-notes/${encodeURIComponent(m.p.replace('/vault/', ''))}`
            : `/library/${m.c}/${encodeURIComponent(m.p)}`;
          return `
            <a class="lib-search-result" href="${route}" data-link>
              <span class="lib-search-result__title">${highlightMatch(m.t, q)}</span>
              <span class="lib-search-result__cat" style="color:${color};">${catName}</span>
            </a>`;
        }).join('');
        results.classList.add('open');
      }, 150);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { results.innerHTML = ''; results.classList.remove('open'); input.blur(); }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.lib-hero')) { results.innerHTML = ''; results.classList.remove('open'); }
    });
  }, 50);
}

function setupCategoryInteractions(catId) {
  setTimeout(() => {
    const input = document.getElementById('lib-cat-search');
    if (!input) return;

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      // Filter tree files
      document.querySelectorAll('.lib-tree__file').forEach(el => {
        const name = el.dataset.name || '';
        el.style.display = name.includes(q) ? '' : 'none';
      });
      // Show/hide directories based on whether they have visible children
      document.querySelectorAll('.lib-tree__dir').forEach(dir => {
        const visibleFiles = dir.querySelectorAll('.lib-tree__file:not([style*="display: none"])');
        dir.style.display = visibleFiles.length > 0 || q.length < 2 ? '' : 'none';
      });
    });
  }, 50);
}

// ══════════════════════════════════════════════════════════
// Table of contents panel (shared)
// ══════════════════════════════════════════════════════════
function tocPanel(headings, titleHtml) {
  const toc = (headings || []).filter(h => h.level <= 3);
  if (toc.length <= 2) return '';
  return `
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">${titleHtml}</div>
      <div class="np-toc">
        ${toc.map(h => `
          <a class="np-toc__link" href="#${h.id}" style="padding-left:${(h.level - 1) * 12 + 8}px;">
            ${esc(h.text)}
          </a>`).join('')}
      </div>
    </div>`;
}

function highlightMatch(text, query) {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return esc(text);
  return esc(text.slice(0, idx)) + '<strong style="color:var(--accent-cyan)">' + esc(text.slice(idx, idx + query.length)) + '</strong>' + esc(text.slice(idx + query.length));
}
