// ============================================================
// HackTricks -> NullPath JS Module Generator
// Converts JSON extractions into importable JS modules
// ============================================================

const fs = require('fs');
const path = require('path');

const cmdDir = path.join(__dirname, 'src', 'data', 'commands');

// First, regenerate the network JSON since it's missing
const extracted = JSON.parse(fs.readFileSync(path.join(__dirname, 'hacktricks-extracted.json'), 'utf-8'));

function isExecutableCommand(block) {
  const code = block.code;
  const lines = code.split('\n');
  const promptLines = lines.filter(l => 
    l.match(/^(\$|#|>|sudo |nmap |curl |wget |python|ruby |perl |php |java |nc |socat |hydra |gobuster|nikto |wfuzz|sqlmap|hashcat|john |crackmapexec|impacket|enum4linux|smbclient|rpcclient|ldapsearch|dig |host |whois |tcpdump|ssh |ftp |telnet |snmpwalk|msfconsole|evil-winrm|certutil|powershell|docker |kubectl |openssl |cat |grep |find |echo |chmod |mkdir |ls |cd |awk |sed |tar |zip |base64|xxd |strings |file |hexdump|objdump|gdb |strace|ltrace|lsof|netstat|ss |ip |ifconfig|route |arp |ping |traceroute|nslookup|nbtscan|nmblookup|smbmap|bloodhound|mimikatz|rubeus|certipy|ffuf |feroxbuster|dirb |dirsearch|wpscan|droopescan|joomscan|responder|chisel |ligolo|proxychains|cqlsh|mongo|redis-cli|mysql |psql|sqlite3|mssqlclient|odat|ike-scan|ipmitool|rsync |mosquitto|snmp-check|onesixtyone|smtp-user-enum|finger |tftp |rlogin|rsh |iscsiadm|epmd)/)
  );
  if (promptLines.length / lines.length > 0.2) return true;
  if (lines.length <= 3 && !code.includes('//') && !code.includes('/*') && !code.startsWith('{') && !code.startsWith('import ') && !code.startsWith('FROM ') && !code.startsWith('package ')) return true;
  if (code.match(/^(nmap|curl|wget|python|ruby|perl|php|java|nc|socat|hydra|gobuster|nikto|wfuzz|sqlmap|hashcat|john|crackmapexec|impacket|enum4linux|smbclient|rpcclient|ldapsearch|dig|host|whois|tcpdump|ssh|ftp|telnet|snmpwalk|msfconsole|evil-winrm|certutil|powershell|docker|kubectl|ffuf|feroxbuster|dirb|dirsearch|wpscan)\b/im)) return true;
  return false;
}

function cleanCommand(code) {
  return code.split('\n')
    .map(l => l.replace(/^\$\s+/, '').replace(/^>\s+/, ''))
    .join('\n').trim();
}

function classifyStage(heading, desc, code) {
  const text = (heading + ' ' + desc + ' ' + code).toLowerCase();
  if (text.match(/exploit|rce|reverse.shell|backdoor|bypass|crack|brute.?force|payload|injection|deserializ|upload.*shell|priv.*esc|escalat|lateral|dump.*hash|mimikatz|pass.the/)) return 'exploitation';
  if (text.match(/config|harden|secure|audit|check|review|policy|compliance/)) return 'configReview';
  if (text.match(/recon|footprint|osint|port.*scan|service.*detect|banner|discovery/)) return 'reconnaissance';
  return 'enumeration';
}

// Process each category and write JS modules
const categories = ['network', 'web', 'linux', 'windows', 'methodology', 'hacking', 'mobile'];

for (const category of categories) {
  const services = extracted[category];
  if (!services) continue;
  
  const entries = {};
  for (const [service, blocks] of Object.entries(services)) {
    const cmdBlocks = blocks.filter(isExecutableCommand);
    if (cmdBlocks.length === 0) continue;
    
    const stages = {};
    for (const block of cmdBlocks) {
      const stage = classifyStage(block.heading, block.desc, block.code);
      if (!stages[stage]) stages[stage] = [];
      
      const cleanCmd = cleanCommand(block.code);
      if (stages[stage].some(c => c.cmd === cleanCmd)) continue;
      if (cleanCmd.length > 1500) continue;
      
      let name = (block.heading || cleanCmd.split('\n')[0].substring(0, 50)).substring(0, 60);
      let desc = (block.desc || block.heading || '').substring(0, 150);
      
      stages[stage].push({ name, cmd: cleanCmd, desc, source: 'hacktricks' });
    }
    
    if (Object.keys(stages).length > 0) {
      entries[service] = stages;
    }
  }
  
  if (Object.keys(entries).length === 0) continue;
  
  // Write as JS module - escape strings carefully
  let js = '// Auto-generated from HackTricks — ' + category + ' commands\n';
  js += '// Total services: ' + Object.keys(entries).length + '\n\n';
  js += 'export const ht' + category.charAt(0).toUpperCase() + category.slice(1) + 'Commands = ';
  js += JSON.stringify(entries, null, 2);
  js += ';\n';
  
  const outPath = path.join(cmdDir, 'ht-' + category + '.js');
  fs.writeFileSync(outPath, js, 'utf-8');
  
  let cmdCount = 0;
  for (const svc of Object.values(entries)) {
    for (const stage of Object.values(svc)) { cmdCount += stage.length; }
  }
  console.log('Wrote ' + outPath + ' (' + Object.keys(entries).length + ' services, ' + cmdCount + ' commands)');
}

console.log('\nDone! JS modules ready.');
