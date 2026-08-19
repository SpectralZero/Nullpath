// ============================================================
// NullPath — Minimal YAML Parser
// ------------------------------------------------------------
// A dependency-free, indentation-based parser for the subset of
// YAML used by our content: GTFOBins function definitions, and
// Obsidian / HackTricks front-matter properties.
//
// Supports: nested mappings, block & "compact" sequences,
// block scalars (| and > with -/+ chomping), quoted & plain
// scalars, inline flow ([..] and {..}), comments and null.
// This is intentionally NOT a full YAML 1.2 implementation.
// ============================================================

export function parseYaml(src) {
  const lines = String(src).replace(/\r\n?/g, '\n').replace(/\t/g, '  ').split('\n');
  const s = { i: 0, lines };
  const value = parseNode(s, 0);
  return value == null ? {} : value;
}

function isBlank(line) {
  return line === undefined || line.trim() === '' || /^\s*#/.test(line);
}

function indentOf(line) {
  const m = /^ */.exec(line);
  return m ? m[0].length : 0;
}

function skipBlanks(s) {
  while (s.i < s.lines.length && isBlank(s.lines[s.i])) s.i++;
}

function parseNode(s, minIndent) {
  skipBlanks(s);
  if (s.i >= s.lines.length) return null;
  const ind = indentOf(s.lines[s.i]);
  if (ind < minIndent) return null;
  const content = s.lines[s.i].slice(ind);
  if (/^-(\s|$)/.test(content)) return parseSeq(s, ind);
  return parseMap(s, ind);
}

function parseMap(s, indent) {
  const map = {};
  while (s.i < s.lines.length) {
    if (isBlank(s.lines[s.i])) { s.i++; continue; }
    const ind = indentOf(s.lines[s.i]);
    if (ind < indent) break;
    if (ind > indent) { s.i++; continue; }
    const content = s.lines[s.i].slice(ind);
    if (/^-(\s|$)/.test(content)) break; // sequence, not a map entry at this level
    const m = /^("[^"]*"|'[^']*'|[^:]+?)\s*:\s?(.*)$/.exec(content);
    if (!m) { s.i++; continue; }
    const key = stripQuotes(m[1].trim());
    s.i++;
    map[key] = parseValueAfterKey(s, indent, m[2]);
  }
  return map;
}

function parseValueAfterKey(s, keyIndent, rest) {
  rest = rest.replace(/\s+$/, '');
  const bs = /^([|>])([+-]?)\s*$/.exec(rest);
  if (bs) return parseBlockScalar(s, keyIndent, bs[1], bs[2]);
  if (rest === '') {
    let j = s.i;
    while (j < s.lines.length && isBlank(s.lines[j])) j++;
    if (j >= s.lines.length) return null;
    const ind = indentOf(s.lines[j]);
    const c = s.lines[j].slice(ind);
    if (/^-(\s|$)/.test(c) && ind >= keyIndent) return parseSeq(s, ind);
    if (ind > keyIndent) return parseMap(s, ind);
    return null;
  }
  return parseScalar(rest);
}

function parseSeq(s, indent) {
  const arr = [];
  while (s.i < s.lines.length) {
    if (isBlank(s.lines[s.i])) { s.i++; continue; }
    const ind = indentOf(s.lines[s.i]);
    if (ind < indent) break;
    if (ind > indent) { s.i++; continue; }
    const content = s.lines[s.i].slice(ind);
    if (!/^-(\s|$)/.test(content)) break;
    // Neutralize the "- " marker into spaces so the remainder parses as a
    // normal node at its natural column (handles compact mappings/scalars).
    const afterDash = content.replace(/^-(\s?)/, (mm, sp) => ' ' + (sp || ' '));
    const neutral = ' '.repeat(ind) + afterDash;
    if (neutral.trim() === '') {
      s.i++;
      arr.push(parseNode(s, ind + 1));
      continue;
    }
    s.lines[s.i] = neutral;
    const itemIndent = indentOf(neutral);
    arr.push(parseNode(s, itemIndent));
  }
  return arr;
}

function parseBlockScalar(s, keyIndent, style, chomp) {
  const collected = [];
  let blockIndent = null;
  while (s.i < s.lines.length) {
    const line = s.lines[s.i];
    if (line.trim() === '') { collected.push(''); s.i++; continue; }
    const ind = indentOf(line);
    if (ind <= keyIndent) break;
    if (blockIndent === null) blockIndent = ind;
    collected.push(line.slice(blockIndent));
    s.i++;
  }
  while (collected.length && collected[collected.length - 1] === '') collected.pop();
  let text = style === '>' ? foldLines(collected) : collected.join('\n');
  if (chomp === '-') text = text.replace(/\n+$/, '');
  else if (chomp === '+') text += '\n';
  return text;
}

function foldLines(lines) {
  let out = '';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line === '') { out += '\n'; continue; }
    out += (out && !out.endsWith('\n') ? ' ' : '') + line;
  }
  return out;
}

function parseScalar(str) {
  str = stripTrailingComment(str).trim();
  if (str === '' || str === '~' || str === 'null') return null;
  if (str === 'true') return true;
  if (str === 'false') return false;
  if (/^-?\d+$/.test(str)) return parseInt(str, 10);
  if (/^-?\d*\.\d+$/.test(str)) return parseFloat(str);
  if ((str.startsWith('"') && str.endsWith('"')) || (str.startsWith("'") && str.endsWith("'"))) {
    return stripQuotes(str);
  }
  if (str.startsWith('[') && str.endsWith(']')) {
    const inner = str.slice(1, -1).trim();
    return inner ? splitFlow(inner).map(parseScalar) : [];
  }
  if (str.startsWith('{') && str.endsWith('}')) {
    const inner = str.slice(1, -1).trim();
    const obj = {};
    if (inner) {
      for (const pair of splitFlow(inner)) {
        const idx = pair.indexOf(':');
        if (idx >= 0) obj[stripQuotes(pair.slice(0, idx).trim())] = parseScalar(pair.slice(idx + 1));
      }
    }
    return obj;
  }
  return str;
}

function splitFlow(str) {
  const parts = [];
  let depth = 0, cur = '', quote = null;
  for (const ch of str) {
    if (quote) { cur += ch; if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if (ch === '[' || ch === '{') depth++;
    if (ch === ']' || ch === '}') depth--;
    if (ch === ',' && depth === 0) { parts.push(cur.trim()); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function stripTrailingComment(str) {
  if (str.startsWith('"') || str.startsWith("'")) return str;
  const idx = str.search(/\s+#/);
  return idx >= 0 ? str.slice(0, idx) : str;
}

function stripQuotes(str) {
  if ((str.startsWith('"') && str.endsWith('"')) || (str.startsWith("'") && str.endsWith("'"))) {
    return str.slice(1, -1);
  }
  return str;
}
