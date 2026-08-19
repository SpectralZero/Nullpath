// ============================================================
// Knowledge Categorizer — Maps every repo file to a NullPath tech ID
// Generates per-tech article lists for inline rendering
// ============================================================

const fs = require('fs');
const path = require('path');

// ── Master mapping: path patterns → NullPath tech IDs ──────
const PATH_MAP = [
  // ── PayloadsAllTheThings (exact folder names) ──
  { pattern: /payloads-source\/SQL Injection/i, techId: 'sqli' },
  { pattern: /payloads-source\/XSS Injection/i, techId: 'xss' },
  { pattern: /payloads-source\/Server Side Request Forgery/i, techId: 'ssrf' },
  { pattern: /payloads-source\/Server Side Template Injection/i, techId: 'ssti' },
  { pattern: /payloads-source\/XXE Injection/i, techId: 'xxe' },
  { pattern: /payloads-source\/File Inclusion/i, techId: 'lfi-rfi' },
  { pattern: /payloads-source\/Directory Traversal/i, techId: 'lfi-rfi' },
  { pattern: /payloads-source\/Client Side Path Traversal/i, techId: 'lfi-rfi' },
  { pattern: /payloads-source\/Insecure Deserialization/i, techId: 'deserialization' },
  { pattern: /payloads-source\/Command Injection/i, techId: 'command-injection' },
  { pattern: /payloads-source\/Cross-Site Request Forgery/i, techId: 'csrf' },
  { pattern: /payloads-source\/Request Smuggling/i, techId: 'request-smuggling' },
  { pattern: /payloads-source\/CORS Misconfiguration/i, techId: 'cors-bypass' },
  { pattern: /payloads-source\/Insecure Direct Object/i, techId: 'idor' },
  { pattern: /payloads-source\/JSON Web Token/i, techId: 'jwt' },
  { pattern: /payloads-source\/NoSQL Injection/i, techId: 'nosql-injection' },
  { pattern: /payloads-source\/LDAP Injection/i, techId: 'ldap-injection' },
  { pattern: /payloads-source\/XPATH Injection/i, techId: 'xpath-injection' },
  { pattern: /payloads-source\/Upload Insecure Files/i, techId: 'file-upload' },
  { pattern: /payloads-source\/Open Redirect/i, techId: 'open-redirect' },
  { pattern: /payloads-source\/Race Condition/i, techId: 'race-condition' },
  { pattern: /payloads-source\/Clickjacking/i, techId: 'clickjacking' },
  { pattern: /payloads-source\/CRLF Injection/i, techId: 'crlf-injection' },
  { pattern: /payloads-source\/SAML Injection/i, techId: 'saml' },
  { pattern: /payloads-source\/Web Sockets/i, techId: 'websocket' },
  { pattern: /payloads-source\/OAuth Misconfiguration/i, techId: 'oauth-attacks' },
  { pattern: /payloads-source\/Account Takeover/i, techId: 'account-takeover' },
  { pattern: /payloads-source\/Mass Assignment/i, techId: 'mass-assignment' },
  { pattern: /payloads-source\/Server Side Include/i, techId: 'ssi-injection' },
  { pattern: /payloads-source\/Web Cache/i, techId: 'cache-poisoning' },
  { pattern: /payloads-source\/Java RMI/i, techId: 'java-rmi' },
  { pattern: /payloads-source\/HTTP Parameter Pollution/i, techId: 'parameter-pollution' },
  { pattern: /payloads-source\/Dependency Confusion/i, techId: 'dependency-confusion' },
  { pattern: /payloads-source\/XSLT Injection/i, techId: 'xslt-injection' },
  { pattern: /payloads-source\/XS-Leak/i, techId: 'xs-search' },
  { pattern: /payloads-source\/Regular Expression/i, techId: 'redos' },
  { pattern: /payloads-source\/CSS Injection/i, techId: 'xss' },
  { pattern: /payloads-source\/CSV Injection/i, techId: 'command-injection' },
  { pattern: /payloads-source\/DOM Clobbering/i, techId: 'xss' },
  { pattern: /payloads-source\/Prototype Pollution/i, techId: 'xss' },
  { pattern: /payloads-source\/Prompt Injection/i, techId: 'command-injection' },
  { pattern: /payloads-source\/GraphQL Injection/i, techId: 'sqli' },
  { pattern: /payloads-source\/LaTeX Injection/i, techId: 'command-injection' },
  { pattern: /payloads-source\/Tabnabbing/i, techId: 'open-redirect' },
  { pattern: /payloads-source\/Type Juggling/i, techId: 'deserialization' },
  { pattern: /payloads-source\/Zip Slip/i, techId: 'file-upload' },
  { pattern: /payloads-source\/Reverse Proxy/i, techId: 'request-smuggling' },
  { pattern: /payloads-source\/ORM Leak/i, techId: 'sqli' },
  { pattern: /payloads-source\/Hidden Parameters/i, techId: 'web-methodology' },
  { pattern: /payloads-source\/Encoding Transformations/i, techId: 'web-methodology' },
  { pattern: /payloads-source\/External Variable/i, techId: 'command-injection' },
  { pattern: /payloads-source\/Insecure Randomness/i, techId: 'jwt' },
  { pattern: /payloads-source\/Insecure Source Code/i, techId: 'external-recon' },
  { pattern: /payloads-source\/Insecure Management/i, techId: 'web-methodology' },
  { pattern: /payloads-source\/Google Web Toolkit/i, techId: 'web-methodology' },
  { pattern: /payloads-source\/Headless Browser/i, techId: 'xss' },
  { pattern: /payloads-source\/Business Logic/i, techId: 'web-methodology' },
  { pattern: /payloads-source\/Brute Force/i, techId: 'brute-force' },
  { pattern: /payloads-source\/API Key Leaks/i, techId: 'external-recon' },
  { pattern: /payloads-source\/CVE Exploits/i, techId: 'cve-exploits' },
  { pattern: /payloads-source\/Denial of Service/i, techId: 'web-methodology' },
  { pattern: /payloads-source\/DNS Rebinding/i, techId: 'dns' },
  { pattern: /payloads-source\/Virtual Host/i, techId: 'web-methodology' },
  { pattern: /payloads-source\/Methodology/i, techId: 'web-methodology' },
  { pattern: /payloads-source\/_LEARNING/i, techId: '_general' },
  { pattern: /payloads-source\/_template/i, techId: '_skip' },
  { pattern: /payloads-source\/\.github/i, techId: '_skip' },
  
  // ── GTFOBins ──
  { pattern: /gtfobins-source\/_gtfobins\//i, techId: 'linux-privesc' },
  { pattern: /gtfobins-source/i, techId: '_general' },
  
  // ── HackTricks — Network Services ──
  { pattern: /hacktricks.*pentesting-ftp/i, techId: 'ftp' },
  { pattern: /hacktricks.*pentesting-ssh/i, techId: 'ssh' },
  { pattern: /hacktricks.*pentesting-telnet/i, techId: 'telnet' },
  { pattern: /hacktricks.*pentesting-smtp/i, techId: 'smtp' },
  { pattern: /hacktricks.*pentesting-dns/i, techId: 'dns' },
  { pattern: /hacktricks.*pentesting-smb/i, techId: 'smb' },
  { pattern: /hacktricks.*pentesting-snmp/i, techId: 'snmp' },
  { pattern: /hacktricks.*pentesting-ldap/i, techId: 'ldap' },
  { pattern: /hacktricks.*pentesting-mssql/i, techId: 'mssql' },
  { pattern: /hacktricks.*pentesting-mysql/i, techId: 'mysql' },
  { pattern: /hacktricks.*pentesting-postgresql/i, techId: 'postgresql' },
  { pattern: /hacktricks.*pentesting-redis/i, techId: 'redis' },
  { pattern: /hacktricks.*pentesting-mongodb/i, techId: 'mongodb' },
  { pattern: /hacktricks.*pentesting-elasticsearch/i, techId: 'elasticsearch' },
  { pattern: /hacktricks.*pentesting-couchdb/i, techId: 'couchdb' },
  { pattern: /hacktricks.*pentesting-cassandra/i, techId: 'cassandra' },
  { pattern: /hacktricks.*pentesting-oracle/i, techId: 'oracle-tns' },
  { pattern: /hacktricks.*pentesting-nfs/i, techId: 'nfs' },
  { pattern: /hacktricks.*pentesting-kerberos/i, techId: 'kerberos' },
  { pattern: /hacktricks.*memcache/i, techId: 'memcache' },
  { pattern: /hacktricks.*pentesting-voip/i, techId: 'voip' },
  { pattern: /hacktricks.*pentesting-irc/i, techId: 'irc' },
  { pattern: /hacktricks.*pentesting-ntp/i, techId: 'ntp' },
  { pattern: /hacktricks.*pentesting-pop/i, techId: 'pop3' },
  { pattern: /hacktricks.*pentesting-imap/i, techId: 'imap' },
  { pattern: /hacktricks.*pentesting-rsync/i, techId: 'rsync' },
  { pattern: /hacktricks.*pentesting-docker/i, techId: 'docker' },
  { pattern: /hacktricks.*pentesting-mqtt/i, techId: 'mqtt' },
  { pattern: /hacktricks.*winrm/i, techId: 'winrm' },
  { pattern: /hacktricks.*pentesting-rdp/i, techId: 'rdp' },
  { pattern: /hacktricks.*pentesting-vnc/i, techId: 'vnc' },
  { pattern: /hacktricks.*pentesting-ipmi/i, techId: 'ipmi' },
  { pattern: /hacktricks.*msrpc/i, techId: 'msrpc' },
  { pattern: /hacktricks.*netbios/i, techId: 'netbios' },
  { pattern: /hacktricks.*pentesting-finger/i, techId: 'finger' },
  { pattern: /hacktricks.*tftp/i, techId: 'tftp' },
  { pattern: /hacktricks.*iscsi/i, techId: 'iscsi' },
  { pattern: /hacktricks.*distcc/i, techId: 'distcc' },
  { pattern: /hacktricks.*pentesting-jmx/i, techId: 'java-rmi' },
  { pattern: /hacktricks.*pentesting-rmi/i, techId: 'java-rmi' },
  { pattern: /hacktricks.*hadoop/i, techId: 'hadoop' },
  { pattern: /hacktricks.*splunk/i, techId: 'splunk' },
  { pattern: /hacktricks.*modbus/i, techId: 'modbus' },
  
  // ── HackTricks — Web ──
  { pattern: /hacktricks.*sql-injection/i, techId: 'sqli' },
  { pattern: /hacktricks.*xss-cross-site/i, techId: 'xss' },
  { pattern: /hacktricks.*ssrf-server-side-request/i, techId: 'ssrf' },
  { pattern: /hacktricks.*ssti-server-side-template/i, techId: 'ssti' },
  { pattern: /hacktricks.*xxe/i, techId: 'xxe' },
  { pattern: /hacktricks.*file-inclusion/i, techId: 'lfi-rfi' },
  { pattern: /hacktricks.*deserialization/i, techId: 'deserialization' },
  { pattern: /hacktricks.*file-upload/i, techId: 'file-upload' },
  { pattern: /hacktricks.*request-smuggling/i, techId: 'request-smuggling' },
  { pattern: /hacktricks.*cache-deception/i, techId: 'cache-poisoning' },
  { pattern: /hacktricks.*saml-attacks/i, techId: 'saml' },
  { pattern: /hacktricks.*xs-search/i, techId: 'xs-search' },
  { pattern: /hacktricks.*content-security-policy/i, techId: 'xss' },
  { pattern: /hacktricks.*login-bypass/i, techId: 'brute-force' },
  { pattern: /hacktricks.*hacking-with-cookies/i, techId: 'web-methodology' },
  { pattern: /hacktricks.*postmessage/i, techId: 'xss' },
  { pattern: /hacktricks.*unicode-injection/i, techId: 'web-methodology' },
  { pattern: /hacktricks.*dangling-markup/i, techId: 'xss' },
  { pattern: /hacktricks.*pentesting-web[\/\\](?!.*pentesting)/i, techId: 'web-methodology' },
  
  // ── HackTricks — Web servers ──
  { pattern: /hacktricks.*tomcat/i, techId: 'tomcat' },
  { pattern: /hacktricks.*apache/i, techId: 'apache-httpd' },
  { pattern: /hacktricks.*nginx/i, techId: 'nginx' },
  { pattern: /hacktricks.*iis/i, techId: 'iis' },
  { pattern: /hacktricks.*jenkins/i, techId: 'jenkins' },
  { pattern: /hacktricks.*gitlab/i, techId: 'gitlab' },
  { pattern: /hacktricks.*grafana/i, techId: 'grafana' },
  { pattern: /hacktricks.*wordpress/i, techId: 'wordpress' },
  { pattern: /hacktricks.*phpmyadmin/i, techId: 'phpmyadmin' },
  { pattern: /hacktricks.*webmin/i, techId: 'webmin' },
  { pattern: /hacktricks.*jboss/i, techId: 'tomcat' },
  { pattern: /hacktricks.*websphere/i, techId: 'tomcat' },
  
  // ── HackTricks — Windows/AD ──
  { pattern: /hacktricks.*active-directory/i, techId: 'active-directory' },
  { pattern: /hacktricks.*windows-hardening.*active/i, techId: 'active-directory' },
  { pattern: /hacktricks.*windows-hardening.*ntlm/i, techId: 'ntlm' },
  { pattern: /hacktricks.*windows-hardening.*lateral/i, techId: 'lateral-movement' },
  { pattern: /hacktricks.*windows-hardening.*privilege/i, techId: 'windows-privesc' },
  { pattern: /hacktricks.*windows-hardening.*credentials/i, techId: 'credential-theft' },
  { pattern: /hacktricks.*windows-hardening.*av-bypass/i, techId: 'av-bypass' },
  { pattern: /hacktricks.*windows-hardening/i, techId: 'windows-privesc' },
  
  // ── HackTricks — Linux ──
  { pattern: /hacktricks.*linux-hardening.*privilege/i, techId: 'linux-privesc' },
  { pattern: /hacktricks.*linux-hardening.*sudo/i, techId: 'linux-sudo' },
  { pattern: /hacktricks.*linux-hardening.*docker/i, techId: 'docker' },
  { pattern: /hacktricks.*linux-hardening/i, techId: 'linux-privesc' },
  
  // ── HackTricks — Mobile ──
  { pattern: /hacktricks.*android/i, techId: 'android' },
  { pattern: /hacktricks.*ios[-\/\\]/i, techId: 'ios' },
  { pattern: /hacktricks.*mobile-pentesting/i, techId: 'android' },
  
  // ── HackTricks — Other ──
  { pattern: /hacktricks.*cloud/i, techId: 'cloud-pentesting' },
  { pattern: /hacktricks.*phishing/i, techId: 'phishing' },
  { pattern: /hacktricks.*tunneling/i, techId: 'tunneling' },
  { pattern: /hacktricks.*exfiltration/i, techId: 'exfiltration' },
  { pattern: /hacktricks.*reverse-shell/i, techId: 'reverse-shells-ht' },
  { pattern: /hacktricks.*generic-methodologies/i, techId: 'web-methodology' },
  { pattern: /hacktricks.*generic-hacking/i, techId: 'web-methodology' },
  { pattern: /hacktricks.*binary-exploitation/i, techId: 'binary-exploitation' },
  { pattern: /hacktricks.*crypto/i, techId: 'crypto' },
  { pattern: /hacktricks.*stego/i, techId: 'stego' },
  { pattern: /hacktricks.*reversing/i, techId: 'reversing' },
  { pattern: /hacktricks.*blockchain/i, techId: 'blockchain' },
  { pattern: /hacktricks.*hardware/i, techId: 'hardware' },
  { pattern: /hacktricks.*macos/i, techId: 'macos' },
  { pattern: /hacktricks.*AI\//i, techId: 'ai-security' },
  
  // ── HackTricks — Network (general catch) ──
  { pattern: /hacktricks.*network-services-pentesting/i, techId: 'network-pentesting' },
  
  // ── Catch-alls: skip repo metadata and asset images ──
  { pattern: /hacktricks-source\/src\/images\//i, techId: '_skip' },
  { pattern: /hacktricks-source\/src\/banners\//i, techId: '_skip' },
  { pattern: /hacktricks-source\/src\/files\//i, techId: 'web-methodology' },
  { pattern: /hacktricks-source\/src\/ads\.txt/i, techId: '_skip' },
  { pattern: /hacktricks-source\/src\/welcome\//i, techId: '_general' },
  { pattern: /hacktricks-source\/src\/todo\//i, techId: '_general' },
  { pattern: /hacktricks-source\/scripts\//i, techId: '_skip' },
  { pattern: /hacktricks-source\/(README|CONTRIBUTING|LICENSE)/i, techId: '_skip' },
  { pattern: /hacktricks-source\/[^\/]+\.(py|sh|txt|md)$/i, techId: '_skip' },
  { pattern: /payloads-source\/(README|CONTRIBUTING|DISCLAIMER|LICENSE)/i, techId: '_skip' },
  { pattern: /payloads-source\/(mkdocs\.yml|custom\.css)$/i, techId: '_skip' },
  { pattern: /payloads-source\/[^\/]+\.(md|txt|yml|css)$/i, techId: '_skip' },
  { pattern: /hacktricks.*browser-extension/i, techId: 'xss' },
  { pattern: /hacktricks-source\/theme\//i, techId: '_skip' },
  { pattern: /hacktricks-source\/src\/(README|SUMMARY|LICENSE|robots)/i, techId: '_skip' },
];

// Readable file extensions
const READABLE_EXTS = new Set(['.md', '.txt', '.yml', '.yaml', '.json', '.py', '.rb', '.sh', '.ps1', '.bat',
  '.php', '.java', '.js', '.go', '.c', '.cpp', '.xml', '.html', '.css']);
const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp']);

function categorizeFile(filePath) {
  const normalized = filePath.replace(/\\/g, '/');
  for (const rule of PATH_MAP) {
    if (rule.pattern.test(normalized)) {
      return rule.techId;
    }
  }
  return '_uncategorized';
}

function scanDir(dirPath, basePath, results) {
  try {
    const items = fs.readdirSync(dirPath, { withFileTypes: true });
    for (const item of items) {
      if (item.name.startsWith('.') || item.name === 'node_modules' || item.name === '__pycache__') continue;
      
      const fullPath = path.join(dirPath, item.name);
      const relativePath = path.relative(basePath, fullPath).replace(/\\/g, '/');
      
      if (item.isDirectory()) {
        scanDir(fullPath, basePath, results);
      } else {
        const ext = path.extname(item.name).toLowerCase();
        if (READABLE_EXTS.has(ext) || IMAGE_EXTS.has(ext)) {
          const stat = fs.statSync(fullPath);
          results.push({
            path: relativePath,
            name: item.name,
            ext: ext,
            size: stat.size,
            isImage: IMAGE_EXTS.has(ext),
          });
        }
      }
    }
  } catch(e) { /* skip */ }
}

// ── Scan all repos ──
const ROOT = __dirname;
const repos = [
  { dir: 'hacktricks-source', label: 'HackTricks' },
  { dir: 'gtfobins-source', label: 'GTFOBins' },
  { dir: 'payloads-source', label: 'PayloadsAllTheThings' },
];

const techArticles = {}; // techId -> [{ repoDir, path, name, ext, size, isImage, label }]
let totalFiles = 0;
let categorized = 0;
let skipped = 0;
let uncategorized = 0;

for (const repo of repos) {
  const repoDir = path.join(ROOT, repo.dir);
  if (!fs.existsSync(repoDir)) { console.log('SKIP repo:', repo.dir); continue; }
  
  const files = [];
  scanDir(repoDir, repoDir, files);
  totalFiles += files.length;
  
  for (const file of files) {
    const fullRelative = repo.dir + '/' + file.path;
    const techId = categorizeFile(fullRelative);
    
    if (techId === '_skip') { skipped++; continue; }
    if (techId === '_uncategorized') { uncategorized++; continue; }
    
    if (!techArticles[techId]) techArticles[techId] = [];
    techArticles[techId].push({
      repo: repo.label,
      repoDir: repo.dir,
      path: file.path,
      name: file.name,
      ext: file.ext,
      size: file.size,
      isImage: file.isImage,
    });
    categorized++;
  }
}

// Deduplicate within each tech (same filename from different repos)
for (const techId of Object.keys(techArticles)) {
  const seen = new Set();
  techArticles[techId] = techArticles[techId].filter(f => {
    const key = f.repoDir + '/' + f.path;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  // Sort: .md files first, then by name
  techArticles[techId].sort((a, b) => {
    if (a.ext === '.md' && b.ext !== '.md') return -1;
    if (a.ext !== '.md' && b.ext === '.md') return 1;
    return a.name.localeCompare(b.name);
  });
}

// Write output
const outPath = path.join(ROOT, 'src', 'data', 'knowledge-map.js');
let js = '// Auto-generated — Knowledge articles mapped to NullPath tech IDs\n';
js += `// ${categorized} files categorized across ${Object.keys(techArticles).length} technologies\n\n`;
js += 'export const knowledgeMap = ' + JSON.stringify(techArticles, null, 0) + ';\n';

fs.writeFileSync(outPath, js, 'utf-8');

// Summary
console.log('\n=== Knowledge Categorization Complete ===');
console.log(`Total files scanned: ${totalFiles}`);
console.log(`Categorized: ${categorized}`);
console.log(`Skipped: ${skipped}`);
console.log(`Uncategorized: ${uncategorized}`);
console.log(`Tech IDs: ${Object.keys(techArticles).length}`);
console.log(`Output: ${outPath} (${Math.round(js.length / 1024)} KB)`);
console.log('\nTop 20 categories:');
Object.entries(techArticles)
  .sort((a, b) => b[1].length - a[1].length)
  .slice(0, 20)
  .forEach(([id, files]) => console.log(`  ${id}: ${files.length} files`));

if (uncategorized > 0) {
  console.log(`\nUncategorized files (first 20):`);
  for (const repo of repos) {
    const repoDir = path.join(ROOT, repo.dir);
    if (!fs.existsSync(repoDir)) continue;
    const files = [];
    scanDir(repoDir, repoDir, files);
    let shown = 0;
    for (const file of files) {
      const fullRelative = repo.dir + '/' + file.path;
      if (categorizeFile(fullRelative) === '_uncategorized') {
        console.log(`  ${fullRelative}`);
        if (++shown >= 20) break;
      }
    }
  }
}
