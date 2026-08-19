# Security Glossary

## A

**Access Control List (ACL)**: Rules that define which users or systems can access specific resources and what operations they can perform.

**Active Directory (AD)**: Microsoft's directory service for Windows domain networks that manages users, computers, and other network resources.

**Address Resolution Protocol (ARP)**: A protocol used to map an IP address to a physical machine address (MAC) on a local network.

**ARP Poisoning**: An attack where an attacker sends falsified ARP messages to link their MAC address with the IP address of a legitimate network device.

**AS-REP Roasting**: An attack against Kerberos where users without pre-authentication enabled can have their TGT hash requested and cracked offline.

**Asymmetric Cryptography**: Encryption system using two mathematically linked keys (public and private) where one encrypts and the other decrypts.

**Authentication**: The process of verifying the identity of a user, process, or device.

**Authorization**: The process of determining what an authenticated user is permitted to do.

## B

**Blue Team**: Security professionals responsible for defending infrastructure, monitoring logs, and responding to incidents.

**Buffer Overflow**: A software vulnerability where a program writes more data to a buffer than it can hold, potentially allowing code execution.

**Brute Force Attack**: A trial-and-error method of discovering credentials or encryption keys by systematically trying all possibilities.

## C

**Command and Control (C2)**: Infrastructure used by attackers to maintain communication with compromised systems.

**Cross-Site Scripting (XSS)**: A web security vulnerability allowing attackers to inject malicious scripts into content viewed by other users.

**Cryptography**: The practice and study of techniques for secure communication in the presence of adversaries.

## D

**DACL (Discretionary Access Control List)**: Part of Windows security descriptor that specifies access rights for specific users or groups.

**DCSync**: An attack technique that mimics domain controller behavior to request password hashes from Active Directory.

**Denial of Service (DoS)**: An attack that aims to make a machine or network resource unavailable to its intended users.

**DNS Spoofing**: An attack where DNS records are modified to redirect traffic to malicious sites.

**Domain Controller (DC)**: A server in an Active Directory network that responds to authentication requests and verifies users.

**DLL Injection**: A technique used to run code within the address space of another process by forcing it to load a dynamic-link library.

## E

**Encapsulation**: The process of wrapping data with protocol headers as it moves down the OSI layers.

**Encryption**: The process of converting information into a code to prevent unauthorized access.

**Enumeration**: The process of extracting information about network resources, shares, users, groups, and other network characteristics.

**Exploit**: A piece of software, data, or sequence of commands that takes advantage of a vulnerability.

## F

**Firewall**: A network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules.

**Fuzzing**: An automated software testing technique that involves providing invalid, unexpected, or random data as inputs to a program.

## G

**Golden Ticket**: A forged Kerberos TGT (Ticket Granting Ticket) that provides unlimited access to Active Directory resources.

**Group Policy Object (GPO)**: A collection of settings that define what a system will look like and how it will behave for defined groups of users and computers.

## H

**Hash**: A fixed-size string generated from input data of any size using a mathematical function, used for data integrity and password storage.

**Honeypot**: A security mechanism set to detect, deflect, or study attempts at unauthorized use of information systems.

**HTTP/HTTPS**: Protocols for transmitting hypertext documents on the web, with HTTPS adding encryption via TLS/SSL.

## I

**IDS/IPS (Intrusion Detection/Prevention System)**: Security technologies that monitor network traffic for suspicious activity (IDS) and can take action to block it (IPS).

**IoC (Indicator of Compromise)**: Forensic data that identifies potentially malicious activity on a system or network.

## K

**Kerberos**: A network authentication protocol that uses tickets to allow nodes communicating over a non-secure network to prove their identity.

**Kerberoasting**: An attack that extracts service account credentials by requesting a Kerberos service ticket (TGS) and cracking it offline.

## L

**Lateral Movement**: Techniques used by attackers to move deeper into a network in search of sensitive data or higher privileges.

**LDAP (Lightweight Directory Access Protocol)**: An open protocol for accessing and maintaining distributed directory information services.

**Linux Capabilities**: A partitioning of root privileges into distinct units that can be independently assigned to processes.

## M

**MAC Flooding**: An attack on network switches that overwhelms the switch's MAC address table, potentially causing it to behave like a hub.

**Metasploit**: A penetration testing framework that provides information about security vulnerabilities and aids in penetration testing.

**MITM (Man-in-the-Middle)**: An attack where the attacker secretly intercepts and relays messages between two parties who believe they are communicating directly.

## N

**Nmap**: A network scanning tool used for network discovery and security auditing.

**NTFS (New Technology File System)**: Windows' default file system that supports ACLs, journaling, and other security features.

## O

**OSI Model**: A conceptual framework that standardizes the functions of a telecommunication or computing system into seven abstraction layers.

**OWASP (Open Web Application Security Project)**: A nonprofit foundation that works to improve software security through community-led projects.

## P

**Pass-the-Hash**: An attack technique where an attacker captures a password hash and uses it to authenticate without needing the plaintext password.

**Penetration Testing**: An authorized simulated cyberattack on a computer system performed to evaluate its security.

**Persistence**: Techniques used by attackers to maintain access to compromised systems across restarts and credential changes.

**Phishing**: A social engineering attack that aims to steal sensitive information by masquerading as a trustworthy entity.

**Pivoting**: Using a compromised system to attack other systems on the same network that are not directly accessible.

**PKI (Public Key Infrastructure)**: A set of roles, policies, hardware, software, and procedures needed to create, manage, distribute, use, store, and revoke digital certificates.

**Privilege Escalation**: The act of exploiting a bug, design flaw, or configuration oversight to gain elevated access to resources.

## R

**RCE (Remote Code Execution)**: The ability of an attacker to execute arbitrary code on a target machine from a remote location.

**Red Team**: Security professionals who simulate real-world attacks to test an organization's defenses.

**Registry**: A hierarchical database in Windows that stores low-level settings for the operating system and installed applications.

**Reverse Shell**: A type of shell where the target machine initiates the connection back to the attacker's machine.

## S

**SACL (System Access Control List)**: Windows ACL that specifies which security events should be logged.

**Shell**: A user interface for access to an operating system's services (e.g., bash, PowerShell).

**SMB (Server Message Block)**: A network file sharing protocol that allows applications to read and write to files and request services from server programs.

**SQL Injection**: A code injection technique that attacks data-driven applications by inserting malicious SQL statements.

**SSH (Secure Shell)**: A cryptographic network protocol for operating network services securely over an unsecured network.

**SSL/TLS (Secure Sockets Layer/Transport Layer Security)**: Cryptographic protocols designed to provide communications security over a computer network.

**Steganography**: The practice of concealing messages or information within other non-secret text or data.

**Subnetting**: The practice of dividing a network into two or more smaller networks.

**Symmetric Cryptography**: Encryption system where the same key is used for both encryption and decryption.

## T

**TCP/IP (Transmission Control Protocol/Internet Protocol)**: The fundamental communication protocols of the internet.

**Three-Way Handshake**: The method used by TCP to set up a TCP/IP connection over an Internet Protocol based network (SYN, SYN-ACK, ACK).

**TGS (Ticket Granting Service)**: In Kerberos, a ticket that allows a client to authenticate to a specific service.

**TGT (Ticket Granting Ticket)**: In Kerberos, an authentication ticket that allows a client to request TGS tickets without re-authenticating.

**Tunneling**: Encapsulating one network protocol within another to transmit data securely or bypass network restrictions.

## V

**VLAN (Virtual Local Area Network)**: A logical subnetwork that groups devices together regardless of their physical location.

**VPN (Virtual Private Network)**: A service that creates a secure, encrypted connection over a less secure network, such as the internet.

**Vulnerability**: A weakness in a system that can be exploited by a threat actor to perform unauthorized actions.

## W

**WAF (Web Application Firewall)**: A firewall that monitors, filters, and blocks HTTP traffic to and from a web application.

**White Team**: Security professionals who design and oversee security exercises, acting as referees between red and blue teams.

**Wireshark**: A network protocol analyzer that captures and displays network traffic in real-time.

## Z

**Zero-Day**: A vulnerability that is unknown to the vendor or has no available patch, making it highly valuable to attackers.