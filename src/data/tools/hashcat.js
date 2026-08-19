// NullPath Tool — Hashcat (Tier 1 Depth Upgrade)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'hashcat', name: 'Hashcat', category: ToolCategory.PASSWORD, tier: ToolTier.TIER_1,
  platforms: ['Linux', 'Windows'], website: 'https://hashcat.net', github: 'https://github.com/hashcat/hashcat',
  attackPhases: [AttackPhase.POST_EXPLOIT],
  whatItIs: {
    oneLiner: 'GPU-accelerated password cracker — fastest offline hash cracker available.',
    longDescription: 'Hashcat is the world\'s fastest offline password recovery tool, supporting 350+ hash types with GPU acceleration. It can crack NTLM, Kerberos TGS, WPA, bcrypt, and virtually any hash type encountered in penetration testing. Multiple attack modes: dictionary, combinator, brute-force, and rule-based.',
    keyCapabilities: [
      'GPU-accelerated cracking (NVIDIA CUDA, OpenCL)', '350+ hash types supported', 'Rule-based attack engine',
      'Multiple attack modes (dictionary, brute-force, combinator)', 'Distributed cracking support',
      'Resume/checkpoint interrupted sessions', 'Potfile to track cracked hashes',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install hashcat', notes: 'Pre-installed' }, { platform: 'Windows', command: 'Download from hashcat.net/hashcat/', notes: 'Best GPU performance on Windows' }], verifyCommand: 'hashcat --version', requiredPrivileges: 'None (GPU drivers required)' },
  coreConcepts: [
    { name: 'Attack Modes', items: [
      { flag: '-a 0', name: 'Dictionary', description: 'Straight wordlist attack', difficulty: Difficulty.BEGINNER },
      { flag: '-a 1', name: 'Combinator', description: 'Combines two wordlists: word1+word2', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-a 3', name: 'Brute-Force/Mask', description: 'Try all combinations matching a pattern', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-a 6', name: 'Hybrid', description: 'Wordlist + mask: password?d?d?d', difficulty: Difficulty.INTERMEDIATE },
    ]},
    { name: 'Common Hash Modes (-m)', items: [
      { flag: '-m 0', name: 'MD5', description: 'MD5 hash', difficulty: Difficulty.BEGINNER },
      { flag: '-m 1000', name: 'NTLM', description: 'Windows NTLM hash (SAM dump)', difficulty: Difficulty.BEGINNER },
      { flag: '-m 1800', name: 'SHA-512 crypt', description: 'Linux shadow file ($6$)', difficulty: Difficulty.BEGINNER },
      { flag: '-m 3200', name: 'bcrypt', description: 'bcrypt ($2*$)', difficulty: Difficulty.BEGINNER },
      { flag: '-m 13100', name: 'Kerberos TGS', description: 'Kerberoasting tickets', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-m 18200', name: 'AS-REP', description: 'AS-REP roasting tickets', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-m 5600', name: 'NetNTLMv2', description: 'Captured NTLMv2 challenge/response', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-m 22000', name: 'WPA-PBKDF2', description: 'WiFi WPA/WPA2 handshakes', difficulty: Difficulty.INTERMEDIATE },
    ]},
    { name: 'Key Flags', items: [
      { flag: '-r', name: 'Rules', description: 'Apply mutation rules: -r rules/best64.rule', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--force', name: 'Force', description: 'Skip warnings (use with care)', difficulty: Difficulty.BEGINNER },
      { flag: '-o', name: 'Output', description: 'Output cracked hashes to file', difficulty: Difficulty.BEGINNER },
      { flag: '--show', name: 'Show', description: 'Show already-cracked hashes from potfile', difficulty: Difficulty.BEGINNER },
      { flag: '-O', name: 'Optimized', description: 'Use optimized kernels (faster, max 31 chars)', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-w 3', name: 'Workload', description: 'Workload profile: 1=low, 3=high, 4=nightmare', difficulty: Difficulty.INTERMEDIATE },
    ]},
    { name: 'Mask Charset', items: [
      { flag: '?l', name: 'Lowercase', description: 'a-z', difficulty: Difficulty.INTERMEDIATE },
      { flag: '?u', name: 'Uppercase', description: 'A-Z', difficulty: Difficulty.INTERMEDIATE },
      { flag: '?d', name: 'Digits', description: '0-9', difficulty: Difficulty.INTERMEDIATE },
      { flag: '?s', name: 'Special', description: '!@#$%^&*...', difficulty: Difficulty.INTERMEDIATE },
      { flag: '?a', name: 'All', description: '?l?u?d?s combined', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Crack NTLM Hash', command: 'hashcat -m 1000 hash.txt /usr/share/wordlists/rockyou.txt -o cracked.txt', explanation: 'Standard dictionary attack against NTLM hash from SAM dump.', output: 'aad3b435b51404ee:password123\nSession..........: hashcat\nStatus...........: Cracked' },
    { title: 'Crack Linux Shadow Hash', command: 'hashcat -m 1800 hash.txt /usr/share/wordlists/rockyou.txt', explanation: 'Crack SHA-512 crypt hashes from /etc/shadow.' },
    { title: 'Show Previously Cracked', command: 'hashcat -m 1000 hash.txt --show', explanation: 'Check if the hash was already cracked in a previous session.' },
  ],
  intermediateUsage: [
    { title: 'Dictionary + Rules', command: 'hashcat -m 1000 hash.txt /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/best64.rule', explanation: 'Apply rules to mutate each word: capitalize, append numbers, replace letters with symbols. Multiplies wordlist effectiveness.', tips: ['best64.rule: 64 mutations per word. For harder hashes: OneRuleToRuleThemAll.rule'] },
    { title: 'Kerberoasting', command: 'hashcat -m 13100 kerberoast.txt /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/best64.rule', explanation: 'Crack TGS tickets from Kerberoasting. Often weak service account passwords.' },
    { title: 'Brute-Force with Mask', command: 'hashcat -m 1000 hash.txt -a 3 ?u?l?l?l?l?d?d?d?s', explanation: 'Pattern: Uppercase + 4 lowercase + 3 digits + special. Matches patterns like "Admin123!"', caveats: ['Mask attacks grow exponentially. Keep mask short.'] },
    { title: 'Hybrid (Wordlist + Mask)', command: 'hashcat -m 1000 hash.txt -a 6 /usr/share/wordlists/rockyou.txt ?d?d?d', explanation: 'Append 3 digits to each dictionary word. Catches "password123", "admin456".' },
  ],
  htbRecipes: [
    { name: 'SAM Dump → Crack → PTH', frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER, commands: [
      { step: 1, command: 'secretsdump.py admin:password@10.10.10.x -outputfile sam', description: 'Dump SAM hashes' },
      { step: 2, command: 'hashcat -m 1000 sam.ntds /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/best64.rule', description: 'Crack NTLM hashes' },
      { step: 3, command: 'crackmapexec smb 10.10.10.x -u admin -H HASH', description: 'Pass-the-hash with uncracked hashes' },
    ], seenIn: ['HTB AD machines'] },
    { name: 'Kerberoast → DA', frequency: HTBFrequency.OCCASIONAL, difficulty: Difficulty.INTERMEDIATE, commands: [
      { step: 1, command: 'GetUserSPNs.py domain/user:pass -dc-ip 10.10.10.x -request -outputfile kerb.txt', description: 'Request Kerberos TGS tickets' },
      { step: 2, command: 'hashcat -m 13100 kerb.txt /usr/share/wordlists/rockyou.txt -r rules/best64.rule', description: 'Crack TGS tickets' },
    ], seenIn: ['HTB Active', 'HTB Sauna'] },
  ],
  commonMistakes: [
    { mistake: 'Wrong hash mode (-m)', why: 'Using -m 0 (MD5) for NTLM or vice versa. No results.', fix: 'Use hashcat --example-hashes to identify hash format, or hashid/hash-identifier.' },
    { mistake: 'Running on CPU only', why: '100x slower than GPU. Cracking takes hours instead of seconds.', fix: 'Install GPU drivers. On Windows: NVIDIA CUDA. On Linux: OpenCL or CUDA.' },
    { mistake: 'Using rockyou.txt without rules', why: 'Misses mutations like capitalize, append numbers, leet speak.', fix: 'Always add -r best64.rule minimum. For harder targets: -r OneRuleToRuleThemAll.rule' },
    { mistake: 'Not checking --show first', why: 'Re-cracking hashes that were already solved. Wasted GPU time.', fix: 'Always run hashcat -m MODE hash.txt --show before starting a new attack.' },
  ],
  seeAlso: { tools: ['john', 'hydra', 'crackmapexec', 'kerbrute'], technologies: [], externalLinks: [{ name: 'Hashcat Example Hashes', url: 'https://hashcat.net/wiki/doku.php?id=example_hashes' }] },
};
