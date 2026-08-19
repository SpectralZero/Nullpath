// NullPath Tool — Ghidra (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'ghidra', name: 'Ghidra', category: ToolCategory.FORENSICS, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://ghidra-sre.org', github: 'https://github.com/NationalSecurityAgency/ghidra',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'NSA\'s reverse engineering framework — decompile and analyze binaries.',
    longDescription: 'Ghidra is a free software reverse engineering suite developed by the NSA. It provides disassembly, decompilation, graphing, and scripting capabilities. Essential for CTF binary challenges, malware analysis, and understanding compiled binaries when source code isn\'t available. Its decompiler produces surprisingly readable C-like pseudocode.',
    keyCapabilities: [
      'Decompilation to C-like pseudocode', 'Multi-architecture support (x86, ARM, MIPS, etc.)',
      'Function graph visualization', 'Cross-reference analysis', 'String search and analysis',
      'Scripting with Java/Python', 'Version tracking', 'Collaborative analysis',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install ghidra', notes: '' }, { platform: 'Download', command: 'Download from ghidra-sre.org', notes: 'Requires JDK 17+' }], verifyCommand: 'ghidraRun', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Features', items: [
      { flag: 'CodeBrowser', name: 'Code Browser', description: 'Main analysis window — disassembly + decompiler side by side', difficulty: Difficulty.BEGINNER },
      { flag: 'Decompiler', name: 'Decompiler', description: 'Converts assembly to readable C pseudocode', difficulty: Difficulty.BEGINNER },
      { flag: 'Defined Strings', name: 'Strings', description: 'Window → Defined Strings — find all readable strings', difficulty: Difficulty.BEGINNER },
      { flag: 'Symbol Tree', name: 'Functions', description: 'Browse all functions, imports, and exports', difficulty: Difficulty.BEGINNER },
      { flag: 'XRef', name: 'Cross-References', description: 'Find all references to a function or string', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'Graph', name: 'Function Graph', description: 'Visualize function control flow', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Open and Analyze Binary', command: '1. File → New Project\n2. File → Import File → select binary\n3. Click "Yes" to auto-analyze\n4. Double-click binary in project to open CodeBrowser', explanation: 'Import a binary for analysis. Auto-analysis identifies functions, strings, and cross-references.' },
    { title: 'Find Strings', command: 'Window → Defined Strings\nFilter for interesting strings: "password", "flag", "admin"', explanation: 'Search for readable strings in the binary — passwords, URLs, keys, error messages.' },
    { title: 'Read Decompiled Code', command: 'Click any function in Symbol Tree → Decompiler window shows C pseudocode', explanation: 'The decompiler converts assembly to readable C code. Much easier to understand than raw assembly.' },
  ],
  intermediateUsage: [
    { title: 'Follow Cross-References', command: 'Right-click function/string → References → Show References', explanation: 'Find everywhere a function or string is used. Essential for tracing program logic.' },
    { title: 'Patch Binary', command: 'Right-click instruction → Patch Instruction → modify bytes\nFile → Export Program → export patched binary', explanation: 'Modify instructions in the binary — bypass checks, change conditions.' },
    { title: 'Python Scripting', command: 'Window → Script Manager → New Script → Python\n# Access current program, functions, memory', explanation: 'Automate analysis with Python scripts for batch processing.' },
  ],
  commonMistakes: [
    { mistake: 'Skipping auto-analysis', why: 'Without analysis, functions aren\'t identified and decompiler won\'t work.', fix: 'Always click "Yes" when prompted to auto-analyze after import.' },
    { mistake: 'Only reading assembly', why: 'Assembly is hard to read. Decompiler gives C-like output.', fix: 'Always check the Decompiler window. Rename variables for clarity.' },
    { mistake: 'Not searching strings first', why: 'Strings often reveal the entire program logic quickly.', fix: 'First step: Window → Defined Strings. Search for passwords, flags, URLs.' },
  ],
  seeAlso: { tools: ['radare2', 'gdb-pwndbg', 'binwalk'], technologies: [], externalLinks: [{ name: 'Ghidra Cheat Sheet', url: 'https://ghidra-sre.org' }] },
};
