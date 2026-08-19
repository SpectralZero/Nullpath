// ============================================================
// Knowledge Base File Indexer
// Scans HackTricks, GTFOBins, PayloadsAllTheThings repos
// Generates a lightweight JSON manifest for the Knowledge Browser
// ============================================================

const fs = require('fs');
const path = require('path');

const REPOS = [
  { id: 'hacktricks', name: 'HackTricks', dir: 'hacktricks-source', icon: '📖', desc: 'Pentesting methodology & techniques' },
  { id: 'gtfobins', name: 'GTFOBins', dir: 'gtfobins-source', icon: '🔧', desc: 'Unix binaries for privilege escalation' },
  { id: 'payloads', name: 'PayloadsAllTheThings', dir: 'payloads-source', icon: '💣', desc: 'Payloads, bypass techniques & resources' },
];

function scanDir(dirPath, basePath, depth = 0) {
  if (depth > 6) return null; // limit depth
  
  const entries = [];
  try {
    const items = fs.readdirSync(dirPath, { withFileTypes: true });
    
    for (const item of items) {
      // Skip hidden files, git, node_modules, etc.
      if (item.name.startsWith('.') || item.name === 'node_modules' || item.name === '__pycache__') continue;
      if (item.name === '_layouts' || item.name === '_includes' || item.name === 'assets' || item.name === 'linter') continue;
      
      const fullPath = path.join(dirPath, item.name);
      const relativePath = path.relative(basePath, fullPath).replace(/\\/g, '/');
      
      if (item.isDirectory()) {
        const children = scanDir(fullPath, basePath, depth + 1);
        if (children && children.length > 0) {
          entries.push({
            name: item.name,
            type: 'dir',
            path: relativePath,
            children: children,
            count: countFiles(children),
          });
        }
      } else {
        const ext = path.extname(item.name).toLowerCase();
        // Only index readable files
        if (['.md', '.txt', '.yml', '.yaml', '.json', '.py', '.rb', '.sh', '.ps1', '.bat', 
             '.php', '.java', '.js', '.go', '.c', '.cpp', '.xml', '.html', '.css',
             '.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'].includes(ext)) {
          const stat = fs.statSync(fullPath);
          const isImage = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'].includes(ext);
          entries.push({
            name: item.name,
            type: isImage ? 'image' : 'file',
            path: relativePath,
            ext: ext,
            size: stat.size,
          });
        }
      }
    }
  } catch(e) { /* skip unreadable dirs */ }
  
  // Sort: directories first, then files
  entries.sort((a, b) => {
    if (a.type === 'dir' && b.type !== 'dir') return -1;
    if (a.type !== 'dir' && b.type === 'dir') return 1;
    return a.name.localeCompare(b.name);
  });
  
  return entries;
}

function countFiles(entries) {
  let count = 0;
  for (const entry of entries) {
    if (entry.type === 'dir') count += entry.count || 0;
    else count++;
  }
  return count;
}

// Scan all repos
const index = {};
let totalFiles = 0;

for (const repo of REPOS) {
  const repoDir = path.join(__dirname, repo.dir);
  if (!fs.existsSync(repoDir)) {
    console.log('SKIP: ' + repo.dir + ' not found');
    continue;
  }
  
  console.log('Scanning: ' + repo.name + '...');
  const tree = scanDir(repoDir, repoDir);
  const fileCount = countFiles(tree);
  totalFiles += fileCount;
  
  index[repo.id] = {
    name: repo.name,
    icon: repo.icon,
    desc: repo.desc,
    dir: repo.dir,
    tree: tree,
    count: fileCount,
  };
  
  console.log('  -> ' + fileCount + ' files indexed');
}

// Write the index
const outPath = path.join(__dirname, 'src', 'data', 'knowledge-index.js');
let js = '// Auto-generated Knowledge Base File Index\n';
js += '// Total: ' + totalFiles + ' files across ' + Object.keys(index).length + ' repos\n\n';
js += 'export const knowledgeIndex = ' + JSON.stringify(index, null, 0) + ';\n';

fs.writeFileSync(outPath, js, 'utf-8');
console.log('\nWrote: ' + outPath);
console.log('Size: ' + Math.round(js.length / 1024) + ' KB');
console.log('Total files: ' + totalFiles);
