// NullPath Tool — dnsx (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'dnsx', name: 'dnsx', category: ToolCategory.NETWORK_RECON, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/projectdiscovery/dnsx', github: 'https://github.com/projectdiscovery/dnsx',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Fast DNS toolkit — multi-purpose DNS bruteforcing and resolution.',
    longDescription: 'dnsx is a fast DNS toolkit from ProjectDiscovery. It performs DNS queries, wildcard filtering, reverse lookups, and subdomain brute-forcing. Designed to work in pipelines with subfinder and httpx for automated recon workflows.',
    keyCapabilities: [
      'DNS resolution (A, AAAA, CNAME, MX, NS, TXT, PTR)', 'Reverse DNS lookups', 'Wildcard detection and filtering',
      'Subdomain brute-forcing', 'Pipeline-friendly stdin/stdout', 'Custom resolvers',
    ],
  },
  installation: { methods: [{ platform: 'Go', command: 'go install -v github.com/projectdiscovery/dnsx/cmd/dnsx@latest', notes: '' }], verifyCommand: 'dnsx -version', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-l', name: 'List', description: 'Input file of domains', difficulty: Difficulty.BEGINNER },
      { flag: '-a', name: 'A Record', description: 'Query A records', difficulty: Difficulty.BEGINNER },
      { flag: '-cname', name: 'CNAME', description: 'Query CNAME records', difficulty: Difficulty.BEGINNER },
      { flag: '-mx', name: 'MX', description: 'Query MX records', difficulty: Difficulty.BEGINNER },
      { flag: '-txt', name: 'TXT', description: 'Query TXT records (SPF, DKIM, etc.)', difficulty: Difficulty.BEGINNER },
      { flag: '-resp', name: 'Response', description: 'Show full DNS response', difficulty: Difficulty.BEGINNER },
      { flag: '-wd', name: 'Wildcard', description: 'Filter wildcard DNS responses', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-ptr', name: 'PTR/Reverse', description: 'Reverse DNS lookup', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Resolve Subdomains', command: 'subfinder -d target.com -silent | dnsx -silent -a -resp', explanation: 'Discover subdomains → resolve their IPs. Shows which subdomains are alive.' },
    { title: 'Brute-Force Subdomains', command: 'dnsx -d target.com -w /usr/share/seclists/Discovery/DNS/subdomains-top1million-5000.txt -silent', explanation: 'DNS brute-force subdomain discovery.' },
    { title: 'Query All Record Types', command: 'echo "target.com" | dnsx -a -aaaa -cname -mx -ns -txt -resp', explanation: 'Get all DNS record types for a domain.' },
  ],
  intermediateUsage: [
    { title: 'Full Recon Pipeline', command: 'subfinder -d target.com -silent | dnsx -silent -a -resp | httpx -silent | nuclei -s critical,high', explanation: 'Complete pipeline: subdomains → resolve → probe web → scan for vulns.' },
    { title: 'Reverse DNS on Subnet', command: 'echo "10.10.10.0/24" | dnsx -ptr -resp', explanation: 'Reverse DNS lookup on an entire subnet to discover hostnames.' },
  ],
  commonMistakes: [
    { mistake: 'Not filtering wildcards', why: 'Wildcard DNS returns results for non-existent subdomains.', fix: 'Use -wd flag to detect and filter wildcard responses.' },
  ],
  seeAlso: { tools: ['subfinder', 'nmap', 'nuclei'], technologies: [], externalLinks: [] },
};
