// ============================================================
// NullPath Command Library — Master Index
// Aggregates hand-crafted + HackTricks-ingested commands
// ============================================================

import { webCommands } from './web.js';
import { databaseCommands } from './databases.js';
import { networkCommands } from './network.js';
import { windowsCommands } from './windows.js';
import { cicdCommands, payloads } from './cicd.js';
import { networkExtendedCommands } from './network-extended.js';
import { allHTCommands, getHTCommandCount } from './ht-loader.js';
import { allGtfoPattCommands, onlineTools } from './gtfo-patt-loader.js';

// Hand-crafted commands (curated, high quality)
const curatedCommands = {
  ...webCommands,
  ...databaseCommands,
  ...networkCommands,
  ...windowsCommands,
  ...cicdCommands,
  ...networkExtendedCommands,
};

// Deep merge: curated commands first, then auto-ingested
// Curated commands are prioritized (appear first in each stage)
function deepMerge(curated, auto) {
  if (!auto || typeof auto !== 'object') return curated;
  const merged = { ...curated };
  
  for (const [techId, stages] of Object.entries(auto)) {
    if (!stages || typeof stages !== 'object') continue;
    if (!merged[techId]) {
      merged[techId] = stages;
    } else {
      for (const [stage, cmds] of Object.entries(stages)) {
        if (!Array.isArray(cmds)) continue;
        if (!merged[techId][stage]) {
          merged[techId][stage] = cmds;
        } else {
          const existingCmds = new Set(merged[techId][stage].map(c => c.cmd));
          const newCmds = cmds.filter(c => !existingCmds.has(c.cmd));
          merged[techId][stage] = [...merged[techId][stage], ...newCmds];
        }
      }
    }
  }
  
  return merged;
}

// Three-way merge: curated -> HackTricks -> GTFOBins/PATT/Tools
let allCommandsTemp;
try {
  const withHT = deepMerge(curatedCommands, allHTCommands);
  allCommandsTemp = deepMerge(withHT, allGtfoPattCommands);
} catch(e) {
  console.error('[NullPath] Command merge error:', e);
  allCommandsTemp = curatedCommands;
}
export const allCommands = allCommandsTemp;

// Export online tools for UI rendering
export { onlineTools };

// Re-export payloads separately
export { payloads };

// Stage display names
const stageLabels = {
  reconnaissance: 'Reconnaissance',
  enumeration: 'Enumeration',
  exploitation: 'Exploitation',
  configReview: 'Configuration Review',
  resources: 'Online Tools & Resources',
};

// Source display labels
const sourceLabels = {
  'hacktricks': { label: 'HackTricks', type: 'community', url: 'https://book.hacktricks.xyz' },
  'gtfobins': { label: 'GTFOBins', type: 'community', url: 'https://gtfobins.github.io' },
  'payloadsallthethings': { label: 'PayloadsAllTheThings', type: 'community', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings' },
  'owasp-wstg': { label: 'OWASP WSTG', type: 'primary', url: 'https://owasp.org/www-project-web-security-testing-guide/' },
  'nmap-docs': { label: 'Nmap Docs', type: 'official', url: 'https://nmap.org/book/' },
  'exploit-db': { label: 'Exploit-DB', type: 'community', url: 'https://www.exploit-db.com' },
  'tool-docs': { label: 'Tool Documentation', type: 'official', url: null },
  'cis-benchmarks': { label: 'CIS Benchmarks', type: 'authority', url: 'https://www.cisecurity.org/benchmarks' },
  'portswigger-docs': { label: 'PortSwigger', type: 'community', url: 'https://portswigger.net/web-security' },
  'gtfobins': { label: 'GTFOBins', type: 'community', url: 'https://gtfobins.github.io' },
  'payloadsallthethings': { label: 'PayloadsAllTheThings', type: 'community', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings' },
  'online-tool': { label: 'Online Tool', type: 'resource', url: null },
};

/**
 * Get commands for a technology by its ID
 */
export function getCommandsForTech(techId) {
  if (allCommands[techId]) return allCommands[techId];

  // Alias mapping
  const aliases = {
    'apache-httpd': 'apache-httpd', 'apache': 'apache-httpd', 'httpd': 'apache-httpd',
    'nginx': 'nginx', 'tomcat': 'tomcat', 'iis': 'iis', 'microsoft-iis': 'iis',
    'nodejs': 'nodejs-express', 'nodejs-express': 'nodejs-express', 'node': 'nodejs-express',
    'express': 'nodejs-express', 'wordpress': 'wordpress', 'wp': 'wordpress',
    'phpmyadmin': 'phpmyadmin', 'webmin': 'webmin',
    'mysql': 'mysql', 'mariadb': 'mysql', 'mysql-mariadb': 'mysql',
    'postgresql': 'postgresql', 'postgres': 'postgresql',
    'redis': 'redis', 'mongodb': 'mongodb', 'mongo': 'mongodb',
    'elasticsearch': 'elasticsearch', 'elastic': 'elasticsearch',
    'mssql': 'mssql', 'sql-server': 'mssql',
    'ssh': 'ssh', 'openssh': 'ssh', 'ssh-openssh': 'ssh',
    'ftp': 'ftp', 'vsftpd': 'ftp', 'ftp-vsftpd': 'ftp',
    'nfs': 'nfs', 'dns': 'dns', 'snmp': 'snmp', 'smtp': 'smtp',
    'ldap': 'ldap', 'ldap-openldap': 'ldap',
    'linux-sudo': 'linux-sudo', 'sudo-suid': 'linux-sudo',
    'linux-sudo-suid': 'linux-sudo', 'sudo': 'linux-sudo', 'suid': 'linux-sudo',
    'smb': 'smb', 'samba': 'smb', 'smb-samba': 'smb',
    'active-directory': 'active-directory', 'ad': 'active-directory',
    'rdp': 'rdp', 'vnc': 'vnc', 'kerberos': 'kerberos', 'telnet': 'telnet',
    'jenkins': 'jenkins', 'gitlab': 'gitlab', 'grafana': 'grafana',
    // Extended services
    'pop3': 'pop3', 'imap': 'imap', 'ntp': 'ntp', 'irc': 'irc',
    'msrpc': 'msrpc', 'netbios': 'netbios', 'ipmi': 'ipmi',
    'rsync': 'rsync', 'docker': 'docker', 'mqtt': 'mqtt',
    'winrm': 'winrm', 'x11': 'x11', 'ajp': 'ajp',
    'memcache': 'memcache', 'memcached': 'memcache',
    'couchdb': 'couchdb', 'cassandra': 'cassandra',
    'oracle': 'oracle-tns', 'oracle-tns': 'oracle-tns',
    'java-rmi': 'java-rmi', 'rmi': 'java-rmi',
    'distcc': 'distcc', 'tftp': 'tftp', 'finger': 'finger',
    'squid': 'squid-proxy', 'iscsi': 'iscsi',
    'hadoop': 'hadoop', 'splunk': 'splunk', 'kibana': 'kibana',
    'influxdb': 'influxdb', 'modbus': 'modbus',
    // HackTricks ingested
    'sqli': 'sqli', 'sql-injection': 'sqli',
    'xss': 'xss', 'ssrf': 'ssrf', 'ssti': 'ssti',
    'xxe': 'xxe', 'lfi': 'lfi-rfi', 'rfi': 'lfi-rfi', 'lfi-rfi': 'lfi-rfi',
    'deserialization': 'deserialization', 'csrf': 'csrf',
    'command-injection': 'command-injection',
    'jwt': 'jwt', 'nosql-injection': 'nosql-injection',
    'file-upload': 'file-upload', 'race-condition': 'race-condition',
    'clickjacking': 'clickjacking', 'open-redirect': 'open-redirect',
    'brute-force': 'brute-force', 'tunneling': 'tunneling',
    'exfiltration': 'exfiltration', 'android': 'android', 'ios': 'ios',
    'lateral-movement': 'lateral-movement', 'av-bypass': 'av-bypass',
    'credential-theft': 'credential-theft', 'ntlm': 'ntlm',
    'linux-privesc': 'linux-privesc', 'windows-privesc': 'windows-privesc',
  };

  const resolved = aliases[techId];
  if (resolved && allCommands[resolved]) return allCommands[resolved];

  return null;
}

export function getSourceInfo(sourceKey) {
  return sourceLabels[sourceKey] || { label: sourceKey, type: 'unknown', url: null };
}

export function getStageLabel(stageKey) {
  return stageLabels[stageKey] || stageKey;
}

export function getTotalCommandCount() {
  let count = 0;
  for (const tech of Object.values(allCommands)) {
    if (!tech || typeof tech !== 'object') continue;
    for (const stage of Object.values(tech)) {
      if (Array.isArray(stage)) count += stage.length;
    }
  }
  return count;
}

export function getCommandTechIds() {
  return Object.keys(allCommands);
}
