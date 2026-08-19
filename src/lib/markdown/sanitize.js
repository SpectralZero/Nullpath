// ============================================================
// NullPath — HTML post-processing & sanitization
// Runs on the final rendered HTML string:
//  - strips dangerous nodes/attrs (script/style/iframe/on*/js:)
//  - resolves relative <img src> / <a href> against a base path
//    (fixes HackTricks images that used to 404)
//  - marks external links (new tab) and internal SPA links (data-link)
//  - wraps tables for horizontal scroll, styles task-list checkboxes
// Regex-based: adequate for our trusted, local content corpora.
// ============================================================

const SPA_PREFIXES = [
  '/vault', '/library', '/kb', '/tools', '/domains', '/ports', '/mastery',
  '/flows', '/graph', '/bookmarks', '/revshell', '/unknown', '/explore',
  '/technology', '/finding', '/tool',
];

export function postProcessHtml(html, options = {}) {
  let out = sanitize(String(html == null ? '' : html));
  out = resolveLinksAndImages(out, options);
  out = wrapTables(out);
  out = enhanceTaskLists(out);
  return out;
}

function sanitize(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script\s*>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style\s*>/gi, '')
    .replace(/<iframe\b[\s\S]*?<\/iframe\s*>/gi, '')
    .replace(/<iframe\b[^>]*>/gi, '')
    // strip inline event handlers (on..="..."/'...'/=bare)
    .replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, '')
    .replace(/\son[a-z]+\s*=\s*'[^']*'/gi, '')
    .replace(/\son[a-z]+\s*=\s*[^\s>]+/gi, '')
    // neutralize javascript: URLs
    .replace(/(href|src)\s*=\s*("|')\s*javascript:[^"']*\2/gi, '$1=$2#$2');
}

function resolveLinksAndImages(html, { baseDir = '', resolveHref = null, base = '' } = {}) {
  // Images
  html = html.replace(/<img\b([^>]*?)\ssrc=("|')(.*?)\2([^>]*?)>/gi, (m, pre, q, src, post) => {
    let next = src;
    if (isRelative(src)) next = baseDir ? resolveRelative(baseDir, src) : src;
    // Prefix absolute in-app paths ("/vault/x.png") with the deploy base so
    // they resolve under a GitHub Pages project sub-path.
    if (base && next.startsWith('/') && !next.startsWith(base + '/')) next = base + next;
    const attrs = `${pre} src=${q}${next}${q}${post}`;
    const withLazy = /\bloading=/.test(attrs) ? attrs : `${attrs} loading="lazy"`;
    const withClass = /\bclass=/.test(withLazy) ? withLazy : `${withLazy} class="np-doc__img"`;
    return `<img${withClass} data-img-fallback>`;
  });

  // Anchors
  html = html.replace(/<a\b([^>]*?)\shref=("|')(.*?)\2([^>]*?)>/gi, (m, pre, q, href, post) => {
    let next = href;
    let external = /^https?:\/\//i.test(href) || /^mailto:/i.test(href);

    if (!external && isRelative(href)) {
      const resolved = resolveHref ? resolveHref(href) : (baseDir ? resolveRelative(baseDir, href) : href);
      if (resolved) next = resolved;
    }

    const attrs = `${pre} href=${q}${next}${q}${post}`;
    if (external) {
      let a = attrs;
      if (!/\btarget=/.test(a)) a += ' target="_blank"';
      if (!/\brel=/.test(a)) a += ' rel="noopener noreferrer"';
      return `<a${a}>`;
    }
    if (next.startsWith('/')) {
      if (isSpaRoute(next)) return `<a${attrs} data-link>`;
      // Internal static file (e.g. a raw .md) — open in a new tab so it
      // never tears down the single-page app shell.
      let a = attrs;
      if (!/\btarget=/.test(a)) a += ' target="_blank"';
      if (!/\brel=/.test(a)) a += ' rel="noopener noreferrer"';
      return `<a${a}>`;
    }
    return `<a${attrs}>`; // in-page (#anchor) or already-safe
  });

  return html;
}

function isRelative(url) {
  return !/^([a-z][a-z0-9+.-]*:|\/\/|\/|#|data:)/i.test(String(url).trim());
}

function isSpaRoute(path) {
  return SPA_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`) || path === '/');
}

function resolveRelative(baseDir, rel) {
  try {
    const base = `http://_${baseDir.startsWith('/') ? '' : '/'}${baseDir}${baseDir.endsWith('/') ? '' : '/'}`;
    const u = new URL(rel, base);
    return u.pathname + u.search + u.hash;
  } catch {
    return rel;
  }
}

function wrapTables(html) {
  return html
    .replace(/<table>/g, '<div class="np-table-wrap"><table class="np-table">')
    .replace(/<\/table>/g, '</table></div>');
}

function enhanceTaskLists(html) {
  return html
    .replace(/<input checked="" disabled="" type="checkbox">/g,
      '<input class="np-task np-task--checked" type="checkbox" checked disabled>')
    .replace(/<input disabled="" type="checkbox">/g,
      '<input class="np-task" type="checkbox" disabled>')
    .replace(/<li>(\s*)<input class="np-task/g, '<li class="np-task-item">$1<input class="np-task');
}
