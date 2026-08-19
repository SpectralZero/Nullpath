// ============================================================
// Master Ingester — GTFOBins + PayloadsAllTheThings + Online Tools
// Parses both repos and generates Base64-encoded command modules
// ============================================================

const fs = require('fs');
const path = require('path');

const GTFO_DIR = path.join(__dirname, 'gtfobins-source', '_gtfobins');
const PATT_DIR = path.join(__dirname, 'payloads-source');
const OUT_DIR = path.join(__dirname, 'src', 'data', 'commands');

// ============ GTFOBins Parser ============
function parseGTFOBins() {
  const entries = {};
  const files = fs.readdirSync(GTFO_DIR);
  
  for (const file of files) {
    const filePath = path.join(GTFO_DIR, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) continue;
    
    const content = fs.readFileSync(filePath, 'utf-8').replace(/\r\n/g, '\n');
    const binary = file; // filename IS the binary name
    
    // Parse YAML-like structure manually (avoid yaml dependency)
    const functions = {};
    let currentFunc = null;
    let currentCode = [];
    let inCode = false;
    let currentComment = '';
    
    for (const line of content.split('\n')) {
      // Function name (2-space indent)
      const funcMatch = line.match(/^  (\w[\w-]+):$/);
      if (funcMatch && !inCode) {
        // Save previous
        if (currentFunc && currentCode.length > 0) {
          if (!functions[currentFunc]) functions[currentFunc] = [];
          functions[currentFunc].push({ code: currentCode.join('\n'), comment: currentComment });
        }
        currentFunc = funcMatch[1];
        currentCode = [];
        currentComment = '';
        continue;
      }
      
      // Code block start
      if (line.match(/^\s+- code: \|-$/)) {
        if (currentFunc && currentCode.length > 0) {
          if (!functions[currentFunc]) functions[currentFunc] = [];
          functions[currentFunc].push({ code: currentCode.join('\n'), comment: currentComment });
        }
        currentCode = [];
        currentComment = '';
        inCode = true;
        continue;
      }
      
      // Comment
      const commentMatch = line.match(/^\s+comment: \|-$/);
      if (commentMatch) {
        inCode = false;
        continue;
      }
      
      // Contexts/other metadata - end of code block
      if (line.match(/^\s+(contexts|sender|receiver):/) && inCode) {
        inCode = false;
        continue;
      }
      
      if (inCode && line.match(/^\s{6,}/)) {
        currentCode.push(line.trim());
      }
    }
    
    // Save last
    if (currentFunc && currentCode.length > 0) {
      if (!functions[currentFunc]) functions[currentFunc] = [];
      functions[currentFunc].push({ code: currentCode.join('\n'), comment: currentComment });
    }
    
    if (Object.keys(functions).length > 0) {
      entries[binary] = functions;
    }
  }
  
  return entries;
}

// ============ PayloadsAllTheThings Parser ============
function parsePATT() {
  const entries = {};
  
  const topDirs = fs.readdirSync(PATT_DIR, { withFileTypes: true })
    .filter(d => d.isDirectory() && !d.name.startsWith('.') && !d.name.startsWith('_'));
  
  for (const dir of topDirs) {
    const dirPath = path.join(PATT_DIR, dir.name);
    const mdFiles = findMdFiles(dirPath);
    
    const blocks = [];
    for (const mdFile of mdFiles) {
      try {
        let content = fs.readFileSync(mdFile, 'utf-8').replace(/\r\n/g, '\n');
        const fileBlocks = extractCodeBlocks(content, mdFile);
        blocks.push(...fileBlocks);
      } catch(e) {}
    }
    
    if (blocks.length > 0) {
      entries[dir.name] = blocks;
    }
  }
  
  return entries;
}

function findMdFiles(dir) {
  const results = [];
  try {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    for (const item of items) {
      const full = path.join(dir, item.name);
      if (item.isDirectory()) results.push(...findMdFiles(full));
      else if (item.name.endsWith('.md')) results.push(full);
    }
  } catch(e) {}
  return results;
}

function extractCodeBlocks(content, filePath) {
  const blocks = [];
  const regex = /^```(\w*)\n([\s\S]*?)^```/gm;
  let match;
  
  while ((match = regex.exec(content)) !== null) {
    const lang = (match[1] || '').toLowerCase();
    const code = match[2].trim();
    if (code.length < 3 || code.length > 2000) continue;
    
    const beforeBlock = content.substring(0, match.index);
    const headings = beforeBlock.match(/^#{1,4}\s+(.+)$/gm);
    const heading = headings ? headings[headings.length - 1].replace(/^#+\s+/, '').trim() : '';
    
    const lines = beforeBlock.split('\n').filter(l => l.trim());
    let desc = '';
    for (let i = lines.length - 1; i >= 0; i--) {
      const l = lines[i].trim();
      if (l && !l.startsWith('#') && !l.startsWith('```') && !l.startsWith('|')) {
        desc = l.replace(/[*_`\[\]]/g, '').substring(0, 150);
        break;
      }
    }
    
    blocks.push({ code, heading, desc, lang, file: path.basename(filePath, '.md') });
  }
  
  return blocks;
}

// ============ GTFOBins -> Command Format ============
function convertGTFO(gtfoData) {
  const result = {};
  
  // Map GTFOBins function names to pentest stages
  const stageMap = {
    'shell': 'exploitation', 'reverse-shell': 'exploitation',
    'bind-shell': 'exploitation', 'non-interactive-reverse-shell': 'exploitation',
    'non-interactive-bind-shell': 'exploitation',
    'sudo': 'exploitation', 'suid': 'exploitation',
    'limited-suid': 'exploitation', 'capabilities': 'exploitation',
    'file-read': 'enumeration', 'file-write': 'exploitation',
    'file-download': 'exploitation', 'download': 'exploitation',
    'upload': 'exploitation', 'library-load': 'exploitation',
    'command': 'exploitation',
  };
  
  for (const [binary, functions] of Object.entries(gtfoData)) {
    const stages = {};
    
    for (const [func, variants] of Object.entries(functions)) {
      const stage = stageMap[func] || 'exploitation';
      if (!stages[stage]) stages[stage] = [];
      
      for (const variant of variants) {
        stages[stage].push({
          n: binary + ' — ' + func,
          c: variant.code,
          d: 'GTFOBins ' + func + ' via ' + binary,
        });
      }
    }
    
    if (Object.keys(stages).length > 0) {
      result['gtfo::' + binary] = stages;
    }
  }
  
  return result;
}

// ============ PATT -> Command Format ============
function convertPATT(pattData) {
  const result = {};
  
  const dirMap = {
    'SQL Injection': 'sqli', 'XSS Injection': 'xss',
    'Server Side Request Forgery': 'ssrf',
    'Server Side Template Injection': 'ssti',
    'XXE Injection': 'xxe', 'File Inclusion': 'lfi-rfi',
    'Insecure Deserialization': 'deserialization',
    'Command Injection': 'command-injection',
    'Cross-Site Request Forgery': 'csrf',
    'Request Smuggling': 'request-smuggling',
    'CORS Misconfiguration': 'cors-bypass',
    'Insecure Direct Object References': 'idor',
    'JSON Web Token': 'jwt', 'NoSQL Injection': 'nosql-injection',
    'LDAP Injection': 'ldap-injection', 'XPATH Injection': 'xpath-injection',
    'Upload Insecure Files': 'file-upload',
    'Open Redirect': 'open-redirect', 'Race Condition': 'race-condition',
    'Clickjacking': 'clickjacking', 'CRLF Injection': 'crlf-injection',
    'SAML Injection': 'saml', 'Web Sockets': 'websocket',
    'OAuth Misconfiguration': 'oauth-attacks',
    'Account Takeover': 'account-takeover',
    'Prototype Pollution': 'prototype-pollution',
    'GraphQL Injection': 'graphql',
    'Directory Traversal': 'path-traversal',
    'XSLT Injection': 'xslt-injection', 'XS-Leak': 'xs-search',
    'CSS Injection': 'css-injection', 'CSV Injection': 'csv-injection',
    'LaTeX Injection': 'latex-injection',
    'DNS Rebinding': 'dns-rebinding',
    'DOM Clobbering': 'dom-clobbering',
    'Mass Assignment': 'mass-assignment',
    'Prompt Injection': 'prompt-injection',
    'Type Juggling': 'type-juggling',
    'Server Side Include Injection': 'ssi-injection',
    'Regular Expression': 'redos',
    'Headless Browser': 'headless-browser',
    'HTTP Parameter Pollution': 'parameter-pollution',
    'Web Cache Deception': 'cache-poisoning',
    'Insecure Randomness': 'insecure-randomness',
    'Java RMI': 'java-rmi',
    'Hidden Parameters': 'hidden-params',
    'Reverse Proxy Misconfigurations': 'reverse-proxy',
    'Denial of Service': 'dos',
    'Dependency Confusion': 'dependency-confusion',
    'API Key Leaks': 'api-key-leaks',
    'Zip Slip': 'zip-slip',
    'Methodology and Resources': 'patt-methodology',
    'CVE Exploits': 'cve-exploits',
  };
  
  for (const [dirName, blocks] of Object.entries(pattData)) {
    const techId = dirMap[dirName] || dirName.toLowerCase().replace(/\s+/g, '-');
    const stages = {};
    
    for (const block of blocks) {
      const text = (block.heading + ' ' + block.desc + ' ' + block.code).toLowerCase();
      let stage = 'exploitation';
      if (text.match(/detect|enum|discover|find|list|check|test|identify/)) stage = 'enumeration';
      if (text.match(/bypass|exploit|rce|command|reverse|inject|payload|dump|extract/)) stage = 'exploitation';
      
      if (!stages[stage]) stages[stage] = [];
      
      let name = block.heading || block.code.split('\n')[0].substring(0, 50);
      name = name.substring(0, 60);
      
      stages[stage].push({
        n: name,
        c: block.code.split('\n').map(l => l.replace(/^\$\s+/, '')).join('\n').trim(),
        d: block.desc || block.heading || '',
      });
    }
    
    if (Object.keys(stages).length > 0) {
      result['patt::' + techId] = stages;
    }
  }
  
  return result;
}

// ============ Online Tools & Resources ============
function getOnlineTools() {
  return {
    'tools::reverse-shells': {
      resources: [
        { n: 'RevShells Generator', c: 'https://www.revshells.com/', d: 'Interactive reverse shell generator — all languages/encodings', type: 'generator' },
        { n: 'Reverse Shell Cheat Sheet', c: 'https://pentestmonkey.net/cheat-sheet/shells/reverse-shell-cheat-sheet', d: 'Classic reverse shell cheat sheet', type: 'cheatsheet' },
        { n: 'Shell Generator (0xffsec)', c: 'https://0xffsec.com/handbook/shells/', d: 'Shell command reference', type: 'reference' },
      ]
    },
    'tools::sqli': {
      resources: [
        { n: 'SQLi Cheat Sheet (PortSwigger)', c: 'https://portswigger.net/web-security/sql-injection/cheat-sheet', d: 'PortSwigger SQL injection cheat sheet', type: 'cheatsheet' },
        { n: 'SQL Injection Wiki', c: 'https://sqlwiki.netspi.com/', d: 'NetSPI SQL injection wiki — all DBMS', type: 'reference' },
        { n: 'PayloadsAllTheThings SQLi', c: 'https://swisskyrepo.github.io/PayloadsAllTheThings/SQL%20Injection/', d: 'PayloadsAllTheThings SQL injection', type: 'payloads' },
      ]
    },
    'tools::xss': {
      resources: [
        { n: 'XSS Payloads (PortSwigger)', c: 'https://portswigger.net/web-security/cross-site-scripting/cheat-sheet', d: 'PortSwigger XSS cheat sheet with event handlers', type: 'cheatsheet' },
        { n: 'XSS Hunter', c: 'https://xsshunter.trufflesecurity.com/', d: 'Blind XSS payload hosting and callback', type: 'tool' },
        { n: 'HTML5 Security Cheatsheet', c: 'https://html5sec.org/', d: 'HTML5 XSS attack vectors by browser', type: 'reference' },
      ]
    },
    'tools::ssrf': {
      resources: [
        { n: 'SSRF Testing (Burp Collaborator)', c: 'https://portswigger.net/burp/documentation/collaborator', d: 'Burp Collaborator for OAST/SSRF testing', type: 'tool' },
        { n: 'Webhook.site', c: 'https://webhook.site/', d: 'Free webhook endpoint for SSRF/callback testing', type: 'tool' },
        { n: 'Interact.sh', c: 'https://app.interactsh.com/', d: 'Open-source OOB interaction server', type: 'tool' },
      ]
    },
    'tools::hash-cracking': {
      resources: [
        { n: 'CrackStation', c: 'https://crackstation.net/', d: 'Free online hash lookup (MD5, SHA1, SHA256, etc.)', type: 'tool' },
        { n: 'Hashes.com', c: 'https://hashes.com/en/decrypt/hash', d: 'Online hash cracker with large rainbow tables', type: 'tool' },
        { n: 'Hashcat Example Hashes', c: 'https://hashcat.net/wiki/doku.php?id=example_hashes', d: 'Hashcat mode reference — identify hash types', type: 'reference' },
        { n: 'Hash Identifier', c: 'https://www.tunnelsup.com/hash-analyzer/', d: 'Online hash type identifier', type: 'tool' },
        { n: 'CMD5', c: 'https://cmd5.org/', d: 'MD5/SHA hash reverse lookup', type: 'tool' },
      ]
    },
    'tools::encoding': {
      resources: [
        { n: 'CyberChef', c: 'https://gchq.github.io/CyberChef/', d: 'Swiss-army knife for encoding/decoding/crypto operations', type: 'tool' },
        { n: 'Base64 Decode/Encode', c: 'https://www.base64decode.org/', d: 'Base64 encoder/decoder', type: 'tool' },
        { n: 'URL Decoder', c: 'https://www.urldecoder.org/', d: 'URL encode/decode tool', type: 'tool' },
        { n: 'JWT.io', c: 'https://jwt.io/', d: 'JWT token decoder and debugger', type: 'tool' },
      ]
    },
    'tools::recon': {
      resources: [
        { n: 'Shodan', c: 'https://www.shodan.io/', d: 'Internet-wide device and service search engine', type: 'tool' },
        { n: 'Censys', c: 'https://search.censys.io/', d: 'Internet asset discovery and monitoring', type: 'tool' },
        { n: 'crt.sh', c: 'https://crt.sh/', d: 'Certificate Transparency log search — subdomain enum', type: 'tool' },
        { n: 'SecurityTrails', c: 'https://securitytrails.com/', d: 'DNS/historical domain data', type: 'tool' },
        { n: 'VirusTotal', c: 'https://www.virustotal.com/', d: 'File/URL/domain reputation and analysis', type: 'tool' },
        { n: 'DNSDumpster', c: 'https://dnsdumpster.com/', d: 'DNS recon and research tool', type: 'tool' },
        { n: 'Wayback Machine', c: 'https://web.archive.org/', d: 'Historical website snapshots — find old endpoints', type: 'tool' },
        { n: 'Hunter.io', c: 'https://hunter.io/', d: 'Email address finder for OSINT', type: 'tool' },
      ]
    },
    'tools::active-directory': {
      resources: [
        { n: 'AD Attack Cheat Sheet (ired.team)', c: 'https://www.ired.team/offensive-security-experiments/active-directory-kerberos-abuse', d: 'Comprehensive AD attack methodology', type: 'reference' },
        { n: 'AD Security', c: 'https://adsecurity.org/', d: 'Active Directory security research by Sean Metcalf', type: 'reference' },
        { n: 'WADComs', c: 'https://wadcoms.github.io/', d: 'Interactive Windows/AD command cheat sheet', type: 'cheatsheet' },
        { n: 'LOLBAS', c: 'https://lolbas-project.github.io/', d: 'Living Off The Land Binaries and Scripts (Windows)', type: 'reference' },
        { n: 'The Hacker Recipes', c: 'https://www.thehacker.recipes/ad/', d: 'AD pentesting recipes and methodologies', type: 'reference' },
      ]
    },
    'tools::linux-privesc': {
      resources: [
        { n: 'GTFOBins', c: 'https://gtfobins.github.io/', d: 'Unix binaries for privilege escalation', type: 'reference' },
        { n: 'LinPEAS', c: 'https://github.com/carlospolop/PEASS-ng/tree/master/linPEAS', d: 'Linux Privilege Escalation Awesome Script', type: 'tool' },
        { n: 'Linux Exploit Suggester', c: 'https://github.com/mzet-/linux-exploit-suggester', d: 'Suggests kernel exploits based on version', type: 'tool' },
        { n: 'PayloadsAllTheThings Linux Privesc', c: 'https://swisskyrepo.github.io/InternalAllTheThings/redteam/escalation/linux-privilege-escalation/', d: 'Linux privesc cheat sheet', type: 'cheatsheet' },
      ]
    },
    'tools::windows-privesc': {
      resources: [
        { n: 'LOLBAS', c: 'https://lolbas-project.github.io/', d: 'Living Off The Land Binaries (Windows)', type: 'reference' },
        { n: 'WinPEAS', c: 'https://github.com/carlospolop/PEASS-ng/tree/master/winPEAS', d: 'Windows Privilege Escalation Awesome Script', type: 'tool' },
        { n: 'PowerSploit', c: 'https://github.com/PowerShellMafia/PowerSploit', d: 'PowerShell post-exploitation framework', type: 'tool' },
        { n: 'Windows Exploit Suggester', c: 'https://github.com/AonCyberLabs/Windows-Exploit-Suggester', d: 'Suggests Windows exploits from systeminfo', type: 'tool' },
        { n: 'FuzzySecurity Windows Privesc', c: 'https://fuzzysecurity.com/tutorials/16.html', d: 'Classic Windows privilege escalation guide', type: 'reference' },
      ]
    },
    'tools::web-scanning': {
      resources: [
        { n: 'Burp Suite', c: 'https://portswigger.net/burp', d: 'Industry-standard web application security testing', type: 'tool' },
        { n: 'OWASP ZAP', c: 'https://www.zaproxy.org/', d: 'Free/open-source web app security scanner', type: 'tool' },
        { n: 'Nuclei Templates', c: 'https://github.com/projectdiscovery/nuclei-templates', d: 'Community-powered vulnerability scanning templates', type: 'tool' },
        { n: 'SecLists', c: 'https://github.com/danielmiessler/SecLists', d: 'Wordlists for fuzzing, enumeration, and brute-forcing', type: 'tool' },
        { n: 'FoxyProxy', c: 'https://getfoxyproxy.org/', d: 'Browser proxy switcher (Burp integration)', type: 'tool' },
      ]
    },
    'tools::exploits': {
      resources: [
        { n: 'Exploit-DB', c: 'https://www.exploit-db.com/', d: 'Public exploit database by OffSec', type: 'reference' },
        { n: 'CVE Details', c: 'https://www.cvedetails.com/', d: 'CVE vulnerability database with CVSS scores', type: 'reference' },
        { n: 'NVD (NIST)', c: 'https://nvd.nist.gov/', d: 'National Vulnerability Database', type: 'reference' },
        { n: 'Packet Storm', c: 'https://packetstormsecurity.com/', d: 'Security tools, exploits, and advisories', type: 'reference' },
        { n: 'Rapid7 Vulnerability DB', c: 'https://www.rapid7.com/db/', d: 'Vulnerability and Metasploit module database', type: 'reference' },
      ]
    },
    'tools::phishing': {
      resources: [
        { n: 'GoPhish', c: 'https://getgophish.com/', d: 'Open-source phishing framework', type: 'tool' },
        { n: 'Evilginx2', c: 'https://github.com/kgretzky/evilginx2', d: 'MITM attack framework for phishing with 2FA bypass', type: 'tool' },
        { n: 'Have I Been Pwned', c: 'https://haveibeenpwned.com/', d: 'Credential breach search engine', type: 'tool' },
      ]
    },
    'tools::network': {
      resources: [
        { n: 'Wireshark', c: 'https://www.wireshark.org/', d: 'Network protocol analyzer', type: 'tool' },
        { n: 'PacketTotal', c: 'https://packettotal.com/', d: 'Online PCAP analysis', type: 'tool' },
        { n: 'Nmap Online', c: 'https://hackertarget.com/nmap-online-port-scanner/', d: 'Online Nmap port scanner', type: 'tool' },
        { n: 'Netcraft', c: 'https://www.netcraft.com/', d: 'Web server fingerprinting and analysis', type: 'tool' },
      ]
    },
    'tools::file-transfer': {
      resources: [
        { n: 'Transfer.sh', c: 'https://transfer.sh/', d: 'Easy file sharing from command line', type: 'tool' },
        { n: 'File.io', c: 'https://www.file.io/', d: 'Temporary file hosting (self-destructing)', type: 'tool' },
      ]
    },
    'tools::mobile': {
      resources: [
        { n: 'MobSF', c: 'https://mobsf.github.io/Mobile-Security-Framework-MobSF/', d: 'Mobile Security Framework — automated analysis', type: 'tool' },
        { n: 'JADX', c: 'https://github.com/skylot/jadx', d: 'Android APK decompiler', type: 'tool' },
        { n: 'Frida', c: 'https://frida.re/', d: 'Dynamic instrumentation toolkit for mobile apps', type: 'tool' },
        { n: 'Objection', c: 'https://github.com/sensepost/objection', d: 'Runtime mobile exploration toolkit', type: 'tool' },
      ]
    },
    'tools::cloud': {
      resources: [
        { n: 'ScoutSuite', c: 'https://github.com/nccgroup/ScoutSuite', d: 'Multi-cloud security auditing tool', type: 'tool' },
        { n: 'Prowler', c: 'https://github.com/prowler-cloud/prowler', d: 'AWS/Azure/GCP security assessment', type: 'tool' },
        { n: 'CloudFox', c: 'https://github.com/BishopFox/cloudfox', d: 'Cloud penetration testing tool', type: 'tool' },
        { n: 'HackTricks Cloud', c: 'https://cloud.hacktricks.xyz/', d: 'Cloud pentesting methodology (AWS/Azure/GCP/K8s)', type: 'reference' },
      ]
    },
    'tools::osint': {
      resources: [
        { n: 'OSINT Framework', c: 'https://osintframework.com/', d: 'Collection of OSINT tools organized by category', type: 'reference' },
        { n: 'theHarvester', c: 'https://github.com/laramies/theHarvester', d: 'Email, subdomain, and name harvesting tool', type: 'tool' },
        { n: 'SpiderFoot', c: 'https://www.spiderfoot.net/', d: 'OSINT automation platform', type: 'tool' },
        { n: 'OSINT.sh', c: 'https://osint.sh/', d: 'Suite of online OSINT tools', type: 'tool' },
        { n: 'Sherlock', c: 'https://github.com/sherlock-project/sherlock', d: 'Hunt down social media accounts by username', type: 'tool' },
      ]
    },
    'tools::wordlists': {
      resources: [
        { n: 'SecLists', c: 'https://github.com/danielmiessler/SecLists', d: 'The ultimate wordlist collection', type: 'tool' },
        { n: 'CeWL', c: 'https://github.com/digininja/CeWL', d: 'Custom wordlist generator from target website', type: 'tool' },
        { n: 'Weakpass', c: 'https://weakpass.com/', d: 'Large password wordlist collection', type: 'tool' },
        { n: 'Assetnote Wordlists', c: 'https://wordlists.assetnote.io/', d: 'Contextual wordlists for web fuzzing', type: 'tool' },
      ]
    },
  };
}

// ============ Main ============
console.log('=== Parsing GTFOBins ===');
const gtfo = parseGTFOBins();
const gtfoConverted = convertGTFO(gtfo);
let gtfoCount = 0;
for (const svc of Object.values(gtfoConverted)) for (const s of Object.values(svc)) gtfoCount += s.length;
console.log('GTFOBins: ' + Object.keys(gtfo).length + ' binaries, ' + gtfoCount + ' commands');

console.log('\n=== Parsing PayloadsAllTheThings ===');
const patt = parsePATT();
const pattConverted = convertPATT(patt);
let pattCount = 0;
for (const svc of Object.values(pattConverted)) for (const s of Object.values(svc)) pattCount += s.length;
console.log('PATT: ' + Object.keys(patt).length + ' categories, ' + pattCount + ' commands');

console.log('\n=== Online Tools ===');
const tools = getOnlineTools();
let toolCount = 0;
for (const t of Object.values(tools)) if (t.resources) toolCount += t.resources.length;
console.log('Online tools: ' + Object.keys(tools).length + ' categories, ' + toolCount + ' resources');

// Merge all
const allData = { ...gtfoConverted, ...pattConverted, ...tools };

// Base64 encode
const jsonStr = JSON.stringify(allData);
const b64 = Buffer.from(jsonStr).toString('base64');

let js = '// Auto-generated: GTFOBins + PayloadsAllTheThings + Online Tools\n';
js += '// GTFOBins: ' + Object.keys(gtfo).length + ' binaries | PATT: ' + Object.keys(patt).length + ' categories | Tools: ' + Object.keys(tools).length + ' categories\n\n';
js += 'const _d = "' + b64 + '";\n\n';
js += 'function _decode() {\n  try { return JSON.parse(atob(_d)); } catch(e) { return {}; }\n}\n\n';
js += 'export const gtfoPattData = _decode();\n';

const outPath = path.join(OUT_DIR, 'gtfo-patt-encoded.js');
fs.writeFileSync(outPath, js, 'utf-8');

const totalCmds = gtfoCount + pattCount + toolCount;
console.log('\nWrote: ' + outPath);
console.log('Size: ' + Math.round(js.length / 1024) + ' KB');
console.log('Total entries: ' + totalCmds);
