// ============================================================
// NullPath — GTFOBins renderer
// GTFOBins entries are pure-YAML documents (functions, code,
// contexts). Previously they rendered as raw YAML or blank —
// "files that fail to render entirely". This turns them into a
// clean, structured, operator-friendly view.
// ============================================================

import { escapeHtml, slugify } from './util.js';
import { renderCodeBlock } from './codeblock.js';

const FUNCTION_META = {
  'shell': { label: 'Shell', icon: '\u{1F41A}' },
  'command': { label: 'Command', icon: '\u{25B6}\uFE0F' },
  'reverse-shell': { label: 'Reverse Shell', icon: '\u{1F504}' },
  'non-interactive-reverse-shell': { label: 'Non-interactive Reverse Shell', icon: '\u{1F504}' },
  'bind-shell': { label: 'Bind Shell', icon: '\u{1F517}' },
  'non-interactive-bind-shell': { label: 'Non-interactive Bind Shell', icon: '\u{1F517}' },
  'file-upload': { label: 'File Upload', icon: '\u{2B06}\uFE0F' },
  'file-download': { label: 'File Download', icon: '\u{2B07}\uFE0F' },
  'upload': { label: 'Upload', icon: '\u{2B06}\uFE0F' },
  'download': { label: 'Download', icon: '\u{2B07}\uFE0F' },
  'file-write': { label: 'File Write', icon: '\u{270F}\uFE0F' },
  'file-read': { label: 'File Read', icon: '\u{1F4D6}' },
  'library-load': { label: 'Library Load', icon: '\u{1F9E9}' },
  'suid': { label: 'SUID', icon: '\u{1F513}' },
  'sudo': { label: 'Sudo', icon: '\u{1F6E1}\uFE0F' },
  'capabilities': { label: 'Capabilities', icon: '\u{2699}\uFE0F' },
  'limited-suid': { label: 'Limited SUID', icon: '\u{1F513}' },
};

function fnMeta(name) {
  return FUNCTION_META[name] || { label: humanize(name), icon: '\u{1F4C4}' };
}

function humanize(name) {
  return String(name).replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

// Render a single GTFOBins entry object. `data` is parsed YAML.
export function renderGtfobins(data, { name = '' } = {}) {
  if (!data || typeof data !== 'object') return '';
  const title = name ? escapeHtml(name) : 'Binary';

  // Alias entries just point at another binary.
  if (data.alias && (!data.functions || Object.keys(data.functions).length === 0)) {
    const alias = Array.isArray(data.alias) ? data.alias.join(', ') : String(data.alias);
    return (
      `<div class="np-gtfo">` +
      `<div class="np-callout np-callout--info" data-callout="info">` +
      `<div class="np-callout__header"><span class="np-callout__icon">\u{1F517}</span>` +
      `<span class="np-callout__title">Alias</span></div>` +
      `<div class="np-callout__body"><code class="np-inline-code">${title}</code> is an alias for ` +
      `<code class="np-inline-code">${escapeHtml(alias)}</code>.</div></div></div>`
    );
  }

  const functions = data.functions && typeof data.functions === 'object' ? data.functions : {};
  const fnNames = Object.keys(functions);

  const parts = [`<div class="np-gtfo">`];

  if (data.description) {
    parts.push(`<p class="np-gtfo__intro">${escapeHtml(String(data.description).trim())}</p>`);
  }

  if (!fnNames.length) {
    parts.push(
      `<div class="np-callout np-callout--warning" data-callout="warning">` +
      `<div class="np-callout__header"><span class="np-callout__icon">\u{26A0}\uFE0F</span>` +
      `<span class="np-callout__title">No techniques</span></div>` +
      `<div class="np-callout__body">This entry defines no exploitation functions.</div></div>`
    );
  }

  // Quick jump chips.
  if (fnNames.length > 1) {
    parts.push('<div class="np-gtfo__jump">' + fnNames.map((n) => {
      const meta = fnMeta(n);
      return `<a class="np-gtfo__chip" href="#${slugify(n)}">${meta.icon} ${escapeHtml(meta.label)}</a>`;
    }).join('') + '</div>');
  }

  for (const fnName of fnNames) {
    const entries = normalizeEntries(functions[fnName]);
    const meta = fnMeta(fnName);
    parts.push(`<section class="np-gtfo__fn" id="${slugify(fnName)}">`);
    parts.push(
      `<h2 class="np-gtfo__fn-title"><span class="np-gtfo__fn-icon">${meta.icon}</span>${escapeHtml(meta.label)}` +
      `<span class="np-gtfo__fn-key">${escapeHtml(fnName)}</span></h2>`
    );
    entries.forEach((entry, idx) => {
      parts.push(renderEntry(entry, entries.length > 1 ? idx + 1 : 0));
    });
    parts.push('</section>');
  }

  parts.push('</div>');
  return parts.join('');
}

function normalizeEntries(fn) {
  if (Array.isArray(fn)) return fn.map((e) => (e && typeof e === 'object' ? e : { code: String(e) }));
  if (fn && typeof fn === 'object') return [fn];
  if (typeof fn === 'string') return [{ code: fn }];
  return [];
}

function renderEntry(entry, ordinal) {
  const out = [];
  out.push('<div class="np-gtfo__entry">');
  if (ordinal) out.push(`<div class="np-gtfo__entry-num">Example ${ordinal}</div>`);
  if (entry.description) {
    out.push(`<p class="np-gtfo__desc">${escapeHtml(String(entry.description).trim())}</p>`);
  }
  if (entry.code != null) {
    out.push(renderCodeBlock(String(entry.code), 'bash'));
  }

  const contexts = entry.contexts;
  if (contexts && typeof contexts === 'object' && !Array.isArray(contexts)) {
    const names = Object.keys(contexts);
    if (names.length) {
      out.push('<div class="np-gtfo__contexts">');
      out.push('<span class="np-gtfo__contexts-label">Works in:</span>');
      for (const ctxName of names) {
        out.push(`<span class="np-gtfo__ctx np-gtfo__ctx--${slugify(ctxName)}">${escapeHtml(humanize(ctxName))}</span>`);
      }
      out.push('</div>');
      // Context-specific overrides (e.g. a distinct suid one-liner).
      for (const ctxName of names) {
        const ctx = contexts[ctxName];
        if (ctx && typeof ctx === 'object') {
          if (ctx.comment) {
            out.push(`<p class="np-gtfo__ctx-note"><strong>${escapeHtml(humanize(ctxName))}:</strong> ${escapeHtml(String(ctx.comment).trim())}</p>`);
          }
          if (ctx.code != null) {
            out.push(`<div class="np-gtfo__ctx-code"><span class="np-gtfo__ctx-code-label">${escapeHtml(humanize(ctxName))} variant</span>`);
            out.push(renderCodeBlock(String(ctx.code), 'bash'));
            out.push('</div>');
          }
        }
      }
    }
  } else if (Array.isArray(contexts) && contexts.length) {
    out.push('<div class="np-gtfo__contexts"><span class="np-gtfo__contexts-label">Works in:</span>');
    for (const c of contexts) out.push(`<span class="np-gtfo__ctx">${escapeHtml(humanize(String(c)))}</span>`);
    out.push('</div>');
  }

  out.push('</div>');
  return out.join('');
}
