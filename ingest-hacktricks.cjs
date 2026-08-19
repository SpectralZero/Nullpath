// ============================================================
// HackTricks Markdown Ingester v2
// Handles \r\n line endings and no-language code blocks
// ============================================================

const fs = require('fs');
const path = require('path');

const HACKTRICKS_ROOT = path.join(__dirname, 'hacktricks-source', 'src');

const DIRS_TO_SCAN = [
  'network-services-pentesting',
  'pentesting-web',
  'linux-hardening',
  'windows-hardening',
  'generic-methodologies-and-resources',
  'generic-hacking',
  'mobile-pentesting',
];

function findMdFiles(dir) {
  const results = [];
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        results.push(...findMdFiles(fullPath));
      } else if (entry.name.endsWith('.md')) {
        results.push(fullPath);
      }
    }
  } catch (e) {}
  return results;
}

function extractCodeBlocks(content, filePath) {
  const blocks = [];
  // Normalize line endings
  content = content.replace(/\r\n/g, '\n');
  
  // Match fenced code blocks with or without language
  const regex = /^```(\w*)\n([\s\S]*?)^```/gm;
  let match;
  
  while ((match = regex.exec(content)) !== null) {
    const lang = (match[1] || '').toLowerCase();
    const code = match[2].trim();
    
    if (code.length < 3) continue;
    if (code.length > 3000) continue;
    
    // Get context
    const beforeBlock = content.substring(0, match.index);
    const headings = beforeBlock.match(/^#{1,4}\s+(.+)$/gm);
    const nearestHeading = headings ? headings[headings.length - 1].replace(/^#+\s+/, '').trim() : '';
    
    // Get description from preceding paragraph
    const lines = beforeBlock.split('\n').filter(l => l.trim());
    let desc = '';
    for (let i = lines.length - 1; i >= 0; i--) {
      const line = lines[i].trim();
      if (line && !line.startsWith('#') && !line.startsWith('```') && !line.startsWith('|') && !line.startsWith('-')) {
        desc = line.replace(/[*_`\[\]]/g, '').substring(0, 200);
        break;
      }
    }
    
    blocks.push({
      lang: lang || 'bash',
      code,
      heading: nearestHeading,
      desc,
      file: path.relative(HACKTRICKS_ROOT, filePath).replace(/\\/g, '/'),
      lines: code.split('\n').length,
    });
  }
  
  return blocks;
}

function categorizeFile(relPath) {
  if (relPath.startsWith('network-services-pentesting')) return 'network';
  if (relPath.startsWith('pentesting-web')) return 'web';
  if (relPath.startsWith('linux-hardening')) return 'linux';
  if (relPath.startsWith('windows-hardening')) return 'windows';
  if (relPath.startsWith('generic-methodologies')) return 'methodology';
  if (relPath.startsWith('generic-hacking')) return 'hacking';
  if (relPath.startsWith('mobile-pentesting')) return 'mobile';
  return 'other';
}

function getServiceFromPath(relPath) {
  const parts = relPath.split('/');
  let name = parts.length > 1 ? parts[1] : parts[0];
  name = name.replace('.md', '');
  return name;
}

// Main
const stats = { totalFiles: 0, totalBlocks: 0, byCategory: {} };
const allBlocks = {};

for (const dir of DIRS_TO_SCAN) {
  const dirPath = path.join(HACKTRICKS_ROOT, dir);
  if (!fs.existsSync(dirPath)) continue;
  
  const files = findMdFiles(dirPath);
  stats.totalFiles += files.length;
  
  for (const file of files) {
    try {
      const content = fs.readFileSync(file, 'utf-8');
      const blocks = extractCodeBlocks(content, file);
      const relPath = path.relative(HACKTRICKS_ROOT, file).replace(/\\/g, '/');
      const category = categorizeFile(relPath);
      const service = getServiceFromPath(relPath);
      
      if (blocks.length > 0) {
        if (!allBlocks[category]) allBlocks[category] = {};
        if (!allBlocks[category][service]) allBlocks[category][service] = [];
        allBlocks[category][service].push(...blocks);
        
        stats.totalBlocks += blocks.length;
        stats.byCategory[category] = (stats.byCategory[category] || 0) + blocks.length;
      }
    } catch (e) {}
  }
}

// Output summary
console.log('\n=== HACKTRICKS INGESTION SUMMARY ===');
console.log('Total MD files scanned: ' + stats.totalFiles);
console.log('Total code blocks extracted: ' + stats.totalBlocks);
console.log('\nBy category:');
for (const [cat, count] of Object.entries(stats.byCategory).sort((a,b) => b[1] - a[1])) {
  console.log('  ' + cat + ': ' + count + ' blocks');
}

// Top services
console.log('\nTop 50 services by command count:');
const allServices = [];
for (const [cat, services] of Object.entries(allBlocks)) {
  for (const [svc, blocks] of Object.entries(services)) {
    allServices.push({ category: cat, service: svc, count: blocks.length });
  }
}
allServices.sort((a, b) => b.count - a.count);
for (const s of allServices.slice(0, 50)) {
  console.log('  [' + s.category + '] ' + s.service + ': ' + s.count + ' blocks');
}

// Write output
const outputPath = path.join(__dirname, 'hacktricks-extracted.json');
fs.writeFileSync(outputPath, JSON.stringify(allBlocks, null, 2));
console.log('\nFull extraction => ' + outputPath);
console.log('Total services: ' + allServices.length);
