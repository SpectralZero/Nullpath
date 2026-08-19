// NullPath Tool — Hydra (Tier 1 Depth Upgrade)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'hydra', name: 'Hydra', category: ToolCategory.PASSWORD, tier: ToolTier.TIER_1,
  platforms: ['Linux'], website: 'https://github.com/vanhauser-thc/thc-hydra', github: 'https://github.com/vanhauser-thc/thc-hydra',
  attackPhases: [AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'Fast online login brute-forcer — 50+ protocols supported.',
    longDescription: 'THC-Hydra performs fast, parallel login brute-force attacks against remote services. Supports SSH, FTP, HTTP-POST, HTTP-GET, SMB, RDP, MySQL, PostgreSQL, VNC, and 50+ other protocols. The standard tool for online password attacks.',
    keyCapabilities: [
      '50+ supported protocols', 'Parallel connection support (up to 64)', 'Username and password lists',
      'HTTP form brute-force (POST and GET)', 'Resume interrupted attacks', 'SSL/TLS support',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install hydra', notes: 'Pre-installed' }], verifyCommand: 'hydra -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Syntax', items: [
      { flag: '-l / -L', name: 'Username', description: '-l single user, -L file of users', difficulty: Difficulty.BEGINNER },
      { flag: '-p / -P', name: 'Password', description: '-p single pass, -P file of passwords', difficulty: Difficulty.BEGINNER },
      { flag: '-t', name: 'Threads', description: 'Parallel tasks (default 16)', difficulty: Difficulty.BEGINNER },
      { flag: '-s', name: 'Port', description: 'Custom port if non-default', difficulty: Difficulty.BEGINNER },
      { flag: '-V', name: 'Verbose', description: 'Show each attempt', difficulty: Difficulty.BEGINNER },
      { flag: '-f', name: 'Stop on First', description: 'Stop after first valid credential', difficulty: Difficulty.BEGINNER },
      { flag: '-o', name: 'Output', description: 'Save results to file', difficulty: Difficulty.BEGINNER },
    ]},
    { name: 'HTTP Form Syntax', items: [
      { flag: 'http-post-form', name: 'POST Form', description: '"path:BODY:fail_string"', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'http-get-form', name: 'GET Form', description: '"path:PARAMS:fail_string"', difficulty: Difficulty.INTERMEDIATE },
      { flag: '^USER^ / ^PASS^', name: 'Placeholders', description: 'Replaced by user/pass in form data', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'SSH Brute-Force', command: 'hydra -l admin -P /usr/share/wordlists/rockyou.txt ssh://10.10.10.x -t 4 -f', explanation: 'Brute-force SSH with username admin. -t 4 is safe for SSH (rate limiting). -f stops on first hit.', output: '[22][ssh] host: 10.10.10.x   login: admin   password: password123', nextStep: 'ssh admin@target with discovered password.' },
    { title: 'FTP Brute-Force', command: 'hydra -L users.txt -P passwords.txt ftp://10.10.10.x -f', explanation: 'Try user/password combinations against FTP.' },
    { title: 'Simple Web Login', command: 'hydra -l admin -P /usr/share/wordlists/rockyou.txt 10.10.10.x http-post-form "/login:username=^USER^&password=^PASS^:Invalid credentials" -f', explanation: 'Brute-force a web login form. The third field is the FAILURE string — text that appears when login fails.' },
  ],
  intermediateUsage: [
    { title: 'HTTP Basic Auth', command: 'hydra -l admin -P passwords.txt 10.10.10.x http-get "/admin" -f', explanation: 'Brute-force HTTP Basic Authentication.' },
    { title: 'MySQL', command: 'hydra -l root -P passwords.txt mysql://10.10.10.x -f', explanation: 'Brute-force MySQL login (port 3306).' },
    { title: 'RDP', command: 'hydra -l administrator -P passwords.txt rdp://10.10.10.x -t 1', explanation: 'RDP brute-force. Use -t 1 — RDP is slow and locks accounts.', caveats: ['RDP accounts lock after 5 failed attempts by default'] },
    { title: 'Custom Port', command: 'hydra -l admin -P passwords.txt -s 2222 ssh://10.10.10.x -f', explanation: 'SSH on non-standard port 2222.' },
  ],
  htbRecipes: [
    { name: 'Web Form → SSH Chain', frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER, commands: [
      { step: 1, command: 'cewl -d 2 -m 5 -w custom.txt http://target.htb', description: 'Generate custom wordlist from website' },
      { step: 2, command: 'hydra -l admin -P custom.txt 10.10.10.x http-post-form "/login:user=^USER^&pass=^PASS^:F=Invalid" -f', description: 'Brute-force web login with custom list' },
      { step: 3, command: 'hydra -l admin -p found_password ssh://10.10.10.x', description: 'Try same password on SSH (password reuse)' },
    ], seenIn: ['HTB Easy machines with web + SSH'] },
  ],
  commonMistakes: [
    { mistake: 'Too many threads on SSH', why: 'SSH rate-limits connections. High threads = dropped connections.', fix: 'Use -t 4 for SSH. Use -t 16 for HTTP.' },
    { mistake: 'Wrong failure string for HTTP forms', why: 'Hydra needs to know what a FAILED login looks like.', fix: 'Inspect the login response in Burp. Use a unique string from the error message.' },
    { mistake: 'Using rockyou.txt for everything', why: 'rockyou has 14M entries. Takes forever against slow services.', fix: 'Use CeWL custom wordlists first. Only fall back to rockyou if nothing else works.' },
  ],
  seeAlso: { tools: ['medusa', 'crackmapexec', 'cewl', 'john'], technologies: [], externalLinks: [] },
};
