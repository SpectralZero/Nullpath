// NullPath Tool — SMBMap (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'smbmap', name: 'SMBMap', category: ToolCategory.SMB_WINDOWS, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/ShawnDEvans/smbmap', github: 'https://github.com/ShawnDEvans/smbmap',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'SMB share enumerator — maps share permissions and enables remote file browsing.',
    longDescription: 'SMBMap enumerates SMB shares across a network and reports permissions (READ, WRITE, NO ACCESS) for each share. Unlike smbclient which connects to one share at a time, smbmap gives a quick overview of all shares and their access levels. Supports file listing, downloading, uploading, and even command execution.',
    keyCapabilities: [
      'Share permission mapping (READ/WRITE/NO ACCESS)', 'Recursive file listing', 'File download/upload',
      'File content search', 'Remote command execution', 'Pass-the-hash support', 'Pattern-based file search',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install smbmap', notes: 'Pre-installed' }], verifyCommand: 'smbmap -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-H', name: 'Host', description: 'Target host', difficulty: Difficulty.BEGINNER },
      { flag: '-u / -p', name: 'Credentials', description: 'Username and password', difficulty: Difficulty.BEGINNER },
      { flag: '-r', name: 'List Files', description: 'List files in share: -r SHARE', difficulty: Difficulty.BEGINNER },
      { flag: '-R', name: 'Recursive List', description: 'Recursive file listing', difficulty: Difficulty.BEGINNER },
      { flag: '--download', name: 'Download', description: 'Download file: --download "SHARE\\path\\file"', difficulty: Difficulty.BEGINNER },
      { flag: '--upload', name: 'Upload', description: 'Upload file to share', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-x', name: 'Execute', description: 'Execute command on target', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--depth', name: 'Depth', description: 'Directory listing depth', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-A', name: 'Content Search', description: 'File content search pattern', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Map Share Permissions', command: 'smbmap -H 10.10.10.x', explanation: 'List all shares and your access level to each (null session).', output: '[+] IP: 10.10.10.x:445\tName: target.htb\n\tDisk      Permissions     Comment\n\t----      -----------     -------\n\tADMIN$    NO ACCESS       Remote Admin\n\tC$        NO ACCESS       Default share\n\tBackups   READ ONLY       Company Backups\n\tIPC$      READ ONLY       Remote IPC\n\tUsers     READ, WRITE     User directories', nextStep: 'Connect to writable shares: smbclient //10.10.10.x/Users -N' },
    { title: 'List Files in Share', command: 'smbmap -H 10.10.10.x -r Backups', explanation: 'List files in the Backups share.' },
    { title: 'With Credentials', command: 'smbmap -H 10.10.10.x -u admin -p password -d domain', explanation: 'Authenticated enumeration reveals more shares and permissions.' },
  ],
  intermediateUsage: [
    { title: 'Recursive File Listing', command: 'smbmap -H 10.10.10.x -R Backups --depth 5', explanation: 'Recursively list all files up to 5 levels deep.' },
    { title: 'Download Specific File', command: 'smbmap -H 10.10.10.x --download "Backups\\config.bak"', explanation: 'Download a specific file from a share.' },
    { title: 'Search File Content', command: 'smbmap -H 10.10.10.x -A "password" -R Users', explanation: 'Search for files containing "password" in the Users share.' },
    { title: 'Pass-the-Hash', command: 'smbmap -H 10.10.10.x -u admin -p "aad3b435b51404eeaad3b435b51404ee:NTLM_HASH"', explanation: 'Authenticate with NTLM hash.' },
  ],
  commonMistakes: [
    { mistake: 'Only checking with null session', why: 'Null sessions have limited access. Authenticated reveals much more.', fix: 'Once you have any credentials, re-run smbmap with -u and -p.' },
    { mistake: 'Not checking for WRITE access', why: 'Write access to web roots or script directories = code execution.', fix: 'If you see WRITE on any share, check if it\'s a web root or script directory.' },
  ],
  seeAlso: { tools: ['smbclient', 'crackmapexec', 'enum4linux-ng'], technologies: [], externalLinks: [] },
};
