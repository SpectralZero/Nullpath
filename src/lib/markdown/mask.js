// ============================================================
// NullPath — Code masking
// Temporarily replaces fenced + inline code with Private-Use-Area
// sentinels so text transforms (wikilinks, tags, GitBook directives)
// never touch code. Replaces the old \x00 placeholder trick that
// could leak NULL bytes into output ("corrupted characters").
// ============================================================

const OPEN = '\uE000';
const CLOSE = '\uE001';

export function createMasker() {
  const store = [];
  const put = (s) => {
    store.push(s);
    return `${OPEN}${store.length - 1}${CLOSE}`;
  };

  return {
    maskFences(src) {
      const lines = String(src).split('\n');
      const out = [];
      let i = 0;
      while (i < lines.length) {
        // CommonMark: a fence may be indented at most 3 spaces. Allowing more
        // (as before) made a stray deeply-indented ``` swallow to end-of-file,
        // which diverges from how marked tokenizes the document.
        const open = /^( {0,3})(`{3,}|~{3,})(.*)$/.exec(lines[i]);
        if (open) {
          const marker = open[2][0];
          const len = open[2].length;
          const closeRe = new RegExp('^ {0,3}\\' + marker + `{${len},}\\s*$`);
          const buf = [lines[i]];
          let closed = false;
          let j = i + 1;
          while (j < lines.length) {
            buf.push(lines[j]);
            if (closeRe.test(lines[j])) { closed = true; j++; break; }
            j++;
          }
          if (closed) {
            out.push(put(buf.join('\n')));
            i = j;
          } else {
            // Unclosed fence: don't swallow the rest of the document — emit the
            // opening line as-is and let the normal parser decide.
            out.push(lines[i]);
            i++;
          }
        } else {
          out.push(lines[i]);
          i++;
        }
      }
      return out.join('\n');
    },

    maskInline(src) {
      // Single/double backtick spans on a single line.
      return String(src).replace(/(`{1,2})[^`\n]+?\1/g, (m) => put(m));
    },

    restore(src) {
      let prev;
      let cur = String(src);
      // Restore repeatedly in case a masked region contained another sentinel.
      do {
        prev = cur;
        cur = cur.replace(new RegExp(`${OPEN}(\\d+)${CLOSE}`, 'g'), (m, idx) =>
          store[Number(idx)] !== undefined ? store[Number(idx)] : m);
      } while (cur !== prev);
      return cur;
    },
  };
}
