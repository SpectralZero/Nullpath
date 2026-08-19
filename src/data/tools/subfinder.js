// NullPath Tool — Subfinder (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'subfinder', name: 'Subfinder', category: ToolCategory.WEB_ENUM, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://github.com/projectdiscovery/subfinder', github: 'https://github.com/projectdiscovery/subfinder',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Passive subdomain discovery tool using OSINT data sources.',
    longDescription: 'Subfinder is a fast passive subdomain enumeration tool from ProjectDiscovery. Unlike active brute-forcers (gobuster dns), subfinder queries public data sources — certificate transparency logs, search engines, DNS aggregators — to find subdomains without sending a single request to the target. This makes it completely passive and stealthy.',
    keyCapabilities: [
      'Passive subdomain enumeration (no target requests)', '30+ data sources (CT logs, Shodan, VirusTotal, etc.)',
      'API key support for premium sources', 'JSON/plaintext output', 'Pipeline-friendly (stdin/stdout)',
      'Extremely fast (Go-based)', 'Recursion support',
    ],
  },
  installation: { methods: [{ platform: 'Go', command: 'go install -v github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest', notes: '' }, { platform: 'Kali', command: 'sudo apt install subfinder', notes: '' }], verifyCommand: 'subfinder -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-d', name: 'Domain', description: 'Target domain to enumerate', difficulty: Difficulty.BEGINNER },
      { flag: '-o', name: 'Output', description: 'Save results to file', difficulty: Difficulty.BEGINNER },
      { flag: '-oJ', name: 'JSON Output', description: 'Output in JSON format', difficulty: Difficulty.BEGINNER },
      { flag: '-silent', name: 'Silent', description: 'Only output subdomains (pipeline-friendly)', difficulty: Difficulty.BEGINNER },
      { flag: '-r', name: 'Resolvers', description: 'Custom DNS resolvers file', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-recursive', name: 'Recursive', description: 'Enumerate sub-subdomains recursively', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-all', name: 'All Sources', description: 'Use all data sources (slower, more results)', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Basic Subdomain Enumeration', command: 'subfinder -d target.com -o subs.txt', explanation: 'Passively discover subdomains. No requests sent to target.', output: 'www.target.com\nmail.target.com\ndev.target.com\nstaging.target.com\napi.target.com', nextStep: 'Resolve discovered subdomains: cat subs.txt | httpx to find live hosts.' },
    { title: 'Pipeline: Subfinder → httpx', command: 'subfinder -d target.com -silent | httpx -silent -status-code', explanation: 'Discover subdomains then probe which are alive with HTTP status codes.' },
  ],
  intermediateUsage: [
    { title: 'With API Keys', command: 'subfinder -d target.com -all -o subs.txt', explanation: 'Use all sources including premium APIs. Configure keys in ~/.config/subfinder/provider-config.yaml', tips: ['Add Shodan, VirusTotal, SecurityTrails API keys for 2-5x more results'] },
    { title: 'Recursive Enumeration', command: 'subfinder -d target.com -recursive -o subs.txt', explanation: 'Also enumerate sub-subdomains: dev.api.target.com, etc.' },
    { title: 'Full Recon Pipeline', command: 'subfinder -d target.com -silent | dnsx -silent | httpx -silent -title -status-code -tech-detect', explanation: 'Complete subdomain→resolve→probe pipeline with technology detection.' },
  ],
  commonMistakes: [
    { mistake: 'Not configuring API keys', why: 'Free sources find 20-30% of subdomains. Premium APIs find the rest.', fix: 'Get free API keys from Shodan, VirusTotal, SecurityTrails. Add to provider-config.yaml.' },
    { mistake: 'Using subfinder alone for completeness', why: 'Passive-only misses subdomains not indexed by data sources.', fix: 'Combine: subfinder (passive) + gobuster dns (active brute-force) for full coverage.' },
  ],
  seeAlso: { tools: ['dnsx', 'gobuster', 'nuclei', 'ffuf'], technologies: [], externalLinks: [{ name: 'ProjectDiscovery', url: 'https://projectdiscovery.io' }] },
};
