// ============================================================
// NullPath Explore / Category Page
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { categoryNavigation } from '../data/index.js';
import { technologies } from '../data/technologies.js';
import { findings } from '../data/findings.js';
import { CategoryMeta, SeverityMeta } from '../data/schema.js';

export function renderExplore(params) {
  const catNav = categoryNavigation.find(c => c.id === params.id);
  if (!catNav) {
    setPageContent('<div class="np-empty"><div class="np-empty__title">Category not found</div></div>');
    return;
  }

  let techs;
  if (catNav.platformFilter) {
    techs = technologies.filter(t => t.platforms.includes(catNav.platformFilter) && catNav.categories.includes(t.category));
  } else {
    techs = technologies.filter(t => catNav.categories.includes(t.category));
  }

  // Collect unique findings across category
  const catFindingIds = new Set();
  techs.forEach(t => t.commonFindings.forEach(f => catFindingIds.add(f)));

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${catNav.label}</span>
      </div>
      <div class="np-page-header__row">
        <h1 class="np-page-header__title" style="display: flex; align-items: center; gap: var(--space-3);">
          <span style="font-size: var(--text-xl);">${catNav.icon}</span>
          ${catNav.label}
        </h1>
      </div>
      <p class="np-page-header__description">${catNav.description}</p>
      <div style="display: flex; gap: var(--space-4); margin-top: var(--space-3); font-size: var(--text-sm); color: var(--text-muted);">
        <span><strong style="color: var(--accent-cyan);">${techs.length}</strong> technologies</span>
        <span><strong style="color: var(--accent-amber);">${catFindingIds.size}</strong> findings</span>
      </div>
    </div>

    <div class="np-section">
      <div class="np-section__title">Technologies</div>
      <div class="np-grid np-grid--auto stagger-children">
        ${techs.map(tech => {
          const catMeta = CategoryMeta[tech.category] || {};
          return `
          <a class="np-card np-card--glow" href="/technology/${tech.id}" data-link>
            <div class="np-card__gradient-border"></div>
            <div class="np-card__header">
              <div class="np-card__icon" style="background: ${catMeta.color || 'var(--bg-tertiary)'}18; font-size: 18px;">${catMeta.icon || '📦'}</div>
              <div>
                <div class="np-card__title">${tech.name}</div>
                <div class="np-card__subtitle">${catMeta.label || tech.category}${tech.defaultPorts.length ? ` · ${tech.defaultPorts.join(', ')}` : ''}</div>
              </div>
            </div>
            <div class="np-card__body">${tech.whyItMatters.slice(0, 120)}...</div>
            <div class="np-card__footer">
              <span style="font-size: var(--text-xs); color: var(--text-muted);">${tech.commonFindings.length} findings</span>
              <span style="font-size: var(--text-xs); color: var(--text-muted);">${tech.platforms.join(', ')}</span>
            </div>
          </a>`;
        }).join('')}
      </div>
    </div>
  `);

  setRightPanel(`
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">Category Findings</div>
      <p style="font-size: var(--text-xs); color: var(--text-muted); margin-bottom: var(--space-3);">Common findings across ${catNav.label}</p>
      ${Array.from(catFindingIds).slice(0, 12).map(fId => {
        const f = findings.find(x => x.id === fId);
        if (!f) return '';
        const sm = SeverityMeta[f.severity] || {};
        return `<a class="np-list-item" href="/finding/${f.id}" data-link style="padding: var(--space-2);">
          <div class="np-list-item__bullet" style="background: var(--severity-${f.severity}); width: 6px; height: 6px;"></div>
          <div class="np-list-item__content"><div class="np-list-item__title" style="font-size: var(--text-xs);">${f.name}</div></div>
        </a>`;
      }).join('')}
    </div>
  `);
}
