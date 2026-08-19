---
tags: [active-directory, authentication, authorization, ntlm, kerberos, delegation, dns, time-sync, detection, hardening, labs, interview]
difficulty: Beginner-to-Expert
module: 04_Windows_AD
version: 3.0
last_updated: 2026-04-12
---

# Windows AD Authentication Protocols: Zero to Hero Chapter

## How to use this chapter

- This chapter is intentionally long and layered.
- Read it once from top to bottom for context.
- Revisit specific sections during labs and real engagements.
- Every major topic includes attacker and defender perspective.
- Commands are mainly PowerShell and native Windows tools.
- Expected output snippets are included so you can sanity-check results.
- ASCII diagrams are used for protocol mechanics and troubleshooting.
- This chapter assumes a domain named `CORP.LOCAL`.

---

## Learning goals

By the end, you should be able to:

1. Explain authentication vs authorization without confusion.
2. Describe NTLM Type 1, 2, and 3 internals from memory.
3. Explain NTLMv1 vs NTLMv2 cryptographic differences and risk.
4. Walk through Kerberos AS, TGS, and AP exchanges packet by packet.
5. Decode TGT and TGS internals: PAC, keys, flags, and encryption types.
6. Design safe SPN and service account models for production.
7. Explain and test unconstrained, constrained, and RBCD delegation.
8. Diagnose clock skew and DNS issues that break authentication.
9. Map common attack paths to concrete detections and hardening.
10. Run practical labs and interpret expected outputs.
11. Use decision trees and quick checklists to troubleshoot fast.
12. Pass interviews from beginner to expert depth.

---

## Environment assumptions for examples

- Domain: `CORP.LOCAL`
- Domain Controller: `DC01.corp.local` (`10.10.10.10`)
- Member Server: `APP01.corp.local` (`10.10.10.20`)
- SQL Server: `SQL01.corp.local` (`10.10.10.30`)
- Workstation: `WS01.corp.local` (`10.10.10.40`)
- Admin user: `CORP\Administrator`
- Standard user: `CORP\jdoe`
- Service account example: `CORP\svc_sql`

---

## 1) Fundamentals: Authentication vs Authorization

### 1.1 The clean mental model

- Authentication answers: "Who are you?"
- Authorization answers: "What are you allowed to do?"
- Auditing answers: "What did you actually do?"

If you confuse these three, AD troubleshooting becomes chaos.

### 1.2 Real AD examples

- Authentication: `jdoe` proves identity using NTLM or Kerberos.
- Authorization: ACL on `\\FILE01\Finance` checks if `jdoe` has read/write rights.
- Auditing: Security logs record access attempts and outcomes.

### 1.3 Identity, token, and access token fields

When authentication succeeds, Windows builds a logon token.

Token commonly includes:

- User SID
- Group SIDs
- Privileges (SeDebugPrivilege, etc.)
- Integrity level
- Logon type
- Authentication package

Authorization checks compare this token against:

- DACL entries
- Share permissions
- Local security policy
- App-specific ACL models

### 1.4 Common beginner mistakes

- Mistake: "I authenticated, so I should have access."
- Reality: Access can still fail due to authorization.
- Mistake: "Kerberos ticket means domain admin power."
- Reality: Ticket proves identity context, not universal rights.
- Mistake: "No ticket equals no auth."
- Reality: NTLM fallback can still authenticate.

### 1.5 Attacker perspective

- Goal is often authentication reuse, not password cracking.
- Stolen token, hash, or ticket can bypass plaintext password need.
- Lateral movement often combines auth abuse plus weak authorization.

### 1.6 Defender perspective

- Separate auth failures from access denials in triage.
- Log both successful logons and authorization failures.
- Harden both identity proofing and privilege boundaries.

### 1.7 Quick command checks

Check current identity context:

```powershell
whoami /all
```

Expected output (snippet):

```text
USER INFORMATION
----------------
User Name      SID
============== =============================================
corp\jdoe      S-1-5-21-...

GROUP INFORMATION
-----------------
BUILTIN\Users
CORP\Domain Users
```

Check effective group membership quickly:

```powershell
whoami /groups
```

Expected output (snippet):

```text
GROUP INFORMATION
-----------------
Mandatory Label\Medium Mandatory Level
CORP\Domain Users
NT AUTHORITY\Authenticated Users
```

---

## 2) NTLM full handshake internals (Type 1/2/3) and NTLMv1 vs NTLMv2

### 2.1 Why NTLM still exists

- Legacy app compatibility
- Non-domain joined scenarios
- Broken Kerberos prerequisites (SPN, DNS, time)
- Explicit policy allowing fallback

### 2.2 NTLM actors

- Client
- Target server
- Domain Controller (if domain auth)

### 2.3 Handshake at high level

```text
Client                           Server                          DC
  |                                |                              |
  |-- Type 1: NEGOTIATE ---------->|                              |
  |                                |                              |
  |<-- Type 2: CHALLENGE ----------|                              |
  |                                |                              |
  |-- Type 3: AUTHENTICATE ------->|-- Netlogon verify --------->|
  |                                |<-- success/fail -------------|
  |<-- access granted/denied ------|                              |
```

### 2.4 NTLM Type 1 (NEGOTIATE) deep fields

Type 1 carries capability negotiation.

Common fields:

- Signature: `NTLMSSP\0`
- Message Type: `0x00000001`
- Negotiate Flags
- Domain Name (optional)
- Workstation Name (optional)
- Version (optional)

Key flags often seen:

- `NEGOTIATE_UNICODE`
- `NEGOTIATE_NTLM`
- `NEGOTIATE_ALWAYS_SIGN`
- `NEGOTIATE_EXTENDED_SESSIONSECURITY`
- `NEGOTIATE_128`
- `NEGOTIATE_56`

### 2.5 NTLM Type 2 (CHALLENGE) deep fields

Type 2 is sent by server.

Common fields:

- Signature: `NTLMSSP\0`
- Message Type: `0x00000002`
- Target Name
- Negotiate Flags
- Server Challenge (8 bytes)
- Target Info AV Pairs

AV pairs can include:

- NetBIOS domain name
- NetBIOS computer name
- DNS domain name
- DNS computer name
- Timestamp
- Channel bindings

### 2.6 NTLM Type 3 (AUTHENTICATE) deep fields

Type 3 is the client proof message.

Fields include:

- LM response
- NT response
- Domain name
- User name
- Workstation
- Session key (optional)
- Flags

If NTLMv2 is used, NT response contains:

- NT proof string
- Blob with timestamp and target info
- Client nonce

### 2.7 NTLMv1 internals

NTLMv1 uses:

- NT hash = `MD4(UTF-16LE(password))`
- Server challenge = 8 bytes
- Response built using DES operations on challenge

Security issues:

- Weakness in DES-based response derivation
- Cracking optimizations and precomputation
- No robust target binding

### 2.8 NTLMv2 internals

NTLMv2 improves challenge-response:

- Derives NTLMv2 key via HMAC-MD5
- Includes timestamp and target info in blob
- Includes client nonce
- Harder to crack than v1

Still weak areas:

- Relay is still possible if protections absent
- Hash reuse can still enable PtH in NTLM contexts

### 2.9 NTLM message example flow

```text
1) Client -> Server: Type1(flags=UNICODE,EXT_SEC,128)
2) Server -> Client: Type2(challenge=0x1122334455667788, target=CORP)
3) Client -> Server: Type3(user=jdoe, ntlmv2_response=...)
4) Server -> DC: Netlogon validation request
5) DC -> Server: STATUS_SUCCESS
```

### 2.10 Attacker perspective on NTLM

- Capture challenge-response and crack offline when feasible.
- Relay NTLM auth to another service if signing/channel binding weak.
- Use pass-the-hash where NTLM auth is accepted.

### 2.11 Defender perspective on NTLM

- Disable NTLM where possible.
- At least disable LM and NTLMv1.
- Require SMB signing and EPA/channel binding where supported.
- Reduce admin logons on untrusted hosts.

### 2.12 Commands: inspect NTLM policy stance

Show NTLM-related local security registry values:

```powershell
Get-ItemProperty "HKLM:\SYSTEM\CurrentControlSet\Control\Lsa" |
Select-Object LmCompatibilityLevel, RestrictSendingNTLMTraffic, NtlmMinClientSec, NtlmMinServerSec
```

Expected output (example):

```text
LmCompatibilityLevel    : 5
RestrictSendingNTLMTraffic : 0
NtlmMinClientSec        : 537395200
NtlmMinServerSec        : 537395200
```

Interpretation:

- `LmCompatibilityLevel 5` means send NTLMv2 only, refuse LM/NTLM.
- Non-restrictive sending traffic value can still allow NTLM usage.

Check if NTLM authentication package loaded:

```powershell
Get-WinEvent -LogName Security -MaxEvents 200 |
Where-Object { $_.Id -in 4624,4625 } |
Select-Object -First 10 -ExpandProperty Message
```

Expected output (snippet):

```text
Logon Process: NtLmSsp
Authentication Package: NTLM
```

---

## 3) Kerberos full flow: AS-REQ/REP, TGS-REQ/REP, AP-REQ/REP

### 3.1 Kerberos building blocks

- Principal: user or service identity
- Realm: AD domain in uppercase (`CORP.LOCAL`)
- KDC: DC component handling AS + TGS
- Secret keys: user/service long-term keys and session keys
- Tickets: cryptographic containers with identity + validity + flags

### 3.2 End-to-end flow at a glance

```text
Client                     KDC (AS/TGS)                  Service
  |                            |                           |
  |-- AS-REQ ----------------->|                           |
  |<-- AS-REP (TGT) -----------|                           |
  |                            |                           |
  |-- TGS-REQ (TGT + SPN) ---->|                           |
  |<-- TGS-REP (ServiceTicket)-|                           |
  |                            |                           |
  |-- AP-REQ (ServiceTicket) ----------------------------->|
  |<-- AP-REP (optional mutual auth) ----------------------|
```

### 3.3 AS-REQ details

Client asks for TGT.

Contains:

- Client principal name
- Realm
- Requested etypes
- Nonce
- Pre-auth data (typically encrypted timestamp)

If pre-auth required and data missing/invalid:

- KDC returns error (`KDC_ERR_PREAUTH_REQUIRED` or failure)

### 3.4 AS-REP details

KDC returns:

- TGT (encrypted with `krbtgt` key)
- Client/KDC session key (inside encrypted part for client)
- Ticket flags
- Validity times

Important point:

- Client cannot decrypt TGT body directly.
- Client can decrypt its own encrypted reply part using user key.

### 3.5 TGS-REQ details

Client requests service ticket for SPN, presenting TGT.

Contains:

- TGT
- Authenticator (encrypted with TGT session key)
- Requested SPN (`MSSQLSvc/sql01.corp.local:1433`)
- Requested etypes

### 3.6 TGS-REP details

KDC returns:

- Service ticket encrypted with service account key
- Client/service session key in reply encrypted for client
- Ticket flags and times

### 3.7 AP-REQ details

Client authenticates to service using service ticket + authenticator.

Service does:

- Decrypts service ticket with its own key
- Verifies authenticator freshness
- Creates user context with PAC information

### 3.8 AP-REP details

Optional, used for mutual auth.

- Service proves identity back to client.
- Helps prevent blind impersonation of service.

### 3.9 Replay protection and timestamps

- Authenticators include timestamps and subkeys.
- Reuse outside allowed window should fail.
- Clock skew default tolerance is typically 5 minutes.

### 3.10 Attacker perspective on Kerberos flow

- AS phase abused in AS-REP roasting when pre-auth disabled.
- TGS phase abused in Kerberoasting for service hash cracking.
- AP phase abused via stolen tickets (pass-the-ticket).

### 3.11 Defender perspective on Kerberos flow

- Enforce pre-auth for users.
- Prefer AES etypes.
- Monitor unusual ticket requests and etype downgrades.
- Protect privileged tickets from theft on endpoints.

### 3.12 Commands: ticket observation on endpoint

List current Kerberos tickets:

```powershell
klist
```

Expected output (snippet):

```text
Current LogonId is 0:0x3e7

Cached Tickets: (2)

#0>     Client: jdoe @ CORP.LOCAL
        Server: krbtgt/CORP.LOCAL @ CORP.LOCAL
        KerbTicket Encryption Type: AES-256-CTS-HMAC-SHA1-96
        Ticket Flags 0x40e10000 -> forwardable renewable initial pre_authent
```

Get detailed session tickets including computer context:

```powershell
klist -li 0x3e7
```

Expected output (snippet):

```text
Cached Tickets: (5)
Server: cifs/app01.corp.local @ CORP.LOCAL
```

Purge tickets (lab use):

```powershell
klist purge
```

Expected output:

```text
Current LogonId is 0:0x7a3f1
Deleting all tickets:
Ticket(s) purged!
```

---

## 4) TGT/TGS internals, PAC, session keys, ticket flags, encryption types

### 4.1 Ticket anatomy simplified

Conceptual structure:

```text
Ticket = {
  tkt-vno
  realm
  sname
  enc-part {
    flags
    key (session key)
    crealm
    cname
    transited
    authtime
    starttime
    endtime
    renew-till
    caddr (optional)
    authorization-data (PAC in AD)
  }
}
```

### 4.2 TGT specifics

- Service name is `krbtgt/REALM`.
- Encrypted using `krbtgt` account key.
- Used only with KDC, not directly with application service.
- Contains PAC unless policy says otherwise.

### 4.3 TGS (service ticket) specifics

- Service name matches SPN.
- Encrypted with target service key.
- Presented to service in AP-REQ.

### 4.4 PAC (Privilege Attribute Certificate)

PAC contains authorization context.

Common PAC content:

- User SID
- Group SIDs
- Extra SID history
- Logon time
- User account control bits
- Claims data (if configured)

PAC has signatures/checksums for integrity.

### 4.5 Session keys and where they live

- AS reply gives client a TGT session key.
- TGS reply gives client a service session key.
- Session keys protect authenticators and optionally app traffic.

### 4.6 Ticket flags deep explanation

Common flags and meaning:

- `forwardable`: ticket may be forwarded to another host.
- `forwarded`: this ticket already forwarded.
- `proxiable`: may be used by proxy.
- `proxy`: is proxy-generated.
- `may-postdate`: can be postdated.
- `postdated`: ticket is postdated.
- `invalid`: must be validated before use.
- `renewable`: can be renewed until `renew-till`.
- `initial`: issued via AS exchange.
- `pre_authent`: pre-auth was used.
- `ok_as_delegate`: service trusted for delegation.

### 4.7 Encryption types (etypes)

Common AD-related etypes:

- RC4-HMAC (`etype 23`)
- AES128-CTS-HMAC-SHA1-96 (`etype 17`)
- AES256-CTS-HMAC-SHA1-96 (`etype 18`)

Security stance:

- Prefer AES256 where possible.
- Limit or disable RC4 to reduce roastability and downgrade risk.

### 4.8 kvno and key rollovers

- kvno = key version number.
- When account password rotates, kvno increments.
- Old tickets encrypted with previous key can fail after rollover windows.

### 4.9 Attacker perspective

- Focus on weak etype (RC4) and weak service account passwords.
- Use stolen krbtgt key for Golden Ticket creation.
- Use service key for Silver Ticket forging.

### 4.10 Defender perspective

- Rotate krbtgt safely (twice for full invalidation timeline).
- Enforce strong service account passwords / gMSA.
- Monitor suspicious ticket lifetimes and impossible flags.

### 4.11 Command examples: inspecting account Kerberos settings

Check supported etypes on accounts:

```powershell
Get-ADUser -Identity svc_sql -Properties msDS-SupportedEncryptionTypes |
Select-Object SamAccountName, msDS-SupportedEncryptionTypes
```

Expected output:

```text
SamAccountName msDS-SupportedEncryptionTypes
-------------- -----------------------------
svc_sql        24
```

Interpretation note:

- Value 24 typically indicates AES128 + AES256 enabled.

Check ticket flags quickly from cache:

```powershell
klist | findstr /I "Flags"
```

Expected output (example):

```text
Ticket Flags 0x40e10000 -> forwardable renewable initial pre_authent
```

---

## 5) SPNs and service account design

### 5.1 What is an SPN

SPN uniquely identifies a service instance.

Format patterns:

- `serviceclass/host`
- `serviceclass/host:port`
- `serviceclass/host:instancename`

Examples:

- `HTTP/app01.corp.local`
- `MSSQLSvc/sql01.corp.local:1433`
- `cifs/file01.corp.local`

### 5.2 Why SPNs matter for Kerberos

- Client asks KDC for ticket to SPN.
- KDC encrypts ticket with key of account owning SPN.
- Duplicate or wrong SPNs break authentication.

### 5.3 SPN ownership rules

- Computer accounts own host-based SPNs by default.
- Custom services may require user/gMSA account SPNs.
- One SPN should map to exactly one security principal.

### 5.4 Duplicate SPN impact

- KDC may not determine unique account.
- Authentication can fail or route unpredictably.
- Security monitoring becomes noisy and unreliable.

### 5.5 Service account options

1. Built-in local account
2. Traditional domain user service account
3. Group Managed Service Account (gMSA)

### 5.6 Recommended modern design

- Prefer gMSA for domain services.
- Avoid Domain Admin membership for service accounts.
- Use least privilege rights and scoped ACLs.
- Document each SPN and owner in CMDB.

### 5.7 SPN command examples

List SPNs for one account:

```powershell
setspn -L CORP\svc_sql
```

Expected output (example):

```text
Registered ServicePrincipalNames for CN=svc_sql,OU=Service Accounts,DC=corp,DC=local:
        MSSQLSvc/sql01.corp.local:1433
        MSSQLSvc/sql01.corp.local
```

Find duplicate SPNs in forest:

```powershell
setspn -X
```

Expected output when clean:

```text
Checking domain DC=corp,DC=local
No duplicate SPNs found.
```

Add SPN safely (won't add duplicate with `-S`):

```powershell
setspn -S HTTP/app01.corp.local CORP\svc_web
```

Expected output:

```text
Registering ServicePrincipalNames for CN=svc_web,...
        HTTP/app01.corp.local
Updated object
```

### 5.8 Attacker perspective

- Enumerate SPNs to identify Kerberoastable targets.
- Prioritize high-value services with weak account hygiene.
- Abuse misconfigured service account privileges.

### 5.9 Defender perspective

- Use gMSA to eliminate static passwords.
- Enforce long random passwords where gMSA impossible.
- Alert on mass TGS requests for many SPNs by one user.

---

## 6) Delegation models: unconstrained, constrained, and RBCD

### 6.1 Why delegation exists

- Solves the "double hop" problem.
- Allows front-end service to access back-end on behalf of user.

### 6.2 Unconstrained delegation

Behavior:

- Service trusted for delegation receives forwardable TGT material.
- If host compromised, attacker can steal incoming TGTs.

Risk:

- High risk, especially if admins authenticate there.

ASCII flow:

```text
Admin -> APP01 (unconstrained)
APP01 stores delegate-capable creds/tickets
Attacker with SYSTEM on APP01 extracts tickets
Attacker reuses ticket to access DC resources
```

### 6.3 Constrained delegation (classic)

Behavior:

- Account allowed to delegate only to specified SPNs.
- Uses S4U2Self and S4U2Proxy extensions.

Risk:

- If delegating account compromised, impersonation to allowed services possible.

### 6.4 Resource-based constrained delegation (RBCD)

Behavior:

- Target resource defines who can delegate to it.
- Controlled via `msDS-AllowedToActOnBehalfOfOtherIdentity`.

Risk:

- Write rights on target computer object can enable abuse.

### 6.5 Attacker perspective

- Hunt unconstrained hosts first.
- Abuse machine account creation + RBCD where ACLs weak.
- Chain with coercion techniques for high-impact paths.

### 6.6 Defender perspective

- Eliminate unconstrained delegation where possible.
- Review and tightly scope constrained delegation entries.
- Protect computer object ACLs from broad write rights.

### 6.7 Delegation audit commands

Find unconstrained delegation computers:

```powershell
Get-ADComputer -Filter {TrustedForDelegation -eq $true} -Properties TrustedForDelegation |
Select-Object Name, TrustedForDelegation
```

Expected output (example):

```text
Name   TrustedForDelegation
----   --------------------
APP01  True
```

Find constrained delegation settings:

```powershell
Get-ADObject -LDAPFilter "(msDS-AllowedToDelegateTo=*)" -Properties msDS-AllowedToDelegateTo |
Select-Object Name, msDS-AllowedToDelegateTo
```

Expected output (example):

```text
Name      msDS-AllowedToDelegateTo
----      ------------------------
WEB01$    {MSSQLSvc/sql01.corp.local:1433}
```

Check RBCD on target computer:

```powershell
Get-ADComputer SQL01 -Properties PrincipalsAllowedToDelegateToAccount |
Select-Object Name, PrincipalsAllowedToDelegateToAccount
```

Expected output (example):

```text
Name  PrincipalsAllowedToDelegateToAccount
----  ------------------------------------
SQL01 {CN=WEB01,OU=Servers,DC=corp,DC=local}
```

---

## 7) Time synchronization and clock skew impact

### 7.1 Why Kerberos is time-sensitive

- Kerberos authenticators use timestamps.
- Default max skew often 300 seconds.
- Too much drift causes authentication errors.

### 7.2 Typical error symptoms

- `KRB_AP_ERR_SKEW`
- Users report intermittent auth failures.
- Services fail after VM snapshot restore.

### 7.3 AD time hierarchy

- Domain members sync from domain hierarchy.
- DCs sync from PDC Emulator chain.
- Forest root PDC should sync from reliable NTP source.

### 7.4 Commands for time diagnostics

Check local time source status:

```powershell
w32tm /query /status
```

Expected output (snippet):

```text
Leap Indicator: 0(no warning)
Stratum: 3 (secondary reference)
Source: DC01.corp.local
Last Successful Sync Time: 4/12/2026 9:02:31 AM
```

Check time configuration:

```powershell
w32tm /query /configuration
```

Expected output (snippet):

```text
Type: NT5DS
NtpServer: time.windows.com,0x9
```

Force resync:

```powershell
w32tm /resync
```

Expected output:

```text
Sending resync command to local computer
The command completed successfully.
```

### 7.5 Attacker perspective

- Time tampering can disrupt authentication and create confusion.
- Broken time can force fallback behavior in some app stacks.

### 7.6 Defender perspective

- Monitor abrupt time shifts on servers and DCs.
- Restrict who can change system time.
- Alert on repeated Kerberos skew errors.

---

## 8) DNS dependency in AD authentication

### 8.1 Why DNS is critical

- Kerberos relies on locating KDC/DC via DNS records.
- SPN hostnames must resolve correctly.
- SRV records direct clients to domain services.

### 8.2 Critical DNS record types

- `A` / `AAAA`: host resolution
- `CNAME`: alias resolution
- `SRV`: service location (LDAP, Kerberos)

Common AD SRV examples:

- `_kerberos._tcp.corp.local`
- `_ldap._tcp.dc._msdcs.corp.local`

### 8.3 Failure modes when DNS is wrong

- Kerberos fails, NTLM fallback appears.
- SPN mismatch due to CNAME misuse.
- DC discovery latency and logon delays.
- Intermittent failures from stale records.

### 8.4 DNS diagnostics commands

Resolve DC host:

```powershell
Resolve-DnsName dc01.corp.local
```

Expected output (example):

```text
Name                                           Type   TTL   Section    IPAddress
----                                           ----   ---   -------    ---------
dc01.corp.local                                A      1200  Answer     10.10.10.10
```

Query Kerberos SRV records:

```powershell
Resolve-DnsName -Type SRV _kerberos._tcp.corp.local
```

Expected output (example):

```text
Name                              Type TTL Section NameTarget           Priority Weight Port
----                              ---- --- ------- ----------           -------- ------ ----
_kerberos._tcp.corp.local         SRV  600 Answer  dc01.corp.local      0        100    88
```

Legacy tool check:

```powershell
nslookup -type=SRV _ldap._tcp.dc._msdcs.corp.local
```

Expected output (snippet):

```text
_ldap._tcp.dc._msdcs.corp.local   SRV service location:
          priority       = 0
          weight         = 100
          port           = 389
          svr hostname   = dc01.corp.local
```

### 8.5 Attacker perspective

- DNS poisoning or coercion can redirect auth attempts.
- Name confusion can trigger NTLM exposure in weak environments.

### 8.6 Defender perspective

- Lock down DNS updates and zone transfers.
- Monitor unusual SRV/A record changes.
- Reduce alias/SPN mismatch by strict naming standards.

---

## 9) Protocol attack paths (offense and defense side by side)

This section maps common attacks to mechanics.

### 9.1 Pass-the-Hash (PtH)

Core idea:

- Reuse NT hash in NTLM auth flow.

Prerequisites:

- NT hash obtained from LSASS/SAM/NTDS path.
- Target accepts NTLM auth.

Attacker value:

- No plaintext password required.

Defender focus:

- Restrict NTLM usage.
- Isolate admin creds.
- Credential Guard and LSASS protections.

### 9.2 Pass-the-Ticket (PtT)

Core idea:

- Inject stolen Kerberos ticket into session.

Prerequisites:

- Valid TGT/TGS ticket material.

Attacker value:

- Kerberos-based lateral movement without password.

Defender focus:

- Detect unusual ticket usage from non-owner host.
- Shorten ticket lifetimes for sensitive roles.

### 9.3 Kerberoasting

Core idea:

- Request TGS for SPN account, crack offline.

Prerequisites:

- Domain user account (any low privilege often enough).
- SPN-bearing service account.

Attacker value:

- Offline crack means no lockout from brute force.

Defender focus:

- gMSA or long random service passwords.
- Detect volume and pattern anomalies in TGS requests.

### 9.4 AS-REP roasting

Core idea:

- Request AS-REP for account with pre-auth disabled.

Prerequisites:

- Target user has pre-auth disabled.

Attacker value:

- Offline crackable encrypted material.

Defender focus:

- Enforce pre-auth on all accounts.
- Alert on pre-auth disabled changes.

### 9.5 Golden Ticket

Core idea:

- Forge TGT using krbtgt key.

Prerequisites:

- krbtgt key/hash compromise.

Attacker value:

- Broad persistence and domain impersonation.

Defender focus:

- Tiered admin model and DC hardening.
- Dual krbtgt reset procedure.

### 9.6 Silver Ticket

Core idea:

- Forge service ticket using service account key.

Prerequisites:

- Service key/hash compromise.

Attacker value:

- Access target service without contacting KDC in some cases.

Defender focus:

- Protect service credentials.
- Validate PAC signatures where applicable.

### 9.7 NTLM relay

Core idea:

- Relay inbound NTLM auth to another target.

Prerequisites:

- Victim authenticates to attacker.
- Relay target accepts NTLM and lacks signing/EPA protections.

Attacker value:

- Immediate authenticated actions without cracking.

Defender focus:

- SMB signing mandatory.
- LDAP signing + channel binding.
- Disable unnecessary NTLM endpoints.

### 9.8 Overpass-the-Hash (Pass-the-Key)

Core idea:

- Use key/hash to request Kerberos TGT.

Prerequisites:

- Hash/key for account.

Attacker value:

- Shift from NTLM material to Kerberos operations.

Defender focus:

- Detect unusual etypes or logon patterns.
- Protect key material and privileged sessions.

---

## 10) Detection and hardening mapping per attack

### 10.1 Event IDs and telemetry baseline

High-value Windows Security Event IDs:

- 4624: successful logon
- 4625: failed logon
- 4648: explicit credentials used
- 4672: special privileges assigned
- 4768: TGT request
- 4769: TGS request
- 4771: Kerberos pre-auth failure
- 4776: NTLM authentication attempt
- 5136: AD object modification

Supplemental logs:

- Sysmon process/network events
- DC Netlogon logs
- KDC operational logs

### 10.2 Mapping table

```text
Attack              Key events                     Typical signal
------------------  -----------------------------  -------------------------------------------
Pass-the-Hash       4624/4776                      NTLM logons from unusual source hosts
Pass-the-Ticket     4624/4769                      Ticket use from host not matching user pattern
Kerberoast          4769                           Burst of TGS requests for many SPNs
AS-REP roast        4768/4771                      AS requests for pre-auth disabled users
Golden Ticket       4768/4769/4624 anomalies       Impossible lifetimes/flags/domain patterns
Silver Ticket       Service-side auth anomalies    Access without expected KDC chatter
NTLM relay          4624 + protocol mismatch       One inbound auth quickly followed by remote actions
Overpass-the-Hash   4768 etype oddities            RC4 requests in AES-preferred estate
```

### 10.3 Hardening checklist by protocol

NTLM hardening:

- Disable LM and NTLMv1 everywhere.
- Restrict outbound NTLM where feasible.
- Enforce SMB signing.
- Enforce LDAP signing and channel binding.

Kerberos hardening:

- Prefer AES etypes.
- Disable pre-auth exceptions.
- Use gMSA for service accounts.
- Minimize delegation trust surface.

Identity tiering hardening:

- Separate admin tiers (workstation/server/DC).
- No DA logons to lower trust endpoints.
- Privileged Access Workstations for admins.

### 10.4 Detection playbook snippets

Find NTLM authentications on DC quickly:

```powershell
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4776; StartTime=(Get-Date).AddHours(-24)} |
Select-Object TimeCreated, Id, MachineName, Message
```

Expected output (snippet):

```text
TimeCreated           Id  MachineName Message
-----------           --  ----------- -------
4/12/2026 10:40:11 AM 4776 DC01       The domain controller attempted to validate credentials...
```

Find unusual RC4 TGT requests:

```powershell
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4768; StartTime=(Get-Date).AddHours(-24)} |
Where-Object { $_.Message -match '0x17' } |
Select-Object TimeCreated, Message
```

Expected output (snippet):

```text
TimeCreated            Message
-----------            -------
4/12/2026 09:01:03 AM  Ticket Encryption Type: 0x17
```

---

## 11) Practical labs (14 labs, beginner to advanced)

Lab notes:

- Run in isolated lab only.
- Use snapshots before advanced attack simulations.
- Commands below emphasize native tools first.

### Lab 01 - Identify current authentication context

Goal:

- Confirm who you are and what token groups exist.

Steps:

1. Open PowerShell as standard user.
2. Run `whoami`.
3. Run `whoami /all`.
4. Record SID and group list.

Commands:

```powershell
whoami
whoami /all
```

Expected output:

```text
corp\jdoe
User Name    SID
corp\jdoe    S-1-5-21-...
```

Attacker lens:

- Group memberships reveal lateral movement opportunities.

Defender lens:

- Validate least privilege baseline for normal users.

### Lab 02 - Observe Kerberos ticket cache

Goal:

- Understand current TGT and service tickets.

Steps:

1. Log on as domain user.
2. Run `klist`.
3. Access a network share to trigger service ticket.
4. Run `klist` again.

Commands:

```powershell
klist
dir \\APP01\c$
klist
```

Expected output (snippet):

```text
Server: krbtgt/CORP.LOCAL @ CORP.LOCAL
Server: cifs/app01.corp.local @ CORP.LOCAL
```

Attacker lens:

- Ticket cache can be high-value if host is compromised.

Defender lens:

- Limit admin sessions on endpoints with weak controls.

### Lab 03 - Purge and reacquire Kerberos tickets

Goal:

- See how tickets regenerate during normal access.

Steps:

1. Run `klist purge`.
2. Confirm empty cache.
3. Access domain resource.
4. Recheck cache.

Commands:

```powershell
klist purge
klist
dir \\DC01\SYSVOL
klist
```

Expected output (snippet):

```text
Deleting all tickets: Ticket(s) purged!
Cached Tickets: (0)
...
Cached Tickets: (2)
```

Attacker lens:

- Fresh ticket generation timing can aid traffic analysis.

Defender lens:

- Unexpected frequent purges may indicate suspicious tooling.

### Lab 04 - Enumerate NTLM policy posture

Goal:

- Determine if domain/client still permits risky NTLM modes.

Steps:

1. Query LSA NTLM-related values.
2. Document `LmCompatibilityLevel`.
3. Compare against baseline policy.

Commands:

```powershell
Get-ItemProperty "HKLM:\SYSTEM\CurrentControlSet\Control\Lsa" |
Select-Object LmCompatibilityLevel, RestrictSendingNTLMTraffic
```

Expected output:

```text
LmCompatibilityLevel      : 5
RestrictSendingNTLMTraffic: 0
```

Attacker lens:

- Weak policy may permit NTLMv1 exploitation or easier relay conditions.

Defender lens:

- Raise restrictions progressively with compatibility testing.

### Lab 05 - Discover SPNs and detect duplicates

Goal:

- Build service identity map and catch broken SPN ownership.

Steps:

1. List SPNs for key service account.
2. Run duplicate scan.
3. Record findings.

Commands:

```powershell
setspn -L CORP\svc_sql
setspn -X
```

Expected output:

```text
MSSQLSvc/sql01.corp.local:1433
No duplicate SPNs found.
```

Attacker lens:

- SPNs define roastable targets.

Defender lens:

- Duplicate SPNs break auth and raise abuse potential.

### Lab 06 - Validate DNS records used by Kerberos

Goal:

- Verify DC/KDC service location via DNS.

Steps:

1. Resolve DC A record.
2. Query Kerberos SRV records.
3. Validate answers match expected DCs.

Commands:

```powershell
Resolve-DnsName dc01.corp.local
Resolve-DnsName -Type SRV _kerberos._tcp.corp.local
```

Expected output:

```text
dc01.corp.local A 10.10.10.10
_kerberos._tcp.corp.local SRV dc01.corp.local port 88
```

Attacker lens:

- DNS weakness can steer authentication traffic.

Defender lens:

- Misresolution often explains random auth failures.

### Lab 07 - Check and fix time sync issues

Goal:

- Confirm time hierarchy and repair drift.

Steps:

1. Query status.
2. Note source and last sync time.
3. Trigger resync.

Commands:

```powershell
w32tm /query /status
w32tm /resync
```

Expected output:

```text
Source: DC01.corp.local
The command completed successfully.
```

Attacker lens:

- Time drift can be weaponized as noise and denial.

Defender lens:

- Persistent skew events should trigger infra investigation.

### Lab 08 - Enumerate delegation exposure

Goal:

- Identify unconstrained and constrained delegation objects.

Steps:

1. Query unconstrained computers.
2. Query `msDS-AllowedToDelegateTo` entries.
3. Review RBCD principals.

Commands:

```powershell
Get-ADComputer -Filter {TrustedForDelegation -eq $true} -Properties TrustedForDelegation
Get-ADObject -LDAPFilter "(msDS-AllowedToDelegateTo=*)" -Properties msDS-AllowedToDelegateTo
Get-ADComputer SQL01 -Properties PrincipalsAllowedToDelegateToAccount
```

Expected output (example):

```text
APP01 TrustedForDelegation : True
WEB01$ msDS-AllowedToDelegateTo : MSSQLSvc/sql01.corp.local:1433
SQL01 PrincipalsAllowedToDelegateToAccount : WEB01$
```

Attacker lens:

- Delegation misconfig often creates privilege escalation routes.

Defender lens:

- This should be a recurring audit, not one-time check.

### Lab 09 - Generate service ticket requests and inspect logs

Goal:

- Observe Event ID 4769 after service access.

Steps:

1. Access SQL or CIFS service.
2. Query DC security log for 4769.
3. Note account, service name, and encryption type.

Commands:

```powershell
dir \\SQL01\c$
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4769; StartTime=(Get-Date).AddMinutes(-15)} |
Select-Object -First 5 TimeCreated, Message
```

Expected output (snippet):

```text
A Kerberos service ticket was requested.
Service Name: cifs/SQL01.corp.local
Ticket Encryption Type: 0x12
```

Attacker lens:

- Repeated TGS activity can indicate automated roast tooling.

Defender lens:

- Baseline normal TGS volume per user and host.

### Lab 10 - Detect pre-auth disabled accounts

Goal:

- Find AS-REP roast candidates and remediate.

Steps:

1. Query AD users with pre-auth disabled.
2. Review business justification.
3. Re-enable pre-auth where possible.

Commands:

```powershell
Get-ADUser -Filter {DoesNotRequirePreAuth -eq $true} -Properties DoesNotRequirePreAuth |
Select-Object SamAccountName, Enabled, DoesNotRequirePreAuth
```

Expected output (example):

```text
SamAccountName Enabled DoesNotRequirePreAuth
-------------- ------- ---------------------
legacysvc      True    True
```

Attacker lens:

- This is a direct offline cracking opportunity.

Defender lens:

- Remove exception or isolate and rotate credential immediately.

### Lab 11 - Audit encryption type compatibility

Goal:

- Identify accounts/services still tied to RC4.

Steps:

1. Pull `msDS-SupportedEncryptionTypes`.
2. Compare against AES baseline.
3. Plan phased migration.

Commands:

```powershell
Get-ADUser -Filter * -Properties msDS-SupportedEncryptionTypes |
Select-Object SamAccountName, msDS-SupportedEncryptionTypes
```

Expected output (example):

```text
Administrator 24
svc_legacy     4
svc_sql       24
```

Interpretation:

- Low/legacy values can indicate RC4-only risk.

Attacker lens:

- RC4-friendly accounts are preferred roast targets.

Defender lens:

- Prioritize migration of privileged and high-usage services first.

### Lab 12 - Investigate NTLM events (4776)

Goal:

- Detect systems still using NTLM unexpectedly.

Steps:

1. Query 4776 on DC for last 24h.
2. Group by source workstation.
3. Investigate top talkers.

Commands:

```powershell
$events = Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4776; StartTime=(Get-Date).AddHours(-24)}
$events | Group-Object MachineName | Sort-Object Count -Descending | Select-Object -First 10
```

Expected output (example):

```text
Count Name
----- ----
124   WS019
98    APP01
```

Attacker lens:

- Heavy NTLM environments broaden relay and PtH opportunities.

Defender lens:

- Use data to target migration and policy tightening.

### Lab 13 - Simulate troubleshooting an SPN mismatch

Goal:

- Recognize auth fallback from Kerberos to NTLM due to naming mismatch.

Steps:

1. Access service by alias not present in SPN.
2. Observe failure or NTLM fallback logs.
3. Add correct SPN and retest.

Commands:

```powershell
dir \\files.alias.corp.local\share
setspn -S cifs/files.alias.corp.local CORP\FILE01$
dir \\files.alias.corp.local\share
```

Expected output (example):

```text
Before fix: Access denied or NTLM logon observed
After fix: Directory listing succeeds with Kerberos ticket present
```

Attacker lens:

- SPN confusion can create downgrade opportunities.

Defender lens:

- Keep DNS aliases and SPNs synchronized in change process.

### Lab 14 - Build a mini detection dashboard from native logs

Goal:

- Produce quick daily auth security view.

Steps:

1. Pull 24h events 4768, 4769, 4771, 4776, 4624, 4625.
2. Count by event ID.
3. Export sample suspicious entries.

Commands:

```powershell
$ids = 4768,4769,4771,4776,4624,4625
$ev = Get-WinEvent -FilterHashtable @{LogName='Security'; Id=$ids; StartTime=(Get-Date).AddHours(-24)}
$ev | Group-Object Id | Sort-Object Name | Select-Object Name,Count
$ev | Where-Object { $_.Id -in 4771,4625 } | Select-Object -First 20 TimeCreated, Id, Message
```

Expected output (example):

```text
Name Count
---- -----
4624 15230
4625  314
4768  920
4769 4310
4771   42
4776  660
```

Attacker lens:

- Defenders with this visibility are harder to evade.

Defender lens:

- Even simple daily metrics catch drift and abuse early.

---

## 12) Troubleshooting decision tree and quick checklists

### 12.1 Authentication failure decision tree

```text
Start
 |
 +-- Q1: Can client resolve domain/DC DNS records?
 |      |
 |      +-- No -> Fix DNS config, suffix, SRV records, retry
 |      |
 |      +-- Yes
 |
 +-- Q2: Is client time within 5 minutes of DC?
 |      |
 |      +-- No -> Resync time (w32tm), retry
 |      |
 |      +-- Yes
 |
 +-- Q3: Is Kerberos ticket present/requested?
 |      |
 |      +-- No -> Check SPN target name and network path
 |      |
 |      +-- Yes
 |
 +-- Q4: Is SPN unique and mapped to correct account?
 |      |
 |      +-- No -> Fix duplicate/missing SPN, purge tickets, retry
 |      |
 |      +-- Yes
 |
 +-- Q5: Do logs show NTLM fallback or failures?
 |      |
 |      +-- Yes -> Evaluate NTLM policy, signing, relay exposure
 |      |
 |      +-- No
 |
 +-- Q6: Access denied despite successful auth?
        |
        +-- Yes -> Authorization issue (ACL/groups), not authentication
        |
        +-- No -> Investigate app-specific auth layer
```

### 12.2 Quick checklist: Kerberos broken

- Confirm DNS points to AD DNS server.
- `Resolve-DnsName -Type SRV _kerberos._tcp.corp.local` returns DCs.
- `w32tm /query /status` shows correct source and recent sync.
- `klist` shows TGT after logon.
- SPN exists and is unique for target service.
- Firewall allows TCP/UDP 88 to DC.
- No stale cached tickets after config change (`klist purge`).

### 12.3 Quick checklist: NTLM unexpectedly in use

- Check if target accessed by IP instead of hostname.
- Check if SPN missing for alias/port.
- Confirm DNS CNAME has matching SPN strategy.
- Review event 4776 sources and top systems.
- Check app/library support for Kerberos.
- Validate channel binding/signing requirements.

### 12.4 Quick checklist: delegation abuse risk

- Any unconstrained delegation hosts present?
- Any high-priv admins log onto those hosts?
- Any computer objects with weak ACLs enabling RBCD setup?
- Any broad `msDS-AllowedToDelegateTo` entries?
- Are privileged users in Protected Users where feasible?

### 12.5 Quick checklist: suspected ticket forgery

- Look for unusual ticket lifetime values.
- Compare account activity with known host baseline.
- Hunt service access without normal KDC request patterns.
- Check krbtgt rotation history and compromise window.
- Validate PAC-related anomalies via service/DC logs.

---

## 13) Interview questions and answers

Use these for self-testing and panel preparation.

### 13.1 Beginner level questions

Q01: What is the difference between authentication and authorization?

A01: Authentication verifies identity; authorization decides allowed actions.

Q02: Name the two major Windows auth protocols.

A02: NTLM and Kerberos.

Q03: Does NTLM send plaintext password over network?

A03: No, it uses challenge-response proof based on hash-derived computations.

Q04: What is a TGT?

A04: Ticket Granting Ticket used to request service tickets from KDC.

Q05: Where does KDC run in AD?

A05: On domain controllers.

Q06: What command lists Kerberos tickets on Windows?

A06: `klist`.

Q07: What is an SPN?

A07: Service Principal Name that identifies a service instance for Kerberos.

Q08: Why can DNS break Kerberos?

A08: Clients cannot locate KDC/services or names mismatch expected SPN.

Q09: What does `setspn -X` do?

A09: Finds duplicate SPNs.

Q10: What is clock skew in Kerberos context?

A10: Time difference between client and KDC causing replay-protection failures.

Q11: What is Kerberoasting in one sentence?

A11: Requesting service tickets for SPN accounts and cracking them offline.

Q12: What event ID often records TGS requests?

A12: 4769.

Q13: What event ID often indicates NTLM validation attempts on DC?

A13: 4776.

Q14: Why is NTLMv1 considered weak?

A14: Legacy cryptographic design with practical cracking weaknesses.

Q15: What is pre-auth in Kerberos?

A15: Client proves key knowledge (usually encrypted timestamp) before AS-REP.

Q16: What attack abuses pre-auth disabled users?

A16: AS-REP roasting.

Q17: What is pass-the-hash?

A17: Authenticating using NT hash without knowing plaintext password.

Q18: What is pass-the-ticket?

A18: Reusing stolen Kerberos ticket material for authentication.

Q19: Why is SMB signing relevant to NTLM relay?

A19: Mandatory signing blocks many relay scenarios.

Q20: What account key signs/encrypts TGTs in AD?

A20: `krbtgt` account key.

### 13.2 Intermediate level questions

Q21: Walk through NTLM Type 1, 2, 3 quickly.

A21: Type1 negotiate capabilities, Type2 server challenge, Type3 client response proof and identity fields.

Q22: Why does Kerberos need both TGT and TGS?

A22: TGT authenticates client to KDC; TGS is service-specific credential for target service.

Q23: Where is PAC used?

A23: In Kerberos tickets for authorization data like user/group SIDs.

Q24: Explain unconstrained delegation risk.

A24: Compromised delegated host can expose reusable high-value tickets from inbound users.

Q25: Difference between constrained delegation and RBCD?

A25: Classic constrained configured on delegating account; RBCD configured on target resource.

Q26: Why does accessing service by IP often hurt Kerberos?

A26: SPN lookup uses service hostnames; IP-based access lacks matching SPN semantics.

Q27: What is `msDS-SupportedEncryptionTypes` used for?

A27: Indicates Kerberos etypes an account supports.

Q28: Why are gMSAs recommended?

A28: Automatic password management and reduced static credential exposure.

Q29: Why can duplicate SPN cause auth errors?

A29: KDC cannot uniquely map SPN to one account key.

Q30: How can you quickly verify domain time sync source?

A30: `w32tm /query /status`.

Q31: Which event IDs help detect Kerberoasting patterns?

A31: Primarily 4769 with burst/volume and unusual service targeting patterns.

Q32: Why might RC4 in Kerberos logs be suspicious?

A32: Modern estates should prefer AES; RC4 can indicate downgrade/legacy abuse.

Q33: What is Silver Ticket vs Golden Ticket?

A33: Silver for specific service key compromise; Golden for krbtgt compromise and broad TGT forgery.

Q34: Can successful authentication still produce access denied?

A34: Yes, that is authorization failure.

Q35: Why is AD DNS suffix configuration important on clients?

A35: Affects name resolution and service discovery for Kerberos flows.

Q36: What does `klist purge` help validate?

A36: Whether fresh ticket acquisition works after configuration changes.

Q37: Why is tiering critical against credential theft?

A37: Prevents high-priv credentials from exposure on lower-trust systems.

Q38: How does AS-REP roast differ from Kerberoast flow stage?

A38: AS-REP roast abuses AS exchange; Kerberoast abuses TGS exchange.

Q39: Why should pre-auth be enabled for almost all users?

A39: Prevents attacker from requesting crackable AS-REP blobs anonymously.

Q40: What is the first check when Kerberos suddenly fails enterprise-wide?

A40: DNS and time synchronization.

### 13.3 Expert level questions

Q41: Explain how PAC validation behavior differences can affect Silver Ticket detection.

A41: Some services may not fully revalidate PAC with KDC in all paths, allowing forged service tickets to succeed with fewer DC traces.

Q42: How would you design detection for overpass-the-hash in AES-preferred environments?

A42: Correlate 4768 etype anomalies (RC4), unusual source hosts, and session privilege patterns against baseline.

Q43: Why is dual krbtgt reset recommended after compromise?

A43: First reset invalidates tickets signed with older key set; second reset ensures previous key history no longer validates lingering forged tickets.

Q44: Discuss trade-offs of disabling RC4 quickly vs phased migration.

A44: Immediate disable increases security but may break legacy services; phased approach reduces outage risk but leaves temporary exposure.

Q45: Describe a robust SPN lifecycle governance model.

A45: Central inventory, ownership metadata, change approvals, duplicate pre-check, post-change validation, and periodic recertification.

Q46: How do CNAMEs create Kerberos surprises?

A46: Clients may request tickets for alias hostname while SPN registered only for canonical host, causing mismatch and fallback/failure.

Q47: Why does unconstrained delegation remain dangerous even with strong passwords?

A47: Risk is credential/ticket forwarding exposure, not brute-force weakness.

Q48: What telemetry would you combine to detect NTLM relay chains?

A48: Inbound auth on one host, near-immediate outbound authenticated actions to sensitive targets, signing/cbinding gaps, and unusual protocol pivots.

Q49: How would you prioritize Kerberoast remediation at scale?

A49: Rank by privilege, exposure, password age/complexity, etype, and service criticality; migrate highest-risk accounts first to gMSA/AES.

Q50: Explain why authentication hardening alone is insufficient.

A50: Attackers pivot through authorization misconfigurations, excessive privileges, and weak segmentation even with stronger auth protocols.

Q51: How do you differentiate pass-the-ticket from normal roaming user behavior?

A51: Analyze host affinity, logon type, impossible travel, ticket age/flags, and endpoint process lineage.

Q52: Describe operational signs of krbtgt compromise before confirmation.

A52: Unusual high-priv service access patterns, ticket anomalies, long lifetimes, and inconsistent account-to-host behavior.

Q53: How can Protected Users reduce delegation abuse risk?

A53: It restricts credential delegation and legacy auth usage for member accounts, reducing reusable credential surfaces.

Q54: What are common failure points when enabling LDAP signing/channel binding?

A54: Legacy apps, outdated libraries, and devices lacking compliance support.

Q55: Explain mitigation strategy for business-critical legacy NTLM app.

A55: Isolate segment, strict ACLs, monitored allow-list, compensating controls, and modernization roadmap with milestones.

Q56: How does RBCD change trust direction compared to classic constrained delegation?

A56: Target object controls delegation trust instead of source account configuration.

Q57: Why are machine account quotas relevant to RBCD attack chains?

A57: If users can add machines, attackers may create controllable principals for delegation abuse where ACLs allow.

Q58: How do you validate Kerberos mutual authentication actually occurred?

A58: Application/protocol-specific confirmation of AP-REP and security context, not just successful connection.

Q59: Which log anomalies suggest Kerberos-to-NTLM fallback is increasing?

A59: Declining 4768/4769 ratios with rising 4776 and app auth failures tied to name/SPN issues.

Q60: Design an auth modernization roadmap for a mixed estate.

A60: Inventory dependencies, classify risk, remediate DNS/SPN/time, enforce AES, reduce NTLM by tier, and monitor with staged policy enforcement.

---

## 14) Deep-dive reference: NTLM packet-level field walkthrough

This section is intentionally detailed for protocol analysts.

### 14.1 NEGOTIATE message field sketch

```text
Offset  Size  Field
0x00    8     Signature "NTLMSSP\0"
0x08    4     MessageType = 1
0x0C    4     NegotiateFlags
0x10    8     DomainNameFields (len/max/offset)
0x18    8     WorkstationFields (len/max/offset)
0x20    8     Version (optional)
```

### 14.2 CHALLENGE message field sketch

```text
Offset  Size  Field
0x00    8     Signature "NTLMSSP\0"
0x08    4     MessageType = 2
0x0C    8     TargetNameFields
0x14    4     NegotiateFlags
0x18    8     ServerChallenge
0x20    8     Reserved
0x28    8     TargetInfoFields
0x30    8     Version (optional)
```

### 14.3 AUTHENTICATE message field sketch

```text
Offset  Size  Field
0x00    8     Signature "NTLMSSP\0"
0x08    4     MessageType = 3
0x0C    8     LmChallengeResponseFields
0x14    8     NtChallengeResponseFields
0x1C    8     DomainNameFields
0x24    8     UserNameFields
0x2C    8     WorkstationFields
0x34    8     EncryptedRandomSessionKeyFields
0x3C    4     NegotiateFlags
0x40    8     Version (optional)
0x48    16    MIC (optional)
```

### 14.4 NTLMv2 response conceptual structure

```text
NTLMv2_RESPONSE =
  NTProofStr (16 bytes)
  Blob {
    RespType
    HiRespType
    Reserved1
    Reserved2
    Timestamp
    ClientNonce
    Reserved3
    TargetInfo
    Reserved4
  }
```

### 14.5 Analyst checklist for captures

- Confirm Type1 flags include extended session security.
- Confirm Type2 includes target info and timestamp.
- Confirm Type3 length patterns align with NTLMv2 blob.
- Identify whether MIC is present.
- Determine if signing/sealing negotiated.

---

## 15) Deep-dive reference: Kerberos packet and key usage notes

### 15.1 AS exchange quick decode model

```text
AS-REQ:
  cname, realm, sname=krbtgt/REALM
  padata (encrypted timestamp) if pre-auth enabled
  etype list

AS-REP:
  Ticket (for krbtgt, encrypted with krbtgt key)
  EncPart (for client, encrypted with client key)
```

### 15.2 TGS exchange quick decode model

```text
TGS-REQ:
  AP-REQ containing TGT + authenticator
  requested sname (SPN)

TGS-REP:
  Ticket (for service, encrypted with service key)
  EncPart (for client, encrypted with TGT session key)
```

### 15.3 AP exchange quick decode model

```text
AP-REQ:
  service ticket + authenticator

AP-REP (optional):
  mutual auth response encrypted with session key
```

### 15.4 Key usage concepts to remember

- Long-term key: account password-derived key.
- Session key: short-lived per ticket/session context.
- krbtgt key: root of trust for TGT validation.
- Service key: required to decrypt service tickets.

### 15.5 Expert troubleshooting hints

- If AS works but TGS fails, inspect SPN and service account key state.
- If TGS works but AP fails, inspect service key mismatch/kvno drift.
- If all flows fail intermittently, inspect DNS, time, and load balancer naming.

---

## 16) Red vs Blue mini-scenarios

### Scenario 1: Legacy file server accepts NTLMv1

Red approach:

- Capture challenge-response and attempt offline crack.

Blue response:

- Disable NTLMv1 via policy, verify compatibility, enforce SMB signing.

### Scenario 2: Service account with SPN has weak password

Red approach:

- Kerberoast, crack hash, pivot using service privileges.

Blue response:

- Move service to gMSA, rotate credentials, monitor 4769 anomalies.

### Scenario 3: Unconstrained delegation app server

Red approach:

- Compromise server, wait/coerce privileged auth, steal tickets.

Blue response:

- Remove unconstrained setting, isolate host, enforce admin logon restrictions.

### Scenario 4: DNS misconfiguration causes fallback

Red approach:

- Exploit NTLM-heavy fallback surface.

Blue response:

- Correct DNS records/SPNs and monitor fallback trends.

### Scenario 5: Suspected Golden Ticket persistence

Red approach:

- Maintain forged TGT-based access with stealthy timing.

Blue response:

- Incident response, dual krbtgt reset plan, broad credential hygiene reset.

---

## 17) Command cookbook (native and PowerShell)

### 17.1 Identity and token commands

```powershell
whoami
whoami /all
whoami /groups
whoami /priv
```

Expected highlights:

```text
User SID and group SIDs listed
Privileges state shown (Enabled/Disabled)
```

### 17.2 Kerberos ticket commands

```powershell
klist
klist sessions
klist tickets
klist purge
```

Expected highlights:

```text
Ticket cache entries with server SPNs and etypes
```

### 17.3 SPN and account commands

```powershell
setspn -L CORP\svc_sql
setspn -Q */sql01*
setspn -X
```

Expected highlights:

```text
SPN list for account
Potential duplicates reported if present
```

### 17.4 DNS commands

```powershell
Resolve-DnsName dc01.corp.local
Resolve-DnsName -Type SRV _kerberos._tcp.corp.local
nslookup -type=SRV _ldap._tcp.dc._msdcs.corp.local
```

Expected highlights:

```text
DC and SRV answers match domain controllers
```

### 17.5 Time commands

```powershell
w32tm /query /status
w32tm /query /configuration
w32tm /resync
```

Expected highlights:

```text
Source points to domain hierarchy and sync succeeds
```

### 17.6 Security log hunting commands

```powershell
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4768; StartTime=(Get-Date).AddHours(-1)}
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4769; StartTime=(Get-Date).AddHours(-1)}
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4771; StartTime=(Get-Date).AddHours(-1)}
Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4776; StartTime=(Get-Date).AddHours(-1)}
```

Expected highlights:

```text
4768 TGT requests
4769 TGS requests
4771 pre-auth failures
4776 NTLM validations
```

---

## 18) Attack-to-defense quick matrix (condensed)

```text
Technique            Attacker objective             Defender priority controls
------------------   -----------------------------  ---------------------------------------------
PtH                  Reuse NT hash for auth         NTLM reduction, admin isolation, Credential Guard
PtT                  Reuse stolen ticket            EDR on ticket theft, host hardening, session hygiene
Kerberoast           Crack service creds offline    gMSA, strong passwords, monitor 4769 outliers
AS-REP roast         Crack pre-auth disabled users  Enforce pre-auth, monitor account setting changes
Golden Ticket        Domain persistence             Protect DCs, krbtgt rotation playbook, anomaly detection
Silver Ticket        Service-specific stealth       Protect service keys, service log correlation
NTLM relay           Live auth relay                SMB/LDAP signing, EPA, disable NTLM where possible
Delegation abuse     Impersonation chain            Remove unconstrained, tighten ACLs/RBCD governance
```

---

## 19) Common errors and plain-English meanings

`KDC_ERR_PREAUTH_REQUIRED`

- Meaning: KDC expects pre-auth data before issuing AS-REP.

`KRB_AP_ERR_SKEW`

- Meaning: Client and service/KDC time drift too large.

`KRB_AP_ERR_MODIFIED`

- Meaning: Service cannot decrypt ticket properly, often SPN/key mismatch.

`STATUS_LOGON_FAILURE`

- Meaning: Credentials invalid or auth proof failed.

`The target principal name is incorrect`

- Meaning: SPN mismatch, often DNS alias or duplicate issue.

---

## 20) Long-form checklists for operations teams

### 20.1 Daily auth health checklist

- Check DC time sync status and drift.
- Check DNS SRV records for Kerberos/LDAP.
- Review 4776 volume trend for NTLM usage.
- Review 4769 outliers by user/service.
- Review failed pre-auth events (4771).
- Review privileged logons and source hosts.

### 20.2 Weekly hardening checklist

- Review new SPNs and duplicates.
- Review delegation changes (unconstrained/constrained/RBCD).
- Review accounts with pre-auth disabled.
- Review service accounts lacking gMSA migration.
- Review systems still requiring NTLM exceptions.

### 20.3 Monthly security architecture checklist

- Validate admin tiering enforcement.
- Validate krbtgt protection and reset readiness runbook.
- Validate incident telemetry quality and retention.
- Validate break-glass accounts and monitoring.
- Validate legacy app modernization backlog status.

---

## 21) Appendix A: 150 rapid-fire self-test prompts

Use these as flashcards.

1. Define authentication.
2. Define authorization.
3. Define accounting/auditing.
4. Name two primary AD auth protocols.
5. Which protocol uses tickets?
6. Which protocol uses challenge-response?
7. What is KDC?
8. What is AS role?
9. What is TGS role?
10. What is TGT purpose?
11. What is service ticket purpose?
12. What command lists tickets?
13. What command purges tickets?
14. What is SPN format basic?
15. Why are SPNs unique?
16. What does duplicate SPN cause?
17. What is PAC?
18. Where is PAC stored?
19. What is kvno?
20. Why kvno matters?
21. Which account protects TGT encryption?
22. What attack needs krbtgt key?
23. What is Golden Ticket?
24. What is Silver Ticket?
25. What is Kerberoasting?
26. What is AS-REP roasting?
27. Which setting enables AS-REP roast risk?
28. What event ID logs TGT requests?
29. What event ID logs TGS requests?
30. What event ID logs pre-auth failures?
31. What event ID logs NTLM validation?
32. What event ID logs successful logon?
33. What event ID logs failed logon?
34. Why is time sync critical for Kerberos?
35. Default skew tolerance commonly?
36. Tool for Windows time diagnostics?
37. DNS record type for service discovery?
38. Kerberos SRV record example?
39. Why hostname vs IP matters for Kerberos?
40. What is NTLM relay?
41. Control that blocks many SMB relays?
42. Control for LDAP relay resistance?
43. Why gMSA is better than static svc account?
44. What is unconstrained delegation?
45. Why unconstrained is risky?
46. What is constrained delegation?
47. What is RBCD?
48. Which attribute stores RBCD trust?
49. Why ACLs matter for RBCD?
50. What is pass-the-hash?
51. What is pass-the-ticket?
52. Difference between PtH and overpass-the-hash?
53. Why disable NTLMv1?
54. Why prefer AES over RC4?
55. What does `setspn -X` do?
56. What does `setspn -L` do?
57. What does `Resolve-DnsName -Type SRV` test?
58. Why monitor 4769 bursts?
59. Why monitor 4776 trend?
60. Why isolate admin workstations?
61. What is Protected Users group effect?
62. Why shortest practical ticket lifetime helps?
63. Why broad DA logons are dangerous?
64. Why PAC integrity matters?
65. What does `KRB_AP_ERR_MODIFIED` often indicate?
66. What does `KRB_AP_ERR_SKEW` indicate?
67. Why can CNAME break Kerberos if unmanaged?
68. What is principal in Kerberos terms?
69. What is realm?
70. Why KDC is trusted third party?
71. What is authenticator in Kerberos?
72. Why authenticators include timestamp?
73. What is replay attack?
74. Which protocol more legacy in AD?
75. Why NTLM still appears in modern estates?
76. What is fallback authentication?
77. Why does fallback increase risk?
78. Why monitor delegation changes?
79. Why rotate krbtgt twice after compromise?
80. Why event correlation beats single event alerts?
81. Why service account tiering matters?
82. Why disable unused SPNs?
83. Why inventory auth dependencies first?
84. Why phased hardening often required?
85. What is least privilege in service context?
86. Why avoid DA rights on services?
87. Why local admin on delegated host is dangerous?
88. Why credential dumping impacts auth security?
89. Why PAC can include SID history?
90. What is SID history abuse concern?
91. Why event retention is operationally important?
92. Why baseline normal before alert tuning?
93. Why impossible travel logic can misfire in VDI?
94. Why host affinity helps PtT detection?
95. Why use PAWs for privileged accounts?
96. Why explicit credentials event 4648 matters?
97. Why SMB signing can have performance concerns?
98. Why should exceptions be time-bound?
99. Why document SPN owners?
100. Why app teams must join auth change process?
101. What is `LmCompatibilityLevel`?
102. Which value usually means NTLMv2 only?
103. Why check both endpoint and DC logs?
104. Why AP-REP matters for mutual auth?
105. Why service key mismatch causes AP failure?
106. Why stale DNS entries harm authentication?
107. Why virtualization snapshots can cause skew?
108. Why KDC outage affects logons broadly?
109. Why cached credentials can mask problems temporarily?
110. Why ticket purge helps troubleshooting?
111. Why SPN with wrong port can fail?
112. Why multiple forests complicate auth?
113. Why trust direction matters for cross-forest auth?
114. Why selective auth can block expected access?
115. Why constrained delegation should be explicit and minimal?
116. Why unconstrained delegation should be rare?
117. Why RBCD can be safer if governed?
118. Why RBCD can be dangerous if ACL hygiene weak?
119. Why monitor computer object ACL changes?
120. Why account lockout not relevant to offline cracking?
121. Why Kerberoast is often stealthy initially?
122. Why RC4-only accounts should be prioritized?
123. Why disable pre-auth exceptions quickly?
124. Why broad NTLM disable can break legacy line-of-business apps?
125. Why run pilot groups before domain-wide policy?
126. Why track auth protocol usage per app?
127. Why auth modernization is a program, not a switch?
128. Why service principal governance needs ownership?
129. Why KDC and DNS health dashboards should be linked?
130. Why red and blue teams need shared protocol vocabulary?
131. Why packet captures still useful despite logs?
132. Why logs may miss dropped/failed pre-network events?
133. Why endpoint EDR context helps auth investigations?
134. Why machine accounts are high-value too?
135. Why backup domain controller security matters equally?
136. Why can silver ticket bypass some DC telemetry?
137. Why app server compromise often leads to auth compromise?
138. Why separate service identities per app tier?
139. Why avoid credential reuse across service accounts?
140. Why change control should include auth impact checks?
141. Why tabletop exercises for krbtgt compromise matter?
142. Why secure time source on forest root PDC?
143. Why deny internet NTP from random hosts?
144. Why monitor sudden stratum changes?
145. Why DNS scavenging policy matters?
146. Why static records for critical DCs need review?
147. Why synthetic auth tests are valuable?
148. Why incident playbooks should include protocol-specific triage?
149. Why interview prep should include real command output reading?
150. Why protocol fundamentals remain core for both offense and defense?

---

## 22) Appendix B: End-to-end auth triage worksheet template

Use this template during incidents.

Case ID:

Date/time opened:

Reporter:

Affected users:

Affected hosts:

Affected services/SPNs:

Symptoms:

Protocol observed (Kerberos/NTLM/unknown):

DNS checks completed (Y/N):

Time sync checks completed (Y/N):

Ticket cache checks completed (Y/N):

SPN uniqueness checks completed (Y/N):

Delegation settings checked (Y/N):

Security log event IDs reviewed:

Potential attack indicators observed:

Containment actions:

Remediation actions:

Validation steps:

Final root cause:

Lessons learned:

Owner:

Closure date:

---

## 23) Final condensed zero-to-hero recap

- Authentication proves identity; authorization grants rights.
- NTLM is legacy challenge-response with relay/hash-reuse risk.
- Kerberos is ticket-based with AS/TGS/AP phases.
- TGT and TGS are encrypted for different keys and purposes.
- PAC carries identity authorization context inside tickets.
- SPNs map services to account keys and must be unique.
- Delegation solves double hop but introduces major abuse paths.
- Time and DNS are non-negotiable dependencies for stable Kerberos.
- Common attacks exploit protocol design and operational misconfiguration.
- Strong detection plus hardening reduces attacker dwell time.
- Repeated labs build intuition faster than memorization alone.
- Mastery comes from linking packets, logs, and identity architecture.

---

# End of Chapter
