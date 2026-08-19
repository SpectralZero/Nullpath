// ============================================================
// NullPath Port Encyclopedia Page
// Searchable port database with full attack methodologies
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { getPortEntry, searchPorts, getAllPorts, getPortCount } from '../data/ports/index.js';
import { getToolMeta } from '../data/tools/index.js';

export function renderPortEncyclopedia() {
  const allPorts = getAllPorts();

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Port Encyclopedia</span>
      </div>
      <h1 class="np-page-header__title">🔌 Port Encyclopedia</h1>
      <p style="color: var(--text-secondary); margin-top: var(--space-2);">
        ${getPortCount()} ports documented with full attack methodologies. Type a port number to jump straight to the attack guide.
      </p>
    </div>

    <!-- Search -->
    <div class="np-section">
      <div class="np-port-search-container">
        <input
          type="text"
          id="port-search-input"
          class="np-port-search"
          placeholder="Search by port number, service name, or software..."
          autocomplete="off"
        />
        <div class="np-port-search-hint">Try: 445, ssh, redis, apache</div>
      </div>
    </div>

    <!-- Port List -->
    <div id="port-results" class="np-section">
      <div class="np-port-grid stagger-children">
        ${allPorts.map(p => renderPortCard(p)).join('')}
      </div>
    </div>
  `);

  setRightPanel(`
    <div class="np-panel-section">
      <div class="np-panel-section__title">Quick Ports</div>
      <nav class="np-toc">
        ${allPorts.map(p => `<a href="/ports/${p.port}" data-link class="np-toc__link"><span style="font-family: var(--font-mono); color: var(--accent-cyan);">${p.port}</span> — ${p.service}</a>`).join('')}
      </nav>
    </div>
  `);

  // Attach search handler
  setTimeout(() => {
    const input = document.getElementById('port-search-input');
    if (input) {
      input.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        const results = query ? searchPorts(query) : allPorts;
        const container = document.getElementById('port-results');
        if (container) {
          container.innerHTML = `
            <div class="np-port-grid stagger-children">
              ${results.length ? results.map(p => renderPortCard(p)).join('') : '<div class="np-empty" style="padding: var(--space-8);"><div class="np-empty__title">No ports match your query</div></div>'}
            </div>
          `;
        }
      });
      input.focus();
    }
  }, 100);
}

export function renderPortPage(params) {
  const portNumber = parseInt(params.number, 10);
  const port = getPortEntry(portNumber);

  if (!port) {
    setPageContent(`
      <div class="np-page-header">
        <div class="np-page-header__breadcrumbs">
          <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <a class="np-page-header__breadcrumb-link" href="/ports" data-link>Ports</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <span style="color: var(--text-secondary)">Port ${portNumber}</span>
        </div>
        <h1 class="np-page-header__title">Port ${portNumber}</h1>
      </div>
      <div class="np-callout np-callout--info np-section">
        <div class="np-callout__body">No detailed data for port ${portNumber} yet. This port will be added as the encyclopedia expands.</div>
      </div>
    `);
    return;
  }

  // Resolve tool names from registry for cross-referencing
  const resolvedTools = port.tools.map(tid => {
    const meta = getToolMeta(tid);
    return meta ? { id: tid, name: meta.name, found: true } : { id: tid, name: tid, found: false };
  });

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/ports" data-link>Ports</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Port ${port.port}</span>
      </div>
      <div class="np-page-header__row">
        <h1 class="np-page-header__title">
          <span style="font-family: var(--font-mono); color: var(--accent-cyan);">${port.port}/${port.protocol}</span>
          — ${port.service}
        </h1>
      </div>
      <div class="np-page-header__tags">
        <span class="np-badge np-badge--platform">${port.protocol}</span>
        <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-secondary); border: 1px solid var(--border-subtle);">${port.fullName}</span>
        <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); font-size: var(--text-xs);">HTB: ${port.htbFrequency || 'unknown'}</span>
      </div>
    </div>

    <!-- Description -->
    <div class="np-callout np-callout--info np-section">
      <div class="np-callout__body">${port.description}</div>
    </div>

    <!-- Common Software -->
    <div class="np-section">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">📦</span> Common Software
      </div>
      <div style="display: flex; gap: var(--space-2); flex-wrap: wrap;">
        ${port.commonSoftware.map(s => `<span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-primary); border: 1px solid var(--border-subtle);">${s}</span>`).join('')}
      </div>
    </div>

    <!-- Enumeration Commands -->
    <div class="np-section" id="enumeration">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">🔍</span> Enumeration Commands
        <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); margin-left: auto;">${port.enumeration.length}</span>
      </div>
      <div class="stagger-children">
        ${port.enumeration.map((cmd, i) => `
          <div class="np-recipe-step">
            <div class="np-recipe-step__number">${i + 1}</div>
            <div class="np-recipe-step__content">
              <div class="np-code-block">
                <div class="np-code-block__header">
                  <span class="np-code-block__lang">shell</span>
                  <button class="np-code-block__copy" data-copy="${escapeAttr(cmd.command)}">Copy</button>
                </div>
                <pre><code>${escapeHtml(cmd.command)}</code></pre>
              </div>
              <p class="np-recipe-step__desc">${cmd.description}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Attack Chain -->
    <div class="np-section" id="attack-chain">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">⚔️</span> Attack Chain
      </div>
      <div class="np-attack-chain stagger-children">
        ${port.attackChain.map((step, i) => `
          <div class="np-attack-chain-step">
            <div class="np-attack-chain-step__number">${i + 1}</div>
            <div class="np-attack-chain-step__text">${step}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Vulnerabilities -->
    <div class="np-section" id="vulnerabilities">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">🐛</span> Common Vulnerabilities
      </div>
      <div style="display: flex; gap: var(--space-2); flex-wrap: wrap;">
        ${port.vulnerabilities.map(v => `<a class="np-badge" href="/finding/${v}" data-link style="background: var(--accent-rose-dim); color: var(--accent-rose); border: 1px solid hsla(350, 80%, 60%, 0.3); cursor: pointer;">${v}</a>`).join('')}
      </div>
    </div>

    <!-- Tools (Cross-Referenced) -->
    <div class="np-section" id="tools">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">🛠️</span> Recommended Tools
      </div>
      <div class="np-tool-grid stagger-children">
        ${resolvedTools.map(t => `
          <a class="np-tool-card" href="/tools/${t.id}" data-link>
            <div class="np-tool-card__name">${t.name}</div>
            <div class="np-tool-card__tags">
              <span class="np-tool-card__tag">port ${port.port}</span>
              <span class="np-tool-card__tag">${port.service.toLowerCase()}</span>
            </div>
          </a>
        `).join('')}
      </div>
    </div>

    <!-- Related Technologies -->
    ${port.relatedTechnologies && port.relatedTechnologies.length ? `
    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
        Related Technologies
      </div>
      <div style="display: flex; gap: var(--space-2); flex-wrap: wrap;">
        ${port.relatedTechnologies.map(t => `<a class="np-badge" href="/technology/${t}" data-link style="background: var(--bg-tertiary); color: var(--accent-cyan); border: 1px solid var(--border-subtle); cursor: pointer;">${t}</a>`).join('')}
      </div>
    </div>` : ''}
  `);

  setRightPanel(`
    <div class="np-panel-section">
      <div class="np-panel-section__title">On This Page</div>
      <nav class="np-toc">
        <a href="#enumeration" class="np-toc__link">Enumeration</a>
        <a href="#attack-chain" class="np-toc__link">Attack Chain</a>
        <a href="#vulnerabilities" class="np-toc__link">Vulnerabilities</a>
        <a href="#tools" class="np-toc__link">Tools</a>
      </nav>
    </div>
    <div class="np-panel-section">
      <div class="np-panel-section__title">Related Tools</div>
      <div style="display: flex; flex-direction: column; gap: var(--space-2);">
        ${resolvedTools.map(t => `<a class="np-panel-link" href="/tools/${t.id}" data-link>🔧 ${t.name}</a>`).join('')}
      </div>
    </div>
  `);

  attachCopyHandlers();
}

// ── Helpers ──

function renderPortCard(port) {
  return `
    <a class="np-port-card" href="/ports/${port.port}" data-link>
      <div class="np-port-card__number">${port.port}</div>
      <div class="np-port-card__info">
        <div class="np-port-card__service">${port.service}</div>
        <div class="np-port-card__desc">${port.description.slice(0, 80)}${port.description.length > 80 ? '...' : ''}</div>
      </div>
      <div class="np-port-card__protocol">${port.protocol}</div>
    </a>
  `;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function attachCopyHandlers() {
  setTimeout(() => {
    document.querySelectorAll('.np-code-block__copy').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const text = e.target.dataset.copy;
        navigator.clipboard.writeText(text).then(() => {
          const original = e.target.textContent;
          e.target.textContent = 'Copied!';
          e.target.style.color = 'var(--accent-emerald)';
          setTimeout(() => { e.target.textContent = original; e.target.style.color = ''; }, 1500);
        });
      });
    });
  }, 100);
}
