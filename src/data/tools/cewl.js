// NullPath Tool — CeWL (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'cewl', name: 'CeWL', category: ToolCategory.PASSWORD, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/digininja/CeWL', github: 'https://github.com/digininja/CeWL',
  attackPhases: [AttackPhase.RECON],
  whatItIs: {
    oneLiner: 'Custom wordlist generator — spiders a website to build targeted password lists.',
    longDescription: 'CeWL (Custom Word List generator) crawls a target website and builds a wordlist from the unique words found. This is significantly more effective than generic wordlists like rockyou.txt because employees often use company-specific terms as passwords (project names, product names, location names).',
    keyCapabilities: [
      'Website spidering for word extraction', 'Email address harvesting', 'Custom depth control',
      'Minimum word length filtering', 'Metadata extraction from documents', 'Authentication support',
      'Custom User-Agent', 'Output to file or stdout',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install cewl', notes: 'Pre-installed' }], verifyCommand: 'cewl -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: '-d', name: 'Depth', description: 'Spider depth (default 2)', difficulty: Difficulty.BEGINNER },
      { flag: '-m', name: 'Min Length', description: 'Minimum word length (default 3)', difficulty: Difficulty.BEGINNER },
      { flag: '-w', name: 'Output', description: 'Save wordlist to file', difficulty: Difficulty.BEGINNER },
      { flag: '-e', name: 'Emails', description: 'Extract email addresses', difficulty: Difficulty.BEGINNER },
      { flag: '--email_file', name: 'Email File', description: 'Save emails to separate file', difficulty: Difficulty.BEGINNER },
      { flag: '-a', name: 'Metadata', description: 'Extract metadata from documents (PDF, DOC)', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--meta_file', name: 'Meta File', description: 'Save metadata to file', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-c', name: 'Count', description: 'Show word count (most frequent = likely passwords)', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--auth_type', name: 'Auth', description: 'Authentication: basic, digest, ntlm', difficulty: Difficulty.INTERMEDIATE },
    ]},
  ],
  beginnerUsage: [
    { title: 'Generate Custom Wordlist', command: 'cewl -d 2 -m 5 -w wordlist.txt http://target.htb', explanation: 'Spider 2 levels deep, words minimum 5 chars. Creates a targeted wordlist from the website content.', output: 'CeWL 5.5.2 (Grouping) Robin Wood\nWordlist: 847 unique words', nextStep: 'Use with hydra: hydra -l admin -P wordlist.txt ssh://target' },
    { title: 'Extract Emails', command: 'cewl -d 2 -e --email_file emails.txt http://target.htb', explanation: 'Harvest email addresses from the website. Useful for username enumeration.' },
    { title: 'With Word Counts', command: 'cewl -d 3 -m 5 -c -w wordlist.txt http://target.htb', explanation: 'Show word frequency. Most common words are more likely to be used as passwords.' },
  ],
  intermediateUsage: [
    { title: 'Metadata from Documents', command: 'cewl -d 2 -m 5 -a --meta_file metadata.txt -w wordlist.txt http://target.htb', explanation: 'Extract author names and metadata from PDFs/DOCs found on the site. Author names = potential usernames.', tips: ['Author names from PDF metadata are gold for username enumeration'] },
    { title: 'CeWL → Hydra Chain', command: 'cewl -d 3 -m 6 -w custom.txt http://target.htb\nhydra -l admin -P custom.txt ssh://10.10.10.x -t 4', explanation: 'Standard HTB workflow: generate custom wordlist then brute-force with it.' },
    { title: 'Authenticated Spider', command: 'cewl -d 2 -m 5 --auth_type basic --auth_user admin --auth_pass password -w authed.txt http://target.htb/internal', explanation: 'Spider pages behind basic auth.' },
  ],
  htbRecipes: [
    { name: 'CeWL → Password Spray', frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER, commands: [
      { step: 1, command: 'cewl -d 3 -m 5 -w custom.txt http://target.htb', description: 'Generate custom wordlist from target website' },
      { step: 2, command: 'cewl -d 3 -e --email_file users.txt http://target.htb', description: 'Harvest emails for usernames' },
      { step: 3, command: 'hydra -L users.txt -P custom.txt ssh://10.10.10.x -t 4 -f', description: 'Spray custom passwords against discovered users' },
    ], seenIn: ['HTB machines with custom web content'] },
  ],
  commonMistakes: [
    { mistake: 'Using generic wordlists before CeWL', why: 'rockyou.txt has 14M generic entries. CeWL generates 100-1000 targeted words.', fix: 'Always try CeWL custom list first — much faster and more likely to work.' },
    { mistake: 'Not extracting metadata', why: 'PDF/DOC metadata contains author names = real usernames.', fix: 'Use -a flag to extract document metadata.' },
    { mistake: 'Setting minimum length too high', why: 'Passwords like "admin", "root", "test" are 4-5 chars.', fix: 'Use -m 4 or -m 5. Don\'t go higher than 6.' },
  ],
  seeAlso: { tools: ['hydra', 'crunch', 'hashcat', 'kerbrute'], technologies: [], externalLinks: [] },
};
