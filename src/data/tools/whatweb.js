// NullPath Tool — WhatWeb (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'whatweb', name: 'WhatWeb', category: ToolCategory.WEB_ENUM, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/urbanadventurer/WhatWeb', github: 'https://github.com/urbanadventurer/WhatWeb',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Web technology fingerprinter — identifies CMS, frameworks, and server components.',
    longDescription: 'WhatWeb identifies technologies used by websites: CMS platforms (WordPress, Drupal, Joomla), JavaScript frameworks, web servers, embedded devices, analytics, and more. It recognizes 1800+ web technologies using HTTP headers, HTML meta tags, cookies, specific URL patterns, and JavaScript content.',
    keyCapabilities: [
      '1800+ plugin technology fingerprints', 'Aggression levels (1-4)', 'Cookie/header analysis',
      'Multiple output formats (JSON, XML, CSV)', 'Proxy support', 'Custom plugin support',
      'Batch URL scanning', 'Version detection',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install whatweb', notes: 'Pre-installed' }], verifyCommand: 'whatweb --version', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-v', name: 'Verbose', description: 'Detailed output', difficulty: Difficulty.BEGINNER },
      { flag: '-a', name: 'Aggression', description: 'Level 1-4: 1=stealthy, 4=heavy (more requests)', difficulty: Difficulty.BEGINNER },
      { flag: '--log-json', name: 'JSON Output', description: 'Save results as JSON', difficulty: Difficulty.BEGINNER },
      { flag: '-i', name: 'Input File', description: 'Read URLs from file', difficulty: Difficulty.BEGINNER },
      { flag: '--proxy', name: 'Proxy', description: 'HTTP proxy: --proxy 127.0.0.1:8080', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-U', name: 'User-Agent', description: 'Custom User-Agent string', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--cookie', name: 'Cookie', description: 'Set cookies for auth', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Quick Fingerprint', command: 'whatweb http://target.htb', explanation: 'Quick technology fingerprint in one line.', output: 'http://target.htb [200 OK] Apache[2.4.41], Country[RESERVED][ZZ], HTML5, HTTPServer[Ubuntu Linux][Apache/2.4.41 (Ubuntu)], IP[10.10.10.x], JQuery[3.6.0], PHP[7.4.3], Title[My Website], WordPress[6.2]', nextStep: 'If WordPress → run wpscan. If known CMS → search for version-specific CVEs.' },
    { title: 'Verbose Output', command: 'whatweb -v http://target.htb', explanation: 'Detailed output with technology descriptions and versions.' },
    { title: 'Aggressive Scan', command: 'whatweb -a 3 http://target.htb', explanation: 'More aggressive probing. Sends additional requests to fingerprint technologies more accurately.' },
  ],
  intermediateUsage: [
    { title: 'Batch Scan', command: 'whatweb -i urls.txt --log-json results.json', explanation: 'Fingerprint multiple URLs from a file. Save as JSON for processing.' },
    { title: 'Combine with Nmap', command: 'nmap -p 80,443,8080 --open -oG - 10.10.10.0/24 | awk \'/80\\/open/{print "http://"$2}; /443\\/open/{print "https://"$2}; /8080\\/open/{print "http://"$2":8080"}\'| whatweb -i -', explanation: 'Discover web servers with nmap → fingerprint with WhatWeb automatically.' },
  ],
  commonMistakes: [
    { mistake: 'Not checking for CMS after fingerprinting', why: 'Finding WordPress or Drupal is just the start. Need version + CVE check.', fix: 'If CMS found: WordPress → wpscan, Drupal → droopescan, Joomla → joomscan.' },
    { mistake: 'Only scanning the main page', why: 'Different paths may run different technologies (e.g., /api on Node.js, / on Apache).', fix: 'Scan multiple paths: whatweb http://target.htb/api http://target.htb/admin' },
  ],
  seeAlso: { tools: ['nikto', 'wafw00f', 'nuclei', 'eyewitness'], technologies: [], externalLinks: [] },
};
