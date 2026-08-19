// NullPath Tool — Radare2 (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'radare2', name: 'Radare2', category: ToolCategory.BINARY_EXPLOIT, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://rada.re', github: 'https://github.com/radareorg/radare2',
  attackPhases: [AttackPhase.RECON, AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'CLI-based reverse engineering framework — disassemble, debug, and patch binaries.',
    longDescription: 'Radare2 is a command-line reverse engineering framework. It supports disassembly, debugging, binary patching, ROP gadget finding, and scripting. While Ghidra has a better decompiler, radare2 excels at quick command-line analysis, automated scripting, and environments where a GUI isn\'t available.',
    keyCapabilities: [
      'Disassembly and analysis', 'ROP gadget finder', 'Binary patching', 'Debugging (r2 -d)',
      'String extraction', 'Cross-reference analysis', 'Scriptable via r2pipe',
      'Multi-architecture support',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install radare2', notes: 'Pre-installed' }], verifyCommand: 'r2 -v', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Commands', items: [
      { flag: 'aaa', name: 'Full Analysis', description: 'Analyze all functions, strings, xrefs', difficulty: Difficulty.BEGINNER },
      { flag: 'afl', name: 'List Functions', description: 'List all discovered functions', difficulty: Difficulty.BEGINNER },
      { flag: 'iz / izz', name: 'Strings', description: 'List strings in data section / all strings', difficulty: Difficulty.BEGINNER },
      { flag: 'pdf', name: 'Print Function', description: 'Disassemble current function', difficulty: Difficulty.BEGINNER },
      { flag: 's ADDR', name: 'Seek', description: 'Navigate to address or function', difficulty: Difficulty.BEGINNER },
      { flag: '/R', name: 'ROP Gadgets', description: 'Search for ROP gadgets', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'VV', name: 'Visual Graph', description: 'ASCII function graph mode', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'wa', name: 'Write Assembly', description: 'Patch instructions', difficulty: Difficulty.ADVANCED },
    ]},
  ],
  beginnerUsage: [
    { title: 'Quick Binary Analysis', command: 'r2 -A binary\n[0x00401000]> afl\n[0x00401000]> s main\n[0x00401000]> pdf', explanation: '-A = auto-analyze. List functions, seek to main, print disassembly.' },
    { title: 'Find Strings', command: 'r2 binary\n[0x00401000]> aaa\n[0x00401000]> izz | grep -i password', explanation: 'Search for password-related strings in the binary.' },
    { title: 'Find ROP Gadgets', command: 'r2 binary\n[0x00401000]> /R pop rdi', explanation: 'Search for specific ROP gadgets for exploit development.' },
  ],
  intermediateUsage: [
    { title: 'Visual Mode', command: 'r2 -A binary\n[0x00401000]> s main\n[0x00401000]> VV', explanation: 'Enter visual graph mode — shows function flow with blocks and arrows.' },
    { title: 'Debug Mode', command: 'r2 -d binary\n[0x7f...]> db main\n[0x7f...]> dc\n[0x7f...]> dr', explanation: 'Debug: set breakpoint at main, continue, dump registers.' },
  ],
  commonMistakes: [
    { mistake: 'Not running analysis first', why: 'Without analysis (aaa), r2 doesn\'t identify functions or strings.', fix: 'Always: r2 -A binary (or run aaa manually after opening).' },
    { mistake: 'Being intimidated by the CLI', why: 'r2 has a steep learning curve but is very powerful.', fix: 'Start with: afl (functions), iz (strings), pdf (disasm). Master these 3 first.' },
  ],
  seeAlso: { tools: ['ghidra', 'gdb-pwndbg', 'pwntools'], technologies: [], externalLinks: [{ name: 'R2 Book', url: 'https://book.rada.re' }] },
};
