// NullPath Tool — SMBClient (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'smbclient', name: 'smbclient', category: ToolCategory.SMB_WINDOWS, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: null, github: null,
  attackPhases: [AttackPhase.RECON, AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'SMB/CIFS client — browse and download files from Windows shares.',
    longDescription: 'smbclient is the Linux SMB client — like an FTP client for Windows file shares. It can list shares, connect to shares, browse directories, and download/upload files. Essential for initial enumeration of SMB services on HTB machines.',
    keyCapabilities: [
      'List available shares', 'Anonymous/null session access', 'Browse directories', 'Download/upload files',
      'Recursive download', 'Password and hash authentication',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install smbclient', notes: 'Pre-installed' }], verifyCommand: 'smbclient -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-L', name: 'List Shares', description: 'List available shares on target', difficulty: Difficulty.BEGINNER },
      { flag: '-N', name: 'No Password', description: 'Null session (no auth)', difficulty: Difficulty.BEGINNER },
      { flag: '-U', name: 'Username', description: 'Authenticate as user', difficulty: Difficulty.BEGINNER },
      { flag: '--pw-nt-hash', name: 'NT Hash', description: 'Pass-the-hash authentication', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-c', name: 'Command', description: 'Run command non-interactively', difficulty: Difficulty.INTERMEDIATE },
    ]},
    { name: 'Interactive Commands', items: [
      { flag: 'ls', name: 'List', description: 'List files in current directory', difficulty: Difficulty.BEGINNER },
      { flag: 'cd', name: 'Change Dir', description: 'Change directory', difficulty: Difficulty.BEGINNER },
      { flag: 'get', name: 'Download', description: 'Download a file: get file.txt', difficulty: Difficulty.BEGINNER },
      { flag: 'put', name: 'Upload', description: 'Upload a file: put shell.aspx', difficulty: Difficulty.BEGINNER },
      { flag: 'mget', name: 'Multi Get', description: 'Download multiple files: mget *', difficulty: Difficulty.BEGINNER },
      { flag: 'recurse; prompt; mget *', name: 'Download All', description: 'Download everything recursively', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'List Shares (Null Session)', command: 'smbclient -L //10.10.10.x -N', explanation: 'List available shares without credentials.', output: '\tSharename       Type      Comment\n\t---------       ----      -------\n\tADMIN$          Disk      Remote Admin\n\tC$              Disk      Default share\n\tBackups         Disk      Company Backups\n\tIPC$            IPC       Remote IPC', nextStep: 'Connect to non-default shares: smbclient //10.10.10.x/Backups -N' },
    { title: 'Connect to Share', command: 'smbclient //10.10.10.x/Backups -N', explanation: 'Connect to the Backups share anonymously. Use ls, cd, get to browse and download.' },
    { title: 'Connect with Credentials', command: 'smbclient //10.10.10.x/Users -U "domain\\\\username%password"', explanation: 'Connect with domain credentials.' },
  ],
  intermediateUsage: [
    { title: 'Download Everything', command: 'smbclient //10.10.10.x/Backups -N -c "recurse; prompt; mget *"', explanation: 'Download all files from a share recursively in one command.' },
    { title: 'Pass-the-Hash', command: 'smbclient //10.10.10.x/C$ -U admin --pw-nt-hash NTLM_HASH', explanation: 'Access shares using NTLM hash instead of password.' },
    { title: 'Upload Webshell', command: 'smbclient //10.10.10.x/wwwroot -U admin%password -c "put shell.aspx"', explanation: 'Upload a webshell to a web directory through SMB. Requires write access.' },
  ],
  htbRecipes: [
    { name: 'SMB Enum → Download → Credentials', frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER, commands: [
      { step: 1, command: 'smbclient -L //10.10.10.x -N', description: 'List all shares' },
      { step: 2, command: 'smbclient //10.10.10.x/Backups -N', description: 'Connect to interesting share' },
      { step: 3, command: 'recurse; prompt; mget *', description: 'Download all files' },
      { step: 4, command: 'grep -r "password" ./', description: 'Search downloaded files for credentials' },
    ], seenIn: ['HTB Bastion', 'HTB Access'] },
  ],
  commonMistakes: [
    { mistake: 'Not trying null sessions (-N)', why: 'Many SMB shares allow anonymous access. Always check first.', fix: 'Always try: smbclient -L //target -N before using credentials.' },
    { mistake: 'Not downloading everything', why: 'Manually browsing misses hidden files.', fix: 'Use: recurse; prompt; mget * to download everything, then search locally.' },
    { mistake: 'Forgetting to check ADMIN$ and C$', why: 'Admin shares indicate local admin access.', fix: 'If creds give access to ADMIN$ or C$ — you have admin. Use psexec.py.' },
  ],
  seeAlso: { tools: ['smbmap', 'crackmapexec', 'enum4linux-ng', 'impacket-psexec'], technologies: [], externalLinks: [] },
};
