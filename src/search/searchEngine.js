// ============================================================
// NullPath Search Engine — Fuse.js based search with ranking
// ============================================================

import Fuse from 'fuse.js';
import { technologies } from '../data/technologies.js';
import { findings } from '../data/findings.js';
import { toolFamilies } from '../data/toolFamilies.js';
import { checkClasses } from '../data/checkClasses.js';
import { toolIndex } from '../data/tools/index.js';
import { domainIndex } from '../data/domains/index.js';
import { getAllPorts } from '../data/ports/index.js';
import { DomainMeta } from '../data/schema.js';

let fuseIndex = null;
let searchItems = [];

function buildFuse() {
  fuseIndex = new Fuse(searchItems, {
    keys: [
      { name: 'name', weight: 0.4 },
      { name: 'aliases', weight: 0.3 },
      { name: 'description', weight: 0.2 },
      { name: 'category', weight: 0.05 },
      { name: 'platforms', weight: 0.05 },
    ],
    threshold: 0.4,
    includeScore: true,
    includeMatches: true,
    minMatchCharLength: 2,
    ignoreLocation: true,
  });
}

export function initializeSearch() {
  searchItems = [];

  technologies.forEach(t => {
    searchItems.push({
      id: t.id,
      type: 'technology',
      name: t.name,
      aliases: t.aliases.join(' '),
      description: t.overview,
      category: t.category,
      platforms: t.platforms.join(' '),
      route: `/technology/${t.id}`,
    });
  });

  findings.forEach(f => {
    searchItems.push({
      id: f.id,
      type: 'finding',
      name: f.name,
      aliases: '',
      description: f.description,
      category: f.severity,
      platforms: '',
      route: `/finding/${f.id}`,
    });
  });

  toolFamilies.forEach(tf => {
    searchItems.push({
      id: tf.id,
      type: 'tool',
      name: tf.name,
      aliases: '',
      description: tf.purpose,
      category: tf.stage,
      platforms: '',
      route: `/tool/${tf.id}`,
    });
  });

  checkClasses.forEach(cc => {
    searchItems.push({
      id: cc.id,
      type: 'check',
      name: cc.name,
      aliases: cc.methodologyId || '',
      description: cc.description,
      category: cc.methodology,
      platforms: (cc.applicablePlatforms || []).join(' '),
      route: `/check/${cc.id}`,
    });
  });

  // ── Master Plan: Tool Documentation ──
  toolIndex.forEach(t => {
    searchItems.push({
      id: t.id,
      type: 'toolDoc',
      name: t.name,
      aliases: t.tags.join(' '),
      description: `${t.name} — ${t.tags.join(', ')}`,
      category: t.category,
      platforms: '',
      route: `/tools/${t.id}`,
    });
  });

  // ── Master Plan: Attack Domains ──
  domainIndex.forEach(d => {
    const meta = DomainMeta[d.id] || {};
    searchItems.push({
      id: d.id,
      type: 'domain',
      name: d.name,
      aliases: '',
      description: `${d.name} — ${d.techniques} techniques`,
      category: 'domain',
      platforms: '',
      route: `/domains/${d.id}`,
    });
  });

  // ── Master Plan: Port Encyclopedia ──
  getAllPorts().forEach(p => {
    searchItems.push({
      id: `port-${p.port}`,
      type: 'port',
      name: `Port ${p.port} — ${p.service}`,
      aliases: p.commonSoftware.join(' '),
      description: p.description,
      category: p.protocol,
      platforms: '',
      route: `/ports/${p.port}`,
    });
  });

  buildFuse();

  console.log(`[NullPath] Search index: ${searchItems.length} items indexed`);
}

// Register additional search items at runtime (e.g. Obsidian vault notes)
// after the initial index has been built.
export function addSearchItems(items) {
  if (!Array.isArray(items) || !items.length) return;
  const seen = new Set(searchItems.map(i => i.id));
  items.forEach(item => {
    if (!item.id || seen.has(item.id)) return;
    seen.add(item.id);
    searchItems.push(item);
  });
  buildFuse();
  console.log(`[NullPath] Search index: ${searchItems.length} items indexed`);
}

export function search(query, limit = 20) {
  if (!fuseIndex || !query || query.length < 2) return [];
  const results = fuseIndex.search(query, { limit });
  return results.map(r => ({
    ...r.item,
    score: 1 - (r.score || 0),
    matches: r.matches,
  }));
}

export function getSearchSuggestions(query, limit = 8) {
  return search(query, limit);
}
