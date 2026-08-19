// ============================================================
// NullPath Domain Registry
// Lazy-loads domain modules on demand
// ============================================================

import { DomainId, DomainMeta } from '../schema.js';

// ── Master Domain Index ──
export const domainIndex = [
  { id: DomainId.ACTIVE_DIRECTORY, name: 'Active Directory',       techniques: 12, status: 'active' },
  { id: DomainId.LINUX_PRIVESC,    name: 'Linux PrivEsc',          techniques: 10, status: 'active' },
  { id: DomainId.WINDOWS_PRIVESC,  name: 'Windows PrivEsc',        techniques: 10, status: 'active' },
  { id: DomainId.CLOUD,            name: 'Cloud Attacks',           techniques: 4,  status: 'active' },
  { id: DomainId.BINARY_EXPLOITATION, name: 'Binary Exploitation', techniques: 4,  status: 'active' },
  { id: DomainId.CRYPTOGRAPHY,     name: 'Cryptography',            techniques: 4,  status: 'active' },
  { id: DomainId.TUNNELING,        name: 'Tunneling & Pivoting',    techniques: 5,  status: 'active' },
  { id: DomainId.CONTAINER_ESCAPE, name: 'Container Escape',        techniques: 4,  status: 'active' },
  { id: DomainId.REVERSING,        name: 'Reversing',                techniques: 4,  status: 'active' },
  { id: DomainId.FORENSICS,        name: 'Forensics & DFIR',        techniques: 4,  status: 'active' },
  { id: DomainId.OSINT,            name: 'OSINT',                    techniques: 4,  status: 'active' },
  { id: DomainId.MALWARE_DEV,      name: 'Malware Dev / AV Evasion',techniques: 4,  status: 'active' },
];

// ── Lazy-load cache ──
const _domainCache = new Map();

/**
 * Get full domain data by ID (lazy-loaded)
 */
export async function getDomainData(domainId) {
  if (_domainCache.has(domainId)) return _domainCache.get(domainId);

  // Map domain IDs to file names
  const fileMap = {
    [DomainId.ACTIVE_DIRECTORY]: 'active-directory',
    [DomainId.LINUX_PRIVESC]: 'linux-privesc',
    [DomainId.WINDOWS_PRIVESC]: 'windows-privesc',
    [DomainId.CLOUD]: 'cloud',
    [DomainId.BINARY_EXPLOITATION]: 'binary-exploitation',
    [DomainId.CRYPTOGRAPHY]: 'cryptography',
    [DomainId.TUNNELING]: 'tunneling',
    [DomainId.CONTAINER_ESCAPE]: 'container-escape',
    [DomainId.REVERSING]: 'reversing',
    [DomainId.FORENSICS]: 'forensics',
    [DomainId.OSINT]: 'osint',
    [DomainId.MALWARE_DEV]: 'malware-dev',
  };

  const fileName = fileMap[domainId];
  if (!fileName) return null;

  try {
    const module = await import(/* @vite-ignore */ `./${fileName}.js`);
    const data = module.default || module.domainData;
    _domainCache.set(domainId, data);
    return data;
  } catch (e) {
    console.warn(`[NullPath] Domain module not found: ${domainId}`, e);
    return null;
  }
}

/**
 * Get domain index entry (metadata only, sync)
 */
export function getDomainMeta(domainId) {
  const entry = domainIndex.find(d => d.id === domainId);
  if (!entry) return null;
  return { ...entry, ...(DomainMeta[domainId] || {}) };
}

/**
 * Get all active domains
 */
export function getActiveDomains() {
  return domainIndex.filter(d => d.status === 'active').map(d => ({
    ...d,
    ...(DomainMeta[d.id] || {}),
  }));
}

/**
 * Get all domains with metadata
 */
export function getAllDomains() {
  return domainIndex.map(d => ({
    ...d,
    ...(DomainMeta[d.id] || {}),
  }));
}
