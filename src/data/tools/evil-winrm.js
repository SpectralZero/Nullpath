// ============================================================
// NullPath Tool — Evil-WinRM (Tier 1)
// ============================================================
import { ToolCategory, ToolTier, Difficulty, HTBFrequency } from '../schema.js';

export default {
  id: 'evil-winrm',
  name: 'Evil-WinRM',
  category: ToolCategory.SMB_WINDOWS,
  tier: ToolTier.TIER_1,
  platforms: ['Linux'],
  website: 'https://github.com/Hackplayers/evil-winrm',
  github: 'https://github.com/Hackplayers/evil-winrm',

  whatItIs: {
    oneLiner: 'The ultimate WinRM shell — interactive PowerShell with file transfer and module loading.',
    longDescription: 'Evil-WinRM provides an interactive PowerShell session over WinRM (port 5985/5986). It goes far beyond a basic shell: built-in file upload/download, PowerShell module loading, DLL injection, pass-the-hash support, and Kerberos authentication. It\'s the #1 way to get a shell on Windows in HTB/OSCP.',
    keyCapabilities: [
      'Interactive PowerShell session over WinRM',
      'Built-in upload/download commands',
      'Load PowerShell scripts and modules (.ps1)',
      'DLL injection into memory',
      'Pass-the-hash authentication',
      'Kerberos ticket authentication',
      'SSL/TLS support (port 5986)',
      'Command history and tab completion',
    ],
  },

  installation: {
    methods: [
      { platform: 'Kali', command: 'sudo apt install evil-winrm', notes: 'Pre-installed on Kali' },
      { platform: 'Gem', command: 'gem install evil-winrm', notes: 'Ruby gem installation' },
    ],
    verifyCommand: 'evil-winrm --help',
    requiredPrivileges: 'None (needs valid Windows credentials)',
  },

  coreConcepts: [
    {
      name: 'Connection Flags',
      items: [
        { flag: '-i', name: 'IP', description: 'Target IP address', difficulty: Difficulty.BEGINNER },
        { flag: '-u', name: 'Username', description: 'Windows username', difficulty: Difficulty.BEGINNER },
        { flag: '-p', name: 'Password', description: 'Password', difficulty: Difficulty.BEGINNER },
        { flag: '-H', name: 'Hash', description: 'NTLM hash for pass-the-hash', difficulty: Difficulty.INTERMEDIATE },
        { flag: '-s', name: 'Scripts Path', description: 'Local directory with .ps1 scripts to load', difficulty: Difficulty.INTERMEDIATE },
        { flag: '-e', name: 'Executables Path', description: 'Local directory with .exe files to upload', difficulty: Difficulty.INTERMEDIATE },
        { flag: '-S', name: 'SSL', description: 'Use SSL (port 5986)', difficulty: Difficulty.INTERMEDIATE },
        { flag: '-k', name: 'Kerberos', description: 'Use Kerberos authentication', difficulty: Difficulty.ADVANCED },
      ],
    },
    {
      name: 'In-Shell Commands',
      items: [
        { flag: 'upload', name: 'Upload File', description: 'upload /local/path /remote/path', difficulty: Difficulty.BEGINNER },
        { flag: 'download', name: 'Download File', description: 'download C:\\Users\\file.txt /local/path', difficulty: Difficulty.BEGINNER },
        { flag: 'menu', name: 'Help Menu', description: 'Show all available built-in commands', difficulty: Difficulty.BEGINNER },
        { flag: 'Bypass-4MSI', name: 'AMSI Bypass', description: 'Attempt to bypass AMSI (Antimalware Scan Interface)', difficulty: Difficulty.ADVANCED },
        { flag: 'Dll-Loader', name: 'DLL Injection', description: 'Load and inject a DLL into memory', difficulty: Difficulty.ADVANCED },
      ],
    },
  ],

  beginnerUsage: [
    { title: 'Basic Connection', command: 'evil-winrm -i 10.10.10.x -u user -p password', explanation: 'Connect to WinRM with username and password. You get an interactive PowerShell prompt.' },
    { title: 'Pass-the-Hash', command: 'evil-winrm -i 10.10.10.x -u administrator -H aad3b435b51404eeaad3b435b51404ee:hash', explanation: 'Authenticate with NTLM hash. No password needed.' },
    { title: 'Upload/Download Files', command: '# Inside evil-winrm session:\nupload /home/kali/winpeas.exe C:\\temp\\winpeas.exe\ndownload C:\\Users\\admin\\Desktop\\flag.txt /home/kali/flag.txt', explanation: 'Built-in file transfer without needing SMB or HTTP servers.' },
  ],

  intermediateUsage: [
    { title: 'Load PowerShell Scripts', command: 'evil-winrm -i 10.10.10.x -u user -p pass -s /opt/privesc-scripts/', explanation: 'Pre-load a directory of .ps1 scripts. Call them by name in the session.' },
    { title: 'Run WinPEAS', command: '# Inside session:\nupload /home/kali/winPEASx64.exe C:\\temp\\wp.exe\nC:\\temp\\wp.exe', explanation: 'Upload and run WinPEAS for privilege escalation enumeration.' },
  ],

  htbRecipes: [
    {
      name: 'WinRM Access → PrivEsc',
      frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER,
      commands: [
        { step: 1, command: 'crackmapexec winrm 10.10.10.x -u user -p pass', description: 'Verify WinRM access (Pwn3d!)' },
        { step: 2, command: 'evil-winrm -i 10.10.10.x -u user -p pass', description: 'Get interactive shell' },
        { step: 3, command: 'upload /home/kali/winPEASx64.exe C:\\temp\\wp.exe', description: 'Upload WinPEAS' },
        { step: 4, command: 'C:\\temp\\wp.exe', description: 'Run privesc enumeration' },
      ],
      seenIn: ['Sauna', 'Forest', 'Resolute', 'Monteverde'],
    },
  ],

  commonMistakes: [
    { mistake: 'User doesn\'t have WinRM access', why: 'Not all domain users can use WinRM. User must be in "Remote Management Users" group.', fix: 'Check with crackmapexec winrm first. Only Pwn3d! means you can connect.' },
    { mistake: 'Forgetting to use -H for hash (adding ":" prefix)', why: 'Evil-WinRM expects the full LM:NT hash format.', fix: 'Use: -H aad3b435b51404eeaad3b435b51404ee:actual_nt_hash' },
  ],

  seeAlso: { tools: ['crackmapexec', 'winpeas', 'bloodhound', 'metasploit'], technologies: ['winrm', 'active-directory'], externalLinks: [{ name: 'Evil-WinRM GitHub', url: 'https://github.com/Hackplayers/evil-winrm' }] },
};
