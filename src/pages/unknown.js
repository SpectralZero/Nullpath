// ============================================================
// NullPath Unknown Service Investigator
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { technologies } from '../data/technologies.js';
import { CategoryMeta } from '../data/schema.js';

export function renderUnknown() {
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Unknown Service Investigator</span>
      </div>
      <h1 class="np-page-header__title">🔍 Unknown Service Investigator</h1>
      <p class="np-page-header__description">Input observable traits and NullPath will match against known technology patterns to suggest likely candidates.</p>
    </div>

    <div class="np-section">
      <div class="np-section__title">Observable Input</div>
      <div class="np-grid np-grid--2" style="gap: var(--space-3);">
        <div>
          <label style="font-size: var(--text-xs); color: var(--text-muted); display: block; margin-bottom: 4px;">Port Number</label>
          <input type="text" id="unknown-port" class="np-search__input" placeholder="e.g., 8080, 3306, 6379" style="width: 100%;" />
        </div>
        <div>
          <label style="font-size: var(--text-xs); color: var(--text-muted); display: block; margin-bottom: 4px;">Banner / Response Text</label>
          <input type="text" id="unknown-banner" class="np-search__input" placeholder="e.g., SSH-2.0-OpenSSH, Apache/2.4" style="width: 100%;" />
        </div>
      </div>
    </div>

    <div class="np-section">
      <div class="np-section__title">Observable Traits Checklist</div>
      <div class="np-grid np-grid--2" style="gap: var(--space-2);">
        ${getTraitCheckboxes().map(t => `
          <label class="np-tag" style="cursor: pointer; user-select: none;" id="trait-${t.id}">
            <input type="checkbox" class="trait-check" data-trait="${t.id}" style="accent-color: var(--accent-cyan); margin-right: 4px;" />
            ${t.label}
          </label>
        `).join('')}
      </div>
    </div>

    <div class="np-section">
      <button class="np-btn np-btn--primary" id="investigate-btn" style="width: 100%; justify-content: center; padding: var(--space-3);">
        🔍 Investigate
      </button>
    </div>

    <div id="investigation-results"></div>
  `);

  document.getElementById('investigate-btn').addEventListener('click', runInvestigation);

  setRightPanel(`
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">How It Works</div>
      <div style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.7;">
        <p style="margin-bottom: var(--space-2);">The investigator matches your inputs against known technology patterns:</p>
        <ol style="list-style: decimal; padding-left: var(--space-5); line-height: 2;">
          <li>Port numbers are matched to default ports</li>
          <li>Banner text is matched against known patterns</li>
          <li>Observable traits narrow the candidate list</li>
          <li>Results are ranked by match confidence</li>
        </ol>
      </div>
    </div>
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">Quick Port Reference</div>
      <div style="font-size: 11px; font-family: var(--font-mono); color: var(--text-muted); line-height: 2;">
        <div>21 → FTP</div>
        <div>22 → SSH</div>
        <div>25 → SMTP</div>
        <div>53 → DNS</div>
        <div>80/443 → HTTP(S)</div>
        <div>88 → Kerberos</div>
        <div>139/445 → SMB</div>
        <div>389/636 → LDAP</div>
        <div>1433 → MSSQL</div>
        <div>3306 → MySQL</div>
        <div>3389 → RDP</div>
        <div>5432 → PostgreSQL</div>
        <div>5900 → VNC</div>
        <div>6379 → Redis</div>
        <div>8080 → HTTP/Tomcat</div>
        <div>9200 → Elasticsearch</div>
        <div>27017 → MongoDB</div>
      </div>
    </div>
  `);
}

function getTraitCheckboxes() {
  return [
    { id: 'text-protocol', label: 'Text-based protocol' },
    { id: 'binary-protocol', label: 'Binary protocol' },
    { id: 'http-response', label: 'Responds to HTTP' },
    { id: 'tls-cert', label: 'Presents TLS certificate' },
    { id: 'banner-on-connect', label: 'Sends banner on connect' },
    { id: 'auth-required', label: 'Requires auth immediately' },
    { id: 'html-content', label: 'Returns HTML content' },
    { id: 'json-response', label: 'Returns JSON data' },
    { id: 'login-page', label: 'Shows login page' },
    { id: 'java-stack', label: 'Java stack traces' },
    { id: 'windows-host', label: 'Windows host indicators' },
    { id: 'linux-host', label: 'Linux host indicators' },
  ];
}

function runInvestigation() {
  const port = document.getElementById('unknown-port').value.trim();
  const banner = document.getElementById('unknown-banner').value.trim().toLowerCase();
  const traits = Array.from(document.querySelectorAll('.trait-check:checked')).map(c => c.dataset.trait);

  const candidates = [];

  technologies.forEach(tech => {
    let score = 0;
    let reasons = [];

    // Port matching
    if (port) {
      const portNum = parseInt(port);
      if (tech.defaultPorts.includes(portNum)) {
        score += 40;
        reasons.push(`Default port ${portNum} matches`);
      }
    }

    // Banner matching
    if (banner) {
      (tech.patterns || []).forEach(p => {
        if (banner.includes(p.value.toLowerCase())) {
          score += Math.round(p.confidence * 50);
          reasons.push(`Banner matches pattern: "${p.value}"`);
        }
      });
      if (tech.name.toLowerCase().includes(banner) || tech.aliases.some(a => banner.includes(a.toLowerCase()))) {
        score += 30;
        reasons.push('Banner contains technology name');
      }
    }

    // Trait matching
    if (traits.includes('http-response') && tech.platforms.includes('web')) { score += 10; reasons.push('HTTP response + web platform'); }
    if (traits.includes('html-content') && tech.platforms.includes('web')) { score += 5; }
    if (traits.includes('login-page') && tech.managementSurfaces && tech.managementSurfaces.length) { score += 10; reasons.push('Login page + has management surfaces'); }
    if (traits.includes('java-stack') && (tech.id === 'tomcat' || tech.id === 'jenkins' || tech.id === 'gitlab' || tech.id === 'elasticsearch')) { score += 20; reasons.push('Java stack trace matches'); }
    if (traits.includes('windows-host') && tech.platforms.includes('windows')) { score += 5; }
    if (traits.includes('linux-host') && tech.platforms.includes('linux')) { score += 5; }
    if (traits.includes('banner-on-connect') && tech.patterns && tech.patterns.some(p => p.type === 'banner-trait')) { score += 10; }
    if (traits.includes('json-response') && ['elasticsearch', 'mongodb', 'grafana', 'jenkins'].includes(tech.id)) { score += 15; reasons.push('JSON response matches'); }

    if (score > 0) {
      candidates.push({ tech, score: Math.min(score, 100), reasons });
    }
  });

  candidates.sort((a, b) => b.score - a.score);

  const resultsContainer = document.getElementById('investigation-results');
  if (candidates.length === 0) {
    resultsContainer.innerHTML = `
      <div class="np-callout np-callout--warning">
        <div class="np-callout__title">No matches found</div>
        <div class="np-callout__body">Try providing more observable traits, a port number, or banner text.</div>
      </div>`;
    return;
  }

  resultsContainer.innerHTML = `
    <div class="np-section animate-fade-in-up">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
        Likely Candidates (${candidates.length})
      </div>
      <div class="stagger-children">
        ${candidates.slice(0, 10).map((c, i) => {
          const catMeta = CategoryMeta[c.tech.category] || {};
          const confColor = c.score >= 70 ? 'var(--accent-emerald)' : c.score >= 40 ? 'var(--accent-amber)' : 'var(--text-muted)';
          return `
          <a class="np-card np-card--glow" href="/technology/${c.tech.id}" data-link style="margin-bottom: var(--space-2);">
            <div class="np-card__gradient-border"></div>
            <div style="display: flex; align-items: center; gap: var(--space-3);">
              <div style="width: 36px; height: 36px; border-radius: 50%; background: ${confColor}18; display: flex; align-items: center; justify-content: center; font-size: var(--text-sm); font-weight: 800; color: ${confColor}; flex-shrink: 0;">${c.score}%</div>
              <div style="flex: 1;">
                <div class="np-card__title">${c.tech.name}</div>
                <div class="np-card__subtitle">${catMeta.label || c.tech.category}${c.tech.defaultPorts.length ? ` · Ports: ${c.tech.defaultPorts.join(', ')}` : ''}</div>
              </div>
              <span class="np-badge np-badge--category">${catMeta.icon || ''} ${catMeta.label || ''}</span>
            </div>
            ${c.reasons.length ? `<div style="margin-top: var(--space-2); font-size: var(--text-xs); color: var(--text-muted);">${c.reasons.join(' · ')}</div>` : ''}
          </a>`;
        }).join('')}
      </div>
    </div>`;
}
