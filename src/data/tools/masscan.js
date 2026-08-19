// NullPath Tool — Masscan (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'masscan', name: 'Masscan', category: ToolCategory.NETWORK_RECON, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/robertdavidgraham/masscan', github: 'https://github.com/robertdavidgraham/masscan',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Internet-scale port scanner — scans the entire internet in under 6 minutes.',
    longDescription: 'Masscan is the fastest port scanner available. It can scan the entire IPv4 internet in under 6 minutes at 10M packets per second. Uses its own custom TCP/IP stack (not the OS stack) for raw speed. Unlike nmap which is connection-based, masscan is stateless and SYN-based — it sends SYN packets and watches for SYN-ACK responses.',
    keyCapabilities: [
      'Scans millions of hosts in minutes', 'Custom asynchronous TCP/IP stack', 'Nmap-compatible output formats',
      'Banner grabbing', 'Rate control (packets per second)', 'Resume interrupted scans',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install masscan', notes: 'Pre-installed' }], verifyCommand: 'masscan --version', requiredPrivileges: 'Root (raw sockets)' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-p', name: 'Ports', description: 'Port range: -p 0-65535 or -p 80,443', difficulty: Difficulty.BEGINNER },
      { flag: '--rate', name: 'Rate', description: 'Packets per second (default 100)', difficulty: Difficulty.BEGINNER },
      { flag: '-oG/-oJ/-oX', name: 'Output', description: 'Greppable/JSON/XML output', difficulty: Difficulty.BEGINNER },
      { flag: '--banners', name: 'Banners', description: 'Grab service banners', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--exclude', name: 'Exclude', description: 'Exclude IPs or ranges', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--resume', name: 'Resume', description: 'Resume a paused scan', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Fast Full Port Scan', command: 'sudo masscan -p 0-65535 10.10.10.x --rate 1000 -oG masscan.txt', explanation: 'Scan all 65535 ports at 1000 packets/second. Much faster than nmap for discovery.', output: 'Discovered open port 22/tcp on 10.10.10.x\nDiscovered open port 80/tcp on 10.10.10.x\nDiscovered open port 8080/tcp on 10.10.10.x', nextStep: 'Follow up with nmap for version detection: nmap -sV -p 22,80,8080 10.10.10.x' },
    { title: 'Top Ports Quick Scan', command: 'sudo masscan -p 21,22,25,53,80,110,135,139,143,443,445,993,995,1433,3306,3389,5432,8080,8443 10.10.10.0/24 --rate 500', explanation: 'Quick scan of common ports across a /24 subnet.' },
  ],
  intermediateUsage: [
    { title: 'With Banner Grabbing', command: 'sudo masscan -p 0-65535 10.10.10.x --rate 1000 --banners -oJ scan.json', explanation: 'Grab service banners along with port discovery.' },
    { title: 'Subnet Discovery', command: 'sudo masscan 10.10.10.0/24 -p 445 --rate 500 -oG smb_hosts.txt', explanation: 'Find all hosts with SMB open across a subnet.' },
  ],
  commonMistakes: [
    { mistake: 'Using masscan without following up with nmap', why: 'Masscan finds open ports but gives minimal service info.', fix: 'Always follow: masscan for discovery → nmap -sV -sC for details.' },
    { mistake: 'Setting rate too high on HTB/lab targets', why: 'High rate overwhelms single targets, causing missed ports.', fix: 'For single targets: --rate 1000. For subnets: --rate 500.' },
    { mistake: 'Running without root', why: 'Masscan needs raw sockets for its custom TCP/IP stack.', fix: 'Always run with sudo.' },
  ],
  seeAlso: { tools: ['nmap', 'rustscan'], technologies: [], externalLinks: [] },
};
