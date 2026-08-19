// ============================================================
// NullPath Mastery — Knowledge Gap Tracker
// ============================================================
export default {
  id: 'knowledge-gaps', name: 'Knowledge Gap Tracker', icon: '📊', status: 'active',
  description: 'Self-assessment: what you know vs. what the exam expects.',
  sections: [
    { title: 'OSCP Domain Coverage', content: `Rate yourself 1-5 in each area:\n\n| Domain | Weight | Your Score |\n|--------|--------|------------|\n| Web Application Attacks | 30% | __ / 5 |\n| Active Directory | 25% | __ / 5 |\n| Linux Privilege Escalation | 15% | __ / 5 |\n| Windows Privilege Escalation | 15% | __ / 5 |\n| Network Enumeration | 10% | __ / 5 |\n| Tunneling & Pivoting | 5% | __ / 5 |\n\n**Focus on your lowest scores in the highest-weight domains.**` },
    { title: 'Skill Checklist: Web', content: `- [ ] SQL Injection (manual + sqlmap)\n- [ ] File Upload Bypass (all extension tricks)\n- [ ] Command Injection (all bypass techniques)\n- [ ] LFI/RFI (wrappers, log poisoning)\n- [ ] SSTI (identify + exploit)\n- [ ] XSS (reflected, stored, DOM)\n- [ ] SSRF (internal network, cloud metadata)\n- [ ] Deserialization (Java, PHP, Python)\n- [ ] JWT attacks (alg:none, key confusion)\n- [ ] Directory traversal` },
    { title: 'Skill Checklist: Active Directory', content: `- [ ] BloodHound collection + analysis\n- [ ] Kerberoasting (Impacket + Rubeus)\n- [ ] AS-REP Roasting\n- [ ] Password spraying\n- [ ] DCSync attack\n- [ ] Golden Ticket creation\n- [ ] ACL abuse (GenericAll, WriteDACL)\n- [ ] Constrained delegation abuse\n- [ ] Pass-the-hash / Pass-the-ticket\n- [ ] NTLM relay` },
    { title: 'Skill Checklist: Privilege Escalation', content: `**Linux:**\n- [ ] sudo -l exploitation + GTFOBins\n- [ ] SUID binary exploitation\n- [ ] Cron job exploitation\n- [ ] Capability abuse\n- [ ] PATH hijacking\n- [ ] Kernel exploits (DirtyPipe, DirtyCow)\n\n**Windows:**\n- [ ] Potato attacks (SeImpersonatePrivilege)\n- [ ] Service misconfiguration exploitation\n- [ ] Unquoted service paths\n- [ ] AlwaysInstallElevated\n- [ ] Stored credentials\n- [ ] DLL hijacking` },
    { title: 'How to Use This Tracker', content: `1. **Weekly assessment:** Rate yourself honestly every Sunday\n2. **Track progress:** Each box you complete should improve at least one area\n3. **Target weakness:** Pick your lowest-scored, highest-weight domain and do 3 boxes focusing on it\n4. **Practice deliberately:** Don't just solve boxes — understand WHY each step works\n5. **Build muscle memory:** Repeat the same attack chain until you can do it without notes` },
  ],
  keyTakeaways: ['Assess honestly — lying to yourself wastes time', 'Focus on high-weight + low-skill domains first', 'Practice deliberately, not just "doing boxes"', 'Review weekly — track improvement over time'],
};
