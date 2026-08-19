// ============================================================
// NullPath Knowledge Base Viewer
// Browse HackTricks, GTFOBins, and PayloadsAllTheThings
// Fetches and renders markdown files on demand
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { renderMarkdown } from '../lib/markdown/index.js';
import { escapeHtml } from '../lib/markdown/util.js';
import { withBase, BASE } from '../basePath.js';

const KB_SOURCES = [
  {
    id: 'hacktricks',
    name: 'HackTricks',
    icon: '📕',
    color: 'var(--accent-rose)',
    basePath: '/hacktricks-source/src',
    originUrl: 'https://book.hacktricks.wiki',
    description: '969 articles covering web, network, AD, Linux, and Windows pentesting.',
    categories: [
      { id: 'pentesting-web', name: 'Web Pentesting', icon: '🌐' },
      { id: 'network-services-pentesting', name: 'Network Services', icon: '🔌' },
      { id: 'linux-hardening', name: 'Linux Hardening', icon: '🐧' },
      { id: 'windows-hardening', name: 'Windows Hardening', icon: '🪟' },
      { id: 'generic-methodologies-and-resources', name: 'Methodologies', icon: '📋' },
      { id: 'binary-exploitation', name: 'Binary Exploitation', icon: '💥' },
      { id: 'crypto', name: 'Cryptography', icon: '🔐' },
      { id: 'reversing', name: 'Reversing', icon: '🔬' },
      { id: 'stego', name: 'Steganography', icon: '🖼️' },
      { id: 'mobile-pentesting', name: 'Mobile Pentesting', icon: '📱' },
      { id: 'AI', name: 'AI Security', icon: '🤖' },
    ],
  },
  {
    id: 'gtfobins',
    name: 'GTFOBins',
    icon: '🔓',
    color: 'var(--accent-amber)',
    basePath: '/gtfobins-source/_gtfobins',
    originUrl: 'https://gtfobins.github.io',
    description: '476 Unix binaries exploitable for privilege escalation.',
    categories: [],
  },
  {
    id: 'payloads',
    name: 'PayloadsAllTheThings',
    icon: '💣',
    color: 'var(--accent-violet)',
    basePath: '/payloads-source',
    originUrl: 'https://github.com/swisskyrepo/PayloadsAllTheThings',
    description: 'Payload lists and techniques for web application attacks.',
    categories: [],
  },
];

// ── Build the original website URL for a KB article ──
function getOriginalUrl(src, pathParts) {
  if (src.id === 'hacktricks') {
    // HackTricks: https://book.hacktricks.wiki/en/<path-without-.md>
    const cleanPath = pathParts.replace(/\/README\.md$/, '').replace(/\.md$/, '');
    return `${src.originUrl}/en/${cleanPath}`;
  }
  if (src.id === 'gtfobins') {
    // GTFOBins: https://gtfobins.github.io/gtfobins/<binary>/
    const binary = pathParts.replace(/\.md$/, '').replace(/^\/+/, '');
    if (!binary) return src.originUrl;
    return `${src.originUrl}/gtfobins/${binary}/`;
  }
  if (src.id === 'payloads') {
    // PayloadsAllTheThings: https://github.com/swisskyrepo/PayloadsAllTheThings/tree/master/<path>
    return `${src.originUrl}/tree/master/${pathParts}`;
  }
  return src.originUrl;
}

// ── KB Index Page ──
export function renderKBIndex() {
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Knowledge Base</span>
      </div>
      <h1 class="np-page-header__title">📚 Knowledge Base</h1>
      <p style="color: var(--text-secondary); margin-top: var(--space-2);">
        Browse 2,200+ security reference files from HackTricks, GTFOBins, and PayloadsAllTheThings.
      </p>
    </div>

    <div class="np-grid np-grid--3 stagger-children" style="margin-top: var(--space-6);">
      ${KB_SOURCES.map(src => `
        <a class="np-card np-card--flat np-card--glass np-card--hoverable" href="/kb/${src.id}" data-link
           style="text-decoration: none; border-left: 3px solid ${src.color};">
          <div class="np-card__header">
            <span style="font-size: 28px; margin-right: var(--space-2);">${src.icon}</span>
            <div>
              <div class="np-card__title" style="color: ${src.color};">${src.name}</div>
              <div class="np-card__body" style="margin-top: var(--space-1);">${src.description}</div>
            </div>
          </div>
        </a>
      `).join('')}
    </div>

    <div class="np-section" style="margin-top: var(--space-8);">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">🔍</span>
        Quick Search Knowledge Base
      </div>
      <div style="position: relative; max-width: 600px;">
        <input type="text" id="kb-search-input" class="np-search__input"
          placeholder="Search articles... (e.g., SQL injection, sudo, SUID)"
          style="width: 100%; padding: var(--space-3); background: var(--bg-secondary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); color: var(--text-primary); font-size: var(--text-sm);" />
        <div id="kb-search-results" style="margin-top: var(--space-4);"></div>
      </div>
    </div>
  `);

  setRightPanel('');

  // Setup KB search
  setTimeout(() => {
    const input = document.getElementById('kb-search-input');
    const results = document.getElementById('kb-search-results');
    if (!input) return;

    let debounce = null;
    input.addEventListener('input', () => {
      clearTimeout(debounce);
      debounce = setTimeout(async () => {
        const q = input.value.trim().toLowerCase();
        if (q.length < 2) { results.innerHTML = ''; return; }

        // Search through pre-built index
        const matches = await searchKBFiles(q);
        if (matches.length === 0) {
          results.innerHTML = `<div style="color: var(--text-muted); font-size: var(--text-sm);">No matching articles found.</div>`;
          return;
        }
        results.innerHTML = matches.slice(0, 15).map(m => `
          <a href="/kb/${m.source}/${m.path}" data-link
            style="display: block; padding: var(--space-2) var(--space-3); margin-bottom: var(--space-1); background: var(--bg-secondary); border-radius: var(--radius-md); text-decoration: none; border: 1px solid var(--border-subtle); transition: border-color 0.2s;"
            onmouseover="this.style.borderColor='var(--accent-cyan)'" onmouseout="this.style.borderColor='var(--border-subtle)'">
            <div style="color: var(--text-primary); font-size: var(--text-sm); font-weight: 500;">${m.icon} ${m.title}</div>
            <div style="color: var(--text-muted); font-size: var(--text-xs); margin-top: 2px;">${m.source} → ${m.path}</div>
          </a>
        `).join('');
      }, 200);
    });
  }, 50);
}

// ── KB Source Browser ──
export async function renderKBSource(params) {
  const sourceId = params.id;
  const src = KB_SOURCES.find(s => s.id === sourceId);
  if (!src) { setPageContent(`<div class="np-empty"><div class="np-empty__title">Source not found</div></div>`); return; }

  if (src.id === 'hacktricks') {
    // Show category grid
    setPageContent(`
      <div class="np-page-header">
        <div class="np-page-header__breadcrumbs">
          <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <a class="np-page-header__breadcrumb-link" href="/kb" data-link>Knowledge Base</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <span style="color: var(--text-secondary)">${src.name}</span>
        </div>
        <h1 class="np-page-header__title">${src.icon} ${src.name}</h1>
        <p style="color: var(--text-secondary); margin-top: var(--space-2);">${src.description}</p>
      </div>
      <div class="np-grid np-grid--3 stagger-children" style="margin-top: var(--space-6);">
        ${src.categories.map(cat => `
          <a class="np-card np-card--flat np-card--glass np-card--hoverable" href="/kb/hacktricks/${cat.id}" data-link
            style="text-decoration: none;">
            <div class="np-card__header">
              <span style="font-size: 24px; margin-right: var(--space-2);">${cat.icon}</span>
              <div class="np-card__title">${cat.name}</div>
            </div>
          </a>
        `).join('')}
      </div>
    `);
  } else if (src.id === 'gtfobins') {
    // Fetch the GTFOBins directory listing and show as alphabetical grid
    const binaries = await fetchGTFOBinsList();
    setPageContent(`
      <div class="np-page-header">
        <div class="np-page-header__breadcrumbs">
          <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <a class="np-page-header__breadcrumb-link" href="/kb" data-link>Knowledge Base</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <span style="color: var(--text-secondary)">GTFOBins</span>
        </div>
        <h1 class="np-page-header__title">🔓 GTFOBins</h1>
        <p style="color: var(--text-secondary); margin-top: var(--space-2);">
          ${binaries.length} Unix binaries that can be exploited for privilege escalation.
        </p>
        <div style="margin-top: var(--space-4);">
          <input type="text" id="gtfo-filter" placeholder="Filter binaries..."
            style="padding: var(--space-2) var(--space-3); background: var(--bg-secondary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); color: var(--text-primary); font-size: var(--text-sm); width: 300px;" />
        </div>
      </div>
      <div class="np-tool-grid stagger-children" id="gtfo-grid" style="margin-top: var(--space-4);">
        ${binaries.map(b => `
          <a class="np-tool-card" href="/kb/gtfobins/${b}" data-link data-bin="${b}">
            <div class="np-tool-card__name" style="font-family: var(--font-mono); font-size: var(--text-sm);">${b}</div>
          </a>
        `).join('')}
      </div>
    `);

    setTimeout(() => {
      const filter = document.getElementById('gtfo-filter');
      if (filter) {
        filter.addEventListener('input', () => {
          const q = filter.value.toLowerCase();
          document.querySelectorAll('#gtfo-grid .np-tool-card').forEach(card => {
            card.style.display = card.dataset.bin.includes(q) ? '' : 'none';
          });
        });
      }
    }, 50);
  } else {
    // Payloads — show directory listing
    await renderPayloadsBrowser(src);
  }
  setRightPanel('');
}

// ── KB Article Reader ──
export async function renderKBArticle(params) {
  const pathParts = params.path || params['*'] || '';
  const source = params.source;

  let filePath = '';
  let src = KB_SOURCES.find(s => s.id === source);
  if (!src) { setPageContent(`<div class="np-empty"><div class="np-empty__title">Source not found</div></div>`); return; }

  if (source === 'hacktricks') {
    filePath = `${src.basePath}/${pathParts}`;
    if (!filePath.endsWith('.md')) filePath += '/README.md';
  } else if (source === 'gtfobins') {
    filePath = `${src.basePath}/${pathParts}`;
  } else {
    filePath = `${src.basePath}/${pathParts}`;
    if (!filePath.endsWith('.md')) filePath += '/README.md';
  }

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/kb" data-link>Knowledge Base</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/kb/${source}" data-link>${src.name}</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${pathParts}</span>
      </div>
    </div>
    <div class="np-section"><div class="skeleton" style="height: 400px; border-radius: var(--radius-md);"></div></div>
  `);

  try {
    const resp = await fetch(withBase(filePath));
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const md = await resp.text();
    const baseDir = filePath.slice(0, filePath.lastIndexOf('/') + 1);
    const { html, headings } = renderMarkdown(md, {
      flavor: 'kb',
      baseDir,
      base: BASE,
      resolveHref: kbHref(source, baseDir),
      name: pathParts.split('/').pop(),
    });

    setPageContent(`
      <div class="np-page-header">
        <div class="np-page-header__breadcrumbs">
          <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <a class="np-page-header__breadcrumb-link" href="/kb" data-link>KB</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <a class="np-page-header__breadcrumb-link" href="/kb/${source}" data-link>${src.icon} ${src.name}</a>
          <span class="np-page-header__breadcrumb-sep">›</span>
          <span style="color: var(--text-secondary)">${pathParts.split('/').pop()}</span>
        </div>
      </div>
      <article class="np-kb-article np-doc">
        <div class="np-doc__source-bar">
          <a href="${getOriginalUrl(src, pathParts)}" target="_blank" rel="noopener noreferrer" class="np-doc__source-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            View on ${src.name}
          </a>
        </div>
        ${html}
      </article>
    `);
    setRightPanel(tocPanel(headings, 'On this page'));
  } catch (e) {
    const originalUrl = getOriginalUrl(src, pathParts);
    setPageContent(`
      <div class="np-page-header">
        <div class="np-page-header__breadcrumbs">
          <a class="np-page-header__breadcrumb-link" href="/kb/${source}" data-link>← Back to ${src.name}</a>
        </div>
      </div>
      <div style="margin-top: var(--space-8); text-align: center; padding: var(--space-8); background: var(--bg-secondary); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg);">
        <div style="font-size: 48px; margin-bottom: var(--space-4);">📄</div>
        <div style="font-size: var(--text-lg); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-2);">Article Unavailable Locally</div>
        <p style="color: var(--text-secondary); max-width: 500px; margin: 0 auto var(--space-4); line-height: 1.6;">
          This article couldn't be loaded from local files. You can view it directly on the original website.
        </p>
        <p style="color: var(--text-muted); font-size: var(--text-xs); margin-bottom: var(--space-6);">Error: ${escapeHtml(e.message)} — Path: ${escapeHtml(filePath)}</p>
        <a href="${originalUrl}" target="_blank" rel="noopener noreferrer"
          style="display: inline-flex; align-items: center; gap: 8px; padding: 12px 24px; background: linear-gradient(135deg, var(--accent-cyan), var(--accent-violet)); color: #fff; font-weight: 600; font-size: var(--text-sm); border-radius: var(--radius-md); text-decoration: none; transition: transform 0.2s, box-shadow 0.2s;"
          onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 20px hsla(185,80%,55%,0.3)'"
          onmouseout="this.style.transform=''; this.style.boxShadow=''">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          View on ${src.name}
        </a>
      </div>
    `);
    setRightPanel('');
  }
}

// ── Table of contents panel ──
function tocPanel(headings, title) {
  const toc = (headings || []).filter((h) => h.level <= 3);
  if (toc.length <= 2) return '';
  return `
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">${escapeHtml(title)}</div>
      <div class="np-toc">
        ${toc.map((h) => `
          <a class="np-toc__link" href="#${h.id}" style="padding-left:${(h.level - 1) * 12 + 8}px;">${escapeHtml(h.text)}</a>`).join('')}
      </div>
    </div>`;
}

// ── Resolve relative .md links inside a KB article to KB routes ──
function kbHref(source, baseDir) {
  return (href) => {
    if (!/\.md($|[#?])/i.test(href)) return null; // non-md: let base-dir resolution handle it
    try {
      const u = new URL(href, `http://_${baseDir.startsWith('/') ? '' : '/'}${baseDir}`);
      const rel = u.pathname
        .replace(/^\/hacktricks-source\/src\//, '')
        .replace(/^\/gtfobins-source\/_gtfobins\//, '')
        .replace(/^\/payloads-source\//, '');
      const clean = rel.replace(/\/README\.md$/i, '').replace(/\.md$/i, '');
      return `/kb/${source}/${clean}${u.hash || ''}`;
    } catch {
      return null;
    }
  };
}

// ── GTFOBins file list (cached) ──
let _gtfobinsCache = null;
async function fetchGTFOBinsList() {
  if (_gtfobinsCache) return _gtfobinsCache;
  // Known binaries list (pre-built since directory listing not available via fetch)
  const common = [
    'awk','base64','bash','busybox','cat','chmod','chown','cp','cpan','curl','cut','dash','dd',
    'diff','dmesg','docker','dpkg','easy_install','ed','emacs','env','expand','expect','file',
    'find','flock','fmt','fold','ftp','gawk','gdb','git','grep','head','hexdump','highlight',
    'iconv','iftop','ionice','ip','irb','jjs','journalctl','jq','ksh','ld','less','ln','look',
    'ltrace','lua','make','man','mawk','more','mount','mtr','mysql','nano','nawk','nc','nice',
    'nl','nmap','node','nohup','od','openssl','perl','pg','php','pic','pico','pip','pkexec',
    'python','rake','readelf','rev','rlwrap','rpm','rpmquery','rsync','ruby','run-parts','scp',
    'screen','script','sed','service','setarch','sftp','sh','shuf','socat','sort','sqlite3',
    'ssh','start-stop-daemon','stdbuf','strace','strings','su','sudo','sysctl','systemctl',
    'tac','tail','tar','taskset','tclsh','tee','telnet','tftp','time','timeout','tmux',
    'top','ul','unexpand','uniq','unshare','vi','vim','watch','wc','wget','wish','xargs',
    'xxd','zip','zsh',
  ];
  _gtfobinsCache = common.sort();
  return _gtfobinsCache;
}

// ── Payloads browser ──
async function renderPayloadsBrowser(src) {
  const categories = [
    'SQL Injection', 'XSS Injection', 'Command Injection', 'CSRF',
    'Directory Traversal', 'File Inclusion', 'SSRF', 'XXE Injection',
    'Upload Insecure Files', 'LDAP Injection', 'NoSQL Injection',
    'Insecure Deserialization', 'JWT Vulnerabilities',
  ];
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/kb" data-link>Knowledge Base</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">PayloadsAllTheThings</span>
      </div>
      <h1 class="np-page-header__title">💣 PayloadsAllTheThings</h1>
      <p style="color: var(--text-secondary); margin-top: var(--space-2);">${src.description}</p>
    </div>
    <div class="np-grid np-grid--3 stagger-children" style="margin-top: var(--space-6);">
      ${categories.map(cat => {
        const slug = cat.replace(/\s+/g, '%20');
        return `
          <a class="np-card np-card--flat np-card--glass np-card--hoverable" href="/kb/payloads/${slug}" data-link
            style="text-decoration: none;">
            <div class="np-card__title">${cat}</div>
          </a>
        `;
      }).join('')}
    </div>
  `);
}

// ── Simple KB file search ──
let _kbIndex = null;
async function searchKBFiles(query) {
  if (!_kbIndex) {
    _kbIndex = [];
    // Index HackTricks categories
    const htSrc = KB_SOURCES.find(s => s.id === 'hacktricks');
    htSrc.categories.forEach(cat => {
      _kbIndex.push({ source: 'hacktricks', path: cat.id, title: cat.name, icon: cat.icon });
    });
    // Index GTFOBins
    const bins = await fetchGTFOBinsList();
    bins.forEach(b => {
      _kbIndex.push({ source: 'gtfobins', path: b, title: b, icon: '🔓' });
    });
  }
  return _kbIndex.filter(item =>
    item.title.toLowerCase().includes(query) ||
    item.path.toLowerCase().includes(query)
  );
}
