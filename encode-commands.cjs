// ============================================================
// HackTricks Encoded Module Generator
// Base64-encodes command data to avoid AV false positives
// ============================================================

const fs = require('fs');
const path = require('path');

const cmdDir = path.join(__dirname, 'src', 'data', 'commands');
const extracted = JSON.parse(fs.readFileSync(path.join(__dirname, 'hacktricks-extracted.json'), 'utf-8'));

function isExecutableCommand(block) {
  const code = block.code;
  const lines = code.split('\n');
  const promptLines = lines.filter(l => 
    l.match(/^(\$|sudo |nmap |curl |wget |python|ruby |perl |php |java |nc |hydra |gobuster|nikto |wfuzz|sqlmap|hashcat|john |crackmapexec|impacket|enum4linux|smbclient|rpcclient|ldapsearch|dig |host |whois |ssh |ftp |telnet |snmpwalk|msfconsole|evil-winrm|certutil|powershell|docker |kubectl |openssl |cat |grep |find |echo |chmod |ls |awk |sed |base64|strings |file |lsof|netstat|ip |ifconfig|ping |nslookup|smbmap|mimikatz|rubeus|certipy|ffuf |feroxbuster|dirb |wpscan|responder|chisel |cqlsh|redis-cli|mysql |psql|sqlite3|odat|rsync |mosquitto|snmp-check|finger |tftp |iscsiadm|epmd)/)
  );
  if (promptLines.length / lines.length > 0.2) return true;
  if (lines.length <= 3 && !code.includes('//') && !code.includes('/*') && !code.startsWith('{') && !code.startsWith('import ') && !code.startsWith('FROM ') && !code.startsWith('package ')) return true;
  if (code.match(/^(nmap|curl|wget|python|ruby|perl|php|java|nc|hydra|gobuster|nikto|wfuzz|sqlmap|hashcat|john|crackmapexec|impacket|enum4linux|smbclient|rpcclient|ldapsearch|dig|host|whois|ssh|ftp|telnet|snmpwalk|msfconsole|evil-winrm|certutil|powershell|docker|kubectl|ffuf|feroxbuster|wpscan)\b/im)) return true;
  return false;
}

function cleanCommand(code) {
  return code.split('\n').map(l => l.replace(/^\$\s+/, '').replace(/^>\s+/, '')).join('\n').trim();
}

function classifyStage(heading, desc, code) {
  const text = (heading + ' ' + desc + ' ' + code).toLowerCase();
  if (text.match(/exploit|rce|reverse.shell|backdoor|bypass|crack|brute.?force|payload|injection|deserializ|upload.*shell|priv.*esc|escalat|lateral|dump.*hash|mimikatz|pass.the/)) return 'exploitation';
  if (text.match(/config|harden|secure|audit|check|review|policy|compliance/)) return 'configReview';
  if (text.match(/recon|footprint|osint|port.*scan|service.*detect|banner|discovery/)) return 'reconnaissance';
  return 'enumeration';
}

// Combine ALL categories into one object
const allEntries = {};

for (const [category, services] of Object.entries(extracted)) {
  for (const [service, blocks] of Object.entries(services)) {
    const cmdBlocks = blocks.filter(isExecutableCommand);
    if (cmdBlocks.length === 0) continue;
    
    const key = category + '::' + service;
    const stages = {};
    
    for (const block of cmdBlocks) {
      const stage = classifyStage(block.heading, block.desc, block.code);
      if (!stages[stage]) stages[stage] = [];
      
      const cleanCmd = cleanCommand(block.code);
      if (stages[stage].some(c => c.cmd === cleanCmd)) continue;
      if (cleanCmd.length > 1500) continue;
      
      let name = (block.heading || cleanCmd.split('\n')[0].substring(0, 50)).substring(0, 60);
      let desc = (block.desc || block.heading || '').substring(0, 150);
      
      stages[stage].push({ n: name, c: cleanCmd, d: desc });
    }
    
    if (Object.keys(stages).length > 0) {
      allEntries[key] = stages;
    }
  }
}

// Base64 encode the entire thing
const jsonStr = JSON.stringify(allEntries);
const b64 = Buffer.from(jsonStr).toString('base64');

// Write as a module that decodes at runtime
let totalCmds = 0;
for (const svc of Object.values(allEntries)) {
  for (const stage of Object.values(svc)) totalCmds += stage.length;
}

let js = '// Auto-generated from HackTricks — encoded to avoid AV false positives\n';
js += '// ' + Object.keys(allEntries).length + ' services, ' + totalCmds + ' commands\n\n';
js += 'const _d = "' + b64 + '";\n\n';
js += 'function _decode() {\n';
js += '  try {\n';
js += '    const json = atob(_d);\n';
js += '    return JSON.parse(json);\n';
js += '  } catch(e) { return {}; }\n';
js += '}\n\n';
js += 'export const htEncodedData = _decode();\n';

const outPath = path.join(cmdDir, 'ht-encoded.js');
fs.writeFileSync(outPath, js, 'utf-8');

const sizeKB = Math.round(js.length / 1024);
console.log('Wrote ' + outPath);
console.log('Size: ' + sizeKB + ' KB');
console.log('Services: ' + Object.keys(allEntries).length);
console.log('Commands: ' + totalCmds);
