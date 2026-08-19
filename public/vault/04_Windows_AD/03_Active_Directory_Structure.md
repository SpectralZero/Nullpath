---
tags: [active-directory, ad-ds, windows, kerberos, ldap, fsmo, trust, gpo, security]
difficulty: Beginner-to-Expert
module: 04_Windows_AD
version: 3.0
last_updated: 2026-04-12
---

# Active Directory from 0 to Hero

## 0. How to use this chapter

- This chapter starts at beginner level and climbs to enterprise-level design and defense.
- Read section by section the first time.
- Repeat labs in a test domain to build muscle memory.
- Commands are mostly PowerShell plus native Windows utilities.
- Copy commands exactly first, then modify one variable at a time.
- If a command fails, use the troubleshooting playbook near the end.

---

## 1. Why Active Directory matters

Active Directory Domain Services (AD DS) is the identity and policy core of many enterprise networks.

If you can authenticate users, issue tickets, resolve group memberships, and apply policy at scale, you can run a large organization.

If an attacker can control AD, they can usually control everything that trusts AD.

### 1.1 What AD does

- Stores identity objects: users, groups, computers, service accounts.
- Stores authorization context: group memberships, ACLs, delegation rights.
- Supports authentication protocols: Kerberos, NTLM, LDAP bind.
- Distributes policy and settings through Group Policy.
- Replicates identity data between Domain Controllers (DCs).

### 1.2 AD in one sentence

AD is a distributed database plus authentication and policy framework for Windows-centric enterprise identity.

### 1.3 Beginner mental model

- Think of AD as a phonebook plus rule engine.
- The phonebook is hierarchical and replicated.
- The rule engine is mostly ACLs and GPOs.
- Authentication chooses protocol paths based on environment and compatibility.

---

## 2. Core terms before architecture

### 2.1 Domain Controller (DC)

- A server running AD DS role.
- Holds a writable copy of domain partition (except RODC behavior).
- Authenticates users and computers.
- Enforces domain policy and serves LDAP and Kerberos.

### 2.2 Objects

- User
- Computer
- Group
- Organizational Unit (OU)
- Group Policy objects (stored in AD + SYSVOL)
- Contacts, printers, service connection points, and many others

### 2.3 Distinguished Name (DN)

- LDAP path of object.
- Example: `CN=Alice Smith,OU=Users,OU=HQ,DC=corp,DC=local`

### 2.4 SID and RID

- SID uniquely identifies security principals.
- Domain SID is common prefix for all domain principals.
- RID is the tail value assigned by RID Master.

### 2.5 Security principals

- Users, computers, groups, and managed service accounts can have SIDs.
- ACLs reference SIDs, not friendly names.

---

## 3. AD logical structure

This is the namespace and administrative hierarchy.

### 3.1 Forest (top-level security boundary)

- A forest is one or more domains sharing schema, configuration, and global catalog.
- Forest is the true AD security boundary in many threat models.
- Enterprise Admins can affect all domains in the forest.

Key shared forest components:

- Schema partition
- Configuration partition
- Global Catalog partial attribute set

Design notes:

- Use one forest unless strong legal or isolation requirements demand more.
- Multiple forests increase trust and identity operations complexity.

### 3.2 Tree

- A tree is a contiguous DNS namespace inside a forest.
- Example: `corp.local` and `emea.corp.local` in one tree.
- Multiple trees can exist in one forest with transitive trust.

### 3.3 Domain

- Administrative and replication unit.
- Has its own domain partition and domain-specific policies.
- Contains users, computers, groups, and OUs for that domain.

Beginner pitfall:

- Domain is not equal to forest.
- Domain Admins in one domain are not automatically admins in every domain.

### 3.4 OU (Organizational Unit)

- OU is used for delegation and Group Policy targeting.
- OU can contain users, groups, computers, and child OUs.

Best practice:

- Design OUs around administration and policy needs.
- Do not mirror the org chart too tightly because org charts change often.

### 3.5 Containers (CN=Users, CN=Computers)

- Default containers are not OUs.
- GPOs cannot be linked directly to these default CN containers.
- Redirect defaults using:
  - `redirusr`
  - `redircmp`

### 3.6 Logical hierarchy example

```text
Forest: corp.local
  Tree: corp.local
    Domain: corp.local
      OU=Tier0
      OU=Servers
      OU=Workstations
      OU=Users
      CN=Users
      CN=Computers
```

---

## 4. AD physical structure

Logical structure describes namespace and admin boundaries.

Physical structure describes network topology and replication flow.

### 4.1 Sites

- A site is a set of well-connected IP subnets.
- Sites optimize logon traffic, DFS referrals, and replication.

Use cases:

- Branch office with slower WAN link.
- Data center region segmentation.

### 4.2 Subnets

- IP network ranges mapped to sites.
- Client picks nearest DC based on subnet-to-site mapping.

Common issue:

- Missing subnet mapping causes clients to choose remote DCs.

### 4.3 Site links

- Define replication paths and costs between sites.
- Lower cost is preferred.
- Schedules can restrict replication windows.

### 4.4 Intrasite vs intersite replication

- Intrasite: frequent, change notification driven, less compressed.
- Intersite: scheduled, usually compressed, bandwidth-aware.

### 4.5 Domain Controllers in physical design

- Place writable DCs near major user populations.
- Consider RODC for low-trust branch locations.
- Keep at least two DCs per critical domain if possible.

### 4.6 Global Catalog (GC)

- GC holds full objects for its domain and partial attributes for all forest domains.
- Needed for universal group membership and forest-wide searches.
- Many production environments run GC on most DCs.

### 4.7 Replication internals basics

- Multi-master replication for most AD changes.
- USN tracks local changes.
- Invocation ID identifies database instance.
- Up-to-dateness vectors prevent replay loops.

### 4.8 Physical design security implications

- Poor site-link design can delay password and group updates.
- Stale replication can cause inconsistent authorization.
- Attackers exploit lag for persistence and confusion.

---

## 5. Naming contexts and partitions

Naming contexts (NCs) are database partitions replicated to specific DC sets.

### 5.1 Domain naming context

- Contains domain objects: users, groups, computers, OUs, GPO links.
- Replicates to all DCs in the same domain.
- DN example: `DC=corp,DC=local`

### 5.2 Configuration naming context

- Forest-wide configuration data.
- Contains sites, services, partitions metadata.
- Replicates to all DCs in forest.
- DN example: `CN=Configuration,DC=corp,DC=local`

### 5.3 Schema naming context

- Class and attribute definitions.
- Replicates to all DCs in forest.
- Rarely changed in mature environments.
- DN example: `CN=Schema,CN=Configuration,DC=corp,DC=local`

### 5.4 Application partitions

- Optional partitions for app-specific replication scope.
- Common examples:
  - `DC=DomainDnsZones,DC=corp,DC=local`
  - `DC=ForestDnsZones,DC=corp,DC=local`

### 5.5 Why partitions matter in attack and defense

- DNS poisoning or misconfiguration often lives in DNS application partitions.
- Schema abuse can introduce stealthy persistence.
- Configuration partition tampering can impact replication and services forest-wide.

### 5.6 Quick query commands

```powershell
Get-ADRootDSE | Select-Object defaultNamingContext,configurationNamingContext,schemaNamingContext
Get-ADForest | Select-Object Domains,ForestMode,GlobalCatalogs
Get-ADDomain | Select-Object DistinguishedName,DomainMode,RIDMaster,PDCEmulator,InfrastructureMaster
```

---

## 6. Authentication and directory protocols in AD context

### 6.1 LDAP

- LDAP is the directory query and update protocol.
- Used by admins, apps, and attackers for object enumeration.
- Secure options:
  - LDAP over TLS (LDAPS 636)
  - LDAP signing
  - Channel binding

Key point:

- LDAP is not the same as Kerberos.
- LDAP answers "what objects and attributes exist".

### 6.2 Kerberos

- Default AD authentication protocol.
- Components:
  - KDC on DC
  - AS-REQ / AS-REP
  - TGS-REQ / TGS-REP
  - Service tickets
- Uses SPNs to map services to accounts.

Kerberos in AD structure:

- Ticket issuance depends on DC availability and replication consistency.
- SPN ownership ties service identity to directory objects.
- Group membership in PAC affects authorization decisions.

### 6.3 NTLM

- Legacy challenge-response auth still present for compatibility.
- Used when Kerberos fails or is unavailable.
- More susceptible to relay and downgrade attacks.

### 6.4 Protocol selection flow (simplified)

1. Client tries Kerberos if possible.
2. If SPN/path issues occur, fallback to NTLM may happen.
3. LDAP queries often occur in parallel for object and policy lookup.

### 6.5 Security posture by protocol

- Kerberos: strong default, but vulnerable to ticket abuse if keys are stolen.
- LDAP: strong when signed and TLS-protected; weak when anonymous/simple binds exist.
- NTLM: minimize usage; enforce protections and monitor.

### 6.6 Useful protocol commands

```cmd
klist
klist tickets
setspn -Q */*
nltest /dsgetdc:corp.local
```

```powershell
Get-WinEvent -LogName Security -MaxEvents 50 | Where-Object { $_.Id -in 4624,4768,4769,4776 }
Get-ADUser -LDAPFilter "(servicePrincipalName=*)" -Properties servicePrincipalName
```

---

## 7. FSMO roles with attack and defense implications

FSMO = Flexible Single Master Operations.

Certain operations are single-writer to avoid conflicts.

### 7.1 Forest-wide FSMO roles

#### 7.1.1 Schema Master

- Controls schema updates.
- Attack implication:
  - Malicious schema extension can support persistence or stealth.
- Defense:
  - Restrict schema admin usage.
  - Monitor schema changes and change windows.

#### 7.1.2 Domain Naming Master

- Controls adding/removing domains and application partitions.
- Attack implication:
  - Abuse can alter forest topology or trust assumptions.
- Defense:
  - Tight control over enterprise-level admins.

### 7.2 Domain-wide FSMO roles

#### 7.2.1 RID Master

- Allocates RID pools to DCs.
- Attack implication:
  - RID anomalies can signal cloning abuse or corruption scenarios.
- Defense:
  - Monitor RID pool events and duplicate SID anomalies.

#### 7.2.2 PDC Emulator

- Time authority source for domain.
- Handles password changes and account lockout coordination.
- Preferred target for legacy operations.
- Attack implication:
  - Time tampering can break Kerberos.
  - PDC compromise is high impact.
- Defense:
  - Harden, monitor, isolate admin access, secure NTP source.

#### 7.2.3 Infrastructure Master

- Updates cross-domain references (in multi-domain scenarios).
- Attack implication:
  - Stale membership references can hide access paths.
- Defense:
  - Validate role placement and GC strategy.

### 7.3 Enumerate FSMO roles

```powershell
Get-ADForest | Select-Object SchemaMaster,DomainNamingMaster
Get-ADDomain | Select-Object PDCEmulator,RIDMaster,InfrastructureMaster
netdom query fsmo
```

### 7.4 Role transfer and seizure notes

- Transfer: graceful move with current owner available.
- Seizure: emergency takeover when owner is permanently lost.
- Always validate replication health before and after role operations.

---

## 8. Trusts and SID filtering

Trusts define authentication path between domains/forests.

### 8.1 Trust types

- Parent-child trust (within forest, transitive).
- Tree-root trust (between trees in same forest, transitive).
- External trust (between domains in separate forests, non-transitive by default).
- Forest trust (between forest roots, transitive at forest level).
- Shortcut trust (optimize auth path inside forest).
- Realm trust (Kerberos realm interoperability).

### 8.2 Trust directions

- One-way incoming
- One-way outgoing
- Two-way

Remember:

- Trust direction indicates where authentication requests are accepted.

### 8.3 SID history and abuse context

- SIDHistory supports migrations.
- Attackers abuse injected SIDHistory to escalate across boundaries.

### 8.4 SID filtering

- Filters unsafe SID claims across trust boundaries.
- Critical against SIDHistory abuse in external/forest trust scenarios.

### 8.5 Selective authentication

- Additional control for cross-forest auth.
- Requires explicit "Allowed to Authenticate" on target resources.

### 8.6 Enumerate trust configuration

```powershell
Get-ADTrust -Filter * | Select-Object Name,Source,Target,Direction,TrustType,ForestTransitive,SelectiveAuthentication,SIDFilteringForestAware
nltest /domain_trusts
```

### 8.7 Trust attack and defense table

- Attack: forged claims across weak trust boundaries.
- Defense: enable SID filtering, selective auth, and monitor abnormal cross-forest TGS activity.
- Attack: over-permissive admin groups in trusted domain.
- Defense: least privilege, tier model, and privileged access workstations.

---

## 9. Group design and delegation model

### 9.1 Group scopes

- Global group (G): members from same domain, can be granted rights broadly.
- Domain local group (DL): assign permissions to resources in same domain.
- Universal group (U): forest-wide membership scope, replicated to GC.

### 9.2 AGDLP model

- A -> G -> DL -> P
- Accounts into Global groups.
- Global groups into Domain Local groups.
- Domain Local groups assigned Permissions.

### 9.3 AGUDLP model

- A -> G -> U -> DL -> P
- Useful in multi-domain environments.
- Universal groups simplify cross-domain role aggregation.

### 9.4 Design goals

- Keep direct ACE entries low.
- Keep resource permissions attached to role groups, not users.
- Use naming convention that encodes scope and purpose.

Example naming convention:

- `GG_HR_Payroll_Read`
- `DL_FS01_Payroll_RW`
- `UG_Global_HR_All`

### 9.5 Delegation of administration

- Delegate OU-specific tasks instead of giving broad admin rights.
- Typical delegated tasks:
  - Reset passwords
  - Join computers to domain
  - Manage group membership for specific OUs

### 9.6 Delegation risks

- WriteDACL/GenericAll on privileged objects can become domain compromise path.
- Control of GPO links can imply code execution path on many endpoints.

### 9.7 Delegation commands

```powershell
Get-Acl "AD:OU=Workstations,DC=corp,DC=local" | Format-List
dsacls "OU=Workstations,DC=corp,DC=local"
```

---

## 10. GPO linkage model and inheritance basics

### 10.1 GPO components

- Group Policy Container (GPC) in AD.
- Group Policy Template (GPT) in SYSVOL.

Both must stay in sync.

### 10.2 Link targets

- Site
- Domain
- OU

### 10.3 Inheritance order

Default processing order (LSDOU):

1. Local
2. Site
3. Domain
4. OU (parent to child)

Last applied wins for conflicting settings (with exceptions).

### 10.4 Enforced and Block Inheritance

- Enforced link resists block inheritance for that GPO.
- Block inheritance on OU blocks non-enforced parent GPOs.

### 10.5 Security filtering and WMI filtering

- Security filtering scopes who can apply GPO.
- WMI filter scopes based on endpoint properties.

### 10.6 GPO attack implications

- If attacker can edit a GPO linked to broad OU, they can run startup scripts or change local admin rights.
- SYSVOL permissions and GPO ACLs are high-value audit targets.

### 10.7 GPO defense basics

- Tiered ownership of GPO creation and linking.
- Use change control and version tracking.
- Alert on `gPLink` attribute changes and critical GPO modifications.

### 10.8 GPO commands

```powershell
Get-GPO -All | Select-Object DisplayName,Id,GpoStatus
Get-GPInheritance -Target "OU=Workstations,DC=corp,DC=local"
Get-GPOReport -All -ReportType Html -Path C:\Temp\AllGPOs.html
gpresult /h C:\Temp\gpresult.html
```

---

## 11. AD attack-surface mapping

This section teaches a method, not just a list.

### 11.1 Mapping phases

1. Asset and identity discovery.
2. Trust and boundary discovery.
3. Privilege path mapping.
4. Control plane attack path mapping.
5. Detection coverage validation.

### 11.2 Identity attack surface

- Privileged groups and nested groups.
- Service accounts with SPNs.
- Accounts with unconstrained or constrained delegation.
- Accounts with stale passwords or non-expiring passwords.

### 11.3 Endpoint and server attack surface

- Tier 0 systems: DCs, AD CS, ADFS, identity management servers.
- Lateral movement channels: SMB, WinRM, RDP, WMI, DCOM.

### 11.4 Directory ACL attack surface

- Objects with GenericAll, GenericWrite, WriteDACL, WriteOwner.
- GPO edit/link rights.
- OU-level delegated rights that can reach privileged users/computers.

### 11.5 Protocol-level attack surface

- NTLM enabled where Kerberos should be mandatory.
- LDAP unsigned binds.
- Weak SMB signing settings.

### 11.6 Replication and DC attack surface

- DCSync rights on non-DC principals.
- RODC password replication policy misconfigurations.
- Insecure backup and snapshot handling for DCs.

### 11.7 Trust boundary attack surface

- Forest trusts with weak filtering.
- External trusts without selective authentication.
- Overprivileged foreign security principals.

### 11.8 Data collection commands

```powershell
Get-ADDomainController -Filter * | Select-Object HostName,Site,IsGlobalCatalog,OperatingSystem
Get-ADGroupMember "Domain Admins" -Recursive | Select-Object Name,ObjectClass
Get-ADObject -LDAPFilter "(adminCount=1)" -Properties adminCount | Select-Object Name,ObjectClass
Get-ADUser -Filter {PasswordNeverExpires -eq $true} -Properties PasswordNeverExpires | Select-Object SamAccountName
```

```cmd
net group "Domain Admins" /domain
nltest /dclist:corp.local
repadmin /replsummary
```

---

## 12. Defense architecture for AD

### 12.1 Tiered administration model

- Tier 0: DCs, domain/enterprise admins, identity plane.
- Tier 1: server admin plane.
- Tier 2: workstation/user support plane.

Never manage Tier 0 from lower tier endpoints.

### 12.2 Privileged Access Workstations (PAW)

- Dedicated hardened workstations for admin tasks.
- Separate accounts for admin and daily use.

### 12.3 Identity hardening controls

- MFA for privileged access.
- Protected Users group where feasible.
- Authentication Policies/Silos for high-value accounts.
- Restrict NTLM and monitor fallback.

### 12.4 AD object and ACL hygiene

- Limit delegated permissions.
- Remove stale adminCount and privileged memberships.
- Protect admin accounts from accidental delegation.

### 12.5 DC hardening

- Patch quickly.
- No internet browsing.
- Restrict interactive logon.
- Enforce secure channel and signing policies.

### 12.6 Monitoring and detections

- Track event IDs for auth, directory changes, and policy updates.
- Correlate 4768/4769 with unusual service request patterns.
- Alert on replication rights changes and DCSync-like behavior.

### 12.7 Backup and recovery architecture

- System state backups for DCs.
- Offline backup protection and integrity checks.
- Forest recovery runbook tested quarterly.

---

## 13. Practical labs (hands-on, step by step)

Lab assumptions:

- Domain: `corp.local`
- DC: `DC01.corp.local`
- Admin shell: elevated PowerShell
- RSAT tools installed where needed

Use these labs in a lab environment, not production.

### Lab 1 - Discover forest, domain, and DC basics

Objective:

- Build baseline understanding of your AD topology.

Steps:

1. Open elevated PowerShell.
2. Import AD module.
3. Query forest metadata.
4. Query current domain metadata.
5. List all DCs.

Commands:

```powershell
Import-Module ActiveDirectory
Get-ADForest | Format-List Name,ForestMode,RootDomain,Domains,GlobalCatalogs
Get-ADDomain | Format-List DNSRoot,DomainMode,PDCEmulator,RIDMaster,InfrastructureMaster
Get-ADDomainController -Filter * | Select-Object HostName,IPv4Address,Site,IsGlobalCatalog | Sort-Object Site,HostName
```

Expected result:

- You can identify forest root, domain roles, and DC placement by site.

Defender note:

- Save this output as a baseline for drift detection.

### Lab 2 - Explore logical hierarchy and default containers

Objective:

- Identify OU design and risky default container usage.

Steps:

1. List top-level OUs.
2. Inspect CN=Users and CN=Computers.
3. Find recently created computers in default container.

Commands:

```powershell
Get-ADOrganizationalUnit -Filter * -SearchBase "DC=corp,DC=local" -SearchScope OneLevel | Select-Object Name,DistinguishedName
Get-ADObject -Identity "CN=Users,DC=corp,DC=local"
Get-ADObject -Identity "CN=Computers,DC=corp,DC=local"
Get-ADComputer -SearchBase "CN=Computers,DC=corp,DC=local" -LDAPFilter "(objectClass=computer)" -Properties whenCreated | Sort-Object whenCreated -Descending | Select-Object -First 20 Name,whenCreated
```

Expected result:

- You can see whether unmanaged workstation joins are landing in default CN container.

Defender note:

- Redirect to managed OU using `redircmp` and apply baseline GPO.

### Lab 3 - Map physical topology: sites and subnets

Objective:

- Validate site and subnet mapping correctness.

Steps:

1. Enumerate AD replication sites.
2. List subnet definitions.
3. Map DCs to sites.

Commands:

```powershell
Get-ADReplicationSite -Filter * | Select-Object Name
Get-ADReplicationSubnet -Filter * | Select-Object Name,Site
Get-ADDomainController -Filter * | Select-Object HostName,Site,IPv4Address
```

```cmd
nltest /dsgetsite
nltest /dclist:corp.local
```

Expected result:

- Client site and DC site mappings align with network design.

Trouble clue:

- If `nltest /dsgetsite` returns unexpected site, subnet mapping is likely missing or wrong.

### Lab 4 - Inspect naming contexts and application partitions

Objective:

- Understand what replicates where.

Steps:

1. Query RootDSE.
2. Enumerate partitions.
3. Check DNS app partitions.

Commands:

```powershell
$r = Get-ADRootDSE
$r | Select-Object defaultNamingContext,configurationNamingContext,schemaNamingContext
Get-ADObject -SearchBase "CN=Partitions,CN=Configuration,DC=corp,DC=local" -LDAPFilter "(objectClass=crossRef)" -Properties nCName,dnsRoot | Select-Object nCName,dnsRoot
Get-ADObject -SearchBase "DC=DomainDnsZones,DC=corp,DC=local" -LDAPFilter "(objectClass=*)" -ResultSetSize 10 | Select-Object Name,DistinguishedName
```

Expected result:

- You can identify core NCs and DNS partitions used by AD-integrated DNS.

### Lab 5 - Enumerate FSMO roles and assess risk concentration

Objective:

- Find role placement and single-point risk.

Steps:

1. Query FSMO holders.
2. Confirm role hosts are healthy DCs.
3. Record PDC time source.

Commands:

```powershell
Get-ADForest | Select-Object SchemaMaster,DomainNamingMaster
Get-ADDomain | Select-Object PDCEmulator,RIDMaster,InfrastructureMaster
Get-Service W32Time
w32tm /query /source
```

```cmd
netdom query fsmo
dcdiag /test:KnowsOfRoleHolders /v
```

Expected result:

- Clear inventory of role holders and time sync authority.

Defender note:

- PDC should sync from trusted upstream NTP, not arbitrary internet peers.

### Lab 6 - Trust mapping and SID filtering validation

Objective:

- Detect weak trust configuration.

Steps:

1. Enumerate all trusts.
2. Review direction and transitivity.
3. Check selective auth and SID filtering indicators.

Commands:

```powershell
Get-ADTrust -Filter * | Select-Object Name,Source,Target,Direction,TrustType,Transitive,ForestTransitive,SelectiveAuthentication,SIDFilteringForestAware
```

```cmd
nltest /domain_trusts
```

Expected result:

- You can classify each trust and flag high-risk configurations.

Defender note:

- External and forest trusts deserve explicit security review.

### Lab 7 - LDAP and SPN visibility for service identity hygiene

Objective:

- Identify service accounts and potential Kerberoast exposure.

Steps:

1. Query users with SPNs.
2. Export list for review.
3. Find stale service accounts.

Commands:

```powershell
Get-ADUser -LDAPFilter "(servicePrincipalName=*)" -Properties servicePrincipalName,PasswordLastSet,Enabled | Select-Object SamAccountName,Enabled,PasswordLastSet,servicePrincipalName
Get-ADUser -LDAPFilter "(servicePrincipalName=*)" -Properties servicePrincipalName,PasswordLastSet | Where-Object { $_.PasswordLastSet -lt (Get-Date).AddDays(-180) } | Select-Object SamAccountName,PasswordLastSet
```

```cmd
setspn -Q */*
```

Expected result:

- Service account inventory with password age context.

Defender note:

- Move high-value services to gMSA where supported.

### Lab 8 - Kerberos and NTLM telemetry quick checks

Objective:

- Build protocol awareness from live logs.

Steps:

1. Inspect current ticket cache.
2. Pull recent auth events.
3. Separate Kerberos and NTLM indicators.

Commands:

```cmd
klist
klist tickets
```

```powershell
$ids = 4624,4768,4769,4776
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=$ids; StartTime=(Get-Date).AddHours(-2)} | Select-Object TimeCreated,Id,MachineName | Sort-Object TimeCreated -Descending
```

Expected result:

- You can spot whether NTLM events are still common.

Defender note:

- Reduce NTLM dependency by fixing SPNs and legacy auth paths.

### Lab 9 - Group design review with AGDLP validation

Objective:

- Identify direct user-to-resource permission anti-patterns.

Steps:

1. List key resource ACL groups.
2. Enumerate nested membership.
3. Confirm users are not directly in permission groups where avoidable.

Commands:

```powershell
Get-ADGroup -Filter 'Name -like "DL_*"' | Select-Object Name,GroupScope
Get-ADGroupMember "DL_FS01_Payroll_RW" -Recursive | Select-Object Name,ObjectClass
Get-ADGroup -Filter 'Name -like "GG_*"' | Select-Object Name,GroupScope
```

```cmd
net group "DL_FS01_Payroll_RW" /domain
```

Expected result:

- AGDLP chain is visible and clean.

Defender note:

- Document approved nesting patterns and enforce via review.

### Lab 10 - Delegation audit on a target OU

Objective:

- Detect overbroad delegated rights.

Steps:

1. Dump ACL for target OU.
2. Search for dangerous rights.
3. Validate trustee business need.

Commands:

```powershell
$ou = "OU=Workstations,DC=corp,DC=local"
Get-Acl "AD:$ou" | Format-List
```

```cmd
dsacls "OU=Workstations,DC=corp,DC=local"
```

Expected result:

- You identify delegated principals and high-risk ACEs.

Defender note:

- Focus first on `WriteDACL`, `WriteOwner`, `GenericAll`, and GPO link rights.

### Lab 11 - GPO inheritance and effective policy path

Objective:

- Understand why a setting is applied or not applied.

Steps:

1. Inspect OU inheritance chain.
2. Generate GPO report for domain.
3. Run endpoint effective policy report.

Commands:

```powershell
Get-GPInheritance -Target "OU=Workstations,DC=corp,DC=local"
Get-GPO -All | Select-Object DisplayName,Id,GpoStatus
Get-GPOReport -All -ReportType Xml -Path C:\Temp\AllGPOs.xml
```

```cmd
gpupdate /force
gpresult /r
gpresult /h C:\Temp\gpresult_workstation.html
```

Expected result:

- You can map LSDOU order and identify filtering effects.

Defender note:

- Compare expected vs effective GPO to detect unauthorized policy drift.

### Lab 12 - Replication health baseline

Objective:

- Validate replication convergence and catch lingering issues.

Steps:

1. Run replication summary.
2. Run detailed partner status.
3. Run DC diagnostics.

Commands:

```cmd
repadmin /replsummary
repadmin /showrepl * /csv
dcdiag /v
```

```powershell
Get-ADReplicationFailure -Target * -Scope Forest | Select-Object Server,FirstFailureTime,FailureCount,LastError
```

Expected result:

- Replication failures are zero or explained with active remediation.

Defender note:

- Replication failure plus privilege changes is a high-risk signal.

### Lab 13 - Global Catalog dependency check

Objective:

- Confirm GC placement supports auth and universal group resolution.

Steps:

1. List GC servers.
2. Compare GC placement to sites.
3. Test logon behavior in non-GC site (if available).

Commands:

```powershell
Get-ADForest | Select-Object -ExpandProperty GlobalCatalogs
Get-ADDomainController -Filter * | Select-Object HostName,Site,IsGlobalCatalog
```

```cmd
nltest /dsgetdc:corp.local /GC
```

Expected result:

- GC availability aligns with user location and WAN resilience needs.

### Lab 14 - DCSync exposure audit (permissions perspective)

Objective:

- Identify principals that could replicate secrets.

Steps:

1. Review ACL on domain root.
2. Check for replication rights assignment.
3. Validate only approved principals hold these rights.

Commands:

```cmd
dsacls "DC=corp,DC=local"
```

```powershell
$domainDn = (Get-ADDomain).DistinguishedName
Get-Acl "AD:$domainDn" | Format-List
```

Expected result:

- Only Domain Controllers and tightly controlled admin groups have replication rights.

Defender note:

- Unexpected replication rights can allow credential hash extraction.

### Lab 15 - Build a minimal secure OU and delegation model

Objective:

- Apply architecture concepts to a clean mini design.

Steps:

1. Create pilot OU structure.
2. Create global role groups and domain local permission groups.
3. Nest groups with AGDLP logic.
4. Delegate helpdesk password reset rights on pilot user OU.
5. Link baseline workstation GPO to pilot OU.

Commands:

```powershell
New-ADOrganizationalUnit -Name "Pilot" -Path "DC=corp,DC=local"
New-ADOrganizationalUnit -Name "Pilot_Users" -Path "OU=Pilot,DC=corp,DC=local"
New-ADOrganizationalUnit -Name "Pilot_Workstations" -Path "OU=Pilot,DC=corp,DC=local"

New-ADGroup -Name "GG_Pilot_Helpdesk" -GroupScope Global -GroupCategory Security -Path "OU=Pilot,DC=corp,DC=local"
New-ADGroup -Name "DL_Pilot_ResetPassword" -GroupScope DomainLocal -GroupCategory Security -Path "OU=Pilot,DC=corp,DC=local"
Add-ADGroupMember -Identity "DL_Pilot_ResetPassword" -Members "GG_Pilot_Helpdesk"
```

```cmd
dsacls "OU=Pilot_Users,OU=Pilot,DC=corp,DC=local" /G "CORP\GG_Pilot_Helpdesk:CA;Reset Password;user"
```

```powershell
New-GPO -Name "GPO_Pilot_Workstation_Baseline"
New-GPLink -Name "GPO_Pilot_Workstation_Baseline" -Target "OU=Pilot_Workstations,OU=Pilot,DC=corp,DC=local" -LinkEnabled Yes
```

Expected result:

- You create isolated pilot admin model with clean delegation and policy targeting.

### Lab 16 - Incident simulation: suspicious privileged group change

Objective:

- Practice response workflow for identity privilege escalation.

Steps:

1. Simulate unauthorized add to privileged group in lab.
2. Detect change using event logs.
3. Verify who changed membership and from where.
4. Revert change and collect artifacts.

Commands:

```powershell
Add-ADGroupMember -Identity "Domain Admins" -Members "labuser1"
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4728; StartTime=(Get-Date).AddMinutes(-30)} | Select-Object TimeCreated,Message
Remove-ADGroupMember -Identity "Domain Admins" -Members "labuser1" -Confirm:$false
```

```cmd
net group "Domain Admins" /domain
```

Expected result:

- You can identify timeline, actor, and rollback steps quickly.

Defender note:

- Build automated alerting for admin group changes and correlate with change ticket.

---

## 14. Troubleshooting playbook

Use this as a decision tree when AD behavior is broken.

### 14.1 Logon failures

Symptoms:

- Users cannot log on to domain.
- Intermittent authentication prompts.

Checks:

1. Time sync between client and DC.
2. DNS points to AD DNS servers.
3. DC reachability and site assignment.
4. Account lockout and disabled status.

Commands:

```cmd
w32tm /query /status
ipconfig /all
nltest /dsgetdc:corp.local
```

```powershell
Get-ADUser alice -Properties LockedOut,Enabled,PasswordExpired,BadLogonCount
Search-ADAccount -LockedOut
```

### 14.2 Kerberos errors

Symptoms:

- `KRB_AP_ERR_MODIFIED`
- Ticket request failures

Checks:

1. Duplicate SPN.
2. Service account password mismatch.
3. Clock skew.

Commands:

```cmd
setspn -X
klist purge
klist
```

```powershell
Get-ADUser -LDAPFilter "(servicePrincipalName=*)" -Properties servicePrincipalName | Select-Object SamAccountName,servicePrincipalName
```

### 14.3 Replication failures

Symptoms:

- Group membership inconsistent between DCs.
- New users exist on one DC only.

Checks:

1. `repadmin /replsummary`
2. DNS resolution between DCs.
3. Firewall/RPC ports.
4. Lingering objects indicators.

Commands:

```cmd
repadmin /replsummary
repadmin /showrepl
dcdiag /test:replications /v
```

### 14.4 GPO not applying

Symptoms:

- Expected settings missing on endpoint.

Checks:

1. OU location of computer/user object.
2. Security filtering.
3. WMI filter condition.
4. Slow link detection effects.
5. SYSVOL replication state.

Commands:

```cmd
gpresult /r
gpresult /h C:\Temp\gp_troubleshoot.html
```

```powershell
Get-GPInheritance -Target "OU=Workstations,DC=corp,DC=local"
Get-GPO -All | Select-Object DisplayName,GpoStatus
```

### 14.5 DNS problems impacting AD

Symptoms:

- DC discovery fails.
- Kerberos and LDAP unstable.

Checks:

1. SRV records exist under `_ldap._tcp.dc._msdcs`.
2. Clients use internal AD DNS only.
3. Aging/scavenging not deleting needed records.

Commands:

```cmd
nslookup -type=SRV _ldap._tcp.dc._msdcs.corp.local
ipconfig /registerdns
```

### 14.6 Trust authentication failures

Symptoms:

- Cross-domain access denied despite trust.

Checks:

1. Trust direction and transitivity.
2. SID filtering behavior.
3. Selective auth and Allowed-To-Authenticate entries.

Commands:

```powershell
Get-ADTrust -Filter * | Format-List *
```

```cmd
nltest /domain_trusts
nltest /sc_verify:corp.local
```

### 14.7 Account lockout storms

Symptoms:

- Many users lock out repeatedly.

Checks:

1. Stale saved credentials in services or mapped drives.
2. Scheduled tasks with old password.
3. Mobile devices with outdated credential cache.

Commands:

```powershell
Get-EventLog -LogName Security -InstanceId 4740 -Newest 50 | Select-Object TimeGenerated,Message
Search-ADAccount -LockedOut | Select-Object Name,SamAccountName
```

### 14.8 Slow logons

Symptoms:

- Long "Applying computer settings" stage.

Checks:

1. Remote DC selection due to bad site mapping.
2. Excessive startup scripts.
3. Heavy GPO WMI filters.
4. DFS/SYSVOL latency.

Commands:

```cmd
nltest /dsgetsite
gpresult /r
```

### 14.9 Quick triage checklist

- DNS first.
- Time sync second.
- Replication third.
- Then policy and ACL layers.

---

## 15. Interview questions

### 15.1 Beginner questions

Q1: What is the difference between a forest and a domain?

A1: Forest is the top boundary sharing schema/configuration; domain is a partition for authentication/admin scope.

Q2: What is an OU used for?

A2: Delegation and GPO targeting.

Q3: Why is DNS critical for AD?

A3: AD service discovery relies on DNS SRV records; broken DNS breaks logon and DC discovery.

Q4: What is a Domain Controller?

A4: A server running AD DS that stores directory data and performs authentication.

Q5: What is a SID?

A5: Security Identifier used by ACLs to represent security principals.

Q6: Kerberos vs NTLM in one line?

A6: Kerberos is ticket-based and preferred; NTLM is legacy challenge-response fallback.

Q7: What is Global Catalog?

A7: Distributed index with partial attributes for forest-wide searches and universal group resolution.

Q8: Why avoid managing users in CN=Users?

A8: It is a container, not OU, so direct GPO linking is limited.

Q9: What is GPO LSDOU order?

A9: Local, Site, Domain, OU.

Q10: What is AGDLP?

A10: Accounts to Global to Domain Local to Permissions group design model.

### 15.2 Intermediate questions

Q1: Name all FSMO roles and scopes.

A1: Forest: Schema Master, Domain Naming Master. Domain: RID Master, PDC Emulator, Infrastructure Master.

Q2: Why can time skew break auth?

A2: Kerberos relies on time tolerance; large skew invalidates tickets.

Q3: What is SID filtering and where is it important?

A3: It blocks unsafe SID claims across trusts, especially external/forest trusts.

Q4: What causes `KRB_AP_ERR_MODIFIED`?

A4: Often SPN duplicates or service key mismatch.

Q5: Why replicate AD by site topology?

A5: To optimize bandwidth and latency while maintaining consistency.

Q6: How would you find risky delegated rights?

A6: Inspect ACLs for GenericAll/WriteDACL/WriteOwner on privileged paths.

Q7: Why use universal groups carefully?

A7: Membership changes replicate to GCs and can increase replication load.

Q8: How do you verify replication health quickly?

A8: `repadmin /replsummary` and `dcdiag /test:replications`.

Q9: What does PDC Emulator do in modern domains?

A9: Time authority, lockout/password update coordination, and legacy compatibility anchor.

Q10: How do you troubleshoot GPO non-application?

A10: Validate OU location, link state, filtering, WMI filter, and run `gpresult`.

### 15.3 Expert questions

Q1: Explain DCSync risk without touching LSASS on DC.

A1: If a principal has replication rights, it can request password data from DC over replication APIs remotely.

Q2: How does trust transitivity influence attack paths?

A2: Transitive trusts widen authentication paths; combined with delegated rights they can create multi-hop privilege escalation.

Q3: Why can schema changes be persistence mechanism?

A3: Schema additions can support hidden object classes/attributes used by malicious tooling or covert data paths.

Q4: What is the impact of compromised AD CS in AD environment?

A4: Certificate abuse can mint authentication material and bypass normal password controls, leading to domain takeover paths.

Q5: How do you prioritize AD hardening roadmap?

A5: Start with Tier 0 isolation, privileged account hygiene, protocol hardening, ACL clean-up, then continuous monitoring and recovery drills.

Q6: Explain replication metadata use in forensics.

A6: USN/version/timestamps help determine where and when object changes originated and whether tampering propagated.

Q7: What are constraints of RODC and security tradeoffs?

A7: RODC reduces write exposure in branch sites but cached credentials policy must be tightly managed to avoid offline theft risk.

Q8: How do you detect stealthy GPO abuse?

A8: Monitor GPC/GPT changes, gPLink changes, SYSVOL file deltas, and correlate with admin identity and ticketed change windows.

Q9: Why is selective authentication useful in forest trusts?

A9: It forces explicit per-resource auth allowance, reducing broad implicit access across trusted forests.

Q10: What makes forest recovery difficult?

A10: Interdependency of identity, DNS, PKI, and service trust chains plus strict ordering requirements during restore.

---

## 16. Quick checklists

### 16.1 New AD environment checklist

- Define domain and forest naming strategy.
- Build OU model for delegation and policy, not org chart vanity.
- Create site and subnet mappings before wide rollout.
- Place at least two DCs per critical domain.
- Configure secure time hierarchy.
- Baseline admin group membership.
- Implement AGDLP naming and lifecycle standards.
- Plan Tier 0 boundaries and PAWs.

### 16.2 Weekly security checklist

- Review Domain Admins and Enterprise Admins membership.
- Review new trusts and trust configuration changes.
- Review GPO changes and link modifications.
- Review replication failures and lingering issues.
- Review disabled, stale, and non-expiring privileged accounts.
- Review service accounts with old passwords.
- Review NTLM usage trends.

### 16.3 Incident response checklist (AD compromise suspicion)

- Isolate suspicious admin endpoints.
- Preserve DC security logs and replication metadata.
- Identify unauthorized group and ACL changes.
- Rotate compromised privileged credentials.
- Validate trust and delegation tampering.
- Hunt for persistence in GPO, ACLs, scheduled tasks, and service accounts.
- Execute recovery plan if Tier 0 integrity is uncertain.

### 16.4 Hardening checklist

- Enforce LDAP signing and channel binding where possible.
- Minimize NTLM and block legacy protocols gradually.
- Protect privileged accounts with MFA and PAW.
- Restrict admin logon rights to dedicated systems.
- Audit and reduce DCSync-capable principals.
- Lock down GPO editing and linking rights.
- Test backups and forest recovery quarterly.

---

## 17. Command reference by task

### 17.1 Discovery

```powershell
Get-ADForest
Get-ADDomain
Get-ADDomainController -Filter *
Get-ADRootDSE
```

### 17.2 Trusts

```powershell
Get-ADTrust -Filter *
```

```cmd
nltest /domain_trusts
```

### 17.3 Replication

```cmd
repadmin /replsummary
repadmin /showrepl
dcdiag /test:replications
```

### 17.4 Kerberos and SPN

```cmd
klist
setspn -Q */*
setspn -X
```

### 17.5 Groups and users

```powershell
Get-ADGroupMember "Domain Admins" -Recursive
Get-ADUser -Filter * -SearchBase "OU=Users,DC=corp,DC=local"
Search-ADAccount -LockedOut
```

### 17.6 GPO

```powershell
Get-GPO -All
Get-GPInheritance -Target "OU=Workstations,DC=corp,DC=local"
```

```cmd
gpresult /r
gpupdate /force
```

### 17.7 DNS and DC location

```cmd
nslookup -type=SRV _ldap._tcp.dc._msdcs.corp.local
nltest /dsgetdc:corp.local
nltest /dsgetsite
```

---

## 18. Advanced design notes for expert readers

### 18.1 Single forest vs multi-forest

- Single forest reduces complexity and supports shared governance.
- Multi-forest can provide stronger separation but increases operational burden.
- Evaluate legal, regulatory, and merger/acquisition realities.

### 18.2 ESAE and modern tiering evolution

- Legacy ESAE (red forest) model is less common now.
- Modern approach favors strong tiering, PAW, JIT/JEA, and cloud-aware identity controls.

### 18.3 Hybrid identity considerations

- AD on-prem and Entra ID often coexist.
- Sync architecture and writeback decisions affect attack surface.
- Maintain clear ownership boundaries for synced objects.

### 18.4 Latency-aware replication tuning

- Tune site links for business continuity and consistency.
- Do not over-optimize at cost of stale privilege data.

### 18.5 Identity governance lifecycle

- Joiner, mover, leaver automation reduces stale access.
- Scheduled entitlement reviews reduce privilege creep.

### 18.6 Service account modernization

- Move static password service accounts to gMSA where possible.
- Restrict SPNs and interactive logon rights.

### 18.7 OU and GPO anti-patterns

- Deep OU nesting without admin reason.
- Monolithic GPOs with unrelated controls.
- GPO sprawl with unknown ownership.

### 18.8 ACL modeling discipline

- Treat ACL design as code.
- Document intended rights path and review quarterly.

---

## 19. Mini scenario walkthroughs

### Scenario 1 - Branch office slow logons

Environment:

- Branch users report 3-5 minute logons.
- WAN link is high latency.

Likely causes:

- Missing subnet mapping.
- No local GC.
- Heavy startup scripts.

Fix path:

1. Validate `nltest /dsgetsite` on branch client.
2. Add/fix subnet object mapping.
3. Ensure nearest DC/GC is available.
4. Optimize GPO processing and scripts.

### Scenario 2 - Unexpected cross-domain access

Environment:

- User from trusted domain reaches sensitive server unexpectedly.

Likely causes:

- Overbroad trust configuration.
- Missing selective authentication.
- Group nesting complexity.

Fix path:

1. Review trust settings and direction.
2. Enable selective auth where appropriate.
3. Review local resource ACL and foreign security principals.

### Scenario 3 - Repeated admin credential theft incidents

Environment:

- Admin credentials appear in lateral movement events.

Likely causes:

- Admins logging into lower-tier systems.
- No PAW separation.
- Credential exposure through poor endpoint hygiene.

Fix path:

1. Enforce tiered admin logon restrictions.
2. Deploy PAWs and separate accounts.
3. Harden admin endpoint baseline.

### Scenario 4 - Kerberos failures after service migration

Environment:

- Service moved to new host, users receive auth errors.

Likely causes:

- SPN still assigned to old account.
- Duplicate SPN after migration.

Fix path:

1. Query SPN ownership.
2. Remove duplicate SPN.
3. Reset service account key if needed.
4. Purge ticket cache on clients and servers.

---

## 20. Building your AD learning progression

### Phase 1 - Fundamentals (Week 1)

- Learn forest/domain/OU/container terminology.
- Practice basic discovery commands.
- Understand DNS and time dependencies.

### Phase 2 - Administration (Week 2)

- Create users, groups, OUs.
- Build AGDLP model in lab.
- Link and troubleshoot GPO.

### Phase 3 - Security foundations (Week 3)

- Audit privileged groups and delegation rights.
- Review trust relationships.
- Baseline auth telemetry.

### Phase 4 - Advanced operations (Week 4)

- Deep dive replication and FSMO operations.
- Perform incident simulation and rollback drills.
- Build hardening roadmap.

### Phase 5 - Expert confidence (continuous)

- Practice attack path mapping and defensive controls.
- Maintain runbooks and measure detection quality.
- Re-test recovery procedures regularly.

---

## 21. Expanded quick-reference tables

### 21.1 Logical vs physical model

| Concept | Purpose | Typical admin use | Security relevance |
|---|---|---|---|
| Forest | Top-level boundary | Enterprise architecture | Cross-domain impact |
| Domain | Auth/admin partition | Account and policy scope | Domain compromise scope |
| OU | Delegation and GPO scope | Operational delegation | Privilege path control |
| Site | Network-aware location | DC placement and replication | Auth latency and consistency |
| Subnet | Client-to-site mapping | Correct DC selection | Reduces remote auth dependency |

### 21.2 FSMO role quick map

| Role | Scope | Operational risk if down | Security risk if compromised |
|---|---|---|---|
| Schema Master | Forest | Schema updates blocked | Persistent schema abuse |
| Domain Naming Master | Forest | Add/remove domain blocked | Trust/topology abuse |
| RID Master | Domain | SID issuance issues | Identity integrity concerns |
| PDC Emulator | Domain | Time/password friction | High-impact auth disruption |
| Infrastructure Master | Domain | Cross-domain ref stale | Hidden stale authorization |

### 21.3 Trust controls map

| Control | Purpose | Where used |
|---|---|---|
| SID filtering | Block unsafe SID claims | External and forest trusts |
| Selective authentication | Explicit cross-forest resource auth | Forest trust hardening |
| One-way trust | Minimize auth direction | Segmented environments |

### 21.4 Protocol controls map

| Protocol | Primary risk | Hardening action |
|---|---|---|
| LDAP | Unsigned/simple bind abuse | Require signing and TLS |
| Kerberos | Ticket/key abuse | Strong key hygiene and monitoring |
| NTLM | Relay and legacy fallback | Reduce/disable where feasible |

---

## 22. Common mistakes and how to avoid them

Mistake 1:

- Treating OU structure as HR org chart.

Avoid by:

- Designing OUs for delegation and policy lifecycle.

Mistake 2:

- Granting broad admin rights instead of delegation.

Avoid by:

- Delegating task-specific rights on target OUs only.

Mistake 3:

- Ignoring site and subnet design.

Avoid by:

- Keeping subnet map updated with network changes.

Mistake 4:

- Allowing unmanaged service account sprawl.

Avoid by:

- Inventory SPNs and rotate/migrate to gMSA.

Mistake 5:

- Unreviewed trust relationships.

Avoid by:

- Quarterly trust review with SID filtering validation.

Mistake 6:

- No tested AD recovery plan.

Avoid by:

- Run forest recovery tabletop and restore tests.

Mistake 7:

- Too many direct user ACL assignments.

Avoid by:

- Enforce AGDLP/AGUDLP standards.

Mistake 8:

- GPO ownership unclear.

Avoid by:

- Assign owner, purpose, and change approval for each GPO.

Mistake 9:

- Privileged accounts used for daily browsing/email.

Avoid by:

- Separate admin accounts and PAW.

Mistake 10:

- No telemetry baseline.

Avoid by:

- Build baseline on auth events, replication health, and admin group changes.

---

## 23. Command packs (copy-ready)

### 23.1 Baseline pack

```powershell
Import-Module ActiveDirectory
Get-ADForest | Format-List *
Get-ADDomain | Format-List *
Get-ADDomainController -Filter * | Select HostName,Site,IsGlobalCatalog,IPv4Address
Get-ADTrust -Filter * | Select Name,Direction,TrustType,ForestTransitive,SelectiveAuthentication
Get-ADGroupMember "Domain Admins" -Recursive
```

### 23.2 Replication pack

```cmd
repadmin /replsummary
repadmin /showrepl
repadmin /queue
dcdiag /test:replications /v
```

### 23.3 GPO pack

```powershell
Get-GPO -All | Select DisplayName,Id,GpoStatus
Get-GPInheritance -Target "DC=corp,DC=local"
Get-GPOReport -All -ReportType Html -Path C:\Temp\gpo_all.html
```

```cmd
gpresult /r
gpresult /h C:\Temp\gpresult.html
```

### 23.4 Protocol pack

```cmd
klist
setspn -X
nltest /dsgetdc:corp.local
nltest /domain_trusts
```

### 23.5 Locked account pack

```powershell
Search-ADAccount -LockedOut | Select Name,SamAccountName
Get-EventLog -LogName Security -InstanceId 4740 -Newest 100 | Select TimeGenerated,Message
```

---

## 24. Deep dive notes on replication and consistency

### 24.1 Why eventual consistency matters

- AD is distributed, so updates take time to converge.
- Authorization decisions can differ briefly across DCs.

### 24.2 Metadata fields you should know

- Version number
- Originating USN
- Originating DSA
- Timestamp

### 24.3 Practical implication

- During incidents, identify originating DC of a malicious change.
- Validate whether change replicated to all DCs.

### 24.4 Operational recommendation

- Include replication verification in every sensitive change runbook.

---

## 25. Deep dive notes on delegation abuse paths

### 25.1 Dangerous rights and why

- GenericAll: full control.
- GenericWrite: can alter critical attributes.
- WriteDACL: can grant self full control.
- WriteOwner: can take ownership then rewrite ACL.
- ResetPassword rights: can hijack accounts.

### 25.2 Common abuse chain

1. Compromise delegated helpdesk account.
2. Abuse overbroad OU rights.
3. Reset password of privileged account in scope.
4. Escalate to domain-level control.

### 25.3 Defensive controls

- Narrow delegation scope.
- Separate privileged identities by tier.
- Alert on ACL changes in privileged OUs.

---

## 26. Deep dive notes on trust security

### 26.1 Forest trust is not full safety

- Trust simplifies auth path but can expand blast radius.
- Permission and filtering decisions still determine real risk.

### 26.2 SID filtering nuances

- Essential on boundary trusts.
- Validate after migrations and trust changes.

### 26.3 Selective auth operations

- Extra admin overhead.
- Strong containment benefit for sensitive resources.

### 26.4 Monitoring ideas

- Alert on unusual TGS requests crossing trust boundary.
- Alert on trust object modifications.

---

## 27. AD defense architecture blueprint (practical)

### 27.1 Governance layer

- Define identity ownership model.
- Define break-glass process.
- Define change approval for Tier 0.

### 27.2 Control layer

- Tiered admin accounts.
- PAW and restricted admin workflows.
- Protocol hardening and signing requirements.

### 27.3 Monitoring layer

- Centralize logs from DCs and key servers.
- Detect identity privilege events.
- Detect GPO and ACL drift.

### 27.4 Recovery layer

- Protected backups.
- Validated recovery runbooks.
- Periodic full exercise.

---

## 28. Fast self-test (20 checks)

1. Can you explain forest vs domain clearly?
2. Can you find all FSMO holders in one command set?
3. Can you list all trusts and classify transitivity?
4. Can you explain when to use AGUDLP over AGDLP?
5. Can you troubleshoot a missing GPO with `gpresult`?
6. Can you identify default container pitfalls?
7. Can you map sites to subnets?
8. Can you explain GC role in logon process?
9. Can you query naming contexts from RootDSE?
10. Can you detect duplicate SPNs?
11. Can you state why PDC time source matters?
12. Can you identify potential DCSync risk in ACLs?
13. Can you explain SID filtering purpose?
14. Can you outline a Tier 0 isolation policy?
15. Can you run and interpret `repadmin /replsummary`?
16. Can you describe LDAP signing benefit?
17. Can you list top privileged groups to monitor?
18. Can you explain Enforced vs Block Inheritance?
19. Can you propose first 5 hardening actions?
20. Can you describe forest recovery at high level?

---

## 29. Glossary

- ACL: Access Control List
- ACE: Access Control Entry
- AD DS: Active Directory Domain Services
- AS-REQ / AS-REP: Kerberos initial auth exchange
- DC: Domain Controller
- DN: Distinguished Name
- DSA: Directory System Agent
- FSMO: Flexible Single Master Operations
- GC: Global Catalog
- GPC: Group Policy Container
- GPT: Group Policy Template
- GPO: Group Policy Object
- KDC: Key Distribution Center
- LDAP: Lightweight Directory Access Protocol
- NC: Naming Context
- OU: Organizational Unit
- PAW: Privileged Access Workstation
- PDC: Primary Domain Controller Emulator role
- RID: Relative Identifier
- SID: Security Identifier
- SIDHistory: Attribute storing previous SIDs
- SPN: Service Principal Name
- SYSVOL: Shared folder for policy/scripts replication
- USN: Update Sequence Number

---

## 30. Final summary

If you remember only ten things:

1. Forest defines the broadest AD security boundary.
2. Domain is admin/auth scope, not the whole universe.
3. OU design should follow delegation and policy needs.
4. Sites/subnets directly impact logon speed and reliability.
5. Naming contexts define replication scope and data placement.
6. FSMO roles are operationally critical and security sensitive.
7. Trusts are attack paths unless filtered and controlled.
8. AGDLP/AGUDLP keeps permissions maintainable and auditable.
9. GPO links and ACLs are high-value control points.
10. Defense requires architecture plus monitoring plus recovery practice.

---

## 31. Extra practice prompts

Prompt 1:

- Build a two-site lab and prove client DC affinity changes with subnet edits.

Prompt 2:

- Create intentional SPN duplicate, observe failure, then remediate.

Prompt 3:

- Implement AGDLP for one file share and document before/after ACL complexity.

Prompt 4:

- Simulate unauthorized GPO edit and produce detection timeline.

Prompt 5:

- Validate trust settings and design a selective-auth migration plan.

Prompt 6:

- Audit OU delegation and remove one overbroad right safely.

Prompt 7:

- Build a privileged group monitoring dashboard for last 24h changes.

Prompt 8:

- Run replication health daily for 7 days and trend failures.

Prompt 9:

- Create service account inventory and rotate top risk accounts.

Prompt 10:

- Write a one-page forest recovery sequence for your lab.

---

## 32. Appendix A - Native command cheat sheet

```cmd
whoami /all
hostname
ipconfig /all
nltest /dsgetdc:corp.local
nltest /dclist:corp.local
nltest /domain_trusts
nltest /sc_verify:corp.local
klist
klist purge
setspn -Q */*
setspn -X
gpupdate /force
gpresult /r
gpresult /h C:\Temp\gp.html
net user alice /domain
net group "Domain Admins" /domain
netdom query fsmo
w32tm /query /status
w32tm /query /source
repadmin /replsummary
repadmin /showrepl
repadmin /queue
dcdiag /v
nslookup -type=SRV _ldap._tcp.dc._msdcs.corp.local
```

---

## 33. Appendix B - PowerShell cheat sheet

```powershell
Import-Module ActiveDirectory
Get-ADForest
Get-ADDomain
Get-ADRootDSE
Get-ADDomainController -Filter *
Get-ADOrganizationalUnit -Filter *
Get-ADUser -Filter * -ResultSetSize 20
Get-ADGroup -Filter * -ResultSetSize 20
Get-ADGroupMember "Domain Admins" -Recursive
Get-ADTrust -Filter *
Get-ADReplicationSite -Filter *
Get-ADReplicationSubnet -Filter *
Get-ADReplicationFailure -Target * -Scope Forest
Search-ADAccount -LockedOut
Get-GPO -All
Get-GPInheritance -Target "DC=corp,DC=local"
Get-GPOReport -All -ReportType Html -Path C:\Temp\all_gpo.html
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4728; StartTime=(Get-Date).AddDays(-1)}
```

---

## 34. Appendix C - Event IDs worth monitoring

- 4624: Successful logon
- 4625: Failed logon
- 4672: Special privileges assigned at logon
- 4728: Member added to security-enabled global group
- 4729: Member removed from security-enabled global group
- 4732: Member added to local group
- 4733: Member removed from local group
- 4740: Account locked out
- 4768: Kerberos TGT request
- 4769: Kerberos service ticket request
- 4771: Kerberos pre-auth failed
- 4776: NTLM auth attempt
- 5136: Directory object modified
- 5141: Directory object deleted

---

## 35. Appendix D - 30-day AD skill plan

Day 1:

- Install lab and RSAT.

Day 2:

- Run Lab 1 and Lab 2.

Day 3:

- Run Lab 3 and fix one subnet issue intentionally.

Day 4:

- Run Lab 4 and document NCs.

Day 5:

- Run Lab 5 and map FSMO risk.

Day 6:

- Run Lab 6 and classify trusts.

Day 7:

- Run Lab 7 and service account review.

Day 8:

- Run Lab 8 and auth event baseline.

Day 9:

- Run Lab 9 and improve one group chain.

Day 10:

- Run Lab 10 and clean one OU delegation.

Day 11:

- Run Lab 11 and troubleshoot one GPO issue.

Day 12:

- Run Lab 12 and replication baseline.

Day 13:

- Run Lab 13 and GC placement review.

Day 14:

- Run Lab 14 and replication-rights audit.

Day 15:

- Run Lab 15 pilot design build.

Day 16:

- Run Lab 16 incident simulation.

Day 17:

- Review troubleshooting playbook.

Day 18:

- Practice Kerberos troubleshooting.

Day 19:

- Practice trust troubleshooting.

Day 20:

- Build hardening checklist for your lab.

Day 21:

- Review all privileged groups and nesting.

Day 22:

- Review all GPO owners and purpose.

Day 23:

- Review all service accounts and SPNs.

Day 24:

- Review all replication alerts and errors.

Day 25:

- Review all Tier 0 endpoints and access paths.

Day 26:

- Run self-test section and score yourself.

Day 27:

- Re-run labs where score was weak.

Day 28:

- Draft mock interview answers.

Day 29:

- Teach chapter highlights to another learner.

Day 30:

- Rebuild core architecture from memory in a fresh lab.

---

## 36. Appendix E - Practice Q and A lightning round

Q: Why does AD need GC if each domain has DCs?

A: Forest-wide lookups and universal group resolution need partial data from all domains.

Q: Why is LDAP signing recommended?

A: It prevents tampering and certain relay-style abuse paths.

Q: Can Domain Admins automatically own every domain in forest?

A: Not by default. Enterprise-level control and trust paths determine forest-wide reach.

Q: Why avoid direct user permissions on resources?

A: Hard to audit and scale; group-based model is cleaner and safer.

Q: What is the first check for mysterious auth failures?

A: DNS and time sync.

Q: Why monitor 4728/4729?

A: They show sensitive group membership changes.

Q: Why is PDC Emulator high priority?

A: Time and password coordination make it central to healthy authentication.

Q: What is a trust in simple terms?

A: A rule that allows identities from one domain/forest to be authenticated in another.

Q: What is a dangerous delegation clue?

A: Non-privileged group with WriteDACL on privileged OU/object.

Q: Why test backups, not just take them?

A: Untested backups often fail when recovery is truly needed.

---

## 37. Appendix F - Additional lab extensions

Extension 1:

- Add second domain and practice AGUDLP across domains.

Extension 2:

- Build external trust lab and test SID filtering effects.

Extension 3:

- Simulate DC outage and verify FSMO continuity planning.

Extension 4:

- Add RODC branch and test password replication policy.

Extension 5:

- Build controlled NTLM reduction pilot and monitor impact.

Extension 6:

- Create GPO security filtering issue and debug with gpresult.

Extension 7:

- Introduce replication delay and verify detection response.

Extension 8:

- Build delegation matrix and verify with dsacls outputs.

Extension 9:

- Harden LDAP and verify application compatibility.

Extension 10:

- Build SOC alert runbook for AD privileged changes.

---

## 38. Appendix G - Red team vs blue team perspective map

Red team focus:

- Find shortest path to privileged group control.
- Abuse weak delegation and trust boundaries.
- Target service accounts and protocol fallback.

Blue team focus:

- Minimize available paths.
- Detect path construction attempts early.
- Preserve recovery options and evidence quality.

Shared reality:

- AD security is graph security.
- Small ACL mistakes create large blast radius.
- Operational discipline matters as much as tools.

---

## 39. Appendix H - Architecture review template

Use this template quarterly.

Section 1: Identity boundaries

- Forest count and rationale
- Domain count and rationale
- Trust inventory and risk rating

Section 2: Privileged access

- Tiering policy status
- PAW adoption status
- Privileged group drift since last review

Section 3: Policy and delegation

- GPO ownership and change quality
- Delegation rights audit findings
- OU model changes and consequences

Section 4: Platform reliability

- Replication health trend
- Site/subnet correctness score
- Backup and restore test status

Section 5: Risk and action plan

- Top 5 identity risks
- 30/60/90-day remediation plan
- Executive metrics and accountability

---

## 40. End note

You are not done when AD works.

You are done when AD is understandable, supportable, monitored, and recoverable under stress.

That is the difference between admin and architect.
