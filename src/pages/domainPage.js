// ============================================================
// NullPath Domain Page — Attack Domain Renderer
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { getDomainData, getDomainMeta, getAllDomains } from '../data/domains/index.js';
import { DomainMeta } from '../data/schema.js';

export async function renderDomainPage(params) {
  const domainId = params.id;

  // Find by matching ID
  const allDomains = getAllDomains();
  const domainEntry = allDomains.find(d => d.id === domainId);

  if (!domainEntry) {
    setPageContent(`<div class="np-empty"><div class="np-empty__title">Domain not found: ${domainId}</div></div>`);
    return;
  }

  // Show loading state
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/domains" data-link>Domains</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${domainEntry.name}</span>
      </div>
      <h1 class="np-page-header__title">${domainEntry.icon || '📂'} ${domainEntry.name}</h1>
    </div>
    <div class="np-section"><div class="skeleton" style="height: 400px;"></div></div>
  `);

  const domain = await getDomainData(domainId);
  if (!domain) {
    setPageContent(`
      <div class="np-page-header">
        <h1 class="np-page-header__title">${domainEntry.icon || '📂'} ${domainEntry.name}</h1>
      </div>
      <div class="np-callout np-callout--info np-section">
        <div class="np-callout__body">This domain is planned and under development. Check back soon.</div>
      </div>
    `);
    return;
  }

  const meta = DomainMeta[domainId] || { color: 'var(--text-muted)', icon: '📂' };

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/domains" data-link>Domains</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${domain.name}</span>
      </div>
      <div class="np-page-header__row">
        <h1 class="np-page-header__title">${meta.icon} ${domain.name}</h1>
      </div>
      ${domain.tagline ? `<p style="color: var(--text-secondary); font-size: var(--text-md); margin-top: var(--space-2);">${domain.tagline}</p>` : ''}
    </div>

    <!-- Overview -->
    <div class="np-callout np-callout--info np-section">
      <div class="np-callout__title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        Overview
      </div>
      <div class="np-callout__body">${domain.overview.description}</div>
    </div>

    <!-- Why It Matters -->
    ${domain.overview.whyItMatters ? `
    <div class="np-section">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">⚡</span> Why It Matters
      </div>
      <div class="stagger-children">
        ${domain.overview.whyItMatters.map(point => `
          <div class="np-tool-capability-item">
            <span class="np-tool-capability-bullet">▸</span>
            <span>${point}</span>
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    <!-- Prerequisites -->
    ${domain.overview.prerequisites ? `
    <div class="np-section">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">📋</span> Prerequisites
      </div>
      <div class="stagger-children">
        ${domain.overview.prerequisites.map(p => `
          <div class="np-tool-capability-item">
            <span class="np-tool-capability-bullet" style="color: var(--accent-amber);">•</span>
            <span style="color: var(--text-secondary);">${p}</span>
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    <!-- Attack Surface -->
    ${renderAttackSurface(domain.attackSurface)}

    <!-- Techniques -->
    ${renderTechniques(domain.techniques, meta.color)}

    <!-- Decision Tree -->
    ${renderDecisionTree(domain.decisionTree)}

    <!-- Tools Used -->
    ${domain.tools ? `
    <div class="np-section">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">🛠️</span> Tools Used
        <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); margin-left: auto;">${domain.tools.length}</span>
      </div>
      <div class="np-tool-grid stagger-children">
        ${domain.tools.map(tid => `
          <a class="np-tool-card" href="/tools/${tid}" data-link>
            <div class="np-tool-card__name">${tid}</div>
          </a>
        `).join('')}
      </div>
    </div>` : ''}

    <!-- See Also -->
    ${domain.seeAlso ? `
    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
        See Also
      </div>
      ${domain.seeAlso.externalLinks ? `
        <div class="np-see-also-grid">
          <div class="np-see-also-group">
            <div class="np-see-also-group__title">External Resources</div>
            ${domain.seeAlso.externalLinks.map(link => `<a class="np-panel-link" href="${link.url}" target="_blank" rel="noopener">🔗 ${link.name}</a>`).join('')}
          </div>
        </div>
      ` : ''}
    </div>` : ''}
  `);

  // Right panel: technique navigation
  setRightPanel(`
    <div class="np-panel-section">
      <div class="np-panel-section__title">Techniques</div>
      <nav class="np-toc">
        ${domain.techniques.map(t => `
          <a href="#technique-${t.id}" class="np-toc__link">${t.name}</a>
        `).join('')}
      </nav>
    </div>
    ${domain.relatedTechnologies ? `
    <div class="np-panel-section">
      <div class="np-panel-section__title">Related Technologies</div>
      ${domain.relatedTechnologies.map(tid => `<a class="np-panel-link" href="/technology/${tid}" data-link>${tid}</a>`).join('')}
    </div>` : ''}
  `);

  // Attach copy handlers
  attachCopyHandlers();
}

// ── Domain Index Page ──
export function renderDomainIndex() {
  const allDomains = getAllDomains();

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Attack Domains</span>
      </div>
      <h1 class="np-page-header__title">Attack Domains</h1>
      <p style="color: var(--text-secondary); margin-top: var(--space-2);">
        ${allDomains.length} specialized attack domains. Deep methodology, techniques, and decision trees.
      </p>
    </div>

    <div class="np-domain-grid stagger-children">
      ${allDomains.map(d => `
        <a class="np-domain-card ${d.status === 'planned' ? 'np-domain-card--planned' : ''}" href="/domains/${d.id}" data-link>
          <div class="np-domain-card__icon" style="color: ${d.color || 'var(--text-muted)'};">${d.icon || '📂'}</div>
          <div class="np-domain-card__info">
            <div class="np-domain-card__name">${d.name}</div>
            <div class="np-domain-card__meta">${d.techniques} techniques${d.status === 'planned' ? ' • Coming Soon' : ''}</div>
          </div>
        </a>
      `).join('')}
    </div>
  `);
  setRightPanel('');
}

// ── Render Helpers ──

function renderAttackSurface(surface) {
  if (!surface) return '';
  return `
    <div class="np-section">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">🎯</span> Attack Surface
      </div>

      ${surface.entryPoints ? `
        <h4 style="margin-bottom: var(--space-3); color: var(--text-secondary);">Entry Points</h4>
        <div class="np-flags-table" style="margin-bottom: var(--space-6);">
          <div class="np-flags-table__header">
            <div class="np-flags-table__col-flag">Service</div>
            <div class="np-flags-table__col-desc">Description</div>
          </div>
          ${surface.entryPoints.map(ep => `
            <div class="np-flags-table__row">
              <div class="np-flags-table__col-flag"><code class="np-flag-code">${ep.name}</code></div>
              <div class="np-flags-table__col-desc">${ep.description}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${surface.commonMisconfigurations ? `
        <h4 style="margin-bottom: var(--space-3); color: var(--text-secondary);">Common Misconfigurations</h4>
        <div class="stagger-children">
          ${surface.commonMisconfigurations.map(m => `
            <div class="np-tool-capability-item">
              <span class="np-tool-capability-bullet" style="color: var(--accent-rose);">⚠</span>
              <span>${m}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

function renderTechniques(techniques, color) {
  if (!techniques || !techniques.length) return '';
  const phaseColors = {
    'recon': 'var(--accent-cyan)',
    'foothold': 'var(--accent-emerald)',
    'privesc': 'var(--accent-amber)',
    'lateral-movement': 'var(--accent-violet)',
    'exfiltration': 'var(--accent-rose)',
    'persistence': 'var(--accent-orange)',
  };

  return `
    <div class="np-section">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">⚔️</span> Techniques
        <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); margin-left: auto;">${techniques.length}</span>
      </div>
      <div class="stagger-children">
        ${techniques.map(tech => {
          const phaseColor = phaseColors[tech.phase] || 'var(--text-muted)';
          return `
            <div class="np-technique-card" id="technique-${tech.id}">
              <div class="np-technique-card__header">
                <div class="np-technique-card__name">${tech.name}</div>
                <div class="np-technique-card__badges">
                  <span class="np-badge" style="background: ${phaseColor}15; color: ${phaseColor}; border: 1px solid ${phaseColor}30; font-size: var(--text-xs);">${tech.phase}</span>
                  <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); font-size: var(--text-xs);">${tech.difficulty}</span>
                  ${tech.htbFrequency ? `<span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); font-size: var(--text-xs);">${tech.htbFrequency}</span>` : ''}
                </div>
              </div>
              <p class="np-technique-card__desc">${tech.description}</p>

              ${tech.steps ? `
                <div class="np-technique-steps">
                  ${tech.steps.map((step, i) => `
                    <div class="np-recipe-step">
                      <div class="np-recipe-step__number">${i + 1}</div>
                      <div class="np-recipe-step__content">
                        <div class="np-code-block">
                          <div class="np-code-block__header">
                            <span class="np-code-block__lang">shell</span>
                            <button class="np-code-block__copy" data-copy="${escapeAttr(step.command)}">Copy</button>
                          </div>
                          <pre><code>${escapeHtml(step.command)}</code></pre>
                        </div>
                        <p class="np-recipe-step__desc">${step.description}</p>
                      </div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}

              ${tech.indicators ? `
                <div style="margin-top: var(--space-3);">
                  <div style="font-size: var(--text-sm); font-weight: 600; color: var(--text-secondary); margin-bottom: var(--space-2);">Indicators</div>
                  ${tech.indicators.map(ind => `<div class="np-tool-capability-item"><span class="np-tool-capability-bullet" style="color: var(--accent-cyan);">→</span><span style="font-size: var(--text-sm);">${ind}</span></div>`).join('')}
                </div>
              ` : ''}

              ${tech.tools ? `
                <div style="margin-top: var(--space-3); display: flex; gap: var(--space-2); flex-wrap: wrap;">
                  ${tech.tools.map(tid => `<a class="np-badge" href="/tools/${tid}" data-link style="background: var(--bg-tertiary); color: var(--accent-cyan); border: 1px solid var(--border-subtle); font-size: var(--text-xs); cursor: pointer;">${tid}</a>`).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderDecisionTree(tree) {
  if (!tree) return '';
  return `
    <div class="np-section">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">🌳</span> Decision Tree
      </div>
      <div class="np-callout np-callout--info" style="margin-bottom: var(--space-4);">
        <div class="np-callout__body" style="font-weight: 500;">${tree.root}</div>
      </div>
      <div class="np-decision-tree stagger-children">
        ${tree.nodes.map(node => `
          <div class="np-decision-node">
            <div class="np-decision-node__question">${node.question}</div>
            <div class="np-decision-node__options">
              ${node.children.map(child => `
                <a class="np-decision-option" href="#technique-${child.technique}">
                  <span class="np-decision-option__arrow">→</span>
                  ${child.label}
                </a>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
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
