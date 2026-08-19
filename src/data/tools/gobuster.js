// NullPath Tool — Gobuster (Tier 1 Depth Upgrade)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'gobuster', name: 'Gobuster', category: ToolCategory.WEB_ENUM, tier: ToolTier.TIER_1,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://github.com/OJ/gobuster', github: 'https://github.com/OJ/gobuster',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Fast directory/file/DNS/vhost brute-forcer written in Go.',
    longDescription: 'Gobuster brute-forces URIs (directories and files), DNS subdomains, virtual host names, and S3 buckets. Its Go implementation makes it significantly faster than Python-based alternatives. The go-to tool for directory discovery on web targets.',
    keyCapabilities: [
      'Directory and file brute-forcing (dir mode)',
      'DNS subdomain enumeration (dns mode)',
      'Virtual host discovery (vhost mode)',
      'S3 bucket enumeration (s3 mode)',
      'Custom file extension fuzzing',
      'Pattern-based expansion',
      'Wildcard detection',
    ],
  },
  installation: {
    methods: [
      { platform: 'Kali', command: 'sudo apt install gobuster', notes: 'Pre-installed' },
      { platform: 'Go', command: 'go install github.com/OJ/gobuster/v3@latest', notes: 'Latest version' },
    ],
    verifyCommand: 'gobuster -h',
    requiredPrivileges: 'None',
  },
  coreConcepts: [
    {
      name: 'Modes',
      items: [
        { flag: 'dir', name: 'Directory', description: 'Brute-force directories and files on web servers', difficulty: Difficulty.BEGINNER },
        { flag: 'dns', name: 'DNS', description: 'Enumerate subdomains', difficulty: Difficulty.BEGINNER },
        { flag: 'vhost', name: 'Virtual Host', description: 'Find virtual hosts by fuzzing Host header', difficulty: Difficulty.INTERMEDIATE },
        { flag: 's3', name: 'S3 Buckets', description: 'Enumerate open S3 buckets', difficulty: Difficulty.INTERMEDIATE },
        { flag: 'fuzz', name: 'Fuzz', description: 'Generic fuzzing with FUZZ keyword', difficulty: Difficulty.INTERMEDIATE },
      ],
    },
    {
      name: 'Key Flags',
      items: [
        { flag: '-u', name: 'URL', description: 'Target URL', difficulty: Difficulty.BEGINNER },
        { flag: '-w', name: 'Wordlist', description: 'Path to wordlist', difficulty: Difficulty.BEGINNER },
        { flag: '-x', name: 'Extensions', description: 'File extensions to try: -x php,html,txt', difficulty: Difficulty.BEGINNER },
        { flag: '-t', name: 'Threads', description: 'Number of concurrent threads (default 10)', difficulty: Difficulty.BEGINNER },
        { flag: '-s', name: 'Status Codes', description: 'Positive status codes: -s 200,204,301', difficulty: Difficulty.BEGINNER },
        { flag: '-b', name: 'Blacklist', description: 'Negative status codes to ignore', difficulty: Difficulty.BEGINNER },
        { flag: '-o', name: 'Output', description: 'Save output to file', difficulty: Difficulty.BEGINNER },
        { flag: '-k', name: 'Skip TLS', description: 'Skip TLS certificate verification', difficulty: Difficulty.BEGINNER },
        { flag: '-r', name: 'Follow Redirects', description: 'Follow HTTP redirects', difficulty: Difficulty.BEGINNER },
        { flag: '-H', name: 'Header', description: 'Custom header: -H "Authorization: Bearer TOKEN"', difficulty: Difficulty.INTERMEDIATE },
        { flag: '-c', name: 'Cookie', description: 'Set cookies for authenticated scanning', difficulty: Difficulty.INTERMEDIATE },
        { flag: '-p', name: 'Pattern', description: 'Pattern file for dynamic expansion', difficulty: Difficulty.ADVANCED },
      ],
    },
  ],
  beginnerUsage: [
    {
      title: 'Standard Directory Scan',
      command: 'gobuster dir -u http://target.htb -w /usr/share/wordlists/dirbuster/directory-list-2.3-medium.txt -o dirs.txt',
      explanation: 'Brute-force directories using medium wordlist. Always save output with -o.',
      output: '/admin                (Status: 301) [Size: 0]\n/uploads              (Status: 301) [Size: 0]\n/backup               (Status: 200) [Size: 1234]',
      nextStep: 'Check /admin for login pages, /backup for sensitive files.',
    },
    {
      title: 'With File Extensions',
      command: 'gobuster dir -u http://target.htb -w /usr/share/seclists/Discovery/Web-Content/raft-medium-files.txt -x php,html,txt,bak,old -o files.txt',
      explanation: 'Find files with specific extensions. Critical for finding PHP scripts, backup files, config files.',
      tips: ['Always try .bak, .old, .swp — backup files often contain credentials'],
      nextStep: 'Read any .txt, .bak, .old files — they often contain passwords or config.',
    },
    {
      title: 'Subdomain Enumeration',
      command: 'gobuster dns -d target.com -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt -o subs.txt',
      explanation: 'Discover subdomains via DNS brute-force.',
    },
  ],
  intermediateUsage: [
    {
      title: 'Virtual Host Discovery',
      command: 'gobuster vhost -u http://target.htb -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt --append-domain',
      explanation: 'Find virtual hosts by fuzzing the Host header. Essential when only one IP but multiple sites.',
      tips: ['Use --append-domain for gobuster v3.6+', 'Filter by response size to eliminate false positives'],
    },
    {
      title: 'Authenticated Scanning',
      command: 'gobuster dir -u http://target.htb/dashboard -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt -c "session=abc123" -x php',
      explanation: 'Scan behind authentication using session cookies.',
    },
    {
      title: 'Custom Headers (API Scanning)',
      command: 'gobuster dir -u http://target.htb/api -w /usr/share/seclists/Discovery/Web-Content/api/api-endpoints.txt -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json"',
      explanation: 'Scan API endpoints with auth headers.',
    },
  ],
  advancedUsage: [
    {
      title: 'Pattern-Based Expansion',
      command: 'gobuster dir -u http://target.htb -w wordlist.txt -p pattern.txt',
      explanation: 'Pattern file expands each word: {GOBUSTER}/v1, {GOBUSTER}/v2 multiplies wordlist coverage.',
      caveats: ['Creates N × M combinations — can be very slow with large wordlists'],
    },
  ],
  htbRecipes: [
    {
      name: 'Find Hidden Admin Panel',
      frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER,
      commands: [
        { step: 1, command: 'gobuster dir -u http://target.htb -w /usr/share/seclists/Discovery/Web-Content/raft-medium-directories.txt -o dirs.txt', description: 'Directory brute-force' },
        { step: 2, command: 'gobuster dir -u http://target.htb -w /usr/share/seclists/Discovery/Web-Content/raft-medium-files.txt -x php,html -o files.txt', description: 'File brute-force with extensions' },
      ],
      seenIn: ['Most HTB Easy/Medium web boxes'],
    },
    {
      name: 'VHost → New Attack Surface',
      frequency: HTBFrequency.COMMON, difficulty: Difficulty.INTERMEDIATE,
      commands: [
        { step: 1, command: 'gobuster vhost -u http://target.htb -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt --append-domain', description: 'Discover virtual hosts' },
        { step: 2, command: 'echo "10.10.10.x dev.target.htb" | sudo tee -a /etc/hosts', description: 'Add discovered vhost to /etc/hosts' },
      ],
      seenIn: ['HTB machines with multiple vhosts'],
    },
  ],
  commonMistakes: [
    { mistake: 'Using only one wordlist', why: 'Different wordlists find different things. directory-list misses files, raft misses directories.', fix: 'Run directories AND files wordlists. Try SecLists raft-medium-directories + raft-medium-files.' },
    { mistake: 'Forgetting file extensions', why: 'Without -x, you only find directories. You miss .php, .txt, .bak files.', fix: 'Always use -x with common extensions for the tech stack.' },
    { mistake: 'Not checking for vhosts', why: 'Many HTB machines have hidden virtual hosts on the same IP.', fix: 'Always run gobuster vhost when you have a hostname.' },
    { mistake: 'Too many threads on slow targets', why: 'Overwhelms the target, causes dropped connections and missed results.', fix: 'Default 10 threads is usually fine. Use -t 50 only on fast targets.' },
  ],
  seeAlso: { tools: ['ffuf', 'dirb', 'wfuzz', 'feroxbuster'], technologies: [], externalLinks: [{ name: 'SecLists Wordlists', url: 'https://github.com/danielmiessler/SecLists' }] },
};
