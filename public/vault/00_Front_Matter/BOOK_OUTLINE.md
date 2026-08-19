# OSCP & Advanced Security Preparation - Master Course Syllabus

---
title: "Master Course Syllabus & Progress Tracker"
parent: "[[00_Front_Matter]]"
tags:
  - syllabus
  - roadmap
  - tracking
  - curriculum
created: 2026-01-23
updated: 2026-01-23
---

> **How to Use This Syllabus**: This document serves as your primary roadmap. It details the learning objectives, key concepts, and practical exercises for every chapter in the vault. Use this to track your progress and understand the scope of your journey.

---

## Table of Contents
1. [00. Front Matter & Orientation](#00-front-matter--orientation)
2. [01. Foundations: The Hacker Mindset](#01-foundations-the-hacker-mindset)
3. [02. Networking: The Digital Nervous System](#02-networking-the-digital-nervous-system)
4. [03. Linux Security Operations](#03-linux-security-operations)
5. [03b. Bash Scripting: Zero to Hero](#03b-bash-scripting-zero-to-hero)
6. [04. Windows & Active Directory Fundamentals](#04-windows--active-directory-fundamentals)
7. [05. Web Application Security](#05-web-application-security)
8. [06. Active Directory Attacks & Defense](#06-active-directory-attacks--defense)
9. [07. Cryptography in Practice](#07-cryptography-in-practice)
10. [08. Tooling & Workflows](#08-tooling--workflows)
11. [09. Reporting & Professional Skills](#09-reporting--professional-skills)
12. [10. Appendix & Reference](#10-appendix--reference)

---

## 00. Front Matter & Orientation
*Establish the rules of engagement and set up your workspace.*

- **[[START_HERE]] - Usage Guide & Learning Path**
    - **Summary**: The comprehensive manual for using this vault, setting up labs, and study methodologies.
    - **Key Topics**: Vault architecture, study strategies (Pomodoro/SRS), lab hardware requirements, safety protocols.
    - **Action Item**: specific lab setup instructions.

- **[[VAULT_STYLE_GUIDE]] - Contributing Standards**
    - **Summary**: Standards for writing notes, formatting code, and documenting exploits.
    - **Key Topics**: Markdown syntax, front matter, code block conventions, diagramming with Mermaid.

- **[[GLOSSARY]] - Technical Terminology**
    - **Summary**: A living database of security definitions.
    - **Key Topics**: Acronyms (TGT, LFI, RCE), protocol definitions, and attack terminology.

---

## 01. Foundations: The Hacker Mindset
*Before you type a command, you must understand the battlefield, the rules, and the philosophy.*

- **[[01_Security_Mindset]] - Methodology, Ethics, and Law**
    - **Summary**: Defines what it means to be an ethical hacker. Covers the "Try Harder" philosophy and legal boundaries.
    - **Key Topics**: White/Gray/Black box testing, authorization, CFAA (US Law), scope of work.
    - **Lab**: None (Theory).

- **[[02_Virtual_Lab_Architecture]] - Designing Enterprise-Grade Labs**
    - **Summary**: Detailed architectural guide for building a safe, isolated, and complex practice environment.
    - **Key Topics**: Hypervisors (Type 1 vs 2), network segmentation (NAT/Host-Only/Bridged), Active Directory lab design.
    - **Lab**: Draw your lab network diagram.

- **[[03_Kali_Linux_Deep_Dive]] - Shell, Package Management, Customization**
    - **Summary**: moving beyond "using" Kali to "mastering" the OS.
    - **Key Topics**: APT package management, customization (zsh/bash), service management, directory structure.
    - **Lab**: Customize your terminal prompt and aliases.

- **[[04_Essential_Tools_Overview]] - The Pentagon of Power**
    - **Summary**: Deep dive into the top 5 tools you will use 90% of the time.
    - **Key Topics**: Nmap (scanning), Netcat (connectivity), Wireshark (analysis), Burp Suite (web), Metasploit (exploitation).
    - **Lab**: Establish connections between two VMs using netcat.

- **[[05_Reporting_and_Documentation]] - Keeping Professional Notes**
    - **Summary**: Why documentation saves lives (and passes exams).
    - **Key Topics**: Note-taking structures, evidence collection, screenshot management, backup strategies.
    - **Lab**: Set up your note-taking tool (Obsidian/CherryTree).

- **[[06_Operational_Security]] - OpSec for Red Teamers**
    - **Summary**: Protecting yourself and your client data during an engagement.
    - **Key Topics**: VPNs, Tor, proxychains, VM isolation, data encryption (LUKS/Veracrypt).
    - **Lab**: Configure Proxychains to route traffic through Tor.

- **[[07_Virtualization_Internals]] - Hypervisors, Containers, and Docker**
    - **Summary**: Understanding the virtualization layer itself, as modern infrastructure relies on it.
    - **Key Topics**: VM escapes (theory), Docker containerization, escaping containers, Kubernetes basics.
    - **Lab**: Spin up a vulnerable web app in a Docker container.

- **[[08_Scripting_Prerequisites]] - Python vs Bash vs PowerShell**
    - **Summary**: A comparative analysis of when to use which language.
    - **Key Topics**: Interpreted vs Compiled, standard libraries, Choosing the right tool for the job.
    - **Lab**: Write "Hello World" in all three languages.

- **[[09_Effective_Google_Dorking]] - OSINT Foundations**
    - **Summary**: Using search engines as a reconnaissance tool.
    - **Key Topics**: Advanced operators (filetype, site, intitle), Google Hacking Database (GHDB), Shodan basics.
    - **Lab**: Find exposed webcams or open directories using Google Dorks.

- **[[10_The_Pentest_Lifecycle]] - PTES and Engagement Standards**
    - **Summary**: The standard professional workflow from start to finish.
    - **Key Topics**: Pre-engagement, Intelligence Gathering, Threat Modeling, Vulnerability Analysis, Exploitation, Post-Exploitation, Reporting.
    - **Lab**: Draft a mock Pre-engagement questionnaire.

---

## 02. Networking: The Digital Nervous System
*You cannot hack a network if you don't understand how packets move.*

- **[[01_Networking_Architecture_Models]] - OSI vs TCP/IP**
    - **Summary**: The theoretical models that govern all communication.
    - **Key Topics**: 7 Layers of OSI, Encapsulation/Decapsulation, PDU (Protocol Data Units).
    - **Lab**: Map the OSI layers to a Wireshark capture.

- **[[02_Link_Layer_Attacks]] - Ethernet, ARP, and VLANs**
    - **Summary**: Attacking the local network (Layer 2).
    - **Key Topics**: MAC addresses, ARP Spoofing/Poisoning, MAC Flooding, VLAN Hopping (Switch Spoofing/Double Tagging).
    - **Lab**: Perform an ARP Spoofing attack against a lab VM.

- **[[03_Internet_Protocol_Deep_Dive]] - IPv4/IPv6 & Routing**
    - **Summary**: How the internet routes traffic (Layer 3).
    - **Key Topics**: IPv4 headers, Fragmentation attacks, IPv6 basics, Routing protocols (BGP/OSPF overview), ICMP redirection.
    - **Lab**: Analyze an IP header in Wireshark.

- **[[04_Transport_Layer_Mechanics]] - TCP & UDP**
    - **Summary**: Connection-oriented vs connectionless communication (Layer 4).
    - **Key Topics**: TCP 3-Way Handshake, TCP Flags (SYN, ACK, FIN, RST), UDP characteristics, Flow control.
    - **Lab**: Perform a manual TCP handshake using Scapy.

- **[[05_DNS_Architecture_and_Attacks]] - The Phonebook of the Internet**
    - **Summary**: Domain Name System hierarchy and exploitation.
    - **Key Topics**: Records (A, AAAA, MX, TXT, SRV), Zone Transfers (AXFR), DNS Cache Snooping, DNS Tunneling.
    - **Lab**: Configure a DNS tunnel to exfiltrate data.

- **[[06_HTTP_HTTPS_Protocol_Internals]] - The Language of the Web**
    - **Summary**: Deep dive into Layer 7's most popular protocol.
    - **Key Topics**: Methods (GET, POST, PUT, DELETE), Headers, Status Codes, Cookies, TLS handshake mechanics.
    - **Lab**: Manually craft HTTP requests using Netcat/Telnet.

- **[[07_SMB_NetBIOS_and_RPC]] - Windows Networking Core**
    - **Summary**: The protocols that power Windows networks.
    - **Key Topics**: SMB versions (1/2/3), NetBIOS, MSRPC, Null Sessions, SMB Signing requirements.
    - **Lab**: Enumerate SMB shares using `enum4linux`.

- **[[08_Packet_Analysis_Forensics]] - Wireshark & TShark**
    - **Summary**: Advanced traffic analysis and forensics.
    - **Key Topics**: Display filters, Following streams, Extracting files from PCAP, TShark command line usage.
    - **Lab**: Extract a transferred malware executable from a PCAP file.

- **[[09_Firewall_IDS_Evasion]] - Beating the Blue Team**
    - **Summary**: Techniques to bypass network controls.
    - **Key Topics**: Packet fragmentation, Decoys (nmap -D), Source port manipulation, MTU adjustments, Timing.
    - **Lab**: Scan a target through a firewall using fragmentation.

- **[[10_Tunneling_and_Pivoting]] - Moving Through the Network**
    - **Summary**: Accessing unreachable networks via compromised hosts.
    - **Key Topics**: SSH Port Forwarding (Local/Remote/Dynamic), Chisel, Ligolo-ng, SOCAT, Proxychains.
    - **Lab**: Pivot from an external network to an internal isolated network.

---

## 03. Linux Security Operations
*Mastering the penguin is mandatory for both attacking and defending.*

- **[[01_Linux_Kernel_Architecture]] - Core Concepts**
    - **Summary**: How Linux works under the hood.
    - **Key Topics**: User Space vs Kernel Space, Ring 0-3, System Calls, Loadable Kernel Modules (LKM).
    - **Lab**: List loaded kernel modules and check kernel version.

- **[[02_Filesystem_Hierarchy_Standard]] - Navigation & Structure**
    - **Summary**: Understanding where things live in Linux.
    - **Key Topics**: `/etc`, `/var`, `/proc`, `/dev`, Inodes, Mounting, LVM basics.
    - **Lab**: Explore the `/proc` filesystem to find process information.

- **[[03_User_Identity_Authentication]] - Who Are You?**
    - **Summary**: Linux authentication mechanisms.
    - **Key Topics**: `/etc/passwd`, `/etc/shadow`, PAM (Pluggable Authentication Modules), SSH keys, Sudoers configuration.
    - **Lab**: Crack a shadow hash using John the Ripper.

- **[[04_Permissions_and_Capabilities]] - Access Control**
    - **Summary**: Controlling who can do what.
    - **Key Topics**: UGO (User/Group/Others), Octal permissions, SUID/SGID, Sticky Bit, POSIX Capabilities (getcap/setcap), ACLs.
    - **Lab**: Create a SUID binary and exploit it to gain root.

- **[[05_Bash_Scripting_Automation]] - Essential One-Liners**
    - **Summary**: Quick automation for the command line.
    - **Key Topics**: Loops in terminal, Text processing (sed, awk, cut, grep, tr), xargs.
    - **Lab**: Write a one-liner to ping sweep a subnet.

- **[[06_Linux_Networking_Stack]] - Configuration & Firewalling**
    - **Summary**: Managing network interfaces and traffic control.
    - **Key Topics**: `ip` command suite, `netstat`/`ss`, iptables chains and rules, nftables, network namespaces.
    - **Lab**: Write an iptables rule to block all incoming traffic except SSH.

- **[[07_Process_Management_Services]] - Keeping Things Running**
    - **Summary**: Service and process lifecycle management.
    - **Key Topics**: Systemd (systemctl), Init.d, Journalctl, Cron jobs, At, Background/Foreground jobs (`&`, `bg`, `fg`).
    - **Lab**: Create a malicious systemd service for persistence.

- **[[08_Linux_Logging_Auditing]] - Leaving No Trace (or Finding One)**
    - **Summary**: Understanding Linux logs.
    - **Key Topics**: Syslog (`/var/log`), Auth.log, Utmp/Wtmp/Btmp, Auditd, Log rotation.
    - **Lab**: Clear specific entries from `auth.log` (simulated).

- **[[09_Linux_Privilege_Escalation]] - From User to Root**
    - **Summary**: The core methodology for Linux PrivEsc.
    - **Key Topics**: Kernel exploits, SUID abuse, Cron wildcards, Path hijacking, NFS no_root_squash, Weak permissions.
    - **Lab**: Escalate privileges on a vulnerable VM.

- **[[10_Linux_Hardening_Defense]] - Locking It Down**
    - **Summary**: Defensive measures for Linux.
    - **Key Topics**: SSH hardening, Fail2Ban, AppArmor/SELinux basics, Kernel parameters (sysctl).
    - **Lab**: Harden an SSH configuration to reject password auth.

---

## 03b. Bash Scripting: Zero to Hero
*Automate everything. If you do it twice, script it.*

- **[[01_Intro_Shebang_Permissions]]**: Making scripts executable, choosing the interpreter.
- **[[02_Variables_and_Data_Types]]**: Storage basics, scope, environmental variables.
- **[[03_Input_and_Output]]**: `read`, `echo`, `printf`, user interaction.
- **[[04_Arithmetic_Operations]]**: Math in bash (`let`, `$(( ))`).
- **[[05_Redirection_and_Pipes]]**: Managing streams (`>`, `>>`, `|`, `2>`).
- **[[06_Exit_Status_and_Logic]]**: `$?`, boolean logic, chaining commands.
- **[[07_Conditional_Tests]]**: File tests (`-f`, `-d`), string tests, integer tests.
- **[[08_If_Else_Statements]]**: Branching logic structures.
- **[[09_Case_Statements]]**: Clean menus and pattern matching.
- **[[10_Loops_For]]**: Iterating over lists and ranges.
- **[[11_Loops_While_Until]]**: Conditional looping and infinite loops.
- **[[12_Positional_Parameters]]**: Handling CLI arguments (`$1`, `$@`).
- **[[13_Indexed_Arrays]]**: working with lists of data.
- **[[14_Associative_Arrays]]**: Key-Value pairs in bash (Bash 4.0+).
- **[[15_String_Manipulation]]**: Substrings, replacement, length.
- **[[16_Functions_and_Scope]]**: Writing reusable code blocks.
- **[[17_Debugging_and_Error_Handling]]**: `set -x`, traps, error logging.
- **[[18_Text_Processing_Essentials]]**: Review of cut, sort, uniq, tr.
- **[[19_Advanced_Text_Sed]]**: Stream editor deep dive.
- **[[20_Advanced_Text_Awk]]**: Pattern scanning and processing language.
- **[[21_Cron_and_Scheduling]]**: Automating script execution.
- **[[22_Job_Control_and_Background]]**: Managing processes within scripts.
- **[[23_Network_Interaction_Native]]**: Using `/dev/tcp` for sockets.
- **[[24_Network_Interaction_Curl_Wget]]**: Web interaction via script.
- **[[25_JSON_Parsing_JQ]]**: Handling API data.
- **[[26_Script_1_System_Inventory]]**: Project - Build a recon script.
- **[[27_Script_2_Log_Analyzer]]**: Project - Build a forensics tool.
- **[[28_Script_3_Network_Sweeper]]**: Project - Build a scanner.
- **[[29_Script_4_Interactive_Attack_Panel]]**: Project - Build a C2-lite menu.
- **[[30_Final_Project_The_Recon_Suite]]**: Capstone - Full automation suite.

---

## 04. Windows & Active Directory Fundamentals
*The corporate environment standard.*

- **[[01_Windows_OS_Architecture]]**: Kernel, HAL, Registry, PE Format.
- **[[02_PowerShell_Offensive_Defensive]]**: Syntax, Cmdlets, AMSI bypass theory.
- **[[03_Active_Directory_Structure]]**: Domains, Forests, Trees, Trust relationships.
- **[[04_Authentication_Protocols_Windows]]**: NTLM vs Kerberos, LSASS.
- **[[05_Windows_Permissions_ACLs]]**: DACLs, SACLs, SDDL, Inheritance.
- **[[06_Windows_Services_Processes]]**: Critical processes (lsass.exe, svchost.exe).
- **[[07_Active_Directory_Enumeration]]**: PowerView, BloodHound ingestors, LDAP.
- **[[08_Group_Policy_Objects]]**: How GPOs work and how to abuse them.
- **[[09_Windows_Privilege_Escalation]]**: Unquoted service paths, Token impersonation.
- **[[10_Windows_Persistence_Mechanisms]]**: Registry run keys, Scheduled tasks, WMI.

---

## 05. Web Application Security
*The most common attack surface.*

- **[[01_Web_Architecture_Components]]**: Client-Server, Proxies, WAFs.
- **[[02_OWASP_Top_10_Modern]]**: The 2021+ risk categories.
- **[[03_Injection_Attacks_Deep_Dive]]**: SQLi (all types), Command Injection.
- **[[04_XSS_Client_Side_Attacks]]**: Reflected, Stored, DOM-based XSS.
- **[[05_Broken_Access_Control]]**: IDOR, Path Traversal.
- **[[06_Authentication_Session_Mgmt]]**: Brute force, JWT attacks, Cookie theft.
- **[[07_Server_Side_Request_Forgery]]**: SSRF to internal network.
- **[[08_File_Upload_Attacks]]**: Shell upload, MIME bypass, Magic bytes.
- **[[09_Web_Reconnaissance_Fuzzing]]**: Directory busting, Vhost enumeration.
- **[[10_Web_Cache_Poisoning_Desync]]**: Advanced HTTP attacks.

---

## 06. Active Directory Attacks & Defense
*Where the Kingdom Keys are kept.*

- **[[01_Credential_Harvesting]]**: LLMNR/NBT-NS Poisoning (Responder).
- **[[02_Kerberos_Attacks_I]]**: Kerberoasting, AS-REP Roasting.
- **[[03_Kerberos_Attacks_II]]**: Golden/Silver Tickets.
- **[[04_Delegation_Attacks]]**: Unconstrained, Constrained, RBCD.
- **[[05_Lateral_Movement_Techniques]]**: PsExec, WMI, WinRM, DCOM.
- **[[06_Active_Directory_Certificate_Services]]**: ADCS abuse (PetitPotam).
- **[[07_Domain_Trust_Attacks]]**: Jumping between domains.
- **[[08_DCSync_and_Shadow_Copies]]**: Mimikatz DCSync, NTDS.dit extraction.
- **[[09_BloodHound_Analysis]]**: Finding the shortest path to DA.
- **[[10_AD_Forest_Recovery_Defense]]**: How to rebuild after a breach.

---

## 07. Cryptography in Practice
*Breaking codes and securing secrets.*

- **[[01_Cryptography_Foundations]]**: XOR, Encoding vs Encryption.
- **[[02_PKI_TLS_Infrastructure]]**: Certificates, CAs, Trust chains.
- **[[03_Password_Cracking_Methodology]]**: Hashcat, John, Mask attacks.
- **[[04_Encryption_at_Rest]]**: BitLocker, EFS.
- **[[05_Cryptographic_Failures]]**: Padding Oracles, Weak ciphers.
- **[[06_Symmetric_Algorithms]]**: AES, DES, RC4.
- **[[07_Asymmetric_Algorithms]]**: RSA, ECC.
- **[[08_Hashing_Integrity]]**: MD5, SHA1, SHA2, Collisions.
- **[[09_SSH_Infrastructure]]**: Keys, Agents, Forwarding.
- **[[10_Steganography]]**: Hiding data in images/audio.

---

## 08. Tooling & Workflows
*Mastering your arsenal.*

- **[[01_Advanced_Nmap_Scripting]]**: Writing NSE scripts.
- **[[02_Metasploit_Beyond_Basics]]**: Resource scripts, custom modules.
- **[[03_Burp_Suite_Pro_Workflows]]**: Intruder, Sequencer, Extensions.
- **[[04_C2_Frameworks_Overview]]**: Cobalt Strike, Sliver, Covenant.
- **[[05_Python_for_Pentesters]]**: Writing custom exploits.
- **[[06_Go_for_Security]]**: High-performance tools.
- **[[07_Docker_for_Pentesters]]**: Containerized toolkits.
- **[[08_Mobile_Hacking_Tools]]**: Frida, Objection, MobSF.
- **[[09_Cloud_Tools_AWS]]**: Pacu, ScoutSuite.
- **[[10_Wi-Fi_Hacking_Tools]]**: Aircrack-ng suite.

---

## 09. Reporting & Professional Skills
*The difference between a script kiddie and a professional.*

- **[[01_Executive_Reporting]]**: Translating tech to business risk.
- **[[02_Technical_Documentation]]**: Writing reproducible findings.
- **[[03_Client_Communication]]**: Handling meetings and conflicts.
- **[[04_Note_Taking_Strategies]]**: Building a personal knowledge base.

---

## 10. Appendix & Reference
- **[[01_Global_Cheatsheets]]**: Quick reference commands.
- **[[02_Building_Home_Lab_Detailed]]**: Step-by-step lab build guide.

---
*End of Syllabus*
