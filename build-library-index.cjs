// ============================================================
// NullPath — Library Index Builder
// Scans ALL .md files from every source and builds a unified
// category-based index for the Knowledge Library.
// ============================================================

const fs = require('fs');
const path = require('path');

// ── Professional Category Taxonomy ────────────────────────
const CATEGORIES = [
  { id: 'web-security',        name: 'Web Security',                   icon: 'shield-globe' },
  { id: 'network-services',    name: 'Network & Services',             icon: 'server-network' },
  { id: 'linux-privesc',       name: 'Linux & Privilege Escalation',   icon: 'terminal' },
  { id: 'windows-ad',          name: 'Windows & Active Directory',     icon: 'windows-shield' },
  { id: 'mobile-security',     name: 'Mobile Security',                icon: 'smartphone' },
  { id: 'binary-exploitation', name: 'Binary Exploitation',            icon: 'cpu-chip' },
  { id: 'cryptography',        name: 'Cryptography',                   icon: 'lock-key' },
  { id: 'reverse-engineering', name: 'Reverse Engineering',            icon: 'microscope' },
  { id: 'forensics-stego',     name: 'Forensics & Steganography',      icon: 'eye-scan' },
  { id: 'methodology-recon',   name: 'Methodology & Reconnaissance',   icon: 'compass' },
  { id: 'macos-security',      name: 'macOS Security',                 icon: 'apple-shield' },
  { id: 'hardware-iot',        name: 'Hardware & IoT',                 icon: 'circuit-board' },
  { id: 'ai-ml-security',      name: 'AI & ML Security',              icon: 'brain-neural' },
  { id: 'blockchain',          name: 'Blockchain Security',            icon: 'chain-links' },
  { id: 'general-hacking',     name: 'General Techniques',            icon: 'crosshair' },
];

// ── Source → Category Mapping ─────────────────────────────
// Maps HackTricks top-level dirs to our categories
const HT_DIR_MAP = {
  'pentesting-web':                        'web-security',
  'network-services-pentesting':           'network-services',
  'linux-hardening':                       'linux-privesc',
  'windows-hardening':                     'windows-ad',
  'mobile-pentesting':                     'mobile-security',
  'binary-exploitation':                   'binary-exploitation',
  'crypto':                                'cryptography',
  'reversing':                             'reverse-engineering',
  'stego':                                 'forensics-stego',
  'generic-methodologies-and-resources':   'methodology-recon',
  'macos-hardening':                       'macos-security',
  'hardware-physical-access':              'hardware-iot',
  'AI':                                    'ai-ml-security',
  'blockchain':                            'blockchain',
  'generic-hacking':                       'general-hacking',
  'welcome':                               'methodology-recon',
  'todo':                                  'general-hacking',
};

// Maps PayloadsAllTheThings dirs to our categories — all web payloads go to web-security
const PAYLOADS_CATEGORY = 'web-security';

// GTFOBins go to linux-privesc
const GTFOBINS_CATEGORY = 'linux-privesc';

// ── Utility ───────────────────────────────────────────────
const SKIP_DIRS = new Set(['.git', '.github', 'node_modules', '__pycache__', '_layouts', '_includes', 'assets', 'linter', 'banners', 'images', 'files', 'theme', 'scripts', '_LEARNING_AND_SOCIALS', '_template_vuln']);
const SKIP_FILES = new Set(['README.md', 'CONTRIBUTING.md', 'DISCLAIMER.md', 'LICENSE.md', 'SUMMARY.md', 'ads.txt', 'robots.txt', 'custom.css', 'mkdocs.yml']);

function extractTitle(filePath, fallbackName) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    // Try to find first # heading
    const match = content.match(/^#\s+(.+)$/m);
    if (match) return match[1].trim().replace(/\{\{.*?\}\}/g, '').trim();
  } catch(e) { /* ignore */ }
  // Fallback: clean up filename
  return fallbackName
    .replace(/\.md$/, '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

function extractTitleFromYaml(filePath, fallbackName) {
  // GTFOBins files have no .md extension, just YAML content
  return fallbackName;
}

function buildTree(entries) {
  // Build a nested tree from flat entries
  const root = { children: {}, files: [] };
  
  for (const entry of entries) {
    const parts = entry.relativePath.split('/');
    let node = root;
    
    // Navigate/create directories
    for (let i = 0; i < parts.length - 1; i++) {
      if (!node.children[parts[i]]) {
        node.children[parts[i]] = { children: {}, files: [] };
      }
      node = node.children[parts[i]];
    }
    
    // Add file
    node.files.push(entry);
  }
  
  return root;
}

function serializeTree(node) {
  const result = {};
  
  // Sort and process subdirectories
  const dirNames = Object.keys(node.children).sort();
  if (dirNames.length > 0) {
    result.dirs = {};
    for (const name of dirNames) {
      result.dirs[name] = serializeTree(node.children[name]);
    }
  }
  
  // Sort and process files
  if (node.files.length > 0) {
    result.files = node.files.sort((a, b) => a.title.localeCompare(b.title));
  }
  
  return result;
}

function countTreeFiles(node) {
  let count = (node.files || []).length;
  for (const child of Object.values(node.children || {})) {
    count += countTreeFiles(child);
  }
  return count;
}

// ── Scan HackTricks ───────────────────────────────────────
function scanHackTricks(baseDir) {
  const articles = [];
  const srcDir = path.join(baseDir, 'src');
  if (!fs.existsSync(srcDir)) { console.log('  SKIP: hacktricks-source/src not found'); return articles; }
  
  const topDirs = fs.readdirSync(srcDir, { withFileTypes: true });
  
  for (const dir of topDirs) {
    if (!dir.isDirectory()) continue;
    if (SKIP_DIRS.has(dir.name)) continue;
    
    const categoryId = HT_DIR_MAP[dir.name] || 'general-hacking';
    const dirPath = path.join(srcDir, dir.name);
    
    scanDirectory(dirPath, dir.name, categoryId, 'hacktricks', articles, dirPath);
  }
  
  // Also scan root-level .md files in src/ (excluding skipped ones)
  const rootFiles = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const f of rootFiles) {
    if (f.isDirectory()) continue;
    if (!f.name.endsWith('.md')) continue;
    if (SKIP_FILES.has(f.name)) continue;
    
    const fullPath = path.join(srcDir, f.name);
    const stat = fs.statSync(fullPath);
    articles.push({
      title: extractTitle(fullPath, f.name),
      relativePath: f.name,
      fullPath: fullPath,
      servePath: `/hacktricks-source/src/${f.name}`,
      category: 'general-hacking',
      source: 'hacktricks',
      size: stat.size,
    });
  }
  
  return articles;
}

function scanDirectory(dirPath, relativePath, categoryId, source, articles, rootDir) {
  let items;
  try {
    items = fs.readdirSync(dirPath, { withFileTypes: true });
  } catch(e) { return; }
  
  for (const item of items) {
    if (item.name.startsWith('.')) continue;
    if (SKIP_DIRS.has(item.name)) continue;
    
    const fullPath = path.join(dirPath, item.name);
    const relPath = path.relative(rootDir, fullPath).replace(/\\/g, '/');
    
    if (item.isDirectory()) {
      scanDirectory(fullPath, `${relativePath}/${item.name}`, categoryId, source, articles, rootDir);
    } else if (item.name.endsWith('.md')) {
      if (SKIP_FILES.has(item.name) && item.name !== 'README.md') continue;
      // Include README.md files as they contain actual content in HackTricks
      const stat = fs.statSync(fullPath);
      const title = extractTitle(fullPath, item.name);
      
      articles.push({
        title: title,
        relativePath: relPath,
        fullPath: fullPath,
        servePath: `/hacktricks-source/src/${relativePath}/${relPath}`,
        category: categoryId,
        source: 'hacktricks',
        size: stat.size,
      });
    }
  }
}

// ── Scan GTFOBins ─────────────────────────────────────────
function scanGTFOBins(baseDir) {
  const articles = [];
  const gtfoDir = path.join(baseDir, '_gtfobins');
  if (!fs.existsSync(gtfoDir)) { console.log('  SKIP: gtfobins-source/_gtfobins not found'); return articles; }
  
  const items = fs.readdirSync(gtfoDir, { withFileTypes: true });
  
  for (const item of items) {
    if (item.name.startsWith('.')) continue;
    if (item.isDirectory()) continue;
    
    const fullPath = path.join(gtfoDir, item.name);
    const stat = fs.statSync(fullPath);
    
    articles.push({
      title: item.name,
      relativePath: item.name,
      fullPath: fullPath,
      servePath: `/gtfobins-source/_gtfobins/${item.name}`,
      category: GTFOBINS_CATEGORY,
      source: 'gtfobins',
      size: stat.size,
      isGtfoBin: true,
    });
  }
  
  return articles;
}

// ── Scan PayloadsAllTheThings ─────────────────────────────
function scanPayloads(baseDir) {
  const articles = [];
  if (!fs.existsSync(baseDir)) { console.log('  SKIP: payloads-source not found'); return articles; }
  
  const topDirs = fs.readdirSync(baseDir, { withFileTypes: true });
  
  for (const dir of topDirs) {
    if (dir.name.startsWith('.')) continue;
    if (SKIP_DIRS.has(dir.name)) continue;
    if (!dir.isDirectory()) {
      // Root-level .md files
      if (dir.name.endsWith('.md') && !SKIP_FILES.has(dir.name)) {
        const fullPath = path.join(baseDir, dir.name);
        const stat = fs.statSync(fullPath);
        articles.push({
          title: extractTitle(fullPath, dir.name),
          relativePath: dir.name,
          fullPath: fullPath,
          servePath: `/payloads-source/${dir.name}`,
          category: PAYLOADS_CATEGORY,
          source: 'payloads',
          size: stat.size,
        });
      }
      continue;
    }
    
    const dirPath = path.join(baseDir, dir.name);
    scanPayloadsDir(dirPath, dir.name, articles, dirPath);
  }
  
  return articles;
}

function scanPayloadsDir(dirPath, relativePath, articles, rootDir) {
  let items;
  try {
    items = fs.readdirSync(dirPath, { withFileTypes: true });
  } catch(e) { return; }
  
  for (const item of items) {
    if (item.name.startsWith('.')) continue;
    if (SKIP_DIRS.has(item.name)) continue;
    
    const fullPath = path.join(dirPath, item.name);
    const relPath = path.relative(rootDir, fullPath).replace(/\\/g, '/');
    
    if (item.isDirectory()) {
      scanPayloadsDir(fullPath, `${relativePath}/${item.name}`, articles, rootDir);
    } else if (item.name.endsWith('.md')) {
      if (SKIP_FILES.has(item.name)) continue;
      const stat = fs.statSync(fullPath);
      
      articles.push({
        title: extractTitle(fullPath, item.name),
        relativePath: `${relativePath}/${relPath}`,
        fullPath: fullPath,
        servePath: `/payloads-source/${relativePath}/${relPath}`,
        category: PAYLOADS_CATEGORY,
        source: 'payloads',
        size: stat.size,
      });
    }
  }
}

// ── Scan Obsidian Vault ──────────────────────────────────
function scanVault(baseDir) {
  const articles = [];
  if (!fs.existsSync(baseDir)) { console.log('  SKIP: public/vault not found'); return articles; }
  
  scanVaultDir(baseDir, articles, baseDir);
  return articles;
}

function scanVaultDir(dirPath, articles, rootDir) {
  let items;
  try {
    items = fs.readdirSync(dirPath, { withFileTypes: true });
  } catch(e) { return; }
  
  for (const item of items) {
    if (item.name.startsWith('.')) continue;
    
    const fullPath = path.join(dirPath, item.name);
    const relPath = path.relative(rootDir, fullPath).replace(/\\/g, '/');
    
    if (item.isDirectory()) {
      scanVaultDir(fullPath, articles, rootDir);
    } else if (item.name.endsWith('.md')) {
      const stat = fs.statSync(fullPath);
      
      articles.push({
        title: extractTitle(fullPath, item.name),
        relativePath: relPath,
        fullPath: fullPath,
        servePath: `/vault/${relPath}`,
        category: 'my-notes',
        source: 'vault',
        size: stat.size,
      });
    }
  }
}

// ── Main ──────────────────────────────────────────────────
console.log('═══════════════════════════════════════════');
console.log('  NullPath Library Index Builder');
console.log('═══════════════════════════════════════════\n');

const rootDir = __dirname;

console.log('Scanning HackTricks...');
const htArticles = scanHackTricks(path.join(rootDir, 'hacktricks-source'));
console.log(`  → ${htArticles.length} articles\n`);

console.log('Scanning GTFOBins...');
const gtfoArticles = scanGTFOBins(path.join(rootDir, 'gtfobins-source'));
console.log(`  → ${gtfoArticles.length} entries\n`);

console.log('Scanning PayloadsAllTheThings...');
const payloadArticles = scanPayloads(path.join(rootDir, 'payloads-source'));
console.log(`  → ${payloadArticles.length} articles\n`);

console.log('Scanning Obsidian Vault...');
const vaultArticles = scanVault(path.join(rootDir, 'public', 'vault'));
console.log(`  → ${vaultArticles.length} notes\n`);

// Merge all
const allArticles = [...htArticles, ...gtfoArticles, ...payloadArticles, ...vaultArticles];

// Build category summary
const categoryCounts = {};
for (const art of allArticles) {
  categoryCounts[art.category] = (categoryCounts[art.category] || 0) + 1;
}

// Build per-category tree structures
const categoryTrees = {};
for (const cat of [...CATEGORIES, { id: 'my-notes' }]) {
  const catArticles = allArticles.filter(a => a.category === cat.id);
  if (catArticles.length === 0) continue;
  const tree = buildTree(catArticles);
  categoryTrees[cat.id] = serializeTree(tree);
}

// Build search index (lightweight — title + path + category only)
const searchIndex = allArticles.map(a => ({
  t: a.title,
  p: a.servePath,
  c: a.category,
  s: a.source,
  g: a.isGtfoBin || false,
}));

// Output
const outPath = path.join(rootDir, 'src', 'data', 'library-index.js');

let js = '// ═══════════════════════════════════════════════════════\n';
js += '// Auto-generated NullPath Library Index\n';
js += `// Generated: ${new Date().toISOString()}\n`;
js += `// Total: ${allArticles.length} articles across ${Object.keys(categoryCounts).length} categories\n`;
js += '// ═══════════════════════════════════════════════════════\n\n';

js += '// Category definitions\n';
js += 'export const LIBRARY_CATEGORIES = ' + JSON.stringify(CATEGORIES, null, 2) + ';\n\n';

js += '// Article counts per category\n';
js += 'export const categoryCounts = ' + JSON.stringify(categoryCounts) + ';\n\n';

js += '// Per-category file trees\n';
js += 'export const categoryTrees = ' + JSON.stringify(categoryTrees) + ';\n\n';

js += '// Global search index (t=title, p=servePath, c=category, s=source, g=isGtfoBin)\n';
js += 'export const searchIndex = ' + JSON.stringify(searchIndex) + ';\n';

fs.writeFileSync(outPath, js, 'utf-8');

console.log('═══════════════════════════════════════════');
console.log('  INDEX BUILT SUCCESSFULLY');
console.log('═══════════════════════════════════════════');
console.log(`  Output: ${outPath}`);
console.log(`  Size:   ${Math.round(js.length / 1024)} KB`);
console.log(`  Total:  ${allArticles.length} articles`);
console.log('');
console.log('  Category breakdown:');
for (const [cat, count] of Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])) {
  const label = CATEGORIES.find(c => c.id === cat)?.name || cat;
  console.log(`    ${label.padEnd(35)} ${count}`);
}
console.log('═══════════════════════════════════════════');
