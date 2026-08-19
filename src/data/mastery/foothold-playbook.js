// ============================================================
// NullPath Mastery Framework — Foothold Playbook
// ============================================================

export default {
  id: 'foothold-playbook',
  name: 'Foothold Playbook',
  icon: '🪝',
  status: 'active',
  description: '25 foothold patterns that cover 90% of HTB machines.',

  sections: [
    {
      title: 'Web Footholds (Top 10)',
      content: `1. **File Upload Bypass** → Webshell (.php, .aspx, .jsp)
2. **SQL Injection** → sqlmap --os-shell or credential dump
3. **Command Injection** → ; id, | id, \`id\`, $(id)
4. **LFI/RFI** → Read /etc/passwd, include reverse shell
5. **SSTI** → Template injection → RCE (Jinja2, Twig, Freemarker)
6. **Deserialization** → Java (ysoserial), PHP, Python pickle
7. **XXE** → XML External Entity → file read or SSRF
8. **SSRF** → Access internal services, cloud metadata
9. **Known CVE** → searchsploit version, check for public exploit
10. **Default/Weak Credentials** → admin:admin, CMS defaults`,
    },
    {
      title: 'Network Footholds',
      content: `11. **Anonymous FTP** → Download files, upload webshell to web root
12. **SMB Null Session** → Access shares, find credentials
13. **SNMP Default Community** → Process list reveals creds in command lines
14. **NFS Misconfiguration** → Mount share, plant SSH key
15. **SMTP User Enumeration** → VRFY/EXPN users, then spray passwords
16. **DNS Zone Transfer** → Reveal internal hostnames`,
    },
    {
      title: 'Active Directory Footholds',
      content: `17. **AS-REP Roasting** → GetNPUsers with username list (no creds needed)
18. **Kerberoasting** → GetUserSPNs with any domain user
19. **Password Spray** → kerbrute with seasonal password (Company2024!)
20. **LDAP Anonymous Bind** → ldapsearch for user descriptions with passwords
21. **Responder/NTLM Relay** → Capture NTLMv2, relay to SMB`,
    },
    {
      title: 'Service-Specific Footholds',
      content: `22. **Tomcat Manager** → Default creds → WAR deploy → Shell
23. **Jenkins Script Console** → Groovy → Runtime.exec()
24. **Redis Unauthenticated** → Write SSH key or webshell
25. **Elasticsearch Unauthenticated** → Dump indices for credentials`,
    },
  ],

  keyTakeaways: [
    'Web footholds are 60%+ of all HTB machines',
    'Always try default credentials before complex attacks',
    'Known CVEs (searchsploit) before manual exploitation',
    'Service misconfigurations are free footholds',
    'AD footholds often require zero or minimal credentials',
  ],
};
