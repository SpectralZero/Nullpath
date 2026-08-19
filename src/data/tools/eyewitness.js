// NullPath Tool — EyeWitness (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'eyewitness', name: 'EyeWitness', category: ToolCategory.WEB_ENUM, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/RedSiege/EyeWitness', github: 'https://github.com/RedSiege/EyeWitness',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Automated website screenshot tool — visual recon at scale.',
    longDescription: 'EyeWitness takes screenshots of websites, provides server header info, and identifies default credentials. Given a list of URLs, it creates an HTML report with screenshots, making it easy to visually identify interesting targets across hundreds of web services. Essential for large-scope engagements.',
    keyCapabilities: [
      'Mass website screenshotting', 'HTML report generation', 'Server header analysis',
      'Default credential identification', 'RDP and VNC screenshot support', 'Nmap/Nessus XML parsing',
      'Proxy support',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install eyewitness', notes: 'Pre-installed' }, { platform: 'Git', command: 'git clone https://github.com/RedSiege/EyeWitness && cd EyeWitness/Python/setup && ./setup.sh', notes: '' }], verifyCommand: 'eyewitness -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-f', name: 'File', description: 'File containing URLs to screenshot', difficulty: Difficulty.BEGINNER },
      { flag: '--single', name: 'Single URL', description: 'Screenshot a single URL', difficulty: Difficulty.BEGINNER },
      { flag: '-d', name: 'Output Dir', description: 'Output directory for report', difficulty: Difficulty.BEGINNER },
      { flag: '--web', name: 'Web', description: 'Capture web targets (HTTP/HTTPS)', difficulty: Difficulty.BEGINNER },
      { flag: '--timeout', name: 'Timeout', description: 'Timeout per request in seconds', difficulty: Difficulty.BEGINNER },
      { flag: '--threads', name: 'Threads', description: 'Number of concurrent threads', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-x', name: 'Nmap XML', description: 'Parse Nmap XML output for web targets', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--proxy-ip', name: 'Proxy', description: 'Route through proxy', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Screenshot URL List', command: 'eyewitness -f urls.txt --web -d ./report', explanation: 'Screenshot all URLs in the file. Opens HTML report in browser when done.', output: 'Attempting to screenshot http://10.10.10.1:80\nAttempting to screenshot http://10.10.10.2:8080\n...\nReport written to ./report/report.html', nextStep: 'Open report.html → visually inspect for login pages, admin panels, default creds.' },
    { title: 'From Nmap Scan', command: 'eyewitness -x nmap_scan.xml --web -d ./report', explanation: 'Parse Nmap XML output and screenshot all discovered web services.' },
    { title: 'Single URL', command: 'eyewitness --single http://target.htb -d ./report', explanation: 'Quick screenshot of a single target.' },
  ],
  intermediateUsage: [
    { title: 'Full Recon Pipeline', command: 'subfinder -d target.com -silent | httpx -silent > urls.txt\neyewitness -f urls.txt --web -d ./recon_report', explanation: 'Subdomain discovery → probe alive → visual recon. Complete visual fingerprinting.' },
    { title: 'RDP Screenshots', command: 'eyewitness -f rdp_hosts.txt --rdp -d ./rdp_report', explanation: 'Screenshot RDP login screens across the network.' },
  ],
  commonMistakes: [
    { mistake: 'Not including http:// or https:// prefix', why: 'EyeWitness needs full URLs including protocol.', fix: 'Ensure URLs are formatted: http://10.10.10.1:80, not just 10.10.10.1:80.' },
    { mistake: 'Running against too many targets without timeout', why: 'Slow targets cause EyeWitness to hang for minutes per URL.', fix: 'Use --timeout 10 to skip slow/unresponsive targets.' },
  ],
  seeAlso: { tools: ['whatweb', 'nikto', 'subfinder'], technologies: [], externalLinks: [] },
};
