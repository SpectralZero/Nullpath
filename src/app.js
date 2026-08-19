// ============================================================
// NullPath App Shell — Three-pane layout renderer
// ============================================================

import { navigate } from './router.js';
import { withBase } from './basePath.js';
import { search, getSearchSuggestions } from './search/searchEngine.js';
import { openSettingsModal } from './themeEngine.js';
import { categoryNavigation } from './data/index.js';
import { technologies } from './data/technologies.js';
import { findings } from './data/findings.js';
import { toolFamilies } from './data/toolFamilies.js';
import { CategoryMeta, ToolCategoryMeta, DomainMeta } from './data/schema.js';
import { toolIndex } from './data/tools/index.js';
import { getAllDomains } from './data/domains/index.js';
import { getPortCount } from './data/ports/index.js';
import { graph } from './data/graph.js';
import { masterySections } from './data/mastery/index.js';
import {
  CONTEXT_FIELDS, getContext, setContextField, resetContext,
  isSubstitutionEnabled, setSubstitutionEnabled, activeFieldCount,
  subscribe, applyTargetContext, refreshAllCodeBlocks,
} from './targetContext.js';

export function renderShell() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="np-ambient" aria-hidden="true">
      <span class="np-ambient__blob np-ambient__blob--1"></span>
      <span class="np-ambient__blob np-ambient__blob--2"></span>
      <span class="np-ambient__blob np-ambient__blob--3"></span>
      <div class="np-ambient__caustics"></div>
      <div class="np-ambient__grain"></div>
      <div class="np-ambient__vignette"></div>
    </div>
    <header class="np-header" id="np-header">
      <a class="np-header__brand" href="/" data-link>
        <img src="${withBase('/favicon.svg')}" alt="NullPath" class="np-header__logo" />
        <div>
          <div class="np-header__title">NullPath</div>
          <div class="np-header__subtitle">Operator Knowledge Platform</div>
        </div>
      </a>
      <div class="np-header__search">
        <div class="np-search" id="global-search">
          <div class="np-search__input-wrap">
            <svg class="np-search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input class="np-search__input" type="text" placeholder="Search technologies, findings, tools..." id="search-input" autocomplete="off" />
            <span class="np-search__kbd">/</span>
          </div>
          <div class="np-search__dropdown" id="search-dropdown"></div>
        </div>
      </div>
      <div class="np-header__actions">
        <button class="np-header__settings-btn" id="open-settings" title="Settings & Theme">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
        </button>
        <button class="np-btn np-btn--ghost np-btn--icon" id="toggle-sidebar" title="Toggle sidebar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <button class="np-btn np-btn--ghost np-btn--icon" id="toggle-right-panel" title="Toggle panel">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="15" y1="3" x2="15" y2="21"/></svg>
        </button>
      </div>
    </header>
    ${renderTargetBar()}
    <main class="np-main">
      <aside class="np-sidebar" id="np-sidebar">
        <div class="np-sidebar__section">
          <div class="np-sidebar__section-title">Navigate</div>
          <a class="np-sidebar__item" href="/" data-link data-nav="home">
            <svg class="np-sidebar__item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
            Dashboard
          </a>
          <a class="np-sidebar__item" href="/graph" data-link data-nav="graph">
            <svg class="np-sidebar__item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><circle cx="5" cy="19" r="2"/><line x1="14.5" y1="9.5" x2="17.5" y2="6.5"/><line x1="9.5" y1="9.5" x2="6.5" y2="6.5"/><line x1="14.5" y1="14.5" x2="17.5" y2="17.5"/><line x1="9.5" y1="14.5" x2="6.5" y2="17.5"/></svg>
            Knowledge Graph
          </a>
          <a class="np-sidebar__item" href="/unknown" data-link data-nav="unknown">
            <svg class="np-sidebar__item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            Unknown Service
          </a>
          <a class="np-sidebar__item" href="/bookmarks" data-link data-nav="bookmarks">
            <span class="np-sidebar__item-icon" style="font-size: 16px; opacity: 1;">⭐</span>
            Bookmarks
          </a>
          <a class="np-sidebar__item" href="/library" data-link data-nav="library">
            <svg class="np-sidebar__item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
            Library
          </a>
          <a class="np-sidebar__item" href="/flows" data-link data-nav="flows">
            <svg class="np-sidebar__item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            Attack Flows
          </a>
          <a class="np-sidebar__item" href="/revshell" data-link data-nav="revshell">
            <svg class="np-sidebar__item-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
            Reverse Shells
          </a>
        </div>
        <div class="np-sidebar__section">
          <div class="np-sidebar__section-title">🛠️ Tools</div>
          <a class="np-sidebar__item" href="/tools" data-link data-nav="tools">
            <span class="np-sidebar__item-icon" style="font-size: 16px; opacity: 1;">📋</span>
            All Tools
            <span class="np-sidebar__item-count">${toolIndex.length}</span>
          </a>
          ${Object.entries(ToolCategoryMeta).slice(0, 5).map(([catId, meta]) => `
            <a class="np-sidebar__item np-sidebar__item--sub" href="/tools" data-link data-nav="tools-${catId}" style="padding-left: var(--space-6); font-size: var(--text-xs);">
              <span style="margin-right: var(--space-2);">${meta.icon}</span>
              ${meta.label}
            </a>
          `).join('')}
        </div>
        <div class="np-sidebar__section">
          <div class="np-sidebar__section-title">⚔️ Attack Domains</div>
          <a class="np-sidebar__item" href="/domains" data-link data-nav="domains">
            <span class="np-sidebar__item-icon" style="font-size: 16px; opacity: 1;">🗺️</span>
            All Domains
            <span class="np-sidebar__item-count">${getAllDomains().length}</span>
          </a>
          ${getAllDomains().slice(0, 6).map(d => `
            <a class="np-sidebar__item np-sidebar__item--sub" href="/domains/${d.id}" data-link data-nav="domain-${d.id}" style="padding-left: var(--space-6); font-size: var(--text-xs);">
              <span style="margin-right: var(--space-2);">${d.icon || '📂'}</span>
              ${d.name}
            </a>
          `).join('')}
        </div>
        <div class="np-sidebar__section">
          <div class="np-sidebar__section-title">🔌 Port Encyclopedia</div>
          <a class="np-sidebar__item" href="/ports" data-link data-nav="ports">
            <span class="np-sidebar__item-icon" style="font-size: 16px; opacity: 1;">🔍</span>
            Search Ports
            <span class="np-sidebar__item-count">${getPortCount()}</span>
          </a>
        </div>
        <div class="np-sidebar__section">
          <div class="np-sidebar__section-title">🧠 Mastery Framework</div>
          <a class="np-sidebar__item" href="/mastery" data-link data-nav="mastery">
            <span class="np-sidebar__item-icon" style="font-size: 16px; opacity: 1;">📚</span>
            All Modules
            <span class="np-sidebar__item-count">${masterySections.filter(s => s.status === 'active').length}</span>
          </a>
          ${masterySections.slice(0, 4).map(s => `
            <a class="np-sidebar__item np-sidebar__item--sub" href="/mastery/${s.id}" data-link data-nav="mastery-${s.id}" style="padding-left: var(--space-6); font-size: var(--text-xs);">
              <span style="margin-right: var(--space-2);">${s.icon}</span>
              ${s.name}
            </a>
          `).join('')}
        </div>
        <div class="np-sidebar__section">
          <div class="np-sidebar__section-title">Technology Domains</div>
          ${categoryNavigation.map(cat => `
            <a class="np-sidebar__item" href="/explore/${cat.id}" data-link data-nav="explore-${cat.id}">
              <span class="np-sidebar__item-icon" style="font-size: 16px; opacity: 1;">${cat.icon}</span>
              ${cat.label}
              <span class="np-sidebar__item-count">${getCategoryCount(cat)}</span>
            </a>
          `).join('')}
        </div>
        <div class="np-sidebar__section" style="border-bottom: none;">
          <div class="np-sidebar__section-title">Platform Stats</div>
          <div style="padding: 0 var(--space-3); font-size: var(--text-xs); color: var(--text-muted); line-height: 2;">
            <div>${technologies.length} Technologies</div>
            <div>${findings.length} Findings</div>
            <div>${toolFamilies.length} Tool Families</div>
            <div>${toolIndex.length} Tool Docs</div>
            <div>${getAllDomains().length} Attack Domains</div>
            <div>${getPortCount()} Port Entries</div>
            <div>${graph.stats.totalEdges} Relationships</div>
          </div>
        </div>
      </aside>
      <div class="np-content" id="np-content">
        <div class="np-content__inner" id="page-content">
          <!-- Page content rendered here -->
        </div>
        <footer class="np-footer" id="np-footer">
          <div class="np-footer__inner">
            <a class="np-footer__donate" href="https://github.com/sponsors/SpectralZero" target="_blank" rel="noopener noreferrer">
              💖 Sponsor on GitHub
            </a>
            <p class="np-footer__tagline">
              NullPath is a free, open-source cybersecurity knowledge platform.
              If it helps your learning journey, consider supporting the project.
            </p>
            <div class="np-footer__links">
              <a class="np-footer__link" href="/" data-link>Dashboard</a>
              <a class="np-footer__link" href="/vault" data-link>Obsidian Vault</a>
              <a class="np-footer__link" href="/tools" data-link>Tool Docs</a>
              <a class="np-footer__link" href="/domains" data-link>Attack Domains</a>
              <a class="np-footer__link" href="/revshell" data-link>Reverse Shells</a>
            </div>
            <div class="np-footer__copy">
              © ${new Date().getFullYear()} NullPath — Built for operators, by operators.
            </div>
          </div>
        </footer>
      </div>
      <aside class="np-right-panel" id="np-right-panel">
        <div id="right-panel-content">
          <!-- Right panel content rendered per page -->
        </div>
      </aside>
    </main>
    <a class="np-bmc-float" href="https://github.com/sponsors/SpectralZero" target="_blank" rel="noopener noreferrer" title="Support NullPath">
      <span class="np-bmc-float__icon">💖</span>
      Support
    </a>
  `;

  setupSearch();
  setupPanelToggles();
  setupTargetBar();
  setupSettingsButton();
}

function setupSettingsButton() {
  document.getElementById('open-settings')?.addEventListener('click', () => {
    openSettingsModal();
  });
}

// ── Target Context Bar ──────────────────────────────────────

function renderTargetBar() {
  const ctx = getContext();
  const enabled = isSubstitutionEnabled();
  const primary = CONTEXT_FIELDS.filter(f => f.primary);
  const extra = CONTEXT_FIELDS.filter(f => !f.primary);

  const field = (f) => `
    <label class="np-target__field" title="${f.hint}">
      <span class="np-target__field-label" style="color: ${f.accent};">${f.label}</span>
      <input class="np-target__input" data-ctx-key="${f.key}" value="${escapeAttr(ctx[f.key] || '')}"
        placeholder="${escapeAttr(f.placeholder)}" spellcheck="false" autocomplete="off"
        ${f.key === 'pass' ? 'type="text"' : ''} />
    </label>`;

  return `
    <div class="np-target ${enabled ? '' : 'np-target--off'}" id="np-target-bar">
      <div class="np-target__lead">
        <span class="np-target__pulse ${enabled ? 'is-live' : ''}"></span>
        <span class="np-target__title">TARGET</span>
      </div>
      <div class="np-target__fields">
        ${primary.map(field).join('')}
      </div>
      <div class="np-target__fields np-target__fields--extra" id="np-target-extra" hidden>
        ${extra.map(field).join('')}
      </div>
      <div class="np-target__actions">
        <button class="np-target__btn" id="np-target-more" title="More fields">
          <span id="np-target-more-label">＋ More</span>
        </button>
        <button class="np-target__btn" id="np-target-reset" title="Clear all fields">Clear</button>
        <button class="np-target__toggle ${enabled ? 'is-on' : ''}" id="np-target-toggle"
          title="Toggle live command substitution">
          <span class="np-target__toggle-dot"></span>
          <span class="np-target__toggle-label">${enabled ? 'FILL ON' : 'FILL OFF'}</span>
        </button>
      </div>
    </div>`;
}

function setupTargetBar() {
  const bar = document.getElementById('np-target-bar');
  if (!bar) return;

  // Field inputs → context (live, on every keystroke)
  bar.querySelectorAll('.np-target__input').forEach(input => {
    input.addEventListener('input', () => {
      setContextField(input.dataset.ctxKey, input.value);
    });
  });

  // Expand / collapse extra fields
  const moreBtn = document.getElementById('np-target-more');
  const extra = document.getElementById('np-target-extra');
  const moreLabel = document.getElementById('np-target-more-label');
  moreBtn?.addEventListener('click', () => {
    const show = extra.hasAttribute('hidden');
    if (show) { extra.removeAttribute('hidden'); moreLabel.textContent = '－ Less'; }
    else { extra.setAttribute('hidden', ''); moreLabel.textContent = '＋ More'; }
  });

  // Clear
  document.getElementById('np-target-reset')?.addEventListener('click', () => {
    resetContext();
    bar.querySelectorAll('.np-target__input').forEach(i => { i.value = ''; });
  });

  // Toggle substitution
  const toggle = document.getElementById('np-target-toggle');
  toggle?.addEventListener('click', () => {
    const now = !isSubstitutionEnabled();
    setSubstitutionEnabled(now);
    toggle.classList.toggle('is-on', now);
    toggle.querySelector('.np-target__toggle-label').textContent = now ? 'FILL ON' : 'FILL OFF';
    bar.classList.toggle('np-target--off', !now);
    document.querySelector('.np-target__pulse')?.classList.toggle('is-live', now);
  });

  // Re-substitute all code blocks whenever context changes, and keep
  // the bar's own inputs in sync with programmatic context updates
  // (e.g. from the Reverse Shell Generator) — but never clobber the
  // field the user is currently typing into.
  subscribe((ctx) => {
    bar.querySelectorAll('.np-target__input').forEach(input => {
      if (input === document.activeElement) return;
      const next = ctx[input.dataset.ctxKey] || '';
      if (input.value !== next) input.value = next;
    });
    refreshAllCodeBlocks();
  });
}

function getCategoryCount(cat) {
  if (cat.platformFilter) {
    return technologies.filter(t => t.platforms.includes(cat.platformFilter) && cat.categories.includes(t.category)).length;
  }
  return technologies.filter(t => cat.categories.includes(t.category)).length;
}

function setupSearch() {
  const input = document.getElementById('search-input');
  const dropdown = document.getElementById('search-dropdown');
  let focusedIdx = -1;
  let flatResults = [];

  input.addEventListener('input', () => {
    const q = input.value.trim();
    if (q.length < 2) {
      dropdown.classList.remove('open');
      return;
    }
    const results = getSearchSuggestions(q, 20);
    if (results.length === 0) {
      dropdown.innerHTML = `<div style="padding: var(--space-4); color: var(--text-muted); text-align: center; font-size: var(--text-sm);">No results for "${q}"</div>`;
      dropdown.classList.add('open');
      flatResults = [];
      return;
    }
    focusedIdx = -1;

    // Group by type
    const groups = {};
    results.forEach(r => {
      const key = r.type;
      if (!groups[key]) groups[key] = [];
      groups[key].push(r);
    });

    // Order: toolDoc, port, domain, vault, technology, finding, tool, check
    const order = ['toolDoc', 'port', 'domain', 'vault', 'technology', 'finding', 'tool', 'check'];
    const sortedKeys = Object.keys(groups).sort((a, b) => {
      const ia = order.indexOf(a), ib = order.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

    flatResults = [];
    let html = '';
    for (const key of sortedKeys) {
      const meta = getTypeMeta(key);
      html += `<div class="np-search__group-header" style="padding: var(--space-1) var(--space-3); font-size: var(--text-xs); color: ${meta.color}; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; display: flex; align-items: center; gap: var(--space-2); border-top: 1px solid var(--border-subtle); background: var(--bg-tertiary);">
        <span>${meta.icon}</span>${meta.label}<span style="margin-left: auto; color: var(--text-muted); font-weight: 400;">${groups[key].length}</span>
      </div>`;
      groups[key].forEach(r => {
        const idx = flatResults.length;
        flatResults.push(r);
        html += `<div class="np-search__result" data-route="${r.route}" data-idx="${idx}">
          <span class="np-search__result-name">${highlightMatch(r.name, q)}</span>
          <span class="np-search__result-desc">${r.category || ''}</span>
        </div>`;
      });
    }
    dropdown.innerHTML = html;
    dropdown.classList.add('open');
  });

  input.addEventListener('keydown', (e) => {
    const items = dropdown.querySelectorAll('.np-search__result');
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusedIdx = Math.min(focusedIdx + 1, items.length - 1);
      updateFocus(items, focusedIdx);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusedIdx = Math.max(focusedIdx - 1, 0);
      updateFocus(items, focusedIdx);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (focusedIdx >= 0 && flatResults[focusedIdx]) {
        navigate(flatResults[focusedIdx].route);
        dropdown.classList.remove('open');
        input.value = '';
        input.blur();
      }
    } else if (e.key === 'Escape') {
      dropdown.classList.remove('open');
      input.blur();
    }
  });

  dropdown.addEventListener('click', (e) => {
    const result = e.target.closest('.np-search__result');
    if (result) {
      navigate(result.dataset.route);
      dropdown.classList.remove('open');
      input.value = '';
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#global-search')) {
      dropdown.classList.remove('open');
    }
  });

  // Global keyboard shortcut
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      e.preventDefault();
      input.focus();
    }
  });
}

function updateFocus(items, idx) {
  items.forEach((item, i) => {
    item.classList.toggle('focused', i === idx);
  });
}

function getTypeMeta(type) {
  const map = {
    toolDoc:     { icon: '🔧', label: 'Tool Docs',    color: 'var(--accent-emerald)' },
    port:        { icon: '🔌', label: 'Ports',         color: 'var(--accent-cyan)' },
    domain:      { icon: '⚔️', label: 'Domains',       color: 'var(--accent-amber)' },
    vault:       { icon: '📓', label: 'Vault Notes',   color: 'var(--accent-emerald)' },
    technology:  { icon: '🧩', label: 'Technologies',  color: 'var(--accent-cyan)' },
    finding:     { icon: '🔍', label: 'Findings',      color: 'var(--accent-amber)' },
    tool:        { icon: '🛠️', label: 'Tool Families', color: 'var(--accent-emerald)' },
    check:       { icon: '✓',  label: 'Checks',        color: 'var(--accent-violet)' },
  };
  return map[type] || { icon: '📄', label: type, color: 'var(--text-muted)' };
}

function highlightMatch(text, query) {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return text.slice(0, idx) + '<strong style="color: var(--accent-cyan)">' + text.slice(idx, idx + query.length) + '</strong>' + text.slice(idx + query.length);
}

function setupPanelToggles() {
  document.getElementById('toggle-sidebar').addEventListener('click', () => {
    const sidebar = document.getElementById('np-sidebar');
    const content = document.getElementById('np-content');
    sidebar.classList.toggle('collapsed');
    content.classList.toggle('sidebar-collapsed');
  });

  document.getElementById('toggle-right-panel').addEventListener('click', () => {
    const panel = document.getElementById('np-right-panel');
    const content = document.getElementById('np-content');
    panel.classList.toggle('collapsed');
    content.classList.toggle('panel-collapsed');
  });
}

export function setPageContent(html) {
  const container = document.getElementById('page-content');
  if (container) {
    container.innerHTML = html;
    container.scrollTop = 0;
    document.getElementById('np-content').scrollTop = 0;
    applyTargetContext(container);
  }
}

export function setRightPanel(html) {
  const container = document.getElementById('right-panel-content');
  if (container) {
    container.innerHTML = html;
    applyTargetContext(container);
  }
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function updateActiveSidebar(path) {
  document.querySelectorAll('.np-sidebar__item').forEach(item => {
    const href = item.getAttribute('href');
    item.classList.toggle('active', href === path || (path.startsWith(href) && href !== '/'));
  });
}
