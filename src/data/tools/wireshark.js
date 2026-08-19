// NullPath Tool — Wireshark (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'wireshark', name: 'Wireshark', category: ToolCategory.NETWORK_RECON, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://www.wireshark.org', github: 'https://github.com/wireshark/wireshark',
  attackPhases: [AttackPhase.RECON, AttackPhase.POST_EXPLOIT],
  whatItIs: {
    oneLiner: 'Network protocol analyzer — capture and inspect traffic in real-time.',
    longDescription: 'Wireshark is the world\'s most popular network protocol analyzer. It captures network traffic and provides deep inspection of hundreds of protocols. Essential for analyzing pcap files from CTFs, debugging network issues, extracting credentials from unencrypted traffic, and understanding protocol behavior.',
    keyCapabilities: [
      'Live traffic capture', 'Deep packet inspection (1000+ protocols)', 'Display filters for precise analysis',
      'Follow TCP/HTTP streams', 'Export objects from HTTP traffic', 'Pcap file analysis',
      'TLS decryption (with keys)', 'Statistics and flow graphs',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install wireshark', notes: 'Pre-installed' }], verifyCommand: 'wireshark --version', requiredPrivileges: 'Root for live capture' },
  coreConcepts: [
    { name: 'Essential Filters', items: [
      { flag: 'ip.addr == 10.10.10.x', name: 'IP Filter', description: 'Show only traffic to/from specific IP', difficulty: Difficulty.BEGINNER },
      { flag: 'tcp.port == 80', name: 'Port Filter', description: 'Filter by TCP port', difficulty: Difficulty.BEGINNER },
      { flag: 'http', name: 'HTTP Only', description: 'Show only HTTP traffic', difficulty: Difficulty.BEGINNER },
      { flag: 'dns', name: 'DNS Only', description: 'Show only DNS queries/responses', difficulty: Difficulty.BEGINNER },
      { flag: 'tcp.flags.syn == 1', name: 'SYN Packets', description: 'Show only SYN packets (new connections)', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'http.request.method == "POST"', name: 'POST Requests', description: 'Show only HTTP POST requests (credentials)', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'frame contains "password"', name: 'String Search', description: 'Find packets containing specific text', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'ftp || telnet || smtp', name: 'Cleartext Protocols', description: 'Show all cleartext authentication protocols', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Open PCAP File', command: 'wireshark capture.pcap', explanation: 'Open a packet capture file for analysis. Common in CTF forensics challenges.' },
    { title: 'Filter HTTP POST (Credentials)', command: 'http.request.method == "POST"', explanation: 'Find login attempts. POST requests often contain usernames and passwords in cleartext.' },
    { title: 'Follow TCP Stream', command: 'Right-click packet → Follow → TCP Stream', explanation: 'Reconstruct the full conversation between client and server. Shows complete HTTP requests/responses.' },
    { title: 'Export HTTP Objects', command: 'File → Export Objects → HTTP', explanation: 'Extract all files downloaded over HTTP — images, documents, executables.' },
  ],
  intermediateUsage: [
    { title: 'Find Cleartext Credentials', command: 'ftp || telnet || http.request.method == "POST" || smtp', explanation: 'Filter for protocols that transmit credentials in cleartext.' },
    { title: 'DNS Exfiltration Detection', command: 'dns && dns.qry.name contains ".evil.com"', explanation: 'Detect DNS tunneling/exfiltration by filtering suspicious DNS queries.' },
    { title: 'TShark (CLI Version)', command: 'tshark -r capture.pcap -Y "http.request.method==POST" -T fields -e http.host -e http.request.uri -e urlencoded-form.value', explanation: 'Command-line extraction of HTTP POST data from pcap files.' },
  ],
  commonMistakes: [
    { mistake: 'Using capture filters instead of display filters', why: 'Capture filters discard non-matching packets permanently. Display filters just hide them.', fix: 'Use display filters (top bar) for analysis. Only use capture filters for live performance.' },
    { mistake: 'Not following streams', why: 'Individual packets are hard to read. Streams show the full conversation.', fix: 'Right-click → Follow → TCP/HTTP Stream for readable output.' },
    { mistake: 'Ignoring Export Objects', why: 'Manually looking through packets for transferred files is slow.', fix: 'Use File → Export Objects → HTTP to automatically extract all downloaded files.' },
  ],
  seeAlso: { tools: ['tcpdump', 'nmap', 'responder'], technologies: [], externalLinks: [{ name: 'Wireshark Display Filter Reference', url: 'https://www.wireshark.org/docs/dfref/' }] },
};
