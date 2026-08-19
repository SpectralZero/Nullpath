// ============================================================
// NullPath Domain — Cryptography
// ============================================================
import { DomainId, AttackPhase, Difficulty, HTBFrequency } from '../schema.js';

export const domainData = {
  id: DomainId.CRYPTOGRAPHY,
  name: 'Cryptography',
  tagline: 'Break the math — RSA, AES, hashing, and encoding attacks.',
  overview: {
    description: 'Cryptography challenges test your ability to identify and break weak implementations of encryption, hashing, and encoding. Common vectors include weak RSA parameters, ECB mode AES, padding oracle attacks, hash length extension, and custom XOR schemes.',
    whyItMatters: [
      'Crypto challenges appear in every CTF competition',
      'Real-world applications frequently misuse cryptographic primitives',
      'Understanding crypto weaknesses is essential for web and application security',
      'JWT, session tokens, and API keys all rely on proper crypto implementation',
    ],
    prerequisites: ['Basic math (modular arithmetic, prime numbers)', 'Understanding of symmetric vs asymmetric encryption', 'Base64/hex encoding', 'Python scripting'],
    osFrequency: { htb: HTBFrequency.OCCASIONAL, oscp: HTBFrequency.RARE, realWorld: HTBFrequency.OCCASIONAL },
  },
  attackSurface: {
    entryPoints: [
      { name: 'Weak RSA', description: 'Small keys, known factors, low exponents, or shared primes.', phase: AttackPhase.FOOTHOLD },
      { name: 'ECB Mode', description: 'AES-ECB preserves patterns — block manipulation attacks.', phase: AttackPhase.FOOTHOLD },
      { name: 'Padding Oracle', description: 'CBC mode with padding error feedback enables decryption.', phase: AttackPhase.FOOTHOLD },
      { name: 'Hash Attacks', description: 'Length extension, collision, or rainbow table attacks.', phase: AttackPhase.FOOTHOLD },
    ],
    commonMisconfigurations: [
      'RSA with small key size (< 2048 bits) or small exponent (e=3)',
      'AES in ECB mode (identical plaintext blocks produce identical ciphertext)',
      'CBC with padding validation leaking error information',
      'Custom XOR "encryption" with short/reused keys',
      'Hardcoded encryption keys in source code',
      'MD5/SHA1 for password hashing (no salt, no stretching)',
    ],
  },
  techniques: [
    {
      id: 'rsa-attacks', name: 'RSA Attacks', phase: AttackPhase.FOOTHOLD, difficulty: Difficulty.INTERMEDIATE,
      description: 'Exploit weak RSA implementations: factor small N, exploit low e, or find shared primes.',
      steps: [
        { command: 'openssl rsa -in key.pem -text -noout', description: 'Inspect RSA key parameters (n, e, d)' },
        { command: 'python3 -c "from Crypto.PublicKey import RSA; key=RSA.importKey(open(\'key.pem\').read()); print(key.n)"', description: 'Extract n for factoring' },
        { command: 'factordb.com  # or: python3 sympy.factorint(n)', description: 'Factor small N values' },
        { command: 'RsaCtfTool.py --publickey key.pub --uncipher ciphertext', description: 'Automated RSA attack tool' },
      ],
      tools: [], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
    {
      id: 'ecb-attack', name: 'ECB Block Manipulation', phase: AttackPhase.FOOTHOLD, difficulty: Difficulty.INTERMEDIATE,
      description: 'ECB mode encrypts blocks independently. Rearrange or replay ciphertext blocks to manipulate plaintext.',
      steps: [
        { command: '# Identify ECB: identical plaintext blocks → identical ciphertext blocks', description: 'Send repeated data, check for patterns' },
        { command: '# Cut and paste blocks to change encrypted role/permissions', description: 'Block manipulation attack' },
      ],
      tools: ['burpsuite'], relatedFindings: [], htbFrequency: HTBFrequency.RARE,
    },
    {
      id: 'padding-oracle', name: 'Padding Oracle Attack', phase: AttackPhase.FOOTHOLD, difficulty: Difficulty.ADVANCED,
      description: 'CBC mode with distinguishable padding errors allows byte-by-byte decryption of ciphertext.',
      steps: [
        { command: 'padbuster http://target/page CIPHERTEXT 16', description: 'Automated padding oracle attack' },
        { command: '# Observe different error responses for valid vs invalid padding', description: 'Confirm oracle exists' },
      ],
      tools: ['burpsuite'], relatedFindings: [], htbFrequency: HTBFrequency.RARE,
    },
    {
      id: 'xor-crypto', name: 'XOR Cipher Breaking', phase: AttackPhase.FOOTHOLD, difficulty: Difficulty.BEGINNER,
      description: 'Custom XOR "encryption" with short or reused keys can be broken with frequency analysis or known plaintext.',
      steps: [
        { command: 'python3 -c "from itertools import cycle; ct=bytes.fromhex(\'...\'); [print(bytes(a^b for a,b in zip(ct, cycle(key.encode())))) for key in [\'test\']]"', description: 'Try known keys' },
        { command: 'xortool ciphertext.bin', description: 'Automated XOR key recovery' },
      ],
      tools: [], relatedFindings: [], htbFrequency: HTBFrequency.OCCASIONAL,
    },
  ],
  decisionTree: {
    root: 'What type of crypto is used?',
    nodes: [
      { id: 'rsa', question: 'RSA encryption?', children: [
        { label: 'Check key size, factor N, low exponent', technique: 'rsa-attacks' },
      ]},
      { id: 'aes', question: 'AES/block cipher?', children: [
        { label: 'ECB mode → block manipulation', technique: 'ecb-attack' },
        { label: 'CBC with errors → padding oracle', technique: 'padding-oracle' },
      ]},
      { id: 'xor', question: 'XOR / custom cipher?', children: [
        { label: 'Frequency analysis or known plaintext', technique: 'xor-crypto' },
      ]},
    ],
  },
  tools: [],
  relatedTechnologies: [],
  seeAlso: {
    domains: [],
    externalLinks: [
      { name: 'CryptoHack', url: 'https://cryptohack.org/' },
      { name: 'RsaCtfTool', url: 'https://github.com/Ganapati/RsaCtfTool' },
    ],
  },
};
export default domainData;
