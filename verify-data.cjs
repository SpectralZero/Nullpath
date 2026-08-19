// Quick verification script
const fs = require('fs');
const path = require('path');

// Read the encoded file
const encodedFile = fs.readFileSync(path.join(__dirname, 'src', 'data', 'commands', 'ht-encoded.js'), 'utf-8');

// Extract the base64 string
const match = encodedFile.match(/const _d = "([^"]+)"/);
if (!match) { console.log('ERROR: Could not find encoded data'); process.exit(1); }

// Decode
const decoded = JSON.parse(Buffer.from(match[1], 'base64').toString('utf-8'));

// Count
let total = 0;
const byCategory = {};
for (const [key, stages] of Object.entries(decoded)) {
  const cat = key.split('::')[0];
  if (!byCategory[cat]) byCategory[cat] = 0;
  for (const cmds of Object.values(stages)) {
    total += cmds.length;
    byCategory[cat] += cmds.length;
  }
}

console.log('Decoded successfully!');
console.log('Total commands:', total);
console.log('Categories:', byCategory);

// Check if active-directory commands exist
const adKey = Object.keys(decoded).find(k => k.includes('active-directory'));
if (adKey) {
  const adStages = decoded[adKey];
  let adTotal = 0;
  for (const [stage, cmds] of Object.entries(adStages)) {
    adTotal += cmds.length;
    console.log('AD ' + stage + ':', cmds.length, '- sample:', cmds[0].n);
  }
  console.log('AD total:', adTotal);
} else {
  console.log('NO AD commands found!');
}

// Check SMB
const smbKey = Object.keys(decoded).find(k => k.includes('pentesting-smb'));
if (smbKey) {
  let smbTotal = 0;
  for (const cmds of Object.values(decoded[smbKey])) smbTotal += cmds.length;
  console.log('SMB total:', smbTotal);
}

// Check SQL injection
const sqliKey = Object.keys(decoded).find(k => k.includes('sql-injection'));
if (sqliKey) {
  let sqliTotal = 0;
  for (const cmds of Object.values(decoded[sqliKey])) sqliTotal += cmds.length;
  console.log('SQLi total:', sqliTotal);
}
