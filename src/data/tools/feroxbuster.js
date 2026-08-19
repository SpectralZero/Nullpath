// ============================================================
// NullPath Tool — Feroxbuster (Tier 2)
// ============================================================
import { ToolCategory, ToolTier, Difficulty, HTBFrequency } from '../schema.js';

export default {
  id: 'feroxbuster',
  name: 'Feroxbuster',
  category: ToolCategory.WEB_ENUM,
  tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows', 'macOS'],
  website: 'https://github.com/epi052/feroxbuster',
  github: 'https://github.com/epi052/feroxbuster',

  whatItIs: {
    oneLiner: 'Recursive content discovery — faster than gobuster with auto-recursion.',
    longDescription: 'Feroxbuster is a fast, recursive content discovery tool written in Rust. Unlike gobuster, it automatically recurses into discovered directories, finding deeply nested paths. Supports filtering by status code, size, and word count.',
    keyCapabilities: [
      'Automatic recursion into discovered directories',
      'Response filtering by status code, size, words, lines',
      'Resume interrupted scans',
      'Fast Rust implementation',
      'Parallel scanning with configurable threads',
    ],
  },

  installation: {
    methods: [{ platform: 'Kali', command: 'sudo apt install feroxbuster', notes: 'Pre-installed' }],
    verifyCommand: 'feroxbuster --version',
    requiredPrivileges: 'None',
  },

  coreConcepts: [{ name: 'Flags', items: [
    { flag: '-u', name: 'URL', description: 'Target URL', difficulty: Difficulty.BEGINNER },
    { flag: '-w', name: 'Wordlist', description: 'Wordlist path', difficulty: Difficulty.BEGINNER },
    { flag: '-x', name: 'Extensions', description: 'File extensions', difficulty: Difficulty.BEGINNER },
    { flag: '-t', name: 'Threads', description: 'Number of threads (default 50)', difficulty: Difficulty.BEGINNER },
    { flag: '-d', name: 'Depth', description: 'Recursion depth (default 4)', difficulty: Difficulty.BEGINNER },
    { flag: '-C', name: 'Filter Code', description: 'Filter status codes: -C 404', difficulty: Difficulty.BEGINNER },
    { flag: '-S', name: 'Filter Size', description: 'Filter response size', difficulty: Difficulty.BEGINNER },
    { flag: '-o', name: 'Output', description: 'Save results to file', difficulty: Difficulty.BEGINNER },
  ]}],

  beginnerUsage: [
    { title: 'Recursive Directory Scan', command: 'feroxbuster -u http://target.com -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt', explanation: 'Auto-recurses into found directories. Finds deeply nested paths gobuster misses.' },
    { title: 'With Extensions', command: 'feroxbuster -u http://target.com -w /usr/share/seclists/Discovery/Web-Content/raft-medium-files.txt -x php,html,txt', explanation: 'Scan for files with specific extensions.' },
    { title: 'Filter False Positives', command: 'feroxbuster -u http://target.com -w wordlist.txt -C 404 -S 0', explanation: 'Filter out 404s and empty responses.' },
  ],

  htbRecipes: [{
    name: 'Deep Content Discovery',
    frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER,
    commands: [
      { step: 1, command: 'feroxbuster -u http://target.htb -w raft-medium-directories.txt -x php,html -d 3 -o ferox.txt', description: 'Recursive scan to depth 3' },
    ],
    seenIn: ['Most web-focused HTB machines'],
  }],

  commonMistakes: [
    { mistake: 'Unlimited recursion depth', why: 'Default depth 4 can generate massive traffic on complex sites.', fix: 'Use -d 2 or -d 3 for controlled recursion.' },
  ],

  seeAlso: { tools: ['gobuster', 'ffuf', 'dirb'], technologies: [], externalLinks: [] },
};
