// NullPath Tool — wafw00f (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'wafw00f', name: 'wafw00f', category: ToolCategory.WEB_ENUM, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/EnableSecurity/wafw00f', github: 'https://github.com/EnableSecurity/wafw00f',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Web Application Firewall (WAF) detection and fingerprinting tool.',
    longDescription: 'wafw00f identifies and fingerprints Web Application Firewalls (WAFs) by sending specific HTTP requests and analyzing responses. Knowing which WAF is protecting a target is critical for selecting bypass techniques. It detects 100+ WAF products including Cloudflare, AWS WAF, ModSecurity, Akamai, and Imperva.',
    keyCapabilities: [
      'Detects 100+ WAF products', 'Fingerprints specific WAF vendor/version', 'Multiple detection methods',
      'Proxy support', 'JSON output', 'Batch scanning from URL list',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install wafw00f', notes: 'Pre-installed' }, { platform: 'pip', command: 'pip3 install wafw00f', notes: '' }], verifyCommand: 'wafw00f -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-a', name: 'All', description: 'Try all WAF detection methods (not just first match)', difficulty: Difficulty.BEGINNER },
      { flag: '-l', name: 'List', description: 'List all detectable WAFs', difficulty: Difficulty.BEGINNER },
      { flag: '-p', name: 'Proxy', description: 'Use HTTP proxy', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-o', name: 'Output', description: 'Save output to file', difficulty: Difficulty.BEGINNER },
      { flag: '-f', name: 'Format', description: 'Output format: json, csv, txt', difficulty: Difficulty.BEGINNER },
      { flag: '-i', name: 'Input', description: 'Read URLs from file', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Detect WAF', command: 'wafw00f http://target.htb', explanation: 'Check if a target is behind a WAF and identify it.', output: '[+] The site http://target.htb is behind Cloudflare (Cloudflare Inc.) WAF.\n[~] Number of requests: 6', nextStep: 'If WAF detected: research specific bypass techniques for that WAF.' },
    { title: 'All Detection Methods', command: 'wafw00f http://target.htb -a', explanation: 'Try all detection methods. Catches WAFs that hide from basic probes.' },
    { title: 'Batch Scan', command: 'wafw00f -i urls.txt -o results.json -f json', explanation: 'Scan multiple targets from a file.' },
  ],
  intermediateUsage: [
    { title: 'Pre-Fuzzing WAF Check', command: 'wafw00f http://target.htb && ffuf -u http://target.htb/FUZZ -w wordlist.txt', explanation: 'Always check for WAF before fuzzing. If WAF is present, adjust payloads and rate.', tips: ['Cloudflare: use --rate in ffuf', 'ModSecurity: test with encoding/case variations'] },
  ],
  commonMistakes: [
    { mistake: 'Ignoring WAF detection in recon', why: 'Fuzzing a WAF-protected target wastes time — payloads get blocked.', fix: 'Always run wafw00f first. Adjust attack tools based on WAF type.' },
    { mistake: 'Assuming no WAF = no protection', why: 'wafw00f can miss custom/proprietary WAFs.', fix: 'Manually test with common attack payloads and watch for 403/blocking responses.' },
  ],
  seeAlso: { tools: ['nikto', 'nuclei', 'whatweb', 'ffuf'], technologies: [], externalLinks: [] },
};
