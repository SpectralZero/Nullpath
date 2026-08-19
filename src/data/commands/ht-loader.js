// ============================================================
// NullPath Command Library — HackTricks Loader
// Decodes Base64-encoded commands at runtime (AV-safe)
// 172 services, 3,365 commands from HackTricks
// ============================================================

import { htEncodedData } from './ht-encoded.js';

// Map HackTricks category::service keys to NullPath tech IDs
const SERVICE_MAP = {
  // Network
  'network::pentesting-ftp': 'ftp', 'network::pentesting-ssh': 'ssh',
  'network::pentesting-telnet': 'telnet', 'network::pentesting-smtp': 'smtp',
  'network::pentesting-dns': 'dns', 'network::pentesting-smb': 'smb',
  'network::pentesting-snmp': 'snmp', 'network::pentesting-ldap': 'ldap',
  'network::pentesting-mysql': 'mysql', 'network::pentesting-postgresql': 'postgresql',
  'network::pentesting-mssql-microsoft-sql-server': 'mssql',
  'network::6379-pentesting-redis': 'redis', 'network::27017-27018-mongodb': 'mongodb',
  'network::9200-pentesting-elasticsearch': 'elasticsearch',
  'network::5800-5801-5900-5901-pentesting-vnc': 'vnc',
  'network::3389-pentesting-rdp': 'rdp',
  'network::5985-5986-pentesting-winrm': 'winrm',
  'network::88tcp-udp-pentesting-kerberos': 'kerberos',
  'network::2375-pentesting-docker': 'docker',
  'network::5601-pentesting-kibana': 'kibana',
  'network::8089-pentesting-splunkd': 'splunk',
  'network::1883-pentesting-mqtt-mosquitto': 'mqtt',
  'network::15672-pentesting-rabbitmq-management': 'amqp-rabbitmq',
  'network::11211-pentesting-memcache': 'memcache',
  'network::5984-pentesting-couchdb': 'couchdb',
  'network::1521-1522-1529-pentesting-oracle-listener': 'oracle-tns',
  'network::1099-pentesting-java-rmi': 'java-rmi',
  'network::873-pentesting-rsync': 'rsync',
  'network::623-udp-tcp-ipmi': 'ipmi',
  'network::6000-pentesting-x11': 'x11',
  'network::8009-pentesting-apache-jserv-protocol-ajp': 'ajp',
  'network::3128-pentesting-squid': 'squid-proxy',
  'network::3632-pentesting-distcc': 'distcc',
  'network::135-pentesting-msrpc': 'msrpc',
  'network::137-138-139-pentesting-netbios': 'netbios',
  'network::110-995-pentesting-pop': 'pop3',
  'network::143-993-pentesting-imap': 'imap',
  'network::1414-pentesting-ibmmq': 'ibmmq',
  'network::pentesting-voip': 'voip',
  'network::pentesting-web': 'web-methodology',
  'network::50030-50060-50070-50075-50090-pentesting-hadoop': 'hadoop',
  // Windows
  'windows::active-directory-methodology': 'active-directory',
  'windows::windows-local-privilege-escalation': 'windows-privesc',
  'windows::lateral-movement': 'lateral-movement',
  'windows::basic-cmd-for-pentesters': 'windows-cmd',
  'windows::av-bypass': 'av-bypass',
  'windows::authentication-credentials-uac-and-efs': 'windows-auth',
  'windows::stealing-credentials': 'credential-theft',
  'windows::ntlm': 'ntlm',
  'windows::basic-powershell-for-pentesters': 'powershell-pentest',
  'windows::cobalt-strike': 'cobalt-strike',
  // Linux
  'linux::privilege-escalation': 'linux-privesc',
  'linux::bypass-bash-restrictions': 'bash-bypass',
  'linux::linux-environment-variables': 'linux-env',
  'linux::linux-post-exploitation': 'linux-postexploit',
  'linux::useful-linux-commands': 'linux-commands',
  'linux::freeipa-pentesting': 'freeipa',
  // Web vulns
  'web::sql-injection': 'sqli', 'web::xss-cross-site-scripting': 'xss',
  'web::ssrf-server-side-request-forgery': 'ssrf',
  'web::ssti-server-side-template-injection': 'ssti',
  'web::xxe-xee-xml-external-entity': 'xxe',
  'web::file-inclusion': 'lfi-rfi',
  'web::deserialization': 'deserialization',
  'web::command-injection': 'command-injection',
  'web::content-security-policy-csp-bypass': 'csp-bypass',
  'web::csrf-cross-site-request-forgery': 'csrf',
  'web::http-request-smuggling': 'request-smuggling',
  'web::cache-deception': 'cache-poisoning',
  'web::cors-misconfigurations-and-bypass': 'cors-bypass',
  'web::idor': 'idor', 'web::jwt-json-web-tokens': 'jwt',
  'web::nosql-injection': 'nosql-injection',
  'web::file-upload': 'file-upload',
  'web::open-redirect': 'open-redirect',
  'web::race-condition': 'race-condition',
  'web::clickjacking': 'clickjacking',
  'web::websocket-attacks': 'websocket',
  'web::saml-attacks': 'saml',
  'web::oauth-to-account-takeover': 'oauth-attacks',
  'web::domain-subdomain-takeover': 'subdomain-takeover',
  'web::account-takeover': 'account-takeover',
  'web::2fa-mfa-otp-bypass': 'mfa-bypass',
  'web::login-bypass': 'login-bypass',
  'web::proxy-waf-protections-bypass': 'waf-bypass',
  // Methodology
  'hacking::brute-force': 'brute-force',
  'hacking::tunneling-and-port-forwarding': 'tunneling',
  'hacking::reverse-shells': 'reverse-shells-ht',
  'hacking::exfiltration': 'exfiltration',
  'methodology::pentesting-network': 'network-pentesting',
  'methodology::pentesting-wifi': 'wifi-pentesting',
  'methodology::external-recon-methodology': 'external-recon',
  'methodology::phishing-methodology': 'phishing',
  'methodology::basic-forensic-methodology': 'forensics',
  // Mobile
  'mobile::android-app-pentesting': 'android',
  'mobile::ios-pentesting': 'ios',
};

// Decode and remap at module load
export const allHTCommands = {};

for (const [compositeKey, stages] of Object.entries(htEncodedData)) {
  const techId = SERVICE_MAP[compositeKey] || compositeKey.split('::').pop();

  if (!allHTCommands[techId]) allHTCommands[techId] = {};

  for (const [stage, cmds] of Object.entries(stages)) {
    if (!allHTCommands[techId][stage]) allHTCommands[techId][stage] = [];
    for (const cmd of cmds) {
      if (cmd.c && cmd.c.length < 1500) {
        allHTCommands[techId][stage].push({
          name: cmd.n || 'HackTricks',
          cmd: cmd.c,
          desc: cmd.d || '',
          source: 'hacktricks',
        });
      }
    }
  }
}

export function getHTCommandCount() {
  let c = 0;
  for (const t of Object.values(allHTCommands)) for (const s of Object.values(t)) c += s.length;
  return c;
}

export function getHTTechIds() { return Object.keys(allHTCommands); }
