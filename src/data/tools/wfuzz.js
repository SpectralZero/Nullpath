// NullPath Tool — Wfuzz (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'wfuzz', name: 'Wfuzz', category: ToolCategory.WEB_ENUM, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/xmendez/wfuzz', github: 'https://github.com/xmendez/wfuzz',
  attackPhases: [AttackPhase.RECON, AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'Web application fuzzer — flexible multi-position fuzzing with advanced filtering.',
    longDescription: 'Wfuzz is a Python-based web fuzzer that replaces any part of an HTTP request with a payload. Unlike gobuster/dirb (directory-only), wfuzz can fuzz URLs, POST parameters, headers, cookies, and authentication simultaneously. Powerful filtering system (by status code, word count, line count, character count).',
    keyCapabilities: [
      'Multi-position fuzzing (FUZZ keyword)', 'HTTP method selection', 'POST data fuzzing',
      'Header/cookie fuzzing', 'Response filtering (code, words, lines, chars)', 'Authentication support',
      'Proxy support', 'Recursive fuzzing', 'Output to file',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install wfuzz', notes: 'Pre-installed' }, { platform: 'pip', command: 'pip3 install wfuzz', notes: '' }], verifyCommand: 'wfuzz -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-w', name: 'Wordlist', description: 'Wordlist file', difficulty: Difficulty.BEGINNER },
      { flag: '-u', name: 'URL', description: 'Target URL with FUZZ keyword', difficulty: Difficulty.BEGINNER },
      { flag: '--hc', name: 'Hide Code', description: 'Hide responses by status code: --hc 404', difficulty: Difficulty.BEGINNER },
      { flag: '--hw', name: 'Hide Words', description: 'Hide by word count', difficulty: Difficulty.BEGINNER },
      { flag: '--hl', name: 'Hide Lines', description: 'Hide by line count', difficulty: Difficulty.BEGINNER },
      { flag: '--hh', name: 'Hide Chars', description: 'Hide by character count', difficulty: Difficulty.BEGINNER },
      { flag: '-d', name: 'POST Data', description: 'POST body data with FUZZ', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-H', name: 'Header', description: 'Custom header: -H "Cookie: FUZZ"', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-z', name: 'Payload', description: 'Payload type: file, range, list', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-t', name: 'Threads', description: 'Concurrent connections', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'Directory Fuzzing', command: 'wfuzz -w /usr/share/seclists/Discovery/Web-Content/common.txt --hc 404 http://target.htb/FUZZ', explanation: 'Fuzz directories. FUZZ keyword is replaced by each word. Hide 404s.' },
    { title: 'Subdomain Fuzzing', command: 'wfuzz -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt --hc 404 -H "Host: FUZZ.target.htb" http://target.htb', explanation: 'Discover virtual hosts by fuzzing the Host header.' },
    { title: 'File Extension Fuzzing', command: 'wfuzz -w /usr/share/seclists/Discovery/Web-Content/common.txt --hc 404 http://target.htb/FUZZ.php', explanation: 'Fuzz for PHP files.' },
  ],
  intermediateUsage: [
    { title: 'POST Parameter Fuzzing', command: 'wfuzz -w passwords.txt -d "username=admin&password=FUZZ" --hc 403 http://target.htb/login', explanation: 'Brute-force login by fuzzing the password field.' },
    { title: 'Multi-Position (User + Pass)', command: 'wfuzz -z file,users.txt -z file,passwords.txt -d "user=FUZZ&pass=FUZ2Z" --hc 403 http://target.htb/login', explanation: 'Fuzz two positions simultaneously. FUZZ = first wordlist, FUZ2Z = second.' },
    { title: 'Filter by Response Size', command: 'wfuzz -w wordlist.txt --hh 1234 http://target.htb/api?param=FUZZ', explanation: 'Hide responses with exactly 1234 characters (the default error page). Shows only unique responses.' },
  ],
  commonMistakes: [
    { mistake: 'Not using response filtering', why: 'Without filtering, every response is shown including 404s and defaults.', fix: 'Always use --hc 404 at minimum. Use --hh to hide by char count for APIs.' },
    { mistake: 'Using wfuzz for simple directory brute-force', why: 'ffuf and gobuster are faster for basic directory fuzzing.', fix: 'Use wfuzz when you need multi-position, header, or POST fuzzing. Use ffuf/gobuster for simple dirs.' },
  ],
  seeAlso: { tools: ['ffuf', 'gobuster', 'burpsuite', 'arjun'], technologies: [], externalLinks: [] },
};
