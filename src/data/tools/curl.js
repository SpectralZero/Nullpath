// ============================================================
// NullPath Tool — cURL (Tier 1)
// ============================================================
import { ToolCategory, ToolTier, Difficulty, HTBFrequency } from '../schema.js';

export default {
  id: 'curl',
  name: 'cURL',
  category: ToolCategory.WEB_ENUM,
  tier: ToolTier.TIER_1,
  platforms: ['Linux', 'macOS', 'Windows'],
  website: 'https://curl.se/',
  github: 'https://github.com/curl/curl',

  whatItIs: {
    oneLiner: 'Command-line HTTP client — the Swiss Army knife for web requests.',
    longDescription: 'cURL transfers data with URLs. In pentesting, it\'s your primary tool for crafting HTTP requests, testing APIs, grabbing banners, downloading files, and testing web vulnerabilities. Every operator needs to be fluent in curl — it\'s available on every system and handles any HTTP scenario.',
    keyCapabilities: [
      'Send any HTTP method (GET, POST, PUT, DELETE, PATCH, OPTIONS)',
      'Custom headers, cookies, authentication, and request bodies',
      'Follow redirects, handle SSL/TLS, and proxy traffic',
      'File upload/download with progress bars',
      'Silent mode for scripting, verbose mode for debugging',
      'Support for SOCKS/HTTP proxies (proxychains integration)',
      'Available on literally every operating system',
    ],
  },

  installation: {
    methods: [
      { platform: 'Linux', command: 'sudo apt install curl', notes: 'Pre-installed on most distros' },
      { platform: 'Windows', command: 'Already included in Windows 10+', notes: 'Also available via chocolatey' },
    ],
    verifyCommand: 'curl --version',
    requiredPrivileges: 'None',
  },

  coreConcepts: [
    {
      name: 'Essential Flags',
      items: [
        { flag: '-X', name: 'Method', description: 'HTTP method: -X POST, -X PUT, -X DELETE', difficulty: Difficulty.BEGINNER },
        { flag: '-H', name: 'Header', description: 'Add header: -H "Content-Type: application/json"', difficulty: Difficulty.BEGINNER },
        { flag: '-d', name: 'Data', description: 'POST body: -d \'{"key":"value"}\' or -d "user=admin&pass=admin"', difficulty: Difficulty.BEGINNER },
        { flag: '-o', name: 'Output', description: 'Save response to file', difficulty: Difficulty.BEGINNER },
        { flag: '-s', name: 'Silent', description: 'Suppress progress meter (for scripting)', difficulty: Difficulty.BEGINNER },
        { flag: '-v', name: 'Verbose', description: 'Show full request/response including headers', difficulty: Difficulty.BEGINNER },
        { flag: '-I', name: 'Head Only', description: 'Fetch headers only (HEAD request)', difficulty: Difficulty.BEGINNER },
        { flag: '-L', name: 'Follow Redirects', description: 'Follow 301/302 redirects', difficulty: Difficulty.BEGINNER },
        { flag: '-k', name: 'Insecure', description: 'Skip SSL certificate verification', difficulty: Difficulty.BEGINNER },
        { flag: '-b', name: 'Cookie', description: 'Send cookie: -b "session=abc123"', difficulty: Difficulty.BEGINNER },
        { flag: '-u', name: 'Auth', description: 'Basic auth: -u user:pass', difficulty: Difficulty.BEGINNER },
        { flag: '-x', name: 'Proxy', description: 'Use proxy: -x http://127.0.0.1:8080 (Burp)', difficulty: Difficulty.INTERMEDIATE },
        { flag: '-T', name: 'Upload', description: 'Upload file: -T file.txt', difficulty: Difficulty.INTERMEDIATE },
      ],
    },
  ],

  beginnerUsage: [
    { title: 'GET Request with Headers', command: 'curl -sI http://target.com', explanation: 'Fetch response headers. Look for Server, X-Powered-By, Set-Cookie.' },
    { title: 'POST Form Data', command: 'curl -X POST -d "username=admin&password=admin" http://target.com/login', explanation: 'Submit form data. Default Content-Type is application/x-www-form-urlencoded.' },
    { title: 'POST JSON Data', command: 'curl -X POST -H "Content-Type: application/json" -d \'{"user":"admin","pass":"admin"}\' http://target.com/api/login', explanation: 'Send JSON payload to an API endpoint.' },
    { title: 'Download File', command: 'curl -O http://target.com/backup.zip', explanation: 'Download file keeping original filename.' },
  ],

  intermediateUsage: [
    { title: 'Proxy Through Burp', command: 'curl -x http://127.0.0.1:8080 -k http://target.com', explanation: 'Route through Burp Suite for inspection. -k skips SSL errors from Burp\'s cert.' },
    { title: 'Test SSRF Payload', command: 'curl -X POST -d "url=http://169.254.169.254/latest/meta-data/" http://target.com/fetch', explanation: 'Test SSRF by injecting metadata endpoint URL.' },
    { title: 'Cookie-Based Auth', command: 'curl -b "PHPSESSID=abc123; role=admin" http://target.com/admin', explanation: 'Send cookies for authenticated requests.' },
    { title: 'File Upload', command: 'curl -X POST -F "file=@shell.php" http://target.com/upload', explanation: 'Upload file via multipart form.' },
  ],

  advancedUsage: [
    { title: 'JWT Token Auth', command: 'curl -H "Authorization: Bearer eyJhbG..." http://target.com/api/admin', explanation: 'API authentication with JWT bearer token.' },
    { title: 'GraphQL Query', command: 'curl -X POST -H "Content-Type: application/json" -d \'{"query":"{ __schema { types { name } } }"}\' http://target.com/graphql', explanation: 'Introspection query against GraphQL endpoint.' },
  ],

  htbRecipes: [
    {
      name: 'Web Recon One-Liner',
      frequency: HTBFrequency.COMMON, difficulty: Difficulty.BEGINNER,
      commands: [
        { step: 1, command: 'curl -sI http://target.htb | grep -i "server\\|x-powered\\|set-cookie"', description: 'Quick tech stack identification' },
        { step: 2, command: 'curl -s http://target.htb/robots.txt', description: 'Check robots.txt for hidden paths' },
        { step: 3, command: 'curl -s http://target.htb/sitemap.xml', description: 'Check sitemap' },
      ],
      seenIn: ['Every web machine'],
    },
  ],

  commonMistakes: [
    { mistake: 'Forgetting -k for HTTPS with self-signed certs', why: 'curl refuses connections with invalid SSL certs by default.', fix: 'Add -k to skip verification. Standard in CTF/lab environments.' },
    { mistake: 'Not URL-encoding special characters', why: 'Spaces and special chars in URLs break the request.', fix: 'Use --data-urlencode or manually encode with %20, %27, etc.' },
  ],

  seeAlso: { tools: ['wget', 'httpie', 'burpsuite'], technologies: [], externalLinks: [{ name: 'curl Cheat Sheet', url: 'https://curl.se/docs/httpscripting.html' }] },
};
