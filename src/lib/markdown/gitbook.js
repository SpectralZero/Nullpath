// ============================================================
// NullPath — GitBook / mdBook preprocessor (HackTricks)
// Handles the non-standard directives HackTricks ships with so
// articles stop rendering broken or half-empty:
//   {{#include ...}}            → removed (banner/training includes)
//   {{#ref}} target {{#endref}} → styled reference link
//   {% hint %} / {% code %} ... → unwrapped (defensive; rare)
// Figures / <details> are native HTML and pass straight through.
// ============================================================

import { escapeHtml } from './util.js';
import { createMasker } from './mask.js';

export function preprocessGitbook(md) {
  const masker = createMasker();
  let s = masker.maskFences(String(md));
  s = masker.maskInline(s);

  // mdBook include directives — drop entirely.
  s = s.replace(/\{\{#include[^}]*\}\}/g, '');

  // Reference blocks → a compact "related page" link.
  s = s.replace(/\{\{#ref\}\}\s*([\s\S]*?)\s*\{\{#endref\}\}/g, (mm, inner) => {
    const target = String(inner).trim().split('\n')[0].trim().replace(/^["']|["']$/g, '');
    if (!target) return '';
    return `\n\n<div class="np-ref"><span class="np-ref__icon">\u{1F517}</span>` +
      `<a href="${escapeHtml(target)}">${escapeHtml(prettyRefLabel(target))}</a></div>\n\n`;
  });

  // GitBook hints → blockquote callouts (defensive; not in current corpus).
  s = s.replace(/\{%\s*hint\s+style=["']?(\w+)["']?\s*%\}([\s\S]*?)\{%\s*endhint\s*%\}/g, (mm, style, body) => {
    const type = ({ info: 'info', tip: 'tip', success: 'success', warning: 'warning', danger: 'danger' })[style] || 'note';
    const quoted = String(body).trim().split('\n').map((l) => `> ${l}`).join('\n');
    return `\n\n> [!${type}]\n${quoted}\n\n`;
  });

  // {% code %}/{% endcode %} wrappers → keep inner (usually a fenced block).
  s = s.replace(/\{%\s*code[^%]*%\}/g, '').replace(/\{%\s*endcode\s*%\}/g, '');
  // Tab wrappers → bold tab titles, drop the machinery.
  s = s.replace(/\{%\s*tabs?\s*%\}/g, '').replace(/\{%\s*endtabs?\s*%\}/g, '');
  s = s.replace(/\{%\s*tab\s+title=["']([^"']*)["']\s*%\}/g, (mm, t) => `\n\n**${t.trim()}**\n\n`);
  s = s.replace(/\{%\s*endtab\s*%\}/g, '');

  // Anything left over from GitBook/mdBook — strip so it never shows raw.
  s = s.replace(/\{\{#[^}]*\}\}/g, '');
  s = s.replace(/\{%[^%]*%\}/g, '');

  return masker.restore(s);
}

function prettyRefLabel(target) {
  if (/^https?:\/\//i.test(target)) {
    try { return new URL(target).host + new URL(target).pathname.replace(/\/$/, ''); }
    catch { return target; }
  }
  return target.replace(/\/?README\.md$/i, '').replace(/\.md$/i, '').replace(/[-_/]/g, ' ').trim() || target;
}
