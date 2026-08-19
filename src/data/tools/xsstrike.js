// NullPath Tool — XSStrike (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'xsstrike', name: 'XSStrike', category: ToolCategory.WEB_EXPLOIT, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/s0md3v/XSStrike', github: 'https://github.com/s0md3v/XSStrike',
  attackPhases: [AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'Advanced XSS detection suite — fuzzes and generates context-aware payloads.',
    longDescription: 'XSStrike is a cross-site scripting detection suite with four intelligent engines: a fuzzer, a crawling engine, a WAF fingerprinter, and a context-aware payload generator. It analyzes the response context to determine which characters are reflected and in what HTML context, then crafts appropriate payloads.',
    keyCapabilities: [
      'Context-aware payload generation', 'WAF detection and fingerprinting', 'Intelligent crawling',
      'DOM XSS detection', 'Blind XSS support', 'Multi-threading', 'Custom header support',
    ],
  },
  installation: { methods: [{ platform: 'Git', command: 'git clone https://github.com/s0md3v/XSStrike && cd XSStrike && pip3 install -r requirements.txt', notes: '' }], verifyCommand: 'python3 xsstrike.py -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-u', name: 'URL', description: 'Target URL with parameter: "http://target?q=test"', difficulty: Difficulty.BEGINNER },
      { flag: '--crawl', name: 'Crawl', description: 'Crawl target and test all parameters', difficulty: Difficulty.BEGINNER },
      { flag: '--fuzzer', name: 'Fuzzer', description: 'Fuzz to find WAF bypass payloads', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--blind', name: 'Blind XSS', description: 'Test for blind XSS with callback', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-d', name: 'POST Data', description: 'POST body data', difficulty: Difficulty.BEGINNER },
      { flag: '--headers', name: 'Headers', description: 'Custom headers as JSON', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-t', name: 'Threads', description: 'Number of threads', difficulty: Difficulty.BEGINNER },
      { flag: '--timeout', name: 'Timeout', description: 'Request timeout in seconds', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'Test URL Parameter', command: 'python3 xsstrike.py -u "http://target.htb/search?q=test"', explanation: 'Test the "q" parameter for XSS. XSStrike analyzes context and generates payloads.', output: '[~] Checking for DOM vulnerabilities\n[+] WAF Status: Offline\n[!] Reflections found: 1\n[~] Analysing reflections\n[~] Generating payloads\n[!] 6 payloads generated\n[POC] <script>confirm(1)</script>' },
    { title: 'Crawl and Test All', command: 'python3 xsstrike.py -u "http://target.htb" --crawl -l 3', explanation: 'Crawl 3 levels deep and test all discovered parameters for XSS.' },
  ],
  intermediateUsage: [
    { title: 'POST Parameter', command: 'python3 xsstrike.py -u "http://target.htb/comment" -d "msg=test" --blind', explanation: 'Test POST parameter for blind XSS.' },
    { title: 'Fuzzer Mode (WAF Bypass)', command: 'python3 xsstrike.py -u "http://target.htb/search?q=test" --fuzzer', explanation: 'Fuzz the target to discover which characters/tags bypass the WAF.' },
    { title: 'With Authentication', command: 'python3 xsstrike.py -u "http://target.htb/profile?name=test" --headers \'{"Cookie": "session=abc123"}\'', explanation: 'Test authenticated endpoints.' },
  ],
  commonMistakes: [
    { mistake: 'Only testing GET parameters', why: 'POST forms, headers, and cookies can also be XSS vectors.', fix: 'Test POST with -d, test different injection points systematically.' },
    { mistake: 'Assuming no XSS because automated scan found nothing', why: 'DOM XSS and stored XSS require manual verification.', fix: 'Always supplement automated scanning with manual browser-based testing.' },
  ],
  seeAlso: { tools: ['dalfox', 'burpsuite', 'ffuf'], technologies: [], externalLinks: [{ name: 'XSS Payloads', url: 'https://portswigger.net/web-security/cross-site-scripting/cheat-sheet' }] },
};
