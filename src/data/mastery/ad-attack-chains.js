// ============================================================
// NullPath Mastery — AD Attack Chains
// ============================================================
export default {
  id: 'ad-attack-chains', name: 'AD Attack Chains', icon: '⛓️', status: 'active',
  description: 'From user to DA: the 8 most common paths.',
  sections: [
    { title: 'Chain 1: Kerberoast → Crack → Admin', content: `1. Any domain user\n2. GetUserSPNs → Request TGS hashes\n3. Hashcat -m 13100 → Crack service account password\n4. Service account often has admin rights → psexec/wmiexec\n\n**Frequency: Very Common**` },
    { title: 'Chain 2: AS-REP Roast → Crack → Kerberoast', content: `1. No credentials (just username list)\n2. GetNPUsers → Get AS-REP hashes\n3. Hashcat -m 18200 → Crack password\n4. Now you have a domain user → Chain 1 (Kerberoast)\n\n**Frequency: Common**` },
    { title: 'Chain 3: BloodHound ACL Abuse', content: `1. Domain user → Run BloodHound collector\n2. Find ACL path: User → GenericAll/WriteDACL → Target\n3. Abuse ACL: Force password change, add to group, etc.\n4. Escalate through ACL chain to Domain Admins\n\n**Frequency: Common (especially Medium/Hard boxes)**` },
    { title: 'Chain 4: Responder → NTLMv2 → Relay/Crack', content: `1. Run Responder on internal network\n2. Capture NTLMv2 hash from LLMNR/NBT-NS poisoning\n3. Crack with hashcat -m 5600 OR relay with ntlmrelayx\n4. Relayed auth → command execution on target\n\n**Frequency: Common in real environments**` },
    { title: 'Chain 5: Constrained Delegation Abuse', content: `1. Find accounts with constrained delegation (BloodHound)\n2. Request TGT for delegated account\n3. S4U2self + S4U2proxy → Impersonate any user\n4. Access target service as Domain Admin\n\n**Frequency: Occasional (Hard boxes)**` },
    { title: 'Chain 6: DCSync → Golden Ticket', content: `1. Compromise account with replication rights (Domain Admin or equivalent)\n2. secretsdump → DCSync → Get krbtgt hash\n3. Create Golden Ticket → Persistent domain access\n4. Access any resource as any user, indefinitely\n\n**Frequency: Common (endgame step)**` },
    { title: 'Chain 7: Password in Description / GPP', content: `1. ldapsearch → Check user description fields\n2. OR: Find Groups.xml → GPP password (cpassword)\n3. Decrypt GPP password → Access service accounts\n4. Service account → further access\n\n**Frequency: Common (Easy/Medium boxes)**` },
    { title: 'Chain 8: PrintNightmare / ZeroLogon', content: `1. Identify vulnerable DC (unpatched)\n2. PrintNightmare → RCE as SYSTEM on DC\n3. OR ZeroLogon → Reset DC machine account password\n4. secretsdump → All domain hashes\n\n**Frequency: Rare on HTB (common in real pentests)**` },
  ],
  keyTakeaways: ['Kerberoast is the most common AD attack path', 'BloodHound reveals non-obvious ACL paths', 'DCSync + Golden Ticket = game over', 'Password in LDAP description = easy win'],
};
