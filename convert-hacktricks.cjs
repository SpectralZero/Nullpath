// ============================================================
// HackTricks -> NullPath Command Converter
// Takes extracted JSON and generates proper JS command modules
// ============================================================

const fs = require('fs');
const path = require('path');

const extracted = JSON.parse(fs.readFileSync(path.join(__dirname, 'hacktricks-extracted.json'), 'utf-8'));
const outputDir = path.join(__dirname, 'src', 'data', 'commands');

// Filter: keep only blocks that look like executable commands
function isExecutableCommand(block) {
  const code = block.code;
  // Skip blocks that are mostly output
  const lines = code.split('\n');
  const promptLines = lines.filter(l => 
    l.startsWith('$') || l.startsWith('#') || l.startsWith('>') || 
    l.match(/^[a-z]/) || l.startsWith('sudo ') || l.startsWith('nmap ') ||
    l.startsWith('curl ') || l.startsWith('python') || l.startsWith('msfconsole') ||
    l.startsWith('hashcat') || l.startsWith('john ') || l.startsWith('hydra ') ||
    l.startsWith('crackmapexec') || l.startsWith('impacket') || l.startsWith('enum4linux') ||
    l.startsWith('gobuster') || l.startsWith('nikto') || l.startsWith('wfuzz') ||
    l.startsWith('sqlmap') || l.startsWith('dig ') || l.startsWith('host ') ||
    l.startsWith('ldapsearch') || l.startsWith('rpcclient') || l.startsWith('smbclient') ||
    l.startsWith('evil-winrm') || l.startsWith('bloodhound') || l.startsWith('mimikatz') ||
    l.startsWith('certutil') || l.startsWith('powershell') || l.startsWith('Invoke-') ||
    l.startsWith('Get-') || l.startsWith('Set-') || l.startsWith('New-') ||
    l.startsWith('net ') || l.startsWith('wmic ') || l.startsWith('reg ') ||
    l.startsWith('cat ') || l.startsWith('grep ') || l.startsWith('find ') ||
    l.startsWith('echo ') || l.startsWith('wget ') || l.startsWith('chmod ') ||
    l.startsWith('nc ') || l.startsWith('ruby ') || l.startsWith('perl ') ||
    l.startsWith('java ') || l.startsWith('php ') || l.startsWith('docker ') ||
    l.startsWith('kubectl ') || l.startsWith('aws ') || l.startsWith('az ') ||
    l.startsWith('gcloud ') || l.startsWith('openssl ') || l.startsWith('ssh ') ||
    l.startsWith('ftp ') || l.startsWith('telnet ') || l.startsWith('snmpwalk')
  );
  
  // If more than 30% of lines look like commands, keep it
  if (promptLines.length / lines.length > 0.25) return true;
  
  // Short blocks (1-3 lines) are often single commands
  if (lines.length <= 3 && !code.includes('//') && !code.includes('/*') && !code.startsWith('{') && !code.startsWith('import ')) return true;
  
  // Check for command-like patterns
  if (code.match(/^(nmap|curl|wget|python|ruby|perl|php|java|nc|socat|hydra|gobuster|nikto|wfuzz|sqlmap|hashcat|john|crackmapexec|impacket|enum4linux|smbclient|rpcclient|ldapsearch|dig|host|whois|tcpdump|iptables|ssh|ftp|telnet|snmpwalk|msfconsole|metasploit|searchsploit|evil-winrm|bloodhound|certutil|powershell|cmd|docker|kubectl|ffuf|feroxbuster|dirb|dirsearch|wpscan|droopescan|joomscan)\b/im)) return true;
  
  return false;
}

// Clean command: remove shell prompt prefixes like $ and #
function cleanCommand(code) {
  return code.split('\n')
    .map(l => l.replace(/^\$\s+/, '').replace(/^#\s+(?!!)/, '').replace(/^>\s+/, ''))
    .join('\n')
    .trim();
}

// Classify command into stage
function classifyStage(heading, desc, code) {
  const text = (heading + ' ' + desc + ' ' + code).toLowerCase();
  
  if (text.match(/exploit|rce|reverse.shell|backdoor|pwn|bypass|crack|brute.?force|payload|injection|deserializ|upload.*shell|priv.*esc|escalat|lateral|dump.*hash|mimikatz|pass.the/)) return 'exploitation';
  if (text.match(/enum|list|discover|info|scan|fingerprint|version|detect|query|search|retrieve|read.*config|gather/)) return 'enumeration';
  if (text.match(/recon|scan|detect|discovery|footprint|osint|port.*scan|service.*detect|banner/)) return 'reconnaissance';
  if (text.match(/config|harden|secure|audit|check|review|policy|compliance|baseline/)) return 'configReview';
  
  return 'enumeration'; // default
}

// Process each category
const summary = {};

for (const [category, services] of Object.entries(extracted)) {
  for (const [service, blocks] of Object.entries(services)) {
    // Filter to executable commands only
    const cmdBlocks = blocks.filter(isExecutableCommand);
    if (cmdBlocks.length === 0) continue;
    
    if (!summary[category]) summary[category] = {};
    summary[category][service] = {
      total: blocks.length,
      commands: cmdBlocks.length,
      stages: {}
    };
    
    // Classify by stage
    for (const block of cmdBlocks) {
      const stage = classifyStage(block.heading, block.desc, block.code);
      if (!summary[category][service].stages[stage]) summary[category][service].stages[stage] = 0;
      summary[category][service].stages[stage]++;
    }
  }
}

// Print filtered summary
console.log('\n=== FILTERED COMMAND SUMMARY ===\n');
let totalCommands = 0;
let totalServices = 0;

for (const [category, services] of Object.entries(summary)) {
  let catTotal = 0;
  for (const [svc, data] of Object.entries(services)) {
    catTotal += data.commands;
  }
  totalCommands += catTotal;
  totalServices += Object.keys(services).length;
  console.log(category.toUpperCase() + ': ' + catTotal + ' commands across ' + Object.keys(services).length + ' services');
  
  // Top 10 per category
  const sorted = Object.entries(services).sort((a, b) => b[1].commands - a[1].commands);
  for (const [svc, data] of sorted.slice(0, 10)) {
    const stages = Object.entries(data.stages).map(([s, c]) => s + ':' + c).join(', ');
    console.log('  ' + svc + ': ' + data.commands + '/' + data.total + ' [' + stages + ']');
  }
  console.log('');
}

console.log('TOTAL: ' + totalCommands + ' executable commands across ' + totalServices + ' services');

// Now generate the actual NullPath command modules
// Group by category and write JS files

function generateCommandModule(category, services) {
  const entries = {};
  
  for (const [service, blocks] of Object.entries(services)) {
    const cmdBlocks = blocks.filter(isExecutableCommand);
    if (cmdBlocks.length === 0) continue;
    
    const stages = {};
    for (const block of cmdBlocks) {
      const stage = classifyStage(block.heading, block.desc, block.code);
      if (!stages[stage]) stages[stage] = [];
      
      const cleanCmd = cleanCommand(block.code);
      // Skip duplicates
      if (stages[stage].some(c => c.cmd === cleanCmd)) continue;
      
      // Create a name from the heading or first line of command
      let name = block.heading || cleanCmd.split('\n')[0].substring(0, 50);
      name = name.replace(/'/g, "\\'");
      
      let desc = block.desc || block.heading || '';
      desc = desc.replace(/'/g, "\\'").substring(0, 150);
      
      // Escape the command for JS string
      let cmd = cleanCmd.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      
      stages[stage].push({
        name: name.substring(0, 60),
        cmd,
        desc,
        source: 'hacktricks',
      });
    }
    
    if (Object.keys(stages).length > 0) {
      entries[service] = stages;
    }
  }
  
  return entries;
}

// Generate per-category
for (const [category, services] of Object.entries(extracted)) {
  const commands = generateCommandModule(category, services);
  if (Object.keys(commands).length === 0) continue;
  
  // Write as JSON for now (will be converted to JS modules)
  const jsonPath = path.join(outputDir, 'hacktricks-' + category + '.json');
  fs.writeFileSync(jsonPath, JSON.stringify(commands, null, 2));
  console.log('Wrote: ' + jsonPath + ' (' + Object.keys(commands).length + ' services)');
}

console.log('\nDone! JSON files ready for integration.');
