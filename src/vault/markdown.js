// ============================================================
// NullPath — Vault markdown adapter
// ------------------------------------------------------------
// This module used to contain a bespoke marked configuration.
// It now delegates to the single unified engine in
// src/lib/markdown so the vault, library, and KB all render
// identically. The public API is unchanged for callers.
// ============================================================

import { renderMarkdown, extractHeadings, slugify, initReaderInteractions } from '../lib/markdown/index.js';

export { slugify };

// Render Obsidian-flavored markdown for a vault note.
export function renderVaultMarkdown(raw, note, manifest) {
  const { html } = renderMarkdown(raw, { flavor: 'vault', note: note || {}, manifest: manifest || {} });
  return html;
}

// Kept for backwards compatibility; TOC now flows from the vault manifest,
// but any caller can still derive headings from raw markdown here.
export function extractToc(md) {
  return extractHeadings(md).map((h) => ({ level: h.level, text: h.text, id: h.id }));
}

export { initReaderInteractions };
