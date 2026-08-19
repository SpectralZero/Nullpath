// NullPath Tool — Tcpdump (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'tcpdump', name: 'tcpdump', category: ToolCategory.NETWORK_RECON, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'macOS'], website: 'https://www.tcpdump.org', github: null,
  attackPhases: [AttackPhase.RECON, AttackPhase.POST_EXPLOIT],
  whatItIs: {
    oneLiner: 'Command-line packet capture — capture and analyze network traffic without a GUI.',
    longDescription: 'tcpdump is the standard command-line packet analyzer. It captures packets on a network interface and displays or saves them. Unlike Wireshark (GUI), tcpdump works on headless servers and can be used during post-exploitation to sniff credentials and discover network activity.',
    keyCapabilities: [
      'Live traffic capture', 'Save to pcap file', 'BPF filter expressions', 'ASCII/hex packet display',
      'Available on almost every Linux system', 'Low overhead for production use',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install tcpdump', notes: 'Pre-installed' }], verifyCommand: 'tcpdump --version', requiredPrivileges: 'Root' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-i', name: 'Interface', description: 'Capture on interface: -i eth0, -i any', difficulty: Difficulty.BEGINNER },
      { flag: '-w', name: 'Write', description: 'Save capture to pcap file', difficulty: Difficulty.BEGINNER },
      { flag: '-r', name: 'Read', description: 'Read from pcap file', difficulty: Difficulty.BEGINNER },
      { flag: '-n', name: 'No DNS', description: 'Don\'t resolve hostnames (faster)', difficulty: Difficulty.BEGINNER },
      { flag: '-X', name: 'Hex+ASCII', description: 'Show packet content in hex and ASCII', difficulty: Difficulty.BEGINNER },
      { flag: '-A', name: 'ASCII', description: 'Show packet content in ASCII only', difficulty: Difficulty.BEGINNER },
      { flag: '-c', name: 'Count', description: 'Capture N packets then stop', difficulty: Difficulty.BEGINNER },
      { flag: '-s 0', name: 'Full Packet', description: 'Capture entire packet (not truncated)', difficulty: Difficulty.BEGINNER },
    ]},
    { name: 'BPF Filters', items: [
      { flag: 'host 10.10.10.x', name: 'Host', description: 'Filter by IP address', difficulty: Difficulty.BEGINNER },
      { flag: 'port 80', name: 'Port', description: 'Filter by port', difficulty: Difficulty.BEGINNER },
      { flag: 'tcp', name: 'Protocol', description: 'Filter by protocol: tcp, udp, icmp', difficulty: Difficulty.BEGINNER },
      { flag: 'src/dst', name: 'Direction', description: 'Source or destination: src host 10.x', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'not port 22', name: 'Exclude', description: 'Exclude traffic: not port 22', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Capture to File', command: 'sudo tcpdump -i tun0 -w capture.pcap -s 0', explanation: 'Capture all traffic on VPN interface. Save to pcap for Wireshark analysis.' },
    { title: 'Watch HTTP Traffic', command: 'sudo tcpdump -i eth0 -A port 80', explanation: 'Show HTTP traffic in ASCII — see URLs, headers, and POST data in real-time.' },
    { title: 'Filter by Host', command: 'sudo tcpdump -i any host 10.10.10.x -n -X', explanation: 'Capture only traffic to/from target. Show in hex+ASCII.' },
  ],
  intermediateUsage: [
    { title: 'Sniff Credentials (Post-Exploit)', command: 'sudo tcpdump -i eth0 -A port 21 or port 23 or port 110', explanation: 'Capture FTP/Telnet/POP3 traffic — all send credentials in cleartext.' },
    { title: 'Exclude SSH Noise', command: 'sudo tcpdump -i eth0 -w capture.pcap not port 22 -s 0', explanation: 'Capture everything except SSH (which generates a lot of encrypted noise).' },
    { title: 'Read and Filter Pcap', command: 'tcpdump -r capture.pcap -A port 80 | grep -i "password"', explanation: 'Read a capture file, filter HTTP traffic, and search for password strings.' },
  ],
  commonMistakes: [
    { mistake: 'Forgetting -s 0', why: 'Default captures only first 262144 bytes. May truncate large packets.', fix: 'Use -s 0 to capture full packets.' },
    { mistake: 'Not saving to file', why: 'Terminal output scrolls too fast. Easy to miss important data.', fix: 'Always -w capture.pcap. Analyze in Wireshark later.' },
    { mistake: 'Capturing without filters on busy networks', why: 'Generates massive pcap files and overwhelming output.', fix: 'Use BPF filters: tcpdump host TARGET and not port 22' },
  ],
  seeAlso: { tools: ['wireshark', 'nmap', 'responder'], technologies: [], externalLinks: [] },
};
