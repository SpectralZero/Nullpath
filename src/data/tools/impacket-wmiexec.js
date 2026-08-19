// NullPath Tool — Impacket-WMIExec (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'impacket-wmiexec', name: 'Impacket-WMIExec', category: ToolCategory.SMB_WINDOWS, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/fortra/impacket', github: 'https://github.com/fortra/impacket',
  attackPhases: [AttackPhase.FOOTHOLD, AttackPhase.POST_EXPLOIT],
  whatItIs: {
    oneLiner: 'Stealthy remote execution via WMI — semi-interactive shell without service creation.',
    longDescription: 'WMIExec uses Windows Management Instrumentation (WMI) for remote command execution. Unlike PSExec (which creates a service), WMIExec operates through WMI — making it stealthier. It provides a semi-interactive shell as the authenticated user (not SYSTEM). Part of the Impacket suite.',
    keyCapabilities: [
      'Semi-interactive shell via WMI', 'Stealthier than PSExec (no service creation)', 'Pass-the-hash support',
      'Kerberos authentication', 'Single command execution', 'Less AV/EDR detection than PSExec',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install impacket-scripts', notes: 'Pre-installed as wmiexec.py' }], verifyCommand: 'wmiexec.py -h', requiredPrivileges: 'Admin creds on target' },
  coreConcepts: [
    { name: 'Exec Tool Comparison', items: [
      { flag: 'psexec.py', name: 'PSExec', description: 'Creates service → SYSTEM shell. Noisiest.', difficulty: Difficulty.BEGINNER },
      { flag: 'wmiexec.py', name: 'WMIExec', description: 'Uses WMI → Admin shell. Moderate stealth.', difficulty: Difficulty.BEGINNER },
      { flag: 'smbexec.py', name: 'SMBExec', description: 'Uses SMB → SYSTEM shell. No binary upload.', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'atexec.py', name: 'AtExec', description: 'Uses Task Scheduler → single command. Stealthiest.', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Interactive Shell', command: 'wmiexec.py domain/admin:password@10.10.10.x', explanation: 'Get a semi-interactive shell as the authenticated user.', output: 'Impacket v0.11.0\n[*] SMBv3.0 dialect used\nC:\\> whoami\ndomain\\admin\nC:\\> hostname\nDC01' },
    { title: 'Pass-the-Hash', command: 'wmiexec.py -hashes aad3b435b51404eeaad3b435b51404ee:NTLM_HASH admin@10.10.10.x', explanation: 'Authenticate with NTLM hash — no password cracking needed.' },
    { title: 'Single Command', command: 'wmiexec.py domain/admin:password@10.10.10.x "whoami /all"', explanation: 'Execute a single command without interactive shell.' },
  ],
  intermediateUsage: [
    { title: 'When PSExec Fails', command: '# PSExec blocked? Try alternatives:\nwmiexec.py domain/admin:password@10.10.10.x\n# Still blocked? Try:\natexec.py domain/admin:password@10.10.10.x "whoami"\n# Or:\nsmbexec.py domain/admin:password@10.10.10.x', explanation: 'When one method is blocked, try others. Each uses a different Windows subsystem.' },
    { title: 'Kerberos Authentication', command: 'export KRB5CCNAME=admin.ccache\nwmiexec.py -k -no-pass admin@dc01.domain.htb', explanation: 'Use Kerberos ticket for authentication instead of password/hash.' },
  ],
  commonMistakes: [
    { mistake: 'Expecting SYSTEM shell', why: 'WMIExec gives a shell as the authenticated user, not SYSTEM.', fix: 'Use psexec.py if you need SYSTEM. Use wmiexec.py when stealth matters more.' },
    { mistake: 'Not trying when PSExec is blocked', why: 'Defenders often block PSExec but forget WMI.', fix: 'Try this order: wmiexec → smbexec → atexec → dcomexec → psexec' },
  ],
  seeAlso: { tools: ['impacket-psexec', 'crackmapexec', 'evil-winrm'], technologies: [], externalLinks: [] },
};
