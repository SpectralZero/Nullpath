// ============================================================
// NullPath Tool Documentation — Nmap (Tier 1 Reference Implementation)
// ============================================================

import { ToolCategory, ToolTier, AttackPhase, Difficulty, HTBFrequency } from '../schema.js';

export const toolData = {
  id: 'nmap',
  name: 'Nmap',
  fullName: 'Network Mapper',
  category: ToolCategory.NETWORK_RECON,
  tier: ToolTier.TIER_1,
  version: '7.94+',
  website: 'https://nmap.org',
  github: 'https://github.com/nmap/nmap',
  platforms: ['linux', 'windows', 'macos'],
  attackPhases: [AttackPhase.RECON, AttackPhase.FOOTHOLD],
  htbFrequency: HTBFrequency.COMMON,

  // ── What It Is ──
  whatItIs: {
    oneLiner: 'The industry-standard open-source network scanner for port discovery, service detection, OS fingerprinting, and scripting-based vulnerability assessment.',
    longDescription: `Nmap ("Network Mapper") is a free, open-source utility for network discovery and security auditing. It uses raw IP packets to determine available hosts, their services, OS versions, packet filter/firewall configurations, and dozens of other characteristics. Nmap is the single most important reconnaissance tool in any penetration tester's arsenal — if you run one tool first, it's nmap.`,
    keyCapabilities: [
      'TCP SYN/Connect/ACK/FIN/Xmas/NULL scan types',
      'UDP scanning with version detection',
      'Service version detection (-sV) with configurable intensity',
      'OS fingerprinting (-O) using TCP/IP stack analysis',
      'NSE (Nmap Scripting Engine) with 600+ scripts',
      'Output in normal, XML, grepable, and JSON formats',
      'Timing templates (T0-T5) for speed vs. stealth tradeoffs',
      'Host discovery with multiple probe types',
      'IPv6 scanning support',
      'Traceroute and network topology mapping',
    ],
  },

  // ── Installation ──
  installation: {
    methods: [
      { platform: 'Kali/Debian', command: 'sudo apt install nmap', notes: 'Pre-installed on Kali' },
      { platform: 'Arch', command: 'sudo pacman -S nmap', notes: '' },
      { platform: 'macOS', command: 'brew install nmap', notes: '' },
      { platform: 'Windows', command: 'choco install nmap', notes: 'Or download from nmap.org' },
      { platform: 'Source', command: 'git clone https://github.com/nmap/nmap && cd nmap && ./configure && make && sudo make install', notes: 'For latest features' },
    ],
    verifyCommand: 'nmap --version',
    requiredPrivileges: 'Root/sudo required for SYN scan (-sS), OS detection (-O), and most raw packet operations. TCP connect scan (-sT) works without root.',
  },

  // ── Core Concepts ──
  coreConcepts: [
    {
      name: 'Scan Types',
      description: 'Different TCP flag combinations reveal different information and have different stealth profiles.',
      items: [
        { flag: '-sS', name: 'SYN scan (stealth)', description: 'Half-open scan — sends SYN, reads response, never completes handshake. Default for root users. Fastest and most common.', difficulty: Difficulty.BEGINNER },
        { flag: '-sT', name: 'TCP Connect scan', description: 'Completes full TCP handshake. Used when running without root. Slower, more detectable, but works without raw sockets.', difficulty: Difficulty.BEGINNER },
        { flag: '-sU', name: 'UDP scan', description: 'Sends UDP packets and analyzes ICMP responses. Very slow but critical — many services (DNS, SNMP, TFTP) run only on UDP.', difficulty: Difficulty.BEGINNER },
        { flag: '-sA', name: 'ACK scan', description: 'Maps firewall rulesets — determines if ports are filtered vs unfiltered. Does not determine open/closed.', difficulty: Difficulty.INTERMEDIATE },
        { flag: '-sN/-sF/-sX', name: 'NULL/FIN/Xmas scans', description: 'Exploit RFC loophole. Can bypass some stateless firewalls. Response: no reply = open|filtered, RST = closed.', difficulty: Difficulty.ADVANCED },
        { flag: '-sV', name: 'Version detection', description: 'Probes open ports to determine service/version. Intensity 0-9 controls probe depth.', difficulty: Difficulty.BEGINNER },
        { flag: '-sC', name: 'Default scripts', description: 'Equivalent to --script=default. Runs safe, useful NSE scripts against discovered services.', difficulty: Difficulty.BEGINNER },
        { flag: '-O', name: 'OS detection', description: 'TCP/IP stack fingerprinting to identify operating system. Requires at least one open and one closed port.', difficulty: Difficulty.BEGINNER },
      ],
    },
    {
      name: 'Port Specification',
      description: 'Control which ports are scanned. By default nmap scans top 1000 TCP ports.',
      items: [
        { flag: '-p-', name: 'All ports', description: 'Scans all 65535 TCP ports. Essential — the default top 1000 misses many services on non-standard ports.', difficulty: Difficulty.BEGINNER },
        { flag: '-p 80,443,8080', name: 'Specific ports', description: 'Comma-separated list of specific ports.', difficulty: Difficulty.BEGINNER },
        { flag: '-p 1-1024', name: 'Port range', description: 'Scan a range of ports.', difficulty: Difficulty.BEGINNER },
        { flag: '--top-ports 200', name: 'Top N ports', description: 'Scan the N most common ports from nmap-services database.', difficulty: Difficulty.BEGINNER },
        { flag: '-p U:53,161,T:80,443', name: 'Protocol-specific', description: 'Specify UDP and TCP ports separately.', difficulty: Difficulty.INTERMEDIATE },
      ],
    },
    {
      name: 'Timing & Performance',
      description: 'Balance speed, accuracy, and stealth.',
      items: [
        { flag: '-T0', name: 'Paranoid', description: '5 minute inter-probe delay. IDS evasion only.', difficulty: Difficulty.ADVANCED },
        { flag: '-T1', name: 'Sneaky', description: '15 second delay. Slow but stealthy.', difficulty: Difficulty.ADVANCED },
        { flag: '-T2', name: 'Polite', description: '0.4 second delay. Reduced network load.', difficulty: Difficulty.INTERMEDIATE },
        { flag: '-T3', name: 'Normal', description: 'Default timing. Parallel scans with reasonable delays.', difficulty: Difficulty.BEGINNER },
        { flag: '-T4', name: 'Aggressive', description: 'Assumes fast, reliable network. Good for CTF/HTB.', difficulty: Difficulty.BEGINNER },
        { flag: '-T5', name: 'Insane', description: 'Maximum speed. May sacrifice accuracy. Local networks only.', difficulty: Difficulty.INTERMEDIATE },
        { flag: '--min-rate 1000', name: 'Minimum packet rate', description: 'Guarantees at least N packets/second. Combine with -T4 for fast full scans.', difficulty: Difficulty.INTERMEDIATE },
      ],
    },
    {
      name: 'Output',
      description: 'Save scan results in multiple formats for later analysis.',
      items: [
        { flag: '-oN file.txt', name: 'Normal output', description: 'Human-readable text file. Good for reports.', difficulty: Difficulty.BEGINNER },
        { flag: '-oX file.xml', name: 'XML output', description: 'Structured XML for tool integration (searchsploit, Metasploit).', difficulty: Difficulty.INTERMEDIATE },
        { flag: '-oG file.gnmap', name: 'Grepable output', description: 'Line-based format, easy to grep/awk/cut.', difficulty: Difficulty.INTERMEDIATE },
        { flag: '-oA basename', name: 'All formats', description: 'Saves .nmap, .xml, and .gnmap simultaneously. Best practice.', difficulty: Difficulty.BEGINNER },
      ],
    },
    {
      name: 'NSE (Scripting Engine)',
      description: 'Nmap\'s scripting engine runs Lua scripts for vulnerability detection, brute-force, and advanced enumeration.',
      items: [
        { flag: '--script vuln', name: 'Vulnerability scripts', description: 'Runs all scripts in the "vuln" category. Checks for known CVEs.', difficulty: Difficulty.INTERMEDIATE },
        { flag: '--script safe', name: 'Safe scripts', description: 'Scripts unlikely to crash services. Good for production.', difficulty: Difficulty.INTERMEDIATE },
        { flag: '--script smb-enum-shares', name: 'Specific script', description: 'Run a single named script.', difficulty: Difficulty.INTERMEDIATE },
        { flag: '--script "smb-*"', name: 'Wildcard scripts', description: 'Run all scripts matching a pattern.', difficulty: Difficulty.INTERMEDIATE },
        { flag: '--script-args', name: 'Script arguments', description: 'Pass arguments to scripts (e.g., credentials for brute-force).', difficulty: Difficulty.ADVANCED },
      ],
    },
  ],

  // ── Usage: Beginner ──
  beginnerUsage: [
    {
      title: 'Quick TCP scan — Your first scan on every box',
      command: 'nmap -sC -sV -oN initial.txt {target}',
      explanation: 'Runs default scripts (-sC) + version detection (-sV) against top 1000 TCP ports. Saves results. This is your starting point for every engagement.',
      output: `PORT     STATE SERVICE     VERSION
22/tcp   open  ssh         OpenSSH 8.9p1 Ubuntu 3ubuntu0.4
80/tcp   open  http        Apache httpd 2.4.52
443/tcp  open  ssl/http    Apache httpd 2.4.52
3306/tcp open  mysql       MySQL 5.7.40`,
      nextStep: 'Review open ports → investigate each service → run targeted scans.',
    },
    {
      title: 'Full TCP port scan — Don\'t miss non-standard ports',
      command: 'nmap -p- --min-rate 5000 -oN allports.txt {target}',
      explanation: 'Scans ALL 65535 TCP ports at high speed. Always run this — the default top-1000 scan misses services on unusual ports (8443, 9090, 50000, etc.).',
      output: `PORT      STATE SERVICE
22/tcp    open  ssh
80/tcp    open  http
8080/tcp  open  http-proxy
50000/tcp open  ibm-db2`,
      nextStep: 'Take the discovered ports → run targeted -sC -sV -p PORTS scan.',
    },
    {
      title: 'Top UDP ports — The ports everyone forgets',
      command: 'sudo nmap -sU --top-ports 50 -sV -oN udp.txt {target}',
      explanation: 'UDP scanning is slow, so we limit to top 50 ports. Requires sudo. Catches DNS (53), SNMP (161/162), TFTP (69), NTP (123).',
      output: `PORT    STATE         SERVICE
53/udp  open          domain
161/udp open          snmp
69/udp  open|filtered tftp`,
      nextStep: 'If SNMP is open → try community strings (public, private). If DNS → try zone transfer.',
    },
  ],

  // ── Usage: Intermediate ──
  intermediateUsage: [
    {
      title: 'Targeted service enumeration with scripts',
      command: 'nmap -sC -sV -p 22,80,443,445,3306 -oA targeted {target}',
      explanation: 'After full port scan reveals open ports, run focused scans with all output formats (-oA). This gives you normal, XML, and grepable output.',
      tips: ['Use -oA (all formats) to have data ready for different tools', 'The XML output can be imported into Metasploit: db_import targeted.xml'],
    },
    {
      title: 'Vulnerability scanning with NSE',
      command: 'nmap --script vuln -p 80,443 -oN vuln-scan.txt {target}',
      explanation: 'Runs all vulnerability-category scripts. Checks for Heartbleed, ShellShock, MS17-010, and dozens of other known CVEs.',
      tips: ['vuln scripts may trigger IDS alerts', 'For specific CVEs: --script smb-vuln-ms17-010'],
    },
    {
      title: 'SMB enumeration deep dive',
      command: 'nmap --script "smb-enum-*,smb-vuln-*,smb-os-discovery" -p 445 -oN smb.txt {target}',
      explanation: 'Comprehensive SMB enumeration: shares, users, OS version, and vulnerability checks in one scan.',
      tips: ['Add --script-args smbusername=user,smbpassword=pass for authenticated enum', 'smb-os-discovery reveals exact Windows version and domain'],
    },
    {
      title: 'HTTP enumeration scripts',
      command: 'nmap --script "http-enum,http-title,http-methods,http-headers,http-robots*" -p 80,443,8080 -oN http.txt {target}',
      explanation: 'Discovers common web paths, titles, allowed methods, headers, and robots.txt. Quick web fingerprinting without leaving nmap.',
      tips: ['http-enum checks for common admin panels, config files, and backup paths'],
    },
  ],

  // ── Usage: Advanced ──
  advancedUsage: [
    {
      title: 'Firewall evasion — Fragment + decoy',
      command: 'sudo nmap -f -D RND:5 -sS -T2 --data-length 24 -oN stealth.txt {target}',
      explanation: '-f fragments packets, -D RND:5 adds 5 random decoy IPs, -T2 slows timing, --data-length appends random data. Makes scan harder to correlate.',
      caveats: ['Decoys don\'t work with -sT (connect scan)', 'Some firewalls reassemble fragments', 'Slower but significantly harder to detect'],
    },
    {
      title: 'Source port manipulation',
      command: 'sudo nmap --source-port 53 -sS -p- {target}',
      explanation: 'Sets source port to 53 (DNS). Some firewalls allow traffic from port 53 because they assume it\'s DNS replies.',
      caveats: ['Also try port 88 (Kerberos), 80, 443', 'Requires root for raw sockets'],
    },
    {
      title: 'IPv6 scanning',
      command: 'nmap -6 -sC -sV -p- {target_ipv6}',
      explanation: 'IPv6 scanning is frequently overlooked. Many services are dual-stack but only firewalled on IPv4.',
      caveats: ['IPv6 host discovery is different — use -6 with specific targets', 'Link-local addresses need interface specification'],
    },
    {
      title: 'Custom NSE script with arguments',
      command: 'nmap --script http-brute --script-args http-brute.path=/admin,userdb=users.txt,passdb=pass.txt -p 80 {target}',
      explanation: 'Uses NSE http-brute to brute-force a web login. Script arguments control the target path, username list, and password list.',
      caveats: ['Hydra is generally better for brute-force', 'Check lockout policies first'],
    },
  ],

  // ── HTB / CTF Recipes ──
  htbRecipes: [
    {
      name: 'HTB Standard Recon (2-Phase)',
      description: 'The standard approach used by top HTB players. Phase 1: fast full port discovery. Phase 2: deep targeted enumeration.',
      commands: [
        { step: 1, command: 'nmap -p- --min-rate 10000 -oN ports.txt {target}', description: 'Discover all open ports in ~30 seconds' },
        { step: 2, command: 'nmap -sC -sV -p {discovered_ports} -oA targeted {target}', description: 'Deep scan only discovered ports' },
      ],
      frequency: HTBFrequency.COMMON,
      difficulty: Difficulty.BEGINNER,
      seenIn: ['Every HTB machine', 'OSCP exam'],
    },
    {
      name: 'Hidden Web Service Discovery',
      description: 'When initial scans show only SSH + HTTP, look for additional web services on non-standard ports.',
      commands: [
        { step: 1, command: 'nmap -p- --min-rate 5000 {target}', description: 'Full port scan reveals 8080, 8443, 9090...' },
        { step: 2, command: 'nmap -sC -sV -p 8080,8443,9090 {target}', description: 'Identify the web services' },
        { step: 3, command: 'curl -sI http://{target}:8080', description: 'Check headers for technology fingerprints' },
      ],
      frequency: HTBFrequency.COMMON,
      difficulty: Difficulty.BEGINNER,
      seenIn: ['HTB Easy/Medium machines'],
    },
    {
      name: 'UDP-Only Service (SNMP → Foothold)',
      description: 'Some machines hide credentials in SNMP. If TCP gives nothing interesting, always check UDP.',
      commands: [
        { step: 1, command: 'sudo nmap -sU --top-ports 20 -sV {target}', description: 'Quick UDP scan' },
        { step: 2, command: 'snmpwalk -v2c -c public {target}', description: 'If SNMP open, walk MIB tree' },
        { step: 3, command: 'snmpwalk -v2c -c public {target} hrSWRunName', description: 'Enumerate running processes' },
      ],
      frequency: HTBFrequency.OCCASIONAL,
      difficulty: Difficulty.INTERMEDIATE,
      seenIn: ['HTB Mirai', 'HTB Conceal'],
    },
    {
      name: 'Script-Based Vuln Check → Exploit',
      description: 'Use nmap vulnerability scripts to identify known CVEs, then validate with Metasploit or manual exploit.',
      commands: [
        { step: 1, command: 'nmap --script vuln -p 445 {target}', description: 'Check for SMB vulnerabilities (EternalBlue, etc.)' },
        { step: 2, command: 'nmap --script smb-vuln-ms17-010 -p 445 {target}', description: 'Targeted MS17-010 check' },
      ],
      frequency: HTBFrequency.OCCASIONAL,
      difficulty: Difficulty.INTERMEDIATE,
      seenIn: ['HTB Blue', 'HTB Legacy'],
    },
  ],

  // ── Common Mistakes ──
  commonMistakes: [
    {
      mistake: 'Only scanning default top 1000 ports',
      why: 'Non-standard ports (5985 WinRM, 8080 alt-HTTP, 50000 Jenkins) are missed. Many HTB boxes hide services on high ports.',
      fix: 'Always run -p- (all ports) as a separate scan. Use --min-rate 5000 to keep it fast.',
    },
    {
      mistake: 'Forgetting UDP scanning',
      why: 'DNS, SNMP, TFTP, NTP, and other UDP services are invisible to TCP scans. SNMP community strings are a common foothold.',
      fix: 'Run sudo nmap -sU --top-ports 50 as a standard step in your methodology.',
    },
    {
      mistake: 'Using -T5 and --min-rate 10000 on real networks',
      why: 'Aggressive timing can crash fragile services, trigger IDS, or produce inaccurate results (dropped packets marked as filtered).',
      fix: 'Use -T4 on CTF/lab networks. Use -T2 or -T3 on production. Verify missed ports with targeted rescans.',
    },
    {
      mistake: 'Not saving output (-oA)',
      why: 'You\'ll need to re-scan if results aren\'t saved. XML output is needed for Metasploit import and searchsploit cross-reference.',
      fix: 'Always use -oA basename to save all three formats simultaneously.',
    },
    {
      mistake: 'Running -sC -sV on all 65535 ports at once',
      why: 'Version detection + scripts on every port is extremely slow. Can take 30+ minutes.',
      fix: 'Phase your scans: fast -p- first to find open ports, then targeted -sC -sV only on discovered ports.',
    },
    {
      mistake: 'Ignoring nmap scripts for service-specific enum',
      why: 'Running nmap then switching to separate tools for SMB/HTTP/DNS enum. NSE scripts can do a lot in one pass.',
      fix: 'After finding services, run nmap --script "smb-*" or --script "http-*" before reaching for other tools.',
    },
  ],

  // ── See Also ──
  seeAlso: {
    tools: ['masscan', 'rustscan', 'netcat'],
    technologies: ['ssh', 'smb', 'dns', 'snmp', 'apache-httpd', 'nginx'],
    findings: ['version-disclosure', 'default-page-present', 'known-cve'],
    toolFamilies: ['port-scanning', 'fingerprinting', 'enumeration-services'],
    externalLinks: [
      { name: 'Nmap Reference Guide', url: 'https://nmap.org/book/man.html' },
      { name: 'NSE Script Database', url: 'https://nmap.org/nsedoc/' },
      { name: 'Nmap Cheat Sheet (SANS)', url: 'https://www.stationx.net/nmap-cheat-sheet/' },
    ],
  },
};

export default toolData;
