// ============================================================
// NullPath Mastery Framework Registry
// HTB Mastery Framework — 9 core training modules
// ============================================================

export const masterySections = [
  { id: 'mindset',              name: 'Hacker Mindset',                icon: '🧠', status: 'active', description: 'The mental models that separate script kiddies from operators.' },
  { id: 'recon-bible',          name: 'Recon Bible',                   icon: '📖', status: 'active', description: 'The definitive enumeration methodology — never miss a service again.' },
  { id: 'foothold-playbook',    name: 'Foothold Playbook',             icon: '🪝', status: 'active', description: '25 foothold patterns that cover 90% of HTB machines.' },
  { id: 'stuck-protocol',       name: '"I\'m Stuck" Protocol',         icon: '🔄', status: 'active', description: 'What to do when you hit a wall. Systematic backtracking.' },
  { id: 'linux-privesc-tree',   name: 'Linux PrivEsc Decision Tree',   icon: '🌳', status: 'active', description: 'Visual flowchart: sudo -l → SUID → cron → capabilities → kernel.' },
  { id: 'windows-privesc-tree', name: 'Windows PrivEsc Decision Tree', icon: '🌲', status: 'active', description: 'Visual flowchart: whoami /priv → services → registry → potato.' },
  { id: 'ad-attack-chains',     name: 'AD Attack Chains',              icon: '⛓️', status: 'active', description: 'From user to DA: the 8 most common paths.' },
  { id: 'ad-kill-chain',        name: 'AD Kill Chain — Full Path',     icon: '🗺️', status: 'active', description: 'The complete OCD-mindmap domain-compromise methodology, phase by phase.' },
  { id: 'hard-archetypes',      name: 'Hard Machine Archetypes',       icon: '🎯', status: 'active', description: '10 patterns that repeat across Hard/Insane HTB machines.' },
  { id: 'knowledge-gaps',       name: 'Knowledge Gap Tracker',         icon: '📊', status: 'active', description: 'Self-assessment: what you know vs. what the exam expects.' },
];

// ── Lazy-load cache ──
const _masteryCache = new Map();

/**
 * Get full mastery section data by ID (lazy-loaded)
 */
export async function getMasterySectionData(sectionId) {
  if (_masteryCache.has(sectionId)) return _masteryCache.get(sectionId);

  try {
    const module = await import(/* @vite-ignore */ `./${sectionId}.js`);
    const data = module.default;
    _masteryCache.set(sectionId, data);
    return data;
  } catch (e) {
    console.warn(`[NullPath] Mastery module not found: ${sectionId}`, e);
    return null;
  }
}

export function getMasterySection(sectionId) {
  return masterySections.find(s => s.id === sectionId) || null;
}

export function getAllMasterySections() {
  return masterySections;
}

export function getActiveMasterySections() {
  return masterySections.filter(s => s.status === 'active');
}
