// NullPath Tool — Binwalk (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'binwalk', name: 'Binwalk', category: ToolCategory.FORENSICS, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/ReFirmLabs/binwalk', github: 'https://github.com/ReFirmLabs/binwalk',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Firmware analysis and embedded file extraction tool.',
    longDescription: 'Binwalk scans binary files for embedded files and executable code. It identifies file signatures within firmware images, disk images, and binary blobs — then extracts them. Essential for CTF challenges involving steganography, firmware reverse engineering, and hidden data recovery.',
    keyCapabilities: [
      'File signature scanning', 'Recursive extraction of embedded files', 'Entropy analysis (detect encrypted/compressed data)',
      'Firmware filesystem extraction (SquashFS, JFFS2, etc.)', 'Custom magic signature support',
      'Hex dump and raw extraction',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install binwalk', notes: 'Pre-installed' }, { platform: 'pip', command: 'pip3 install binwalk', notes: '' }], verifyCommand: 'binwalk -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '(no flag)', name: 'Scan', description: 'Scan file for embedded signatures', difficulty: Difficulty.BEGINNER },
      { flag: '-e', name: 'Extract', description: 'Extract all embedded files', difficulty: Difficulty.BEGINNER },
      { flag: '-Me', name: 'Recursive Extract', description: 'Recursively extract (matryoshka mode)', difficulty: Difficulty.BEGINNER },
      { flag: '-E', name: 'Entropy', description: 'Generate entropy graph', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-W', name: 'Hexdump Compare', description: 'Compare two files in hex', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-D', name: 'Custom Signature', description: 'Define custom extraction rule', difficulty: Difficulty.ADVANCED },
      { flag: '-R', name: 'Raw Bytes', description: 'Search for raw byte sequence', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Scan for Embedded Files', command: 'binwalk firmware.bin', explanation: 'Scan the binary for all recognized file signatures.', output: 'DECIMAL       HEXADECIMAL     DESCRIPTION\n0             0x0             Linux kernel ARM boot executable\n16384         0x4000          LZMA compressed data\n1048576       0x100000        Squashfs filesystem', nextStep: 'Extract with -e to access the embedded files.' },
    { title: 'Extract Everything', command: 'binwalk -e firmware.bin', explanation: 'Extract all embedded files to a _firmware.bin.extracted/ directory.' },
    { title: 'Recursive Extract', command: 'binwalk -Me firmware.bin', explanation: 'Recursively extract nested archives (zip inside tar inside firmware).' },
  ],
  intermediateUsage: [
    { title: 'Entropy Analysis', command: 'binwalk -E firmware.bin', explanation: 'Generate entropy graph. High entropy = encrypted/compressed data. Low entropy = plaintext.', tips: ['Flat high entropy = encryption (can\'t decompress)', 'Variable entropy = compression (binwalk can extract)'] },
    { title: 'CTF Steganography', command: 'binwalk -e suspicious_image.png', explanation: 'Extract hidden files embedded within images. Common CTF technique.' },
    { title: 'Compare Files', command: 'binwalk -W file1.bin file2.bin', explanation: 'Hexdump comparison between two files. Useful for finding differences in firmware versions.' },
  ],
  commonMistakes: [
    { mistake: 'Not using recursive extraction (-Me)', why: 'Files may be nested: a zip inside a tar inside a firmware blob.', fix: 'Use -Me for matryoshka-style extraction. Handles nested containers.' },
    { mistake: 'Confusing high entropy with useful data', why: 'High entropy means encrypted OR compressed. Need to determine which.', fix: 'Use binwalk -e first. If extraction fails, it\'s likely encrypted (need key).' },
  ],
  seeAlso: { tools: ['strings-file-exiftool', 'ghidra', 'radare2'], technologies: [], externalLinks: [] },
};
