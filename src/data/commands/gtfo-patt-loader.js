// ============================================================
// NullPath — GTFOBins + PayloadsAllTheThings + Online Tools Loader
// Decodes and maps to NullPath tech IDs
// ============================================================

import { gtfoPattData } from './gtfo-patt-encoded.js';

// Map PATT keys to existing NullPath IDs (for dedup merging)
const PATT_MAP = {
  'patt::sqli': 'sqli', 'patt::xss': 'xss', 'patt::ssrf': 'ssrf',
  'patt::ssti': 'ssti', 'patt::xxe': 'xxe', 'patt::lfi-rfi': 'lfi-rfi',
  'patt::deserialization': 'deserialization', 'patt::command-injection': 'command-injection',
  'patt::csrf': 'csrf', 'patt::request-smuggling': 'request-smuggling',
  'patt::cors-bypass': 'cors-bypass', 'patt::idor': 'idor', 'patt::jwt': 'jwt',
  'patt::nosql-injection': 'nosql-injection', 'patt::ldap-injection': 'ldap-injection',
  'patt::xpath-injection': 'xpath-injection', 'patt::file-upload': 'file-upload',
  'patt::open-redirect': 'open-redirect', 'patt::race-condition': 'race-condition',
  'patt::clickjacking': 'clickjacking', 'patt::crlf-injection': 'crlf-injection',
  'patt::saml': 'saml', 'patt::websocket': 'websocket',
  'patt::oauth-attacks': 'oauth-attacks', 'patt::account-takeover': 'account-takeover',
  'patt::mass-assignment': 'mass-assignment', 'patt::ssi-injection': 'ssi-injection',
  'patt::cache-poisoning': 'cache-poisoning', 'patt::java-rmi': 'java-rmi',
  'patt::parameter-pollution': 'parameter-pollution',
  'patt::dependency-confusion': 'dependency-confusion',
  'patt::xslt-injection': 'xslt-injection', 'patt::xs-search': 'xs-search',
  'patt::redos': 'redos', 'patt::path-traversal': 'path-traversal',
};

// Map tool categories to tech IDs they relate to
const TOOL_MAP = {
  'tools::reverse-shells': ['reverse-shells-ht', 'linux-privesc'],
  'tools::sqli': ['sqli', 'mysql', 'mssql', 'postgresql'],
  'tools::xss': ['xss'],
  'tools::ssrf': ['ssrf'],
  'tools::hash-cracking': ['brute-force'],
  'tools::encoding': ['web-methodology'],
  'tools::recon': ['external-recon', 'web-methodology'],
  'tools::active-directory': ['active-directory'],
  'tools::linux-privesc': ['linux-privesc', 'linux-sudo'],
  'tools::windows-privesc': ['windows-privesc'],
  'tools::web-scanning': ['web-methodology'],
  'tools::exploits': ['cve-exploits'],
  'tools::phishing': ['phishing'],
  'tools::network': ['network-pentesting'],
  'tools::file-transfer': ['exfiltration', 'tunneling'],
  'tools::mobile': ['android', 'ios'],
  'tools::cloud': ['cloud-pentesting'],
  'tools::osint': ['external-recon'],
  'tools::wordlists': ['brute-force'],
};

// Process and export
export const gtfoCommands = {};
export const pattCommands = {};
export const onlineTools = {};

for (const [key, data] of Object.entries(gtfoPattData)) {
  if (key.startsWith('gtfo::')) {
    // GTFOBins — all go under linux-privesc/linux-sudo
    const binary = key.replace('gtfo::', '');
    if (!gtfoCommands['linux-privesc']) gtfoCommands['linux-privesc'] = {};

    for (const [stage, cmds] of Object.entries(data)) {
      if (!gtfoCommands['linux-privesc'][stage]) gtfoCommands['linux-privesc'][stage] = [];
      for (const cmd of cmds) {
        gtfoCommands['linux-privesc'][stage].push({
          name: cmd.n || binary, cmd: cmd.c, desc: cmd.d || '', source: 'gtfobins',
        });
      }
    }
  } else if (key.startsWith('patt::')) {
    // PayloadsAllTheThings
    const techId = PATT_MAP[key] || key.replace('patt::', '');
    if (!pattCommands[techId]) pattCommands[techId] = {};

    for (const [stage, cmds] of Object.entries(data)) {
      if (!pattCommands[techId][stage]) pattCommands[techId][stage] = [];
      for (const cmd of cmds) {
        pattCommands[techId][stage].push({
          name: cmd.n || 'PATT', cmd: cmd.c, desc: cmd.d || '', source: 'payloadsallthethings',
        });
      }
    }
  } else if (key.startsWith('tools::')) {
    // Online tools/resources
    const category = key.replace('tools::', '');
    if (data.resources) {
      onlineTools[category] = data.resources.map(r => ({
        name: r.n, url: r.c, desc: r.d, type: r.type || 'tool',
      }));
    }
    // Also inject into related tech IDs as special "resource" entries
    const related = TOOL_MAP[key] || [];
    for (const techId of related) {
      if (!pattCommands[techId]) pattCommands[techId] = {};
      if (!pattCommands[techId].resources) pattCommands[techId].resources = [];
      for (const r of (data.resources || [])) {
        pattCommands[techId].resources.push({
          name: '🔗 ' + r.n, cmd: r.c, desc: r.d, source: 'online-tool',
          isResource: true, resourceType: r.type,
        });
      }
    }
  }
}

// Merge GTFOBins + PATT into single export
export const allGtfoPattCommands = {};
for (const source of [gtfoCommands, pattCommands]) {
  for (const [techId, stages] of Object.entries(source)) {
    if (!allGtfoPattCommands[techId]) allGtfoPattCommands[techId] = {};
    for (const [stage, cmds] of Object.entries(stages)) {
      if (!allGtfoPattCommands[techId][stage]) allGtfoPattCommands[techId][stage] = [];
      allGtfoPattCommands[techId][stage].push(...cmds);
    }
  }
}
