// ============================================================
// NullPath Tool — John the Ripper (Tier 1)
// ============================================================
import { ToolCategory, ToolTier, Difficulty, HTBFrequency } from '../schema.js';

export default {
  id: 'john',
  name: 'John the Ripper',
  category: ToolCategory.PASSWORD,
  tier: ToolTier.TIER_1,
  platforms: ['Linux', 'Windows', 'macOS'],
  website: 'https://www.openwall.com/john/',
  github: 'https://github.com/openwall/john',

  whatItIs: {
    oneLiner: 'Versatile password cracker — handles formats hashcat can\'t (SSH keys, ZIP, Office, KeePass).',
    longDescription: 'John the Ripper is a password cracking tool that complements hashcat. While hashcat excels at GPU-accelerated hash cracking, John shines with its *2john converter scripts that extract hashes from encrypted files (SSH keys, ZIP archives, Office docs, KeePass databases, etc.). The john + hashcat combo covers every cracking scenario.',
    keyCapabilities: [
      'CPU-based cracking (works everywhere, no GPU required)',
      '50+ *2john converters for extracting hashes from files',
      'SSH key cracking (ssh2john)',
      'ZIP/RAR/7z password cracking (zip2john, rar2john)',
      'Office document cracking (office2john)',
      'KeePass database cracking (keepass2john)',
      'Wordlist, incremental, and rule-based attacks',
    ],
  },

  installation: {
    methods: [
      { platform: 'Kali', command: 'sudo apt install john', notes: 'Pre-installed (jumbo version)' },
      { platform: 'Source', command: 'git clone https://github.com/openwall/john.git && cd john/src && ./configure && make -sj4', notes: 'Build jumbo for all formats' },
    ],
    verifyCommand: 'john --version',
    requiredPrivileges: 'None',
  },

  coreConcepts: [
    {
      name: 'Core Flags',
      items: [
        { flag: '--wordlist', name: 'Wordlist', description: 'Dictionary attack: --wordlist=/usr/share/wordlists/rockyou.txt', difficulty: Difficulty.BEGINNER },
        { flag: '--format', name: 'Hash Format', description: 'Specify hash format: --format=Raw-SHA256', difficulty: Difficulty.BEGINNER },
        { flag: '--rules', name: 'Rules', description: 'Apply mutation rules: --rules=best64', difficulty: Difficulty.INTERMEDIATE },
        { flag: '--show', name: 'Show Cracked', description: 'Display cracked passwords', difficulty: Difficulty.BEGINNER },
        { flag: '--incremental', name: 'Brute Force', description: 'Incremental (brute-force) mode', difficulty: Difficulty.INTERMEDIATE },
      ],
    },
    {
      name: 'Critical *2john Converters',
      items: [
        { flag: 'ssh2john', name: 'SSH Key', description: 'Extract hash from encrypted SSH private key', difficulty: Difficulty.BEGINNER },
        { flag: 'zip2john', name: 'ZIP Archive', description: 'Extract hash from password-protected ZIP', difficulty: Difficulty.BEGINNER },
        { flag: 'keepass2john', name: 'KeePass DB', description: 'Extract hash from .kdbx KeePass database', difficulty: Difficulty.BEGINNER },
        { flag: 'office2john', name: 'Office Doc', description: 'Extract hash from encrypted Office files', difficulty: Difficulty.BEGINNER },
        { flag: 'rar2john', name: 'RAR Archive', description: 'Extract hash from password-protected RAR', difficulty: Difficulty.BEGINNER },
        { flag: 'pfx2john', name: 'PFX/P12 Cert', description: 'Extract hash from certificate files', difficulty: Difficulty.INTERMEDIATE },
        { flag: 'gpg2john', name: 'GPG Key', description: 'Extract hash from GPG private key', difficulty: Difficulty.INTERMEDIATE },
      ],
    },
  ],

  beginnerUsage: [
    { title: 'Crack SSH Key Passphrase', command: 'ssh2john id_rsa > ssh_hash.txt\njohn --wordlist=/usr/share/wordlists/rockyou.txt ssh_hash.txt', explanation: 'Extract hash from encrypted SSH key, then crack it. One of the most common HTB scenarios.' },
    { title: 'Crack ZIP Password', command: 'zip2john protected.zip > zip_hash.txt\njohn --wordlist=/usr/share/wordlists/rockyou.txt zip_hash.txt', explanation: 'Crack password-protected ZIP files found during enumeration.' },
    { title: 'Crack KeePass Database', command: 'keepass2john database.kdbx > keepass_hash.txt\njohn --wordlist=/usr/share/wordlists/rockyou.txt keepass_hash.txt', explanation: 'Crack KeePass master password. Often contains credentials for other services.' },
    { title: 'Show Cracked Passwords', command: 'john --show hash_file.txt', explanation: 'Display all previously cracked passwords from john.pot.' },
  ],

  intermediateUsage: [
    { title: 'Crack with Rules', command: 'john --wordlist=/usr/share/wordlists/rockyou.txt --rules=best64 hash.txt', explanation: 'Apply mutation rules for better coverage.' },
    { title: 'Crack Linux Shadow', command: 'unshadow /etc/passwd /etc/shadow > unshadowed.txt\njohn --wordlist=/usr/share/wordlists/rockyou.txt unshadowed.txt', explanation: 'Combine passwd and shadow, then crack.' },
  ],

  htbRecipes: [
    {
      name: 'Encrypted File → Crack → Access',
      frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER,
      commands: [
        { step: 1, command: 'ssh2john id_rsa > hash.txt  # or zip2john, keepass2john', description: 'Extract hash from encrypted file' },
        { step: 2, command: 'john --wordlist=/usr/share/wordlists/rockyou.txt hash.txt', description: 'Crack with rockyou' },
        { step: 3, command: 'john --show hash.txt', description: 'View cracked password' },
        { step: 4, command: 'ssh -i id_rsa user@target', description: 'Use cracked passphrase' },
      ],
      seenIn: ['Brainfuck', 'Poison', 'Valentine', 'many more'],
    },
  ],

  commonMistakes: [
    { mistake: 'Using john instead of hashcat for large hash lists', why: 'john is CPU-only. hashcat with GPU is 100x+ faster for NTLM, MD5, SHA.', fix: 'Use john for *2john conversions (SSH, ZIP, KeePass). Use hashcat for bulk hash cracking.' },
    { mistake: 'Not checking john.pot for already-cracked hashes', why: 'john won\'t re-crack hashes already in its potfile.', fix: 'Use john --show to check, or delete ~/.john/john.pot to force re-crack.' },
  ],

  seeAlso: { tools: ['hashcat', 'hydra'], technologies: [], externalLinks: [{ name: 'John Wiki', url: 'https://www.openwall.com/john/doc/' }] },
};
