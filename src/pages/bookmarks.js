// ============================================================
// NullPath Bookmarks Page — View and manage saved bookmarks
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { getBookmarks, toggleBookmark } from '../progress.js';
import { getToolMeta } from '../data/tools/index.js';

export function renderBookmarks() {
  const bookmarks = getBookmarks();

  const tools = bookmarks.filter(b => b.startsWith('/tools/'));
  const ports = bookmarks.filter(b => b.startsWith('/ports/'));
  const domains = bookmarks.filter(b => b.startsWith('/domains/'));
  const mastery = bookmarks.filter(b => b.startsWith('/mastery/'));
  const other = bookmarks.filter(b => !b.startsWith('/tools/') && !b.startsWith('/ports/') && !b.startsWith('/domains/') && !b.startsWith('/mastery/'));

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Bookmarks</span>
      </div>
      <h1 class="np-page-header__title">⭐ Your Bookmarks</h1>
      <p style="color: var(--text-secondary); margin-top: var(--space-2);">
        ${bookmarks.length} item${bookmarks.length !== 1 ? 's' : ''} saved.
        Bookmark tools, ports, and domains from their pages.
      </p>
    </div>

    ${bookmarks.length === 0 ? `
      <div class="np-empty" style="margin-top: var(--space-8);">
        <div class="np-empty__icon" style="font-size: 48px; margin-bottom: var(--space-4);">📌</div>
        <div class="np-empty__title">No Bookmarks Yet</div>
        <p style="color: var(--text-secondary); margin-top: var(--space-2);">
          Visit any tool page and click <strong>☆ Bookmark</strong> in the right panel to save it here.
        </p>
      </div>
    ` : ''}

    ${renderBookmarkGroup(tools, '🔧 Tools', 'tool')}
    ${renderBookmarkGroup(ports, '🔌 Ports', 'port')}
    ${renderBookmarkGroup(domains, '⚔️ Domains', 'domain')}
    ${renderBookmarkGroup(mastery, '🧠 Mastery', 'mastery')}
    ${renderBookmarkGroup(other, '📄 Other', 'other')}

    ${bookmarks.length > 0 ? `
      <div style="margin-top: var(--space-8); text-align: center;">
        <button class="np-progress-btn" id="clear-all-bookmarks" style="width: auto; padding: var(--space-2) var(--space-6); color: var(--accent-rose);">
          🗑️ Clear All Bookmarks
        </button>
      </div>
    ` : ''}
  `);

  setRightPanel('');

  // Attach remove handlers
  setTimeout(() => {
    document.querySelectorAll('.np-bookmark-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const route = btn.dataset.route;
        toggleBookmark(route);
        renderBookmarks(); // re-render
      });
    });

    const clearBtn = document.getElementById('clear-all-bookmarks');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        const all = getBookmarks();
        all.forEach(b => toggleBookmark(b));
        renderBookmarks();
      });
    }
  }, 50);
}

function renderBookmarkGroup(items, title, type) {
  if (!items.length) return '';

  const colorMap = {
    tool: 'var(--accent-emerald)',
    port: 'var(--accent-cyan)',
    domain: 'var(--accent-amber)',
    mastery: 'var(--accent-violet)',
    other: 'var(--text-muted)',
  };

  return `
    <div class="np-section">
      <div class="np-section__title" style="color: ${colorMap[type]};">
        ${title}
        <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); margin-left: auto;">${items.length}</span>
      </div>
      <div class="np-tool-grid stagger-children">
        ${items.map(route => {
          const label = formatBookmarkLabel(route, type);
          return `
            <a class="np-tool-card" href="${route}" data-link style="position: relative;">
              <div class="np-tool-card__name">${label}</div>
              <div class="np-tool-card__tags">
                <span class="np-tool-card__tag">${route}</span>
              </div>
              <button class="np-bookmark-remove" data-route="${route}" title="Remove bookmark"
                style="position: absolute; top: 8px; right: 8px; background: none; border: none; cursor: pointer; color: var(--text-muted); font-size: 14px; padding: 4px; border-radius: 4px; z-index: 2;"
                onmouseover="this.style.color='var(--accent-rose)'" onmouseout="this.style.color='var(--text-muted)'"
              >✕</button>
            </a>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function formatBookmarkLabel(route, type) {
  const parts = route.split('/').filter(Boolean);
  if (type === 'tool') {
    const meta = getToolMeta(parts[1]);
    return meta ? meta.name : parts[1];
  }
  if (type === 'port') return `Port ${parts[1]}`;
  if (type === 'domain') return parts[1].split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  if (type === 'mastery') return parts[1].split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return route;
}
