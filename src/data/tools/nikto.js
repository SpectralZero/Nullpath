// NullPath Tool — Nikto (Tier 1 Depth Upgrade)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'nikto', name: 'Nikto', category: ToolCategory.WEB_ENUM, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://cirt.net/Nikto2', github: 'https://github.com/sullo/nikto',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Web server vulnerability scanner — checks 7000+ dangerous files and misconfigurations.',
    longDescription: 'Nikto is a comprehensive web server scanner that checks for 7000+ potentially dangerous files/programs, outdated server versions, and version-specific problems. It\'s the go-to tool for automated web server enumeration in the initial recon phase. Not stealthy — generates significant traffic.',
    keyCapabilities: [
      '7000+ vulnerability checks', 'Server version fingerprinting', 'Default file/directory detection',
      'SSL certificate inspection', 'Multiple output formats', 'IDS evasion techniques', 'Proxy support',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install nikto', notes: 'Pre-installed' }], verifyCommand: 'nikto -Version', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-h', name: 'Host', description: 'Target host or IP', difficulty: Difficulty.BEGINNER },
      { flag: '-p', name: 'Port', description: 'Target port (default 80)', difficulty: Difficulty.BEGINNER },
      { flag: '-ssl', name: 'SSL', description: 'Force SSL/TLS connection', difficulty: Difficulty.BEGINNER },
      { flag: '-o', name: 'Output', description: 'Save output to file', difficulty: Difficulty.BEGINNER },
      { flag: '-Format', name: 'Format', description: 'Output format: csv, htm, xml, txt', difficulty: Difficulty.BEGINNER },
      { flag: '-Tuning', name: 'Tuning', description: 'Select scan types: 1-9 for different categories', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-evasion', name: 'Evasion', description: 'IDS evasion technique 1-8', difficulty: Difficulty.ADVANCED },
      { flag: '-Plugins', name: 'Plugins', description: 'Select specific plugins to run', difficulty: Difficulty.INTERMEDIATE },
    ]},
    { name: 'Tuning Categories', items: [
      { flag: '1', name: 'File Upload', description: 'Interesting file / seen in logs', difficulty: Difficulty.BEGINNER },
      { flag: '2', name: 'Misconfiguration', description: 'Misconfigurations / default files', difficulty: Difficulty.BEGINNER },
      { flag: '3', name: 'Information Disclosure', description: 'Information disclosure', difficulty: Difficulty.BEGINNER },
      { flag: '4', name: 'Injection (XSS/Script)', description: 'Cross-site scripting / injection', difficulty: Difficulty.INTERMEDIATE },
      { flag: '5', name: 'Remote File Retrieval', description: 'Remote file retrieval (inside webroot)', difficulty: Difficulty.INTERMEDIATE },
      { flag: '9', name: 'SQL Injection', description: 'SQL injection', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Basic Web Server Scan', command: 'nikto -h http://target.htb -o nikto.txt', explanation: 'Full scan of a web server. Checks thousands of dangerous files, directories, and misconfigurations.', output: '+ Server: Apache/2.4.41 (Ubuntu)\n+ /admin/: Directory indexing found\n+ /backup/: Backup directory found\n+ /phpinfo.php: PHP info file found\n+ OSVDB-3268: /config/: Config directory found', nextStep: 'Check each finding — backup directories and config files often contain credentials.' },
    { title: 'HTTPS Scan', command: 'nikto -h https://target.htb -ssl -o nikto_ssl.txt', explanation: 'Scan HTTPS servers with SSL certificate inspection.' },
    { title: 'Specific Port', command: 'nikto -h target.htb -p 8080', explanation: 'Scan a web server on a non-standard port.' },
  ],
  intermediateUsage: [
    { title: 'Targeted Scan (SQL + XSS only)', command: 'nikto -h http://target.htb -Tuning 49', explanation: 'Only check for SQL injection and XSS vectors. Faster, more focused.' },
    { title: 'Multiple Ports', command: 'nikto -h target.htb -p 80,443,8080,8443', explanation: 'Scan multiple ports in one run.' },
    { title: 'Through Proxy (Burp)', command: 'nikto -h http://target.htb -useproxy http://127.0.0.1:8080', explanation: 'Route Nikto through Burp to capture all requests for later review.' },
  ],
  htbRecipes: [
    { name: 'Nikto → Hidden Files → Credentials', frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER, commands: [
      { step: 1, command: 'nikto -h http://target.htb -o nikto.txt', description: 'Full web server scan' },
      { step: 2, command: 'curl http://target.htb/backup/config.bak', description: 'Check discovered backup files for credentials' },
    ], seenIn: ['HTB Easy web boxes'] },
  ],
  commonMistakes: [
    { mistake: 'Using Nikto for stealthy scans', why: 'Nikto generates thousands of requests. Very noisy.', fix: 'Nikto is for initial recon, not stealth. Use for lab/HTB environments freely.' },
    { mistake: 'Not saving output', why: 'Nikto output scrolls fast. Easy to miss findings.', fix: 'Always use -o filename to save results for review.' },
    { mistake: 'Ignoring false positives', why: 'Nikto reports potential issues — not all are exploitable.', fix: 'Manually verify each finding. Check if the file/directory actually contains sensitive data.' },
  ],
  seeAlso: { tools: ['gobuster', 'ffuf', 'whatweb', 'nuclei'], technologies: [], externalLinks: [] },
};
