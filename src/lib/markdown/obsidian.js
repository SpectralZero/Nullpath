// ============================================================
// NullPath — Obsidian flavor
// Callout blocks ( > [!type] ), wikilinks ( [[note|alias]] ),
// embeds ( ![[image.png]] ), inline tags ( #tag ), and relative
// image / note links. Transforms run over code-masked text so
// they never mangle code (a prior source of corruption).
// ============================================================

import { escapeHtml, slugify } from './util.js';
import { createMasker } from './mask.js';

const IMAGE_RE = /\.(png|jpe?g|gif|svg|webp|bmp|avif|ico)$/i;

const CALLOUT_ICONS = {
  note: '\u{1F4DD}', info: '\u2139\uFE0F', tip: '\u{1F4A1}', hint: '\u{1F4A1}', important: '\u2B50',
  warning: '\u26A0\uFE0F', warn: '\u26A0\uFE0F', danger: '\u2620\uFE0F', error: '\u{1F6AB}', caution: '\u26A0\uFE0F',
  success: '\u2705', check: '\u2705', done: '\u2705', question: '\u2753', help: '\u2753',
  example: '\u{1F9EA}', abstract: '\u{1F4CB}', summary: '\u{1F4CB}', toc: '\u{1F4CB}',
  quote: '\u{1F4AC}', cite: '\u{1F4AC}', bug: '\u{1F41B}', failure: '\u274C', fail: '\u274C', missing: '\u274C',
  todo: '\u2611\uFE0F', reminder: '\u23F0', feature: '\u2728',
};

// A marked block-level extension for Obsidian callouts (foldable-aware).
export const calloutExtension = {
  name: 'callout',
  level: 'block',
  start(src) {
    const m = src.match(/^>\s*\[!/m);
    return m ? m.index : -1;
  },
  tokenizer(src) {
    const lines = src.split('\n');
    let i = 0;
    const collected = [];
    while (i < lines.length && /^\s*>/.test(lines[i])) {
      collected.push(lines[i]);
      i++;
    }
    if (!collected.length) return undefined;
    const raw = collected.join('\n');
    const first = collected[0].match(/^>\s*\[!\s*([A-Za-z-]+)\s*\]([+-]?)\s*(.*)$/);
    if (!first) return undefined;
    const type = (first[1] || 'note').toLowerCase();
    const fold = first[2];
    const title = first[3].replace(/[>\s]+$/, '').trim() || capitalize(type);
    const body = collected.slice(1).map((l) => l.replace(/^\s*>\s?/, '')).join('\n');
    const token = { type: 'callout', calloutType: type, fold, raw, title, body, tokens: [] };
    this.lexer.blockTokens(token.body, token.tokens);
    return token;
  },
  renderer(token) {
    const body = this.parser.parse(token.tokens);
    const icon = CALLOUT_ICONS[token.calloutType] || '\u{1F4CC}';
    const foldable = token.fold === '-' || token.fold === '+';
    const open = token.fold !== '-';
    const header =
      `<div class="np-callout__header"><span class="np-callout__icon">${icon}</span>` +
      `<span class="np-callout__title">${escapeHtml(token.title)}</span>` +
      (foldable ? `<span class="np-callout__fold">\u25BE</span>` : '') + `</div>`;
    if (foldable) {
      return (
        `<details class="np-callout np-callout--${token.calloutType}" data-callout="${token.calloutType}"${open ? ' open' : ''}>` +
        `<summary>${header}</summary>` +
        `<div class="np-callout__body">${body}</div></details>\n`
      );
    }
    return (
      `<div class="np-callout np-callout--${token.calloutType}" data-callout="${token.calloutType}">` +
      `${header}<div class="np-callout__body">${body}</div></div>\n`
    );
  },
};

function capitalize(s) {
  return String(s).charAt(0).toUpperCase() + String(s).slice(1);
}

function encPath(p) {
  return String(p).split('/').map(encodeURIComponent).join('/');
}

function resolveNoteLink(target, manifest) {
  if (!manifest) return null;
  const clean = target.replace(/\.md$/i, '').trim();
  const found = manifest.lookup && manifest.lookup[clean.toLowerCase()];
  if (found) return found;
  const byPath = (manifest.notes || []).find((n) => n.path.toLowerCase() === `${clean}.md`.toLowerCase());
  return byPath ? byPath.path : null;
}

// Rewrite Obsidian wiki syntax + relative links into standard markdown/HTML.
export function preprocessObsidian(md, { note = {}, manifest = {} } = {}) {
  const masker = createMasker();
  let s = masker.maskFences(String(md));
  s = masker.maskInline(s);

  const dir = note.dir || '';

  // Image embeds: ![[image.png]]
  s = s.replace(/!\[\[([^\]|]+)\]\]/g, (m, inner) => {
    const target = inner.trim();
    if (IMAGE_RE.test(target)) {
      const assetPath = manifest.assets && manifest.assets[target.toLowerCase()];
      if (assetPath) return `![${escapeHtml(target)}](/vault/${encPath(assetPath)})`;
      return `<span class="np-vault-missing">\u26D4 Missing image: ${escapeHtml(target)}</span>`;
    }
    const notePath = resolveNoteLink(target, manifest);
    if (notePath) return `[${escapeHtml(target)}](/vault/note/${encPath(notePath)})`;
    return `<span class="np-vault-missing">\u26D4 ${escapeHtml(target)}</span>`;
  });

  // Wiki links: [[target|alias]], [[target#heading]], [[path/to/note]]
  s = s.replace(/\[\[([^\]!][^\]]*)\]\]/g, (m, inner) => {
    const [targetRaw, aliasRaw] = inner.split('|');
    const target = targetRaw.trim();
    const [baseRaw, anchorRaw] = target.split('#');
    const base = baseRaw.trim();
    const anchor = anchorRaw ? anchorRaw.split('^')[0].trim() : null;
    const display = (aliasRaw || '').trim() || (anchor ? `${base} \u203A ${anchor}` : base.split('/').pop());
    const notePath = resolveNoteLink(base, manifest);
    if (notePath) {
      const route = `/vault/note/${encodeURIComponent(notePath)}`;
      const href = anchor ? `${route}#${slugify(anchor)}` : route;
      return `[${escapeHtml(display)}](${href})`;
    }
    return `<span class="np-vault-link-missing" title="Unresolved wikilink: ${escapeHtml(target)}">${escapeHtml(display)}</span>`;
  });

  // Relative images: ![alt](images/x.png) → /vault/<dir>/images/x.png
  s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (m, alt, url) => {
    const u = url.trim();
    if (/^(https?:|data:|#|\/)/i.test(u)) return m;
    const clean = u.split('#')[0].split('?')[0];
    const resolved = dir ? `${dir}/${clean.replace(/^\.\//, '')}` : clean.replace(/^\.\//, '');
    return `![${alt}](/vault/${encPath(resolved)})`;
  });

  // Relative note links: [text](note.md) → internal route
  s = s.replace(/\[([^\]]+)\]\(([^)]+\.md)\)/gi, (m, text, url) => {
    const notePath = resolveNoteLink(url, manifest);
    if (notePath) return `[${text}](/vault/note/${encodeURIComponent(notePath)})`;
    return m;
  });

  // Inline tags: #tag → link (skip headings & lines that already contain links)
  const tagRe = /(^|\s)#([A-Za-z0-9_][A-Za-z0-9_/-]*)/g;
  s = s.split('\n').map((line) => {
    if (/\]\(/.test(line) || /!\[/.test(line)) return line;
    if (/^#{1,6}\s+/.test(line)) {
      const hm = line.match(/^(#{1,6}\s+)(.*)$/);
      return hm[1] + hm[2].replace(tagRe, (mm, pre, tag) => `${pre}[#${tag}](/vault/tag/${encodeURIComponent(tag)})`);
    }
    return line.replace(tagRe, (mm, pre, tag) => `${pre}[#${tag}](/vault/tag/${encodeURIComponent(tag)})`);
  }).join('\n');

  return masker.restore(s);
}
