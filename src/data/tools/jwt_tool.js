// NullPath Tool — JWT_tool (Expanded)
import { ToolCategory, ToolTier, Difficulty, HTBFrequency, AttackPhase } from '../schema.js';
export default {
  id: 'jwt_tool', name: 'jwt_tool', category: ToolCategory.WEB_EXPLOIT, tier: ToolTier.TIER_2,
  platforms: ['Linux'], website: 'https://github.com/ticarpi/jwt_tool', github: 'https://github.com/ticarpi/jwt_tool',
  attackPhases: [AttackPhase.FOOTHOLD],
  whatItIs: {
    oneLiner: 'JWT (JSON Web Token) testing and exploitation toolkit.',
    longDescription: 'jwt_tool is a toolkit for validating, forging, scanning, and tampering with JSON Web Tokens. It tests for common JWT vulnerabilities including algorithm confusion (none/HS256→RS256), key brute-forcing, claim manipulation, and kid injection. Essential when a web app uses JWT for authentication.',
    keyCapabilities: [
      'Decode and inspect JWT tokens', 'Algorithm confusion attacks (none, HS256↔RS256)', 'Secret key brute-forcing',
      'Claim tampering (role escalation)', 'kid header injection', 'JWK injection', 'Token forging',
    ],
  },
  installation: { methods: [{ platform: 'Git', command: 'git clone https://github.com/ticarpi/jwt_tool && cd jwt_tool && pip3 install -r requirements.txt', notes: '' }], verifyCommand: 'python3 jwt_tool.py -h', requiredPrivileges: 'None' },
  coreConcepts: [
    { name: 'Key Modes', items: [
      { flag: '(token)', name: 'Decode', description: 'Decode and display JWT contents', difficulty: Difficulty.BEGINNER },
      { flag: '-T', name: 'Tamper', description: 'Interactive token tampering mode', difficulty: Difficulty.BEGINNER },
      { flag: '-C', name: 'Crack', description: 'Brute-force the signing secret', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-A', name: 'All Tests', description: 'Run all automated exploit checks', difficulty: Difficulty.BEGINNER },
      { flag: '-X a', name: 'Algorithm None', description: 'Test "alg: none" bypass', difficulty: Difficulty.BEGINNER },
      { flag: '-X k', name: 'Key Confusion', description: 'Test RS256→HS256 key confusion', difficulty: Difficulty.INTERMEDIATE },
      { flag: '-X i', name: 'JWK Injection', description: 'Inject custom JWK key', difficulty: Difficulty.ADVANCED },
    ]},
  ],
  beginnerUsage: [
    { title: 'Decode Token', command: 'python3 jwt_tool.py eyJhbGciOi...', explanation: 'Decode and display the JWT header, payload, and signature.' },
    { title: 'Run All Exploit Tests', command: 'python3 jwt_tool.py -A eyJhbGciOi...', explanation: 'Automatically test for all known JWT vulnerabilities.', output: '[+] Testing: Algorithm "None" attack\n[+] Testing: Key confusion attack\n[+] Testing: JWKS injection\n[+] Testing: kid injection' },
    { title: 'Algorithm None Attack', command: 'python3 jwt_tool.py -X a eyJhbGciOi...', explanation: 'Test if the server accepts unsigned tokens (alg: none). Common misconfiguration.' },
  ],
  intermediateUsage: [
    { title: 'Brute-Force Secret', command: 'python3 jwt_tool.py -C -d /usr/share/wordlists/rockyou.txt eyJhbGciOi...', explanation: 'Crack the HMAC secret used to sign the JWT. If found, you can forge any token.' },
    { title: 'Tamper Claims', command: 'python3 jwt_tool.py -T eyJhbGciOi...', explanation: 'Interactive mode: modify claims (change role to admin, change user ID, etc.) and re-sign.' },
    { title: 'Key Confusion (RS256→HS256)', command: 'python3 jwt_tool.py -X k -pk public.pem eyJhbGciOi...', explanation: 'If server uses RS256 but accepts HS256, sign with the public key as HMAC secret.' },
  ],
  commonMistakes: [
    { mistake: 'Ignoring JWT tokens during testing', why: 'JWTs are everywhere — API auth, SSO, session management. Often vulnerable.', fix: 'Check browser storage (localStorage, cookies) for JWT tokens. Decode and test.' },
    { mistake: 'Not trying weak secrets', why: 'Many apps use weak HMAC secrets like "secret", "password", "key".', fix: 'Always brute-force with -C. Try common passwords and the app name.' },
    { mistake: 'Only testing the "none" algorithm', why: 'Modern frameworks block "none" but may still be vulnerable to key confusion.', fix: 'Use -A to test ALL attack vectors, not just algorithm none.' },
  ],
  seeAlso: { tools: ['burpsuite', 'curl'], technologies: [], externalLinks: [{ name: 'JWT.io', url: 'https://jwt.io' }] },
};
