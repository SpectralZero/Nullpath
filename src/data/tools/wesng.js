// NullPath Tool — WES-NG (Windows Exploit Suggester) Expanded
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'wesng', name: 'WES-NG', category: ToolCategory.POST_EXPLOIT, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows'], website: 'https://github.com/bitsadmin/wesng', github: 'https://github.com/bitsadmin/wesng',
  attackPhases: [AttackPhase.POST_EXPLOIT],
  whatItIs: {
    oneLiner: 'Windows Exploit Suggester — identifies missing patches and known kernel exploits.',
    longDescription: 'WES-NG (Windows Exploit Suggester - Next Generation) compares a target\'s systeminfo output against Microsoft\'s security bulletin database to identify missing patches. It then suggests relevant privilege escalation exploits. Updated fork of the original Windows Exploit Suggester with better accuracy.',
    keyCapabilities: [
      'Compares systeminfo against MS security bulletins', 'Identifies missing patches (KBs)',
      'Suggests kernel exploits with CVE references', 'Offline analysis (no target access needed)',
      'Updated vulnerability database', 'Severity filtering',
    ],
  },
  installation: { methods: [{ platform: 'pip', command: 'pip3 install wesng', notes: '' }, { platform: 'Git', command: 'git clone https://github.com/bitsadmin/wesng && cd wesng && python3 wes.py --update', notes: '' }], verifyCommand: 'wes.py -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Workflow', items: [
      { flag: 'systeminfo', name: 'Step 1: Collect', description: 'Run systeminfo on target → save to file', difficulty: Difficulty.BEGINNER },
      { flag: '--update', name: 'Step 2: Update DB', description: 'Update vulnerability database', difficulty: Difficulty.BEGINNER },
      { flag: 'wes.py', name: 'Step 3: Analyze', description: 'Run WES-NG against the saved systeminfo', difficulty: Difficulty.BEGINNER },
    ]},
    { name: 'Key Flags', items: [
      { flag: '--update', name: 'Update', description: 'Update the vulnerability database', difficulty: Difficulty.BEGINNER },
      { flag: '-e', name: 'Exploits Only', description: 'Only show vulnerabilities with known exploits', difficulty: Difficulty.BEGINNER },
      { flag: '-i', name: 'Impact', description: 'Filter by impact: "Elevation of Privilege"', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-s', name: 'Severity', description: 'Filter by severity: Critical, Important', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-o', name: 'Output', description: 'Save results to file', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'Standard Workflow', command: '# On target Windows machine:\nsysteminfo > systeminfo.txt\n\n# Transfer to attacker, then:\npython3 wes.py --update\npython3 wes.py systeminfo.txt -e', explanation: 'Collect system info from target, analyze offline for missing patches with known exploits.', output: '[E] MS16-135: Security Update for Windows Kernel-Mode Drivers - Important\n  CVE-2016-7255 - Elevation of Privilege - https://www.exploit-db.com/exploits/40745\n[E] MS17-017: Security Update for Windows Kernel - Important\n  CVE-2017-0100 - Elevation of Privilege', nextStep: 'Search ExploitDB for the suggested CVEs. Compile and run on target.' },
    { title: 'Filter Privilege Escalation Only', command: 'python3 wes.py systeminfo.txt -e -i "Elevation of Privilege"', explanation: 'Only show privesc exploits. Ignores DoS, information disclosure, etc.' },
  ],
  intermediateUsage: [
    { title: 'Critical Severity Only', command: 'python3 wes.py systeminfo.txt -e -s Critical', explanation: 'Focus on Critical-rated vulnerabilities first — highest chance of exploitation.' },
    { title: 'Combined with WinPEAS', command: '# Run WinPEAS on target for misconfigs\n# Run WES-NG offline for kernel exploits\n# Cross-reference findings', explanation: 'WinPEAS finds misconfigurations (services, registry), WES-NG finds missing patches. Together they cover all privesc vectors.' },
  ],
  commonMistakes: [
    { mistake: 'Not updating the database', why: 'Stale database misses recent vulnerabilities.', fix: 'Always run: wes.py --update before analyzing.' },
    { mistake: 'Not using -e flag', why: 'Without -e, shows ALL missing patches including those without exploits.', fix: 'Use -e to filter for vulnerabilities with known public exploits.' },
    { mistake: 'Running only WES-NG for privesc', why: 'WES-NG only finds kernel/patch exploits. Misses service misconfigs, writable paths, etc.', fix: 'Always combine with WinPEAS for comprehensive coverage.' },
  ],
  seeAlso: { tools: ['winpeas', 'searchsploit', 'metasploit'], technologies: [], externalLinks: [{ name: 'Windows Kernel Exploits', url: 'https://github.com/SecWiki/windows-kernel-exploits' }] },
};
