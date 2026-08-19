// NullPath Tool — Medusa (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'medusa', name: 'Medusa', category: ToolCategory.PASSWORD, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: null, github: 'https://github.com/jmk-foofus/medusa',
  attackPhases: [AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'Speedy, parallel, modular login brute-forcer — alternative to Hydra.',
    longDescription: 'Medusa is a parallel, modular brute-forcing tool similar to Hydra. Its modular architecture means each protocol is a separate module, making it easily extensible. Supports HTTP, FTP, SSH, SMB, MySQL, MSSQL, and more. Often preferred over Hydra for its stability on certain protocols.',
    keyCapabilities: [
      'Parallel login brute-forcing', 'Modular protocol system', '20+ supported protocols',
      'Combo file support (user:pass per line)', 'Thread control per host',
      'Resume interrupted attacks', 'Target list support',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install medusa', notes: 'Pre-installed' }], verifyCommand: 'medusa -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-h', name: 'Host', description: 'Target host', difficulty: Difficulty.BEGINNER },
      { flag: '-H', name: 'Host File', description: 'File of target hosts', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-u / -U', name: 'Username', description: '-u single, -U file', difficulty: Difficulty.BEGINNER },
      { flag: '-p / -P', name: 'Password', description: '-p single, -P file', difficulty: Difficulty.BEGINNER },
      { flag: '-C', name: 'Combo File', description: 'user:pass combo file', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-M', name: 'Module', description: 'Protocol module: ssh, ftp, http, smb, etc.', difficulty: Difficulty.BEGINNER },
      { flag: '-t', name: 'Threads', description: 'Parallel login attempts per host', difficulty: Difficulty.BEGINNER },
      { flag: '-n', name: 'Port', description: 'Non-default port', difficulty: Difficulty.BEGINNER },
      { flag: '-f', name: 'Stop', description: 'Stop after first valid pair', difficulty: Difficulty.BEGINNER },
      { flag: '-d', name: 'List Modules', description: 'Display all available modules', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'SSH Brute-Force', command: 'medusa -h 10.10.10.x -u admin -P /usr/share/wordlists/rockyou.txt -M ssh -t 4 -f', explanation: 'Brute-force SSH login. -t 4 for safe threading on SSH.', output: 'ACCOUNT FOUND: [ssh] Host: 10.10.10.x User: admin Password: password123 [SUCCESS]' },
    { title: 'FTP Brute-Force', command: 'medusa -h 10.10.10.x -U users.txt -P passwords.txt -M ftp -f', explanation: 'Test multiple users against FTP.' },
    { title: 'List Available Modules', command: 'medusa -d', explanation: 'Show all supported protocol modules.' },
  ],
  intermediateUsage: [
    { title: 'Combo File', command: 'medusa -h 10.10.10.x -C creds.txt -M ssh', explanation: 'Use user:pass combo file. Each line is username:password. More efficient than U×P combinations.' },
    { title: 'Multiple Hosts', command: 'medusa -H hosts.txt -u admin -P passwords.txt -M smb -t 2', explanation: 'Brute-force SMB across multiple hosts simultaneously.' },
  ],
  commonMistakes: [
    { mistake: 'Using too many threads on SSH', why: 'SSH connections are slow and rate-limited.', fix: 'Use -t 4 for SSH. Higher values cause connection drops.' },
    { mistake: 'Not trying combo files', why: 'Testing every user against every password is N×M combinations.', fix: 'If you have suspected user:pass pairs, use -C combo file. Much faster.' },
  ],
  seeAlso: { tools: ['hydra', 'crackmapexec', 'kerbrute'], technologies: [], externalLinks: [] },
};
