// ============================================================
// NullPath — Code block renderer
// One canonical .np-code-block structure used by the markdown
// renderer AND the GTFOBins renderer, so syntax highlighting,
// the Copy button, and live Target-Context substitution all work
// identically everywhere.
// ============================================================

import { escapeHtml } from './util.js';
import { highlightCode } from './highlight.js';

export function renderCodeBlock(code, lang, { copy = true } = {}) {
  const source = String(code == null ? '' : code).replace(/\n$/, '');
  const { value, language } = highlightCode(source, lang);
  const label = (typeof lang === 'string' && lang.trim()) || language || 'text';
  const codeClass = language ? `language-${language} hljs` : 'hljs';
  return (
    `<div class="np-code-block">` +
      `<div class="np-code-block__header">` +
        `<span class="np-code-block__lang">${escapeHtml(label)}</span>` +
        (copy ? `<button class="np-code-block__copy" type="button" data-copy>Copy</button>` : '') +
      `</div>` +
      `<pre><code class="${codeClass}">${value}</code></pre>` +
    `</div>`
  );
}

// Mermaid diagrams get a live-render container (lazy-initialised in index.js).
export function renderMermaidBlock(src) {
  const clean = escapeHtml(String(src == null ? '' : src).trim());
  return (
    `<div class="np-mermaid-block" data-mermaid-src="${encodeURIComponent(String(src).trim())}">` +
      `<div class="np-mermaid-block__header">` +
        `<span class="np-code-block__lang">mermaid</span>` +
        `<span class="np-mermaid-block__label">Diagram</span>` +
      `</div>` +
      `<div class="np-mermaid-block__render" data-mermaid-render></div>` +
      `<details class="np-mermaid-block__source"><summary>View source</summary>` +
      `<pre><code class="language-mermaid">${clean}</code></pre></details>` +
    `</div>`
  );
}
