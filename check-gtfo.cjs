const fs = require('fs');
const f = fs.readFileSync('src/data/commands/gtfo-patt-encoded.js', 'utf-8');
const m = f.match(/const _d = "([^"]+)"/);
if (!m) { console.log('NO MATCH'); process.exit(1); }
try {
  const d = JSON.parse(Buffer.from(m[1], 'base64').toString('utf-8'));
  let c = 0;
  for (const v of Object.values(d)) {
    if (v.resources) { c += v.resources.length; }
    else { for (const s of Object.values(v)) { c += s.length; } }
  }
  console.log('OK: ' + Object.keys(d).length + ' keys, ' + c + ' entries');
  
  // Check a sample
  const keys = Object.keys(d).slice(0, 10);
  for (const k of keys) {
    const item = d[k];
    if (item.resources) {
      console.log('  ' + k + ': ' + item.resources.length + ' resources');
    } else {
      let cnt = 0;
      for (const s of Object.values(item)) cnt += s.length;
      console.log('  ' + k + ': ' + cnt + ' commands');
    }
  }
} catch(e) {
  console.log('ERROR:', e.message);
}
