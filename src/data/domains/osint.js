// ============================================================
// NullPath Domain — OSINT
// ============================================================
import { DomainId, AttackPhase, Difficulty, HTBFrequency } from '../schema.js';

export const domainData = {
  id: DomainId.OSINT,
  name: 'OSINT',
  tagline: 'Open source intelligence — find everything from public data.',
  overview: {
    description: 'OSINT (Open Source Intelligence) gathers information from publicly available sources: social media, DNS records, WHOIS, certificate transparency logs, Google dorking, and more. In pentesting, OSINT provides usernames, email formats, technology stacks, and exposed credentials before any active scanning.',
    whyItMatters: [
      'First phase of any engagement — passive recon reveals attack surface',
      'Credential stuffing with breached data is highly effective',
      'Email format discovery enables targeted phishing',
      'Certificate transparency reveals subdomains and infrastructure',
    ],
    prerequisites: ['Web browsing', 'Basic Google search operators', 'Understanding of DNS and WHOIS'],
    osFrequency: { htb: HTBFrequency.OCCASIONAL, oscp: HTBFrequency.OCCASIONAL, realWorld: HTBFrequency.COMMON },
  },
  attackSurface: {
    entryPoints: [
      { name: 'Google Dorking', description: 'Advanced search operators to find exposed files, admin panels, and credentials.', phase: AttackPhase.RECON },
      { name: 'DNS/WHOIS', description: 'Domain registration, nameservers, email contacts, historical records.', phase: AttackPhase.RECON },
      { name: 'Certificate Transparency', description: 'CT logs reveal all SSL certificates issued for a domain — subdomain goldmine.', phase: AttackPhase.RECON },
      { name: 'Social Media', description: 'LinkedIn, Twitter, GitHub for employee info, tech stack, and credentials.', phase: AttackPhase.RECON },
      { name: 'Breach Data', description: 'Previously leaked credentials for password reuse attacks.', phase: AttackPhase.RECON },
    ],
    commonMisconfigurations: [],
  },
  techniques: [
    {
      id: 'google-dorking', name: 'Google Dorking', phase: AttackPhase.RECON, difficulty: Difficulty.BEGINNER,
      description: 'Use Google advanced operators to find exposed files, directories, admin panels, and credentials.',
      steps: [
        { command: 'site:target.com filetype:pdf', description: 'Find PDF files on target domain' },
        { command: 'site:target.com inurl:admin', description: 'Find admin panels' },
        { command: 'site:target.com ext:sql | ext:bak | ext:log', description: 'Find sensitive file types' },
        { command: '"password" filetype:txt site:target.com', description: 'Find password files' },
        { command: 'intitle:"index of" site:target.com', description: 'Find directory listings' },
      ],
      tools: [], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
    {
      id: 'subdomain-enum', name: 'Passive Subdomain Enumeration', phase: AttackPhase.RECON, difficulty: Difficulty.BEGINNER,
      description: 'Discover subdomains without touching the target using CT logs, search engines, and aggregators.',
      steps: [
        { command: 'subfinder -d target.com -o subs.txt', description: 'Passive subdomain enumeration' },
        { command: 'curl -s "https://crt.sh/?q=%.target.com&output=json" | jq -r ".[].name_value" | sort -u', description: 'Certificate transparency log search' },
        { command: 'amass enum -passive -d target.com', description: 'Amass passive enumeration' },
      ],
      tools: ['subfinder'], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
    {
      id: 'email-harvest', name: 'Email & Username Harvesting', phase: AttackPhase.RECON, difficulty: Difficulty.BEGINNER,
      description: 'Collect employee emails and usernames for credential attacks and social engineering.',
      steps: [
        { command: 'theHarvester -d target.com -b all', description: 'Harvest emails from search engines' },
        { command: '# Check LinkedIn for employee names → derive email format', description: 'Manual LinkedIn OSINT' },
        { command: '# hunter.io / email-checker.net for email format verification', description: 'Verify email format' },
      ],
      tools: [], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
    {
      id: 'breach-data', name: 'Breach Data Lookup', phase: AttackPhase.RECON, difficulty: Difficulty.BEGINNER,
      description: 'Check if target emails appear in known data breaches for password reuse attacks.',
      steps: [
        { command: '# haveibeenpwned.com API for breach checks', description: 'Check breach databases' },
        { command: '# dehashed.com for cleartext credential lookup', description: 'Search leaked credentials' },
      ],
      tools: [], relatedFindings: [], htbFrequency: HTBFrequency.RARE,
    },
  ],
  decisionTree: {
    root: 'What do you know about the target?',
    nodes: [
      { id: 'domain', question: 'Have domain name?', children: [
        { label: 'Google dorks → exposed files/admin panels', technique: 'google-dorking' },
        { label: 'CT logs + subfinder → subdomains', technique: 'subdomain-enum' },
      ]},
      { id: 'company', question: 'Know the company?', children: [
        { label: 'LinkedIn + theHarvester → emails/usernames', technique: 'email-harvest' },
        { label: 'Check breach databases for credential reuse', technique: 'breach-data' },
      ]},
    ],
  },
  tools: ['subfinder'],
  relatedTechnologies: [],
  seeAlso: {
    domains: [],
    externalLinks: [
      { name: 'OSINT Framework', url: 'https://osintframework.com/' },
      { name: 'Google Hacking Database', url: 'https://www.exploit-db.com/google-hacking-database' },
    ],
  },
};
export default domainData;
