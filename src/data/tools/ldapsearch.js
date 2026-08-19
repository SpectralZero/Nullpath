// NullPath Tool — ldapsearch (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'ldapsearch', name: 'ldapsearch', category: ToolCategory.ACTIVE_DIRECTORY, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: null, github: null,
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'LDAP query tool — extract users, groups, and AD objects directly from domain controllers.',
    longDescription: 'ldapsearch is a command-line LDAP client that queries directory services directly. Against Active Directory, it can extract users, groups, computers, OUs, GPOs, password policies, and more. Works with anonymous binding (when allowed) or authenticated queries. Essential when other tools fail.',
    keyCapabilities: [
      'Direct LDAP queries against AD', 'Anonymous and authenticated binding', 'Base DN auto-discovery',
      'Filter expressions for targeted queries', 'Attribute selection', 'LDAPS (SSL) support',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install ldap-utils', notes: 'Pre-installed' }], verifyCommand: 'ldapsearch -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-H', name: 'Host', description: 'LDAP URI: ldap://DC_IP or ldaps://DC_IP', difficulty: Difficulty.BEGINNER },
      { flag: '-x', name: 'Simple Auth', description: 'Use simple authentication (required)', difficulty: Difficulty.BEGINNER },
      { flag: '-b', name: 'Base DN', description: 'Search base: "DC=domain,DC=htb"', difficulty: Difficulty.BEGINNER },
      { flag: '-D', name: 'Bind DN', description: 'Authenticate as: "CN=user,DC=domain,DC=htb"', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-w', name: 'Password', description: 'Bind password', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-s', name: 'Scope', description: 'Search scope: base, one, sub', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Anonymous Base DN Discovery', command: 'ldapsearch -H ldap://10.10.10.x -x -s base namingcontexts', explanation: 'Discover the domain\'s base DN without credentials.', output: 'namingContexts: DC=domain,DC=htb\nnamingContexts: CN=Configuration,DC=domain,DC=htb', nextStep: 'Use discovered base DN for further queries.' },
    { title: 'Dump All Users', command: 'ldapsearch -H ldap://10.10.10.x -x -b "DC=domain,DC=htb" "(objectClass=user)" sAMAccountName description memberOf', explanation: 'List all AD users with their descriptions and group memberships.', tips: ['Check description fields — admins often put passwords there'] },
  ],
  intermediateUsage: [
    { title: 'Authenticated Query', command: 'ldapsearch -H ldap://10.10.10.x -x -D "user@domain.htb" -w "password" -b "DC=domain,DC=htb" "(objectClass=user)" sAMAccountName description', explanation: 'Query with valid credentials for more complete results.' },
    { title: 'Find Kerberoastable Users', command: 'ldapsearch -H ldap://10.10.10.x -x -b "DC=domain,DC=htb" "(&(objectClass=user)(servicePrincipalName=*))" sAMAccountName servicePrincipalName', explanation: 'Find accounts with SPNs set — targets for Kerberoasting.' },
    { title: 'Find AS-REP Roastable Users', command: 'ldapsearch -H ldap://10.10.10.x -x -b "DC=domain,DC=htb" "(&(objectClass=user)(userAccountControl:1.2.840.113556.1.4.803:=4194304))" sAMAccountName', explanation: 'Find accounts with "Do not require Kerberos pre-authentication" flag.' },
  ],
  commonMistakes: [
    { mistake: 'Forgetting -x flag', why: 'Without -x (simple auth), ldapsearch tries SASL which often fails.', fix: 'Always include -x for simple authentication.' },
    { mistake: 'Wrong Base DN format', why: 'Base DN uses DC= format, not domain.htb format.', fix: 'domain.htb → DC=domain,DC=htb' },
    { mistake: 'Not filtering results', why: 'Full LDAP dump is thousands of lines. Hard to find useful info.', fix: 'Use LDAP filters: (objectClass=user), (&(objectClass=user)(adminCount=1))' },
  ],
  seeAlso: { tools: ['bloodhound', 'powerview', 'crackmapexec', 'enum4linux-ng'], technologies: [], externalLinks: [] },
};
