// ============================================================
// NullPath — Front-matter handling
// Robustly separates a leading YAML front-matter block from the
// markdown body. Supports the two real-world terminators we see:
//   ---            ...            (GTFOBins YAML documents)
//   <yaml>         <yaml>
//   ---            ...
//
// Unlike the previous heuristic stripper, this NEVER guesses at
// "property-looking" lines in the body, so it can't silently eat
// real content (a prior cause of blank / corrupted notes).
// ============================================================

import { parseYaml } from './yaml.js';

export function splitFrontmatter(raw) {
  const text = String(raw == null ? '' : raw).replace(/^\uFEFF/, '');
  // Must start on the very first line with a `---` fence.
  const m = /^---[ \t]*\r?\n([\s\S]*?)\r?\n(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/.exec(text);
  if (!m) return { data: {}, body: text, hadFrontmatter: false };
  let data = {};
  try {
    data = parseYaml(m[1]) || {};
  } catch {
    data = {};
  }
  return { data, body: text.slice(m[0].length), hadFrontmatter: true };
}

// True when a document is effectively "YAML only" (e.g. a GTFOBins entry):
// it had front-matter and the remaining markdown body is empty.
export function isDataOnly(split) {
  return split.hadFrontmatter && split.body.trim() === '';
}
