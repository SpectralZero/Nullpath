// NullPath Tool — ffuf (Tier 1 Depth Upgrade)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'ffuf', name: 'ffuf', category: ToolCategory.WEB_ENUM, tier: ToolTier.TIER_1,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://github.com/ffuf/ffuf', github: 'https://github.com/ffuf/ffuf',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Fast web fuzzer — directories, parameters, subdomains, and anything with FUZZ.',
    longDescription: 'ffuf (Fuzz Faster U Fool) is a fast web fuzzer written in Go. Unlike gobuster which only fuzzes URLs, ffuf can fuzz ANY part of an HTTP request — URL, headers, POST data, cookies. This makes it the most versatile web fuzzer available. The FUZZ keyword is placed wherever you want to inject wordlist entries.',
    keyCapabilities: [
      'Directory and file fuzzing', 'Subdomain/vhost fuzzing via Host header', 'POST parameter fuzzing',
      'Header fuzzing', 'Multi-position fuzzing (FUZZ, FUZZ2)', 'Response filtering by status, size, words, lines',
      'Recursion support', 'Output in JSON, CSV, HTML',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install ffuf', notes: 'Pre-installed' }, { platform: 'Go', command: 'go install github.com/ffuf/ffuf/v2@latest', notes: 'Latest' }], verifyCommand: 'ffuf -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Core Flags', items: [
      { flag: '-u', name: 'URL', description: 'Target URL with FUZZ keyword', difficulty: Difficulty.BEGINNER },
      { flag: '-w', name: 'Wordlist', description: 'Wordlist path: -w wordlist.txt', difficulty: Difficulty.BEGINNER },
      { flag: '-mc', name: 'Match Codes', description: 'Match status codes: -mc 200,301', difficulty: Difficulty.BEGINNER },
      { flag: '-fc', name: 'Filter Codes', description: 'Filter OUT status codes: -fc 404', difficulty: Difficulty.BEGINNER },
      { flag: '-fs', name: 'Filter Size', description: 'Filter by response size: -fs 1234', difficulty: Difficulty.BEGINNER },
      { flag: '-fw', name: 'Filter Words', description: 'Filter by word count: -fw 100', difficulty: Difficulty.BEGINNER },
      { flag: '-fl', name: 'Filter Lines', description: 'Filter by line count', difficulty: Difficulty.BEGINNER },
      { flag: '-H', name: 'Header', description: 'Custom header: -H "Host: FUZZ.target.htb"', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-X', name: 'Method', description: 'HTTP method: -X POST', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-d', name: 'Data', description: 'POST body: -d "user=FUZZ&pass=admin"', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-o', name: 'Output', description: 'Save output: -o results.json', difficulty: Difficulty.BEGINNER },
      { flag: '-t', name: 'Threads', description: 'Concurrent threads (default 40)', difficulty: Difficulty.BEGINNER },
      { flag: '-recursion', name: 'Recurse', description: 'Enable recursive fuzzing into discovered dirs', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Directory Fuzzing', command: 'ffuf -u http://target.htb/FUZZ -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt -mc 200,301,302 -o dirs.json', explanation: 'Standard directory brute-force. The FUZZ keyword is replaced by each word in the list.', output: 'admin                   [Status: 301, Size: 0, Words: 1]\nuploads                 [Status: 301, Size: 0, Words: 1]\nbackup                  [Status: 200, Size: 5432, Words: 123]' },
    { title: 'File Fuzzing with Extensions', command: 'ffuf -u http://target.htb/FUZZ -w /usr/share/seclists/Discovery/Web-Content/raft-medium-files.txt -e .php,.html,.txt,.bak -mc 200', explanation: 'Find files with specific extensions using -e flag.' },
    { title: 'Subdomain/VHost Fuzzing', command: 'ffuf -u http://target.htb -H "Host: FUZZ.target.htb" -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt -fs 0', explanation: 'Fuzz the Host header to find virtual hosts. -fs 0 filters empty responses.', tips: ['Run without -fs first to see default response size, then filter that size'] },
  ],
  intermediateUsage: [
    { title: 'POST Parameter Fuzzing', command: 'ffuf -u http://target.htb/login -X POST -d "username=admin&password=FUZZ" -H "Content-Type: application/x-www-form-urlencoded" -w passwords.txt -fc 401', explanation: 'Brute-force a login form. Filter out 401 (unauthorized) responses.' },
    { title: 'Multi-Position Fuzzing', command: 'ffuf -u http://target.htb/FUZZ -w usernames.txt:FUZZ -w passwords.txt:FUZZ2 -X POST -d "user=FUZZ&pass=FUZZ2" -fc 401', explanation: 'Fuzz two positions simultaneously. FUZZ and FUZZ2 iterate through their respective wordlists.' },
    { title: 'API Endpoint Discovery', command: 'ffuf -u http://target.htb/api/FUZZ -w /usr/share/seclists/Discovery/Web-Content/api/api-endpoints.txt -mc 200,403 -o api.json', explanation: 'Discover API routes. 403 responses indicate existing but restricted endpoints.' },
    { title: 'Filter by Response Size', command: 'ffuf -u http://target.htb/FUZZ -w wordlist.txt -fs 4242', explanation: 'When all 404 pages return the same size, filter that specific size. Shows only unique responses.' },
  ],
  htbRecipes: [
    { name: 'VHost Discovery → New Attack Surface', frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER, commands: [
      { step: 1, command: 'ffuf -u http://target.htb -H "Host: FUZZ.target.htb" -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt -fs 178', description: 'Discover vhosts (filter default page size)' },
      { step: 2, command: 'echo "10.10.10.x dev.target.htb" | sudo tee -a /etc/hosts', description: 'Add discovered vhost' },
      { step: 3, command: 'ffuf -u http://dev.target.htb/FUZZ -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt', description: 'Enumerate the new vhost' },
    ], seenIn: ['HTB machines with hidden vhosts'] },
  ],
  commonMistakes: [
    { mistake: 'Not filtering responses', why: 'Without filtering, you get thousands of false positives (custom 404 pages).', fix: 'Use -fs, -fc, -fw, -fl to filter noise. Run once without filters, note the default response size, then add -fs SIZE.' },
    { mistake: 'Using -mc "all" without filters', why: 'Shows every response including all 404s.', fix: 'Use -mc 200,301,302 OR -fc 404 — never both.' },
    { mistake: 'Forgetting to URL-encode POST data', why: 'POST parameters need proper Content-Type header.', fix: 'Add -H "Content-Type: application/x-www-form-urlencoded" for form data.' },
  ],
  seeAlso: { tools: ['gobuster', 'wfuzz', 'dirb', 'feroxbuster', 'arjun'], technologies: [], externalLinks: [] },
};
