// ============================================================
// NullPath — Obsidian Vault Pages
// Index, folder browser, tag browser, and full note reader.
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { navigate } from '../router.js';
import {
  getVaultManifest, noteRoute, folderRoute, tagRoute,
  findNote, notesInDir, formatBytes, formatMins, formatDate,
} from '../data/vault.js';
import { renderVaultMarkdown } from '../vault/markdown.js';
import { slugify } from '../vault/markdown.js';
import { withBase } from '../basePath.js';

function folderIcon(name) {
  const n = name.toLowerCase();
  if (/^\d/.test(name)) return '📚';
  if (n.includes('cyberranger')) return '🛡️';
  if (n.includes('interview')) return '🎯';
  if (n.includes('kaspersky')) return '🦠';
  if (n.includes('ncscjo')) return '🏛️';
  if (n.includes('resource')) return '🔗';
  if (n.includes('archive')) return '🗄️';
  if (n.includes('report')) return '📄';
  if (n.includes('appendix')) return '🗂️';
  if (n.includes('soc')) return '🛰️';
  return '📁';
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function tagChips(tags) {
  return tags.slice(0, 8).map(t =>
    `<a class="np-vault-tag" href="${tagRoute(t)}" data-link>#${escapeHtml(t)}</a>`).join('');
}

function breadcrumbHtml(segments, last) {
  const crumbs = [
    `<a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>`,
    `<span class="np-page-header__breadcrumb-sep">›</span>`,
    `<a class="np-page-header__breadcrumb-link" href="/vault" data-link>📓 Vault</a>`,
  ];
  let acc = '';
  segments.forEach(seg => {
    acc = acc ? `${acc}/${seg}` : seg;
    crumbs.push(`<span class="np-page-header__breadcrumb-sep">›</span>`);
    crumbs.push(`<a class="np-page-header__breadcrumb-link" href="${folderRoute(acc)}" data-link>${escapeHtml(seg)}</a>`);
  });
  if (last) {
    crumbs.push(`<span class="np-page-header__breadcrumb-sep">›</span>`);
    crumbs.push(`<span style="color: var(--text-secondary)">${escapeHtml(last)}</span>`);
  }
  return crumbs.join('');
}

function noteMeta(note) {
  return `
    <div class="np-vault-meta">
      <span>📄 ${formatBytes(note.size)}</span>
      <span>✍️ ${note.words.toLocaleString()} words</span>
      <span>⏱ ${formatMins(note.mins)} read</span>
      <span>🕒 ${formatDate(note.mtime)}</span>
    </div>`;
}

// ============================================================
// Index — /vault
// ============================================================

export async function renderVaultIndex() {
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        ${breadcrumbHtml([], null)}
      </div>
      <div class="np-page-header__row">
        <h1 class="np-page-header__title" style="display:flex;align-items:center;gap:var(--space-3);">📓 Obsidian Vault</h1>
      </div>
      <p class="np-page-header__description">Your complete OSCP security vault — every note, folder, and tag, browsable as a first-class knowledge base.</p>
    </div>
    <div class="np-section"><div class="skeleton" style="height: 360px; border-radius: var(--radius-md);"></div></div>
  `);
  setRightPanel('');

  const manifest = await getVaultManifest();
  if (!manifest) {
    setPageContent(`
      <div class="np-page-header">
        <div class="np-page-header__breadcrumbs">${breadcrumbHtml([], null)}</div>
        <h1 class="np-page-header__title">📓 Obsidian Vault</h1>
      </div>
      <div class="np-empty" style="margin-top: var(--space-8);">
        <div class="np-empty__title">Vault not synced</div>
        <p style="color: var(--text-secondary); margin-top: var(--space-2);">
          Run <code class="np-inline-code">npm run sync:vault</code> to index your Obsidian vault.
        </p>
      </div>
    `);
    return;
  }

  const { stats, tags } = manifest;
  const topLevel = Object.entries(manifest.tree.sub).sort((a, b) => b[1].total - a[1].total);
  const recent = [...manifest.notes].sort((a, b) => b.mtime - a.mtime).slice(0, 10);
  const topTags = Object.entries(tags).sort((a, b) => b[1] - a[1]).slice(0, 28);
  const maxTag = topTags.length ? topTags[0][1] : 1;

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        ${breadcrumbHtml([], null)}
      </div>
      <div class="np-page-header__row">
        <h1 class="np-page-header__title" style="display:flex;align-items:center;gap:var(--space-3);">📓 Obsidian Vault</h1>
        <div class="np-page-header__actions" style="margin-left:auto;">
          <button class="np-btn np-btn--ghost np-btn--sm" id="vault-open-obsidian" title="Open this vault in Obsidian">Open in Obsidian</button>
        </div>
      </div>
      <p class="np-page-header__description">Your complete OSCP security vault — browsable as a first-class knowledge base.</p>
      <div style="display:flex;gap:var(--space-4);margin-top:var(--space-3);font-size:var(--text-sm);color:var(--text-muted);">
        <span><strong style="color:var(--accent-cyan);">${stats.notes}</strong> notes</span>
        <span><strong style="color:var(--accent-emerald);">${stats.folders}</strong> folders</span>
        <span><strong style="color:var(--accent-amber);">${stats.words.toLocaleString()}</strong> words</span>
        <span><strong style="color:var(--accent-violet);">~${formatMins(stats.mins)}</strong> of reading</span>
      </div>
    </div>

    <div class="np-vault-stats stagger-children" style="margin-top:var(--space-5);">
      ${[
        { icon: '📝', label: 'Notes', value: stats.notes.toLocaleString(), color: 'var(--accent-cyan)' },
        { icon: '🗂️', label: 'Folders', value: stats.folders, color: 'var(--accent-emerald)' },
        { icon: '🔤', label: 'Words', value: stats.words.toLocaleString(), color: 'var(--accent-amber)' },
        { icon: '🖼️', label: 'Images', value: stats.images, color: 'var(--accent-violet)' },
      ].map(s => `
        <div class="np-vault-stat">
          <div class="np-vault-stat__icon" style="color:${s.color};">${s.icon}</div>
          <div>
            <div class="np-vault-stat__value" style="color:${s.color};">${s.value}</div>
            <div class="np-vault-stat__label">${s.label}</div>
          </div>
        </div>`).join('')}
    </div>

    <div class="np-vault-search-wrap" style="margin-top:var(--space-6);">
      <div class="np-vault-search">
        <svg class="np-vault-search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input id="vault-search-input" class="np-vault-search__input" type="text"
          placeholder="Search ${stats.notes} notes — titles, tags, content..." autocomplete="off" spellcheck="false" />
        <span class="np-vault-search__hint">Esc to close</span>
      </div>
      <div id="vault-search-results" class="np-vault-search-results"></div>
    </div>

    <div class="np-vault-index-grid" style="margin-top:var(--space-6);">
      <div>
        <div class="np-section__title">🗂️ Sections</div>
        <div class="np-vault-sections stagger-children" id="vault-sections">
          ${topLevel.map(([name, f], i) => `
            <a class="np-vault-section" href="${folderRoute(name)}" data-link style="animation-delay:${i * 40}ms;">
              <span class="np-vault-section__icon">${folderIcon(name)}</span>
              <div class="np-vault-section__body">
                <div class="np-vault-section__name">${escapeHtml(name)}</div>
                <div class="np-vault-section__count">${f.total} notes${f.sub ? ` · ${Object.keys(f.sub).length} subfolders` : ''}</div>
              </div>
              <span class="np-vault-section__arrow">→</span>
            </a>`).join('')}
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:var(--space-6);">
        <div>
          <div class="np-section__title">🕒 Recently Updated</div>
          <div class="np-vault-recent">
            ${recent.map(n => `
              <a class="np-vault-recent__item" href="${noteRoute(n.path)}" data-link>
                <div class="np-vault-recent__title">${escapeHtml(n.title)}</div>
                <div class="np-vault-recent__path">${escapeHtml(n.dir || '·')}</div>
                <div class="np-vault-recent__time">${formatDate(n.mtime)}</div>
              </a>`).join('')}
          </div>
        </div>
        <div>
          <div class="np-section__title">🏷️ Top Tags</div>
          <div class="np-vault-tagcloud">
            ${topTags.map(([t, c]) => {
              const size = 0.8 + (c / maxTag) * 0.7;
              return `<a class="np-vault-tag np-vault-tag--cloud" style="font-size:${size.toFixed(2)}em;" href="${tagRoute(t)}" data-link>#${escapeHtml(t)} <span class="np-vault-tag__count">${c}</span></a>`;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
  `);

  setRightPanel(`
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">Vault at a glance</div>
      <div class="np-vault-panel-stats">
        ${[
          ['Notes', stats.notes.toLocaleString()],
          ['Words', stats.words.toLocaleString()],
          ['Reading time', `~${formatMins(stats.mins)}`],
          ['Synced', formatDate(Date.parse(manifest.generated))],
        ].map(([k, v]) => `
          <div class="np-vault-panel-stat"><span>${k}</span><strong>${v}</strong></div>`).join('')}
      </div>
      <p style="font-size:var(--text-xs);color:var(--text-muted);margin-top:var(--space-3);line-height:1.6;">
        Notes are mirrored from <code class="np-inline-code">${escapeHtml(manifest.source)}</code>.
        Re-sync with <code class="np-inline-code">npm run sync:vault</code>.
      </p>
    </div>
  `);

  setupIndexInteractions(manifest);
}

function setupIndexInteractions(manifest) {
  setTimeout(() => {
    const input = document.getElementById('vault-search-input');
    const results = document.getElementById('vault-search-results');
    const openObsidian = document.getElementById('vault-open-obsidian');

    if (openObsidian) {
      openObsidian.addEventListener('click', () => {
        const vault = manifest.source.split(/[\\/]/).pop();
        window.open(`obsidian://open?vault=${encodeURIComponent(vault)}`, '_self');
      });
    }
    if (input && results) {
      input.addEventListener('input', () => {
        const q = input.value.trim();
        if (q.length < 2) { results.classList.remove('open'); results.innerHTML = ''; return; }
        const ql = q.toLowerCase();
        const matches = manifest.notes.map(n => {
          let score = 0;
          const t = n.title.toLowerCase();
          if (t === ql) score = 100;
          else if (t.startsWith(ql)) score = 85;
          else if (t.includes(ql)) score = 65;
          else if (n.tags.some(tg => tg.toLowerCase().includes(ql))) score = 50;
          else if (n.excerpt.toLowerCase().includes(ql)) score = 35;
          else if (n.basename.toLowerCase().includes(ql)) score = 40;
          else return null;
          return { n, score };
        }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 12);

        results.innerHTML = matches.length ? matches.map(({ n }) => `
          <a class="np-vault-search-result" href="${noteRoute(n.path)}" data-link>
            <div class="np-vault-search-result__title">${escapeHtml(n.title)}</div>
            <div class="np-vault-search-result__path">${escapeHtml(n.dir || '·')}</div>
            <div class="np-vault-search-result__excerpt">${escapeHtml(n.excerpt)}</div>
            <div class="np-vault-search-result__tags">${tagChips(n.tags)}</div>
          </a>`).join('')
          : `<div class="np-vault-search-empty">No notes match "${escapeHtml(q)}"</div>`;
        results.classList.add('open');
      });
      input.addEventListener('keydown', e => {
        if (e.key === 'Escape') { results.classList.remove('open'); input.blur(); }
        if (e.key === 'Enter') {
          const first = results.querySelector('[data-link]');
          if (first) navigate(first.getAttribute('href'));
        }
      });
    }
  }, 50);
}

// ============================================================
// Folder — /vault/folder/:dir
// ============================================================

export async function renderVaultFolder(params) {
  const dir = params.dir || '';
  setPageContent(`<div class="np-section"><div class="skeleton" style="height: 320px; border-radius: var(--radius-md);"></div></div>`);
  setRightPanel('');

  const manifest = await getVaultManifest();
  if (!manifest) return emptyVault();

  const segments = dir.split('/').filter(Boolean);
  const notes = notesInDir(dir);
  const node = dirSegments(manifest.tree, segments);
  const subfolders = node && node.sub ? Object.entries(node.sub).sort((a, b) => b[1].total - a[1].total) : [];

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">${breadcrumbHtml(segments, null)}</div>
      <div class="np-page-header__row">
        <h1 class="np-page-header__title" style="display:flex;align-items:center;gap:var(--space-3);">
          <span style="font-size:var(--text-xl);">${folderIcon(segments[segments.length - 1] || 'Vault')}</span>
          ${escapeHtml(segments[segments.length - 1] || 'Vault')}
        </h1>
      </div>
      <p class="np-page-header__description" style="color:var(--text-secondary);margin-top:var(--space-2);">
        ${notes.length} notes here${subfolders.length ? ` · ${subfolders.length} subfolders` : ''}
      </p>
    </div>

    ${subfolders.length ? `
      <div class="np-section" style="margin-top:var(--space-4);">
        <div class="np-section__title">🗂️ Subfolders</div>
        <div class="np-vault-sections stagger-children">
          ${subfolders.map(([name, f], i) => `
            <a class="np-vault-section" href="${folderRoute(`${dir}/${name}`)}" data-link style="animation-delay:${i * 30}ms;">
              <span class="np-vault-section__icon">${folderIcon(name)}</span>
              <div class="np-vault-section__body">
                <div class="np-vault-section__name">${escapeHtml(name)}</div>
                <div class="np-vault-section__count">${f.total} notes</div>
              </div>
              <span class="np-vault-section__arrow">→</span>
            </a>`).join('')}
        </div>
      </div>` : ''}

    <div class="np-section" style="margin-top:var(--space-6);">
      <div class="np-section__title">📝 Notes (${notes.length})</div>
      <div class="np-vault-note-list stagger-children">
        ${notes.map((n, i) => `
          <a class="np-vault-note-card" href="${noteRoute(n.path)}" data-link style="animation-delay:${i * 30}ms;">
            <div class="np-vault-note-card__title">${escapeHtml(n.title)}</div>
            ${n.excerpt ? `<div class="np-vault-note-card__excerpt">${escapeHtml(n.excerpt)}</div>` : ''}
            <div class="np-vault-note-card__footer">
              <span class="np-vault-note-card__meta">${n.words.toLocaleString()} words · ${formatMins(n.mins)} · ${formatDate(n.mtime)}</span>
              ${tagChips(n.tags)}
            </div>
          </a>`).join('')}
      </div>
    </div>
  `);

  setRightPanel(`
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">Folder stats</div>
      <div class="np-vault-panel-stats">
        <div class="np-vault-panel-stat"><span>Notes</span><strong>${notes.length}</strong></div>
        <div class="np-vault-panel-stat"><span>Subfolders</span><strong>${subfolders.length}</strong></div>
        <div class="np-vault-panel-stat"><span>Path</span><strong style="font-size:var(--text-xs);word-break:break-all;">/${escapeHtml(dir)}</strong></div>
      </div>
    </div>
  `);
}

function dirSegments(tree, segments) {
  let node = tree;
  for (const seg of segments) {
    if (!node.sub || !node.sub[seg]) return null;
    node = node.sub[seg];
  }
  return node;
}

// ============================================================
// Tag — /vault/tag/:tag
// ============================================================

export async function renderVaultTag(params) {
  const tag = params.tag;
  setPageContent(`<div class="np-section"><div class="skeleton" style="height: 240px; border-radius: var(--radius-md);"></div></div>`);
  setRightPanel('');
  const manifest = await getVaultManifest();
  if (!manifest) return emptyVault();

  const notes = manifest.notes
    .filter(n => n.tags.some(t => t.toLowerCase() === tag.toLowerCase()))
    .sort((a, b) => b.mtime - a.mtime);

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/vault" data-link>📓 Vault</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Tag</span>
      </div>
      <h1 class="np-page-header__title" style="display:flex;align-items:center;gap:var(--space-3);">
        <span style="color:var(--accent-cyan);">#${escapeHtml(tag)}</span>
      </h1>
      <p class="np-page-header__description" style="color:var(--text-secondary);margin-top:var(--space-2);">${notes.length} note${notes.length === 1 ? '' : 's'} tagged with this tag</p>
    </div>
    <div class="np-vault-note-list stagger-children" style="margin-top:var(--space-6);">
      ${notes.map((n, i) => `
        <a class="np-vault-note-card" href="${noteRoute(n.path)}" data-link style="animation-delay:${i * 30}ms;">
          <div class="np-vault-note-card__title">${escapeHtml(n.title)}</div>
          <div class="np-vault-note-card__path">${escapeHtml(n.dir || '·')}</div>
          ${n.excerpt ? `<div class="np-vault-note-card__excerpt">${escapeHtml(n.excerpt)}</div>` : ''}
          <div class="np-vault-note-card__footer">
            <span class="np-vault-note-card__meta">${n.words.toLocaleString()} words · ${formatDate(n.mtime)}</span>
            ${tagChips(n.tags)}
          </div>
        </a>`).join('')}
    </div>
  `);
  setRightPanel('');
}

// ============================================================
// Note Reader — /vault/note/:path
// ============================================================

export async function renderVaultNote(params) {
  const path = params.path;
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/vault" data-link>📓 Vault</a>
      </div>
    </div>
    <div class="np-section"><div class="skeleton" style="height: 480px; border-radius: var(--radius-md);"></div></div>
  `);
  setRightPanel('');

  const manifest = await getVaultManifest();
  if (!manifest) return emptyVault();

  const note = findNote(path);
  if (!note) {
    setPageContent(`
      <div class="np-empty" style="margin-top:var(--space-8);">
        <div class="np-empty__title">Note not found</div>
        <p style="color:var(--text-secondary);margin-top:var(--space-2);">${escapeHtml(path)}</p>
        <a class="np-btn np-btn--primary" href="/vault" data-link style="margin-top:var(--space-4);">Back to Vault</a>
      </div>
    `);
    return;
  }

  let md;
  try {
    const resp = await fetch(withBase(`/vault/${path}`));
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    md = await resp.text();
  } catch (err) {
    setPageContent(`<div class="np-empty"><div class="np-empty__title">Could not load note</div><p style="color:var(--text-secondary);">${err.message}</p></div>`);
    return;
  }

  let html;
  try {
    html = renderVaultMarkdown(md, note, manifest);
  } catch (err) {
    html = `<div class="np-vault-alert">This note could not be rendered (${escapeHtml(err.message)}).</div><pre class="np-vault-raw">${escapeHtml(md)}</pre>`;
  }

  const segments = (note.dir || '').split('/').filter(Boolean);
  const siblings = notesInDir(note.dir);
  const idx = siblings.findIndex(s => s.path === note.path);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;

  const backlinks = (note.backlinks || [])
    .map(p => findNote(p))
    .filter(Boolean)
    .sort((a, b) => a.title.localeCompare(b.title));

  const related = relatedNotes(note, manifest, 6);

  const vaultName = (manifest.source || '').split(/[\\/]/).pop();

  // Folder tree for current note
  const treeHtml = renderTreeHtml(manifest.tree, note.path, manifest);

  setPageContent(`
    <div class="vault-reader">
      <aside class="vault-reader__tree" id="vault-tree-pane">
        <div class="vault-reader__tree-header">
          <span>🗂️ Vault</span>
          <div class="vault-reader__tree-actions">
            <button type="button" class="vault-reader__tree-btn" data-tree="expand" title="Expand all">⤢</button>
            <button type="button" class="vault-reader__tree-btn" data-tree="collapse" title="Collapse all">⤡</button>
          </div>
        </div>
        <div class="vault-tree" id="vault-tree">${treeHtml}</div>
      </aside>

      <article class="vault-reader__note">
        <div class="np-page-header__breadcrumbs" style="flex-wrap:wrap;">
          ${breadcrumbHtml(segments, null)}
        </div>

        <div class="vault-reader__toolbar">
          <button type="button" class="np-btn np-btn--ghost np-btn--sm" id="vault-tree-toggle" title="Toggle file tree">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/></svg>
          </button>
          <button type="button" class="np-btn np-btn--ghost np-btn--sm" id="vault-copy-path" title="Copy note path">⧉ Path</button>
          <a class="np-btn np-btn--ghost np-btn--sm" id="vault-open-in-obsidian" href="${`obsidian://open?vault=${encodeURIComponent(vaultName)}&file=${encodeURIComponent(note.path)}`}" target="_blank" title="Open this note in Obsidian">🗔 Obsidian</a>
        </div>

        <h1 class="vault-reader__title">${escapeHtml(note.title)}</h1>
        <div style="margin-top:var(--space-2);">${tagChips(note.tags)}</div>
        ${noteMeta(note)}

        <div class="vault-note np-doc">
          ${html}
        </div>

        ${(prev || next) ? `
          <div class="vault-reader__nav">
            ${prev ? `
              <a class="vault-reader__nav-btn" href="${noteRoute(prev.path)}" data-link>
                <span class="vault-reader__nav-dir">← Previous</span>
                <span class="vault-reader__nav-title">${escapeHtml(prev.title)}</span>
              </a>` : `<span></span>`}
            ${next ? `
              <a class="vault-reader__nav-btn vault-reader__nav-btn--next" href="${noteRoute(next.path)}" data-link>
                <span class="vault-reader__nav-dir">Next →</span>
                <span class="vault-reader__nav-title">${escapeHtml(next.title)}</span>
              </a>` : ''}
          </div>` : ''}

        ${backlinks.length ? `
          <div class="vault-reader__section">
            <div class="np-section__title">🔗 Backlinks (${backlinks.length})</div>
            <div class="vault-reader__backlinks">
              ${backlinks.map(b => `
                <a class="vault-reader__backlink" href="${noteRoute(b.path)}" data-link>
                  <span class="vault-reader__backlink-title">${escapeHtml(b.title)}</span>
                  <span class="vault-reader__backlink-path">${escapeHtml(b.dir || '·')}</span>
                </a>`).join('')}
            </div>
          </div>` : ''}
      </article>
    </div>
  `);

  // Right panel: TOC + metadata + related
  const toc = (note.headings || []).filter(h => h.level <= 3);
  const hasToc = toc.length > 2;

  setRightPanel(`
    ${hasToc ? `
      <div class="np-right-panel__section">
        <div class="np-right-panel__section-title">📑 On this page</div>
        <div class="np-toc">
          ${toc.map(h => `
            <a class="np-toc__link" href="#${slugify(h.text)}" style="padding-left:${(h.level - 1) * 12 + 8}px;">
              ${escapeHtml(h.text)}
            </a>`).join('')}
        </div>
      </div>` : ''}
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">📄 Note info</div>
      <div class="np-vault-panel-stats">
        <div class="np-vault-panel-stat"><span>Words</span><strong>${note.words.toLocaleString()}</strong></div>
        <div class="np-vault-panel-stat"><span>Read time</span><strong>${formatMins(note.mins)}</strong></div>
        <div class="np-vault-panel-stat"><span>Size</span><strong>${formatBytes(note.size)}</strong></div>
        <div class="np-vault-panel-stat"><span>Modified</span><strong>${formatDate(note.mtime)}</strong></div>
      </div>
      <div style="margin-top:var(--space-3);">
        <a class="np-panel-link" href="${folderRoute(note.dir)}" data-link>📂 Open folder</a>
        <a class="np-panel-link" href="/vault" data-link>📓 All vault notes</a>
      </div>
    </div>
    ${related.length ? `
      <div class="np-right-panel__section">
        <div class="np-right-panel__section-title">🧩 Related notes</div>
        ${related.map(r => `
          <a class="np-list-item" href="${noteRoute(r.path)}" data-link style="padding:var(--space-2);">
            <div class="np-list-item__content">
              <div class="np-list-item__title" style="font-size:var(--text-xs);">${escapeHtml(r.title)}</div>
              <div class="np-list-item__sub" style="font-size:var(--text-xs);color:var(--text-muted);">${escapeHtml(r.dir || '·')}</div>
            </div>
          </a>`).join('')}
      </div>` : ''}
  `);

  setupNoteInteractions({ note, prev, next, manifest });
}

function relatedNotes(note, manifest, limit) {
  const mine = new Set(note.tags.map(t => t.toLowerCase()));
  return manifest.notes
    .filter(n => n.path !== note.path)
    .map(n => {
      const shared = n.tags.filter(t => mine.has(t.toLowerCase())).length;
      return { n, shared };
    })
    .filter(x => x.shared >= 2)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map(x => x.n);
}

// ── Tree ──────────────────────────────────────────────────

function renderTreeHtml(tree, activePath, manifest) {
  let html = '';

  const rootNotes = notesInDir('');
  if (rootNotes.length) {
    html += `<div class="vault-tree__notes">
      ${rootNotes.map(n => `
        <a class="vault-tree__note ${n.path === activePath ? 'is-active' : ''}" href="${noteRoute(n.path)}" data-link>
          <span class="vault-tree__note-icon">📝</span>${escapeHtml(n.title)}
        </a>`).join('')}
    </div>`;
  }

  const renderFolder = (node, dirPath) => {
    const fullPath = dirPath ? `${dirPath}/${node.name}` : node.name;
    const open = activePath && (activePath === fullPath || activePath.startsWith(fullPath + '/'));
    const subs = Object.entries(node.sub || {}).sort((a, b) => b[1].total - a[1].total);
    const dirNotes = notesInDir(fullPath);
    const hasChildren = subs.length || dirNotes.length;
    if (!hasChildren) return '';
    return `
      <details class="vault-tree__folder" ${open ? 'open' : ''}>
        <summary>
          <span class="vault-tree__chevron">▸</span>
          <span class="vault-tree__folder-icon">${folderIcon(node.name)}</span>
          <span class="vault-tree__folder-name">${escapeHtml(node.name)}</span>
          <span class="vault-tree__count">${node.total}</span>
        </summary>
        <div class="vault-tree__children">
          ${dirNotes.map(n => `
            <a class="vault-tree__note ${n.path === activePath ? 'is-active' : ''}" href="${noteRoute(n.path)}" data-link>
              <span class="vault-tree__note-icon">📝</span>${escapeHtml(n.title)}
            </a>`).join('')}
          ${subs.map(s => renderFolder(s[1], fullPath)).join('')}
        </div>
      </details>`;
  };

  const tops = Object.entries(tree.sub).sort((a, b) => b[1].total - a[1].total);
  html += tops.map(([name, node]) => renderFolder(node, '')).join('');
  return html;
}

// ── Interactions ──────────────────────────────────────────

function setupNoteInteractions({ note, prev, next, manifest }) {
  setTimeout(() => {
    // Copy buttons + broken-image handling are provided globally by the
    // markdown engine's initReaderInteractions() (wired in main.js).

    const treeToggle = document.getElementById('vault-tree-toggle');
    const treePane = document.getElementById('vault-tree-pane');
    if (treeToggle && treePane) {
      const reader = treePane.closest('.vault-reader');
      const saved = localStorage.getItem('nullpath_vault_tree');
      if (saved === 'hidden') {
        treePane.classList.add('is-hidden');
        if (reader) reader.classList.add('tree-hidden');
      }
      treeToggle.addEventListener('click', () => {
        const hidden = treePane.classList.toggle('is-hidden');
        if (reader) reader.classList.toggle('tree-hidden', hidden);
        localStorage.setItem('nullpath_vault_tree', hidden ? 'hidden' : 'shown');
      });
    }

    // Expand / collapse all
    document.querySelectorAll('[data-tree]').forEach(btn => {
      btn.addEventListener('click', () => {
        const expand = btn.dataset.tree === 'expand';
        document.querySelectorAll('.vault-tree details').forEach(d => { d.open = expand; });
      });
    });

    const copyPath = document.getElementById('vault-copy-path');
    if (copyPath) {
      copyPath.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(note.path);
          copyPath.textContent = '✓ Copied';
          setTimeout(() => { copyPath.textContent = '⧉ Path'; }, 1200);
        } catch { /* clipboard unavailable */ }
      });
    }

    // Keyboard prev/next
    const handler = (e) => {
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === '[' || e.key === 'ArrowLeft') { if (prev) navigate(noteRoute(prev.path)); }
      else if (e.key === ']' || e.key === 'ArrowRight') { if (next) navigate(noteRoute(next.path)); }
    };
    document.addEventListener('keydown', handler);
    // cleanup on next navigation — simplest: store and remove on next render
    if (window.__vaultNavHandler) {
      document.removeEventListener('keydown', window.__vaultNavHandler);
    }
    window.__vaultNavHandler = handler;
  }, 50);
}

function emptyVault() {
  setPageContent(`
    <div class="np-empty" style="margin-top:var(--space-8);">
      <div class="np-empty__title">Vault not synced</div>
      <p style="color:var(--text-secondary);margin-top:var(--space-2);">
        Run <code class="np-inline-code">npm run sync:vault</code> to index your Obsidian vault.
      </p>
    </div>
  `);
  setRightPanel('');
}
