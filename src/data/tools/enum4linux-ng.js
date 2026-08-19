// NullPath Tool — enum4linux-ng (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'enum4linux-ng', name: 'enum4linux-ng', category: ToolCategory.SMB_WINDOWS, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/cddmp/enum4linux-ng', github: 'https://github.com/cddmp/enum4linux-ng',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Next-gen Windows/Samba enumeration tool — users, shares, policies, and more.',
    longDescription: 'enum4linux-ng is a rewrite of the classic enum4linux tool. It enumerates Windows and Samba systems via SMB, RPC, and LDAP — extracting users, groups, shares, password policies, OS info, and more. The -ng version adds JSON output, better error handling, and LDAP support.',
    keyCapabilities: [
      'User enumeration via RID cycling', 'Share enumeration', 'Password policy extraction',
      'Group membership enumeration', 'OS information gathering', 'LDAP enumeration', 'JSON output',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install enum4linux-ng', notes: '' }, { platform: 'pip', command: 'pip3 install enum4linux-ng', notes: '' }], verifyCommand: 'enum4linux-ng -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-A', name: 'All', description: 'Run all enumeration modules', difficulty: Difficulty.BEGINNER },
      { flag: '-U', name: 'Users', description: 'Enumerate users', difficulty: Difficulty.BEGINNER },
      { flag: '-S', name: 'Shares', description: 'Enumerate shares', difficulty: Difficulty.BEGINNER },
      { flag: '-G', name: 'Groups', description: 'Enumerate groups', difficulty: Difficulty.BEGINNER },
      { flag: '-P', name: 'Policy', description: 'Get password policy', difficulty: Difficulty.BEGINNER },
      { flag: '-u / -p', name: 'Credentials', description: 'Username and password for auth', difficulty: Difficulty.BEGINNER },
      { flag: '-oJ', name: 'JSON Output', description: 'Save results as JSON', difficulty: Difficulty.BEGINNER },
      { flag: '-R', name: 'RID Cycling', description: 'Enumerate users via RID brute-force', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Full Enumeration', command: 'enum4linux-ng -A 10.10.10.x', explanation: 'Run all enumeration modules. Try null session first.', output: '[*] Target: 10.10.10.x\n[+] Shares: Backups, IPC$, ADMIN$\n[+] Users: administrator, guest, svc_admin, j.smith\n[+] Password Policy: Min length 7, Lockout threshold: 5\n[+] OS: Windows Server 2019', nextStep: 'Try smbclient to access discovered shares. Note password policy for brute-force limits.' },
    { title: 'Users Only', command: 'enum4linux-ng -U 10.10.10.x', explanation: 'Just enumerate users.' },
    { title: 'With Credentials', command: 'enum4linux-ng -A -u "user" -p "password" 10.10.10.x -oJ results.json', explanation: 'Authenticated enumeration reveals much more information.' },
  ],
  intermediateUsage: [
    { title: 'RID Cycling (User Enum)', command: 'enum4linux-ng -R 10.10.10.x', explanation: 'Discover users by brute-forcing RIDs (500-4999). Works even when user listing is restricted.' },
    { title: 'Password Policy Check', command: 'enum4linux-ng -P 10.10.10.x', explanation: 'Get password policy BEFORE brute-forcing. Know the lockout threshold to avoid locking accounts.' },
  ],
  commonMistakes: [
    { mistake: 'Not checking password policy first', why: 'Brute-forcing with a lockout policy of 3 attempts = locked accounts.', fix: 'Always: enum4linux-ng -P first. Then plan brute-force accordingly.' },
    { mistake: 'Not trying authenticated enum', why: 'Null sessions give limited info. Authenticated reveals groups, ACLs, policies.', fix: 'Once you have any credentials, re-run with -u and -p for complete enumeration.' },
  ],
  seeAlso: { tools: ['smbclient', 'smbmap', 'crackmapexec', 'rpcclient'], technologies: [], externalLinks: [] },
};
