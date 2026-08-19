// ============================================================
// NullPath Platforms
// ============================================================

export const platforms = [
  { id: 'linux', name: 'Linux / Unix', description: 'Linux distributions, BSD variants, and Unix-based operating systems.', icon: '🐧' },
  { id: 'windows', name: 'Windows', description: 'Microsoft Windows Server and Desktop operating systems, Active Directory environments.', icon: '🪟' },
  { id: 'web', name: 'Web', description: 'Web applications, APIs, and HTTP/HTTPS services regardless of underlying OS.', icon: '🌐' },
  { id: 'cloud', name: 'Cloud', description: 'Cloud service providers: AWS, Azure, GCP. IaaS, PaaS, and SaaS configurations.', icon: '☁️' },
  { id: 'container', name: 'Container', description: 'Docker, Kubernetes, and container orchestration platforms.', icon: '📦' },
  { id: 'network-device', name: 'Network Device', description: 'Routers, switches, firewalls, load balancers, and other network infrastructure.', icon: '📡' },
];

export function getPlatformById(id) {
  return platforms.find(p => p.id === id);
}
