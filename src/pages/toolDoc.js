// ============================================================
// NullPath Tool Documentation Page
// Renders full tool docs from lazy-loaded tool modules
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { getToolData, getToolMeta, toolIndex } from '../data/tools/index.js';
import { ToolCategoryMeta, ToolTier } from '../data/schema.js';
import { isToolLearned, toggleToolLearned, isBookmarked, toggleBookmark } from '../progress.js';

export async function renderToolDoc(params) {
  const toolId = params.id;
  const meta = getToolMeta(toolId);

  if (!meta) {
    setPageContent(`<div class="np-empty"><div class="np-empty__title">Tool not found: ${toolId}</div><p style="color: var(--text-secondary);">Check the URL or browse all tools from the sidebar.</p></div>`);
    return;
  }

  // Show loading skeleton while we lazy-load
  const catMeta = ToolCategoryMeta[meta.category] || { label: meta.category, icon: '🔧', color: 'var(--text-muted)' };
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/tools" data-link>Tools</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${meta.name}</span>
      </div>
      <h1 class="np-page-header__title">${meta.name}</h1>
      <div class="np-page-header__tags">
        <span class="np-badge" style="background: ${catMeta.color}15; color: ${catMeta.color}; border: 1px solid ${catMeta.color}30;">${catMeta.icon} ${catMeta.label}</span>
        ${meta.tier === ToolTier.TIER_1 ? '<span class="np-badge" style="background: var(--accent-amber-dim); color: var(--accent-amber); border: 1px solid var(--accent-amber)30;">⭐ Tier 1</span>' : ''}
      </div>
    </div>
    <div class="np-section"><div class="skeleton" style="height: 400px; border-radius: var(--radius-md);"></div></div>
  `);

  // Lazy-load the full data
  const tool = await getToolData(toolId);
  if (!tool) {
    setPageContent(`<div class="np-empty"><div class="np-empty__title">Tool data not yet available</div><p style="color: var(--text-secondary);">Content for "${meta.name}" is being developed. Check back soon.</p></div>`);
    return;
  }

  // ── Build the full page ──
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/tools" data-link>Tools</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${tool.name}</span>
      </div>
      <div class="np-page-header__row">
        <h1 class="np-page-header__title">${tool.name}</h1>
      </div>
      <div class="np-page-header__tags">
        <span class="np-badge" style="background: ${catMeta.color}15; color: ${catMeta.color}; border: 1px solid ${catMeta.color}30;">${catMeta.icon} ${catMeta.label}</span>
        ${tool.tier === ToolTier.TIER_1 ? '<span class="np-badge" style="background: var(--accent-amber-dim); color: var(--accent-amber); border: 1px solid hsla(38, 92%, 60%, 0.3);">⭐ Tier 1</span>' : ''}
        ${tool.platforms ? tool.platforms.map(p => `<span class="np-badge np-badge--platform">${p}</span>`).join('') : ''}
      </div>
      <div style="margin-top: var(--space-3);">
        <button class="np-progress-btn" id="cheatsheet-toggle" style="width: auto; padding: var(--space-2) var(--space-4);">
          📋 Cheat Sheet Mode
        </button>
      </div>
    </div>

    <!-- What It Is -->
    <div class="np-callout np-callout--info np-section">
      <div class="np-callout__title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        What It Is
      </div>
      <div class="np-callout__body">
        <p style="font-weight: 500; color: var(--text-primary); margin-bottom: var(--space-2);">${tool.whatItIs.oneLiner}</p>
        <p>${tool.whatItIs.longDescription}</p>
      </div>
    </div>

    <!-- Key Capabilities -->
    ${tool.whatItIs.keyCapabilities ? `
    <div class="np-section">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        Key Capabilities
      </div>
      <div class="np-tool-capabilities stagger-children">
        ${tool.whatItIs.keyCapabilities.map(cap => `
          <div class="np-tool-capability-item">
            <span class="np-tool-capability-bullet">▸</span>
            <span>${cap}</span>
          </div>
        `).join('')}
      </div>
    </div>` : ''}

    <!-- Installation -->
    ${renderInstallation(tool.installation)}

    <!-- Core Concepts (Flags Reference) -->
    ${renderCoreConcepts(tool.coreConcepts)}

    <!-- Beginner Usage -->
    ${renderUsageSection(tool.beginnerUsage, 'Beginner Usage', '🟢', 'The essential commands to get started.')}

    <!-- Intermediate Usage -->
    ${renderUsageSection(tool.intermediateUsage, 'Intermediate Usage', '🟡', 'Level up your efficiency and coverage.')}

    <!-- Advanced Usage -->
    ${renderUsageSection(tool.advancedUsage, 'Advanced Usage', '🔴', 'Expert techniques for evasion, edge cases, and complex scenarios.')}

    <!-- HTB / CTF Recipes -->
    ${renderHTBRecipes(tool.htbRecipes)}

    <!-- Common Mistakes -->
    ${renderCommonMistakes(tool.commonMistakes)}

    <!-- See Also -->
    ${renderSeeAlso(tool.seeAlso)}
  `);

  setRightPanel(`
    <div class="np-panel-section">
      <button class="np-progress-btn ${isToolLearned(toolId) ? 'np-progress-btn--active' : ''}" id="learned-btn" title="Toggle learned status">
        ${isToolLearned(toolId) ? '✅ Learned' : '☐ Mark as Learned'}
      </button>
      <button class="np-progress-btn ${isBookmarked(`/tools/${toolId}`) ? 'np-progress-btn--active' : ''}" id="bookmark-btn" title="Toggle bookmark" style="margin-top: var(--space-2);">
        ${isBookmarked(`/tools/${toolId}`) ? '⭐ Bookmarked' : '☆ Bookmark'}
      </button>
    </div>
    <div class="np-panel-section">
      <div class="np-panel-section__title">Quick Info</div>
      <div style="display: flex; flex-direction: column; gap: var(--space-2);">
        ${tool.website ? `<a href="${tool.website}" target="_blank" rel="noopener" class="np-panel-link">🌐 Official Website</a>` : ''}
        ${tool.github ? `<a href="${tool.github}" target="_blank" rel="noopener" class="np-panel-link">📦 GitHub</a>` : ''}
        ${tool.version ? `<div style="font-size: var(--text-sm); color: var(--text-muted);">Version: ${tool.version}</div>` : ''}
      </div>
    </div>
    <div class="np-panel-section">
      <div class="np-panel-section__title">Related Tools</div>
      ${tool.seeAlso?.tools?.map(tid => {
        const tmeta = getToolMeta(tid);
        return tmeta ? `<a class="np-panel-link" href="/tools/${tid}" data-link>${tmeta.name}</a>` : '';
      }).join('') || '<div style="color: var(--text-muted); font-size: var(--text-sm);">None linked yet</div>'}
    </div>
    <div class="np-panel-section">
      <div class="np-panel-section__title">On This Page</div>
      <nav class="np-toc">
        <a href="#what-it-is" class="np-toc__link">What It Is</a>
        <a href="#installation" class="np-toc__link">Installation</a>
        <a href="#core-concepts" class="np-toc__link">Core Concepts</a>
        <a href="#beginner-usage" class="np-toc__link">Beginner Usage</a>
        <a href="#intermediate-usage" class="np-toc__link">Intermediate Usage</a>
        <a href="#advanced-usage" class="np-toc__link">Advanced Usage</a>
        <a href="#htb-recipes" class="np-toc__link">HTB Recipes</a>
        <a href="#common-mistakes" class="np-toc__link">Common Mistakes</a>
      </nav>
    </div>
  `);

  // Learned button handler
  setTimeout(() => {
    const btn = document.getElementById('learned-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const nowLearned = toggleToolLearned(toolId);
        btn.classList.toggle('np-progress-btn--active', nowLearned);
        btn.textContent = nowLearned ? '✅ Learned' : '☐ Mark as Learned';
      });
    }
    const bmBtn = document.getElementById('bookmark-btn');
    if (bmBtn) {
      bmBtn.addEventListener('click', () => {
        const nowBookmarked = toggleBookmark(`/tools/${toolId}`);
        bmBtn.classList.toggle('np-progress-btn--active', nowBookmarked);
        bmBtn.textContent = nowBookmarked ? '⭐ Bookmarked' : '☆ Bookmark';
      });
    }
  }, 50);

  // Cheat sheet toggle handler
  setTimeout(() => {
    const cheatBtn = document.getElementById('cheatsheet-toggle');
    if (cheatBtn) {
      cheatBtn.addEventListener('click', () => {
        const content = document.getElementById('page-content');
        content.classList.toggle('cheatsheet-mode');
        const isActive = content.classList.contains('cheatsheet-mode');
        cheatBtn.classList.toggle('np-progress-btn--active', isActive);
        cheatBtn.textContent = isActive ? '📋 Full View' : '📋 Cheat Sheet Mode';
      });
    }
  }, 50);

  // Attach copy button handlers
  attachCopyHandlers();
}

// ── Tool Index Page (list all tools by category) ──
export function renderToolIndex() {
  const byCategory = {};
  for (const tool of toolIndex) {
    if (!byCategory[tool.category]) byCategory[tool.category] = [];
    byCategory[tool.category].push(tool);
  }

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Tools</span>
      </div>
      <h1 class="np-page-header__title">Tool Documentation</h1>
      <p style="color: var(--text-secondary); margin-top: var(--space-2);">
        ${toolIndex.length} tools documented across ${Object.keys(byCategory).length} categories.
        <span style="color: var(--accent-amber);">⭐ = Tier 1 (deepest content)</span>
      </p>
    </div>

    ${Object.entries(byCategory).map(([category, tools]) => {
      const catMeta = ToolCategoryMeta[category] || { label: category, icon: '🔧', color: 'var(--text-muted)' };
      return `
        <div class="np-section">
          <div class="np-section__title" style="color: ${catMeta.color};">
            <span style="margin-right: var(--space-2);">${catMeta.icon}</span>
            ${catMeta.label}
            <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); margin-left: auto;">${tools.length}</span>
          </div>
          <div class="np-tool-grid stagger-children">
            ${tools.map(t => `
              <a class="np-tool-card" href="/tools/${t.id}" data-link>
                <div class="np-tool-card__name">
                  ${t.name}
                  ${t.tier === ToolTier.TIER_1 ? '<span style="margin-left: 6px;">⭐</span>' : ''}
                </div>
                <div class="np-tool-card__tags">
                  ${t.tags.slice(0, 3).map(tag => `<span class="np-tool-card__tag">${tag}</span>`).join('')}
                </div>
              </a>
            `).join('')}
          </div>
        </div>
      `;
    }).join('')}
  `);

  setRightPanel('');
}

// ── Render Helpers ──

function renderInstallation(install) {
  if (!install) return '';
  return `
    <div class="np-section" id="installation">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
        Installation
      </div>
      <div class="np-install-grid">
        ${install.methods.map(m => `
          <div class="np-install-method">
            <div class="np-install-method__platform">${m.platform}</div>
            <div class="np-code-block">
              <div class="np-code-block__header">
                <span class="np-code-block__lang">shell</span>
                <button class="np-code-block__copy" data-copy="${escapeAttr(m.command)}">Copy</button>
              </div>
              <pre><code>${escapeHtml(m.command)}</code></pre>
            </div>
            ${m.notes ? `<div class="np-install-method__notes">${m.notes}</div>` : ''}
          </div>
        `).join('')}
      </div>
      ${install.verifyCommand ? `
        <div style="margin-top: var(--space-4);">
          <div style="font-size: var(--text-sm); color: var(--text-muted); margin-bottom: var(--space-1);">Verify installation:</div>
          <div class="np-code-block">
            <div class="np-code-block__header">
              <span class="np-code-block__lang">shell</span>
              <button class="np-code-block__copy" data-copy="${escapeAttr(install.verifyCommand)}">Copy</button>
            </div>
            <pre><code>${escapeHtml(install.verifyCommand)}</code></pre>
          </div>
        </div>
      ` : ''}
      ${install.requiredPrivileges ? `
        <div class="np-callout np-callout--warn" style="margin-top: var(--space-4);">
          <div class="np-callout__body" style="font-size: var(--text-sm);">
            <strong>Privileges:</strong> ${install.requiredPrivileges}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderCoreConcepts(concepts) {
  if (!concepts || !concepts.length) return '';
  return `
    <div class="np-section" id="core-concepts">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
        Core Concepts & Flags Reference
      </div>
      ${concepts.map(group => `
        <div class="np-concept-group">
          <h4 class="np-concept-group__title">${group.name}</h4>
          <p class="np-concept-group__desc">${group.description || ''}</p>
          <div class="np-flags-table">
            <div class="np-flags-table__header">
              <div class="np-flags-table__col-flag">Flag</div>
              <div class="np-flags-table__col-name">Name</div>
              <div class="np-flags-table__col-desc">Description</div>
            </div>
            ${group.items.map(item => `
              <div class="np-flags-table__row" data-difficulty="${item.difficulty || ''}">
                <div class="np-flags-table__col-flag">
                  <code class="np-flag-code">${escapeHtml(item.flag)}</code>
                </div>
                <div class="np-flags-table__col-name">${item.name}</div>
                <div class="np-flags-table__col-desc">${item.description}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderUsageSection(usage, title, icon, subtitle) {
  if (!usage || !usage.length) return '';
  const sectionId = title.toLowerCase().replace(/\s+/g, '-');
  return `
    <div class="np-section" id="${sectionId}">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">${icon}</span>
        ${title}
      </div>
      <p style="color: var(--text-muted); font-size: var(--text-sm); margin-bottom: var(--space-4);">${subtitle}</p>
      <div class="stagger-children">
        ${usage.map(u => `
          <div class="np-usage-card">
            <div class="np-usage-card__title">${u.title}</div>
            <div class="np-code-block">
              <div class="np-code-block__header">
                <span class="np-code-block__lang">shell</span>
                <button class="np-code-block__copy" data-copy="${escapeAttr(u.command)}">Copy</button>
              </div>
              <pre><code>${escapeHtml(u.command)}</code></pre>
            </div>
            <p class="np-usage-card__explanation">${u.explanation}</p>
            ${u.output ? `
              <details class="np-usage-card__output-toggle">
                <summary>Example Output</summary>
                <pre class="np-usage-card__output"><code>${escapeHtml(u.output)}</code></pre>
              </details>
            ` : ''}
            ${u.tips ? `
              <div class="np-usage-card__tips">
                ${u.tips.map(tip => `<div class="np-usage-card__tip">💡 ${tip}</div>`).join('')}
              </div>
            ` : ''}
            ${u.caveats ? `
              <div class="np-usage-card__caveats">
                ${u.caveats.map(c => `<div class="np-usage-card__caveat">⚠️ ${c}</div>`).join('')}
              </div>
            ` : ''}
            ${u.nextStep ? `
              <div class="np-usage-card__next" style="margin-top: var(--space-3); font-size: var(--text-sm); color: var(--accent-cyan);">
                → ${u.nextStep}
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderHTBRecipes(recipes) {
  if (!recipes || !recipes.length) return '';
  return `
    <div class="np-section" id="htb-recipes">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">🎯</span>
        HTB / CTF Recipes
      </div>
      <p style="color: var(--text-muted); font-size: var(--text-sm); margin-bottom: var(--space-4);">Battle-tested sequences from real machines.</p>
      <div class="stagger-children">
        ${recipes.map(recipe => `
          <div class="np-recipe-card">
            <div class="np-recipe-card__header">
              <div class="np-recipe-card__name">${recipe.name}</div>
              <div class="np-recipe-card__badges">
                <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); font-size: var(--text-xs);">${recipe.frequency}</span>
                <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle); font-size: var(--text-xs);">${recipe.difficulty}</span>
              </div>
            </div>
            <p class="np-recipe-card__desc">${recipe.description}</p>
            <div class="np-recipe-steps">
              ${recipe.commands.map(cmd => `
                <div class="np-recipe-step">
                  <div class="np-recipe-step__number">${cmd.step}</div>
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
            ${recipe.seenIn ? `
              <div class="np-recipe-card__seen">
                Seen in: ${recipe.seenIn.map(s => `<span class="np-badge" style="background: var(--bg-tertiary); color: var(--accent-cyan); border: 1px solid var(--border-subtle); font-size: var(--text-xs);">${s}</span>`).join(' ')}
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderCommonMistakes(mistakes) {
  if (!mistakes || !mistakes.length) return '';
  return `
    <div class="np-section" id="common-mistakes">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">🚫</span>
        Common Mistakes
      </div>
      <div class="stagger-children">
        ${mistakes.map(m => `
          <div class="np-mistake-card">
            <div class="np-mistake-card__mistake">
              <span style="color: var(--accent-rose); margin-right: var(--space-2);">✗</span>
              ${m.mistake}
            </div>
            <div class="np-mistake-card__why">${m.why}</div>
            <div class="np-mistake-card__fix">
              <span style="color: var(--accent-emerald); margin-right: var(--space-2);">✓</span>
              <strong>Fix:</strong> ${m.fix}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSeeAlso(seeAlso) {
  if (!seeAlso) return '';
  return `
    <div class="np-section" id="see-also">
      <div class="np-section__title">
        <svg class="np-section__title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg>
        See Also
      </div>
      <div class="np-see-also-grid">
        ${seeAlso.tools?.length ? `
          <div class="np-see-also-group">
            <div class="np-see-also-group__title">Related Tools</div>
            ${seeAlso.tools.map(tid => `<a class="np-panel-link" href="/tools/${tid}" data-link>${tid}</a>`).join('')}
          </div>
        ` : ''}
        ${seeAlso.technologies?.length ? `
          <div class="np-see-also-group">
            <div class="np-see-also-group__title">Technologies</div>
            ${seeAlso.technologies.map(tid => `<a class="np-panel-link" href="/technology/${tid}" data-link>${tid}</a>`).join('')}
          </div>
        ` : ''}
        ${seeAlso.externalLinks?.length ? `
          <div class="np-see-also-group">
            <div class="np-see-also-group__title">External Resources</div>
            ${seeAlso.externalLinks.map(link => `<a class="np-panel-link" href="${link.url}" target="_blank" rel="noopener">🔗 ${link.name}</a>`).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

// ── Utility Functions ──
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
          setTimeout(() => {
            e.target.textContent = original;
            e.target.style.color = '';
          }, 1500);
        });
      });
    });
  }, 100);
}
