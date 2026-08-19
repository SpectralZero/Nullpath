// NullPath Tool — Nuclei (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'nuclei', name: 'Nuclei', category: ToolCategory.WEB_ENUM, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://nuclei.projectdiscovery.io', github: 'https://github.com/projectdiscovery/nuclei',
  attackPhases: [AttackPhase.RECON, AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'Fast, template-based vulnerability scanner from ProjectDiscovery.',
    longDescription: 'Nuclei sends requests based on templates — YAML files defining vulnerability checks. With 7000+ community templates covering CVEs, misconfigurations, exposed panels, default credentials, and tech detection, it\'s the fastest way to scan for known vulnerabilities at scale. Templates are human-readable and easy to customize.',
    keyCapabilities: [
      '7000+ community templates', 'CVE detection', 'Misconfiguration scanning', 'Default credential checking',
      'Technology detection', 'Custom template creation (YAML)', 'Pipeline-friendly (stdin/stdout)',
      'Rate limiting and threading control', 'Output in JSON/JSONL/CSV',
    ],
  },
  installation: { methods: [{ platform: 'Go', command: 'go install -v github.com/projectdiscovery/nuclei/v3/cmd/nuclei@latest', notes: '' }, { platform: 'Kali', command: 'sudo apt install nuclei', notes: '' }], verifyCommand: 'nuclei -version', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-u', name: 'URL', description: 'Single target URL', difficulty: Difficulty.BEGINNER },
      { flag: '-l', name: 'List', description: 'File of target URLs', difficulty: Difficulty.BEGINNER },
      { flag: '-t', name: 'Templates', description: 'Specific template or folder', difficulty: Difficulty.BEGINNER },
      { flag: '-tags', name: 'Tags', description: 'Filter by tag: -tags cve,sqli', difficulty: Difficulty.BEGINNER },
      { flag: '-s', name: 'Severity', description: 'Filter by severity: -s critical,high', difficulty: Difficulty.BEGINNER },
      { flag: '-as', name: 'Auto Scan', description: 'Automatic template selection based on tech detection', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-rl', name: 'Rate Limit', description: 'Max requests per second', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-o', name: 'Output', description: 'Save results to file', difficulty: Difficulty.BEGINNER },
      { flag: '-j', name: 'JSON Output', description: 'Output in JSON format', difficulty: Difficulty.BEGINNER },
      { flag: '-update-templates', name: 'Update', description: 'Update templates to latest', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'Scan for All Vulnerabilities', command: 'nuclei -u http://target.htb -o results.txt', explanation: 'Scan with all templates. This runs 7000+ checks — takes a while but thorough.', output: '[2024-01-15 12:00:00] [apache-detect] [info] http://target.htb\n[2024-01-15 12:00:01] [wp-detect] [info] http://target.htb\n[2024-01-15 12:00:05] [CVE-2021-44228] [critical] http://target.htb', nextStep: 'Focus on critical/high findings. Search for CVE details and exploits.' },
    { title: 'Critical/High Only', command: 'nuclei -u http://target.htb -s critical,high -o critical.txt', explanation: 'Only run critical and high severity templates. Much faster.' },
    { title: 'CVE Checks Only', command: 'nuclei -u http://target.htb -tags cve -o cves.txt', explanation: 'Only check for known CVEs.' },
  ],
  intermediateUsage: [
    { title: 'Auto-Scan (Smart Mode)', command: 'nuclei -u http://target.htb -as -o auto_results.txt', explanation: 'Detect technology stack first, then only run relevant templates. Faster and more targeted.' },
    { title: 'Batch Scan from Subfinder', command: 'subfinder -d target.com -silent | httpx -silent | nuclei -s critical,high -o vulns.txt', explanation: 'Full pipeline: discover subdomains → probe alive → scan for critical vulns.' },
    { title: 'Specific Template', command: 'nuclei -u http://target.htb -t ~/nuclei-templates/cves/2021/CVE-2021-44228.yaml', explanation: 'Run a single specific CVE template against a target.' },
    { title: 'Default Credentials', command: 'nuclei -u http://target.htb -tags default-login -o default_creds.txt', explanation: 'Check for default credentials on admin panels and services.' },
  ],
  htbRecipes: [
    { name: 'Quick Vuln Scan', frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER, commands: [
      { step: 1, command: 'nuclei -u http://target.htb -s critical,high -tags cve -o vulns.txt', description: 'Scan for critical CVEs' },
      { step: 2, command: 'cat vulns.txt | grep "\\[critical\\]"', description: 'Filter critical findings' },
      { step: 3, command: 'searchsploit CVE-XXXX-XXXX', description: 'Find exploit for discovered CVE' },
    ], seenIn: ['HTB boxes with known CVEs'] },
  ],
  commonMistakes: [
    { mistake: 'Running all templates without filtering', why: '7000+ templates takes very long. Most aren\'t relevant to your target.', fix: 'Use -s critical,high or -as (auto-scan) for faster, targeted results.' },
    { mistake: 'Not updating templates', why: 'New CVE templates are added daily. Stale templates miss recent vulnerabilities.', fix: 'Run: nuclei -update-templates before each engagement.' },
    { mistake: 'Relying only on nuclei for vuln scanning', why: 'Nuclei checks for known patterns. Custom/novel vulnerabilities need manual testing.', fix: 'Use nuclei for known CVEs, Burp/manual testing for logic flaws and custom vulns.' },
  ],
  seeAlso: { tools: ['nikto', 'subfinder', 'httpx', 'searchsploit'], technologies: [], externalLinks: [{ name: 'Nuclei Templates', url: 'https://github.com/projectdiscovery/nuclei-templates' }] },
};
