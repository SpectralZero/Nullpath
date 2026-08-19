// NullPath Tool — Arjun (Tier 1 Depth Upgrade)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'arjun', name: 'Arjun', category: ToolCategory.WEB_ENUM, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://github.com/s0md3v/Arjun', github: 'https://github.com/s0md3v/Arjun',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'HTTP parameter discovery suite — finds hidden GET/POST/JSON parameters.',
    longDescription: 'Arjun discovers hidden HTTP parameters by brute-forcing them with a curated wordlist. Unlike directory brute-forcers, Arjun focuses on finding query parameters that may expose additional functionality, IDOR vulnerabilities, or debug endpoints. It supports GET, POST, JSON, and XML parameter types and uses intelligent response comparison to detect valid parameters.',
    keyCapabilities: [
      'Hidden GET/POST parameter discovery', 'JSON body parameter discovery', 'XML parameter discovery',
      'Intelligent response comparison (not just status codes)', 'Built-in parameter wordlist (25k+)',
      'Rate limiting and delay support', 'Output in JSON/Burp format',
    ],
  },
  installation: { methods: [{ platform: 'pip', command: 'pip3 install arjun', notes: '' }, { platform: 'Kali', command: 'sudo apt install arjun', notes: 'May be older version' }], verifyCommand: 'arjun -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-u', name: 'URL', description: 'Target URL to discover parameters for', difficulty: Difficulty.BEGINNER },
      { flag: '-m', name: 'Method', description: 'HTTP method: GET, POST, JSON, XML', difficulty: Difficulty.BEGINNER },
      { flag: '-w', name: 'Wordlist', description: 'Custom parameter wordlist', difficulty: Difficulty.BEGINNER },
      { flag: '-oJ', name: 'Output JSON', description: 'Save results as JSON', difficulty: Difficulty.BEGINNER },
      { flag: '-oB', name: 'Output Burp', description: 'Save as Burp-compatible request', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-t', name: 'Threads', description: 'Number of concurrent threads', difficulty: Difficulty.BEGINNER },
      { flag: '--headers', name: 'Headers', description: 'Custom headers as JSON', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-d', name: 'Delay', description: 'Delay between requests (rate limiting)', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--stable', name: 'Stable Mode', description: 'Use only stable comparison techniques', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Discover GET Parameters', command: 'arjun -u http://target.htb/api/endpoint', explanation: 'Discover hidden GET parameters. Arjun uses its built-in 25k wordlist automatically.', output: '[*] Probing the target for stability\n[*] Analysing HTTP response for anomalies\n[+] Valid parameter found: debug\n[+] Valid parameter found: admin\n[+] Valid parameter found: id', nextStep: 'Try accessing with discovered params: curl "http://target.htb/api/endpoint?debug=true"' },
    { title: 'Discover POST Parameters', command: 'arjun -u http://target.htb/api/login -m POST', explanation: 'Discover hidden POST body parameters.' },
    { title: 'Discover JSON Parameters', command: 'arjun -u http://target.htb/api/user -m JSON', explanation: 'Find hidden fields in JSON API endpoints. Often reveals admin/role/debug parameters.' },
  ],
  intermediateUsage: [
    { title: 'With Authentication', command: 'arjun -u http://target.htb/dashboard -m GET --headers \'{"Cookie": "session=abc123"}\'', explanation: 'Scan authenticated endpoints by passing session cookies.' },
    { title: 'Custom Wordlist', command: 'arjun -u http://target.htb/api -w /usr/share/seclists/Discovery/Web-Content/burp-parameter-names.txt', explanation: 'Use SecLists parameter wordlist for broader coverage.' },
    { title: 'Export for Burp', command: 'arjun -u http://target.htb/api -oB burp_request.txt', explanation: 'Export discovered parameters in Burp-compatible format for further testing.' },
  ],
  htbRecipes: [
    { name: 'API Parameter Discovery → IDOR', frequency: HTBFrequency.OCCASIONAL, difficulty: Difficulty.INTERMEDIATE, commands: [
      { step: 1, command: 'arjun -u http://target.htb/api/user -m GET -oJ params.json', description: 'Discover hidden API parameters' },
      { step: 2, command: 'curl "http://target.htb/api/user?id=1&admin=true"', description: 'Test discovered params for IDOR/privesc' },
    ], seenIn: ['HTB API-focused boxes'] },
  ],
  commonMistakes: [
    { mistake: 'Only testing GET parameters', why: 'POST, JSON, and XML endpoints may have different hidden parameters.', fix: 'Test all methods: -m GET, -m POST, -m JSON.' },
    { mistake: 'Not passing authentication', why: 'Unauthenticated scans miss parameters behind login.', fix: 'Use --headers with session cookies.' },
    { mistake: 'Ignoring rate-limited targets', why: 'Fast scanning triggers WAF or rate limiting, causing false negatives.', fix: 'Use -d 1 for 1-second delay, or --stable for conservative scanning.' },
  ],
  seeAlso: { tools: ['ffuf', 'burpsuite', 'wfuzz', 'param-miner'], technologies: [], externalLinks: [] },
};
