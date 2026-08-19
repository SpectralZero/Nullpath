## INTRODUCTION

Active Directory (AD) serves as the backbone of enterprise identity and is often the primary target for attackers seeking to control a network. Rather than just a database of users and computers, it is the central authority for authentication and authorization. For cybersecurity professionals, a deep understanding of Active Directory is non-negotiable; misconfigurations here can lead to widespread compromise. This module dissects the core components, architectural hierarchy, and essential protocols of AD, providing the foundational knowledge required to audit, manage, and secure Windows enterprise environments effectively.

## IMPORTANCE OF ACTIVE DIRECTORY

Before diving into the mechanics, it is vital to understand that Active Directory is more than an inventory tool; it is the security boundary of the organization. Compromise of the AD usually equates to a total compromise of the enterprise.

![](https://cdn.cyberranges.com//public/user/62fd23a7a85b73000733295f/7fbe818b_activeDirectory.jpg)

The key service in Active Directory is **Active Directory Domain Services (AD DS)**, which is our primary focus. The server that runs this service is called the Domain Controller (DC). AD DS stores directory information and handles the interaction of the user with the domain. AD DS verifies access when a user signs into a device or attempts to connect to a server over a network. It also controls which users have access to each resource, as well as group policies.

Active Directory information is used to authenticate or authorize the users or computers to resources that are part of the network. Benefits of the AD include:

- **Access Control:** Determines which resources a specific user can access.
    
- **Auditing:** Functionality to determine whether each user has complied with all policies and procedures.
    

## OTHER ACTIVE DIRECTORY SERVICES

While AD DS is the primary service for identity and access management, several other services extend Active Directory's capabilities. Understanding these services is important for assessing the full security landscape.

- **Lightweight Directory Services (AD LDS):** An implementation of the LDAP protocol for AD DS that runs as a service on Windows Server. It provides similar functionality to AD DS but does not require the creation of domains or deployment of a domain controller.
    
- **Certificate Services (AD CS):** Establishes an on-premises public key infrastructure. It can create, validate, and revoke public key certificates used to encrypt files, emails, and network traffic.
    
- **Federation Services (AD FS):** A single sign-on service that allows users to access multiple services or network resources using only one set of credentials.
    
- **Rights Management Services (AD RMS):** Server software for information rights management shipped with Windows Server.
    

> |   |   |
> |---|---|
> ||**Reflection Point:** Besides AD DS, which of the other Active Directory services (like AD CS or AD FS) presents the most significant security risk if not properly configured, and why?|

_Model Answer: Active Directory Certificate Services (AD CS) often presents a high risk. If misconfigured, attackers can exploit certificate templates to request certificates that allow them to impersonate any user, including domain administrators, leading to instant privilege escalation (e.g., PetitPotam or ESC1-ESC8 vulnerabilities)._

## INSTALLATION REQUIREMENTS

To successfully install Active Directory Domain Services, the following prerequisites must be met:

- Windows Server (ranging from 2012-2022)
    
- Minimum Disk space of 200 MB for AD and 50 MB for log files
    
- An NTFS partition with enough free space
    
- Administrative privilege for creating a domain in an existing network
    
- Properly configured TCP/IP
    
- An operational DNS server
    

> |   |   |
> |---|---|
> ||**Watch out for this: DNS Configuration**|
> 
> Active Directory is heavily dependent on a properly configured DNS server. Without functional DNS, clients and servers cannot locate domain controllers, and authentication will fail.

With the technical requirements for deployment established, the next step is to understand how Active Directory is structured to manage both network topology and organizational hierarchy.

## ACTIVE DIRECTORY ARCHITECTURAL STRUCTURES

To manage and secure Active Directory effectively, it is essential to understand its underlying architecture. This architecture is separated into logical and physical structures.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Physical vs. Logical Structure**|
> 
> The **logical structure** (Domains, OUs) is for organizing objects and delegating administration, mirroring a company's hierarchy. The **physical structure** (Sites) is for managing and controlling network replication traffic, mirroring the network's physical topology. They are independent of each other.

### The Physical Structure of an Active Directory

The physical structure is used to configure and manage network traffic replication.

**Domain Controller (DC)**  
A DC is a server running AD DS that responds to security authentication requests. It holds the Active Directory database and Group Policy. For fault tolerance, environments typically have multiple DCs.

**Site**  
A site represents a physical location or a group of well-connected subnets. Sites are used to control replication traffic and help clients locate the nearest DC.

**Replication Components**

- **Connection Object:** Defines a replication connection from a source DC to a destination DC.
    
- **Knowledge Consistency Checker (KCC):** Automatically generates and maintains the replication topology.
    

![](https://cdn.cyberranges.com//public/user/6932cffedabdba0ee85a3a5e/f13341cd_ADsubnetconnect.jpg)

**Global Catalog**  
The Global Catalog is a distributed data repository that contains a searchable, partial copy of every object from every domain in a forest. It is used for finding objects across domains and for providing universal group membership information during user logon.

> |   |   |
> |---|---|
> ||**Key Point: Global Catalog Availability**|
> 
> If a Global Catalog server is not available in a site, user logons for anyone who is not a domain admin can be significantly delayed or fail. The Global Catalog is essential for universal group membership lookup during the logon process.

> |   |   |
> |---|---|
> ||**Reflection Point:** How would you use AD Sites to manage authentication and replication traffic for an organization with a head office in New York and a branch office in London connected by a slower WAN link?|

_Model Answer: You would create two separate Sites (e.g., "NewYork-Site" and "London-Site") and associate the respective subnets with them. This ensures clients authenticate with their local DC, and replication across the WAN link can be scheduled and compressed to conserve bandwidth._

### The Logical Structure of Active Directory

The logical structure is used to organize network resources. AD facilitates the arrangement of all network users, computers, and other objects into logical hierarchical groups.

- **Objects:** The most basic entity in AD (users, groups, printers).
    
- **Organizational Units (OUs):** Logical containers used to organize objects within a domain and delegate administrative responsibilities.
    
- **Domains:** A core administrative and security boundary.
    
- **Trees:** A collection of one or more domains that share a contiguous namespace.
    
- **Forests:** The highest-level container, representing a complete Active Directory instance.
    

> |   |   |
> |---|---|
> ||**Key Point: Security vs. Administrative Boundaries**|
> 
> Domains are **security boundaries**; permissions from one domain do not automatically apply to another without a trust. Organizational Units (OUs) are **administrative containers**; they are used to organize objects and delegate permissions but are not security boundaries.

Every child domain has a two-way, transitive trust relationship with its parent domain.

![](https://cdn.cyberranges.com//public/user/62fd23a7a85b73000733295f/dbda0aee_ADtrustTree.jpg)

> |   |   |
> |---|---|
> ||**Reflection Point:** Consider the concept of a trust relationship. How could an attacker who has compromised a child domain potentially leverage its trust relationship to attack the parent domain in the tree?|

_Model Answer: Because of the two-way transitive trust, an attacker with Domain Admin rights in a child domain might try to forge a Ticket Granting Ticket (Golden Ticket) with the SID History attribute injected (SID History Injection) to impersonate an Enterprise Admin in the parent domain._

## PROTOCOLS

Active Directory supports two primary protocols:

- **LDAP (Lightweight Directory Access Protocol):** An authorization protocol used for querying and modifying data in Active Directory.
    
- **Kerberos:** An authentication protocol used to verify the identity of a user or host.
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Authentication vs. Authorization**|
> 
> **Kerberos** handles authentication (proving who you are), but it does not perform authorization. Individual services check your **LDAP** attributes or Access Control Lists (ACLs) to determine if you have permission to access a specific resource (authorization).

## REMOTE SERVER ADMIN TOOLS

Remote Server Admin Tools (RSAT) allows an administrator to manage Windows server roles remotely using Server Manager, MMC snap-ins, and PowerShell.

![](https://cdn.cyberranges.com/public/user/62fd23a7a85b73000733295f/76517211_picture5.PNG)

**NOTE:** Server Manager allows for the centralized management of local and remote servers without requiring direct console access to the server's desktop interface.

## CONCLUSION

This overview has detailed the core components of Active Directory, from its fundamental services like AD DS to its architectural design. We examined the distinction between the logical structure (Forests, Trees, Domains, OUs) used for administrative organization and the physical structure (Sites, DCs) used to manage network traffic. Understanding these elements, along with the roles of protocols like Kerberos for authentication and LDAP for queries, is the foundation for effectively administering and securing any Windows-based network environment.