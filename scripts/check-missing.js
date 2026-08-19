import { technologies } from '../src/data/technologies.js';
import { findings } from '../src/data/findings.js';

const existingIds = new Set(findings.map(f => f.id));
const missing = new Set();

technologies.forEach(t => {
  t.commonFindings.forEach(fId => {
    if (!existingIds.has(fId)) missing.add(fId);
  });
});

console.log('Missing findings:', [...missing]);
