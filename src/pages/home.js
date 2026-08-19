// ============================================================
// NullPath Home Page — Dashboard (Publication Ready)
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { categoryNavigation } from '../data/index.js';
import { technologies } from '../data/technologies.js';
import { findings } from '../data/findings.js';
import { toolFamilies } from '../data/toolFamilies.js';
import { graph } from '../data/graph.js';
import { toolIndex } from '../data/tools/index.js';
import { masterySections } from '../data/mastery/index.js';
import { getLastVisited, getBookmarks } from '../progress.js';

export function renderHome() {
  setPageContent(`
    <div class="np-hero">
      <div class="np-hero__glow"></div>
      <h1 class="np-hero__title">
        <span class="np-hero__title-accent">Null</span>Path
      </h1>
      <p class="np-hero__subtitle">
        A structured, source-backed knowledge operating system for authorized security testing.
        Navigate technologies, findings, and investigation paths.
      </p>
      <div class="np-hero__search">
        <div class="np-search">
          <div class="np-search__input-wrap">
            <svg class="np-search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input class="np-search__input" type="text" placeholder="What are you investigating? (e.g., Tomcat, SMB signing, Redis)" id="home-search" style="padding: var(--space-3) var(--space-4) var(--space-3) 40px; font-size: var(--text-md);" />
          </div>
        </div>
        <div style="margin-top: var(--space-3); font-size: var(--text-xs); color: var(--text-muted); display: flex; gap: var(--space-4); justify-content: center; flex-wrap: wrap;">
          <span>Press <kbd style="padding: 1px 6px; background: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: 3px; font-family: var(--font-mono); font-size: 11px;">Ctrl+K</kbd> for Command Palette</span>
          <span>•</span>
          <span>Press <kbd style="padding: 1px 6px; background: var(--bg-tertiary); border: 1px solid var(--border-subtle); border-radius: 3px; font-family: var(--font-mono); font-size: 11px;">/</kbd> to Search</span>
        </div>
      </div>
    </div>

    <!-- Donation Banner -->
    <div class="np-donation-banner animate-fade-in-up" style="animation-delay: 200ms;">
      <div class="np-donation-banner__content">
        <div class="np-donation-banner__text">
          <span class="np-donation-banner__icon">💖</span>
          <div>
            <strong>Support NullPath</strong>
            <span class="np-donation-banner__desc">Help keep this platform free and growing — your donation supports a cybersecurity student's certification journey.</span>
          </div>
        </div>
        <a class="np-donation-banner__btn" href="https://github.com/sponsors/SpectralZero" target="_blank" rel="noopener noreferrer">
          Sponsor on GitHub →
        </a>
      </div>
    </div>

    <div class="np-section animate-fade-in-up" style="animation-delay: 300ms;">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
        Explore Domains
      </div>
      <div class="np-grid np-grid--auto stagger-children">
        ${categoryNavigation.map(cat => {
          const count = getCatTechCount(cat);
          const findingCount = getCatFindingCount(cat);
          return `
          <a class="np-category-card" href="/explore/${cat.id}" data-link>
            <div class="np-category-card__glow" style="background: radial-gradient(circle, ${cat.color}22 0%, transparent 70%);"></div>
            <div class="np-category-card__icon" style="background: ${cat.color}18; color: ${cat.color};">${cat.icon}</div>
            <div class="np-category-card__name">${cat.label}</div>
            <div class="np-category-card__desc">${cat.description}</div>
            <div class="np-category-card__stats">
              <span>${count} technologies</span>
              <span>·</span>
              <span>${findingCount} findings</span>
            </div>
          </a>
        `}).join('')}
      </div>
    </div>

    <div class="np-section animate-fade-in-up" style="animation-delay: 500ms;">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
        Quick Start Investigations
      </div>
      <div class="np-grid np-grid--3 stagger-children">
        ${getQuickStartCards()}
      </div>
    </div>

    <div class="np-section animate-fade-in-up" style="animation-delay: 600ms;">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>
        Platform Overview
      </div>
      <div class="np-grid np-grid--4">
        <div class="np-card np-card--flat np-card--glass np-stat-card">
          <div class="np-stat">
            <div class="np-stat__value">${technologies.length}</div>
            <div class="np-stat__label">Technologies</div>
          </div>
        </div>
        <div class="np-card np-card--flat np-card--glass np-stat-card">
          <div class="np-stat">
            <div class="np-stat__value">${findings.length}</div>
            <div class="np-stat__label">Findings</div>
          </div>
        </div>
        <div class="np-card np-card--flat np-card--glass np-stat-card">
          <div class="np-stat">
            <div class="np-stat__value">${toolIndex.length}</div>
            <div class="np-stat__label">Tool Docs</div>
          </div>
        </div>
        <div class="np-card np-card--flat np-card--glass np-stat-card">
          <div class="np-stat">
            <div class="np-stat__value">${graph.stats.totalEdges}</div>
            <div class="np-stat__label">Relationships</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Vault Quick Access -->
    <div class="np-section animate-fade-in-up" style="animation-delay: 700ms;">
      <div class="np-section__title">
        📓 Your Security Vault
      </div>
      <a class="np-vault-hero-card" href="/vault" data-link>
        <div class="np-vault-hero-card__bg"></div>
        <div class="np-vault-hero-card__content">
          <div class="np-vault-hero-card__icon">📓</div>
          <div>
            <div class="np-vault-hero-card__title">Obsidian Vault</div>
            <div class="np-vault-hero-card__desc">
              Access your complete OSCP security vault — browse notes, folders, tags, mermaid diagrams, and more in a beautiful reader.
            </div>
          </div>
          <span class="np-vault-hero-card__arrow">→</span>
        </div>
      </a>
    </div>
  `);

  // Home search redirect
  const homeSearch = document.getElementById('home-search');
  if (homeSearch) {
    homeSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && homeSearch.value.trim().length >= 2) {
        const mainInput = document.getElementById('search-input');
        mainInput.value = homeSearch.value.trim();
        mainInput.dispatchEvent(new Event('input'));
        mainInput.focus();
      }
    });
  }

  setRightPanel(`
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
        About NullPath
      </div>
      <p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">
        NullPath maps technologies and findings into structured investigation paths. Start with a technology, finding, or unknown service — then follow the graph.
      </p>
    </div>
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        The Investigation Chain
      </div>
      <div style="font-size: var(--text-xs); color: var(--text-muted); line-height: 2.2; padding: 0 var(--space-3);">
        <div style="color: var(--accent-cyan);">1. Technology</div>
        <div style="color: var(--accent-amber);">2. Finding</div>
        <div style="color: var(--accent-violet);">3. Meaning</div>
        <div style="color: var(--accent-emerald);">4. Next Checks</div>
        <div style="color: var(--accent-blue);">5. Tool Families</div>
        <div style="color: var(--accent-orange);">6. Patterns / Signs</div>
        <div style="color: var(--text-secondary);">7. Related Sources</div>
      </div>
    </div>
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">
        💖 Support the Project
      </div>
      <p style="font-size: var(--text-xs); color: var(--text-muted); line-height: 1.6; margin-bottom: var(--space-3);">
        NullPath is free and open source. If it helps you learn, consider sponsoring me on GitHub.
      </p>
      <a class="np-btn np-btn--primary" href="https://github.com/sponsors/SpectralZero" target="_blank" rel="noopener noreferrer" style="width: 100%; justify-content: center; background: linear-gradient(135deg, hsl(330, 80%, 60%), hsl(330, 90%, 50%)); border-color: transparent;">
        💖 Sponsor on GitHub
      </a>
    </div>
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        Sources
      </div>
      <p style="font-size: var(--text-xs); color: var(--text-muted); line-height: 1.6;">
        Backed by OWASP WSTG, MITRE ATT&CK, NVD, CISA KEV, HackTricks, GTFOBins, CIS Benchmarks, and official vendor documentation.
      </p>
    </div>
  `);
}

function getCatTechCount(cat) {
  if (cat.platformFilter) {
    return technologies.filter(t => t.platforms.includes(cat.platformFilter) && cat.categories.includes(t.category)).length;
  }
  return technologies.filter(t => cat.categories.includes(t.category)).length;
}

function getCatFindingCount(cat) {
  const techs = technologies.filter(t => cat.categories.includes(t.category));
  const findingIds = new Set();
  techs.forEach(t => t.commonFindings.forEach(f => findingIds.add(f)));
  return findingIds.size;
}

function getQuickStartCards() {
  const starts = [
    { label: 'I found a web server', desc: 'Identify the technology, check for misconfigurations, and map the application.', route: '/explore/web', icon: '🌐' },
    { label: 'I have an unknown service', desc: 'Input observable traits and NullPath will suggest likely technologies.', route: '/unknown', icon: '❓' },
    { label: 'I\'m on a Linux box', desc: 'Check sudo rules, SUID binaries, cron jobs, and escalation paths.', route: '/technology/linux-sudo', icon: '🐧' },
    { label: 'I found SMB (445)', desc: 'Enumerate shares, check for null sessions, and assess signing.', route: '/technology/smb', icon: '📁' },
    { label: 'I see a login page', desc: 'Test for default credentials, user enumeration, and authentication weaknesses.', route: '/finding/default-credentials', icon: '🔐' },
    { label: 'I found a database port', desc: 'Check for anonymous access, default credentials, and data exposure.', route: '/explore/databases', icon: '🗄️' },
    { label: 'I need a reverse shell', desc: 'Generate reverse/bind shells, MSFVenom payloads, and listeners — auto-filled with your LHOST/LPORT.', route: '/revshell', icon: '🐚' },
  ];
  return starts.map(s => `
    <a class="np-card np-card--glow" href="${s.route}" data-link>
      <div class="np-card__gradient-border"></div>
      <div class="np-card__header">
        <div class="np-card__icon" style="font-size: 20px;">${s.icon}</div>
        <div>
          <div class="np-card__title">${s.label}</div>
        </div>
      </div>
      <div class="np-card__body">${s.desc}</div>
    </a>
  `).join('');
}
