---
title: "Credential Harvesting in Active Directory: Beginner to Expert"
parent: "[[00_Front_Matter/BOOK_OUTLINE]]"
tags:
  - "active-directory"
  - "credentials"
  - "ntlm"
  - "kerberos"
  - "lsass"
  - "defense"
created: 2026-01-22
updated: 2026-04-12
difficulty: "Beginner to Expert"
---

# Credential Harvesting in Active Directory: Beginner to Expert

## 0. How to Use This Chapter

This chapter is designed to be read in layers.
If you are new, read sections in order.
If you are experienced, jump to labs, detection, and hardening maps.
Every offensive concept is paired with defensive context.
All practical examples are for authorized lab use only.

### 0.1 Audience

- Beginners who need plain-language explanations.
- SOC analysts who want telemetry mapping.
- Blue team engineers who need hardening priorities.
- Red team operators who need safe and repeatable lab workflows.
- Interview candidates who need structured revision.

### 0.2 Learning Outcomes

By the end of this chapter, you should be able to:

- Explain what credential material exists on Windows and AD systems.
- Distinguish password, hash, ticket, token, and vault artifacts.
- Describe common attack paths used to harvest those artifacts.
- Understand LSASS internals at a practical troubleshooting level.
- Explain how PPL and Credential Guard change attacker options.
- Build a defender-oriented detection map for credential access.
- Prioritize hardening controls based on likely attack chains.
- Run practical labs and interpret expected outcomes.
- Avoid common OPSEC errors during assessments.
- Answer credential harvesting interview questions by level.

## 1. Ethics, Legal Scope, and Safe Lab Context

Credential harvesting is highly sensitive.
It can impact privacy, business continuity, legal exposure, and trust.
Use this chapter only in environments where you have explicit authorization.

### 1.1 Rules of Engagement Baseline

- Obtain written authorization before testing.
- Confirm in-scope networks, hosts, and identity boundaries.
- Confirm whether production systems are allowed.
- Confirm data handling requirements for secrets.
- Confirm log retention and chain-of-custody requirements.
- Confirm emergency stop conditions.

### 1.2 Data Handling Requirements

- Treat all captured material as confidential.
- Minimize collection to proof-of-risk artifacts.
- Do not store raw secrets in plaintext notes.
- Use encrypted storage for evidence.
- Time-box retention and delete after reporting.
- Redact screenshots before sharing.

### 1.3 Safe Lab Baseline

Recommended lab design:

- One domain controller (Windows Server).
- Two member servers.
- Two client endpoints.
- One attacker simulation VM.
- Segmented virtual network.
- Snapshot support for rollback.

### 1.4 Ethics Note for Students

Learning offense improves defense.
The goal is not theft.
The goal is understanding attacker decision points.
If you can explain the attack chain, you can break it.

## 2. Active Directory Credential Flow Primer

Before harvesting, understand where authentication data moves.

### 2.1 High-Level AD Authentication Paths

- Interactive logon on workstation.
- Network logon to SMB/HTTP/RDP.
- Service-to-service logon using service accounts.
- Scheduled tasks and batch logons.
- Remote management protocols (WinRM, WMI, RPC).

### 2.2 Authentication Protocol Split

- Kerberos is preferred in modern domains.
- NTLM is fallback for compatibility and edge cases.
- Local SAM auth is used for local accounts.
- Cloud auth components may coexist on hybrid systems.

### 2.3 Why Credentials Exist in Many Forms

Credentials are transformed for protocol use.
A single user may leave multiple artifacts:

- A cleartext password in a prompt.
- A password-derived verifier in memory.
- An NT hash for NTLM operations.
- Kerberos tickets for SSO.
- OAuth or app session tokens in browser stores.
- DPAPI blobs protecting local secrets.

## 3. Credential Material Types

This section is central.
Know the artifact.
Know where it lives.
Know why attackers want it.
Know how defenders detect and reduce exposure.

### 3.1 Plaintext Passwords

What it is:

- Human-readable password strings.

Where it appears:

- User input forms.
- Memory of processes handling auth.
- Misconfigured scripts.
- Unsecured notes and config files.
- Legacy protocol compatibility features.

Attacker value:

- Immediate login capability.
- Reuse across systems.
- Potential MFA bypass if paired with session theft.

Defender view:

- Search scripts and shares for secrets.
- Block password-in-command-line patterns.
- Educate admins on secure secret storage.

### 3.2 NTLM Hashes

What it is:

- Password-derived hash used by NTLM authentication.

Where it appears:

- SAM database (local accounts).
- NTDS data (domain accounts on DCs).
- Memory structures during auth workflows.
- Captured challenge-response traffic on network attacks.

Attacker value:

- Offline cracking opportunities.
- Pass-the-hash style authentication in some contexts.
- Pivoting when password policy is weak.

Defender view:

- Restrict NTLM where possible.
- Enforce SMB signing and LDAP signing/channel binding.
- Monitor suspicious auth patterns and lateral movement.

### 3.3 Kerberos Tickets

What it is:

- Time-bound authentication tokens issued by KDC.

Types:

- TGT (Ticket Granting Ticket).
- TGS (Service ticket).

Where it appears:

- LSASS memory.
- Ticket cache per logon session.

Attacker value:

- Ticket replay in certain scenarios.
- Lateral movement without password disclosure.
- Abuse chains like kerberoasting and delegation abuse.

Defender view:

- Monitor unusual ticket requests.
- Hunt for encryption downgrade patterns.
- Enforce AES and disable weak crypto.

### 3.4 Access Tokens

What it is:

- OS object representing authenticated security context.

Where it appears:

- Assigned to running processes.
- Duplicated for impersonation in abuse cases.

Attacker value:

- Local privilege escalation paths.
- Lateral movement via token impersonation.

Defender view:

- Alert on suspicious token duplication APIs.
- Restrict SeImpersonate and SeAssignPrimaryToken usage.

### 3.5 DPAPI Secrets

What it is:

- Windows data protection system for local secret encryption.

Where it appears:

- Browser saved credentials.
- Credential Manager blobs.
- Application secret stores.

Attacker value:

- Decrypt local application secrets with proper context.
- Recover cached credentials and keys.

Defender view:

- Protect user logon material.
- Minimize high privilege interactive logons.
- Detect abnormal DPAPI decryption activity.

### 3.6 Browser Credentials

What it is:

- Stored website usernames/passwords and auth data.

Where it appears:

- Browser profile databases.
- Local state files.
- Session cookie stores.

Attacker value:

- Access to internal portals and cloud consoles.
- Session hijacking if cookies are valid.

Defender view:

- Restrict local admin rights.
- Use browser enterprise policies.
- Force re-auth for sensitive apps.

### 3.7 Vault Credentials

What it is:

- Credentials stored in Windows Credential Manager or app vaults.

Where it appears:

- Windows vault files.
- Credential manager entries.

Attacker value:

- Saved RDP targets.
- SMB and web auth entries.

Defender view:

- Monitor vault enumeration activity.
- Reduce saved credential sprawl.

### 3.8 LSASS Memory Material

What it is:

- Authentication package data held by LSASS.

May include:

- Kerberos tickets.
- NTLM material.
- Cached secrets depending on config.
- Security package state.

Attacker value:

- Rich target for post-compromise credential access.

Defender view:

- Protect LSASS process.
- Monitor process access to LSASS.
- Enable modern endpoint controls.

## 4. Local vs Domain Credential Context

Not all credentials are equal.
Scope determines blast radius.

### 4.1 Local Credentials

- Valid only on the local machine or shared local account footprint.
- Common issue: identical local admin password across hosts.
- Mitigation: LAPS or equivalent randomization.

### 4.2 Domain User Credentials

- Valid across domain resources per access rights.
- Often provide broad data access without admin rights.
- Business impact can still be severe.

### 4.3 Privileged Domain Credentials

- Domain Admin and equivalent roles.
- Service accounts with high rights.
- Tier-0 identities.

### 4.4 Context Drift

Credential scope can expand unexpectedly:

- Local admin becomes domain foothold via cached sessions.
- Helpdesk account gains privileged token through mis-scoping.
- Service account reused on many systems becomes lateral key.

### 4.5 Quick Comparison

| Context | Typical Storage | Typical Risk | Main Defensive Priority |
|---|---|---|---|
| Local user | Local profile, browser, vault | Single-host compromise | Least privilege, EDR |
| Local admin | SAM, process memory | Lateral movement if reused | LAPS, admin tiering |
| Domain user | AD auth artifacts, tickets | Data access and persistence | MFA, conditional access |
| Domain admin | High-value session artifacts | Domain-wide takeover | PAW, tiering, logon restrictions |

## 5. Data Sources and Attack Paths

Credential harvesting is not one technique.
It is a family of collection paths.

### 5.1 Human-Centric Entry Points

- Phishing pages capturing credentials.
- MFA fatigue plus social engineering.
- Helpdesk impersonation calls.
- Fake VPN or SSO prompts.

Defensive controls:

- Phishing-resistant MFA.
- User reporting workflows.
- Conditional access and risk scoring.

### 5.2 Endpoint Collection Paths

- Keylogging malware.
- Clipboard capture.
- Browser database extraction.
- Process memory scraping.
- Local vault enumeration.

Defensive controls:

- Application control.
- EDR behavior rules.
- Privilege minimization.
- Browser hardening.

### 5.3 Network Collection Paths

- Name resolution poisoning.
- NTLM relay where signing is weak.
- Protocol coercion to force auth attempts.
- Transparent proxy credential capture attempts.

Defensive controls:

- SMB signing required.
- LDAP signing/channel binding.
- Disable legacy name resolution where possible.
- Egress controls and segmentation.

### 5.4 Identity and Directory Collection Paths

- Kerberoastable service ticket requests.
- AS-REP roastable account discovery.
- Delegation misconfigurations.

Defensive controls:

- Strong service account passwords.
- gMSA adoption.
- Protected Users and delegation review.

### 5.5 Cloud and Hybrid Adjacent Paths

- Browser session token theft.
- Refresh token abuse from endpoint compromise.
- Sync account compromise impacts on-prem and cloud.

Defensive controls:

- Device compliance enforcement.
- Conditional access session controls.
- Token protection features where available.

## 6. Coercion and Relay Prerequisites

Relay and coercion attacks depend on environment conditions.
You should learn prerequisites before technique names.

### 6.1 Common Relay Preconditions

- Target service accepts NTLM.
- Signing or binding not enforced.
- Attacker can position in auth path.
- Captured auth is relay-compatible.

### 6.2 Common Breakers of Relay Chains

- SMB signing required.
- LDAP signing and channel binding required.
- EPA and mutual auth controls.
- Service hardening and protocol restrictions.

### 6.3 Coercion Preconditions

- Reachable RPC/SMB endpoints.
- Triggerable service behavior causing outbound auth.
- No strict egress filtering.

### 6.4 Defender Audit Questions

- Which systems still allow unsigned SMB?
- Is LDAP signing enforced on all DCs?
- Where is NTLM still required by business apps?
- Which hosts can reach DC LDAP/SMB directly?

## 7. LSASS Internals at Practical Level

You do not need kernel developer depth.
You need operational understanding.

### 7.1 What LSASS Does

- Enforces local security policy.
- Hosts authentication packages.
- Creates logon sessions.
- Manages credential material needed for auth workflows.

### 7.2 Authentication Packages You Should Recognize

- `msv1_0` for NTLM-related operations.
- `kerberos` for Kerberos ticket processing.
- `wdigest` legacy behavior context.
- `tspkg` and `ssp` package interactions.
- `cloudap` on modern hybrid endpoints.

### 7.3 Logon Sessions

Each logon session has a LUID.
Different logon types create different exposure patterns.

Common logon types:

- Type 2 interactive.
- Type 3 network.
- Type 4 batch.
- Type 5 service.
- Type 10 remote interactive (RDP).

### 7.4 Why LSASS Is a Prime Target

- Concentrates high-value auth material.
- Includes artifacts for multiple users on shared systems.
- Often contains privileged session data on admin workstations.

### 7.5 Practical Defender Insight

Not every LSASS access is malicious.
Security tools may inspect LSASS.
The task is to baseline known good access paths.
Alert on unknown binaries, suspicious parent-child chains, and abnormal command lines.

## 8. PPL and Credential Guard Impact

These controls shift attacker economics.

### 8.1 Protected Process Light (PPL)

What it does:

- Raises protection level for LSASS.
- Blocks many non-protected processes from reading LSASS memory.

Operational impact:

- Some legacy security tooling may break.
- Requires testing in phased rollout.

### 8.2 Credential Guard

What it does:

- Isolates secrets using virtualization-based security.
- Reduces direct access to reusable credential material.

Operational impact:

- Strongly improves resistance to common credential dumping paths.
- Requires hardware/firmware compatibility planning.

### 8.3 Important Caveat

Neither control is magic.
Attackers may pivot to:

- Browser/session token theft.
- Phishing and adversary-in-the-middle.
- Delegation abuse and relay where configuration is weak.

### 8.4 Defender Rollout Checklist

- Inventory endpoint hardware support.
- Pilot in low-risk OU.
- Validate EDR compatibility.
- Measure helpdesk impact.
- Expand in phases.
- Monitor credential access telemetry before and after.

## 9. Dumping Approaches (Conceptual, Defender-Aware)

This section explains categories, not step-by-step misuse instructions.
Use for detection engineering and authorized lab validation.

### 9.1 API-Based Access

Concept:

- Process obtains handle to LSASS.
- Reads memory via standard Windows APIs.

Defender telemetry:

- Process access events to LSASS.
- Unusual call stacks and unsigned tools.
- Suspicious privilege enablement patterns.

### 9.2 Minidump-Based Collection

Concept:

- Process memory dumped to file for offline parsing.

Defender telemetry:

- Dump file creation in unusual directories.
- Command lines invoking dump behaviors.
- Non-debug tools producing dump artifacts.

### 9.3 LOLBin and Built-In Utility Abuse

Concept:

- Legitimate binaries used outside intended admin purpose.

Defender telemetry:

- Parent-child anomalies.
- Rare command-line argument combinations.
- Execution by non-admin baselines.

### 9.4 Driver or Kernel-Assisted Paths

Concept:

- Elevated techniques bypassing user-mode protections.

Defender telemetry:

- Unsigned or vulnerable driver loads.
- Service creation anomalies.
- Kernel event correlation and EDR kernel sensors.

### 9.5 Defensive Design Principle

Detect behavior, not tool names.
Tool names change.
Behavior patterns persist.

## 10. Kerberos Ticket Harvesting and Abuse Context

Kerberos is safer than NTLM when configured well.
But ticket misuse still matters.

### 10.1 Ticket Basics Refresher

- User authenticates and receives TGT.
- TGT requests TGS for services.
- Service accepts TGS for access.

### 10.2 Harvesting Context

- Tickets can be enumerated in session caches.
- Shared admin jump hosts increase risk.
- Long ticket lifetimes increase replay window.

### 10.3 Abuse Context (High Level)

- Ticket replay under certain conditions.
- Service ticket cracking in kerberoast workflows.
- Delegation abuse for lateral movement.

### 10.4 Defender Priorities

- AES-only Kerberos where possible.
- Reduce service account privilege.
- Prefer gMSA for managed secrets.
- Monitor unusual TGS request volume and patterns.

## 11. Browser and Session Token Harvesting Basics

Modern breaches often pivot through browser state.

### 11.1 Why Browser Artifacts Matter

- SSO tokens may grant app access without password re-entry.
- Cloud admin consoles are browser-heavy.
- Endpoint compromise can become identity compromise quickly.

### 11.2 Typical Local Artifacts

- Profile databases.
- Cookie stores.
- Local state encryption metadata.
- Downloaded auth flows and temporary caches.

### 11.3 Defensive Strategies

- Harden browser policies.
- Block password saving for privileged groups.
- Require re-auth for sensitive actions.
- Bind sessions to device posture.

### 11.4 IR Notes

When token theft is suspected:

- Revoke sessions centrally.
- Rotate high-impact credentials.
- Investigate endpoint compromise root cause.

## 12. Detection Map

This map links activity category to telemetry.
Use it to design detections in SIEM, EDR, and native logs.

### 12.1 Core Windows Event IDs

| Event ID | Source | Meaning | Credential Harvesting Relevance |
|---|---|---|---|
| 4624 | Security | Successful logon | Track unusual logon types and source systems |
| 4625 | Security | Failed logon | Brute attempts, password spray indicators |
| 4634 | Security | Logoff | Session lifecycle context |
| 4648 | Security | Logon with explicit credentials | RunAs and alternate creds patterns |
| 4672 | Security | Special privileges assigned | Privileged session start correlation |
| 4688 | Security | Process creation | Command-line based detection foundation |
| 4697 | Security | Service installed | Suspicious persistence or tool staging |
| 4698 | Security | Scheduled task created | Potential collection automation |
| 4703 | Security | Token rights adjusted | Privilege use escalation signals |
| 4719 | Security | Audit policy changed | Defense evasion precursor |
| 4720 | Security | User account created | Post-compromise abuse context |
| 4728 | Security | Added to privileged group | Credential abuse objective indicator |
| 4768 | Security | Kerberos TGT request | Baseline and anomaly detection |
| 4769 | Security | Kerberos service ticket request | Kerberoast and unusual SPN targeting |
| 4771 | Security | Kerberos pre-auth failed | Spray and misconfig signals |
| 4776 | Security | NTLM authentication attempt | Legacy auth and relay context |
| 4798 | Security | Local group membership enumerated | Recon before credential ops |
| 4799 | Security | Local group member listed | Same as above |
| 5140 | Security | Network share accessed | Lateral movement evidence |
| 5156 | Security | WFP allowed connection | Network path correlation |

### 12.2 Sysmon Signals (If Deployed)

| Sysmon ID | Meaning | Relevance |
|---|---|---|
| 1 | Process create | Suspicious tooling and arguments |
| 3 | Network connection | Unexpected auth traffic destinations |
| 7 | Image loaded | Suspicious module loads in collector process |
| 8 | CreateRemoteThread | Injection paths tied to collection |
| 10 | Process access | Critical for LSASS handle access visibility |
| 11 | File create | Dump file creation monitoring |
| 12/13/14 | Registry events | Security control tampering |
| 22 | DNS query | WPAD and odd name resolution behavior |

### 12.3 Defender for Endpoint or EDR Concepts

- LSASS access by unknown binaries.
- Credential dumping behavior analytics.
- Suspicious use of built-in tools for dump creation.
- Token manipulation anomalies.
- Browser credential store access by non-browser processes.

### 12.4 Network Telemetry Signals

- LLMNR or NBT-NS poisoning patterns.
- Sudden WPAD responses from non-approved hosts.
- NTLM auth spikes to unusual systems.
- LDAP binds over unsigned channels.

### 12.5 Process and Command Indicators (Defender Framing)

Watch for:

- Unexpected process opening LSASS with high access rights.
- Dump-like file names in temp or public paths.
- Use of debugging privileges by non-admin baseline users.
- LOLBin invocations with uncommon arguments.

Use allowlists carefully.
Many enterprise tools are noisy.
Tune by signer, path, parent process, and user role.

## 13. Hardening Map

This section is intentionally operational.
Use it as a security roadmap.

### 13.1 Identity Hygiene

- Enforce strong password policy and banned password lists.
- Use MFA everywhere feasible.
- Prefer phishing-resistant MFA for admins.
- Limit standing privileged accounts.
- Use just-in-time elevation models.

### 13.2 Local Admin Control

- Deploy Windows LAPS.
- Ensure unique local admin passwords per host.
- Rotate frequently and audit retrieval events.

### 13.3 Service Account Hardening

- Migrate eligible services to gMSA.
- Remove interactive logon rights from service accounts.
- Scope service rights narrowly.
- Rotate non-gMSA service account passwords on schedule.

### 13.4 Tiering and Administrative Boundaries

- Define Tier-0, Tier-1, Tier-2 clearly.
- Prevent lower-tier admin accounts from logging into higher-tier systems.
- Use PAWs for privileged administration.
- Block internet browsing from privileged admin endpoints.

### 13.5 Protocol Hardening

- Disable or restrict NTLM where possible.
- Require SMB signing.
- Require LDAP signing and channel binding.
- Disable LLMNR and legacy name resolution if possible.
- Validate IPv6 security posture rather than ignoring IPv6.

### 13.6 Endpoint Hardening

- Enable LSASS protection (PPL).
- Deploy Credential Guard where supported.
- Use ASR rules for credential theft mitigation.
- Block unsigned script execution where feasible.
- Remove local admin from standard users.

### 13.7 Monitoring and Response Readiness

- Collect Security logs centrally.
- Deploy Sysmon with tuned config.
- Retain EDR telemetry long enough for investigations.
- Build detections mapped to ATT&CK techniques.
- Run purple team validation quarterly.

## 14. Practical Labs (PowerShell and Native Commands)

Important:

- Run labs only in isolated and authorized lab environments.
- Snapshot VMs before risky labs.
- Record both success and failure outputs.
- Compare offensive action with defensive telemetry.

### Lab 01 - Baseline Current Credential Context on a Client

Goal:

- Understand what auth context exists on a normal endpoint.

Commands:

```powershell
whoami /all
klist
cmdkey /list
Get-ChildItem "$env:APPDATA\Microsoft\Credentials" -Force
Get-ChildItem "$env:LOCALAPPDATA\Microsoft\Credentials" -Force
```

Expected outcomes:

- `whoami /all` shows group and privilege context.
- `klist` shows Kerberos tickets if domain-authenticated.
- `cmdkey /list` may show stored credentials.
- Credential directories exist and contain blobs.

Defender notes:

- Baseline normal artifact presence.
- Build allowlist for expected admin utilities.

### Lab 02 - Compare Local vs Domain Logon Behavior

Goal:

- Observe differences between local and domain auth contexts.

Commands:

```powershell
whoami
hostname
echo %USERDOMAIN%
echo %LOGONSERVER%
klist
```

Expected outcomes:

- Domain logon shows domain context and likely Kerberos cache.
- Local logon may not have domain ticket cache.

Defender notes:

- Helps triage suspicious sessions correctly.

### Lab 03 - Generate Authentication Telemetry Intentionally

Goal:

- Create known-good events for SIEM validation.

Commands:

```powershell
runas /user:LAB\TestUser cmd
```

Then intentionally fail one auth attempt and succeed one attempt.

Expected outcomes:

- Event 4648 generated for explicit credential use.
- Event 4625 for failed logon.
- Event 4624 for successful logon.

Defender notes:

- Confirm ingestion pipeline and field parsing.

### Lab 04 - Kerberos Ticket Lifecycle Observation

Goal:

- See ticket cache changes across service access.

Commands:

```powershell
klist purge
klist
dir \\fileserver.lab.local\share
klist
```

Expected outcomes:

- Initial cache is reduced after purge.
- Accessing SMB share triggers service ticket acquisition.
- `klist` shows additional TGS entries.

Defender notes:

- Correlate with 4768 and 4769 on DC.

### Lab 05 - Enumerate Browser Credential Storage Paths

Goal:

- Identify where browser auth artifacts reside.

Commands:

```powershell
Get-ChildItem "$env:LOCALAPPDATA\Google\Chrome\User Data" -Force
Get-ChildItem "$env:APPDATA\Mozilla\Firefox\Profiles" -Force
Get-ChildItem "$env:LOCALAPPDATA\Microsoft\Edge\User Data" -Force
```

Expected outcomes:

- Browser profile directories are visible.
- Databases and local state files are present.

Defender notes:

- Build file access auditing for sensitive profile artifacts.

### Lab 06 - Windows Vault and Stored Credential Review

Goal:

- Understand user-saved credential surface.

Commands:

```powershell
cmdkey /list
rundll32 keymgr.dll,KRShowKeyMgr
```

Expected outcomes:

- `cmdkey` lists stored target entries if present.
- GUI vault manager may show saved credentials.

Defender notes:

- Restrict saved credentials for privileged accounts.

### Lab 07 - DPAPI Basics with a Safe Test Secret

Goal:

- Understand user/machine context binding in DPAPI.

Commands:

```powershell
$secret = Read-Host "Enter lab-only secret"
$secure = ConvertTo-SecureString $secret -AsPlainText -Force
$blob = ConvertFrom-SecureString $secure
$blob | Set-Content "$env:TEMP\dpapi_test.txt"
$readBlob = Get-Content "$env:TEMP\dpapi_test.txt"
$secure2 = ConvertTo-SecureString $readBlob
[System.Net.NetworkCredential]::new('', $secure2).Password
```

Expected outcomes:

- Secret can be decrypted by same user context.
- Moving blob to different user context usually fails.

Defender notes:

- Demonstrates why user context compromise is high impact.

### Lab 08 - Check LSASS Protection and Credential Guard Status

Goal:

- Verify endpoint hardening state.

Commands:

```powershell
Get-ItemProperty "HKLM:\SYSTEM\CurrentControlSet\Control\Lsa" | Select-Object RunAsPPL, LsaCfgFlags
Get-CimInstance -ClassName Win32_DeviceGuard -Namespace root\Microsoft\Windows\DeviceGuard
systeminfo | findstr /i "Virtualization-based security"
```

Expected outcomes:

- Registry values show whether LSASS protection is configured.
- Device Guard CIM output indicates Credential Guard/VBS state.

Defender notes:

- Feed status into compliance dashboard.

### Lab 09 - Safe Minidump Workflow on Non-Sensitive Process

Goal:

- Understand dump telemetry without touching LSASS.

Commands:

```powershell
Start-Process notepad
$p = Get-Process notepad | Select-Object -First 1
"PID: $($p.Id)"
New-Item -ItemType Directory -Path "$env:TEMP\dumps" -Force | Out-Null
```

Then create a dump using approved internal tooling in lab policy.
Do not dump LSASS in this exercise.

Expected outcomes:

- A dump file appears in `$env:TEMP\dumps`.
- Sysmon Event ID 11 (if enabled) records file creation.

Defender notes:

- Validate dump-file detection logic safely.

### Lab 10 - Identify NTLM Exposure and Legacy Protocol Use

Goal:

- Assess whether systems still rely on NTLM.

Commands:

```powershell
Get-WinEvent -LogName Security -FilterXPath "*[System[(EventID=4776)]]" -MaxEvents 20
Get-SmbServerConfiguration | Select-Object EnableSMB1Protocol, RequireSecuritySignature
Get-SmbClientConfiguration | Select-Object RequireSecuritySignature
```

Expected outcomes:

- Recent NTLM events visible if NTLM is active.
- SMB signing settings are clear.

Defender notes:

- Prioritize hosts with unsigned SMB acceptance.

### Lab 11 - Audit Relay Prerequisites (Defender Checklist in Command Form)

Goal:

- Identify misconfigurations that make relay easier.

Commands:

```powershell
Get-ItemProperty "HKLM:\SYSTEM\CurrentControlSet\Services\LanmanServer\Parameters" | Select-Object RequireSecuritySignature, EnableSecuritySignature
Get-ItemProperty "HKLM:\SYSTEM\CurrentControlSet\Services\LDAP" -ErrorAction SilentlyContinue
nltest /dsgetdc:lab.local
```

Expected outcomes:

- SMB signature requirements can be validated quickly.
- Domain controller discovery confirms identity path.

Defender notes:

- Turn findings into GPO remediation tasks.

### Lab 12 - Observe Name Resolution Fallback Behavior

Goal:

- Understand when LLMNR/NBT-NS might occur.

Commands:

```powershell
ipconfig /all
Resolve-DnsName doesnotexist.lab.local -ErrorAction SilentlyContinue
nbtstat -n
```

Expected outcomes:

- DNS failure behavior becomes visible.
- NetBIOS local name table appears via `nbtstat`.

Defender notes:

- Supports risk analysis for poisoning exposure.

### Lab 13 - LAPS and Local Admin Hygiene Validation

Goal:

- Confirm local admin password randomization strategy.

Commands:

```powershell
Get-LocalUser | Where-Object { $_.Name -match "Administrator|Admin" }
Get-ItemProperty "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\LAPS" -ErrorAction SilentlyContinue
gpresult /r
```

Expected outcomes:

- Local admin accounts inventoried.
- LAPS policy presence is visible in registry/GPO result.

Defender notes:

- Remediate hosts missing LAPS policy.

### Lab 14 - Build a Quick Credential Exposure Report Script

Goal:

- Automate a first-pass host review.

Commands:

```powershell
$report = [ordered]@{}
$report.Hostname = $env:COMPUTERNAME
$report.User = whoami
$report.Domain = $env:USERDOMAIN
$report.LogonServer = $env:LOGONSERVER
$report.LSASSProtection = (Get-ItemProperty "HKLM:\SYSTEM\CurrentControlSet\Control\Lsa" -ErrorAction SilentlyContinue).RunAsPPL
$report.CredentialGuard = (Get-CimInstance -ClassName Win32_DeviceGuard -Namespace root\Microsoft\Windows\DeviceGuard -ErrorAction SilentlyContinue).SecurityServicesRunning
$report.SMBServerSigningRequired = (Get-SmbServerConfiguration).RequireSecuritySignature
$report.SMBClientSigningRequired = (Get-SmbClientConfiguration).RequireSecuritySignature
$report.StoredCredCount = (cmdkey /list | Select-String "Target:").Count
$report | Format-List
```

Expected outcomes:

- You get a compact credential exposure posture snapshot.

Defender notes:

- Run weekly and diff over time.

### Lab 15 - Simulate Incident Response for Suspected Credential Theft

Goal:

- Practice responder workflow under time pressure.

Commands:

```powershell
Get-Date
whoami
query user
tasklist /v
Get-WinEvent -LogName Security -MaxEvents 200 | Where-Object { $_.Id -in 4624,4625,4648,4672,4688,4768,4769,4776 }
```

Expected outcomes:

- Rapid context collection for initial triage.

Defender notes:

- Document exact timeline and account impact.

### Lab 16 - Validate ASR Rule Posture for Credential Theft Controls

Goal:

- Verify if ASR policies relevant to credential theft are active.

Commands:

```powershell
Get-MpPreference | Select-Object AttackSurfaceReductionRules_Ids, AttackSurfaceReductionRules_Actions
Get-MpComputerStatus | Select-Object AMServiceEnabled, RealTimeProtectionEnabled, IsTamperProtected
```

Expected outcomes:

- ASR state becomes visible for host hardening review.

Defender notes:

- Align ASR policy with endpoint risk tier.

## 15. Troubleshooting Guide

Credential harvesting training often fails for simple reasons.
Use this section before blaming tools.

### 15.1 No Kerberos Tickets Visible

Possible causes:

- Logged in with local account.
- No domain resource accessed yet.
- Clock skew prevents ticket issuance.

Checks:

- `echo %USERDOMAIN%`
- `klist`
- `w32tm /query /status`

### 15.2 Expected Events Not in SIEM

Possible causes:

- Audit policy not enabled.
- Log forwarding misconfigured.
- Parser field mapping broken.

Checks:

- `auditpol /get /category:*`
- Validate Windows Event Forwarding subscriptions.
- Compare raw XML with parser output.

### 15.3 LSASS Protection Claims Do Not Match Reality

Possible causes:

- Registry key set but reboot pending.
- Unsupported hardware for VBS features.
- GPO conflict between OUs.

Checks:

- Reboot and retest.
- Review Device Guard CIM output.
- Validate resultant set of policy.

### 15.4 Browser Artifacts Missing

Possible causes:

- Browser not used by that account.
- Profiles in non-default path.
- Roaming profiles or profile cleanup policy.

Checks:

- Confirm active profile path.
- Check enterprise browser policy.
- Validate file ACL visibility.

### 15.5 Dump Detection Too Noisy

Possible causes:

- Legitimate crash dump tooling.
- EDR or support tools creating memory snapshots.
- Developer machines producing expected dumps.

Tuning ideas:

- Filter known signer and path combinations.
- Require suspicious parent process or argument pattern.
- Use host role context in detection logic.

## 16. OPSEC Mistakes and How to Avoid Them

This section helps both red and blue teams.
Red teams avoid operational failure.
Blue teams understand attacker friction points.

### 16.1 Common Red Team OPSEC Mistakes

- Running noisy tooling on day one.
- Collecting far more credential data than needed.
- Reusing infrastructure indicators.
- Ignoring endpoint telemetry before actions.
- Executing from user desktop paths.
- Leaving dumps or scripts behind.
- Not cleaning test artifacts.
- Triggering account lockouts via poor spray discipline.
- Overusing one account from many hosts.
- Ignoring business-hour baselines.

### 16.2 Better Red Team Habits

- Define minimal evidence goals.
- Stage in memory when policy allows and legal terms permit.
- Coordinate with white team if safety controls trigger.
- Use deterministic cleanup checklists.
- Map each action to expected telemetry before execution.

### 16.3 Common Blue Team OPSEC Mistakes

- Blocking tool names instead of behaviors.
- Treating every LSASS touch as malicious.
- Ignoring identity context in alerts.
- Not correlating endpoint and DC events.
- Tuning only for one red team playbook.
- Letting exceptions grow without expiry.

### 16.4 Better Blue Team Habits

- Baseline by host role.
- Correlate logon, process, and network signals.
- Use risk scoring rather than single-event alerting.
- Retest detections after major Windows updates.
- Validate controls with regular labs.

## 17. Attack-Defend Walkthroughs

Use these mini-scenarios to link offensive and defensive thinking.

### 17.1 Scenario A - Phished User on Standard Workstation

Attacker path summary:

- User enters password into fake portal.
- Attacker logs in and accesses internal resources.
- Browser session persistence may reduce password prompts.

Defender focus:

- Detect impossible travel and risky sign-ins.
- Force MFA step-up for sensitive resources.
- Revoke sessions quickly.

### 17.2 Scenario B - Local Admin on Shared IT Tooling Host

Attacker path summary:

- Local admin compromise on jump-like host.
- Presence of multiple admin sessions increases credential exposure.
- Potential token and ticket theft opportunities.

Defender focus:

- Do not allow tier mixing on shared hosts.
- Enforce PAW and restricted admin workflows.
- Monitor privileged logon types and host patterns.

### 17.3 Scenario C - Legacy NTLM Dependencies

Attacker path summary:

- Name resolution poisoning captures NTLM challenge-response.
- Relay opportunities exist where signing absent.

Defender focus:

- Identify and remove legacy dependencies.
- Enforce signing and binding.
- Monitor relay-like auth chains.

### 17.4 Scenario D - Browser Token Theft on Hybrid Admin Endpoint

Attacker path summary:

- Endpoint malware accesses browser profile state.
- Token replay against cloud admin portal.

Defender focus:

- Device-bound conditional access.
- Session token revocation and re-auth policies.
- Endpoint isolation and full forensics.

## 18. Interview Questions by Level

Use this section for self-test.
Answers are concise and practical.

### 18.1 Beginner Level

Q1: What is credential harvesting?
A1: Collecting authentication material that can be reused for access.

Q2: Name three credential artifact types.
A2: Passwords, NTLM hashes, Kerberos tickets.

Q3: Why is LSASS important?
A3: It manages authentication packages and holds sensitive auth material.

Q4: What does `klist` show?
A4: Kerberos ticket cache for the current logon context.

Q5: What is LAPS used for?
A5: Unique, rotating local admin passwords per endpoint.

Q6: Why is SMB signing relevant to relay attacks?
A6: Required signing can block many NTLM relay paths.

Q7: What is the difference between local and domain accounts?
A7: Local accounts are host-scoped, domain accounts are centrally managed and broader.

Q8: Why should privileged admins avoid daily browsing?
A8: Browser compromise on privileged sessions can lead to high-impact token theft.

Q9: What event ID commonly shows process creation?
A9: Security 4688.

Q10: Why is authorization mandatory for this testing?
A10: Credential data is sensitive and unauthorized collection is illegal and harmful.

### 18.2 Intermediate Level

Q11: What is the practical difference between a password and an NTLM hash?
A11: A password is human-readable secret; NT hash is derived material used in NTLM auth.

Q12: Why can disabling NTLM be hard in enterprises?
A12: Legacy systems and third-party apps often still depend on it.

Q13: What does Credential Guard primarily protect against?
A13: Direct theft of reusable secrets from standard OS memory paths.

Q14: Why is ticket lifetime important?
A14: Longer lifetimes increase the window for ticket replay abuse.

Q15: Which event IDs are key for Kerberos request monitoring?
A15: 4768 and 4769.

Q16: What is one sign of potential kerberoasting?
A16: Unusual spikes of TGS requests for many SPNs from one host/account.

Q17: Why do defenders correlate 4624 with 4688?
A17: To link identity logons to suspicious process execution.

Q18: What is a common false positive source in LSASS access alerts?
A18: Legitimate EDR, AV, or support diagnostics tooling.

Q19: How does tiering reduce credential theft risk?
A19: It prevents high-value credentials from appearing on low-trust systems.

Q20: What is a simple first hardening win on endpoints?
A20: Remove local admin rights and deploy LAPS.

### 18.3 Advanced Level

Q21: Why is behavior-based detection better than tool-name detection?
A21: Attackers rename and recompile tools, but behaviors remain similar.

Q22: How does logon type affect credential exposure?
A22: Different logon types cache different materials and change theft opportunities.

Q23: Why is token theft often under-prioritized?
A23: Teams focus on passwords/hashes and miss active session abuse.

Q24: What makes browser token theft especially dangerous in hybrid identity?
A24: It can bridge endpoint compromise into cloud control planes quickly.

Q25: Why can strict ASR policies fail in rollout?
A25: Operational friction and app compatibility issues without phased exceptions.

Q26: What telemetry triangle is most useful for credential theft detection?
A26: Process, identity, and network correlation.

Q27: How do PAWs help beyond malware prevention?
A27: They reduce where privileged tokens ever exist.

Q28: Why is relay risk an architecture issue, not just an endpoint issue?
A28: It depends on protocol trust boundaries across many systems.

Q29: What is the value of purple team validation here?
A29: It proves controls detect real behavior instead of checklist compliance.

Q30: Why should defenders track authentication method drift over time?
A30: New legacy dependencies can silently reintroduce old attack surface.

### 18.4 Expert and Leadership Level

Q31: Which controls give best risk reduction in first 90 days?
A31: LAPS, SMB signing, privileged tiering, MFA hardening, and endpoint telemetry quality.

Q32: What metric indicates improving credential theft resilience?
A32: Reduced privileged session sprawl and faster validated detection-to-response time.

Q33: How do you prioritize remediation when business apps require NTLM?
A33: Segment, monitor tightly, require signing, and plan phased migration.

Q34: What governance pattern helps prevent control regression?
A34: Time-bound security exceptions with owner, expiry, and review cadence.

Q35: How do you communicate credential theft risk to executives?
A35: Translate technical paths into business blast radius and downtime scenarios.

Q36: Why do many organizations fail at this despite tools?
A36: Identity architecture debt, weak privilege boundaries, and incomplete telemetry integration.

Q37: What is the strategic role of identity threat detection and response?
A37: Continuous monitoring of auth anomalies across endpoint, AD, and cloud identity.

Q38: Where do tabletop exercises fail most often?
A38: Session revocation sequencing, ownership clarity, and comms under pressure.

Q39: What is a realistic blue team maturity target?
A39: Detect suspicious credential access within minutes and contain affected identities fast.

Q40: What is the long-term objective?
A40: Make credential theft low-value and high-cost for attackers.

## 19. Quick Checklists

Use these during assessments, hardening sprints, and incidents.

### 19.1 Red Team Pre-Action Checklist (Authorized Labs)

- Scope and legal authorization verified.
- Data minimization plan approved.
- High-risk systems excluded unless approved.
- Telemetry expectations documented.
- Cleanup plan prepared.
- Evidence storage encrypted.

### 19.2 Blue Team Daily Hygiene Checklist

- Critical logs ingesting successfully.
- Privileged group changes reviewed.
- New local admins investigated.
- LSASS access alerts triaged.
- NTLM usage trend monitored.
- Failed logon spikes investigated.

### 19.3 Weekly Hardening Checklist

- LAPS coverage report reviewed.
- gMSA adoption progress tracked.
- SMB signing compliance checked.
- LDAP signing/channel binding validated.
- ASR policy drift reviewed.
- Privileged session exposure reviewed.

### 19.4 Monthly Assurance Checklist

- Purple team exercise executed.
- Detection precision/recall measured.
- Exception list expired entries removed.
- Incident playbook tested.
- IR contacts validated.
- Backup and recovery tested.

## 20. Credential Harvesting Response Playbook

This is a concise, practical playbook.
Adapt to your incident response framework.

### 20.1 Trigger Conditions

- Alert of suspicious LSASS access.
- Unusual Kerberos ticket request patterns.
- Suspected browser token theft.
- Confirmed phishing credential submission.
- NTLM relay-like telemetry sequence.

### 20.2 Phase 1 - Triage

- Identify impacted host and account.
- Determine whether privileged identity involved.
- Collect volatile context safely.
- Preserve critical logs and EDR artifacts.
- Assign incident severity.

### 20.3 Phase 2 - Containment

- Isolate impacted endpoints.
- Disable or reset affected accounts.
- Revoke active sessions and tokens.
- Block known malicious infrastructure.
- Increase monitoring around identity systems.

### 20.4 Phase 3 - Eradication

- Remove malware and persistence.
- Patch exploited vulnerabilities.
- Close protocol misconfigurations.
- Remove unauthorized accounts and tasks.
- Validate LSASS, ASR, and EDR protection status.

### 20.5 Phase 4 - Recovery

- Restore systems from trusted state if needed.
- Rotate service account credentials.
- Validate business-critical auth paths.
- Monitor for re-entry behavior.

### 20.6 Phase 5 - Lessons Learned

- Document root cause and control gaps.
- Update detection content.
- Update hardening roadmap.
- Run tabletop to validate new process.

### 20.7 Emergency Actions for High-Risk Identity Compromise

- Immediately disable known compromised privileged accounts.
- Revoke Kerberos tickets where feasible through account resets.
- Rotate KRBTGT only with formal domain recovery planning.
- Notify leadership with business impact estimate.
- Preserve forensic integrity while moving quickly.

## 21. Defender-Centric Command Reference

This is a compact command catalog for daily operations.

### 21.1 Identity and Logon Context

```powershell
whoami /all
quser
qwinsta
echo %LOGONSERVER%
```

### 21.2 Kerberos and NTLM Visibility

```powershell
klist
klist sessions
Get-WinEvent -LogName Security -FilterXPath "*[System[(EventID=4768 or EventID=4769 or EventID=4776)]]" -MaxEvents 50
```

### 21.3 Process and Privilege Context

```powershell
tasklist /v
Get-Process | Sort-Object CPU -Descending | Select-Object -First 20
whoami /priv
```

### 21.4 Endpoint Protection State

```powershell
Get-MpComputerStatus
Get-MpPreference
Get-CimInstance -ClassName Win32_DeviceGuard -Namespace root\Microsoft\Windows\DeviceGuard
```

### 21.5 Network and Name Resolution

```powershell
ipconfig /all
arp -a
route print
Resolve-DnsName wpad -ErrorAction SilentlyContinue
```

## 22. Threat Modeling Template for Credential Harvesting

Use this lightweight template per business unit.

### 22.1 Asset Inventory Questions

- Which systems host privileged sessions?
- Which systems run high-value service accounts?
- Which systems still require NTLM?
- Which endpoints have browser access to admin consoles?

### 22.2 Exposure Questions

- Are local admin passwords unique?
- Is SMB signing universally required?
- Are privileged accounts restricted to PAWs?
- Are browser password storage policies enforced?

### 22.3 Detection Questions

- Can we detect suspicious LSASS access in under 5 minutes?
- Can we correlate 4688 with user and network context?
- Can we identify unusual 4769 patterns quickly?
- Can we detect suspicious vault or browser artifact access?

### 22.4 Response Questions

- How quickly can we revoke sessions org-wide?
- Who can authorize emergency account disablement?
- Do we have tested comms for business leaders?
- Are forensic collection procedures rehearsed?

## 23. Common Myths

Myth: "Credential dumping is blocked if AV is installed."
Reality: AV alone is not enough without hardening and detection quality.

Myth: "Kerberos means no credential theft risk."
Reality: Tickets and tokens can still be abused.

Myth: "Only Domain Admin accounts matter."
Reality: Standard users may hold high-value app and cloud access.

Myth: "If we disable SMBv1, we are safe from relay."
Reality: Relay risk depends on signing, binding, and protocol design.

Myth: "Credential Guard solves everything."
Reality: It helps significantly but does not stop phishing or token theft.

## 24. Maturity Roadmap

### 24.1 Level 1 - Foundational

- Centralize logs.
- Enforce MFA for remote access.
- Deploy LAPS.
- Remove obvious local admin sprawl.

### 24.2 Level 2 - Structured

- Enforce SMB signing and LDAP signing.
- Disable unnecessary legacy protocols.
- Deploy Sysmon with tuned rules.
- Implement initial privileged tiering.

### 24.3 Level 3 - Advanced

- Roll out Credential Guard and LSASS protection broadly.
- Adopt gMSA for service accounts.
- Enforce PAW for privileged operations.
- Implement behavior-based detections with response automation.

### 24.4 Level 4 - Optimized

- Continuous purple team validation.
- Identity risk-based access controls.
- Fast token/session revocation workflows.
- Governance with measurable exception reduction.

## 25. End-to-End Review Flow

Use this flow during exam prep or team workshops.

Step 1:

- Identify credential artifact types on target host role.

Step 2:

- Map likely collection paths available to attacker.

Step 3:

- Check hardening controls present and missing.

Step 4:

- Validate telemetry coverage for each path.

Step 5:

- Simulate one safe lab action.

Step 6:

- Confirm alert quality and triage time.

Step 7:

- Document remediation and detection tuning.

Step 8:

- Repeat quarterly and compare trend metrics.

## 26. Extended Interview Drill Bank

Use these rapid prompts for group study.

### 26.1 Rapid Prompts 01-20

1. Define credential material in one sentence.
2. Name two reusable vs non-reusable artifacts.
3. Explain why logon type matters.
4. Give one reason NTLM survives in enterprises.
5. Name one telemetry source for process access.
6. Why does time sync matter for Kerberos?
7. What is one sign of possible relay activity?
8. Why are jump hosts high risk for credential exposure?
9. Name one control that reduces local admin blast radius.
10. What does event 4648 indicate?
11. Why can browser cookies be high-value?
12. What does PAW stand for?
13. Why is least privilege not enough alone?
14. Give one reason to adopt gMSA.
15. Why are exceptions dangerous without expiry?
16. What is one downside of over-alerting on LSASS access?
17. Why should SOC and IAM teams collaborate here?
18. What is one metric for incident response quality?
19. Why do attackers target service accounts?
20. Why does segmentation matter for credential theft?

### 26.2 Rapid Prompts 21-40

21. Difference between authentication and authorization?
22. Why correlate endpoint and DC logs?
23. What does event 4769 represent?
24. Name a practical first-week hardening task.
25. What is session revocation and why important?
26. Why is data minimization required in red team ops?
27. Name one false positive source in dump detection.
28. Why can cloud compromise start from endpoint malware?
29. What does LAPS not solve?
30. Why might disabling NTLM break apps?
31. What is the role of ASR in this area?
32. Why does privileged browsing increase risk?
33. What is one sign of credential stuffing internally?
34. How does gMSA improve operations and security?
35. Why do attackers like unattended scripts with secrets?
36. What is one use of event 4688 in hunts?
37. Why should incident playbooks be exercised quarterly?
38. What is one danger of broad Domain Admin membership?
39. Why do we care about command-line telemetry?
40. What is one reason to track auth protocol drift?

## 27. Quick Self-Assessment Quiz

Mark each statement True or False.

1. Kerberos tickets are never useful to attackers.
2. Local admin password reuse can enable lateral movement.
3. Event 4688 is unrelated to credential theft hunting.
4. LSASS protection can reduce common memory theft paths.
5. Browser session tokens can matter as much as passwords.
6. SMB signing has no effect on relay risk.
7. gMSA helps reduce service account secret management risk.
8. Phishing-resistant MFA is valuable for privileged users.
9. Data minimization is optional in authorized testing.
10. Detection tuning should include host role context.

Answer key:

1: False
2: True
3: False
4: True
5: True
6: False
7: True
8: True
9: False
10: True

## 28. Appendix A - Event Mapping by Phase

Phase: Initial access through credential capture attempt

- 4625 spikes from one source.
- 4648 from unusual process chains.
- 4688 suspicious launcher behavior.

Phase: Local credential discovery

- 4688 for vault or credential listing tools.
- Sysmon 10 for sensitive process access.
- Sysmon 11 for dump-like file writes.

Phase: Lateral movement using harvested material

- 4624 type 3 or 10 anomalies.
- 4776 NTLM attempts from unusual hosts.
- 5140 share access from atypical source.

Phase: Privilege escalation and persistence

- 4672 privileged logon assignments.
- 4728 privileged group additions.
- 4697 or 4698 suspicious service/task creation.

## 29. Appendix B - Hardening Validation Questions

Identity:

- Are privileged accounts separate from daily-use accounts?
- Is MFA enforced for all remote and admin flows?
- Are stale accounts disabled promptly?

Endpoint:

- Is Credential Guard active on supported endpoints?
- Is LSASS protection enabled and verified?
- Are ASR rules in block mode where safe?

Network:

- Is SMB signing required everywhere possible?
- Is LDAP signing/channel binding enforced?
- Are LLMNR/NBT-NS risks addressed?

Operations:

- Are security exceptions tracked with expiry?
- Is detection coverage validated by exercises?
- Is incident response playbook tested regularly?

## 30. Appendix C - Sample 30/60/90 Day Plan

### First 30 days

- Build current-state inventory.
- Identify privileged identity paths.
- Validate log ingestion for core events.
- Launch LAPS gap remediation.

### Days 31-60

- Enforce SMB signing in staged rollout.
- Begin gMSA migration for top-risk services.
- Implement LSASS access detections with tuning.
- Pilot Credential Guard on compatible devices.

### Days 61-90

- Expand privileged tiering and PAW usage.
- Mature Kerberos anomaly detection.
- Run incident simulation focused on token theft.
- Publish executive risk and progress report.

## 31. Recap

Credential harvesting in AD is an ecosystem problem.
There is no single silver bullet.
Strong outcomes come from combined controls:

- Identity hygiene.
- Protocol hardening.
- Endpoint protection.
- High-quality telemetry.
- Fast incident response.

For exam prep:

- Understand artifact types deeply.
- Tie each attack path to a defensive control.
- Practice labs until outputs are predictable.
- Explain tradeoffs, not just commands.

## 32. References and Cross-Chapter Links

- [[04_Windows_AD/04_Authentication_Protocols_Windows]]
- [[04_Windows_AD/05_Kerberos_Deep_Dive]]
- [[04_Windows_AD/06_NTLM_and_Relay_Defense]]
- [[03_Windows_Internals/02_LSASS_and_Logon_Sessions]]
- [[07_Defensive_Operations/01_SIEM_Detection_Engineering]]
- [[07_Defensive_Operations/03_Incident_Response_Playbooks]]

---

## 33. Extra Drill: 150 One-Line Revision Cards

Use these as flashcards.

1. Credential harvesting means collecting auth artifacts.
2. Passwords are one artifact, not the only one.
3. NT hash is derived from password.
4. Kerberos uses tickets, not password on every request.
5. LSASS stores authentication package state.
6. Domain context determines blast radius.
7. Local admin reuse is dangerous.
8. LAPS breaks local password reuse.
9. SMB signing helps reduce relay risk.
10. LDAP signing helps protect directory binds.
11. Credential Guard isolates key secrets.
12. PPL raises LSASS protection level.
13. Token theft can bypass password resets temporarily.
14. Browser tokens can be high-value.
15. Vault entries may contain lateral movement clues.
16. Event 4688 is process creation.
17. Event 4648 indicates explicit credentials used.
18. Event 4768 is TGT request.
19. Event 4769 is service ticket request.
20. Event 4776 maps to NTLM auth attempts.
21. Event 4624 tracks successful logons.
22. Event 4625 tracks failed logons.
23. Event 4672 marks privileged logon context.
24. Event 4698 tracks task creation.
25. Event 4697 tracks service install.
26. Sysmon 10 helps detect sensitive process access.
27. Sysmon 11 helps detect suspicious file creation.
28. Sysmon 1 improves process visibility.
29. Sysmon 3 improves network visibility.
30. Detection should be behavior-based.
31. Tool names are easy to change.
32. Baselines reduce false positives.
33. Host role context matters.
34. Tiering keeps privileged creds off user workstations.
35. PAWs reduce privileged exposure surface.
36. gMSA helps service account hygiene.
37. Service account rights should be minimal.
38. Legacy protocols increase risk.
39. IPv6 must be secured, not ignored.
40. Phishing-resistant MFA is ideal for admins.
41. Session revocation is critical in response.
42. Token theft can impact cloud and on-prem.
43. Data minimization is required for ethical testing.
44. Written authorization is mandatory.
45. Evidence handling needs encryption.
46. Cleanup matters after labs.
47. Snapshots make lab recovery easier.
48. Clock skew breaks Kerberos.
49. `klist` is a basic investigation tool.
50. `whoami /all` shows token context.
51. `cmdkey /list` shows saved creds.
52. `auditpol` verifies audit settings.
53. `gpresult /r` helps confirm GPO application.
54. `Get-MpPreference` helps review ASR state.
55. `Get-CimInstance Win32_DeviceGuard` checks VBS info.
56. Not every LSASS access is malicious.
57. EDR tools may legitimately inspect LSASS.
58. Correlation beats single-event alerting.
59. SIEM parsing quality matters.
60. Exception governance needs expiry dates.
61. Shared jump hosts increase credential concentration.
62. Privileged browsing should be restricted.
63. Scheduled tasks can hide malicious automation.
64. Service creation can indicate persistence.
65. Dump files in temp paths can be suspicious.
66. Parent-child process chains are valuable signals.
67. Command-line logging improves investigations.
68. Kerberos anomalies may indicate roast activity.
69. Strong service secrets reduce crack feasibility.
70. NTLM reduction is a long-term program.
71. Endpoint isolation can stop active abuse.
72. IR speed matters more than perfect certainty.
73. High-confidence compromise needs decisive action.
74. Account lockout strategy must balance risk and availability.
75. Privileged group changes require immediate review.
76. Browser policy can reduce stored secret exposure.
77. Token binding and device checks raise attacker cost.
78. Security debt accumulates through legacy exceptions.
79. Purple teaming validates real detection capability.
80. Tabletop exercises expose response confusion.
81. Incident timelines need reliable time sources.
82. Centralized logs need retention planning.
83. Hunt content should evolve with Windows updates.
84. Defender tuning is never one-and-done.
85. Identity compromise is often business compromise.
86. Cloud admin sessions deserve extra protection.
87. Local user compromise can still be high impact.
88. Helpdesk workflows are social engineering targets.
89. Email gateways reduce but do not remove phishing risk.
90. Human reporting channels improve detection speed.
91. Threat modeling guides control prioritization.
92. Metrics should track reduction in privileged exposure.
93. Control rollout should be phased.
94. Pilot groups catch compatibility issues.
95. Security and IT ops must coordinate changes.
96. Domain controllers require extra monitoring depth.
97. Admin account separation is foundational.
98. JIT admin reduces standing privileges.
99. Clean source rebuild may be needed after severe incidents.
100. Forensics integrity must be preserved.
101. Hardening without validation is incomplete.
102. Detection without response is incomplete.
103. Response without communication fails at scale.
104. Executive reporting should map to business impact.
105. Risk acceptance should be explicit and time-bound.
106. Password managers reduce unsafe secret storage.
107. Scripts should avoid embedded plaintext credentials.
108. Secure secret vaults should replace ad-hoc files.
109. Credential exposure can happen during troubleshooting.
110. Crash dumps may contain sensitive data.
111. Development systems need security controls too.
112. Admin tools should run from trusted paths.
113. Unsigned binaries on admin hosts are high risk.
114. Child process restrictions can reduce abuse paths.
115. Application control raises attacker cost.
116. Egress filtering can block some coercion paths.
117. Segmentation limits lateral movement.
118. Asset ownership must be clear for rapid response.
119. IR contact trees should be current.
120. Recovery plans should be tested, not assumed.
121. Baseline before you alert.
122. Alert fatigue hides real incidents.
123. Good detections include context and confidence.
124. Good playbooks include decision ownership.
125. Good reports include remediation deadlines.
126. Attack paths evolve with enterprise tech changes.
127. Hybrid identity expands attack surface.
128. Browser-based auth increases endpoint importance.
129. Endpoint hardening protects identity.
130. Identity hardening protects endpoints.
131. Security architecture should assume compromise.
132. Fast containment limits blast radius.
133. Rotation plans should include service dependencies.
134. Change windows should include rollback plans.
135. Privileged credentials should avoid standard endpoints.
136. Credential theft prevention is a continuous program.
137. Logging depth should match asset criticality.
138. Detection tuning should include false negative review.
139. Lessons learned should create backlog items.
140. Security maturity is measured by consistency.
141. Technical depth plus process discipline wins.
142. Tooling helps, architecture decides outcomes.
143. Human factors remain central.
144. Legal and ethics constraints are non-negotiable.
145. Training labs should be isolated and reversible.
146. Good analysts verify assumptions quickly.
147. Great analysts connect weak signals early.
148. Teams that practice respond faster.
149. Prevention and detection must co-evolve.
150. Goal: make credential theft costly and short-lived.

## 34. Final Practical Review Checklist

- Can you explain each credential artifact type from memory?
- Can you map each artifact to storage location and risk?
- Can you list top five telemetry sources without notes?
- Can you run Labs 01-08 without errors?
- Can you interpret `klist`, `whoami /all`, and `cmdkey /list` outputs?
- Can you identify whether LSASS protection is enabled?
- Can you describe relay prerequisites and blockers?
- Can you propose hardening priorities for a legacy environment?
- Can you draft a first-hour incident response plan for token theft?
- Can you explain tradeoffs to non-technical leadership?
