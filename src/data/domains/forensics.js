// ============================================================
// NullPath Domain — Forensics & DFIR
// ============================================================
import { DomainId, AttackPhase, Difficulty, HTBFrequency } from '../schema.js';

export const domainData = {
  id: DomainId.FORENSICS,
  name: 'Forensics & DFIR',
  tagline: 'Memory dumps, disk images, network captures, and steganography.',
  overview: {
    description: 'Digital forensics involves analyzing artifacts from compromised systems: memory dumps, disk images, network captures, log files, and steganographic content. In CTFs, forensics challenges test your ability to extract hidden data and reconstruct attacker activity.',
    whyItMatters: [
      'Forensics challenges appear in every CTF competition',
      'Memory forensics reveals credentials, processes, and network connections',
      'PCAP analysis shows attacker communication and exfiltrated data',
      'Steganography hides data in images, audio, and documents',
    ],
    prerequisites: ['Understanding of file systems (NTFS, ext4)', 'Network protocol basics (TCP, HTTP, DNS)', 'Basic scripting (Python)', 'Familiarity with hex editors'],
    osFrequency: { htb: HTBFrequency.OCCASIONAL, oscp: HTBFrequency.RARE, realWorld: HTBFrequency.COMMON },
  },
  attackSurface: {
    entryPoints: [
      { name: 'Memory Dumps', description: 'Analyze RAM dumps with Volatility for processes, passwords, network connections.', phase: AttackPhase.RECON },
      { name: 'PCAP Files', description: 'Network traffic captures containing credentials, files, and C2 communication.', phase: AttackPhase.RECON },
      { name: 'Disk Images', description: 'Full disk or partition images for file recovery and timeline analysis.', phase: AttackPhase.RECON },
      { name: 'Steganography', description: 'Data hidden in images, audio, PDFs, or other media files.', phase: AttackPhase.RECON },
    ],
    commonMisconfigurations: [],
  },
  techniques: [
    {
      id: 'memory-forensics', name: 'Memory Forensics (Volatility)', phase: AttackPhase.RECON, difficulty: Difficulty.INTERMEDIATE,
      description: 'Analyze RAM dumps to find running processes, network connections, loaded DLLs, and cached credentials.',
      steps: [
        { command: 'vol.py -f memdump.raw imageinfo', description: 'Identify OS profile' },
        { command: 'vol.py -f memdump.raw --profile=Win7SP1x64 pslist', description: 'List running processes' },
        { command: 'vol.py -f memdump.raw --profile=Win7SP1x64 hashdump', description: 'Dump password hashes from memory' },
        { command: 'vol.py -f memdump.raw --profile=Win7SP1x64 netscan', description: 'Network connections' },
        { command: 'vol.py -f memdump.raw --profile=Win7SP1x64 filescan | grep -i ".txt\\|.doc\\|.pdf"', description: 'Find files in memory' },
      ],
      tools: [], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
    {
      id: 'pcap-analysis', name: 'PCAP/Network Analysis', phase: AttackPhase.RECON, difficulty: Difficulty.BEGINNER,
      description: 'Analyze network captures for credentials, file transfers, DNS queries, and suspicious traffic.',
      steps: [
        { command: 'wireshark capture.pcap', description: 'Open in Wireshark for visual analysis' },
        { command: 'tshark -r capture.pcap -Y "http.request.method==POST" -T fields -e http.file_data', description: 'Extract POST data (credentials)' },
        { command: 'tshark -r capture.pcap -Y "ftp.request.command==PASS" -T fields -e ftp.request.arg', description: 'Extract FTP passwords' },
        { command: 'File → Export Objects → HTTP (in Wireshark)', description: 'Extract transferred files' },
      ],
      tools: ['nmap'], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
    {
      id: 'steganography', name: 'Steganography', phase: AttackPhase.RECON, difficulty: Difficulty.BEGINNER,
      description: 'Extract data hidden in images, audio, or documents using stego tools.',
      steps: [
        { command: 'exiftool image.png', description: 'Check metadata for hidden info' },
        { command: 'strings image.png | grep -i flag', description: 'Search for readable strings' },
        { command: 'steghide extract -sf image.jpg', description: 'Extract steghide-embedded data' },
        { command: 'binwalk -e image.png', description: 'Extract embedded files' },
        { command: 'zsteg image.png', description: 'Detect LSB steganography in PNG' },
      ],
      tools: [], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
    {
      id: 'disk-forensics', name: 'Disk Image Analysis', phase: AttackPhase.RECON, difficulty: Difficulty.INTERMEDIATE,
      description: 'Mount and analyze disk images to recover deleted files, examine file systems, and build timelines.',
      steps: [
        { command: 'fdisk -l disk.img', description: 'List partitions in disk image' },
        { command: 'mount -o loop,offset=1048576 disk.img /mnt', description: 'Mount partition (calculate offset from fdisk)' },
        { command: 'autopsy  # Or: sleuthkit tools (fls, icat)', description: 'GUI forensic browser' },
        { command: 'photorec disk.img', description: 'Recover deleted files by carving' },
      ],
      tools: [], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
  ],
  decisionTree: {
    root: 'What artifact do you have?',
    nodes: [
      { id: 'mem', question: 'Memory dump (.raw, .vmem)?', children: [
        { label: 'Volatility → processes, hashes, connections', technique: 'memory-forensics' },
      ]},
      { id: 'pcap', question: 'Network capture (.pcap)?', children: [
        { label: 'Wireshark/tshark → credentials, files, C2', technique: 'pcap-analysis' },
      ]},
      { id: 'img', question: 'Image/audio file?', children: [
        { label: 'exiftool, steghide, binwalk, zsteg', technique: 'steganography' },
      ]},
      { id: 'disk', question: 'Disk image (.img, .E01)?', children: [
        { label: 'Mount, Autopsy, file carving', technique: 'disk-forensics' },
      ]},
    ],
  },
  tools: [],
  relatedTechnologies: [],
  seeAlso: {
    domains: ['reversing'],
    externalLinks: [
      { name: 'Volatility3', url: 'https://github.com/volatilityfoundation/volatility3' },
      { name: 'CyberDefenders', url: 'https://cyberdefenders.org/' },
    ],
  },
};
export default domainData;
