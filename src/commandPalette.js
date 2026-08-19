// ============================================================
// NullPath Command Palette — Ctrl+K quick navigation
// Fuzzy search across all content types
// ============================================================

import { navigate } from './router.js';
import { toolIndex } from './data/tools/index.js';
import { getAllDomains } from './data/domains/index.js';
import { getAllPorts } from './data/ports/index.js';
import { masterySections } from './data/mastery/index.js';

// Build the command index once
let commandItems = null;

// Runtime-added items (e.g. Obsidian vault notes) appended lazily
let extraItems = [];

export function addVaultCommands(manifest) {
  if (!manifest) return;
  extraItems.push({ name: 'Obsidian Vault', type: 'nav', icon: '📓', route: '/vault', keywords: 'obsidian vault notes knowledge' });
  manifest.notes.slice(0, 400).forEach(n => {
    extraItems.push({
      name: n.title,
      type: 'vault',
      icon: '📓',
      route: `/vault/note/${encodeURIComponent(n.path)}`,
      keywords: `${n.title} ${n.tags.join(' ')} ${n.basename} vault note`,
      subtitle: n.dir || 'Vault',
    });
  });
}

function buildCommandIndex() {
  if (commandItems) return commandItems;

  commandItems = [];

  // Navigation shortcuts
  commandItems.push(
    { name: 'Dashboard', type: 'nav', icon: '🏠', route: '/', keywords: 'home dashboard' },
    { name: 'All Tools', type: 'nav', icon: '🛠️', route: '/tools', keywords: 'tools index list' },
    { name: 'All Domains', type: 'nav', icon: '⚔️', route: '/domains', keywords: 'domains attack' },
    { name: 'Port Encyclopedia', type: 'nav', icon: '🔌', route: '/ports', keywords: 'ports encyclopedia search' },
    { name: 'Mastery Framework', type: 'nav', icon: '🧠', route: '/mastery', keywords: 'mastery learning training' },
    { name: 'Knowledge Graph', type: 'nav', icon: '🔗', route: '/graph', keywords: 'graph relationships map' },
    { name: 'Bookmarks', type: 'nav', icon: '⭐', route: '/bookmarks', keywords: 'bookmarks saved favorites' },
    { name: 'Knowledge Base', type: 'nav', icon: '📚', route: '/kb', keywords: 'knowledge hacktricks gtfobins payloads' },
    { name: 'Attack Flows', type: 'nav', icon: '⚡', route: '/flows', keywords: 'attack flow chain visualizer diagram' },
    { name: 'Reverse Shell Generator', type: 'nav', icon: '🐚', route: '/revshell', keywords: 'reverse bind shell revshell payload msfvenom listener nc netcat powershell bash python tty upgrade' },
    { name: 'Obsidian Vault', type: 'nav', icon: '📓', route: '/vault', keywords: 'obsidian vault notes knowledge knowledge-base' },
  );

  // Tools
  toolIndex.forEach(t => {
    commandItems.push({
      name: t.name,
      type: 'tool',
      icon: '🔧',
      route: `/tools/${t.id}`,
      keywords: `${t.name} ${t.id} ${t.category || ''} ${(t.tags || []).join(' ')} tool`,
      subtitle: t.category || '',
    });
  });

  // Domains
  try {
    const domains = getAllDomains();
    domains.forEach(d => {
      commandItems.push({
        name: d.name,
        type: 'domain',
        icon: d.icon || '⚔️',
        route: `/domains/${d.id}`,
        keywords: `${d.name} domain attack`,
        subtitle: 'Attack Domain',
      });
    });
  } catch {}

  // Ports
  try {
    const ports = getAllPorts();
    ports.forEach(p => {
      commandItems.push({
        name: `Port ${p.port} — ${p.service}`,
        type: 'port',
        icon: '🔌',
        route: `/ports/${p.port}`,
        keywords: `${p.port} ${p.service} ${p.fullName || ''} port`,
        subtitle: p.protocol,
      });
    });
  } catch {}

  // Mastery
  masterySections.forEach(s => {
    commandItems.push({
      name: s.name,
      type: 'mastery',
      icon: s.icon,
      route: `/mastery/${s.id}`,
      keywords: `${s.name} mastery learning`,
      subtitle: 'Mastery Module',
    });
  });

  commandItems.push(...extraItems);

  return commandItems;
}

// Fuzzy-ish search
function searchCommands(query) {
  const items = buildCommandIndex();
  const q = query.toLowerCase();
  const scored = items
    .map(item => {
      const name = item.name.toLowerCase();
      const kw = (item.keywords || '').toLowerCase();
      let score = 0;
      if (name === q) score = 100;
      else if (name.startsWith(q)) score = 80;
      else if (name.includes(q)) score = 60;
      else if (kw.includes(q)) score = 40;
      else return null;
      return { ...item, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);
  return scored;
}

// Type colors
function typeColor(type) {
  return {
    nav: 'var(--text-muted)',
    tool: 'var(--accent-emerald)',
    domain: 'var(--accent-amber)',
    port: 'var(--accent-cyan)',
    mastery: 'var(--accent-violet)',
    vault: 'var(--accent-emerald)',
  }[type] || 'var(--text-muted)';
}

function typeLabel(type) {
  return { nav: 'Go to', tool: 'Tool', domain: 'Domain', port: 'Port', mastery: 'Mastery', vault: 'Vault Note' }[type] || type;
}

// ── Mount the palette into the DOM ──
export function setupCommandPalette() {
  // Create the overlay
  const overlay = document.createElement('div');
  overlay.id = 'command-palette';
  overlay.className = 'np-cmd-palette';
  overlay.innerHTML = `
    <div class="np-cmd-palette__backdrop"></div>
    <div class="np-cmd-palette__dialog">
      <div class="np-cmd-palette__header">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input type="text" class="np-cmd-palette__input" placeholder="Type a command or search..." id="cmd-input" autocomplete="off" />
        <kbd class="np-cmd-palette__esc">ESC</kbd>
      </div>
      <div class="np-cmd-palette__results" id="cmd-results"></div>
      <div class="np-cmd-palette__footer">
        <span>↑↓ Navigate</span>
        <span>↵ Open</span>
        <span>ESC Close</span>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const input = document.getElementById('cmd-input');
  const results = document.getElementById('cmd-results');
  let focusedIdx = -1;
  let currentResults = [];

  function open() {
    overlay.classList.add('open');
    input.value = '';
    focusedIdx = -1;
    // Show default navigation items
    currentResults = buildCommandIndex().filter(i => i.type === 'nav');
    renderResults(currentResults, '');
    setTimeout(() => input.focus(), 50);
  }

  function close() {
    overlay.classList.remove('open');
    input.value = '';
  }

  function renderResults(items, query) {
    if (!items.length) {
      results.innerHTML = '<div class="np-cmd-palette__empty">No results found</div>';
      return;
    }
    results.innerHTML = items.map((item, i) => `
      <div class="np-cmd-palette__item ${i === focusedIdx ? 'focused' : ''}" data-idx="${i}" data-route="${item.route}">
        <span class="np-cmd-palette__item-icon">${item.icon}</span>
        <div class="np-cmd-palette__item-content">
          <span class="np-cmd-palette__item-name">${query ? highlightMatch(item.name, query) : item.name}</span>
          ${item.subtitle ? `<span class="np-cmd-palette__item-sub">${item.subtitle}</span>` : ''}
        </div>
        <span class="np-cmd-palette__item-type" style="color: ${typeColor(item.type)}">${typeLabel(item.type)}</span>
      </div>
    `).join('');
  }

  function highlightMatch(text, q) {
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx === -1) return text;
    return text.slice(0, idx) + '<strong style="color: var(--accent-cyan)">' + text.slice(idx, idx + q.length) + '</strong>' + text.slice(idx + q.length);
  }

  function selectItem(idx) {
    if (idx >= 0 && currentResults[idx]) {
      navigate(currentResults[idx].route);
      close();
    }
  }

  // Input handler
  input.addEventListener('input', () => {
    const q = input.value.trim();
    focusedIdx = 0;
    if (q.length < 1) {
      currentResults = buildCommandIndex().filter(i => i.type === 'nav');
    } else {
      currentResults = searchCommands(q);
    }
    renderResults(currentResults, q);
  });

  // Keyboard handler
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusedIdx = Math.min(focusedIdx + 1, currentResults.length - 1);
      renderResults(currentResults, input.value.trim());
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusedIdx = Math.max(focusedIdx - 1, 0);
      renderResults(currentResults, input.value.trim());
    } else if (e.key === 'Enter') {
      e.preventDefault();
      selectItem(focusedIdx);
    } else if (e.key === 'Escape') {
      close();
    }
  });

  // Click result
  results.addEventListener('click', (e) => {
    const item = e.target.closest('.np-cmd-palette__item');
    if (item) {
      selectItem(parseInt(item.dataset.idx, 10));
    }
  });

  // Backdrop click
  overlay.querySelector('.np-cmd-palette__backdrop').addEventListener('click', close);

  // Global Ctrl+K / Cmd+K shortcut
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      if (overlay.classList.contains('open')) {
        close();
      } else {
        open();
      }
    }
  });
}
