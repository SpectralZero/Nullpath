// NullPath Tool — SearchSploit (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'searchsploit', name: 'SearchSploit', category: ToolCategory.WEB_EXPLOIT, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://www.exploit-db.com/searchsploit', github: null,
  attackPhases: [AttackPhase.RECON, AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'Offline ExploitDB search — find exploits for discovered services and versions.',
    longDescription: 'SearchSploit is a command-line search tool for the Exploit Database archive. It contains 45,000+ exploits, shellcodes, and papers. After identifying a service version (via nmap), searchsploit instantly finds relevant exploits — no internet needed. The first tool to use after version fingerprinting.',
    keyCapabilities: [
      'Offline ExploitDB search (45k+ exploits)', 'Full-path output for easy copying', 'Mirror exploit files locally',
      'Exclude/filter results', 'Case-insensitive multi-term search', 'JSON output',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install exploitdb', notes: 'Pre-installed' }], verifyCommand: 'searchsploit -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '(search terms)', name: 'Search', description: 'searchsploit apache 2.4.49 — space-separated terms', difficulty: Difficulty.BEGINNER },
      { flag: '-m', name: 'Mirror/Copy', description: 'Copy exploit to current directory', difficulty: Difficulty.BEGINNER },
      { flag: '-p', name: 'Full Path', description: 'Show full path to exploit file', difficulty: Difficulty.BEGINNER },
      { flag: '-x', name: 'Examine', description: 'Open exploit in pager for reading', difficulty: Difficulty.BEGINNER },
      { flag: '--exclude', name: 'Exclude', description: 'Exclude terms: --exclude="DoS"', difficulty: Difficulty.BEGINNER },
      { flag: '-j', name: 'JSON', description: 'Output in JSON format', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--nmap', name: 'Nmap XML', description: 'Parse nmap XML output for auto-search', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-u', name: 'Update', description: 'Update the exploit database', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'Search for Exploits', command: 'searchsploit apache 2.4.49', explanation: 'Search for exploits matching "apache" AND "2.4.49".', output: '----------------------------------------------------------------------\n Exploit Title                                | Path\n----------------------------------------------------------------------\n Apache 2.4.49 - Path Traversal & RCE         | multiple/webapps/50383.sh\n Apache HTTP Server 2.4.49 - SSRF              | multiple/webapps/50385.py\n----------------------------------------------------------------------', nextStep: 'Copy the exploit: searchsploit -m 50383' },
    { title: 'Copy Exploit to Current Dir', command: 'searchsploit -m 50383', explanation: 'Mirror the exploit file to your current working directory for editing/execution.' },
    { title: 'Read Exploit', command: 'searchsploit -x 50383', explanation: 'Examine the exploit code before running it.' },
  ],
  intermediateUsage: [
    { title: 'Exclude DoS/Garbage', command: 'searchsploit vsftpd --exclude="DoS,Denial"', explanation: 'Filter out denial-of-service exploits — you want RCE/LPE, not crashes.' },
    { title: 'Auto-Search from Nmap', command: 'nmap -sV -oX scan.xml 10.10.10.x\nsearchsploit --nmap scan.xml', explanation: 'Parse nmap service detection results and automatically search for exploits for each discovered service.' },
    { title: 'JSON Output for Scripting', command: 'searchsploit -j wordpress 5.8 | jq ".RESULTS_EXPLOIT[].Title"', explanation: 'Get structured JSON output for automated processing.' },
  ],
  htbRecipes: [
    { name: 'Nmap → SearchSploit → Exploit', frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER, commands: [
      { step: 1, command: 'nmap -sV -p- 10.10.10.x -oX scan.xml', description: 'Full version scan' },
      { step: 2, command: 'searchsploit --nmap scan.xml', description: 'Auto-search all discovered versions' },
      { step: 3, command: 'searchsploit -m EXPLOIT_ID', description: 'Copy promising exploit' },
      { step: 4, command: 'python3 exploit.py TARGET_IP', description: 'Modify and run exploit' },
    ], seenIn: ['Most HTB machines'] },
  ],
  commonMistakes: [
    { mistake: 'Using too specific search terms', why: '"Apache httpd 2.4.49 Ubuntu" returns nothing. Too many terms.', fix: 'Start broad: "apache 2.4.49". Add terms only if too many results.' },
    { mistake: 'Not updating the database', why: 'New exploits added daily. Stale DB misses recent CVEs.', fix: 'Run: searchsploit -u (or sudo apt update && sudo apt install exploitdb)' },
    { mistake: 'Running exploits without reading them first', why: 'Exploits may need modification — hardcoded IPs, paths, or payloads.', fix: 'Always: searchsploit -x EXPLOIT to read before -m to copy and run.' },
  ],
  seeAlso: { tools: ['nmap', 'metasploit', 'nuclei'], technologies: [], externalLinks: [{ name: 'ExploitDB', url: 'https://www.exploit-db.com' }] },
};
