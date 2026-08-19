// NullPath Tool — Crunch (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'crunch', name: 'Crunch', category: ToolCategory.PASSWORD, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: null, github: null,
  attackPhases: [AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'Custom wordlist generator — create targeted password lists from patterns.',
    longDescription: 'Crunch generates wordlists based on criteria you specify: character sets, minimum/maximum length, and patterns. Instead of using generic wordlists like rockyou.txt, crunch lets you create highly targeted lists based on known password policies or patterns. Essential when you know the password format.',
    keyCapabilities: [
      'Pattern-based wordlist generation', 'Custom character sets', 'Min/max length control',
      'Resume capability', 'Direct piping to other tools', 'File size estimation',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install crunch', notes: 'Pre-installed' }], verifyCommand: 'crunch -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Syntax', items: [
      { flag: 'min max', name: 'Length', description: 'crunch MIN MAX [charset]: crunch 4 6 abcdef', difficulty: Difficulty.BEGINNER },
      { flag: '-t', name: 'Pattern', description: 'Pattern with placeholders: @ = lowercase, , = uppercase, % = number, ^ = symbol', difficulty: Difficulty.BEGINNER },
      { flag: '-o', name: 'Output', description: 'Save to file: -o wordlist.txt', difficulty: Difficulty.BEGINNER },
      { flag: '-f', name: 'Charset File', description: 'Use predefined charset from /usr/share/crunch/charset.lst', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-b', name: 'Split Size', description: 'Split output into files: -b 10mb', difficulty: Difficulty.INTERMEDIATE },
    ]},
    { name: 'Pattern Placeholders', items: [
      { flag: '@', name: 'Lowercase', description: 'Replaced by lowercase letters a-z', difficulty: Difficulty.BEGINNER },
      { flag: ',', name: 'Uppercase', description: 'Replaced by uppercase letters A-Z', difficulty: Difficulty.BEGINNER },
      { flag: '%', name: 'Numbers', description: 'Replaced by digits 0-9', difficulty: Difficulty.BEGINNER },
      { flag: '^', name: 'Symbols', description: 'Replaced by special characters', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'Simple Numeric Passwords', command: 'crunch 4 4 0123456789 -o pins.txt', explanation: 'Generate all 4-digit PIN combinations (0000-9999). 10,000 entries.', output: '0000\n0001\n0002\n...\n9999', nextStep: 'Use with hydra: hydra -l admin -P pins.txt ssh://target' },
    { title: 'Pattern-Based (Company Name)', command: 'crunch 10 10 -t Company%%%^ -o company_list.txt', explanation: 'Generate passwords like "Company123!", "Company456@". Common corporate pattern.' },
    { title: 'Custom Charset', command: 'crunch 6 8 abc123 -o custom.txt', explanation: 'Generate all 6-8 char combinations using only characters a, b, c, 1, 2, 3.' },
  ],
  intermediateUsage: [
    { title: 'Pipe Directly to Hydra', command: 'crunch 8 8 -t @@@@%%%% | hydra -l admin -P - ssh://10.10.10.x -t 4', explanation: 'Generate and feed passwords in real-time without saving to disk. The - tells hydra to read from stdin.', tips: ['This saves disk space — crunch can generate terabytes of wordlists'] },
    { title: 'Known Pattern from OSINT', command: 'crunch 11 11 -t "Summer%%%%^" -o seasonal.txt', explanation: 'If you know the company uses seasonal passwords: Summer2024!, Winter2023@, etc.' },
    { title: 'Charset File', command: 'crunch 4 6 -f /usr/share/crunch/charset.lst mixalpha-numeric -o mixed.txt', explanation: 'Use predefined charsets from crunch\'s built-in file.' },
  ],
  commonMistakes: [
    { mistake: 'Generating huge wordlists without size check', why: 'crunch 1 10 (all ASCII) = petabytes. Your disk will fill up.', fix: 'Always check the estimated size (shown at start). Use patterns to narrow down.' },
    { mistake: 'Not using patterns when you have OSINT', why: 'Generic generation wastes time. If you know the password format, use it.', fix: 'Use -t with patterns based on known password policies.' },
    { mistake: 'Saving to file when piping is better', why: 'Large wordlists take massive disk space.', fix: 'Pipe directly: crunch ... | hydra ... -P -' },
  ],
  seeAlso: { tools: ['cewl', 'hydra', 'hashcat', 'john'], technologies: [], externalLinks: [] },
};
