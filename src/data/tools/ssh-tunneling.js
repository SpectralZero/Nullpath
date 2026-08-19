// NullPath Tool — SSH Tunneling (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'ssh-tunneling', name: 'SSH Tunneling', category: ToolCategory.PIVOTING, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows', 'macOS'], website: null, github: null,
  attackPhases: [AttackPhase.POST_EXPLOIT],
  whatItIs: {
    oneLiner: 'Built-in SSH port forwarding — create tunnels without additional tools.',
    longDescription: 'SSH tunneling uses OpenSSH\'s built-in port forwarding to create local, remote, and dynamic SOCKS tunnels. No additional tools needed — if you have SSH access, you can pivot. This is the most reliable tunneling method because SSH is always available on compromised Linux hosts.',
    keyCapabilities: [
      'Local port forwarding (-L)', 'Remote/reverse port forwarding (-R)', 'Dynamic SOCKS proxy (-D)',
      'X11 forwarding', 'No additional tools needed', 'Encrypted tunnel',
    ],
  },
  installation: { methods: [{ platform: 'All', command: 'Built-in with OpenSSH', notes: 'No installation needed' }], verifyCommand: 'ssh -V', requiredPrivileges: 'SSH access to target' },
  coreConcepts: [
    { name: 'Tunnel Types', items: [
      { flag: '-L', name: 'Local Forward', description: 'Forward local port → through SSH → to remote destination. Access remote services locally.', difficulty: Difficulty.BEGINNER },
      { flag: '-R', name: 'Remote/Reverse', description: 'Forward remote port → through SSH → to your machine. Expose your services to remote network.', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-D', name: 'Dynamic SOCKS', description: 'Create SOCKS proxy through SSH. Route any tool through the tunnel.', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-N', name: 'No Shell', description: 'Don\'t execute a command — just establish the tunnel', difficulty: Difficulty.BEGINNER },
      { flag: '-f', name: 'Background', description: 'Run SSH in background', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'Local Port Forward (access internal service)', command: 'ssh -L 8080:10.0.0.5:80 user@pivot_host', explanation: 'Access internal web server (10.0.0.5:80) through pivot_host. Browse http://localhost:8080 to reach it.', output: 'Now browsing localhost:8080 shows the internal web app at 10.0.0.5:80', nextStep: 'Open browser → http://localhost:8080 to access the internal service.' },
    { title: 'Access Internal Database', command: 'ssh -L 3306:10.0.0.10:3306 user@pivot_host -N', explanation: 'Forward MySQL port. Connect with: mysql -h 127.0.0.1 -P 3306 -u admin -p' },
  ],
  intermediateUsage: [
    { title: 'Dynamic SOCKS Proxy', command: 'ssh -D 1080 user@pivot_host -N', explanation: 'Create SOCKS proxy on port 1080. Configure proxychains to use socks5 127.0.0.1 1080 — then route ANY tool through the tunnel.', tips: ['Edit /etc/proxychains4.conf: socks5 127.0.0.1 1080', 'Then: proxychains nmap -sT -Pn 10.0.0.0/24'] },
    { title: 'Reverse Port Forward', command: 'ssh -R 9001:127.0.0.1:80 user@attacker_host', explanation: 'Expose target\'s local port 80 to attacker\'s port 9001. Useful when target can reach you but you can\'t reach target.' },
    { title: 'Multi-Hop Tunnel', command: 'ssh -L 8080:10.0.0.5:80 -J user1@hop1,user2@hop2 user3@final_target', explanation: 'Chain through multiple SSH hosts to reach a deep internal target. -J is the jump host flag.' },
  ],
  htbRecipes: [
    { name: 'SSH Pivot → Internal Network Scan', frequency: HTBFrequency.COMMON, difficulty: Difficulty.INTERMEDIATE, commands: [
      { step: 1, command: 'ssh -D 1080 user@10.10.10.x -N &', description: 'Create SOCKS proxy through compromised host' },
      { step: 2, command: 'proxychains nmap -sT -Pn 10.0.0.0/24 -p 22,80,445 --open', description: 'Scan internal network through tunnel' },
      { step: 3, command: 'proxychains curl http://10.0.0.5:8080', description: 'Access internal web services' },
    ], seenIn: ['HTB Reddish', 'HTB Endgame labs'] },
  ],
  commonMistakes: [
    { mistake: 'Confusing -L and -R direction', why: 'They\'re mirror images. -L: your port → their network. -R: their port → your network.', fix: '-L = Local port on YOUR machine forwards to THEIR network.\n-R = Remote port on THEIR machine forwards to YOUR network.' },
    { mistake: 'Not using -N', why: 'Without -N, SSH opens a shell. You just want the tunnel.', fix: 'Add -N to suppress shell. Add -f to run in background.' },
    { mistake: 'Forgetting AllowTcpForwarding', why: 'SSH server may have forwarding disabled in sshd_config.', fix: 'Check if forwarding is allowed. If not, use chisel or ligolo-ng instead.' },
  ],
  seeAlso: { tools: ['chisel', 'ligolo-ng', 'proxychains', 'sshuttle'], technologies: [], externalLinks: [] },
};
