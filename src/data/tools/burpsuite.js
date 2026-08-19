// NullPath Tool — Burp Suite (Tier 1 Depth Upgrade)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'burpsuite', name: 'Burp Suite', category: ToolCategory.WEB_EXPLOIT, tier: ToolTier.TIER_1,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://portswigger.net/burp', github: null,
  attackPhases: [AttackPhase.RECON, AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'The industry-standard web application security testing platform.',
    longDescription: 'Burp Suite is an integrated platform for performing security testing of web applications. Its proxy intercepts all HTTP/S traffic, allowing manual inspection and modification of requests. The toolkit includes a scanner, repeater, intruder, decoder, comparer, and more. Community Edition is free; Pro adds the scanner and advanced Intruder.',
    keyCapabilities: [
      'HTTP/S proxy interceptor', 'Repeater for manual request modification', 'Intruder for automated attacks',
      'Scanner for automated vulnerability detection (Pro)', 'Decoder for encoding/decoding',
      'Comparer for diff analysis', 'Sequencer for session token analysis', 'Extensible via BApp Store',
    ],
  },
  installation: { methods: [{ platform: 'Kali', command: 'sudo apt install burpsuite', notes: 'Pre-installed (Community)' }, { platform: 'All', command: 'Download from portswigger.net/burp/releases', notes: 'Java-based, cross-platform' }], verifyCommand: 'burpsuite &', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Core Tools', items: [
      { flag: 'Proxy', name: 'Intercept Proxy', description: 'Intercept, inspect, and modify HTTP requests/responses', difficulty: Difficulty.BEGINNER },
      { flag: 'Repeater', name: 'Repeater', description: 'Manually modify and resend individual requests', difficulty: Difficulty.BEGINNER },
      { flag: 'Intruder', name: 'Intruder', description: 'Automated parameter fuzzing and brute-forcing', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'Decoder', name: 'Decoder', description: 'Encode/decode Base64, URL, HTML, hex, etc.', difficulty: Difficulty.BEGINNER },
      { flag: 'Comparer', name: 'Comparer', description: 'Visual diff between two requests/responses', difficulty: Difficulty.INTERMEDIATE },
      { flag: 'Sequencer', name: 'Sequencer', description: 'Analyze randomness of session tokens', difficulty: Difficulty.ADVANCED },
    ]},
    { name: 'Setup', items: [
      { flag: '127.0.0.1:8080', name: 'Proxy Address', description: 'Default proxy listener. Configure browser to use this.', difficulty: Difficulty.BEGINNER },
      { flag: 'CA Certificate', name: 'TLS Interception', description: 'Install Burp CA cert in browser to intercept HTTPS', difficulty: Difficulty.BEGINNER },
      { flag: 'FoxyProxy', name: 'Browser Extension', description: 'Quick toggle browser proxy on/off', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'Intercept and Modify Request', command: '1. Start Burp → Proxy → Intercept is ON\n2. Configure browser proxy: 127.0.0.1:8080\n3. Browse to target\n4. Modify intercepted request → Forward', explanation: 'The fundamental Burp workflow: intercept, modify, forward.' },
    { title: 'Send to Repeater', command: '1. Right-click request in Proxy history\n2. "Send to Repeater"\n3. Modify parameters in Repeater\n4. Click Send\n5. Analyze response', explanation: 'Repeater lets you manually test injection points without re-browsing.' },
    { title: 'Test SQLi/XSS', command: '1. Intercept login request\n2. Send to Repeater\n3. Replace username with: admin\' OR 1=1--\n4. Send and check response', explanation: 'Manual SQL injection testing through Repeater.' },
  ],
  intermediateUsage: [
    { title: 'Intruder: Brute-Force Login', command: '1. Capture login POST → Send to Intruder\n2. Mark password field: §password§\n3. Payloads tab: load wordlist\n4. Start attack\n5. Sort by response length to find success', explanation: 'Intruder automates parameter fuzzing. Successful login has different response length.', tips: ['Community Intruder is throttled. Use ffuf/hydra for speed.'] },
    { title: 'Intruder: IDOR Enumeration', command: '1. Capture request: /api/user/1\n2. Mark the ID: /api/user/§1§\n3. Payloads: Numbers 1-1000\n4. Start attack\n5. Compare response sizes', explanation: 'Enumerate IDOR (Insecure Direct Object Reference) by fuzzing IDs.' },
  ],
  advancedUsage: [
    { title: 'Match and Replace Rules', command: 'Proxy → Options → Match and Replace\nAdd rule: Replace "User-Agent" header\nOr: Auto-add Authorization header to all requests', explanation: 'Automatically modify all requests matching a pattern. Useful for adding auth headers.', tips: ['Add a rule to strip security headers for testing', 'Auto-replace Host header for vhost testing'] },
  ],
  htbRecipes: [
    { name: 'Web Login → SQLi → Shell', frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER, commands: [
      { step: 1, command: 'Intercept login request in Burp Proxy', description: 'Capture the POST request' },
      { step: 2, command: 'Send to Repeater → test SQLi payloads', description: 'Try common SQLi in each parameter' },
      { step: 3, command: 'If SQLi works → use sqlmap with saved request', description: 'Right-click → Save item → sqlmap -r request.txt' },
    ], seenIn: ['Most HTB web boxes'] },
  ],
  commonMistakes: [
    { mistake: 'Not installing Burp CA certificate', why: 'Can\'t intercept HTTPS traffic. Connection errors.', fix: 'Browse to http://burp → Download CA cert → Install in browser certificate store.' },
    { mistake: 'Forgetting to turn off intercept', why: 'Pages stop loading because requests are stuck in Burp.', fix: 'Turn intercept OFF when not actively modifying. Requests still log to history.' },
    { mistake: 'Using Community Intruder for brute-force', why: 'Throttled to ~1 request/second. Takes forever.', fix: 'Use Intruder for small targeted tests. Use ffuf/hydra for real brute-forcing.' },
  ],
  seeAlso: { tools: ['ffuf', 'sqlmap', 'wfuzz', 'nikto'], technologies: [], externalLinks: [{ name: 'PortSwigger Web Academy', url: 'https://portswigger.net/web-security' }] },
};
