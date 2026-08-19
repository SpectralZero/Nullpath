// ============================================================
// NullPath — Obsidian Vault Manifest Loader
// Fetches and caches the vault manifest (tree, notes, tags).
// ============================================================

import { withBase } from '../basePath.js';

let manifest = null;
let manifestPromise = null;

export function getVaultManifest(force = false) {
  if (manifest && !force) return Promise.resolve(manifest);
  if (manifestPromise && !force) return manifestPromise;
  manifestPromise = fetch(withBase('/vault/.vault-manifest.json'))
    .then(resp => {
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return resp.json();
    })
    .then(data => {
      manifest = data;
      return data;
    })
    .catch(err => {
      console.error('[Vault] Failed to load manifest', err);
      manifestPromise = null;
      return null;
    });
  return manifestPromise;
}

export function getVaultManifestSync() {
  return manifest;
}

export function noteRoute(path) {
  return `/vault/note/${encodeURIComponent(path)}`;
}

export function folderRoute(dir) {
  return dir ? `/vault/folder/${encodeURIComponent(dir)}` : '/vault';
}

export function tagRoute(tag) {
  return `/vault/tag/${encodeURIComponent(tag)}`;
}

export function findNote(path) {
  return manifest && manifest.notes.find(n => n.path === path);
}

export function notesInDir(dir) {
  if (!manifest) return [];
  return manifest.notes
    .filter(n => n.dir === dir)
    .sort((a, b) => a.basename.localeCompare(b.basename));
}

export function formatBytes(bytes) {
  if (bytes > 1048576) return `${(bytes / 1048576).toFixed(1)} MB`;
  if (bytes > 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${bytes} B`;
}

export function formatMins(mins) {
  if (mins < 60) return `${mins} min`;
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

export function formatDate(ms) {
  try {
    return new Date(ms).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}
