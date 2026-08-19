// NullPath Tool — Dalfox (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'dalfox', name: 'Dalfox', category: ToolCategory.WEB_EXPLOIT, tier: ToolTier.TIER_2,
  platforms: ['Linux', 'Windows', 'macOS'], website: 'https://github.com/hahwul/dalfox', github: 'https://github.com/hahwul/dalfox',
  attackPhases: [AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'Powerful XSS scanning and parameter analysis tool written in Go.',
    longDescription: 'Dalfox is a fast, powerful XSS scanner focused on automation. It analyzes parameters, finds reflected/stored/DOM XSS, and generates working proof-of-concept payloads. Unlike basic XSS scanners, Dalfox performs parameter analysis to identify which parameters are actually reflected and tests context-specific payloads.',
    keyCapabilities: [
      'Reflected, Stored, and DOM XSS detection', 'Parameter analysis (which params are reflected)',
      'Context-aware payload generation', 'BAV (Browser Action Verification)', 'Custom payload support',
      'Pipeline integration (stdin/stdout)', 'Blind XSS callback support',
    ],
  },
  installation: { methods: [{ platform: 'Go', command: 'go install github.com/hahwul/dalfox/v2@latest', notes: '' }, { platform: 'Snap', command: 'sudo snap install dalfox', notes: '' }], verifyCommand: 'dalfox -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Flags', items: [
      { flag: 'url', name: 'Mode: URL', description: 'Scan single URL: dalfox url "http://target?q=test"', difficulty: Difficulty.BEGINNER },
      { flag: 'file', name: 'Mode: File', description: 'Scan URLs from file: dalfox file urls.txt', difficulty: Difficulty.BEGINNER },
      { flag: 'pipe', name: 'Mode: Pipe', description: 'Read URLs from stdin', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--custom-payload', name: 'Custom Payload', description: 'Use custom XSS payload file', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--blind', name: 'Blind XSS', description: 'Blind XSS callback URL', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-p', name: 'Parameter', description: 'Target specific parameter', difficulty: Difficulty.BEGINNER },
      { flag: '-H', name: 'Header', description: 'Custom HTTP header', difficulty: Difficulty.INTERMEDIATE },
      { flag: '--cookie', name: 'Cookie', description: 'Session cookie', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-o', name: 'Output', description: 'Save results to file', difficulty: Difficulty.BEGINNER },
    ]},
  ],
  beginnerUsage: [
    { title: 'Scan URL for XSS', command: 'dalfox url "http://target.htb/search?q=test" -o xss.txt', explanation: 'Scan the q parameter for XSS vulnerabilities.', output: '[POC][V] http://target.htb/search?q="><script>alert(1)</script>\n[I] Found 1 verified XSS', nextStep: 'Use the POC payload to demonstrate impact. Check for stored XSS by submitting the payload.' },
    { title: 'Scan Multiple URLs', command: 'cat urls.txt | dalfox pipe -o results.txt', explanation: 'Pipe a list of URLs from recon tools like waybackurls or gau.' },
  ],
  intermediateUsage: [
    { title: 'Blind XSS Testing', command: 'dalfox url "http://target.htb/contact?msg=test" --blind "https://your-callback.xss.ht"', explanation: 'Test for blind XSS by injecting a callback payload. If executed, your server receives a notification.' },
    { title: 'Authenticated Scan', command: 'dalfox url "http://target.htb/profile?name=test" --cookie "session=abc123" -o xss.txt', explanation: 'Scan authenticated pages for XSS.' },
    { title: 'Full Recon Pipeline', command: 'echo "target.htb" | waybackurls | grep "=" | dalfox pipe -o xss_results.txt', explanation: 'Find historical URLs with parameters → test all for XSS automatically.' },
  ],
  commonMistakes: [
    { mistake: 'Only testing visible search fields', why: 'XSS hides in less obvious parameters — error pages, redirects, hidden fields.', fix: 'Use waybackurls/gau to find all historical parameterized URLs.' },
    { mistake: 'Not checking for stored XSS', why: 'Dalfox primarily finds reflected XSS. Stored XSS requires manual verification.', fix: 'Submit XSS payloads and check if they execute when viewing stored content.' },
    { mistake: 'Ignoring DOM XSS', why: 'DOM XSS happens client-side and may not be caught by server-side scanners.', fix: 'Use browser DevTools to check for DOM-based sinks (innerHTML, document.write, etc.).' },
  ],
  seeAlso: { tools: ['xsstrike', 'burpsuite', 'ffuf'], technologies: [], externalLinks: [{ name: 'XSS Cheat Sheet', url: 'https://portswigger.net/web-security/cross-site-scripting/cheat-sheet' }] },
};
