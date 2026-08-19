// ============================================================
// NullPath Tool — WinPEAS (Tier 1)
// ============================================================
import { ToolCategory, ToolTier, Difficulty, HTBFrequency } from '../schema.js';

export default {
  id: 'winpeas',
  name: 'WinPEAS',
  category: ToolCategory.POST_EXPLOIT,
  tier: ToolTier.TIER_1,
  platforms: ['Windows'],
  website: 'https://github.com/carlospolop/PEASS-ng',
  github: 'https://github.com/carlospolop/PEASS-ng',

  whatItIs: {
    oneLiner: 'Windows Privilege Escalation Awesome Script — automated Windows privesc enumeration.',
    longDescription: 'WinPEAS enumerates every possible privilege escalation vector on Windows: token privileges, services, registry, scheduled tasks, stored credentials, and more. Like LinPEAS, it color-codes output to highlight critical findings. Available as both .exe (C#) and .bat versions.',
    keyCapabilities: [
      'Checks SeImpersonate, SeBackup, SeDebug and all token privileges',
      'Enumerates services (unquoted paths, weak permissions, DLL hijacking)',
      'Checks AlwaysInstallElevated registry keys',
      'Searches for stored credentials (PowerShell history, Unattend.xml, web.config)',
      'Scheduled task enumeration',
      'Network configuration and listening ports',
      'Color-coded output matching LinPEAS conventions',
    ],
  },

  installation: {
    methods: [
      { platform: 'Download', command: 'wget https://github.com/carlospolop/PEASS-ng/releases/latest/download/winPEASx64.exe', notes: 'Transfer to target via evil-winrm upload or HTTP' },
      { platform: '.bat version', command: 'wget https://github.com/carlospolop/PEASS-ng/releases/latest/download/winPEAS.bat', notes: 'Batch script version (no .NET required)' },
    ],
    verifyCommand: 'winPEASx64.exe --help',
    requiredPrivileges: 'Works as any user (more info with admin, but that defeats the purpose)',
  },

  coreConcepts: [
    {
      name: 'Color Legend',
      items: [
        { flag: 'RED/YELLOW', name: '95% PE Vector', description: 'Almost certainly a privesc path. Investigate immediately.', difficulty: Difficulty.BEGINNER },
        { flag: 'RED', name: 'Must Investigate', description: 'High priority finding.', difficulty: Difficulty.BEGINNER },
        { flag: 'CYAN', name: 'Users Info', description: 'Interesting user-related info.', difficulty: Difficulty.BEGINNER },
        { flag: 'GREEN', name: 'Normal Info', description: 'Standard enumeration data.', difficulty: Difficulty.BEGINNER },
      ],
    },
  ],

  beginnerUsage: [
    { title: 'Run Full Enumeration', command: 'winPEASx64.exe | tee output.txt', explanation: 'Run all checks and save output. Review for RED/YELLOW highlights.' },
    { title: 'Transfer and Run via Evil-WinRM', command: '# In evil-winrm session:\nupload /home/kali/winPEASx64.exe C:\\temp\\wp.exe\nC:\\temp\\wp.exe', explanation: 'Standard transfer method on HTB Windows machines.' },
    { title: 'Search Output', command: 'type output.txt | findstr /i "password credential token privilege"', explanation: 'Search saved output for key terms.' },
  ],

  htbRecipes: [
    {
      name: 'Windows PrivEsc Workflow',
      frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER,
      commands: [
        { step: 1, command: 'upload winPEASx64.exe C:\\temp\\wp.exe', description: 'Transfer WinPEAS to target' },
        { step: 2, command: 'C:\\temp\\wp.exe', description: 'Run full enumeration' },
        { step: 3, command: 'whoami /priv', description: 'Double-check token privileges manually' },
      ],
      seenIn: ['Nearly every Windows HTB machine'],
    },
  ],

  commonMistakes: [
    { mistake: 'Using x86 version on x64 Windows', why: 'x86 WinPEAS runs on x64 but misses some checks.', fix: 'Always use winPEASx64.exe on 64-bit systems.' },
    { mistake: 'AMSI blocks execution', why: 'Windows Defender AMSI may flag WinPEAS.', fix: 'Try the .bat version, or use AMSI bypass before running.' },
  ],

  seeAlso: { tools: ['linpeas', 'wesng', 'evil-winrm'], technologies: ['windows'], externalLinks: [{ name: 'PEASS-ng GitHub', url: 'https://github.com/carlospolop/PEASS-ng' }] },
};
