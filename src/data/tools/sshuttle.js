// NullPath Tool — sshuttle (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'sshuttle', name: 'sshuttle', category: ToolCategory.PIVOTING, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'macOS'], website: 'https://github.com/sshuttle/sshuttle', github: 'https://github.com/sshuttle/sshuttle',
  attackPhases: [AttackPhase.POST_EXPLOIT],
  whatItIs: {
    oneLiner: 'VPN over SSH — transparent proxy that routes subnets through SSH without SOCKS config.',
    longDescription: 'sshuttle creates a transparent VPN-like connection through SSH. Unlike SSH -D (SOCKS proxy), sshuttle routes entire subnets transparently — no proxychains needed. Any tool works without modification. Think of it as a lightweight VPN that only requires SSH access.',
    keyCapabilities: [
      'Transparent subnet routing (no proxychains needed)', 'No server-side installation required',
      'DNS routing through tunnel', 'Works with any TCP tool without configuration',
      'Simple syntax — just SSH credentials and subnet',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install sshuttle', notes: '' }, { platform: 'pip', command: 'pip3 install sshuttle', notes: '' }], verifyCommand: 'sshuttle -h', requiredPrivileges: 'Root (modifies iptables)' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-r', name: 'Remote', description: 'SSH connection: user@host', difficulty: Difficulty.BEGINNER },
      { flag: 'SUBNET', name: 'Subnet', description: 'Subnet to route: 10.0.0.0/24', difficulty: Difficulty.BEGINNER },
      { flag: '--dns', name: 'DNS', description: 'Route DNS through tunnel', difficulty: Difficulty.BEGINNER },
      { flag: '-e', name: 'SSH Command', description: 'Custom SSH command (key file, port)', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-x', name: 'Exclude', description: 'Exclude subnet from routing', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Route Internal Network', command: 'sudo sshuttle -r user@10.10.10.x 10.0.0.0/24', explanation: 'Route all traffic to 10.0.0.0/24 through the SSH host. Now you can access internal services directly — no proxychains needed.', tips: ['After this, just use: curl http://10.0.0.5 — works directly!', 'nmap, gobuster, browser — everything works transparently'] },
    { title: 'With DNS Routing', command: 'sudo sshuttle -r user@10.10.10.x --dns 10.0.0.0/24', explanation: 'Route DNS through tunnel too — resolve internal hostnames.' },
    { title: 'With SSH Key', command: 'sudo sshuttle -r user@10.10.10.x -e "ssh -i id_rsa" 10.0.0.0/24', explanation: 'Connect using SSH key authentication.' },
  ],
  intermediateUsage: [
    { title: 'Exclude Your Own Subnet', command: 'sudo sshuttle -r user@10.10.10.x 10.0.0.0/24 -x 10.10.10.x/32', explanation: 'Exclude the pivot host itself to avoid routing loops.' },
    { title: 'Route Everything', command: 'sudo sshuttle -r user@10.10.10.x 0/0 --dns', explanation: 'Route ALL traffic through the SSH tunnel. Full VPN mode.' },
  ],
  commonMistakes: [
    { mistake: 'Using sshuttle when target has no Python', why: 'sshuttle needs Python on the remote host to work.', fix: 'If no Python on target, use SSH -D (SOCKS) or chisel instead.' },
    { mistake: 'Forgetting sudo', why: 'sshuttle modifies iptables rules. Needs root.', fix: 'Always run with sudo.' },
    { mistake: 'Not excluding pivot host', why: 'If pivot host IP is in the routed subnet, creates routing loop.', fix: 'Use -x to exclude: sshuttle ... -x PIVOT_IP/32' },
  ],
  seeAlso: { tools: ['chisel', 'ssh-tunneling', 'proxychains', 'ligolo-ng'], technologies: [], externalLinks: [] },
};
