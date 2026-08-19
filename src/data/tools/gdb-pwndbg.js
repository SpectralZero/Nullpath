// NullPath Tool — GDB + pwndbg (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'gdb-pwndbg', name: 'GDB + pwndbg', category: ToolCategory.BINARY_EXPLOIT, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/pwndbg/pwndbg', github: 'https://github.com/pwndbg/pwndbg',
  attackPhases: [AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'Enhanced debugger for exploit development — GDB with pwndbg makes binary exploitation visual.',
    longDescription: 'GDB is the GNU Debugger. pwndbg is a GDB plugin that adds exploit-dev features: colorized output, context display (registers, stack, code), heap analysis, and ROP gadget search. Together they\'re the standard debugging environment for binary exploitation and CTF challenges.',
    keyCapabilities: [
      'Colorized register, stack, and code display', 'Breakpoint management', 'Memory inspection',
      'ROP gadget search', 'Heap analysis and visualization', 'Cyclic pattern integration',
      'ELF section display', 'Telescope (smart pointer following)',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'git clone https://github.com/pwndbg/pwndbg && cd pwndbg && ./setup.sh', notes: '' }], verifyCommand: 'gdb -q -ex "pwndbg" -ex quit', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Commands', items: [
      { flag: 'r / run', name: 'Run', description: 'Start the program', difficulty: Difficulty.BEGINNER },
      { flag: 'b *ADDR', name: 'Breakpoint', description: 'Set breakpoint at address', difficulty: Difficulty.BEGINNER },
      { flag: 'c / continue', name: 'Continue', description: 'Continue execution after breakpoint', difficulty: Difficulty.BEGINNER },
      { flag: 'ni / si', name: 'Step', description: 'Next instruction / step into', difficulty: Difficulty.BEGINNER },
      { flag: 'info reg', name: 'Registers', description: 'Show all register values', difficulty: Difficulty.BEGINNER },
      { flag: 'x/20wx $rsp', name: 'Examine Memory', description: 'Show 20 words at stack pointer', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'cyclic 200', name: 'Pattern', description: 'Generate cyclic pattern (pwndbg)', difficulty: Difficulty.BEGINNER },
      { flag: 'cyclic -l 0x61616174', name: 'Find Offset', description: 'Find offset in pattern', difficulty: Difficulty.BEGINNER },
      { flag: 'checksec', name: 'Protections', description: 'Check binary protections (NX, ASLR, PIE, Canary)', difficulty: Difficulty.BEGINNER },
      { flag: 'rop', name: 'ROP Search', description: 'Search for ROP gadgets', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'telescope', name: 'Telescope', description: 'Smart pointer display — follows references', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Check Protections', command: 'gdb ./binary\npwndbg> checksec', explanation: 'First step: check what protections are enabled.', output: 'RELRO:    Partial RELRO\nStack:    No canary found\nNX:       NX enabled\nPIE:      No PIE', nextStep: 'No canary + No PIE = simple buffer overflow. NX enabled = need ROP (no shellcode on stack).' },
    { title: 'Find Buffer Overflow Offset', command: 'pwndbg> cyclic 200\npwndbg> run\n(paste pattern as input)\npwndbg> cyclic -l $rsp', explanation: 'Generate pattern, crash binary, find exact offset to overwrite RIP/EIP.' },
    { title: 'Set Breakpoint and Inspect', command: 'pwndbg> b main\npwndbg> run\npwndbg> ni  # step through\npwndbg> info reg\npwndbg> x/20wx $rsp', explanation: 'Break at main, step through instructions, inspect registers and stack.' },
  ],
  intermediateUsage: [
    { title: 'Find ROP Gadgets', command: 'pwndbg> rop --grep "pop rdi"', explanation: 'Find usable ROP gadgets in the binary.' },
    { title: 'Inspect Stack Frame', command: 'pwndbg> telescope $rsp 20', explanation: 'Show 20 entries on the stack with smart pointer following.' },
    { title: 'Attach to Running Process', command: 'gdb -p PID', explanation: 'Attach to a running process for live debugging.' },
  ],
  commonMistakes: [
    { mistake: 'Not checking protections first', why: 'Each protection requires a different bypass technique.', fix: 'Always: checksec first. It tells you which exploit technique to use.' },
    { mistake: 'Using raw GDB without pwndbg', why: 'Vanilla GDB is painful — no colors, no context, no helpers.', fix: 'Install pwndbg. It makes GDB actually usable for exploit development.' },
    { mistake: 'Forgetting ASLR in local debugging', why: 'ASLR is disabled in GDB by default, but enabled on remote targets.', fix: 'Test with ASLR: echo 2 | sudo tee /proc/sys/kernel/randomize_va_space' },
  ],
  seeAlso: { tools: ['pwntools', 'ghidra', 'radare2'], technologies: [], externalLinks: [{ name: 'pwndbg Docs', url: 'https://pwndbg.re' }] },
};
