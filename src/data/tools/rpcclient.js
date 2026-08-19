// NullPath Tool — rpcclient (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'rpcclient', name: 'rpcclient', category: ToolCategory.SMB_WINDOWS, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: null, github: null,
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Windows RPC client — enumerate users, groups, and policies via MS-RPC.',
    longDescription: 'rpcclient connects to Windows RPC services to enumerate domain information. With null sessions, it can extract user lists, group memberships, password policies, and share information. Part of the Samba suite — available on all Linux systems.',
    keyCapabilities: [
      'User enumeration (enumdomusers)', 'Group enumeration (enumdomgroups)', 'User info lookup (queryuser)',
      'SID resolution (lookupnames/lookupsids)', 'Password policy extraction', 'Share listing',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install samba-common-bin', notes: 'Pre-installed' }], verifyCommand: 'rpcclient --version', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Commands', items: [
      { flag: 'enumdomusers', name: 'Users', description: 'List all domain users', difficulty: Difficulty.BEGINNER },
      { flag: 'enumdomgroups', name: 'Groups', description: 'List all domain groups', difficulty: Difficulty.BEGINNER },
      { flag: 'queryuser RID', name: 'User Info', description: 'Get user details by RID', difficulty: Difficulty.BEGINNER },
      { flag: 'querygroupmem RID', name: 'Group Members', description: 'List group members by group RID', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'getdompwinfo', name: 'Password Policy', description: 'Get domain password policy', difficulty: Difficulty.BEGINNER },
      { flag: 'lookupnames NAME', name: 'Resolve Name', description: 'Get SID from username', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'lookupsids SID', name: 'Resolve SID', description: 'Get username from SID', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'netshareenum', name: 'Shares', description: 'Enumerate network shares', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'Null Session User Enumeration', command: 'rpcclient -U "" -N 10.10.10.x\nrpcclient $> enumdomusers', explanation: 'Connect with null session and list all domain users.', output: 'user:[Administrator] rid:[0x1f4]\nuser:[Guest] rid:[0x1f5]\nuser:[svc_admin] rid:[0x44f]\nuser:[j.smith] rid:[0x450]' },
    { title: 'Get User Details', command: 'rpcclient $> queryuser 0x44f', explanation: 'Get detailed info about svc_admin (RID 0x44f) including description, logon count.' },
    { title: 'Password Policy', command: 'rpcclient $> getdompwinfo', explanation: 'Get password policy — minimum length, complexity requirements, lockout threshold.' },
  ],
  intermediateUsage: [
    { title: 'One-Liner Enumeration', command: 'rpcclient -U "" -N 10.10.10.x -c "enumdomusers" | grep -oP "\\[.*?\\]" | tr -d "[]" | sort -u', explanation: 'Extract clean username list in one command. Pipe directly to a file for spray attacks.' },
    { title: 'RID Cycling', command: 'for i in $(seq 500 1100); do rpcclient -U "" -N 10.10.10.x -c "queryuser 0x$(printf \"%x\" $i)" 2>/dev/null | grep "User Name"; done', explanation: 'Brute-force RIDs to find users when enumdomusers is restricted.' },
  ],
  commonMistakes: [
    { mistake: 'Not trying null sessions', why: 'Many Windows/Samba systems allow null sessions by default.', fix: 'Always try: rpcclient -U "" -N TARGET first.' },
    { mistake: 'Only using enumdomusers', why: 'Groups, shares, and password policy are equally valuable.', fix: 'Run: enumdomusers, enumdomgroups, getdompwinfo, netshareenum' },
  ],
  seeAlso: { tools: ['enum4linux-ng', 'smbclient', 'crackmapexec', 'ldapsearch'], technologies: [], externalLinks: [] },
};
