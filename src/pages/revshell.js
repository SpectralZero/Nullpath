// ============================================================
// NullPath — Reverse Shell Generator
// A revshells.com-style generator wired into the global Target
// Context: editing IP/Port here updates LHOST/LPORT everywhere.
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { getContext, setContext } from '../targetContext.js';
import { reverseShells, bindShells, msfvenom, listeners, ttyUpgrade } from '../data/revshells.js';

const SECTIONS = [
  { id: 'reverse',  label: 'Reverse Shells', icon: '🔄', data: () => reverseShells, encodable: true },
  { id: 'bind',     label: 'Bind Shells',    icon: '🔗', data: () => bindShells,    encodable: true },
  { id: 'msfvenom', label: 'MSFVenom',       icon: '💣', data: () => msfvenom,       encodable: false },
  { id: 'listener', label: 'Listeners',      icon: '📡', data: () => listeners,      encodable: false },
  { id: 'tty',      label: 'TTY Upgrade',    icon: '⌨️', data: () => ttyUpgrade,     encodable: false },
];

const SHELLS = ['bash', 'sh', 'cmd', 'powershell', 'ash', 'bsh', 'csh', 'ksh', 'zsh', 'dash'];
const ENCODINGS = [
  { id: 'none',   label: 'None' },
  { id: 'url',    label: 'URL-encode' },
  { id: 'durl',   label: 'Double URL' },
  { id: 'base64', label: 'Base64 (bash -c)' },
  { id: 'ps64',   label: 'PowerShell -EncodedCommand' },
];

// Local UI state (defaults hydrate from the global target context).
let state = { section: 'reverse', ip: '', port: '', shell: 'bash', enc: 'none' };

export function renderRevShell() {
  const ctx = getContext();
  state.ip = ctx.lhost || '10.10.14.7';
  state.port = ctx.lport || '4444';

  paint();

  setRightPanel(`
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">💡 How it works</div>
      <p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">
        Set your <strong>IP</strong> (LHOST) and <strong>Port</strong> (LPORT) once — every payload below updates live and the values sync to the Target bar, so the rest of NullPath fills in too.
      </p>
    </div>
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">🎧 Don't forget the listener</div>
      <p style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">
        Start a listener <em>before</em> firing a reverse shell. The <strong>Listeners</strong> tab has nc, rlwrap, ncat --ssl, pwncat, and msfconsole ready to copy.
      </p>
    </div>
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">⚖️ Authorized use only</div>
      <p style="font-size: var(--text-xs); color: var(--text-muted); line-height: 1.6;">
        These payloads are for engagements you have written permission to test. NullPath is a knowledge tool for authorized security work.
      </p>
    </div>
  `);
}

function paint() {
  const section = SECTIONS.find(s => s.id === state.section);
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Reverse Shell Generator</span>
      </div>
      <h1 class="np-page-header__title">Reverse Shell Generator</h1>
      <p style="color: var(--text-secondary); margin-top: var(--space-2); max-width: 680px;">
        ${reverseShells.length + bindShells.length} shells, ${msfvenom.length} MSFVenom payloads, and ready-to-run listeners — all bound to your Target context.
      </p>
    </div>

    <div class="np-rev__controls">
      <div class="np-rev__control">
        <label>IP · LHOST</label>
        <input id="rev-ip" value="${escapeAttr(state.ip)}" spellcheck="false" autocomplete="off" placeholder="10.10.14.7" />
      </div>
      <div class="np-rev__control">
        <label>Port · LPORT</label>
        <input id="rev-port" value="${escapeAttr(state.port)}" spellcheck="false" autocomplete="off" placeholder="4444" />
      </div>
      <div class="np-rev__control">
        <label>Shell</label>
        <select id="rev-shell">
          ${SHELLS.map(s => `<option value="${s}" ${s === state.shell ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>
      <div class="np-rev__control">
        <label>Encoding ${section.encodable ? '' : '(reverse/bind only)'}</label>
        <select id="rev-enc" ${section.encodable ? '' : 'disabled'}>
          ${ENCODINGS.map(e => `<option value="${e.id}" ${e.id === state.enc ? 'selected' : ''}>${e.label}</option>`).join('')}
        </select>
      </div>
    </div>

    <div class="np-rev__section-tabs">
      ${SECTIONS.map(s => `
        <button class="np-rev__tab ${s.id === state.section ? 'is-active' : ''}" data-section="${s.id}">
          ${s.icon} ${s.label}
        </button>
      `).join('')}
    </div>

    <div class="np-rev__grid">
      ${section.data().map(item => renderCard(item, section.encodable)).join('')}
    </div>
  `);

  wireControls();
  attachCopy();
}

function renderCard(item, encodable) {
  const raw = item.cmd(state.ip, state.port, state.shell);
  const finalCmd = encodable ? applyEncoding(raw, state.enc) : raw;
  return `
    <div class="np-rev__card">
      <div class="np-rev__card-head">
        <span class="np-rev__card-name">${item.name}</span>
        <span class="np-rev__card-tag">${item.tag}</span>
      </div>
      <div class="np-code-block">
        <div class="np-code-block__header">
          <span class="np-code-block__lang">${encodable && state.enc !== 'none' ? state.enc : item.tag}</span>
          <button class="np-code-block__copy" data-copy="${escapeAttr(finalCmd)}">Copy</button>
        </div>
        <pre><code>${escapeHtml(finalCmd)}</code></pre>
      </div>
      ${item.note ? `<div class="np-rev__note">${item.note}</div>` : ''}
    </div>
  `;
}

function wireControls() {
  const ip = document.getElementById('rev-ip');
  const port = document.getElementById('rev-port');
  const shell = document.getElementById('rev-shell');
  const enc = document.getElementById('rev-enc');

  const sync = () => {
    // Push IP/Port back to the global target context (LHOST/LPORT).
    setContext({ lhost: state.ip, lport: state.port });
  };

  ip?.addEventListener('input', () => { state.ip = ip.value.trim(); sync(); repaintCards(); });
  port?.addEventListener('input', () => { state.port = port.value.trim(); sync(); repaintCards(); });
  shell?.addEventListener('change', () => { state.shell = shell.value; repaintCards(); });
  enc?.addEventListener('change', () => { state.enc = enc.value; repaintCards(); });

  document.querySelectorAll('.np-rev__tab').forEach(tab => {
    tab.addEventListener('click', () => { state.section = tab.dataset.section; paint(); });
  });
}

// Re-render just the card grid (keeps input focus/caret intact).
function repaintCards() {
  const grid = document.querySelector('.np-rev__grid');
  if (!grid) return;
  const section = SECTIONS.find(s => s.id === state.section);
  grid.innerHTML = section.data().map(item => renderCard(item, section.encodable)).join('');
  attachCopy();
}

function applyEncoding(raw, enc) {
  switch (enc) {
    case 'url':  return encodeURIComponent(raw);
    case 'durl': return encodeURIComponent(encodeURIComponent(raw));
    case 'base64': {
      const b64 = b64utf8(raw);
      return `echo ${b64} | base64 -d | bash`;
    }
    case 'ps64': {
      const b64 = b64utf16le(raw);
      return `powershell -nop -w hidden -e ${b64}`;
    }
    default: return raw;
  }
}

// Base64 of a UTF-8 string (handles non-ASCII safely).
function b64utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin);
}

// Base64 of UTF-16LE — the format PowerShell -EncodedCommand expects.
function b64utf16le(str) {
  let bin = '';
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    bin += String.fromCharCode(code & 0xff, (code >> 8) & 0xff);
  }
  return btoa(bin);
}

function attachCopy() {
  document.querySelectorAll('.np-rev__grid .np-code-block__copy').forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.copy).then(() => {
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        btn.style.color = 'var(--accent-emerald)';
        setTimeout(() => { btn.textContent = original; btn.style.color = ''; }, 1500);
      });
    });
  });
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, '&#39;');
}
