// ============================================================
// NullPath — Markdown shared text utilities
// Centralizes HTML escaping and slugification so every renderer
// (vault, library, KB) produces identical, collision-safe anchors.
// ============================================================

export function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function escapeAttr(str) {
  return escapeHtml(str);
}

// Entity-aware escaping for inline code text: never double-encodes an existing
// &entity; (prevents "&amp;amp;" style corruption).
export function escapeCode(str) {
  return String(str == null ? '' : str)
    .replace(/&(?!#?[a-zA-Z0-9]+;)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Escape a URL for use inside a double-quoted attribute without corrupting
// existing entities or query separators.
export function escapeUrl(str) {
  return String(str == null ? '' : str)
    .replace(/&(?!#?[a-zA-Z0-9]+;)/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// IMPORTANT: must match scripts/sync-vault.cjs slugify() so the vault
// manifest's table-of-contents anchors line up with rendered heading ids.
export function slugify(text) {
  return String(text == null ? '' : text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

// A stateful slugger that guarantees unique ids within a single document.
// The first occurrence keeps the bare slug (so external anchors keep working);
// later duplicates get -1, -2, ... suffixes.
export function createSlugger() {
  const seen = new Map();
  return function slug(text) {
    const base = slugify(text) || 'section';
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };
}

// Strip inline markdown/HTML from heading text for clean TOC labels.
export function stripInlineMarkdown(text) {
  return String(text == null ? '' : text)
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a)
    .replace(/<[^>]+>/g, '')
    .replace(/\{#[^}]+\}/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
