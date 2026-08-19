// NullPath Tool — Dirb (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'dirb', name: 'Dirb', category: ToolCategory.WEB_ENUM, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: null, github: 'https://gitlab.com/kalilinux/packages/dirb',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Classic URL brute-forcer — simple directory discovery tool.',
    longDescription: 'DIRB is a web content scanner that brute-forces directories and files using a dictionary-based approach. While older and slower than gobuster/ffuf, it has a built-in wordlist and requires zero configuration — making it useful for quick initial scans. It supports cookies, custom headers, and proxy routing.',
    keyCapabilities: [
      'Directory and file brute-forcing', 'Built-in default wordlist', 'Custom extension testing',
      'Cookie-based authentication', 'Proxy support (Burp integration)', 'Case-insensitive scanning',
      'Custom User-Agent', 'Output in multiple formats',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install dirb', notes: 'Pre-installed' }], verifyCommand: 'dirb', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-o', name: 'Output', description: 'Save results to file', difficulty: Difficulty.BEGINNER },
      { flag: '-r', name: 'No Recursion', description: 'Disable recursive scanning', difficulty: Difficulty.BEGINNER },
      { flag: '-X', name: 'Extensions', description: 'File extensions to append: -X .php,.html,.txt', difficulty: Difficulty.BEGINNER },
      { flag: '-z', name: 'Delay', description: 'Millisecond delay between requests', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-c', name: 'Cookie', description: 'Set cookie: -c "session=abc"', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-H', name: 'Header', description: 'Custom header', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-p', name: 'Proxy', description: 'Use proxy: -p http://127.0.0.1:8080', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-a', name: 'User-Agent', description: 'Custom User-Agent string', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Quick Default Scan', command: 'dirb http://target.htb -o results.txt', explanation: 'Scan with default wordlist. No setup needed — dirb includes its own wordlist.', output: '---- Scanning URL: http://target.htb/ ----\n+ http://target.htb/admin (CODE:301|SIZE:0)\n+ http://target.htb/uploads (CODE:301|SIZE:0)\n+ http://target.htb/config (CODE:403|SIZE:287)', nextStep: 'For deeper scanning, switch to gobuster/ffuf with SecLists wordlists.' },
    { title: 'With Extensions', command: 'dirb http://target.htb -X .php,.html,.txt,.bak -o files.txt', explanation: 'Search for files with specific extensions.' },
    { title: 'Custom Wordlist', command: 'dirb http://target.htb /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt -o dirs.txt', explanation: 'Use a larger, more comprehensive wordlist.' },
  ],
  intermediateUsage: [
    { title: 'Through Burp Proxy', command: 'dirb http://target.htb -p http://127.0.0.1:8080', explanation: 'Route all dirb traffic through Burp for request inspection.' },
    { title: 'Authenticated Scan', command: 'dirb http://target.htb -c "PHPSESSID=abc123"', explanation: 'Scan behind authentication using session cookies.' },
  ],
  commonMistakes: [
    { mistake: 'Using dirb for large-scale scanning', why: 'Dirb is single-threaded and slow. Takes 10x longer than gobuster/ffuf.', fix: 'Use dirb for quick default scans only. Switch to gobuster -t 50 or ffuf for speed.' },
    { mistake: 'Not using -r on slow targets', why: 'Default recursive mode scans every subdirectory. Very slow on large sites.', fix: 'Use -r to disable recursion for first-pass discovery.' },
  ],
  seeAlso: { tools: ['gobuster', 'ffuf', 'feroxbuster'], technologies: [], externalLinks: [] },
};
