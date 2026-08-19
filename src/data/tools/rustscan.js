// NullPath Tool — RustScan (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'rustscan', name: 'RustScan', category: ToolCategory.NETWORK_RECON, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://github.com/RustScan/RustScan', github: 'https://github.com/RustScan/RustScan',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Blazing-fast port scanner — scans all 65535 ports in seconds, then pipes to Nmap.',
    longDescription: 'RustScan is a modern port scanner written in Rust that scans all 65535 ports in under 10 seconds. It acts as a fast first pass to discover open ports, then automatically pipes the results to Nmap for detailed service/version detection. Think of it as the speed layer on top of Nmap.',
    keyCapabilities: [
      'Scan all 65535 ports in seconds', 'Automatic Nmap integration', 'Adaptive timing based on target responsiveness',
      'Batch size control', 'Custom Nmap flags passthrough', 'Accessible mode (human-readable output)',
    ],
  },
  installation: { methods: [{ platform: 'Cargo', command: 'cargo install rustscan', notes: '' }, { platform: 'Docker', command: 'docker pull rustscan/rustscan', notes: 'Easiest install' }], verifyCommand: 'rustscan -h', requiredPrivileges: 'None (root for SYN scan via nmap)' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-a', name: 'Address', description: 'Target IP or hostname', difficulty: Difficulty.BEGINNER },
      { flag: '-p', name: 'Ports', description: 'Specific ports: -p 22,80,443', difficulty: Difficulty.BEGINNER },
      { flag: '-b', name: 'Batch Size', description: 'How many ports to scan at once (default 4500)', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-t', name: 'Timeout', description: 'Connection timeout in ms', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--', name: 'Nmap Args', description: 'Everything after -- passes to nmap', difficulty: Difficulty.BEGINNER },
      { flag: '-g', name: 'Greppable', description: 'Greppable output format', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'Full Port Scan + Nmap', command: 'rustscan -a 10.10.10.x -- -sV -sC', explanation: 'Scan all ports fast, then pipe open ports to nmap for service detection and default scripts.', output: 'Open 10.10.10.x:22\nOpen 10.10.10.x:80\nOpen 10.10.10.x:445\nStarting Nmap...\n22/tcp open ssh    OpenSSH 8.2\n80/tcp open http   Apache httpd 2.4.41\n445/tcp open smb    Samba 4.11', nextStep: 'Enumerate each discovered service: web → gobuster, SMB → smbclient, SSH → try creds.' },
    { title: 'Specific Ports', command: 'rustscan -a 10.10.10.x -p 80,443,8080 -- -sV', explanation: 'Quick scan of common web ports only.' },
  ],
  intermediateUsage: [
    { title: 'Reduced Batch for Stability', command: 'rustscan -a 10.10.10.x -b 500 -- -sV -sC', explanation: 'Lower batch size prevents dropped connections on slow targets.', tips: ['If you see timeouts/missed ports, reduce -b to 500 or even 100'] },
    { title: 'Docker Run', command: 'docker run -it --rm rustscan/rustscan -a 10.10.10.x -- -sV -sC', explanation: 'Run via Docker without installing locally.' },
  ],
  commonMistakes: [
    { mistake: 'Using too high batch size on slow targets', why: 'Overwhelms the connection and misses open ports.', fix: 'Reduce batch size: -b 500 for slow targets, -b 100 for very slow.' },
    { mistake: 'Forgetting the -- separator for nmap flags', why: 'Without --, nmap flags are interpreted by rustscan.', fix: 'Always put nmap flags after --: rustscan -a IP -- -sV -sC' },
    { mistake: 'Not verifying results with nmap', why: 'RustScan can miss ports due to rate limiting.', fix: 'Always follow up with: nmap -p PORT1,PORT2 -sV -sC target for accurate service detection.' },
  ],
  seeAlso: { tools: ['nmap', 'masscan'], technologies: [], externalLinks: [] },
};
