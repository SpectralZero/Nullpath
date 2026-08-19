// ============================================================
// NullPath Tool Documentation Registry
// Lazy-loads individual tool modules on demand
// ============================================================

import { ToolCategory, ToolTier } from '../schema.js';

// ── Master Tool Index ──
// Metadata only — full content lazy-loaded via getToolData()
export const toolIndex = [
  // ── Web Enumeration & Fuzzing (Tier 1 marked) ──
  { id: 'nmap',           name: 'Nmap',                category: ToolCategory.NETWORK_RECON,    tier: ToolTier.TIER_1, tags: ['port-scan', 'service-detection', 'scripting'] },
  { id: 'curl',           name: 'cURL',                category: ToolCategory.WEB_ENUM,         tier: ToolTier.TIER_1, tags: ['http', 'api', 'transfer'] },
  { id: 'ffuf',           name: 'ffuf',                category: ToolCategory.WEB_ENUM,         tier: ToolTier.TIER_1, tags: ['fuzzing', 'content-discovery', 'bruteforce'] },
  { id: 'gobuster',       name: 'Gobuster',            category: ToolCategory.WEB_ENUM,         tier: ToolTier.TIER_2, tags: ['directory', 'subdomain', 'vhost'] },
  { id: 'feroxbuster',    name: 'Feroxbuster',         category: ToolCategory.WEB_ENUM,         tier: ToolTier.TIER_2, tags: ['recursive', 'content-discovery'] },
  { id: 'wfuzz',          name: 'Wfuzz',               category: ToolCategory.WEB_ENUM,         tier: ToolTier.TIER_2, tags: ['fuzzing', 'parameter'] },
  { id: 'dirb',           name: 'Dirb',                category: ToolCategory.WEB_ENUM,         tier: ToolTier.TIER_2, tags: ['directory', 'legacy'] },
  { id: 'nikto',          name: 'Nikto',               category: ToolCategory.WEB_ENUM,         tier: ToolTier.TIER_2, tags: ['scanner', 'web-vuln'] },
  { id: 'whatweb',        name: 'WhatWeb',             category: ToolCategory.WEB_ENUM,         tier: ToolTier.TIER_2, tags: ['fingerprint', 'technology'] },
  { id: 'wafw00f',        name: 'wafw00f',             category: ToolCategory.WEB_ENUM,         tier: ToolTier.TIER_2, tags: ['waf', 'detection'] },
  { id: 'arjun',          name: 'Arjun',               category: ToolCategory.WEB_ENUM,         tier: ToolTier.TIER_2, tags: ['parameter', 'discovery'] },
  { id: 'eyewitness',     name: 'EyeWitness',          category: ToolCategory.WEB_ENUM,         tier: ToolTier.TIER_2, tags: ['screenshot', 'recon', 'visual'] },

  // ── Web Exploitation ──
  { id: 'sqlmap',         name: 'sqlmap',              category: ToolCategory.WEB_EXPLOIT,      tier: ToolTier.TIER_1, tags: ['sql-injection', 'database', 'automated'] },
  { id: 'burpsuite',      name: 'Burp Suite',          category: ToolCategory.WEB_EXPLOIT,      tier: ToolTier.TIER_1, tags: ['proxy', 'scanner', 'repeater'] },
  { id: 'xsstrike',       name: 'XSStrike',            category: ToolCategory.WEB_EXPLOIT,      tier: ToolTier.TIER_2, tags: ['xss', 'fuzzing'] },
  { id: 'dalfox',         name: 'Dalfox',              category: ToolCategory.WEB_EXPLOIT,      tier: ToolTier.TIER_2, tags: ['xss', 'parameter-analysis'] },
  { id: 'jwt_tool',       name: 'jwt_tool',            category: ToolCategory.WEB_EXPLOIT,      tier: ToolTier.TIER_2, tags: ['jwt', 'token', 'forge'] },
  { id: 'ssrfmap',        name: 'SSRFmap',             category: ToolCategory.WEB_EXPLOIT,      tier: ToolTier.TIER_2, tags: ['ssrf', 'cloud-metadata'] },
  { id: 'commix',         name: 'Commix',              category: ToolCategory.WEB_EXPLOIT,      tier: ToolTier.TIER_2, tags: ['command-injection', 'os-command'] },

  // ── Network & Recon ──
  { id: 'masscan',        name: 'Masscan',             category: ToolCategory.NETWORK_RECON,    tier: ToolTier.TIER_2, tags: ['port-scan', 'fast', 'internet-scale'] },
  { id: 'rustscan',       name: 'RustScan',            category: ToolCategory.NETWORK_RECON,    tier: ToolTier.TIER_2, tags: ['port-scan', 'fast', 'nmap-integration'] },
  { id: 'netcat',         name: 'Netcat (nc)',          category: ToolCategory.NETWORK_RECON,    tier: ToolTier.TIER_1, tags: ['listener', 'transfer', 'reverse-shell'] },
  { id: 'socat',          name: 'Socat',               category: ToolCategory.NETWORK_RECON,    tier: ToolTier.TIER_2, tags: ['relay', 'encrypted', 'tty'] },
  { id: 'tcpdump',        name: 'tcpdump',             category: ToolCategory.NETWORK_RECON,    tier: ToolTier.TIER_2, tags: ['capture', 'filter', 'pcap'] },
  { id: 'wireshark',      name: 'Wireshark',           category: ToolCategory.NETWORK_RECON,    tier: ToolTier.TIER_2, tags: ['capture', 'analysis', 'gui'] },
  { id: 'dnsx',           name: 'dnsx',                category: ToolCategory.NETWORK_RECON,    tier: ToolTier.TIER_2, tags: ['dns', 'resolution', 'bruteforce'] },
  { id: 'subfinder',      name: 'Subfinder',           category: ToolCategory.NETWORK_RECON,    tier: ToolTier.TIER_2, tags: ['subdomain', 'passive', 'osint'] },
  { id: 'responder',      name: 'Responder',           category: ToolCategory.NETWORK_RECON,    tier: ToolTier.TIER_1, tags: ['llmnr', 'nbt-ns', 'poisoning', 'ntlm'] },

  // ── SMB / Windows Remote ──
  { id: 'crackmapexec',   name: 'CrackMapExec (nxc)',  category: ToolCategory.SMB_WINDOWS,      tier: ToolTier.TIER_1, tags: ['smb', 'winrm', 'ldap', 'spray'] },
  { id: 'evil-winrm',     name: 'Evil-WinRM',          category: ToolCategory.SMB_WINDOWS,      tier: ToolTier.TIER_1, tags: ['winrm', 'shell', 'powershell'] },
  { id: 'smbclient',      name: 'smbclient',           category: ToolCategory.SMB_WINDOWS,      tier: ToolTier.TIER_2, tags: ['smb', 'shares', 'download'] },
  { id: 'smbmap',         name: 'SMBMap',              category: ToolCategory.SMB_WINDOWS,      tier: ToolTier.TIER_2, tags: ['smb', 'permissions', 'enum'] },
  { id: 'enum4linux-ng',  name: 'enum4linux-ng',       category: ToolCategory.SMB_WINDOWS,      tier: ToolTier.TIER_2, tags: ['smb', 'rpc', 'enum'] },
  { id: 'rpcclient',      name: 'rpcclient',           category: ToolCategory.SMB_WINDOWS,      tier: ToolTier.TIER_2, tags: ['rpc', 'enum', 'sid'] },

  // ── Active Directory ──
  { id: 'bloodhound',     name: 'BloodHound',          category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_1, tags: ['graph', 'acl', 'attack-path'] },
  { id: 'ldapsearch',     name: 'ldapsearch',          category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_2, tags: ['ldap', 'query', 'enum'] },
  { id: 'kerbrute',       name: 'Kerbrute',            category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_2, tags: ['kerberos', 'user-enum', 'spray'] },
  { id: 'impacket-getnpusers', name: 'impacket-GetNPUsers', category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_1, tags: ['as-rep', 'roasting', 'kerberos'] },
  { id: 'impacket-getuserspns', name: 'impacket-GetUserSPNs', category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_1, tags: ['kerberoast', 'tgs', 'spn'] },
  { id: 'impacket-secretsdump', name: 'impacket-secretsdump', category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_1, tags: ['ntds', 'sam', 'dcsync'] },
  { id: 'impacket-psexec',  name: 'impacket-psexec',  category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_1, tags: ['exec', 'smb', 'admin'] },
  { id: 'impacket-wmiexec', name: 'impacket-wmiexec',  category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_1, tags: ['exec', 'wmi', 'stealthy'] },
  { id: 'rubeus',         name: 'Rubeus',              category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_1, tags: ['kerberos', 'tickets', 'roasting'] },
  { id: 'mimikatz',       name: 'Mimikatz',            category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_1, tags: ['credentials', 'tickets', 'pth'] },
  { id: 'powerview',      name: 'PowerView',           category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_2, tags: ['powershell', 'enum', 'acl'] },

  // ── Post-Exploitation / PrivEsc ──
  { id: 'linpeas',        name: 'LinPEAS',             category: ToolCategory.POST_EXPLOIT,     tier: ToolTier.TIER_1, tags: ['linux', 'privesc', 'enum'] },
  { id: 'winpeas',        name: 'WinPEAS',             category: ToolCategory.POST_EXPLOIT,     tier: ToolTier.TIER_1, tags: ['windows', 'privesc', 'enum'] },
  { id: 'pspy',           name: 'pspy',                category: ToolCategory.POST_EXPLOIT,     tier: ToolTier.TIER_2, tags: ['linux', 'processes', 'cron'] },
  { id: 'lse',            name: 'Linux Smart Enum',    category: ToolCategory.POST_EXPLOIT,     tier: ToolTier.TIER_2, tags: ['linux', 'privesc', 'quick'] },
  { id: 'wesng',          name: 'wesng',               category: ToolCategory.POST_EXPLOIT,     tier: ToolTier.TIER_2, tags: ['windows', 'exploit-suggest'] },

  // ── Password Attacks ──
  { id: 'hashcat',        name: 'Hashcat',             category: ToolCategory.PASSWORD,         tier: ToolTier.TIER_1, tags: ['gpu', 'crack', 'rules'] },
  { id: 'john',           name: 'John the Ripper',     category: ToolCategory.PASSWORD,         tier: ToolTier.TIER_1, tags: ['crack', 'formats', 'rules'] },
  { id: 'hydra',          name: 'Hydra',               category: ToolCategory.PASSWORD,         tier: ToolTier.TIER_2, tags: ['online', 'bruteforce', 'protocols'] },
  { id: 'medusa',         name: 'Medusa',              category: ToolCategory.PASSWORD,         tier: ToolTier.TIER_2, tags: ['online', 'bruteforce', 'parallel'] },
  { id: 'cewl',           name: 'CeWL',               category: ToolCategory.PASSWORD,         tier: ToolTier.TIER_2, tags: ['wordlist', 'scrape', 'custom'] },
  { id: 'crunch',         name: 'Crunch',              category: ToolCategory.PASSWORD,         tier: ToolTier.TIER_2, tags: ['wordlist', 'generate', 'pattern'] },

  // ── Exploitation Frameworks ──
  { id: 'metasploit',     name: 'Metasploit',          category: ToolCategory.EXPLOIT_FRAMEWORK, tier: ToolTier.TIER_1, tags: ['framework', 'exploit', 'payload'] },
  { id: 'searchsploit',   name: 'SearchSploit',        category: ToolCategory.EXPLOIT_FRAMEWORK, tier: ToolTier.TIER_2, tags: ['exploit-db', 'search', 'offline'] },
  { id: 'nuclei',         name: 'Nuclei',              category: ToolCategory.EXPLOIT_FRAMEWORK, tier: ToolTier.TIER_2, tags: ['template', 'scanner', 'cve'] },
  { id: 'pwntools',       name: 'pwntools',            category: ToolCategory.EXPLOIT_FRAMEWORK, tier: ToolTier.TIER_2, tags: ['python', 'binary', 'pwn'] },

  // ── Binary / Reversing ──
  { id: 'gdb-pwndbg',     name: 'GDB + pwndbg',       category: ToolCategory.BINARY_REVERSE,   tier: ToolTier.TIER_2, tags: ['debugger', 'binary', 'memory'] },
  { id: 'ghidra',         name: 'Ghidra',              category: ToolCategory.BINARY_REVERSE,   tier: ToolTier.TIER_2, tags: ['decompiler', 'reverse', 'nsa'] },
  { id: 'radare2',        name: 'Radare2 / rizin',     category: ToolCategory.BINARY_REVERSE,   tier: ToolTier.TIER_2, tags: ['disasm', 'binary', 'cli'] },
  { id: 'binwalk',        name: 'Binwalk',             category: ToolCategory.BINARY_REVERSE,   tier: ToolTier.TIER_2, tags: ['firmware', 'extract', 'forensics'] },
  { id: 'strings-file-exiftool', name: 'strings / file / exiftool', category: ToolCategory.BINARY_REVERSE, tier: ToolTier.TIER_2, tags: ['triage', 'metadata', 'quick'] },

  // ── Tunneling & Pivoting ──
  { id: 'chisel',         name: 'Chisel',              category: ToolCategory.TUNNEL_PIVOT,     tier: ToolTier.TIER_1, tags: ['tunnel', 'socks', 'port-forward'] },
  { id: 'ligolo-ng',      name: 'Ligolo-ng',           category: ToolCategory.TUNNEL_PIVOT,     tier: ToolTier.TIER_1, tags: ['tunnel', 'tun', 'agent'] },
  { id: 'proxychains',    name: 'Proxychains',         category: ToolCategory.TUNNEL_PIVOT,     tier: ToolTier.TIER_2, tags: ['proxy', 'socks', 'chain'] },
  { id: 'sshuttle',       name: 'sshuttle',            category: ToolCategory.TUNNEL_PIVOT,     tier: ToolTier.TIER_2, tags: ['vpn', 'ssh', 'transparent'] },
  { id: 'ssh-tunneling',  name: 'SSH Tunneling',       category: ToolCategory.TUNNEL_PIVOT,     tier: ToolTier.TIER_2, tags: ['local', 'remote', 'dynamic'] },
];

// ── Lazy-load cache ──
const _toolCache = new Map();

/**
 * Get full tool data by ID (lazy-loaded)
 * @param {string} toolId
 * @returns {Promise<object|null>}
 */
export async function getToolData(toolId) {
  if (_toolCache.has(toolId)) return _toolCache.get(toolId);

  try {
    const module = await import(/* @vite-ignore */ `./${toolId}.js`);
    const data = module.default || module.toolData;
    _toolCache.set(toolId, data);
    return data;
  } catch (e) {
    console.warn(`[NullPath] Tool module not found: ${toolId}`, e);
    return null;
  }
}

/**
 * Get tool index entry (metadata only, sync)
 */
export function getToolMeta(toolId) {
  return toolIndex.find(t => t.id === toolId) || null;
}

/**
 * Get all tools in a category
 */
export function getToolsByCategory(category) {
  return toolIndex.filter(t => t.category === category);
}

/**
 * Get Tier 1 tools (priority content)
 */
export function getTier1Tools() {
  return toolIndex.filter(t => t.tier === ToolTier.TIER_1);
}

/**
 * Search tool index by name or tags
 */
export function searchTools(query) {
  const q = query.toLowerCase();
  return toolIndex.filter(t =>
    t.name.toLowerCase().includes(q) ||
    t.id.includes(q) ||
    t.tags.some(tag => tag.includes(q))
  );
}
