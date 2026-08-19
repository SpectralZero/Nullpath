// ============================================================
// NullPath Finding Page Template
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { getFindingById } from '../data/findings.js';
import { getTechnologyById } from '../data/technologies.js';
import { getToolFamilyById } from '../data/toolFamilies.js';
import { getSourceById } from '../data/sources.js';
import { SeverityMeta, TierMeta, StageMeta } from '../data/schema.js';

export function renderFinding(params) {
  const finding = getFindingById(params.id);
  if (!finding) {
    setPageContent('<div class="np-empty"><div class="np-empty__title">Finding not found</div></div>');
    return;
  }
  const sevMeta = SeverityMeta[finding.severity] || {};

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary);">Findings</span>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${finding.name}</span>
      </div>
      <div class="np-page-header__row">
        <h1 class="np-page-header__title">${finding.name}</h1>
      </div>
      <div class="np-page-header__tags">
        <span class="np-badge ${sevMeta.cssClass || ''} np-badge--dot">${sevMeta.label || finding.severity}</span>
      </div>
      <p class="np-page-header__description" style="margin-top: var(--space-3);">${finding.description}</p>
    </div>

    <div class="np-callout np-callout--${finding.severity === 'critical' || finding.severity === 'high' ? 'danger' : 'warning'} np-section">
      <div class="np-callout__title">Why It Matters</div>
      <div class="np-callout__body">${finding.whyItMatters}</div>
    </div>

    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/></svg>
        Where It Appears
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);">
        ${finding.whereItAppears.map(techId => {
          const tech = getTechnologyById(techId);
          return tech ? `<a class="np-tag" href="/technology/${tech.id}" data-link>${tech.name}</a>` : `<span class="np-tag">${techId}</span>`;
        }).join('')}
      </div>
    </div>

    <div class="np-grid np-grid--2">
      <div class="np-section">
        <div class="np-section__title" style="color: var(--accent-emerald);">
          <svg class="np-section__title-icon" style="color: var(--accent-emerald);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
          Strengthening Clues
        </div>
        ${finding.strengtheningClues.map(c => `
          <div class="np-clue np-clue--strengthen"><div class="np-clue__text">${c}</div></div>
        `).join('')}
      </div>
      <div class="np-section">
        <div class="np-section__title" style="color: var(--accent-amber);">
          <svg class="np-section__title-icon" style="color: var(--accent-amber);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          Weakening Clues
        </div>
        ${finding.weakeningClues.map(c => `
          <div class="np-clue np-clue--weaken"><div class="np-clue__text">${c}</div></div>
        `).join('')}
      </div>
    </div>

    ${finding.falsePositiveClues && finding.falsePositiveClues.length ? `
    <div class="np-section">
      <div class="np-section__title" style="color: var(--accent-rose);">
        <svg class="np-section__title-icon" style="color: var(--accent-rose);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
        False Positive Guidance
      </div>
      ${finding.falsePositiveClues.map(c => `
        <div class="np-clue np-clue--false-positive"><div class="np-clue__text">${c}</div></div>
      `).join('')}
    </div>` : ''}

    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        Common Next Checks
      </div>
      <div class="stagger-children">
        ${(finding.nextChecks || []).map((ncId, i) => {
          const nc = getFindingById(ncId);
          return `
          <a class="np-list-item" href="${nc ? `/finding/${nc.id}` : '#'}" data-link>
            <div style="width: 24px; height: 24px; border-radius: 50%; background: var(--bg-tertiary); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: var(--accent-cyan); flex-shrink: 0;">${i + 1}</div>
            <div class="np-list-item__content">
              <div class="np-list-item__title">${nc ? nc.name : ncId}</div>
              ${nc ? `<div class="np-list-item__desc">${nc.description.slice(0, 80)}...</div>` : ''}
            </div>
          </a>`;
        }).join('')}
      </div>
    </div>

    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>
        Relevant Tool Families
      </div>
      <div class="np-grid np-grid--2 stagger-children">
        ${(finding.toolFamilies || []).map(tfId => {
          const tf = getToolFamilyById(tfId);
          if (!tf) return '';
          const stageMeta = StageMeta[tf.stage] || {};
          return `
          <a class="np-card" href="/tool/${tf.id}" data-link>
            <div class="np-card__gradient-border"></div>
            <div class="np-card__title">${tf.name}</div>
            <div class="np-badge np-badge--stage" style="background: ${stageMeta.color}18; color: ${stageMeta.color}; border: 1px solid ${stageMeta.color}33; margin-top: 4px;">${stageMeta.label || tf.stage}</div>
          </a>`;
        }).join('')}
      </div>
    </div>

    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
        Sources
      </div>
      ${(finding.sources || []).map(sId => {
        const src = getSourceById(sId);
        if (!src) return '';
        const tierMeta = TierMeta[src.trustTier] || {};
        return `<div class="np-source">
          <span class="np-badge ${tierMeta.cssClass || ''}" style="font-size: 10px;">${tierMeta.label || ''}</span>
          <span class="np-source__name">${src.name}</span>
          <a class="np-source__link" href="${src.url}" target="_blank" rel="noopener">↗</a>
        </div>`;
      }).join('')}
    </div>
  `);

  // Right panel
  const relatedFindings = (finding.relatedFindings || []).map(id => getFindingById(id)).filter(Boolean);
  setRightPanel(`
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">Related Findings</div>
      ${relatedFindings.map(f => {
        const sm = SeverityMeta[f.severity] || {};
        return `<a class="np-list-item" href="/finding/${f.id}" data-link style="padding: var(--space-2);">
          <div class="np-list-item__bullet" style="background: var(--severity-${f.severity}); width: 6px; height: 6px;"></div>
          <div class="np-list-item__content"><div class="np-list-item__title" style="font-size: var(--text-xs);">${f.name}</div></div>
          <span class="np-badge ${sm.cssClass}" style="font-size: 9px;">${sm.label}</span>
        </a>`;
      }).join('') || '<p style="font-size: var(--text-xs); color: var(--text-muted); padding: var(--space-2);">No related findings</p>'}
    </div>
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">Technologies Affected</div>
      ${finding.whereItAppears.slice(0, 8).map(techId => {
        const tech = getTechnologyById(techId);
        return tech ? `<a class="np-list-item" href="/technology/${tech.id}" data-link style="padding: var(--space-2);">
          <div class="np-list-item__content"><div class="np-list-item__title" style="font-size: var(--text-xs);">${tech.name}</div></div>
        </a>` : '';
      }).join('')}
    </div>
  `);
}
