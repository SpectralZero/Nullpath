// ============================================================
// NullPath Attack Flow Visualizer
// SVG-based attack chain diagrams from tool HTB recipes
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { toolIndex, getToolData } from '../data/tools/index.js';

// Pre-defined attack flows covering common HTB patterns
const ATTACK_FLOWS = [
  {
    id: 'web-rce',
    name: 'Web → RCE → Root',
    icon: '🌐',
    difficulty: 'Medium',
    description: 'Classic web application exploitation to system-level access.',
    steps: [
      { tool: 'nmap', label: 'Port Scan', desc: 'Discover open ports & services' },
      { tool: 'ffuf', label: 'Directory Fuzz', desc: 'Find hidden endpoints' },
      { tool: 'burpsuite', label: 'Intercept', desc: 'Analyze request/response' },
      { tool: 'sqlmap', label: 'SQL Injection', desc: 'Extract DB / get shell' },
      { tool: 'linpeas', label: 'PrivEsc Enum', desc: 'Find escalation vectors' },
    ],
    color: 'var(--accent-cyan)',
  },
  {
    id: 'ad-compromise',
    name: 'AD Domain Takeover',
    icon: '🏰',
    difficulty: 'Hard',
    description: 'Full Active Directory compromise chain.',
    steps: [
      { tool: 'nmap', label: 'Network Scan', desc: 'Find DCs and services' },
      { tool: 'enum4linux-ng', label: 'SMB Enum', desc: 'Users, shares, policies' },
      { tool: 'kerbrute', label: 'User Enum', desc: 'Valid usernames via Kerberos' },
      { tool: 'impacket-getuserspns', label: 'Kerberoast', desc: 'Extract TGS hashes' },
      { tool: 'hashcat', label: 'Crack Hash', desc: 'Crack service account password' },
      { tool: 'bloodhound', label: 'Path Map', desc: 'Find attack path to DA' },
      { tool: 'impacket-psexec', label: 'Exec', desc: 'Get SYSTEM shell on DC' },
    ],
    color: 'var(--accent-amber)',
  },
  {
    id: 'linux-privesc',
    name: 'Linux Privilege Escalation',
    icon: '🐧',
    difficulty: 'Easy-Medium',
    description: 'Common Linux privesc patterns from user to root.',
    steps: [
      { tool: 'nmap', label: 'Recon', desc: 'Find SSH, HTTP, or other services' },
      { tool: 'hydra', label: 'Brute Force', desc: 'Crack SSH or web login' },
      { tool: 'linpeas', label: 'Enum', desc: 'SUID, cron, writable files' },
      { tool: 'pspy', label: 'Monitor', desc: 'Watch processes for cron jobs' },
      { tool: 'searchsploit', label: 'Find Exploit', desc: 'Kernel or service exploit' },
    ],
    color: 'var(--accent-emerald)',
  },
  {
    id: 'smb-chain',
    name: 'SMB → Credential → Shell',
    icon: '📁',
    difficulty: 'Medium',
    description: 'Exploit SMB services to gain domain access.',
    steps: [
      { tool: 'nmap', label: 'Port 445', desc: 'Detect SMB service' },
      { tool: 'smbclient', label: 'Browse Shares', desc: 'Null session / guest access' },
      { tool: 'smbmap', label: 'Permissions', desc: 'Check read/write access' },
      { tool: 'crackmapexec', label: 'Spray', desc: 'Test credentials across network' },
      { tool: 'evil-winrm', label: 'Shell', desc: 'Get interactive PowerShell' },
    ],
    color: 'var(--accent-violet)',
  },
  {
    id: 'web-api',
    name: 'API Exploitation',
    icon: '🔌',
    difficulty: 'Medium',
    description: 'Discover and exploit API vulnerabilities.',
    steps: [
      { tool: 'ffuf', label: 'API Fuzz', desc: 'Discover endpoints' },
      { tool: 'arjun', label: 'Param Find', desc: 'Hidden parameters' },
      { tool: 'burpsuite', label: 'Test', desc: 'Manual exploitation' },
      { tool: 'jwt_tool', label: 'JWT Attack', desc: 'Token manipulation' },
      { tool: 'netcat', label: 'Rev Shell', desc: 'Catch callback' },
    ],
    color: 'var(--accent-rose)',
  },
  {
    id: 'pivot-chain',
    name: 'Network Pivoting',
    icon: '🔀',
    difficulty: 'Hard',
    description: 'Reach internal networks through compromised hosts.',
    steps: [
      { tool: 'nmap', label: 'External Scan', desc: 'Initial foothold host' },
      { tool: 'chisel', label: 'Tunnel', desc: 'Forward internal ports' },
      { tool: 'proxychains', label: 'Proxy', desc: 'Route tools through tunnel' },
      { tool: 'crackmapexec', label: 'Internal Enum', desc: 'Scan internal network' },
      { tool: 'sshuttle', label: 'VPN', desc: 'Transparent routing' },
    ],
    color: 'var(--accent-cyan)',
  },
];

// ── Flow Gallery ──
export function renderFlowIndex() {
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Attack Flows</span>
      </div>
      <h1 class="np-page-header__title">⚡ Attack Flow Visualizer</h1>
      <p style="color: var(--text-secondary); margin-top: var(--space-2);">
        Visual attack chains from common HTB machines. Click any flow to see the full chain with tool links.
      </p>
    </div>

    <div class="np-grid np-grid--2 stagger-children" style="margin-top: var(--space-6);">
      ${ATTACK_FLOWS.map(flow => `
        <a class="np-card np-card--flat np-card--glass np-card--hoverable" href="/flows/${flow.id}" data-link
          style="text-decoration: none; border-left: 3px solid ${flow.color};">
          <div class="np-card__header" style="margin-bottom: var(--space-3);">
            <span style="font-size: 28px; margin-right: var(--space-2);">${flow.icon}</span>
            <div>
              <div class="np-card__title" style="color: ${flow.color};">${flow.name}</div>
              <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: 2px;">${flow.difficulty} · ${flow.steps.length} steps</div>
            </div>
          </div>
          <div class="np-card__body">${flow.description}</div>
          <div style="display: flex; gap: var(--space-1); margin-top: var(--space-3); flex-wrap: wrap;">
            ${flow.steps.map((s, i) => `
              <span style="font-size: var(--text-xs); padding: 2px 8px; background: var(--bg-tertiary); border-radius: var(--radius-sm); color: var(--text-muted);">
                ${i > 0 ? '→ ' : ''}${s.label}
              </span>
            `).join('')}
          </div>
        </a>
      `).join('')}
    </div>
  `);
  setRightPanel('');
}

// ── Individual Flow Page ──
export function renderFlowPage(params) {
  const flow = ATTACK_FLOWS.find(f => f.id === params.id);
  if (!flow) {
    setPageContent(`<div class="np-empty"><div class="np-empty__title">Flow not found</div></div>`);
    return;
  }

  const svgWidth = 900;
  const nodeW = 140, nodeH = 60;
  const gap = 30;
  const totalW = flow.steps.length * (nodeW + gap) - gap;
  const offsetX = Math.max(0, (svgWidth - totalW) / 2);
  const svgH = 200;

  const svg = `
    <svg viewBox="0 0 ${svgWidth} ${svgH}" style="width: 100%; height: auto; min-height: 160px;" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style="stop-color: ${flow.color}; stop-opacity: 0.8;" />
          <stop offset="100%" style="stop-color: ${flow.color}; stop-opacity: 0.3;" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feComposite in="SourceGraphic" in2="blur" operator="over"/>
        </filter>
      </defs>

      ${flow.steps.map((step, i) => {
        const x = offsetX + i * (nodeW + gap);
        const y = svgH / 2 - nodeH / 2;
        const cx = x + nodeW / 2;
        const cy = y + nodeH / 2;

        let arrow = '';
        if (i < flow.steps.length - 1) {
          const nx = offsetX + (i + 1) * (nodeW + gap);
          arrow = `
            <line x1="${x + nodeW}" y1="${cy}" x2="${nx}" y2="${cy}"
              stroke="${flow.color}" stroke-width="2" stroke-dasharray="6,3" opacity="0.6"/>
            <polygon points="${nx - 6},${cy - 5} ${nx},${cy} ${nx - 6},${cy + 5}"
              fill="${flow.color}" opacity="0.8"/>
          `;
        }

        return `
          ${arrow}
          <g class="np-flow-node" data-tool="${step.tool}" style="cursor: pointer;">
            <rect x="${x}" y="${y}" width="${nodeW}" height="${nodeH}" rx="8"
              fill="var(--bg-secondary)" stroke="${flow.color}" stroke-width="1.5" opacity="0.9"/>
            <text x="${cx}" y="${y + 18}" text-anchor="middle"
              fill="${flow.color}" font-size="11" font-weight="600" font-family="var(--font-sans)">${step.label}</text>
            <text x="${cx}" y="${y + 34}" text-anchor="middle"
              fill="var(--text-muted)" font-size="9" font-family="var(--font-sans)">${step.tool}</text>
            <text x="${cx}" y="${y + 50}" text-anchor="middle"
              fill="var(--text-muted)" font-size="8" font-family="var(--font-sans)" opacity="0.7">Step ${i + 1}</text>
          </g>
        `;
      }).join('')}
    </svg>
  `;

  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <a class="np-page-header__breadcrumb-link" href="/flows" data-link>Attack Flows</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">${flow.name}</span>
      </div>
      <h1 class="np-page-header__title">${flow.icon} ${flow.name}</h1>
      <div class="np-page-header__tags" style="margin-top: var(--space-2);">
        <span class="np-badge" style="background: var(--bg-tertiary); color: ${flow.color}; border: 1px solid ${flow.color}30;">${flow.difficulty}</span>
        <span class="np-badge" style="background: var(--bg-tertiary); color: var(--text-muted); border: 1px solid var(--border-subtle);">${flow.steps.length} steps</span>
      </div>
      <p style="color: var(--text-secondary); margin-top: var(--space-2);">${flow.description}</p>
    </div>

    <div class="np-section" style="overflow-x: auto;">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">🗺️</span>
        Attack Chain
      </div>
      <div style="background: var(--bg-primary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: var(--space-4); min-width: 700px;">
        ${svg}
      </div>
    </div>

    <div class="np-section" style="margin-top: var(--space-6);">
      <div class="np-section__title">
        <span style="margin-right: var(--space-2);">📋</span>
        Step-by-Step Breakdown
      </div>
      <div class="stagger-children">
        ${flow.steps.map((step, i) => `
          <div class="np-recipe-step" style="margin-bottom: var(--space-4);">
            <div class="np-recipe-step__number" style="background: ${flow.color}20; color: ${flow.color}; border: 1px solid ${flow.color}40;">${i + 1}</div>
            <div class="np-recipe-step__content" style="flex: 1;">
              <div style="display: flex; align-items: center; gap: var(--space-3); margin-bottom: var(--space-2);">
                <span style="font-weight: 600; color: var(--text-primary);">${step.label}</span>
                <a href="/tools/${step.tool}" data-link class="np-badge"
                  style="background: var(--bg-tertiary); color: ${flow.color}; border: 1px solid ${flow.color}30; text-decoration: none; font-size: var(--text-xs);">
                  🔧 ${step.tool}
                </a>
              </div>
              <p style="color: var(--text-secondary); font-size: var(--text-sm);">${step.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `);

  setRightPanel(`
    <div class="np-panel-section">
      <div class="np-panel-section__title">Tools Used</div>
      ${flow.steps.map(s => `
        <a class="np-panel-link" href="/tools/${s.tool}" data-link>🔧 ${s.tool}</a>
      `).join('')}
    </div>
    <div class="np-panel-section">
      <div class="np-panel-section__title">All Flows</div>
      ${ATTACK_FLOWS.map(f => `
        <a class="np-panel-link ${f.id === flow.id ? 'active' : ''}" href="/flows/${f.id}" data-link>${f.icon} ${f.name}</a>
      `).join('')}
    </div>
  `);

  // Click handler for SVG nodes
  setTimeout(() => {
    document.querySelectorAll('.np-flow-node').forEach(node => {
      node.addEventListener('click', () => {
        const toolId = node.dataset.tool;
        import('../router.js').then(({ navigate }) => navigate(`/tools/${toolId}`));
      });
    });
  }, 50);
}
