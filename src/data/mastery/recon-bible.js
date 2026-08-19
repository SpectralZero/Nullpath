// ============================================================
// NullPath Mastery Framework — Recon Bible
// ============================================================

export default {
  id: 'recon-bible',
  name: 'Recon Bible',
  icon: '📖',
  status: 'active',
  description: 'The definitive enumeration methodology — never miss a service again.',

  sections: [
    {
      title: 'Phase 1: Port Discovery',
      content: `**Goal: Find every open port.**

\`\`\`bash
# Fast full scan
rustscan -a target -- -sC -sV
# OR
nmap -p- --min-rate 5000 -T4 target -oN allports.txt

# UDP top 20 (don't skip this!)
nmap -sU --top-ports 20 target -oN udp.txt
\`\`\`

**Key UDP ports to never skip:** 53 (DNS), 69 (TFTP), 161 (SNMP), 500 (IKE)`,
    },
    {
      title: 'Phase 2: Service Enumeration',
      content: `**Goal: Deep-dive each service.** For every port, follow the service-specific checklist:

| Port | First Commands |
|------|---------------|
| 21 (FTP) | Anonymous login, version exploit |
| 22 (SSH) | Version, key auth, user enum (rare) |
| 25 (SMTP) | VRFY users, open relay |
| 53 (DNS) | Zone transfer, subdomain brute |
| 80/443 (HTTP) | whatweb, gobuster, nikto, source code |
| 88 (Kerberos) | AS-REP roast, user enum |
| 111 (NFS) | showmount, mount shares |
| 135 (RPC) | rpcclient null session |
| 139/445 (SMB) | smbmap, smbclient, enum4linux-ng |
| 161 (SNMP) | snmpwalk with "public" |
| 389/636 (LDAP) | ldapsearch, anonymous bind |
| 1433 (MSSQL) | Default sa, xp_cmdshell |
| 3306 (MySQL) | Default root, UDF |
| 3389 (RDP) | NLA check, BlueKeep |
| 5432 (PostgreSQL) | Default postgres, COPY TO |
| 5985 (WinRM) | evil-winrm with creds |`,
    },
    {
      title: 'Phase 3: Web Enumeration Depth',
      content: `Web services require the deepest enumeration:

1. **Technology fingerprint:** whatweb, Wappalyzer
2. **Directory/file discovery:** gobuster/ffuf with raft-medium + extensions
3. **Virtual host discovery:** ffuf -H "Host: FUZZ.target.htb"
4. **Source code review:** View source, JavaScript files, comments
5. **Parameter discovery:** Arjun, Burp Intruder
6. **CMS-specific:** wpscan (WordPress), droopescan (Drupal), joomscan (Joomla)
7. **API endpoints:** Check /api, /swagger, /graphql, /.well-known
8. **WAF detection:** wafw00f before attacking`,
    },
    {
      title: 'Phase 4: Credential Hunting',
      content: `**Every service is a potential credential source:**

- Web: Login pages, config files, source code comments, /robots.txt, .git exposure
- SMB: Readable shares (look for config files, scripts, documents)
- LDAP: User descriptions (admins put passwords in descriptions!)
- SNMP: Process list may show credentials in command lines
- NFS: SSH keys, bash_history, config files
- Database: Default credentials, user tables`,
    },
  ],

  keyTakeaways: [
    'Scan ALL ports (TCP + top UDP)',
    'Follow service-specific checklists for each port',
    'Web gets the deepest enumeration — always',
    'Every service is a potential credential source',
    'New credentials = restart enumeration everywhere',
  ],
};
