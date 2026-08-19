// ============================================================
// NullPath Domain — Reversing
// ============================================================
import { DomainId, AttackPhase, Difficulty, HTBFrequency } from '../schema.js';

export const domainData = {
  id: DomainId.REVERSING,
  name: 'Reversing',
  tagline: 'Decompile, disassemble, debug — understand what the binary does.',
  overview: {
    description: 'Reverse engineering analyzes compiled binaries to understand their functionality without source code. Key skills: reading disassembly (x86/ARM), using decompilers (Ghidra, IDA), dynamic analysis with debuggers (GDB, x64dbg), and bypassing anti-debug/obfuscation techniques.',
    whyItMatters: [
      'CTF reversing challenges are common and high-value',
      'Malware analysis requires strong reversing skills',
      'Understanding compiled code helps with exploit development',
      'Keygen/crackme challenges train pattern recognition',
    ],
    prerequisites: ['Basic x86/x64 assembly', 'C/C++ programming', 'Understanding of compilation and linking', 'Familiarity with ELF/PE binary formats'],
    osFrequency: { htb: HTBFrequency.OCCASIONAL, oscp: HTBFrequency.RARE, realWorld: HTBFrequency.OCCASIONAL },
  },
  attackSurface: {
    entryPoints: [
      { name: 'Static Analysis', description: 'Disassembly and decompilation without executing the binary.', phase: AttackPhase.RECON },
      { name: 'Dynamic Analysis', description: 'Running the binary under a debugger to observe behavior.', phase: AttackPhase.RECON },
      { name: 'String Analysis', description: 'Extract readable strings for clues about functionality.', phase: AttackPhase.RECON },
    ],
    commonMisconfigurations: [
      'Hardcoded passwords/keys in binary',
      'Debug symbols not stripped',
      'Weak obfuscation (simple XOR, base64)',
      'Client-side validation only (no server check)',
    ],
  },
  techniques: [
    {
      id: 'static-analysis', name: 'Static Analysis (Ghidra/IDA)', phase: AttackPhase.RECON, difficulty: Difficulty.INTERMEDIATE,
      description: 'Load binary into Ghidra or IDA Pro for disassembly and decompilation. Identify main logic, string refs, and interesting functions.',
      steps: [
        { command: 'ghidra &  # Open Ghidra, create project, import binary', description: 'Load binary into Ghidra' },
        { command: 'file binary && strings binary | grep -i flag', description: 'Quick file type check + string extraction' },
        { command: 'objdump -d binary | less', description: 'CLI disassembly' },
        { command: 'readelf -a binary', description: 'ELF header, sections, symbols' },
      ],
      tools: ['gdb'], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
    {
      id: 'dynamic-analysis', name: 'Dynamic Analysis (GDB/x64dbg)', phase: AttackPhase.RECON, difficulty: Difficulty.INTERMEDIATE,
      description: 'Run binary under debugger. Set breakpoints at comparison points, inspect registers and memory.',
      steps: [
        { command: 'gdb ./binary', description: 'Start GDB' },
        { command: 'break main && run', description: 'Set breakpoint at main and run' },
        { command: 'info registers && x/20x $rsp', description: 'Inspect registers and stack' },
        { command: 'ni / si', description: 'Step over / step into instructions' },
      ],
      tools: ['gdb'], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
    {
      id: 'patching', name: 'Binary Patching', phase: AttackPhase.FOOTHOLD, difficulty: Difficulty.INTERMEDIATE,
      description: 'Modify binary instructions to bypass checks (change JNZ to JZ, NOP out comparisons).',
      steps: [
        { command: '# In Ghidra: right-click instruction → Patch Instruction', description: 'Patch conditional jump' },
        { command: 'printf "\\x90\\x90" | dd of=binary bs=1 seek=OFFSET conv=notrunc', description: 'NOP out instruction at offset' },
      ],
      tools: ['gdb'], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
    {
      id: 'anti-debug', name: 'Anti-Debug Bypass', phase: AttackPhase.FOOTHOLD, difficulty: Difficulty.ADVANCED,
      description: 'Bypass anti-debugging techniques: ptrace checks, timing checks, IsDebuggerPresent, etc.',
      steps: [
        { command: 'LD_PRELOAD=./fake_ptrace.so ./binary', description: 'Override ptrace with fake library' },
        { command: 'set $eax = 0  # In GDB at ptrace check', description: 'Fake ptrace return value' },
      ],
      tools: ['gdb'], relatedFindings: [], htbFrequency: HTBFrequency.RARE,
    },
  ],
  decisionTree: {
    root: 'Start with strings and file, then choose approach:',
    nodes: [
      { id: 'static', question: 'Binary is small/simple?', children: [
        { label: 'Static analysis in Ghidra → find main logic', technique: 'static-analysis' },
      ]},
      { id: 'dynamic', question: 'Binary has complex logic or anti-RE?', children: [
        { label: 'Dynamic analysis with GDB → set breakpoints', technique: 'dynamic-analysis' },
        { label: 'Anti-debug detected → bypass first', technique: 'anti-debug' },
      ]},
      { id: 'patch', question: 'Need to bypass a check?', children: [
        { label: 'Patch conditional jumps or NOP instructions', technique: 'patching' },
      ]},
    ],
  },
  tools: ['gdb'],
  relatedTechnologies: [],
  seeAlso: {
    domains: ['binary-exploitation'],
    externalLinks: [
      { name: 'Ghidra', url: 'https://ghidra-sre.org/' },
      { name: 'CrackMes.One', url: 'https://crackmes.one/' },
    ],
  },
};
export default domainData;
