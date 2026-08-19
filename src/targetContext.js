// ============================================================
// NullPath — Target Context Engine
// ------------------------------------------------------------
// A global, persistent "engagement context" (RHOST, LHOST,
// ports, creds, domain, wordlist...) that live-substitutes the
// canonical placeholders used throughout NullPath's command data
// (10.10.10.x, 10.10.14.x, target.com, rockyou.txt, PASSWORD...)
// into every code block on the page — and makes Copy buttons
// copy the *filled-in* command. This turns NullPath from a
// static reference into an operational console.
// ============================================================

const STORAGE_KEY = 'nullpath:target-context:v1';
const TOGGLE_KEY = 'nullpath:target-substitution:v1';

const DEFAULT_CONTEXT = {
  rhost: '',      // target IP            → replaces 10.10.10.x / 10.10.10.10
  lhost: '',      // your (attacker) IP   → replaces 10.10.14.x / 10.10.16.x
  rport: '',      // target port
  lport: '',      // listener port
  user: '',       // username             → replaces USERNAME
  pass: '',       // password             → replaces PASSWORD
  domain: '',     // AD / DNS domain
  url: '',        // target host / url    → replaces target.com / example.com
  wordlist: '',   // wordlist path        → replaces rockyou.txt paths
};

// Field metadata drives the Target Bar UI.
export const CONTEXT_FIELDS = [
  { key: 'rhost',    label: 'RHOST',    placeholder: '10.10.10.5',   hint: 'Target IP',        primary: true,  accent: 'var(--accent-rose)' },
  { key: 'lhost',    label: 'LHOST',    placeholder: '10.10.14.7',   hint: 'Your IP',          primary: true,  accent: 'var(--accent-cyan)' },
  { key: 'lport',    label: 'LPORT',    placeholder: '4444',         hint: 'Listener port',    primary: true,  accent: 'var(--accent-emerald)' },
  { key: 'rport',    label: 'RPORT',    placeholder: '80',           hint: 'Target port',      primary: false, accent: 'var(--accent-amber)' },
  { key: 'url',      label: 'HOST',     placeholder: 'target.htb',   hint: 'Hostname / URL',   primary: false, accent: 'var(--accent-blue)' },
  { key: 'domain',   label: 'DOMAIN',   placeholder: 'corp.local',   hint: 'AD / DNS domain',  primary: false, accent: 'var(--accent-violet)' },
  { key: 'user',     label: 'USER',     placeholder: 'administrator',hint: 'Username',         primary: false, accent: 'var(--accent-emerald)' },
  { key: 'pass',     label: 'PASS',     placeholder: 'Passw0rd!',    hint: 'Password',         primary: false, accent: 'var(--accent-orange)' },
  { key: 'wordlist', label: 'WORDLIST', placeholder: '/usr/share/wordlists/rockyou.txt', hint: 'Wordlist path', primary: false, accent: 'var(--text-secondary)' },
];

let context = loadContext();
let substitutionEnabled = loadToggle();
const listeners = new Set();

function loadContext() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_CONTEXT, ...JSON.parse(raw) };
  } catch { /* ignore */ }
  return { ...DEFAULT_CONTEXT };
}

function loadToggle() {
  try {
    const raw = localStorage.getItem(TOGGLE_KEY);
    return raw === null ? true : raw === 'true';
  } catch { return true; }
}

function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(context)); } catch { /* ignore */ }
}

// ── Public API ──────────────────────────────────────────────

export function getContext() {
  return { ...context };
}

export function setContextField(key, value) {
  if (!(key in DEFAULT_CONTEXT)) return;
  context[key] = (value || '').trim();
  persist();
  notify();
}

export function setContext(patch) {
  let changed = false;
  for (const [k, v] of Object.entries(patch || {})) {
    if (k in DEFAULT_CONTEXT) { context[k] = (v || '').trim(); changed = true; }
  }
  if (changed) { persist(); notify(); }
}

export function resetContext() {
  context = { ...DEFAULT_CONTEXT };
  persist();
  notify();
}

export function isSubstitutionEnabled() {
  return substitutionEnabled;
}

export function setSubstitutionEnabled(on) {
  substitutionEnabled = !!on;
  try { localStorage.setItem(TOGGLE_KEY, String(substitutionEnabled)); } catch { /* ignore */ }
  notify();
}

export function activeFieldCount() {
  return Object.values(context).filter(v => v && v.length).length;
}

export function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function notify() {
  listeners.forEach(cb => { try { cb(getContext()); } catch { /* ignore */ } });
}

// ── Substitution engine ─────────────────────────────────────
// Rules are ordered by priority (earlier wins on overlap). Each
// maps a canonical placeholder pattern to a context value. We
// deliberately avoid greedy IP matching (e.g. 10.10.10.0/24
// subnet notation) so we never corrupt CIDR ranges.

function buildRules() {
  const c = context;
  const host = c.url || c.rhost; // target.com / example.com resolve to hostname, falling back to IP
  const rules = [
    { re: /10\.10\.14\.x/gi,  val: c.lhost,    key: 'lhost' },
    { re: /10\.10\.16\.x/gi,  val: c.lhost,    key: 'lhost' },
    { re: /10\.10\.10\.x/gi,  val: c.rhost,    key: 'rhost' },
    { re: /10\.10\.10\.10(?!\d)/g, val: c.rhost, key: 'rhost' },
    { re: /\btarget\.com\b/gi, val: host,      key: 'host' },
    { re: /\bexample\.com\b/gi, val: host,     key: 'host' },
    { re: /\bcorp\.local\b/gi, val: c.domain,  key: 'domain' },
    { re: /\bdc01\.corp\.local\b/gi, val: c.domain ? `dc01.${c.domain}` : '', key: 'domain' },
    { re: /\/usr\/share\/wordlists\/rockyou\.txt/gi, val: c.wordlist, key: 'wordlist' },
    { re: /\brockyou\.txt\b/gi, val: c.wordlist, key: 'wordlist' },
    { re: /\bUSERNAME\b/g,    val: c.user,     key: 'user' },
    { re: /\bPASSWORD\b/g,    val: c.pass,     key: 'pass' },
  ];
  return rules.filter(r => r.val && r.val.length);
}

/**
 * Compute non-overlapping substitution matches for a raw command string.
 * Returns an array of { start, end, text, val, key } sorted by position.
 */
function computeMatches(raw) {
  const rules = buildRules();
  if (!rules.length) return [];
  const matches = [];
  rules.forEach((rule, prio) => {
    const re = new RegExp(rule.re.source, rule.re.flags.includes('g') ? rule.re.flags : rule.re.flags + 'g');
    let m;
    while ((m = re.exec(raw)) !== null) {
      matches.push({ start: m.index, end: m.index + m[0].length, text: m[0], val: rule.val, key: rule.key, prio });
      if (m[0].length === 0) re.lastIndex++;
    }
  });
  matches.sort((a, b) => a.start - b.start || a.prio - b.prio || (b.end - b.start) - (a.end - a.start));
  const chosen = [];
  let lastEnd = -1;
  for (const mt of matches) {
    if (mt.start >= lastEnd) { chosen.push(mt); lastEnd = mt.end; }
  }
  return chosen;
}

/**
 * Substitute a raw command → plain filled string (for copying / generators).
 */
export function substitutePlain(raw) {
  if (!substitutionEnabled || typeof raw !== 'string') return raw;
  const matches = computeMatches(raw);
  if (!matches.length) return raw;
  let out = '';
  let cursor = 0;
  for (const mt of matches) {
    out += raw.slice(cursor, mt.start) + mt.val;
    cursor = mt.end;
  }
  out += raw.slice(cursor);
  return out;
}

/**
 * Substitute a raw command → HTML with <mark> wrappers around
 * replaced values. Escapes everything else.
 */
export function substituteHtml(raw) {
  if (typeof raw !== 'string') return { html: '', changed: false };
  const matches = substitutionEnabled ? computeMatches(raw) : [];
  if (!matches.length) return { html: escapeHtml(raw), changed: false };
  let html = '';
  let cursor = 0;
  for (const mt of matches) {
    html += escapeHtml(raw.slice(cursor, mt.start));
    html += `<mark class="np-sub" title="placeholder: ${escapeAttr(mt.text)}">${escapeHtml(mt.val)}</mark>`;
    cursor = mt.end;
  }
  html += escapeHtml(raw.slice(cursor));
  return { html, changed: true };
}

// ── DOM application ─────────────────────────────────────────
// Rewrites every .np-code-block within `root`. Idempotent:
// the original command text is cached on data-raw so repeated
// calls (and toggling substitution off) always work from source.

export function applyTargetContext(root) {
  if (!root) return;
  const blocks = root.querySelectorAll('.np-code-block');
  blocks.forEach(block => {
    const code = block.querySelector('pre code');
    if (!code) return;
    // Cache the pristine command text AND the syntax-highlighted markup on the
    // first pass, so we can substitute placeholders without destroying the
    // highlight.js output when there's nothing to fill.
    if (code.dataset.raw === undefined) {
      code.dataset.raw = code.textContent;
      code.dataset.highlightedHtml = code.innerHTML;
    }
    const raw = code.dataset.raw;

    const { html, changed } = substituteHtml(raw);
    if (changed) {
      code.innerHTML = html;
    } else {
      // Restore the highlighted markup (falls back to escaped text if absent).
      code.innerHTML = code.dataset.highlightedHtml !== undefined ? code.dataset.highlightedHtml : html;
    }

    const btn = block.querySelector('.np-code-block__copy');
    if (btn) {
      // Copy the *filled* command; source of truth is the cached raw text.
      btn.dataset.copy = substitutePlain(raw);
    }
    block.classList.toggle('np-code-block--filled', changed);
  });
}

// Re-scan the main content + right panel (called on context change).
export function refreshAllCodeBlocks() {
  applyTargetContext(document.getElementById('page-content'));
  applyTargetContext(document.getElementById('right-panel-content'));
}

// ── Utilities ───────────────────────────────────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, '&#39;');
}
