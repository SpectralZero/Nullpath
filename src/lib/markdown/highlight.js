// ============================================================
// NullPath — Syntax highlighting (highlight.js integration)
// The dependency shipped in package.json but was never wired in;
// this activates it for every fenced code block across the app.
//
// Uses highlight.js/lib/core + a curated language set (rather than
// the full build) to keep the bundle lean while covering the
// languages that actually appear in security content.
// ============================================================

import hljs from 'highlight.js/lib/core';

import bash from 'highlight.js/lib/languages/bash';
import powershell from 'highlight.js/lib/languages/powershell';
import python from 'highlight.js/lib/languages/python';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import json from 'highlight.js/lib/languages/json';
import yaml from 'highlight.js/lib/languages/yaml';
import xml from 'highlight.js/lib/languages/xml';
import sql from 'highlight.js/lib/languages/sql';
import http from 'highlight.js/lib/languages/http';
import php from 'highlight.js/lib/languages/php';
import ruby from 'highlight.js/lib/languages/ruby';
import go from 'highlight.js/lib/languages/go';
import rust from 'highlight.js/lib/languages/rust';
import c from 'highlight.js/lib/languages/c';
import cpp from 'highlight.js/lib/languages/cpp';
import csharp from 'highlight.js/lib/languages/csharp';
import java from 'highlight.js/lib/languages/java';
import ini from 'highlight.js/lib/languages/ini';
import dockerfile from 'highlight.js/lib/languages/dockerfile';
import x86asm from 'highlight.js/lib/languages/x86asm';
import perl from 'highlight.js/lib/languages/perl';
import lua from 'highlight.js/lib/languages/lua';
import markdown from 'highlight.js/lib/languages/markdown';
import diff from 'highlight.js/lib/languages/diff';
import makefile from 'highlight.js/lib/languages/makefile';
import nginx from 'highlight.js/lib/languages/nginx';
import apache from 'highlight.js/lib/languages/apache';
import dns from 'highlight.js/lib/languages/dns';
import plaintext from 'highlight.js/lib/languages/plaintext';

const LANGUAGES = {
  bash, powershell, python, javascript, typescript, json, yaml, xml, sql, http,
  php, ruby, go, rust, c, cpp, csharp, java, ini, dockerfile, x86asm, perl, lua,
  markdown, diff, makefile, nginx, apache, dns, plaintext,
};
for (const [name, lang] of Object.entries(LANGUAGES)) {
  try { hljs.registerLanguage(name, lang); } catch { /* ignore */ }
}

const AUTO_SUBSET = ['bash', 'python', 'powershell', 'javascript', 'json', 'sql', 'http', 'yaml', 'ini', 'xml', 'php'];

// Map the language hints found in our corpora to highlight.js ids.
const ALIASES = {
  sh: 'bash', shell: 'bash', console: 'bash', zsh: 'bash', 'shell-session': 'bash', sh_session: 'bash',
  ps: 'powershell', ps1: 'powershell', pwsh: 'powershell', posh: 'powershell',
  py: 'python', py3: 'python', python3: 'python',
  js: 'javascript', node: 'javascript', mjs: 'javascript', jsx: 'javascript',
  ts: 'typescript', tsx: 'typescript',
  rb: 'ruby',
  yml: 'yaml',
  jsonc: 'json', json5: 'json',
  docker: 'dockerfile',
  htm: 'html', html: 'xml', svg: 'xml', xhtml: 'xml',
  cs: 'csharp', 'c#': 'csharp',
  'c++': 'cpp', cxx: 'cpp', h: 'cpp', hpp: 'cpp',
  asm: 'x86asm', nasm: 'x86asm',
  golang: 'go',
  md: 'markdown',
  conf: 'ini', cfg: 'ini', toml: 'ini', properties: 'ini',
  ps1xml: 'xml',
  text: null, txt: null, plain: null, output: null, log: null, '': null,
};

export function normalizeLang(lang) {
  const raw = String(lang || '').trim().toLowerCase().split(/\s+/)[0];
  if (raw in ALIASES) return ALIASES[raw];
  return raw || null;
}

// Returns { value, language } where value is highlight-marked, HTML-escaped text.
export function highlightCode(text, lang) {
  const language = normalizeLang(lang);
  const source = String(text == null ? '' : text);
  try {
    if (language && language !== 'plaintext' && hljs.getLanguage(language)) {
      const out = hljs.highlight(source, { language, ignoreIllegals: true });
      return { value: out.value, language };
    }
    if (!language && source.length < 2000 && /[;{}()=|$]/.test(source)) {
      const out = hljs.highlightAuto(source, AUTO_SUBSET);
      if (out.relevance >= 6) return { value: out.value, language: out.language || null };
    }
  } catch {
    /* fall through to escaped plain text */
  }
  return { value: escapeForCode(source), language };
}

function escapeForCode(str) {
  return str
    .replace(/&(?!#?[a-zA-Z0-9]+;)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
