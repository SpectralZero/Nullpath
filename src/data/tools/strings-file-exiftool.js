// NullPath Tool — strings / file / exiftool (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'strings-file-exiftool', name: 'strings / file / exiftool', category: ToolCategory.FORENSICS, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: null, github: null,
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'File analysis trinity — identify, extract, and examine files during recon and post-exploit.',
    longDescription: 'Three essential file analysis tools: `file` identifies file types by magic bytes, `strings` extracts readable text from binaries, and `exiftool` reads metadata from images/documents. Together they form the first step in analyzing any unknown file found during a pentest.',
    keyCapabilities: [
      'file: Identify file type by magic bytes', 'strings: Extract readable ASCII/Unicode from binaries',
      'exiftool: Read/write metadata (EXIF, XMP, IPTC)', 'Credential discovery in binaries',
      'Username extraction from document metadata', 'Hidden data detection',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install file binutils libimage-exiftool-perl', notes: 'Pre-installed' }], verifyCommand: 'file --version && strings --version && exiftool -ver', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Commands', items: [
      { flag: 'file FILENAME', name: 'Identify', description: 'Determine file type: ELF, PE, JPEG, ZIP, etc.', difficulty: Difficulty.BEGINNER },
      { flag: 'strings FILENAME', name: 'Extract Text', description: 'Pull readable strings from binary files', difficulty: Difficulty.BEGINNER },
      { flag: 'strings -n 8', name: 'Min Length', description: 'Only show strings 8+ chars (reduces noise)', difficulty: Difficulty.BEGINNER },
      { flag: 'strings -e l', name: 'Unicode', description: 'Extract Unicode strings (Windows binaries)', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'exiftool FILENAME', name: 'Metadata', description: 'Show all metadata (author, GPS, camera, etc.)', difficulty: Difficulty.BEGINNER },
      { flag: 'exiftool -r DIR', name: 'Recursive', description: 'Extract metadata from all files in directory', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Identify Unknown File', command: 'file mystery_file', explanation: 'Determine what type of file it is regardless of extension.', output: 'mystery_file: ELF 64-bit LSB executable, x86-64\n# or\nmystery_file: Zip archive data\n# or\nmystery_file: PNG image data, 800 x 600', nextStep: 'Once identified: ELF → run/analyze with Ghidra, ZIP → unzip, Image → exiftool' },
    { title: 'Find Passwords in Binary', command: 'strings binary_file | grep -iE "pass|pwd|key|token|secret|admin"', explanation: 'Search binary for hardcoded credentials. Shockingly common.' },
    { title: 'Get Document Author', command: 'exiftool document.pdf', explanation: 'Extract author name from PDF/DOC metadata. Author = potential username.', output: 'File Name: document.pdf\nAuthor: j.smith\nCreator Tool: Microsoft Word 2019' },
  ],
  intermediateUsage: [
    { title: 'Batch Username Extraction', command: 'exiftool -r -Author -Creator ./downloaded_docs/ 2>/dev/null | grep -v "^$" | sort -u', explanation: 'Extract all author names from downloaded documents — build a username list.' },
    { title: 'Find URLs in Binary', command: 'strings binary_file | grep -E "https?://"', explanation: 'Find hardcoded URLs, API endpoints, or C2 addresses.' },
    { title: 'Check for Steganography', command: 'file image.jpg\nstrings image.jpg | tail -20\nexiftool image.jpg', explanation: 'First-pass stego analysis: check for appended data, hidden strings, and unusual metadata.' },
  ],
  commonMistakes: [
    { mistake: 'Trusting file extensions', why: 'A .jpg can actually be a .zip, .exe, or anything.', fix: 'Always: file FILENAME to check the real type by magic bytes.' },
    { mistake: 'Not checking strings output', why: 'Hardcoded passwords, API keys, and URLs are extremely common in binaries.', fix: 'Run strings on every binary you find. Grep for passwords, URLs, and keys.' },
    { mistake: 'Ignoring document metadata', why: 'Author names in PDFs/DOCs = real employee usernames.', fix: 'Run exiftool on all downloaded documents. Build username lists from authors.' },
  ],
  seeAlso: { tools: ['binwalk', 'ghidra', 'cewl'], technologies: [], externalLinks: [] },
};
