// ============================================================
// NullPath Technology Page Template
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { getTechnologyById, technologies } from '../data/technologies.js';
import { getFindingById } from '../data/findings.js';
import { getToolFamilyById } from '../data/toolFamilies.js';
import { getCheckClassById } from '../data/checkClasses.js';
import { getSourceById } from '../data/sources.js';
import { CategoryMeta, SeverityMeta, TierMeta, StageMeta } from '../data/schema.js';
import { graph } from '../data/graph.js';
import { getCommandsForTech, getSourceInfo, getStageLabel } from '../data/commands/index.js';
import { knowledgeMap } from '../data/knowledge-map.js';

export function renderTechnology(params) {
  const tech = getTechnologyById(params.id);
  if (!tech) {
    setPageContent('<div class="np-empty"><div class="np-empty__title">Technology not found</div></div>');
    return;
  }

  const catMeta = CategoryMeta[tech.category] || { label: tech.category, icon: '📦' };

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/explore/${getCategoryDomain(tech)}" data-link>${catMeta.label}</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${tech.name}</span>
      </div>
      <div class="np-page-header__row">
        <h1 class="np-page-header__title">${tech.name}</h1>
      </div>
      <div class="np-page-header__tags">
        <span class="np-badge np-badge--category"><span style="margin-right: 4px;">${catMeta.icon}</span> ${catMeta.label}</span>
        ${tech.platforms.map(p => `<span class="np-badge np-badge--platform">${p}</span>`).join('')}
        ${tech.defaultPorts.length ? `<span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-secondary); border: 1px solid var(--border-subtle); font-family: var(--font-mono);">Ports: ${tech.defaultPorts.join(', ')}</span>` : ''}
      </div>
    </div>

    <div class="np-callout np-callout--info np-section">
      <div class="np-callout__title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        Why It Matters
      </div>
      <div class="np-callout__body">${tech.whyItMatters}</div>
    </div>

    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/></svg>
        Overview
      </div>
      <p style="line-height: 1.7;">${tech.overview}</p>
      ${tech.aliases.length ? `<p style="font-size: var(--text-sm); color: var(--text-muted); margin-top: var(--space-2);"><strong>Also known as:</strong> ${tech.aliases.join(', ')}</p>` : ''}
    </div>

    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        Common Findings
        <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); margin-left: auto;">${tech.commonFindings.length}</span>
      </div>
      <div class="stagger-children">
        ${tech.commonFindings.map(fId => {
          const finding = getFindingById(fId);
          if (!finding) return `<div class="np-list-item"><div class="np-list-item__content"><div class="np-list-item__title">${fId}</div></div></div>`;
          const sevMeta = SeverityMeta[finding.severity] || {};
          return `
          <a class="np-list-item" href="/finding/${finding.id}" data-link>
            <div class="np-list-item__bullet" style="background: var(--severity-${finding.severity});"></div>
            <div class="np-list-item__content">
              <div class="np-list-item__title">${finding.name}</div>
              <div class="np-list-item__desc">${finding.description.slice(0, 120)}${finding.description.length > 120 ? '...' : ''}</div>
            </div>
            <span class="np-badge ${sevMeta.cssClass || ''}">${sevMeta.label || finding.severity}</span>
          </a>`;
        }).join('')}
      </div>
    </div>

    ${tech.commonMisconfigurations && tech.commonMisconfigurations.length ? `
    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>
        Common Misconfigurations
      </div>
      <div class="stagger-children">
        ${tech.commonMisconfigurations.map(m => `
          <div class="np-clue np-clue--weaken">
            <div class="np-clue__text">${formatMisconfigName(m)}</div>
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    ${tech.patterns && tech.patterns.length ? `
    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        Patterns & Indicators
      </div>
      <div class="stagger-children">
        ${tech.patterns.map(p => `
          <div class="np-clue np-clue--strengthen">
            <div class="np-clue__text">
              <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); font-size: 10px; margin-right: 6px;">${p.type}</span>
              <code>${p.value}</code>
              <span style="margin-left: 8px; font-size: var(--text-xs); color: var(--text-muted);">Confidence: ${Math.round(p.confidence * 100)}%</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>
        Related Tool Families
      </div>
      <div class="np-grid np-grid--2 stagger-children">
        ${(tech.toolFamilies || []).map(tfId => {
          const tf = getToolFamilyById(tfId);
          if (!tf) return '';
          const stageMeta = StageMeta[tf.stage] || {};
          return `
          <a class="np-card" href="/tool/${tf.id}" data-link>
            <div class="np-card__gradient-border"></div>
            <div class="np-card__title">${tf.name}</div>
            <div class="np-badge np-badge--stage" style="background: ${stageMeta.color}18; color: ${stageMeta.color}; border: 1px solid ${stageMeta.color}33; margin-top: 4px;">
              ${stageMeta.label || tf.stage}
            </div>
            <div class="np-card__body" style="margin-top: 8px;">${tf.purpose.slice(0, 100)}...</div>
          </a>`;
        }).join('')}
      </div>
    </div>

    ${tech.managementSurfaces && tech.managementSurfaces.length ? `
    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        Management Surfaces
      </div>
      <div class="stagger-children">
        ${tech.managementSurfaces.map(ms => `
          <div class="np-card np-card--flat" style="padding: var(--space-3); margin-bottom: var(--space-2);">
            <div style="display: flex; align-items: center; gap: var(--space-3);">
              <strong style="font-size: var(--text-sm); color: var(--text-primary);">${ms.name}</strong>
              <code style="font-size: var(--text-xs);">${ms.path}</code>
              ${ms.port ? `<span style="font-size: var(--text-xs); color: var(--text-muted);">:${ms.port}</span>` : ''}
              <span class="np-badge ${ms.authRequired ? 'np-badge--severity-medium' : 'np-badge--severity-high'}" style="margin-left: auto;">
                ${ms.authRequired ? '🔒 Auth Required' : '⚠️ May Be Open'}
              </span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    ${renderCommandSection(tech)}

    ${renderKnowledgeSection(tech)}

    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
        Sources
      </div>
      ${(tech.sources || []).map(sId => {
        const src = getSourceById(sId);
        if (!src) return '';
        const tierMeta = TierMeta[src.trustTier] || {};
        return `
        <div class="np-source">
          <span class="np-badge ${tierMeta.cssClass || ''}" style="font-size: 10px;">${tierMeta.label || ''}</span>
          <span class="np-source__name">${src.name}</span>
          <a class="np-source__link" href="${src.url}" target="_blank" rel="noopener">↗</a>
        </div>`;
      }).join('')}
    </div>
  `);

  // Render right panel
  renderTechRightPanel(tech);

  // Attach copy handlers for command reference
  setTimeout(() => {
    document.querySelectorAll('.np-cmd-copy').forEach(btn => {
      btn.addEventListener('click', () => {
        const cmd = decodeURIComponent(btn.dataset.cmd);
        navigator.clipboard.writeText(cmd).then(() => {
          btn.textContent = '✓ Copied';
          btn.style.color = 'var(--accent-cyan)';
          btn.style.borderColor = 'var(--accent-cyan)';
          setTimeout(() => {
            btn.textContent = '⎘ Copy';
            btn.style.color = '';
            btn.style.borderColor = '';
          }, 2000);
        });
      });
    });

    // Knowledge article expand handlers
    document.querySelectorAll('.kb-article-toggle').forEach(toggle => {
      toggle.addEventListener('click', async () => {
        const container = toggle.closest('.kb-article');
        const viewer = container.querySelector('.kb-article-content');
        const arrow = toggle.querySelector('.kb-arrow');
        
        if (viewer.style.display === 'block') {
          viewer.style.display = 'none';
          arrow.textContent = '▶';
          return;
        }
        
        arrow.textContent = '▼';
        viewer.style.display = 'block';
        
        if (viewer.dataset.loaded) return;
        
        const filePath = container.dataset.filepath;
        const ext = container.dataset.ext;
        const isImage = container.dataset.isimage === 'true';
        
        viewer.innerHTML = '<div style="padding: 20px; color: var(--text-muted); text-align: center;"><span style="opacity: 0.6;">⏳</span> Loading article...</div>';
        
        try {
          if (isImage) {
            viewer.innerHTML = `<div style="padding: 24px; text-align: center; background: rgba(0,0,0,0.15);"><img src="/${filePath}" style="max-width: 100%; border-radius: 6px;" onerror="this.parentElement.innerHTML='<span style=color:var(--text-muted)>Image unavailable</span>'" /></div>`;
          } else {
            const resp = await fetch('/' + filePath);
            if (!resp.ok) throw new Error('HTTP ' + resp.status);
            const text = await resp.text();
            if (ext === '.md') {
              viewer.innerHTML = `<div class="kb-reader" style="padding: 28px 32px; line-height: 1.85; font-size: 14px; color: #c4c9d4; font-family: -apple-system, 'Segoe UI', sans-serif; max-width: 800px;">${renderInlineMarkdown(text, filePath)}</div>`;
            } else {
              viewer.innerHTML = `<pre style="padding: 20px; background: rgba(0,0,0,0.2); border-radius: 6px; overflow-x: auto; font-size: 12.5px; line-height: 1.7; color: #a8b4c0; margin: 16px; font-family: 'Cascadia Code', 'Fira Code', 'JetBrains Mono', monospace;">${escapeHtml(text)}</pre>`;
            }
          }
          viewer.dataset.loaded = 'true';
        } catch(e) {
          viewer.innerHTML = `<div style="padding: 12px; color: var(--severity-high);">Failed to load: ${escapeHtml(e.message)}</div>`;
        }
      });
    });
  }, 50);
}

function renderTechRightPanel(tech) {
  const relatedTechs = (tech.relatedTechnologies || []).map(id => {
    const t = getTechnologyById(id);
    return t ? t : null;
  }).filter(Boolean);

  const checkClassList = (tech.checkClasses || []).map(id => {
    const cc = getCheckClassById(id);
    return cc ? cc : null;
  }).filter(Boolean);

  setRightPanel(`
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        What Often Comes Next
      </div>
      ${tech.commonFindings.slice(0, 5).map(fId => {
        const f = getFindingById(fId);
        if (!f) return '';
        return `<a class="np-list-item" href="/finding/${f.id}" data-link style="padding: var(--space-2);">
          <div class="np-list-item__bullet" style="background: var(--severity-${f.severity}); width: 6px; height: 6px;"></div>
          <div class="np-list-item__content"><div class="np-list-item__title" style="font-size: var(--text-xs);">${f.name}</div></div>
        </a>`;
      }).join('')}
    </div>

    ${relatedTechs.length ? `
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/></svg>
        Related Technologies
      </div>
      ${relatedTechs.map(t => `
        <a class="np-list-item" href="/technology/${t.id}" data-link style="padding: var(--space-2);">
          <div class="np-list-item__content"><div class="np-list-item__title" style="font-size: var(--text-xs);">${t.name}</div>
          <div class="np-list-item__desc">${(CategoryMeta[t.category] || {}).label || t.category}</div></div>
        </a>
      `).join('')}
    </div>` : ''}

    ${checkClassList.length ? `
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
        Check Classes
      </div>
      ${checkClassList.map(cc => `
        <div class="np-list-item" style="padding: var(--space-2); cursor: default;">
          <div class="np-list-item__content">
            <div class="np-list-item__title" style="font-size: var(--text-xs);">${cc.name}</div>
            ${cc.methodologyId ? `<div class="np-list-item__desc" style="font-family: var(--font-mono);">${cc.methodologyId}</div>` : ''}
          </div>
        </div>
      `).join('')}
    </div>` : ''}

    ${tech.environmentNotes ? `
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/></svg>
        Environment Notes
      </div>
      ${Object.entries(tech.environmentNotes).map(([platform, notes]) => `
        <div style="margin-bottom: var(--space-3);">
          <div style="font-size: var(--text-xs); font-weight: 600; color: var(--accent-cyan); margin-bottom: 4px; text-transform: uppercase;">${platform}</div>
          ${notes.configPath ? `<div style="font-size: 11px; color: var(--text-muted);"><strong>Config:</strong> <code style="font-size: 10px;">${notes.configPath}</code></div>` : ''}
          ${notes.processName ? `<div style="font-size: 11px; color: var(--text-muted);"><strong>Process:</strong> <code style="font-size: 10px;">${notes.processName}</code></div>` : ''}
        </div>
      `).join('')}
    </div>` : ''}
  `);
}

function getCategoryDomain(tech) {
  const catMap = {
    'web-server': 'web', 'app-server': 'web', 'web-application': 'web', 'framework': 'web',
    'database': 'databases', 'cache': 'databases',
    'identity': 'windows', 'remote-access': 'linux',
    'file-sharing': 'linux', 'os-service': 'linux',
    'network-service': 'network', 'mail-server': 'network',
    'ci-cd': 'cicd', 'monitoring': 'cicd',
  };
  return catMap[tech.category] || 'web';
}

function formatMisconfigName(slug) {
  return slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

// Stage colors for command sections
const stageSectionColors = {
  reconnaissance: { icon: '🔍', color: '#58a6ff', label: 'Reconnaissance' },
  enumeration: { icon: '📋', color: '#7ee787', label: 'Enumeration' },
  exploitation: { icon: '💥', color: '#f85149', label: 'Exploitation' },
  configReview: { icon: '⚙️', color: '#d2a8ff', label: 'Configuration Review' },
  resources: { icon: '🔗', color: '#f0883e', label: 'Online Tools & Resources' },
};

function renderCommandSection(tech) {
  const commands = getCommandsForTech(tech.id);
  if (!commands) return '';

  const stages = Object.entries(commands).filter(([, cmds]) => Array.isArray(cmds) && cmds.length > 0);
  if (!stages.length) return '';

  let totalCmds = 0;
  stages.forEach(([, cmds]) => { totalCmds += cmds.length; });

  return `
    <div class="np-section" id="command-reference">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
        Operator Command Reference
        <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); margin-left: auto;">${totalCmds} commands</span>
      </div>
      <p style="font-size: var(--text-sm); color: var(--text-muted); margin-bottom: var(--space-4); line-height: 1.6;">
        Complete command reference compiled from HackTricks, GTFOBins, PayloadsAllTheThings, OWASP WSTG, Nmap docs, and tool documentation. 
        Replace <code style="color: var(--accent-amber);">{{placeholders}}</code> with your target values.
      </p>

      ${stages.map(([stage, cmds]) => {
        const meta = stageSectionColors[stage] || { icon: '📌', color: '#8b949e', label: stage };
        return `
        <div class="np-cmd-stage" style="margin-bottom: var(--space-5);">
          <div class="np-cmd-stage__header" style="display: flex; align-items: center; gap: var(--space-2); margin-bottom: var(--space-3); padding-bottom: var(--space-2); border-bottom: 1px solid var(--border-subtle);">
            <span style="font-size: 18px;">${meta.icon}</span>
            <span style="font-weight: 700; color: ${meta.color}; font-size: var(--text-base);">${meta.label}</span>
            <span class="np-badge" style="background: ${meta.color}15; color: ${meta.color}; border: 1px solid ${meta.color}33; font-size: 10px; margin-left: auto;">${cmds.length}</span>
          </div>
          <div class="stagger-children">
            ${cmds.map((c, i) => renderSingleCommand(c, stage, i)).join('')}
          </div>
        </div>`;
      }).join('')}
    </div>`;
}

function renderSingleCommand(c, stage, idx) {
  const srcInfo = getSourceInfo(c.source);
  const srcTypeClass = srcInfo.type === 'official' ? 'np-badge--tier-official' 
    : srcInfo.type === 'primary' ? 'np-badge--tier-primary'
    : srcInfo.type === 'authority' ? 'np-badge--tier-authority'
    : srcInfo.type === 'resource' ? 'np-badge--tier-resource'
    : 'np-badge--tier-community';

  // Online tool/resource — render as clickable link
  if (c.isResource || c.source === 'online-tool') {
    return `
    <div class="np-cmd-block" style="background: var(--bg-secondary); border: 1px solid #f0883e33; border-radius: var(--radius-md); margin-bottom: var(--space-2); overflow: hidden;">
      <div style="display: flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-3); background: var(--bg-primary);">
        <span style="font-weight: 600; font-size: var(--text-sm); color: var(--text-primary); flex: 1;">${escapeHtml(c.name)}</span>
        <span class="np-badge" style="background: #f0883e15; color: #f0883e; border: 1px solid #f0883e33; font-size: 9px;">${c.resourceType || 'Tool'}</span>
        <a href="${escapeHtml(c.cmd)}" target="_blank" rel="noopener" style="background: none; border: 1px solid #f0883e55; color: #f0883e; padding: 2px 10px; border-radius: 4px; cursor: pointer; font-size: 11px; text-decoration: none; transition: all 0.2s;">
          ↗ Open
        </a>
      </div>
      <div style="padding: var(--space-2) var(--space-3); font-size: 12px; color: var(--accent-cyan); font-family: var(--font-mono);">${escapeHtml(c.cmd)}</div>
      <div style="padding: var(--space-1) var(--space-3) var(--space-2); font-size: 11px; color: var(--text-muted);">${escapeHtml(c.desc)}</div>
    </div>`;
  }

  // Highlight {{placeholders}} in the command
  const highlightedCmd = escapeHtml(c.cmd)
    .replace(/\{\{(\w+)\}\}/g, '<span style="color: var(--accent-amber); font-weight: 600;">{{$1}}</span>');

  return `
    <div class="np-cmd-block" style="background: var(--bg-secondary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); margin-bottom: var(--space-2); overflow: hidden; transition: border-color 0.2s;">
      <div style="display: flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-3); background: var(--bg-primary);">
        <span style="font-weight: 600; font-size: var(--text-sm); color: var(--text-primary); flex: 1;">${escapeHtml(c.name)}</span>
        ${c.cve ? `<span class="np-badge" style="background: var(--severity-critical-bg); color: var(--severity-critical); border: 1px solid var(--severity-critical)33; font-size: 10px; font-family: var(--font-mono);">${c.cve}</span>` : ''}
        <span class="np-badge ${srcTypeClass}" style="font-size: 9px;">${srcInfo.label}</span>
        <button class="np-cmd-copy" data-cmd="${encodeURIComponent(c.cmd)}" title="Copy command" style="background: none; border: 1px solid var(--border-subtle); color: var(--text-muted); padding: 2px 8px; border-radius: 4px; cursor: pointer; font-size: 11px; transition: all 0.2s;">
          ⎘ Copy
        </button>
      </div>
      <div style="padding: var(--space-2) var(--space-3); font-family: var(--font-mono); font-size: 12px; line-height: 1.6; color: var(--accent-cyan); white-space: pre-wrap; word-break: break-all; overflow-x: auto;">${highlightedCmd}</div>
      <div style="padding: var(--space-1) var(--space-3) var(--space-2); font-size: 11px; color: var(--text-muted); line-height: 1.5;">${escapeHtml(c.desc)}</div>
    </div>`;
}

function escapeHtml(str) {
  if (str == null) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── Knowledge Articles Section ─────────────────────────────
function renderKnowledgeSection(tech) {
  const articles = getKnowledgeArticles(tech.id);
  if (!articles || !articles.length) return '';

  // Group by repo source
  const byRepo = {};
  for (const a of articles) {
    if (!byRepo[a.repo]) byRepo[a.repo] = [];
    byRepo[a.repo].push(a);
  }

  // Group by subdirectory within each repo
  function getSubdir(filePath) {
    const parts = filePath.split('/');
    if (parts.length > 1) return parts[0];
    return '';
  }

  const repoIcons = { 'HackTricks': '📖', 'GTFOBins': '🔧', 'PayloadsAllTheThings': '💣' };
  const fileIcons = { '.md': '📝', '.txt': '📄', '.py': '🐍', '.sh': '🐚', '.ps1': '💠', '.yml': '⚙️', '.yaml': '⚙️', '.json': '📊', '.rb': '💎', '.php': '🐘', '.java': '☕', '.js': '🟡', '.go': '🔷', '.xml': '📰', '.html': '🌐' };

  const mdCount = articles.filter(a => a.ext === '.md' && !a.isImage).length;
  const otherCount = articles.length - mdCount;

  return `
    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
        Knowledge Articles
        <span style="margin-left: 8px; font-size: 11px; background: var(--bg-tertiary); color: var(--text-secondary); padding: 2px 8px; border-radius: 10px; font-weight: 400;">${articles.length} articles</span>
      </div>
      <p style="font-size: 12px; color: var(--text-muted); margin-bottom: var(--space-3);">
        Deep-dive articles, payloads, and reference material from HackTricks, GTFOBins, and PayloadsAllTheThings. Click to expand.
      </p>
      <div class="stagger-children">
        ${Object.entries(byRepo).map(([repoName, files]) => {
          const icon = repoIcons[repoName] || '📄';
          // Group by subdirectory
          const bySubdir = {};
          for (const f of files) {
            const sub = getSubdir(f.path);
            if (!bySubdir[sub]) bySubdir[sub] = [];
            bySubdir[sub].push(f);
          }
          
          return `
          <div style="margin-bottom: var(--space-3);">
            <div style="display: flex; align-items: center; gap: 6px; padding: 6px 0; font-size: 13px;">
              <span>${icon}</span>
              <strong style="color: var(--text-primary);">${repoName}</strong>
              <span style="font-size: 11px; color: var(--text-muted);">(${files.length})</span>
            </div>
            ${Object.entries(bySubdir).map(([subdir, subFiles]) => {
              const showSubdir = subdir && Object.keys(bySubdir).length > 1;
              return `
              ${showSubdir ? `<div style="font-size: 11px; color: var(--accent-amber); padding: 4px 0 2px 16px; font-weight: 600;">📁 ${escapeHtml(subdir)}</div>` : ''}
              ${subFiles.map(f => {
                const fIcon = f.isImage ? '🖼️' : (fileIcons[f.ext] || '📄');
                const sizeStr = f.size > 1024*1024 ? (f.size/1024/1024).toFixed(1)+'MB' 
                  : f.size > 1024 ? Math.round(f.size/1024)+'KB' : f.size+'B';
                const fullPath = f.repoDir + '/' + f.path;
                return `
                <div class="kb-article" data-filepath="${escapeHtml(fullPath)}" data-ext="${f.ext}" data-isimage="${f.isImage}" style="margin-bottom: 1px;">
                  <div class="kb-article-toggle" style="display: flex; align-items: center; gap: 6px; padding: 6px 10px 6px ${showSubdir ? '28px' : '16px'}; cursor: pointer; border-radius: var(--radius-sm); font-size: 12px; color: var(--text-secondary); transition: background 0.15s; border: 1px solid transparent;" onmouseover="this.style.background='var(--bg-tertiary)';this.style.borderColor='var(--border-subtle)'" onmouseout="this.style.background='';this.style.borderColor='transparent'">
                    <span class="kb-arrow" style="font-size: 10px; width: 12px; color: var(--text-muted); transition: transform 0.15s;">▶</span>
                    <span>${fIcon}</span>
                    <span style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${escapeHtml(f.name)}</span>
                    <span style="font-size: 10px; color: var(--text-muted); flex-shrink: 0;">${sizeStr}</span>
                  </div>
                  <div class="kb-article-content" style="display: none; background: rgba(0,0,0,0.12); border: 1px solid rgba(255,255,255,0.05); border-radius: 8px; margin: 4px 0 8px ${showSubdir ? '28px' : '16px'}; max-height: 700px; overflow-y: auto; scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.1) transparent;"></div>
                </div>`;
              }).join('')}`;
            }).join('')}
          </div>`;
        }).join('')}
      </div>
    </div>`;
}

function getKnowledgeArticles(techId) {
  if (knowledgeMap[techId]) return knowledgeMap[techId];
  // Alias check
  const aliases = {
    'apache-httpd': 'apache-httpd', 'mysql': 'mysql', 'mysql-mariadb': 'mysql',
    'postgresql': 'postgresql', 'ssh-openssh': 'ssh', 'ftp-vsftpd': 'ftp',
    'smb-samba': 'smb', 'ldap-openldap': 'ldap', 'linux-sudo-suid': 'linux-sudo',
    'linux-sudo': 'linux-privesc', 'nodejs-express': 'web-methodology',
  };
  const resolved = aliases[techId];
  if (resolved && knowledgeMap[resolved]) return knowledgeMap[resolved];
  return null;
}

// ── Inline Markdown Renderer (Reader-mode styling) ─────────
function renderInlineMarkdown(md, filePath) {
  const baseDir = filePath.substring(0, filePath.lastIndexOf('/'));
  
  let html = md
    // Code blocks — subtle dark bg, soft text
    .replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => 
      `<pre style="background: rgba(0,0,0,0.25); border: 1px solid rgba(255,255,255,0.06); border-radius: 6px; padding: 14px 16px; overflow-x: auto; font-size: 12.5px; line-height: 1.65; color: #b8c5d0; margin: 12px 0; font-family: 'Cascadia Code', 'Fira Code', monospace;"><code>${escapeHtml(code.trim())}</code></pre>`)
    // Inline code — subtle pill
    .replace(/`([^`]+)`/g, '<code style="background: rgba(255,255,255,0.06); padding: 2px 6px; border-radius: 4px; font-size: 12px; color: #d4a574; font-family: monospace;">$1</code>')
    // Headers — clean hierarchy, no bright colors
    .replace(/^#### (.+)$/gm, '<h4 style="color: #d0d4dc; margin: 16px 0 6px; font-size: 14px; font-weight: 600;">$1</h4>')
    .replace(/^### (.+)$/gm, '<h3 style="color: #dce0e8; margin: 20px 0 8px; font-size: 15px; font-weight: 600; padding-bottom: 6px; border-bottom: 1px solid rgba(255,255,255,0.06);">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 style="color: #e4e8f0; margin: 28px 0 10px; font-size: 17px; font-weight: 700; padding-bottom: 8px; border-bottom: 1px solid rgba(255,255,255,0.08);">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 style="color: #eef0f6; margin: 0 0 16px; font-size: 20px; font-weight: 700;">$1</h1>')
    // Images
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
      const resolvedSrc = src.startsWith('http') ? src : '/' + baseDir + '/' + src.replace(/^\.\//, '');
      return `<img src="${resolvedSrc}" alt="${escapeHtml(alt)}" style="max-width: 100%; border-radius: 6px; margin: 10px 0; opacity: 0.9;" onerror="this.style.display='none'" />`;
    })
    // Links — subtle underline, not bright
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color: #7facd6; text-decoration: none; border-bottom: 1px dotted rgba(127,172,214,0.4);">$1</a>')
    // Bold / Italic
    .replace(/\*\*([^*]+)\*\*/g, '<strong style="color: #dce0e8; font-weight: 600;">$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em style="color: #b8bcc4;">$1</em>')
    // Blockquotes — soft left border
    .replace(/^> (.+)$/gm, '<blockquote style="border-left: 3px solid rgba(255,255,255,0.1); padding: 4px 0 4px 14px; margin: 10px 0; color: #9ca3af; font-style: italic;">$1</blockquote>')
    // Lists
    .replace(/^[\-\*] (.+)$/gm, '<li style="margin-left: 20px; margin-bottom: 4px; padding-left: 4px;">$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li style="margin-left: 20px; margin-bottom: 4px; list-style: decimal; padding-left: 4px;">$1</li>')
    // Paragraphs (double newline)
    .replace(/\n\n/g, '</p><p style="margin: 10px 0;">')
    // HR
    .replace(/^---+$/gm, '<hr style="border: none; border-top: 1px solid rgba(255,255,255,0.06); margin: 20px 0;" />');

  return '<p style="margin: 0;">' + html + '</p>';
}
