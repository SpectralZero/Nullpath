// ============================================================
// NullPath — Unified Markdown Engine
// ------------------------------------------------------------
// ONE renderer for every markdown surface in the app (Obsidian
// vault, Knowledge Library, KB browser). Replaces four divergent
// renderers (one marked-based + three fragile regex parsers).
//
//   renderMarkdown(raw, options) -> { html, headings, meta }
//
// Features: CommonMark + GFM via `marked`, syntax highlighting via
// highlight.js, Obsidian callouts/wikilinks/tags/embeds, GTFOBins
// YAML rendering, HackTricks/GitBook directives, robust front-matter,
// relative image/link resolution, sanitization, mermaid, and a
// collision-safe heading table-of-contents.
// ============================================================

import { Marked } from 'marked';
import { escapeCode, escapeUrl, escapeAttr, slugify, createSlugger, stripInlineMarkdown } from './util.js';
import { renderCodeBlock, renderMermaidBlock } from './codeblock.js';
import { calloutExtension, preprocessObsidian } from './obsidian.js';
import { preprocessGitbook } from './gitbook.js';
import { splitFrontmatter, isDataOnly } from './frontmatter.js';
import { renderGtfobins } from './gtfobins.js';
import { postProcessHtml } from './sanitize.js';

// Per-render context (safe because rendering is synchronous).
let ctx = { slugger: createSlugger(), headings: [] };

const renderer = {
  heading({ tokens, depth, text }) {
    const inner = this.parser.parseInline(tokens);
    // Derive the id from the RAW heading text the same way scripts/sync-vault.cjs
    // does (strip **, then slugify) so vault manifest TOC anchors line up exactly.
    const rawForId = String(text == null ? '' : text).replace(/\*\*/g, '').trim();
    const id = ctx.slugger(rawForId);
    const label = stripInlineMarkdown(inner.replace(/<[^>]+>/g, ''));
    ctx.headings.push({ level: depth, text: label, id });
    return (
      `<h${depth} id="${id}" class="np-doc__h np-doc__h--${depth}">` +
      `${inner}<a class="np-doc__anchor" href="#${id}" aria-label="Link to this section">#</a>` +
      `</h${depth}>\n`
    );
  },
  code({ text, lang }) {
    const l = String(lang || '').toLowerCase().trim();
    if (l === 'mermaid') return renderMermaidBlock(text);
    return renderCodeBlock(text, lang);
  },
  codespan({ text }) {
    return `<code class="np-inline-code">${escapeCode(text)}</code>`;
  },
  link({ href, title, tokens }) {
    const text = this.parser.parseInline(tokens);
    const t = title ? ` title="${escapeAttr(title)}"` : '';
    return `<a href="${escapeUrl(href)}"${t}>${text}</a>`;
  },
  image({ href, title, text }) {
    const t = title ? ` title="${escapeAttr(title)}"` : '';
    return `<img src="${escapeUrl(href)}" alt="${escapeAttr(text || '')}"${t}>`;
  },
  html({ text }) {
    return text; // sanitized in postProcessHtml
  },
};

const marked = new Marked({
  gfm: true,
  breaks: false,
  extensions: [calloutExtension],
  renderer,
});
// Disable indented (4-space / tab) code blocks — the main cause of prose &
// nested list content being "misidentified as code". Fenced code still works.
marked.use({ tokenizer: { code() { return undefined; } } });

/**
 * Render markdown to HTML.
 * @param {string} raw
 * @param {object} [options]
 * @param {'vault'|'library'|'kb'|'plain'} [options.flavor]
 * @param {object} [options.note]      vault note (for wikilink/asset resolution)
 * @param {object} [options.manifest]  vault manifest
 * @param {string} [options.baseDir]   base directory for relative asset resolution
 * @param {function} [options.resolveHref] maps a relative href -> route/url
 * @param {boolean} [options.gitbook]  run the HackTricks/GitBook preprocessor
 * @returns {{ html: string, headings: Array, meta: object }}
 */
export function renderMarkdown(raw, options = {}) {
  const { flavor = 'plain', note = {}, manifest = {}, baseDir = '', resolveHref = null, base = '' } = options;

  const normalized = String(raw == null ? '' : raw).replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const split = splitFrontmatter(normalized);

  // GTFOBins & other data-only YAML documents render structurally.
  if (isDataOnly(split) && split.data && (split.data.functions || split.data.alias)) {
    const html = renderGtfobins(split.data, { name: note.title || options.name || '' });
    return { html: postProcessHtml(html, { baseDir, resolveHref, base }), headings: [], meta: split.data };
  }

  let body = split.body;

  if (flavor === 'vault') {
    body = preprocessObsidian(body, { note, manifest });
  } else if (flavor === 'kb' || options.gitbook) {
    body = preprocessGitbook(body);
  } else if (flavor === 'library') {
    // Library aggregates HackTricks + payloads; GitBook directives are common.
    body = preprocessGitbook(body);
  }

  ctx = { slugger: createSlugger(), headings: [] };
  let rendered = '';
  try {
    rendered = marked.parse(body) || '';
  } catch (err) {
    rendered = `<div class="np-doc__error">This document could not be fully rendered (${escapeAttr(err.message || 'parse error')}).</div>`;
  }
  const headings = ctx.headings.slice();

  const html = postProcessHtml(rendered, { baseDir, resolveHref, base });

  // Mermaid diagrams initialise after the DOM updates.
  if (/data-mermaid-render/.test(html) && typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => initMermaid());
  }

  return { html, headings, meta: split.data };
}

// Convenience: heading list for a table of contents (uses the same slugger,
// so anchors always match renderMarkdown output for the same input).
export function extractHeadings(raw) {
  const split = splitFrontmatter(String(raw == null ? '' : raw).replace(/\r\n/g, '\n'));
  const slug = createSlugger();
  const headings = [];
  let inFence = false;
  for (const line of split.body.split('\n')) {
    if (/^\s*(`{3,}|~{3,})/.test(line)) { inFence = !inFence; continue; }
    if (inFence) continue;
    const m = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (m) {
      const text = stripInlineMarkdown(m[2]);
      headings.push({ level: m[1].length, text, id: slug(text) });
    }
  }
  return headings;
}

export { slugify };

// ── Reader interactions (copy buttons + broken images) ─────
let interactionsBound = false;

export function initReaderInteractions() {
  if (interactionsBound) return;
  interactionsBound = true;

  // Delegated copy handler for Copy buttons inside reader surfaces only
  // (other pages manage their own .np-code-block__copy buttons).
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.np-code-block__copy');
    if (!btn || !btn.closest('.np-doc')) return;
    const block = btn.closest('.np-code-block');
    const code = block && block.querySelector('pre code');
    const text = (btn.dataset.copy && btn.dataset.copy.length) ? btn.dataset.copy : (code ? code.textContent : '');
    navigator.clipboard.writeText(text).then(() => {
      const prev = btn.textContent;
      btn.textContent = '\u2713 Copied';
      btn.classList.add('is-copied');
      setTimeout(() => { btn.textContent = prev || 'Copy'; btn.classList.remove('is-copied'); }, 1200);
    }).catch(() => {});
  });

  // Broken images → graceful placeholder (capture phase; error doesn't bubble).
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.hasAttribute('data-img-fallback')) return;
    if (img.dataset.failed) return;
    img.dataset.failed = '1';
    const ph = document.createElement('span');
    ph.className = 'np-doc__img-missing';
    ph.textContent = `\u{1F5BC}\uFE0F Image unavailable${img.alt ? `: ${img.alt}` : ''}`;
    img.replaceWith(ph);
  }, true);
}

// ── Mermaid (lazy CDN load, matches the app dark theme) ────
let mermaidLoaded = false;
let mermaidLoading = false;

async function loadMermaid() {
  if (mermaidLoaded) return;
  if (mermaidLoading) { while (mermaidLoading) await new Promise((r) => setTimeout(r, 100)); return; }
  mermaidLoading = true;
  try {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js';
      script.async = true;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
    window.mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      themeVariables: {
        primaryColor: '#132430', primaryTextColor: '#e6f0f4', primaryBorderColor: '#39c6d6',
        lineColor: '#39c6d6', secondaryColor: '#1a2740', tertiaryColor: '#0f1a24',
        fontFamily: 'Inter, sans-serif',
      },
    });
    mermaidLoaded = true;
  } catch (err) {
    console.warn('[NullPath] Mermaid failed to load:', err);
  } finally {
    mermaidLoading = false;
  }
}

async function initMermaid() {
  const blocks = document.querySelectorAll('[data-mermaid-render]');
  if (!blocks.length) return;
  await loadMermaid();
  if (!window.mermaid) return;
  for (const el of blocks) {
    if (el.dataset.rendered) continue;
    el.dataset.rendered = 'true';
    const parent = el.closest('[data-mermaid-src]');
    const src = decodeURIComponent(parent?.dataset?.mermaidSrc || '');
    if (!src) continue;
    try {
      const id = 'mmd-' + Math.random().toString(36).slice(2, 10);
      const { svg } = await window.mermaid.render(id, src);
      el.innerHTML = svg;
    } catch (err) {
      el.innerHTML = `<div class="np-mermaid-error">Diagram rendering failed: ${escapeAttr(err.message || 'error')}</div>`;
    }
  }
}
