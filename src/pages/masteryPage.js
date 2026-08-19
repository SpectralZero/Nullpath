// ============================================================
// NullPath Mastery Framework Page Renderer
// Renders mastery index + individual section pages
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { masterySections, getMasterySectionData } from '../data/mastery/index.js';

// ── Mastery Index Page ──
export function renderMasteryIndex() {
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Mastery Framework</span>
      </div>
      <h1 class="np-page-header__title">🧠 Mastery Framework</h1>
      <p style="color: var(--text-secondary); margin-top: var(--space-2); max-width: 640px; line-height: 1.7;">
        The mental models, methodologies, and decision trees that separate beginners from operators.
        This isn't tool documentation — it's <strong style="color: var(--accent-cyan);">how to think</strong>.
      </p>
    </div>

    <div class="np-mastery-grid stagger-children">
      ${masterySections.map((s, i) => `
        <a class="np-mastery-card" href="/mastery/${s.id}" data-link style="--delay: ${i * 60}ms;">
          <div class="np-mastery-card__icon">${s.icon}</div>
          <div class="np-mastery-card__content">
            <div class="np-mastery-card__title">${s.name}</div>
            <div class="np-mastery-card__desc">${s.description}</div>
          </div>
          <div class="np-mastery-card__status np-mastery-card__status--${s.status}">
            ${s.status === 'active' ? '✦ Active' : '◇ Planned'}
          </div>
        </a>
      `).join('')}
    </div>

    <div class="np-section" style="margin-top: var(--space-8);">
      <div class="np-callout np-callout--info">
        <div class="np-callout__body" style="font-size: var(--text-sm);">
          <strong>How to use the Mastery Framework:</strong> These modules are designed to be read in order for beginners,
          but each section stands alone as a reference. Start with <strong>Hacker Mindset</strong> if you're new,
          or jump to <strong>Linux/Windows PrivEsc Decision Trees</strong> when you're stuck on a box.
        </div>
      </div>
    </div>
  `);

  setRightPanel(`
    <div class="np-panel-section">
      <div class="np-panel-section__title">Learning Path</div>
      <nav class="np-toc">
        ${masterySections.map((s, i) => `
          <a href="/mastery/${s.id}" data-link class="np-toc__link" style="display: flex; align-items: center; gap: var(--space-2);">
            <span style="color: var(--text-muted); font-size: var(--text-xs); min-width: 18px;">${i + 1}.</span>
            <span>${s.icon} ${s.name}</span>
          </a>
        `).join('')}
      </nav>
    </div>
    <div class="np-panel-section">
      <div class="np-panel-section__title">Stats</div>
      <div style="font-size: var(--text-sm); color: var(--text-muted); line-height: 2;">
        <div>${masterySections.length} modules</div>
        <div>${masterySections.filter(s => s.status === 'active').length} active</div>
      </div>
    </div>
  `);
}

// ── Individual Mastery Section Page ──
export async function renderMasterySection(params) {
  const sectionId = params.id;
  const meta = masterySections.find(s => s.id === sectionId);

  if (!meta) {
    setPageContent(`<div class="np-empty"><div class="np-empty__title">Mastery section not found: ${sectionId}</div></div>`);
    return;
  }

  // Show loading
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/mastery" data-link>Mastery</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${meta.name}</span>
      </div>
      <h1 class="np-page-header__title">${meta.icon} ${meta.name}</h1>
    </div>
    <div class="np-section"><div class="skeleton" style="height: 400px; border-radius: var(--radius-md);"></div></div>
  `);

  const data = await getMasterySectionData(sectionId);
  if (!data) {
    setPageContent(`<div class="np-empty"><div class="np-empty__title">Content not yet available for: ${meta.name}</div></div>`);
    return;
  }

  // Render full content
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/mastery" data-link>Mastery</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${data.name}</span>
      </div>
      <h1 class="np-page-header__title">${data.icon} ${data.name}</h1>
      <p style="color: var(--text-secondary); margin-top: var(--space-2);">${data.description}</p>
    </div>

    ${data.sections.map((section, i) => `
      <div class="np-section np-mastery-section" id="section-${i}">
        <div class="np-section__title">${section.title}</div>
        <div class="np-mastery-content">${renderMarkdownLite(section.content)}</div>
      </div>
    `).join('')}

    ${data.keyTakeaways ? `
      <div class="np-section">
        <div class="np-callout np-callout--success">
          <div class="np-callout__title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            Key Takeaways
          </div>
          <div class="np-callout__body">
            <ul style="margin: 0; padding-left: var(--space-4);">
              ${data.keyTakeaways.map(t => `<li style="margin-bottom: var(--space-2); color: var(--text-secondary);">${t}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    ` : ''}

    <div class="np-mastery-nav">
      ${getPrevNext(sectionId)}
    </div>
  `);

  // Right panel: table of contents + navigation
  const currentIdx = masterySections.findIndex(s => s.id === sectionId);
  setRightPanel(`
    <div class="np-panel-section">
      <div class="np-panel-section__title">On This Page</div>
      <nav class="np-toc">
        ${data.sections.map((s, i) => `
          <a href="#section-${i}" class="np-toc__link">${s.title}</a>
        `).join('')}
      </nav>
    </div>
    <div class="np-panel-section">
      <div class="np-panel-section__title">All Modules</div>
      <nav class="np-toc">
        ${masterySections.map((s, i) => `
          <a href="/mastery/${s.id}" data-link class="np-toc__link" style="${i === currentIdx ? 'color: var(--accent-cyan); font-weight: 600;' : ''}">
            ${s.icon} ${s.name}
          </a>
        `).join('')}
      </nav>
    </div>
  `);

  // Copy handlers for code blocks
  setTimeout(() => {
    document.querySelectorAll('.np-code-block__copy').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const text = e.target.dataset.copy;
        navigator.clipboard.writeText(text).then(() => {
          e.target.textContent = 'Copied!';
          e.target.style.color = 'var(--accent-emerald)';
          setTimeout(() => { e.target.textContent = 'Copy'; e.target.style.color = ''; }, 1500);
        });
      });
    });
  }, 100);
}

// ── Prev/Next navigation ──
function getPrevNext(currentId) {
  const idx = masterySections.findIndex(s => s.id === currentId);
  const prev = idx > 0 ? masterySections[idx - 1] : null;
  const next = idx < masterySections.length - 1 ? masterySections[idx + 1] : null;

  return `
    <div style="display: flex; justify-content: space-between; gap: var(--space-4); margin-top: var(--space-6);">
      ${prev ? `
        <a href="/mastery/${prev.id}" data-link class="np-mastery-nav-btn np-mastery-nav-btn--prev">
          <span style="font-size: var(--text-xs); color: var(--text-muted);">← Previous</span>
          <span style="color: var(--accent-cyan);">${prev.icon} ${prev.name}</span>
        </a>
      ` : '<div></div>'}
      ${next ? `
        <a href="/mastery/${next.id}" data-link class="np-mastery-nav-btn np-mastery-nav-btn--next">
          <span style="font-size: var(--text-xs); color: var(--text-muted);">Next →</span>
          <span style="color: var(--accent-cyan);">${next.icon} ${next.name}</span>
        </a>
      ` : '<div></div>'}
    </div>
  `;
}

// ── Lightweight markdown → HTML ──
function renderMarkdownLite(text) {
  if (!text) return '';

  // Extract fenced code blocks FIRST so later newline→<br> and paragraph
  // transforms never corrupt the command text (or its copy payload).
  const codeBlocks = [];
  let html = text.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
    const trimmed = code.trim();
    const token = ` CODEBLOCK${codeBlocks.length} `;
    codeBlocks.push(`<div class="np-code-block">
        <div class="np-code-block__header">
          <span class="np-code-block__lang">${lang || 'shell'}</span>
          <button class="np-code-block__copy" data-copy="${escapeAttr(trimmed)}">Copy</button>
        </div>
        <pre><code>${escapeHtml(trimmed)}</code></pre>
      </div>`);
    return token;
  });

  html = html
    // Inline code
    .replace(/`([^`]+)`/g, '<code class="np-inline-code">$1</code>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong style="color: var(--text-primary);">$1</strong>')
    // Headers
    .replace(/^### (.+)$/gm, '<h4 style="color: var(--accent-cyan); margin-top: var(--space-4);">$1</h4>')
    // Tables
    .replace(/\|(.+)\|\n\|[-| ]+\|\n((?:\|.+\|\n?)*)/g, (_, header, body) => {
      const heads = header.split('|').map(h => h.trim()).filter(Boolean);
      const rows = body.trim().split('\n').map(row =>
        row.split('|').map(c => c.trim()).filter(Boolean)
      );
      return `<div class="np-table-wrap"><table class="np-table">
        <thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
      </table></div>`;
    })
    // Unordered lists
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    // Paragraphs (double newline)
    .replace(/\n\n/g, '</p><p>')
    // Single newlines within a paragraph
    .replace(/\n/g, '<br>');

  // Wrap list items
  html = html.replace(/((?:<li>.*<\/li>\s*)+)/g, '<ul style="padding-left: var(--space-4); margin: var(--space-2) 0;">$1</ul>');

  html = `<p>${html}</p>`;

  // Restore protected code blocks (with any wrapping <br>/<p> stripped around them).
  html = html.replace(/(?:<br>)?\s*CODEBLOCK(\d+)\s*(?:<br>)?/g, (_, i) => codeBlocks[+i] || '');

  return html;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
