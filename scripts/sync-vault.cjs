// ============================================================
// NullPath — Obsidian Vault Sync
// Scans an Obsidian vault, builds a navigation manifest, and
// mirrors the vault (minus PDFs and .obsidian internals) into
// public/vault so the SPA can browse notes offline.
//
//   Usage: node scripts/sync-vault.cjs
//   Env:   VAULT_PATH   (default: D:\OSCP_and_Securityprep)
//          VAULT_OUT    (default: <project>/public/vault)
// ============================================================

const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = path.resolve(__dirname, '..');
const VAULT_PATH = process.env.VAULT_PATH || 'D:\\OSCP_and_Securityprep';
const VAULT_OUT = process.env.VAULT_OUT || path.join(PROJECT_ROOT, 'public', 'vault');

const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp', '.bmp', '.avif', '.ico']);

const EXCLUDE_DIRS = new Set(['.obsidian', '.trash', '.git', 'node_modules', '.git', '.vscode']);
const EXCLUDE_EXT = new Set(['.pdf']);

function log(...args) { console.log('[sync-vault]', ...args); }

if (!fs.existsSync(VAULT_PATH)) {
  console.error(`[sync-vault] Vault not found: ${VAULT_PATH}`);
  console.error(`[sync-vault] Set VAULT_PATH to point at your Obsidian vault.`);
  process.exit(1);
}

// ── Front matter ──────────────────────────────────────────
function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!m) return { fm: {}, body: raw, hadFm: false };
  const fm = {};
  const lines = m[1].split(/\r?\n/);
  let key = null;
  for (const line of lines) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (kv) {
      key = kv[1];
      fm[key] = kv[2].replace(/^['"]|['"]$/g, '').trim();
    } else if (key && /^-\s+/.test(line)) {
      fm[key] = (fm[key] ? `${fm[key]},` : '') + line.replace(/^-\s+/, '').replace(/^['"]|['"]$/g, '').trim();
    }
  }
  return { fm, body: raw.slice(m[0].length), hadFm: true };
}

// Title may sit in a front matter block that is not at byte 0 (rare, but real).
function findMetaTitle(raw) {
  const m = raw.match(/^\s*title:\s*['"]?([^'"\r\n]+)['"]?\s*$/m);
  return m ? m[1].trim() : null;
}

function stripFences(src) {
  return src.replace(/```[\s\S]*?```/g, '');
}

function stripInline(src) {
  return src.replace(/`[^`]+`/g, '');
}

function toText(src) {
  return src
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/!?\[\[[^\]]*\]\]/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_~>|`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function extractHeadings(body) {
  const headings = [];
  for (const line of body.split(/\r?\n/)) {
    const m = line.match(/^(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (m) headings.push({ level: m[1].length, text: m[2].replace(/\*\*/g, '').trim() });
  }
  return headings;
}

function extractTags(fm, body) {
  const tags = new Set();
  (fm.tags || '')
    .split(/[,\s]+/)
    .map(t => t.replace(/^#/, '').trim())
    .filter(Boolean)
    .forEach(t => tags.add(t));

  const noCode = stripInline(stripFences(body));
  for (const line of noCode.split(/\r?\n/)) {
    if (/^#{1,6}\s/.test(line)) continue;
    const re = /(?:^|\s)#([A-Za-z0-9_][A-Za-z0-9_/-]*)/g;
    let m;
    while ((m = re.exec(line)) !== null) tags.add(m[1]);
  }
  return [...tags];
}

function extractLinks(body) {
  const links = [];
  const wikiRe = /!?\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g;
  let m;
  while ((m = wikiRe.exec(body)) !== null) {
    const target = m[1].trim();
    if (!target) continue;
    const base = target.split('#')[0].split('^')[0].trim();
    if (base) links.push({ target: base, type: 'wikilink' });
  }
  const mdRe = /\[[^\]]*\]\(([^)]+)\)/g;
  while ((m = mdRe.exec(body)) !== null) {
    const url = m[1].trim();
    if (url.startsWith('http') || url.startsWith('#') || url.startsWith('mailto:')) continue;
    const clean = url.split('#')[0].split('?')[0];
    if (clean && clean !== '') links.push({ target: clean, type: 'mdlink' });
  }
  return links;
}

function extractImageRefs(body) {
  const refs = new Set();
  const embeds = body.match(/!\[\[([^\]|]+\.(?:png|jpe?g|gif|svg|webp|bmp|avif|ico))\]\]/gi) || [];
  embeds.forEach(e => refs.add(e.replace(/^!\[\[/, '').replace(/\]\]$/, '')));
  const std = body.match(/!\[[^\]]*\]\(([^)]+)\)/g) || [];
  std.forEach(s => {
    const u = s.match(/\(([^)]+)\)/)[1].trim();
    if (!/^https?:\/\//i.test(u) && !u.startsWith('#') && !u.startsWith('data:')) refs.add(u);
  });
  return [...refs];
}

// ── Walk the vault ────────────────────────────────────────
function walk(dir, relDir, notes, tree, imagesByName) {
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    if (EXCLUDE_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    const rel = relDir ? `${relDir}/${entry.name}` : entry.name;

    if (entry.isDirectory()) {
      const child = { name: entry.name, count: 0, total: 0, sub: {} };
      tree.sub[entry.name] = child;
      walk(full, rel, notes, child, imagesByName);
      child.total = child.count + Object.values(child.sub).reduce((a, s) => a + s.total, 0);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (ext === '.md') {
        let raw;
        try {
          raw = fs.readFileSync(full, 'utf8');
        } catch (err) {
          log(`Skipping locked/unreadable file: ${rel} (${err.code})`);
          continue;
        }
        const { fm, body } = parseFrontmatter(raw);
        const basename = entry.name.replace(/\.md$/i, '');
        const title = (fm.title || findMetaTitle(raw) || '').trim() || (extractHeadings(body)[0] && extractHeadings(body)[0].text) || basename;

        const noCode = stripFences(body);
        const words = (noCode.split(/\s+/).filter(Boolean).length);
        const mins = Math.max(1, Math.round(words / 200));
        const text = toText(noCode);

        const note = {
          path: rel,
          title,
          basename,
          dir: relDir || '',
          tags: extractTags(fm, body),
          headings: extractHeadings(body),
          words,
          mins,
          size: Buffer.byteLength(raw, 'utf8'),
          mtime: fs.statSync(full).mtimeMs,
          excerpt: text.slice(0, 180),
          links: extractLinks(body),
          images: extractImageRefs(body),
        };
        notes.push(note);
        tree.count += 1;
      } else if (IMAGE_EXT.has(ext)) {
        const lower = entry.name.toLowerCase();
        if (!imagesByName.has(lower)) imagesByName.set(lower, rel);
      }
    }
  }
}

// ── Mirror the vault (copy md + assets, skip heavy files) ─
function copyVault() {
  log(`Cleaning output: ${VAULT_OUT}`);
  fs.rmSync(VAULT_OUT, { recursive: true, force: true });
  fs.mkdirSync(VAULT_OUT, { recursive: true });

  const filter = (src, dest) => {
    const name = path.basename(src);
    if (EXCLUDE_DIRS.has(name)) return false;
    const rel = path.relative(VAULT_PATH, src);
    if (rel.split(path.sep).some(part => EXCLUDE_DIRS.has(part) || (part.startsWith('.') && part !== '.'))) return false;
    const ext = path.extname(name).toLowerCase();
    if (ext === '.pdf') return false;
    return true;
  };

  fs.cpSync(VAULT_PATH, VAULT_OUT, { recursive: true, filter });
  log(`Mirrored vault -> ${VAULT_OUT}`);
}

// ── Main ──────────────────────────────────────────────────
function main() {
  log(`Source vault: ${VAULT_PATH}`);
  const notes = [];
  const root = { name: '', count: 0, total: 0, sub: {} };
  const imagesByName = new Map();

  copyVault();
  walk(VAULT_PATH, '', notes, root, imagesByName);

  log(`Found ${notes.length} markdown notes`);

  // ── Tag index ──
  const tags = {};
  notes.forEach(n => n.tags.forEach(t => { tags[t] = (tags[t] || 0) + 1; }));

  // ── Wikilink resolution (by basename, case-insensitive) ─
  const lookup = {};
  notes.forEach(n => {
    const key = n.basename.toLowerCase();
    if (!(key in lookup)) lookup[key] = n.path;
  });
  const pathByRel = {};
  notes.forEach(n => { pathByRel[n.path.toLowerCase()] = n.path; });

  // Resolve outlinks to note paths
  notes.forEach(n => {
    const out = [];
    n.links.forEach(l => {
      const t = l.target.replace(/\\/g, '/');
      const base = t.replace(/\.md$/i, '');
      const resolved =
        lookup[base.toLowerCase()] ||
        (t.endsWith('.md') ? pathByRel[t.toLowerCase()] : null) ||
        (pathByRel[(t + '.md').toLowerCase()]);
      if (resolved) out.push(resolved);
    });
    n.outlinks = [...new Set(out)];
  });

  // Backlinks
  const backlinks = {};
  notes.forEach(n => { backlinks[n.path] = []; });
  notes.forEach(n => n.outlinks.forEach(o => { if (backlinks[o]) backlinks[o].push(n.path); }));

  // Assets: filename → vault path (for ![[name]] embeds)
  const assets = {};
  imagesByName.forEach((relPath, name) => {
    assets[name] = relPath;
    // allow lookup without extension too
    const base = name.replace(/\.[^.]+$/, '');
    if (!assets[base]) assets[base] = relPath;
  });

  const manifest = {
    generated: new Date().toISOString(),
    source: VAULT_PATH,
    stats: {
      notes: notes.length,
      folders: Object.keys(root.sub).length,
      words: notes.reduce((a, n) => a + n.words, 0),
      mins: notes.reduce((a, n) => a + n.mins, 0),
      bytes: notes.reduce((a, n) => a + n.size, 0),
      images: imagesByName.size,
    },
    tree: root,
    tags,
    lookup,
    assets,
    notes: notes.map(({ links, images, outlinks, ...keep }) => ({
      ...keep,
      outlinks,
      backlinks: backlinks[keep.path],
      images,
    })),
  };

  const outFile = path.join(VAULT_OUT, '.vault-manifest.json');
  fs.writeFileSync(outFile, JSON.stringify(manifest));
  const mb = (fs.statSync(outFile).size / 1024 / 1024).toFixed(2);
  log(`Wrote manifest: ${outFile} (${mb} MB)`);
  log(`Done. ${manifest.stats.notes} notes, ${manifest.stats.folders} top-level folders, ${manifest.stats.images} images indexed.`);
}

main();
