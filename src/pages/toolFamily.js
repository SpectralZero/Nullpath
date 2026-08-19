// ============================================================
// NullPath Tool Family Page Template
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { getToolFamilyById } from '../data/toolFamilies.js';
import { getTechnologyById } from '../data/technologies.js';
import { getFindingById } from '../data/findings.js';
import { getSourceById } from '../data/sources.js';
import { StageMeta, TierMeta, SeverityMeta } from '../data/schema.js';

export function renderToolFamily(params) {
  const tf = getToolFamilyById(params.id);
  if (!tf) {
    setPageContent('<div class="np-empty"><div class="np-empty__title">Tool family not found</div></div>');
    return;
  }
  const stageMeta = StageMeta[tf.stage] || {};

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary);">Tool Families</span>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${tf.name}</span>
      </div>
      <div class="np-page-header__row">
        <h1 class="np-page-header__title">${tf.name}</h1>
      </div>
      <div class="np-page-header__tags">
        <span class="np-badge np-badge--stage" style="background: ${stageMeta.color}18; color: ${stageMeta.color}; border: 1px solid ${stageMeta.color}33; font-size: var(--text-xs);">
          ${stageMeta.label || tf.stage}
        </span>
      </div>
    </div>

    <div class="np-callout np-callout--info np-section">
      <div class="np-callout__title">Purpose</div>
      <div class="np-callout__body">${tf.purpose}</div>
    </div>

    <div class="np-grid np-grid--2">
      <div class="np-section">
        <div class="np-section__title" style="color: var(--accent-emerald);">
          <svg class="np-section__title-icon" style="color: var(--accent-emerald);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
          When To Use
        </div>
        <p style="line-height: 1.7;">${tf.whenToUse}</p>
      </div>
      <div class="np-section">
        <div class="np-section__title" style="color: var(--accent-rose);">
          <svg class="np-section__title-icon" style="color: var(--accent-rose);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          When NOT To Use
        </div>
        <p style="line-height: 1.7;">${tf.whenNotToUse}</p>
      </div>
    </div>

    <div class="np-grid np-grid--2">
      <div class="np-section">
        <div class="np-section__title">Common Inputs</div>
        <ul style="list-style: none; padding: 0;">
          ${tf.commonInputs.map(i => `<li style="padding: 4px 0; font-size: var(--text-sm); color: var(--text-secondary); display: flex; align-items: center; gap: 8px;"><span style="color: var(--accent-cyan);">→</span> ${i}</li>`).join('')}
        </ul>
      </div>
      <div class="np-section">
        <div class="np-section__title">Expected Outputs</div>
        <ul style="list-style: none; padding: 0;">
          ${tf.expectedOutputs.map(o => `<li style="padding: 4px 0; font-size: var(--text-sm); color: var(--text-secondary); display: flex; align-items: center; gap: 8px;"><span style="color: var(--accent-emerald);">←</span> ${o}</li>`).join('')}
        </ul>
      </div>
    </div>

    ${tf.commonMistakes && tf.commonMistakes.length ? `
    <div class="np-section">
      <div class="np-section__title" style="color: var(--accent-amber);">
        <svg class="np-section__title-icon" style="color: var(--accent-amber);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
        Common Mistakes
      </div>
      ${tf.commonMistakes.map(m => `
        <div class="np-clue np-clue--weaken"><div class="np-clue__text">${m}</div></div>
      `).join('')}
    </div>` : ''}

    ${tf.commandTemplates && tf.commandTemplates.length ? `
    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
        Baseline Command Templates
      </div>
      ${tf.commandTemplates.map(ct => {
        const src = getSourceById(ct.source);
        return `
        <div class="np-command">
          <div class="np-command__header">
            <span class="np-command__purpose">${ct.purpose}</span>
            <button class="np-command__copy-btn" onclick="navigator.clipboard.writeText('${ct.template.replace(/'/g, "\\'")}')">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
              Copy
            </button>
          </div>
          <div class="np-command__body">${highlightPlaceholders(ct.template)}</div>
          <div class="np-command__explanation">${ct.explanation}</div>
          ${ct.caveats && ct.caveats.length ? `<div class="np-command__explanation" style="color: var(--accent-amber);"><strong>⚠ Caveats:</strong> ${ct.caveats.join('. ')}</div>` : ''}
          ${src ? `<div class="np-command__source">
            <span>Source:</span>
            <span class="np-badge ${(TierMeta[src.trustTier] || {}).cssClass || ''}" style="font-size: 9px;">${(TierMeta[src.trustTier] || {}).label || ''}</span>
            <span>${src.name}</span>
          </div>` : ''}
        </div>`;
      }).join('')}
    </div>` : ''}

    ${tf.officialDocs && tf.officialDocs.length ? `
    <div class="np-section">
      <div class="np-section__title">Official Documentation</div>
      ${tf.officialDocs.map(url => `
        <div class="np-source">
          <span class="np-badge np-badge--tier-1" style="font-size: 10px;">Official</span>
          <a class="np-source__name" href="${url}" target="_blank" rel="noopener" style="color: var(--accent-cyan);">${url}</a>
          <span class="np-source__link">↗</span>
        </div>
      `).join('')}
    </div>` : ''}
  `);

  // Right Panel
  const relatedTechs = (tf.relatedTechnologies || []).map(id => getTechnologyById(id)).filter(Boolean);
  const relatedFindings = (tf.relatedFindings || []).map(id => getFindingById(id)).filter(Boolean);

  setRightPanel(`
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">Related Technologies</div>
      ${relatedTechs.map(t => `
        <a class="np-list-item" href="/technology/${t.id}" data-link style="padding: var(--space-2);">
          <div class="np-list-item__content"><div class="np-list-item__title" style="font-size: var(--text-xs);">${t.name}</div></div>
        </a>
      `).join('')}
    </div>
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">Related Findings</div>
      ${relatedFindings.slice(0, 8).map(f => {
        const sm = SeverityMeta[f.severity] || {};
        return `<a class="np-list-item" href="/finding/${f.id}" data-link style="padding: var(--space-2);">
          <div class="np-list-item__bullet" style="background: var(--severity-${f.severity}); width: 6px; height: 6px;"></div>
          <div class="np-list-item__content"><div class="np-list-item__title" style="font-size: var(--text-xs);">${f.name}</div></div>
        </a>`;
      }).join('')}
    </div>
  `);
}

function highlightPlaceholders(template) {
  return template.replace(/\{\{(\w+)\}\}/g, '<span class="np-command__placeholder">{{$1}}</span>');
}
