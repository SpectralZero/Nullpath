// ============================================================
// NullPath Ontology Schema
// Entity type definitions, relationship types, and enums
// ============================================================

export const EntityType = {
  TECHNOLOGY: 'technology',
  FINDING: 'finding',
  PATTERN: 'pattern',
  CHECK_CLASS: 'checkClass',
  TOOL_FAMILY: 'toolFamily',
  COMMAND_TEMPLATE: 'commandTemplate',
  SOURCE: 'source',
  PLATFORM: 'platform',
  MISCONFIGURATION: 'misconfiguration',
  MANAGEMENT_SURFACE: 'managementSurface',
  PROTOCOL: 'protocol',
  PRODUCT_FAMILY: 'productFamily',
  // ── Master Plan Additions ──
  TOOL: 'tool',               // Individual tool documentation (65 tools)
  DOMAIN: 'domain',           // Attack domain (AD, PrivEsc, Cloud, etc.)
  PORT_ENTRY: 'portEntry',    // Port Encyclopedia entry
  METHODOLOGY: 'methodology', // HTB Mastery Framework section
  PAYLOAD: 'payload',         // Payload library entry
};

export const RelationshipType = {
  HAS_FINDING: 'has_finding',
  HAS_MISCONFIGURATION: 'has_misconfiguration',
  BELONGS_TO_PLATFORM: 'belongs_to_platform',
  USES_PROTOCOL: 'uses_protocol',
  HAS_MANAGEMENT_SURFACE: 'has_management_surface',
  RELATED_TO: 'related_to',
  BELONGS_TO_PRODUCT_FAMILY: 'belongs_to_product_family',
  SUGGESTS_CHECK: 'suggests_check',
  VALIDATED_BY_TOOL: 'validated_by_tool',
  USES_TOOL_FAMILY: 'uses_tool_family',
  HAS_COMMAND_TEMPLATE: 'has_command_template',
  SUPPORTS: 'supports',
  AFFECTS: 'affects',
  SUGGESTS_TECHNOLOGY: 'suggests_technology',
  INDICATES_FINDING: 'indicates_finding',
  CHAINS_WITH: 'chains_with',
  APPEARS_IN: 'appears_in',
  // ── Master Plan Additions ──
  USES_TOOL: 'uses_tool',           // Domain/Technology → Tool
  BELONGS_TO_DOMAIN: 'belongs_to_domain', // Technology → Domain
  RUNS_ON_PORT: 'runs_on_port',     // Technology → Port
  LEADS_TO: 'leads_to',             // Technique → next technique
  MITIGATED_BY: 'mitigated_by',     // Finding → mitigation (blue team)
};

export const TrustTier = {
  TIER_1: 'tier-1',
  TIER_2: 'tier-2',
  TIER_3: 'tier-3',
};

export const Severity = {
  CRITICAL: 'critical',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
  INFO: 'informational',
};

export const ToolStage = {
  FINGERPRINTING: 'fingerprinting',
  DISCOVERY: 'discovery',
  ENUMERATION: 'enumeration',
  VALIDATION: 'validation',
  ANALYSIS: 'analysis',
  PROTOCOL_INTERACTION: 'protocol-interaction',
  CONTENT_DISCOVERY: 'content-discovery',
  TRAFFIC_INSPECTION: 'traffic-inspection',
  CLOUD_INSPECTION: 'cloud-inspection',
  IDENTITY_REVIEW: 'identity-review',
  CONFIGURATION_REVIEW: 'configuration-review',
  EXPLOITATION_FRAMEWORK: 'exploitation-framework',
  POST_EXPLOITATION: 'post-exploitation',
};

export const Category = {
  WEB_SERVER: 'web-server',
  APP_SERVER: 'app-server',
  WEB_APP: 'web-application',
  DATABASE: 'database',
  IDENTITY: 'identity',
  NETWORK_SERVICE: 'network-service',
  FILE_SHARING: 'file-sharing',
  REMOTE_ACCESS: 'remote-access',
  MAIL_SERVER: 'mail-server',
  MONITORING: 'monitoring',
  CI_CD: 'ci-cd',
  CONTAINER: 'container',
  CLOUD: 'cloud',
  FRAMEWORK: 'framework',
  OS_SERVICE: 'os-service',
  MESSAGE_QUEUE: 'message-queue',
  CACHE: 'cache',
  UNKNOWN: 'unknown',
};

export const PlatformId = {
  LINUX: 'linux',
  WINDOWS: 'windows',
  WEB: 'web',
  CLOUD: 'cloud',
  CONTAINER: 'container',
  NETWORK: 'network-device',
};

// ── Tool Categories (for the 65-tool documentation system) ──
export const ToolCategory = {
  WEB_ENUM: 'web-enumeration',
  WEB_EXPLOIT: 'web-exploitation',
  NETWORK_RECON: 'network-recon',
  SMB_WINDOWS: 'smb-windows-remote',
  ACTIVE_DIRECTORY: 'active-directory',
  POST_EXPLOIT: 'post-exploitation',
  PASSWORD: 'password-attacks',
  EXPLOIT_FRAMEWORK: 'exploitation-frameworks',
  BINARY_REVERSE: 'binary-reversing',
  TUNNEL_PIVOT: 'tunneling-pivoting',
};

export const ToolCategoryMeta = {
  [ToolCategory.WEB_ENUM]:        { label: 'Web Enumeration & Fuzzing',  icon: '🔍', color: 'var(--accent-cyan)' },
  [ToolCategory.WEB_EXPLOIT]:     { label: 'Web Exploitation',           icon: '💉', color: 'var(--accent-rose)' },
  [ToolCategory.NETWORK_RECON]:   { label: 'Network & Recon',            icon: '📡', color: 'var(--accent-blue)' },
  [ToolCategory.SMB_WINDOWS]:     { label: 'SMB / Windows Remote',       icon: '🪟', color: 'var(--accent-violet)' },
  [ToolCategory.ACTIVE_DIRECTORY]:{ label: 'Active Directory',            icon: '🏰', color: 'var(--accent-amber)' },
  [ToolCategory.POST_EXPLOIT]:    { label: 'Post-Exploitation / PrivEsc',icon: '🪜', color: 'var(--accent-orange)' },
  [ToolCategory.PASSWORD]:        { label: 'Password Attacks',            icon: '🔑', color: 'var(--accent-emerald)' },
  [ToolCategory.EXPLOIT_FRAMEWORK]:{ label: 'Exploitation Frameworks',   icon: '💥', color: 'var(--accent-rose)' },
  [ToolCategory.BINARY_REVERSE]:  { label: 'Binary / Reversing',          icon: '🔬', color: 'var(--accent-violet)' },
  [ToolCategory.TUNNEL_PIVOT]:    { label: 'Tunneling & Pivoting',        icon: '🚇', color: 'var(--accent-blue)' },
};

// ── Attack Domain Categories (12 expansion domains) ──
export const DomainId = {
  ACTIVE_DIRECTORY: 'active-directory-domain',
  LINUX_PRIVESC: 'linux-privesc',
  WINDOWS_PRIVESC: 'windows-privesc',
  CLOUD: 'cloud-attacks',
  BINARY_EXPLOITATION: 'binary-exploitation',
  CRYPTOGRAPHY: 'cryptography',
  TUNNELING: 'tunneling-pivoting',
  CONTAINER_ESCAPE: 'container-escape',
  REVERSING: 'reversing',
  FORENSICS: 'forensics',
  OSINT: 'osint',
  MALWARE_DEV: 'malware-dev',
};

export const DomainMeta = {
  [DomainId.ACTIVE_DIRECTORY]: { label: 'Active Directory',          icon: '🏰', color: 'var(--accent-amber)' },
  [DomainId.LINUX_PRIVESC]:    { label: 'Linux PrivEsc',             icon: '🐧', color: 'var(--accent-emerald)' },
  [DomainId.WINDOWS_PRIVESC]:  { label: 'Windows PrivEsc',           icon: '🪟', color: 'var(--accent-blue)' },
  [DomainId.CLOUD]:            { label: 'Cloud Attacks',              icon: '☁️', color: 'var(--accent-cyan)' },
  [DomainId.BINARY_EXPLOITATION]: { label: 'Binary Exploitation',    icon: '💣', color: 'var(--accent-rose)' },
  [DomainId.CRYPTOGRAPHY]:     { label: 'Cryptography',               icon: '🔐', color: 'var(--accent-violet)' },
  [DomainId.TUNNELING]:        { label: 'Tunneling & Pivoting',       icon: '🚇', color: 'var(--accent-orange)' },
  [DomainId.CONTAINER_ESCAPE]: { label: 'Container Escape',           icon: '📦', color: 'var(--accent-cyan)' },
  [DomainId.REVERSING]:        { label: 'Reversing',                   icon: '🔬', color: 'var(--accent-violet)' },
  [DomainId.FORENSICS]:        { label: 'Forensics & DFIR',           icon: '🔎', color: 'var(--accent-emerald)' },
  [DomainId.OSINT]:            { label: 'OSINT',                       icon: '🌍', color: 'var(--accent-blue)' },
  [DomainId.MALWARE_DEV]:      { label: 'Malware Dev / AV Evasion',   icon: '🦠', color: 'var(--accent-rose)' },
};

// ── Context Tags (Pillar 5: Know When to Use What) ──
export const AttackPhase = {
  RECON: 'recon',
  FOOTHOLD: 'foothold',
  PRIVESC: 'privesc',
  LATERAL: 'lateral-movement',
  EXFIL: 'exfiltration',
  PERSISTENCE: 'persistence',
};

export const Difficulty = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
};

export const HTBFrequency = {
  COMMON: 'common',
  OCCASIONAL: 'occasional',
  RARE: 'rare',
};

// ── Tool Priority Tiers ──
// Tier 1 gets deepest content first; Tier 2 gets solid but lighter treatment
export const ToolTier = {
  TIER_1: 'tier-1', // nmap, curl, ffuf, bloodhound, linpeas, hashcat, chisel, impacket-*
  TIER_2: 'tier-2', // everything else
};

export const CategoryMeta = {
  [Category.WEB_SERVER]: { label: 'Web Server', icon: '🌐', color: 'var(--accent-cyan)' },
  [Category.APP_SERVER]: { label: 'App Server', icon: '⚙️', color: 'var(--accent-blue)' },
  [Category.WEB_APP]: { label: 'Web Application', icon: '📱', color: 'var(--accent-violet)' },
  [Category.DATABASE]: { label: 'Database', icon: '🗄️', color: 'var(--accent-emerald)' },
  [Category.IDENTITY]: { label: 'Identity & Auth', icon: '🔐', color: 'var(--accent-amber)' },
  [Category.NETWORK_SERVICE]: { label: 'Network Service', icon: '📡', color: 'var(--accent-orange)' },
  [Category.FILE_SHARING]: { label: 'File Sharing', icon: '📁', color: 'var(--accent-blue)' },
  [Category.REMOTE_ACCESS]: { label: 'Remote Access', icon: '🖥️', color: 'var(--accent-violet)' },
  [Category.MAIL_SERVER]: { label: 'Mail Server', icon: '📧', color: 'var(--accent-rose)' },
  [Category.MONITORING]: { label: 'Monitoring', icon: '📊', color: 'var(--accent-emerald)' },
  [Category.CI_CD]: { label: 'CI/CD', icon: '🔄', color: 'var(--accent-cyan)' },
  [Category.OS_SERVICE]: { label: 'OS Service', icon: '🐧', color: 'var(--accent-amber)' },
  [Category.CACHE]: { label: 'Cache/KV Store', icon: '⚡', color: 'var(--accent-rose)' },
  [Category.CONTAINER]: { label: 'Container', icon: '📦', color: 'var(--accent-cyan)' },
  [Category.CLOUD]: { label: 'Cloud', icon: '☁️', color: 'var(--accent-blue)' },
  [Category.FRAMEWORK]: { label: 'Framework', icon: '🧩', color: 'var(--accent-violet)' },
  [Category.MESSAGE_QUEUE]: { label: 'Message Queue', icon: '📬', color: 'var(--accent-orange)' },
  [Category.UNKNOWN]: { label: 'Unknown', icon: '❓', color: 'var(--text-muted)' },
};

export const SeverityMeta = {
  [Severity.CRITICAL]: { label: 'Critical', cssClass: 'np-badge--severity-critical', weight: 5 },
  [Severity.HIGH]: { label: 'High', cssClass: 'np-badge--severity-high', weight: 4 },
  [Severity.MEDIUM]: { label: 'Medium', cssClass: 'np-badge--severity-medium', weight: 3 },
  [Severity.LOW]: { label: 'Low', cssClass: 'np-badge--severity-low', weight: 2 },
  [Severity.INFO]: { label: 'Info', cssClass: 'np-badge--severity-info', weight: 1 },
};

export const TierMeta = {
  [TrustTier.TIER_1]: { label: 'Authoritative', cssClass: 'np-badge--tier-1', weight: 1.0 },
  [TrustTier.TIER_2]: { label: 'Community', cssClass: 'np-badge--tier-2', weight: 0.7 },
  [TrustTier.TIER_3]: { label: 'Supplemental', cssClass: 'np-badge--tier-3', weight: 0.4 },
};

export const StageMeta = {
  [ToolStage.FINGERPRINTING]: { label: 'Fingerprinting', color: 'var(--stage-fingerprinting)' },
  [ToolStage.DISCOVERY]: { label: 'Discovery', color: 'var(--stage-discovery)' },
  [ToolStage.ENUMERATION]: { label: 'Enumeration', color: 'var(--stage-enumeration)' },
  [ToolStage.VALIDATION]: { label: 'Validation', color: 'var(--stage-validation)' },
  [ToolStage.ANALYSIS]: { label: 'Analysis', color: 'var(--stage-analysis)' },
  [ToolStage.PROTOCOL_INTERACTION]: { label: 'Protocol Interaction', color: 'var(--stage-protocol)' },
  [ToolStage.CONTENT_DISCOVERY]: { label: 'Content Discovery', color: 'var(--stage-content)' },
  [ToolStage.TRAFFIC_INSPECTION]: { label: 'Traffic Inspection', color: 'var(--stage-traffic)' },
  [ToolStage.CLOUD_INSPECTION]: { label: 'Cloud Inspection', color: 'var(--stage-cloud)' },
  [ToolStage.IDENTITY_REVIEW]: { label: 'Identity Review', color: 'var(--stage-identity)' },
  [ToolStage.CONFIGURATION_REVIEW]: { label: 'Configuration Review', color: 'var(--stage-config)' },
  [ToolStage.EXPLOITATION_FRAMEWORK]: { label: 'Exploitation Framework', color: 'var(--stage-exploit)' },
  [ToolStage.POST_EXPLOITATION]: { label: 'Post-Exploitation', color: 'var(--stage-post)' },
};
