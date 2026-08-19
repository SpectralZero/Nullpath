# LINUX FUNDAMENTALS — Complete Zero-to-Hero Mastery Guide

> **Module**: NCSCJO — Linux Operating System Fundamentals
> **Scope**: Linux History, Architecture, File System, Commands, Permissions, Processes, Services, Networking, Text Processing, Shell Scripting, Package Management, Crontab, Firewalls (iptables / UFW), tcpdump, Wireshark Filters, System Performance, Troubleshooting, Docker
> **Level**: Beginner → Intermediate → Advanced → Expert
> **Goal**: Master every Linux concept from absolute zero to professional-grade expertise — even if you have never touched a terminal before

---

# Table of Contents

```
PART I    — WHAT IS LINUX (The Foundation)
  1.  What Is Linux — The Full Story
  2.  Why Linux Matters — Real-World Importance
  3.  Linux Features — Why Professionals Choose It
  4.  Linux Distributions (Distros) — The Linux Family Tree
  5.  The History of Linux — Timeline

PART II   — LINUX TERMINOLOGIES & CORE CONCEPTS
  6.  The Kernel — The Heart of Linux
  7.  The Terminal — Your Window to Power
  8.  The Shell — The Command Interpreter
  9.  CLI vs GUI — Two Worlds
  10. System Virtualization — Running Linux Safely

PART III  — THE LINUX FILE SYSTEM (Everything Is a File)
  11. Linux File System — Architecture & Philosophy
  12. The Directory Tree — Every Folder Explained
  13. Navigating the File System — pwd, cd, ls

PART IV   — LINUX COMMANDS (The Arsenal — Beginner to Expert)
  14. The Terminal Prompt — Understanding What You See
  15. Basic File & Directory Commands (mkdir, rmdir, touch, rm, cp, mv)
  16. Viewing File Contents (cat, more, less, head, tail)
  17. File Information Commands (file, which, locate, find)
  18. Searching Inside Files — grep (Deep Dive with Examples)
  19. The find Command — Deep Dive with Examples
  20. Text Editors — nano and vi/vim
  21. Archives & Compression (tar, zip, unzip, gzip)
  22. Command History & Aliases
  23. Secure Copy — scp

PART V    — FILE PERMISSIONS & OWNERSHIP (The Security Gate)
  24. Understanding Linux Permissions — rwx Explained
  25. chmod — Changing Permissions (Symbolic & Numeric)
  26. chown & chgrp — Changing Ownership
  27. Special Permissions — SUID, SGID, Sticky Bit
  28. Default Permissions — umask

PART VI   — USERS, GROUPS & ACCESS CONTROL
  29. User Management (useradd, userdel, usermod, passwd)
  30. Group Management (groupadd, groupdel, groups)
  31. The /etc/passwd and /etc/shadow Files
  32. Switching Users — su and sudo

PART VII  — PROCESSES & SERVICES (What's Running?)
  33. What Is a Process — Birth to Death
  34. Viewing Processes (ps, top, htop)
  35. Managing Processes (kill, killall, nice, bg, fg, jobs)
  36. Linux Services & Daemons (systemctl, service)

PART VIII — LINUX NETWORKING COMMANDS
  37. Network Configuration (ip, ifconfig)
  38. DNS Tools (dig, nslookup)
  39. Connectivity Testing (ping, traceroute)
  40. Network Statistics (netstat, ss)
  41. Routing (route, ip route)
  42. ARP — Address Resolution Protocol
  43. Downloading Files (wget, curl)
  44. Domain Lookup (whois)

PART IX   — LINUX TEXT MANIPULATION (Power Tools)
  45. awk — The Pattern Processing Powerhouse
  46. sed — Stream Editor
  47. tr — Translate Characters
  48. sort, cut, uniq, wc, diff, tee

PART X    — SHELL OPERATORS & REDIRECTION
  49. Shell Operators (&, &&, ||, |, ;)
  50. Redirection (>, >>, 2>, <)

PART XI   — LINUX CRONTAB (Task Scheduling)
  51. What Is Cron, CronJob, Crontab
  52. Crontab Format & Syntax
  53. Crontab Examples — From Simple to Complex

PART XII  — PACKAGE MANAGEMENT
  54. Core Concepts — Packages, Repositories, Dependencies
  55. APT — Advanced Package Tool (Debian/Ubuntu)
  56. YUM/DNF — Red Hat/CentOS/Fedora

PART XIII — BASH SCRIPTING (Automate Everything)
  57. What Is Bash Scripting — Getting Started
  58. Variables, Input, Output
  59. Conditional Statements (if, elif, else)
  60. Loops (for, while, until)
  61. Functions
  62. Practical Scripts — Real-World Examples

PART XIV  — SYSTEM PERFORMANCE & TROUBLESHOOTING
  63. Why Monitoring Matters
  64. Performance Tools (top, free, df, du, lsof, dstat, vmstat)
  65. Log Files & Journalctl

PART XV   — NETWORK SECURITY TOOLS (The Cyber Arsenal)
  66. tcpdump — Network Packet Capture (Deep Dive)
  67. tcpdump — Basic Usage
  68. tcpdump — Filtering Traffic
  69. tcpdump — Saving and Reading Captures
  70. tcpdump — Comprehensive Real-World Examples
  71. iptables — Linux Firewall Engine (Deep Dive)
  72. iptables — Architecture (Tables, Chains, Rules)
  73. iptables — Essential Commands
  74. iptables — Adding Rules (Comprehensive Examples)
  75. iptables — Complete Server Hardening Example
  76. UFW — Uncomplicated Firewall (Deep Dive)
  77. UFW — Essential Commands
  78. UFW — Complete Server Setup Example
  79. iptables vs UFW — Quick Comparison

PART XVI  — WIRESHARK DISPLAY FILTERS (Complete Reference)
  80. Wireshark — What It Is and Why It Matters
  81. Wireshark Display Filters — IP Address Filters
  82. Wireshark Display Filters — Combining IP Filters
  83. Wireshark Display Filters — Protocol Filters
  84. Wireshark Display Filters — Port Filters
  85. Wireshark Display Filters — Advanced Filters
  86. Wireshark Filters — Quick Reference Summary

PART XVII — SSH, GIT & ESSENTIAL TOOLS
  87. SSH — Secure Shell (Remote Access)
  88. Git — Version Control Basics

PART XVIII — DISK MANAGEMENT & MOUNTING
  89. Disk Management Commands

PART XIX  — SYSTEM HARDENING CHECKLIST
  90. Linux Security Hardening — Complete Checklist

PART XX   — LINUX MASTERY REVIEW
  91. Command Quick Reference — The Complete Cheatsheet
  92. Devil's Advocate — Test Your Knowledge

PART XXI  — DOCKER ON LINUX (Containers)
  93. What Is Docker — Containers Explained
  94. Docker Commands — Essential Operations
  95. Dockerfile — Building Custom Images

PART XXII — HANDS-ON LABS & CHALLENGES
  96. Practice Labs — Test Your Skills

PART XXIII — INTERVIEW PREPARATION
  97. Linux Interview Questions — Prove Your Mastery

PART XXIV — COMPREHENSIVE GLOSSARY
  98. Linux Glossary — Every Term You Need
  99. What's Next — Your Linux Journey
```


---

# PART I — WHAT IS LINUX (The Foundation)

---

# 1. What Is Linux — The Full Story

## 1.1 Definition — Multiple Layers

**Simple Definition (Beginner):**
Linux is a free, open-source operating system — just like Windows or macOS, but built by the community and available for anyone to use, modify, and share at no cost.

**Technical Definition (Intermediate):**
Linux is a Unix-like, multi-user, multitasking operating system kernel created by Linus Torvalds in 1991. Combined with the GNU userland tools, system libraries, and a package manager, it forms a complete operating system known as a "Linux distribution."

**Expert Definition:**
Linux refers specifically to the kernel — the core component that manages hardware resources, process scheduling, memory allocation, device I/O, and system calls. What people colloquially call "Linux" is technically GNU/Linux: the Linux kernel combined with the GNU C Library (glibc), GNU Core Utilities (coreutils), a shell (typically Bash), a package management system, and various userland services — all assembled into a distribution optimized for specific use cases (server, desktop, embedded, security auditing, etc.).

```
THE PIZZA RESTAURANT ANALOGY — UNDERSTANDING LINUX:

  Imagine you want to open a pizza restaurant:

  ┌──────────────────────────────────────────────────────────────┐
  │  WINDOWS / macOS Approach:                                    │
  │    You buy a FRANCHISE (Pizza Hut, Domino's).                │
  │    ✅ Everything is set up for you                            │
  │    ✅ The recipes are provided                                │
  │    ❌ You CANNOT change the recipes                           │
  │    ❌ You pay franchise fees FOREVER                          │
  │    ❌ They control your menu, your prices, your decor         │
  │    ❌ If they go bankrupt, you lose everything                │
  │                                                               │
  │  LINUX Approach:                                              │
  │    You open YOUR OWN restaurant.                              │
  │    ✅ You design your OWN menu                                │
  │    ✅ You choose your OWN recipes                             │
  │    ✅ You set your OWN prices                                 │
  │    ✅ You can change ANYTHING at any time                     │
  │    ✅ It costs NOTHING to start                               │
  │    ✅ Thousands of other chefs share recipes for FREE         │
  │    ❌ You need to learn how to cook (learn the terminal)      │
  │    ❌ You set up the kitchen yourself (initial learning curve)│
  └──────────────────────────────────────────────────────────────┘

  THE BOTTOM LINE:
    Linux gives you COMPLETE FREEDOM and CONTROL,
    but you need to LEARN how to use it.
    That's exactly what this guide teaches you — from ZERO.
```

## 1.2 The Birth of Linux

```
THE ORIGIN STORY:

  ┌──────────────────────────────────────────────────────────────┐
  │  Year: 1991                                                   │
  │  Place: University of Helsinki, Finland                       │
  │  Person: Linus Torvalds (21-year-old CS student)             │
  │                                                               │
  │  Linus was frustrated with MINIX (a teaching OS by           │
  │  Prof. Andrew Tanenbaum). MINIX was limited and              │
  │  couldn't be freely modified. UNIX was powerful but          │
  │  EXPENSIVE (thousands of dollars for a license).             │
  │                                                               │
  │  So Linus decided: "I'll write my OWN operating system."     │
  │                                                               │
  │  On August 25, 1991, Linus posted this famous message        │
  │  on the comp.os.minix newsgroup:                             │
  │                                                               │
  │  ┌──────────────────────────────────────────────────────┐    │
  │  │ "Hello everybody out there using minix -              │    │
  │  │  I'm doing a (free) operating system (just a hobby,  │    │
  │  │  won't be big and professional like gnu) for 386(486) │    │
  │  │  AT clones."                                          │    │
  │  │                             — Linus Torvalds, 1991    │    │
  │  └──────────────────────────────────────────────────────┘    │
  │                                                               │
  │  He was WRONG about "won't be big" — Linux now powers:       │
  │    • 100% of the world's top 500 supercomputers              │
  │    • 80%+ of all web servers                                  │
  │    • 72% of all smartphones (Android = Linux kernel)         │
  │    • ALL of NASA's, SpaceX's, and Tesla's systems            │
  │    • The International Space Station                          │
  │    • Netflix, Google, Facebook, Amazon infrastructure        │
  └──────────────────────────────────────────────────────────────┘
```

---

# 2. Why Linux Matters — Real-World Importance

```
WHY SHOULD YOU LEARN LINUX?

  ┌──────────────────────────────────────────────────────────────┐
  │  REASON 1: CYBERSECURITY REQUIRES IT                         │
  │                                                               │
  │    • 95% of cybersecurity tools run on Linux                 │
  │    • Kali Linux is the #1 penetration testing OS             │
  │    • Most servers you'll attack/defend run Linux             │
  │    • SOC analysts must read Linux logs daily                 │
  │    • Malware analysis often happens on Linux                 │
  │    • If you can't use Linux, you can't do cybersecurity     │
  ├──────────────────────────────────────────────────────────────┤
  │  REASON 2: SERVERS RUN ON LINUX                              │
  │                                                               │
  │    • 80%+ of web servers run Linux (Apache, Nginx)          │
  │    • AWS, Azure, GCP all default to Linux instances         │
  │    • Docker containers run on Linux                          │
  │    • Kubernetes orchestrates Linux containers                │
  ├──────────────────────────────────────────────────────────────┤
  │  REASON 3: IT'S FREE AND OPEN SOURCE                         │
  │                                                               │
  │    • No license fees — EVER                                  │
  │    • Full source code available to study                     │
  │    • Community support from millions of users               │
  │    • You can modify it to fit YOUR needs                     │
  ├──────────────────────────────────────────────────────────────┤
  │  REASON 4: CAREER ADVANCEMENT                                │
  │                                                               │
  │    • Linux skills are in the TOP 5 most-requested IT skills │
  │    • DevOps, Cloud, Security ALL require Linux              │
  │    • Average Linux admin salary: $85,000 – $130,000+        │
  │    • CompTIA Linux+, RHCSA, LFCS certifications             │
  ├──────────────────────────────────────────────────────────────┤
  │  REASON 5: UNMATCHED CONTROL AND POWER                       │
  │                                                               │
  │    "In real open source, you have the right to               │
  │     control your own destiny."                               │
  │                                                               │
  │    • Automate ANYTHING with shell scripts                    │
  │    • No forced updates, no telemetry, no bloatware          │
  │    • Customize every pixel of your desktop                   │
  │    • Run on anything: supercomputers to Raspberry Pi        │
  └──────────────────────────────────────────────────────────────┘
```

---

# 3. Linux Features — Why Professionals Choose It

```
LINUX CORE FEATURES:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐  │
  │  │  OPEN SOURCE   │  │   SECURITY     │  │  STABILITY     │  │
  │  │                │  │                │  │                │  │
  │  │ • Source code  │  │ • Permission   │  │ • Servers run  │  │
  │  │   freely       │  │   system (rwx) │  │   for YEARS    │  │
  │  │   available    │  │ • Built-in     │  │   without      │  │
  │  │ • View, modify │  │   firewall     │  │   rebooting    │  │
  │  │   distribute   │  │   (iptables)   │  │ • Rock-solid   │  │
  │  │ • Community    │  │ • SELinux /    │  │   kernel       │  │
  │  │   driven       │  │   AppArmor     │  │ • Used in      │  │
  │  │ • No vendor    │  │ • Root/user    │  │   mission-     │  │
  │  │   lock-in      │  │   separation   │  │   critical     │  │
  │  └────────────────┘  └────────────────┘  │   systems      │  │
  │                                           └────────────────┘  │
  │  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐  │
  │  │  CLI POWER     │  │ MULTI-USER     │  │  FREE COST     │  │
  │  │                │  │                │  │                │  │
  │  │ • Advanced     │  │ • Multiple     │  │ • $0 license   │  │
  │  │   control      │  │   users        │  │ • $0 updates   │  │
  │  │ • Automation   │  │   simultaneously│ │ • $0 support   │  │
  │  │   via scripts  │  │ • Each with    │  │   (community)  │  │
  │  │ • Remote       │  │   own          │  │ • Enterprise   │  │
  │  │   management   │  │   permissions  │  │   support      │  │
  │  │   via SSH      │  │   and env      │  │   available    │  │
  │  └────────────────┘  └────────────────┘  └────────────────┘  │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘
```

---

# 4. Linux Distributions (Distros) — The Linux Family Tree

## 4.1 What Is a Distro?

A Linux distribution (often abbreviated as **distro**) is a complete operating system built around the Linux kernel. It includes the kernel, system utilities, a package manager, a desktop environment (optional), and pre-installed software.

**Beginner Analogy:**
```
Think of Linux as a CAR ENGINE (the kernel).
A distro is the ENTIRE CAR built around that engine.

  Toyota Camry   = Ubuntu     (reliable, beginner-friendly)
  Jeep Wrangler  = Kali Linux (built for off-road / hacking)
  Ferrari F40    = Arch Linux (high performance, expert-level)
  Ford F-150     = CentOS     (workhorse, built for heavy loads / servers)
  Tesla Model S  = Fedora     (cutting-edge technology)

Same engine type, completely different cars.
```

## 4.2 Major Linux Distribution Families

```
LINUX DISTRIBUTION FAMILY TREE:

  ┌──────────────────────────────────────────────────────────────┐
  │                    THE LINUX KERNEL                           │
  │                         │                                     │
  │        ┌────────────────┼────────────────┐                   │
  │        ▼                ▼                ▼                   │
  │   ┌─────────┐    ┌──────────┐    ┌───────────┐              │
  │   │ DEBIAN  │    │ RED HAT  │    │   ARCH    │              │
  │   │ Family  │    │ Family   │    │  Family   │              │
  │   └────┬────┘    └────┬─────┘    └─────┬─────┘              │
  │        │              │                │                     │
  │   ┌────┴────┐    ┌────┴─────┐    ┌─────┴─────┐              │
  │   │ Ubuntu  │    │ CentOS   │    │ Manjaro   │              │
  │   │ Kali    │    │ Fedora   │    │ EndeavourOS│             │
  │   │ Parrot  │    │ RHEL     │    │ BlackArch │              │
  │   │ Mint    │    │ Rocky    │    │ Garuda    │              │
  │   │ Pop!_OS │    │ AlmaLinux│    └───────────┘              │
  │   └─────────┘    │ Oracle   │                               │
  │                   └──────────┘                               │
  │                                                               │
  │   PACKAGE MANAGERS:                                           │
  │     Debian → apt / dpkg (.deb packages)                      │
  │     Red Hat → yum / dnf / rpm (.rpm packages)                │
  │     Arch   → pacman (.pkg.tar.zst packages)                  │
  └──────────────────────────────────────────────────────────────┘
```

## 4.3 Distribution Comparison Table

| Distro             | Based On             | Package Manager | Best For                           | Difficulty      |
| ------------------ | -------------------- | --------------- | ---------------------------------- | --------------- |
| **Ubuntu**         | Debian               | apt / dpkg      | Beginners, desktop, servers        | ⭐ Easy          |
| **Kali Linux**     | Debian               | apt / dpkg      | Penetration testing, cybersecurity | ⭐⭐⭐ Advanced    |
| **Parrot OS**      | Debian               | apt / dpkg      | Security, privacy, development     | ⭐⭐ Intermediate |
| **Linux Mint**     | Ubuntu               | apt / dpkg      | Windows migrants, desktop          | ⭐ Easy          |
| **Debian**         | — (Original)         | apt / dpkg      | Servers, stability                 | ⭐⭐ Intermediate |
| **CentOS / Rocky** | RHEL                 | yum / dnf       | Enterprise servers                 | ⭐⭐ Intermediate |
| **Fedora**         | — (Red Hat upstream) | dnf             | Developers, cutting-edge           | ⭐⭐ Intermediate |
| **RHEL**           | — (Commercial)       | yum / dnf       | Enterprise, certified environments | ⭐⭐⭐ Advanced    |
| **Arch Linux**     | — (Independent)      | pacman          | Experts, customization             | ⭐⭐⭐⭐ Expert     |
| **Manjaro**        | Arch                 | pacman          | Arch made easier                   | ⭐⭐ Intermediate |

---

# 5. The History of Linux — Timeline

```
THE EVOLUTION OF LINUX:

  ┌──────────┬──────────────────────────────────────────────────────┐
  │ Year     │ Key Development                                      │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 1969     │ UNIX created at AT&T Bell Labs by Ken Thompson       │
  │          │ and Dennis Ritchie. The ancestor of Linux.           │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 1983     │ Richard Stallman launches the GNU Project —          │
  │          │ goal: a complete free operating system.              │
  │          │ Creates GPL (General Public License).                │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 1987     │ MINIX created by Andrew Tanenbaum for teaching.     │
  │          │ Inspired Linus Torvalds to create Linux.            │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 1991     │ Linus Torvalds releases Linux kernel 0.01.          │
  │          │ "Just a hobby, won't be big and professional."      │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 1992     │ Linux licensed under GPL. Communities form.          │
  │          │ First Linux distributions appear (MCC, SLS).        │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 1993     │ Debian and Slackware released — oldest surviving    │
  │          │ distributions still actively maintained.             │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 1994     │ Linux kernel 1.0 released. Red Hat Linux founded.   │
  │          │ SUSE Linux released for enterprise.                  │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 1996     │ Linux 2.0 — first kernel with SMP (multi-CPU)       │
  │          │ support. Tux the penguin becomes the mascot.        │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 2004     │ Ubuntu 4.10 "Warty Warthog" released.               │
  │          │ Makes Linux accessible to everyday users.           │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 2005     │ Git created by Linus Torvalds for kernel            │
  │          │ development. Now powers all of software dev.        │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 2007     │ Android announced — built on the Linux kernel.      │
  │          │ Linux enters the mobile world.                      │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 2008     │ Linux kernel 2.6.27 — enterprise-grade features.    │
  │          │ Kali Linux predecessor (BackTrack) gains popularity.│
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 2011     │ Linux kernel 3.0 released. Chrome OS launches.      │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 2013     │ Docker released — Linux containers go mainstream.   │
  │          │ Kali Linux 1.0 released (replaces BackTrack).       │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 2015     │ Linux kernel 4.0. Windows 10 adds WSL              │
  │          │ (Windows Subsystem for Linux) — Microsoft ♥ Linux.  │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 2020     │ Linux kernel 5.x. Linux powers 100% of the         │
  │          │ world's top 500 supercomputers.                     │
  ├──────────┼──────────────────────────────────────────────────────┤
  │ 2024+    │ Linux kernel 6.x. Dominant in cloud, IoT, AI/ML,   │
  │          │ edge computing. ~4% desktop, 80%+ server share.     │
  └──────────┴──────────────────────────────────────────────────────┘
```

---

# PART II — LINUX TERMINOLOGIES & CORE CONCEPTS

---

# 6. The Kernel — The Heart of Linux

```
THE LINUX KERNEL — UNDERSTANDING THE CORE:

  The kernel is the MOST IMPORTANT part of any operating system.
  It is the FIRST program loaded after the bootloader and it
  remains in memory for the ENTIRE lifetime of the system.

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  BEGINNER ANALOGY — The kernel is like the BRAIN:            │
  │                                                               │
  │    Your BODY = The computer hardware                          │
  │    Your BRAIN = The kernel                                    │
  │    Your THOUGHTS = User applications                          │
  │                                                               │
  │    The brain manages your heartbeat (CPU scheduling),        │
  │    controls your movements (hardware management),             │
  │    stores memories (memory management), and decides           │
  │    what to pay attention to (process prioritization).         │
  │                                                               │
  │    You don't consciously control your heartbeat.              │
  │    Similarly, you don't directly interact with the kernel.   │
  │    It works invisibly, managing everything behind the scenes.│
  │                                                               │
  └──────────────────────────────────────────────────────────────┘

  WHAT THE KERNEL DOES:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  1. PROCESS MANAGEMENT                                        │
  │     • Creates, schedules, and terminates processes           │
  │     • Decides which process gets CPU time and for how long   │
  │     • Handles multitasking (running many programs at once)   │
  │                                                               │
  │  2. MEMORY MANAGEMENT                                         │
  │     • Allocates RAM to processes                              │
  │     • Implements virtual memory (swap)                       │
  │     • Protects memory — Process A cannot read Process B's    │
  │       memory (critical for security!)                        │
  │                                                               │
  │  3. DEVICE MANAGEMENT                                         │
  │     • Communicates with hardware through device drivers      │
  │     • Manages disk I/O, network I/O, USB devices            │
  │     • Abstracts hardware differences from applications      │
  │                                                               │
  │  4. FILE SYSTEM MANAGEMENT                                    │
  │     • Organizes data on storage devices                      │
  │     • Manages file permissions and access control            │
  │     • Supports multiple file systems (ext4, XFS, Btrfs)     │
  │                                                               │
  │  5. SYSTEM CALLS INTERFACE                                    │
  │     • Provides the API that applications use to request      │
  │       kernel services (open files, create processes, etc.)   │
  │     • Acts as the GATEKEEPER between user space and          │
  │       kernel space                                            │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘

  THE TWO SPACES:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  USER SPACE (what you see and interact with):                │
  │    Web browsers, text editors, terminals, games              │
  │    These programs CANNOT access hardware directly.           │
  │    They must ASK the kernel (via system calls).              │
  │                                                               │
  │  KERNEL SPACE (invisible to the user):                       │
  │    Process scheduling, memory allocation, device drivers     │
  │    Has FULL access to all hardware.                          │
  │    If the kernel crashes → ENTIRE SYSTEM CRASHES             │
  │    (this is called a "kernel panic" in Linux)                │
  │                                                               │
  │       USER SPACE         KERNEL SPACE                        │
  │    ┌──────────────┐    ┌──────────────┐                      │
  │    │ Firefox      │    │ Process Mgr  │                      │
  │    │ Terminal     │◄──►│ Memory Mgr   │◄──► HARDWARE         │
  │    │ VS Code      │    │ Device Drvrs │                      │
  │    └──────────────┘    └──────────────┘                      │
  │         (Ring 3)           (Ring 0)                           │
  │    Limited access      FULL access                           │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘

  The Linux kernel is MONOLITHIC (all services in kernel space)
  but uses LOADABLE KERNEL MODULES (LKMs) for flexibility —
  drivers can be loaded/unloaded without rebooting.
  
  Check your kernel version:
    $ uname -r          → e.g., 6.1.0-kali9-amd64
    $ uname -a          → Full system information
    $ cat /proc/version → Detailed kernel version info
```

---

# 7. The Terminal — Your Window to Power

```
THE TERMINAL — YOUR MOST POWERFUL TOOL:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  WHAT IS A TERMINAL?                                          │
  │                                                               │
  │  The terminal is a TEXT-BASED APPLICATION that provides       │
  │  access to the command-line interface (CLI).                  │
  │                                                               │
  │  It's the window where you TYPE commands and the system      │
  │  RESPONDS with text output.                                   │
  │                                                               │
  │  BEGINNER ANALOGY:                                            │
  │    The terminal is like texting your computer.                │
  │    You type a message (command), the computer reads it,      │
  │    processes it, and texts you back (output).                │
  │                                                               │
  │    GUI = talking face-to-face (pointing, clicking)           │
  │    CLI = texting (typing precise instructions)               │
  │                                                               │
  │  WHY IS THE TERMINAL SO IMPORTANT?                           │
  │                                                               │
  │    1. SPEED — rename 1000 files in one command               │
  │    2. POWER — do things impossible in GUI                    │
  │    3. AUTOMATION — write scripts to repeat tasks             │
  │    4. REMOTE ACCESS — manage servers via SSH                 │
  │    5. CYBERSECURITY — 95% of tools are CLI-based             │
  │                                                               │
  │  COMMON TERMINAL EMULATORS:                                   │
  │    Linux:   GNOME Terminal, Konsole, Terminator, Alacritty   │
  │    macOS:   Terminal.app, iTerm2                              │
  │    Windows: Windows Terminal, WSL, PuTTY                      │
  │                                                               │
  │  HOW TO OPEN THE TERMINAL:                                    │
  │    Ubuntu/Kali: Ctrl + Alt + T                               │
  │    Or: Applications → System → Terminal                      │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘
```

---

# 8. The Shell — The Command Interpreter

```
THE SHELL — TRANSLATOR BETWEEN YOU AND THE KERNEL:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  WHAT IS A SHELL?                                             │
  │                                                               │
  │  The SHELL is a command-line INTERPRETER.                    │
  │  It takes the commands you type, interprets them, and        │
  │  passes them to the KERNEL for execution.                    │
  │                                                               │
  │  YOU ──► type command ──► SHELL ──► KERNEL ──► HARDWARE      │
  │                                                               │
  │  The shell is NOT the terminal.                              │
  │    Terminal = the WINDOW you see (the application)           │
  │    Shell    = the PROGRAM running inside that window         │
  │                                                               │
  │  ANALOGY:                                                     │
  │    Terminal = the phone (hardware/app)                        │
  │    Shell    = the language you speak on the phone            │
  │    Kernel   = the person on the other end who does the work  │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘

  POPULAR SHELLS:

  ┌──────────────┬──────────────────────────────────────────────┐
  │ Shell        │ Description                                   │
  ├──────────────┼──────────────────────────────────────────────┤
  │ bash         │ Bourne Again Shell — THE DEFAULT on most      │
  │ (Bash)       │ Linux distros. Most widely used. Scripts      │
  │              │ use #!/bin/bash shebang line.                 │
  ├──────────────┼──────────────────────────────────────────────┤
  │ sh           │ Bourne Shell — the original Unix shell.       │
  │              │ Simpler than Bash. Bash is its successor.    │
  ├──────────────┼──────────────────────────────────────────────┤
  │ zsh          │ Z Shell — powerful features like better       │
  │              │ tab completion, themes. Default on macOS.    │
  ├──────────────┼──────────────────────────────────────────────┤
  │ fish         │ Friendly Interactive Shell — user-friendly,   │
  │              │ auto-suggestions, syntax highlighting.       │
  ├──────────────┼──────────────────────────────────────────────┤
  │ csh / tcsh   │ C Shell — syntax similar to C language.       │
  │              │ Less common today.                            │
  ├──────────────┼──────────────────────────────────────────────┤
  │ dash         │ Debian Almquist Shell — lightweight, fast.    │
  │              │ Used for system scripts (not interactive).   │
  └──────────────┴──────────────────────────────────────────────┘

  USEFUL SHELL COMMANDS:
    $ echo $SHELL        → Shows your current default shell
    $ cat /etc/shells    → Lists all available shells on the system
    $ chsh -s /bin/zsh   → Change your default shell to zsh
    $ bash               → Start a new Bash shell session
```

---

# 9. CLI vs GUI — Two Worlds

```
CLI (Command Line Interface) vs GUI (Graphical User Interface):

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  CLI — COMMAND LINE INTERFACE                                 │
  │                                                               │
  │  You type text commands into the terminal.                   │
  │  The system responds with text output.                       │
  │                                                               │
  │  Example — create a folder:                                  │
  │    $ mkdir my_project                                        │
  │                                                               │
  │  Example — find all .log files larger than 10MB:             │
  │    $ find / -name "*.log" -size +10M                         │
  │    (Try doing THAT with a GUI... it would take forever!)     │
  │                                                               │
  │  ✅ Precision — exact control over every operation           │
  │  ✅ Speed — power users work 10x faster                      │
  │  ✅ Automation — scripts automate repetitive tasks           │
  │  ✅ Remote — works over SSH (even on slow connections)       │
  │  ✅ Resource-light — no graphics overhead                    │
  │  ❌ Learning curve — must learn commands                     │
  │  ❌ Not visual — harder for tasks like image editing         │
  │                                                               │
  ├──────────────────────────────────────────────────────────────┤
  │                                                              │
  │  GUI — GRAPHICAL USER INTERFACE                              │
  │                                                              │
  │  You interact with windows, icons, menus, buttons.           │
  │  Point and click with a mouse.                               │
  │                                                              │
  │  Example — create a folder:                                  │
  │    Right click → New → Folder → type name → Enter            │
  │                                                              │
  │  ✅ Intuitive — beginners can start immediately              │
  │  ✅ Visual — great for images, videos, web browsing          │
  │  ✅ Discoverable — menus show available options              │
  │  ❌ Slower for bulk operations                               │
  │  ❌ Cannot be scripted easily                                │
  │  ❌ Requires more system resources (CPU, RAM)                │
  │  ❌ Not always available on servers                          │
  │                                                              │
  └──────────────────────────────────────────────────────────────┘

  POPULAR LINUX DESKTOP ENVIRONMENTS (GUIs):

  ┌──────────────┬──────────────────────────────────────────────┐
  │ Environment  │ Description                                  │
  ├──────────────┼──────────────────────────────────────────────┤
  │ GNOME        │ Modern, clean. Default in Ubuntu, Fedora.    │
  │ KDE Plasma   │ Feature-rich, customizable. Windows-like.    │
  │ XFCE         │ Lightweight, fast. Good for older hardware.  │
  │ MATE         │ Traditional desktop. Fork of GNOME 2.        │
  │ Cinnamon     │ Modern but familiar. Default in Linux Mint.  │
  │ LXDE/LXQt    │ Ultra-lightweight. For very old hardware.    │
  └──────────────┴──────────────────────────────────────────────┘

  IN CYBERSECURITY: You will use the CLI 95% of the time.
  Learn the CLI first. The GUI is a bonus, not a requirement.
```

---

# 10. System Virtualization — Running Linux Safely

```
VIRTUALIZATION — RUN LINUX WITHOUT RISK:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  WHAT IS VIRTUALIZATION?                                      │
  │                                                               │
  │  Virtualization is the technology that lets you create        │
  │  VIRTUAL (software-based) COMPUTERS inside your real         │
  │  computer. Each virtual computer is called a                 │
  │  VIRTUAL MACHINE (VM).                                       │
  │                                                               │
  │  BEGINNER ANALOGY:                                            │
  │    Imagine your desk (physical computer) has a TV on it.     │
  │    You install a picture-in-picture app.                     │
  │    Now you can watch MULTIPLE channels simultaneously,       │
  │    each in its own window — but all on ONE TV.              │
  │                                                               │
  │    Your ONE computer can run Windows, Kali Linux, and        │
  │    Ubuntu ALL AT THE SAME TIME in separate windows.          │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘

  HOW IT WORKS:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │    ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
  │    │  VM #1   │  │  VM #2   │  │  VM #3   │                 │
  │    │ Windows  │  │  Kali    │  │  Ubuntu  │                 │
  │    │   11     │  │  Linux   │  │  Server  │                 │
  │    └────┬─────┘  └────┬─────┘  └────┬─────┘                 │
  │         │             │             │                        │
  │    ┌────▼─────────────▼─────────────▼─────┐                 │
  │    │          HYPERVISOR                    │                 │
  │    │   (VirtualBox / VMware / KVM)          │                 │
  │    │   Manages and isolates VMs             │                 │
  │    └──────────────────┬────────────────────┘                 │
  │                       │                                      │
  │    ┌──────────────────▼────────────────────┐                 │
  │    │          HOST OPERATING SYSTEM         │                 │
  │    │         (Your main Windows/Mac)        │                 │
  │    └──────────────────┬────────────────────┘                 │
  │                       │                                      │
  │    ┌──────────────────▼────────────────────┐                 │
  │    │          PHYSICAL HARDWARE             │                 │
  │    │     CPU  │  RAM  │  Disk  │  NIC       │                 │
  │    └───────────────────────────────────────┘                 │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘

  BENEFITS OF VIRTUALIZATION:

  ┌──────────────────┬─────────────────────────────────────────┐
  │ Benefit          │ Explanation                              │
  ├──────────────────┼─────────────────────────────────────────┤
  │ ISOLATION        │ VMs are isolated from each other.        │
  │                  │ Malware in VM #1 can't reach VM #2.     │
  ├──────────────────┼─────────────────────────────────────────┤
  │ SAFETY           │ Break things without fear. Just delete   │
  │                  │ the VM and create a new one.             │
  ├──────────────────┼─────────────────────────────────────────┤
  │ SNAPSHOTS        │ Save VM state at any point. Revert if   │
  │                  │ something goes wrong (like a save point │
  │                  │ in a video game).                        │
  ├──────────────────┼─────────────────────────────────────────┤
  │ RESOURCE         │ Run multiple servers on one physical     │
  │ OPTIMIZATION     │ machine. Reduce hardware costs.         │
  ├──────────────────┼─────────────────────────────────────────┤
  │ TESTING          │ Test software, configurations, and      │
  │                  │ attacks in a safe sandbox environment.  │
  ├──────────────────┼─────────────────────────────────────────┤
  │ FLEXIBILITY      │ Quick creation, duplication, movement   │
  │                  │ of entire systems.                      │
  └──────────────────┴─────────────────────────────────────────┘

  POPULAR HYPERVISORS:

  ┌──────────────┬──────────┬──────────────────────────────────┐
  │ Hypervisor   │ Type     │ Notes                             │
  ├──────────────┼──────────┼──────────────────────────────────┤
  │ VirtualBox   │ Type 2   │ Free. Great for beginners.       │
  │ VMware       │ Type 1/2 │ Professional. Workstation/ESXi.  │
  │ KVM          │ Type 1   │ Built into Linux kernel. Free.   │
  │ Hyper-V      │ Type 1   │ Built into Windows Pro/Server.   │
  │ Proxmox      │ Type 1   │ Free. Enterprise virtualization. │
  └──────────────┴──────────┴──────────────────────────────────┘

  FOR THIS COURSE: Install VirtualBox (free) and download
  the Kali Linux VM image from kali.org. This gives you a
  ready-to-use cybersecurity lab in minutes.
```

---

# PART III — THE LINUX FILE SYSTEM (Everything Is a File)

---

# 11. Linux File System — Architecture & Philosophy

```
THE LINUX FILE SYSTEM PHILOSOPHY:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  IN LINUX, EVERYTHING IS A FILE.                              │
  │                                                               │
  │  This is the fundamental design principle of Unix/Linux:     │
  │                                                               │
  │    Regular files       → text, images, executables  → FILE   │
  │    Directories         → folders containing files   → FILE   │
  │    Hard drives         → /dev/sda                   → FILE   │
  │    USB drives          → /dev/sdb                   → FILE   │
  │    Keyboard            → /dev/input/...             → FILE   │
  │    Network interfaces  → treated as files           → FILE   │
  │    Running processes   → /proc/1234                 → FILE   │
  │    System config       → /etc/hostname              → FILE   │
  │                                                               │
  │  WHY? Because treating everything as a file provides a      │
  │  UNIFORM INTERFACE. The same tools (cat, echo, read, write) │
  │  work on everything — files, devices, processes.             │
  │                                                               │
  │  BEGINNER ANALOGY:                                            │
  │    Think of it like a library:                               │
  │    Every book (regular file), every shelf label (directory), │
  │    every catalog card (device file), every librarian's note  │
  │    (process file) — they're ALL papers you can read.         │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘

  LINUX vs WINDOWS FILE SYSTEM:

  ┌────────────────────┬──────────────────┬──────────────────────┐
  │ Feature            │ Windows          │ Linux                │
  ├────────────────────┼──────────────────┼──────────────────────┤
  │ Root               │ C:\              │ / (forward slash)    │
  │ Path separator     │ \ (backslash)    │ / (forward slash)    │
  │ Drive letters      │ C:, D:, E:      │ NO drive letters     │
  │                    │                  │ All under /          │
  │ Case sensitive     │ No               │ YES!                 │
  │                    │ (File = file)    │ (File ≠ file ≠ FILE)│
  │ File extensions    │ Required (.exe)  │ Optional             │
  │ Hidden files       │ Attribute-based  │ Start with . (dot)   │
  │ User home          │ C:\Users\name    │ /home/username       │
  │ Root user home     │ C:\Users\Admin   │ /root                │
  │ Config files       │ Registry + files │ Plain text files     │
  │ File system type   │ NTFS             │ ext4, XFS, Btrfs     │
  └────────────────────┴──────────────────┴──────────────────────┘

  CRITICAL FOR BEGINNERS:
    Linux is CASE-SENSITIVE!
    
    "readme.txt" and "Readme.txt" and "README.TXT"
    are THREE DIFFERENT FILES in Linux.
    
    This catches beginners ALL THE TIME. Be careful!
```

---

# 12. The Directory Tree — Every Folder Explained

```
THE LINUX DIRECTORY TREE — THE COMPLETE MAP:

  /                       ← ROOT — The top of everything
  ├── bin/                ← Essential user command binaries
  │   (ls, cp, mv, cat, bash... commands needed at boot)
  │
  ├── sbin/               ← Essential SYSTEM binaries
  │   (fdisk, iptables, reboot... admin-only commands)
  │
  ├── boot/               ← Boot loader files
  │   (kernel image vmlinuz, initrd, GRUB config)
  │
  ├── dev/                ← DEVICE files
  │   ├── sda             ← First hard drive
  │   ├── sda1            ← First partition of first drive
  │   ├── null            ← Black hole — discards all input
  │   ├── zero            ← Produces infinite zeros
  │   ├── random          ← Random number generator
  │   └── tty             ← Terminal devices
  │
  ├── etc/                ← CONFIGURATION files (Editable Text Config)
  │   ├── passwd          ← User account information
  │   ├── shadow          ← Encrypted passwords
  │   ├── group           ← Group information
  │   ├── hostname        ← System hostname
  │   ├── hosts           ← Static DNS entries
  │   ├── fstab           ← Filesystem mount table
  │   ├── crontab         ← System-wide cron jobs
  │   ├── ssh/            ← SSH server configuration
  │   ├── network/        ← Network configuration
  │   └── apt/            ← APT package manager config
  │
  ├── home/               ← USER HOME DIRECTORIES
  │   ├── kali/           ← Home directory for user 'kali'
  │   ├── alice/          ← Home directory for user 'alice'
  │   └── bob/            ← Home directory for user 'bob'
  │
  ├── lib/                ← Shared LIBRARIES (like DLLs in Windows)
  │   (libc.so, kernel modules...)
  │
  ├── media/              ← Mount point for REMOVABLE media
  │   (USB drives, CDs, DVDs auto-mount here)
  │
  ├── mnt/                ← TEMPORARY mount point
  │   (Manually mount filesystems here)
  │
  ├── opt/                ← OPTIONAL software packages
  │   (Third-party apps: Google Chrome, custom tools)
  │
  ├── proc/               ← VIRTUAL filesystem for PROCESSES
  │   ├── 1/              ← Info about process ID 1 (init/systemd)
  │   ├── cpuinfo         ← CPU information
  │   ├── meminfo         ← Memory information
  │   └── version         ← Kernel version
  │
  ├── root/               ← ROOT USER's home directory
  │   (NOT /home/root — root is special!)
  │
  ├── run/                ← Runtime variable data
  │   (PID files, sockets since last boot)
  │
  ├── srv/                ← SERVICE data
  │   (Web server files, FTP data)
  │
  ├── sys/                ← VIRTUAL filesystem for kernel/hardware info
  │   (Device, driver, and kernel feature info)
  │
  ├── tmp/                ← TEMPORARY files
  │   (Deleted on reboot. World-writable.)
  │
  ├── usr/                ← USER PROGRAMS and data (secondary hierarchy)
  │   ├── bin/            ← User command binaries
  │   ├── sbin/           ← System admin binaries
  │   ├── lib/            ← Libraries for /usr/bin and /usr/sbin
  │   ├── local/          ← Locally installed software
  │   ├── share/          ← Shared data (docs, icons, man pages)
  │   └── src/            ← Source code (kernel source)
  │
  └── var/                ← VARIABLE data — files that change frequently
      ├── log/            ← LOG FILES (syslog, auth.log, kern.log)
      ├── www/            ← Web server content (/var/www/html)
      ├── mail/           ← Mailbox data
      ├── spool/          ← Spool files (print jobs, cron)
      ├── cache/          ← Application cache data
      └── tmp/            ← Temporary files (preserved across reboots)


  MEMORY AIDS — HOW TO REMEMBER:

    /bin   → BINaries (programs you run)
    /boot  → BOOT files (startup)
    /dev   → DEVices (hardware)
    /etc   → ET Cetera → actually "Editable Text Configuration"
    /home  → HOME directories (your stuff)
    /lib   → LIBraries (shared code)
    /opt   → OPTional software
    /proc  → PROCesses (running programs info)
    /root  → ROOT user's home
    /tmp   → TEMPorary files
    /usr   → USER programs
    /var   → VARiable data (logs, websites)
```

---

# 13. Navigating the File System — pwd, cd, ls

```
THE THREE MOST IMPORTANT NAVIGATION COMMANDS:

  ┌──────────────────────────────────────────────────────────────┐
  │  1. pwd — Print Working Directory                            │
  │     "WHERE AM I?"                                            │
  │                                                               │
  │  $ pwd                                                       │
  │  /home/kali                   ← You are in kali's home dir  │
  │                                                               │
  │  $ cd /var/log                                               │
  │  $ pwd                                                       │
  │  /var/log                     ← Now you're in /var/log       │
  └──────────────────────────────────────────────────────────────┘

  ┌──────────────────────────────────────────────────────────────┐
  │  2. cd — Change Directory                                    │
  │     "TAKE ME TO..."                                          │
  │                                                               │
  │  ABSOLUTE PATH (starts from /):                              │
  │    $ cd /home/kali/Documents                                 │
  │    $ cd /etc/ssh                                             │
  │    $ cd /var/log                                             │
  │                                                               │
  │  RELATIVE PATH (from current location):                      │
  │    $ cd Documents         ← Go into Documents subfolder     │
  │    $ cd ..                ← Go UP one directory (parent)     │
  │    $ cd ../..             ← Go UP two directories            │
  │    $ cd ./scripts         ← Go into scripts (. = current)   │
  │                                                               │
  │  SHORTCUTS:                                                   │
  │    $ cd ~                 ← Go to YOUR home directory        │
  │    $ cd                   ← Same as cd ~ (go home)           │
  │    $ cd -                 ← Go to PREVIOUS directory         │
  │    $ cd /                 ← Go to ROOT (top of everything)   │
  │                                                               │
  │  BEGINNER TIP:                                                │
  │    .  = current directory                                    │
  │    .. = parent directory (one level up)                       │
  │    ~  = home directory (/home/your_username)                 │
  │    /  = root directory (the very top)                        │
  └──────────────────────────────────────────────────────────────┘

  ┌──────────────────────────────────────────────────────────────┐
  │  3. ls — List Directory Contents                             │
  │     "WHAT'S IN HERE?"                                        │
  │                                                               │
  │  $ ls                     ← List files in current directory  │
  │  Desktop  Documents  Downloads  Music  Pictures              │
  │                                                               │
  │  $ ls -l                  ← Long format (detailed)           │
  │  drwxr-xr-x 2 kali kali 4096 Apr 08 10:00 Desktop          │
  │  -rw-r--r-- 1 kali kali  142 Apr 08 09:30 notes.txt        │
  │  │├──┤├──┤  │ │    │     │    │            │                 │
  │  ││   │     │ │    │     │    │            └─ filename       │
  │  ││   │     │ │    │     │    └─ modification date           │
  │  ││   │     │ │    │     └─ file size in bytes               │
  │  ││   │     │ │    └─ group owner                            │
  │  ││   │     │ └─ file owner                                  │
  │  ││   │     └─ number of hard links                          │
  │  ││   └─ group/other permissions                             │
  │  │└─ owner permissions                                       │
  │  └─ file type (d=directory, -=file, l=link)                  │
  │                                                               │
  │  ESSENTIAL ls OPTIONS:                                        │
  │    $ ls -a          ← Show ALL files (including hidden .)    │
  │    $ ls -la         ← Long format + hidden files (MOST USED)│
  │    $ ls -lh         ← Human-readable sizes (KB, MB, GB)     │
  │    $ ls -lt         ← Sort by modification time (newest 1st)│
  │    $ ls -lS         ← Sort by file size (largest first)     │
  │    $ ls -R          ← Recursive (list subdirectories too)    │
  │    $ ls -ld /etc    ← Show directory info, not contents     │
  │    $ ls /var/log    ← List contents of specific directory    │
  │    $ ls *.txt       ← List only .txt files                  │
  │    $ ls -la /etc/   ← Detailed listing of /etc directory    │
  └──────────────────────────────────────────────────────────────┘
```

---

# PART IV — LINUX COMMANDS (The Arsenal — Beginner to Expert)

---

# 14. The Terminal Prompt — Understanding What You See

```
THE TERMINAL PROMPT — WHAT IT MEANS:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  kali@kali:~$                                                │
  │  │    │    │ │                                                │
  │  │    │    │ └─ $ = normal user  (# = root/superuser)        │
  │  │    │    └─── ~ = current directory (~ means home)         │
  │  │    └──────── @ separates username from hostname           │
  │  └───────────── kali = your username                         │
  │       kali = your hostname (computer name)                   │
  │                                                               │
  │  EXAMPLES:                                                    │
  │    kali@kali:~$              → User 'kali', at home dir      │
  │    kali@kali:/var/log$       → User 'kali', in /var/log      │
  │    root@kali:~#              → ROOT user, at root's home     │
  │    alice@webserver:/etc$     → User 'alice', on 'webserver'  │
  │                                                               │
  │  KEY DISTINCTION:                                             │
  │    $  →  Normal user (limited privileges)                    │
  │    #  →  Root user (UNLIMITED privileges — be CAREFUL!)      │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘

  THE man COMMAND — YOUR BUILT-IN MANUAL:

    $ man ls          → Full manual for 'ls' command
    $ man chmod       → Full manual for 'chmod'
    $ man iptables    → Full manual for 'iptables'

  Navigation inside man pages:
    Space      → Next page
    b          → Previous page
    /keyword   → Search for keyword
    q          → Quit manual

  Quick help:
    $ ls --help       → Short help for 'ls'
```

---

# 15. Basic File & Directory Commands

```
FILE & DIRECTORY COMMANDS — THE ESSENTIALS:

  ╔══════════════════════════════════════════════════════════════╗
  ║  mkdir — Make Directory (CREATE FOLDERS)                     ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  $ mkdir projects                                            ║
  ║    → Creates a folder called "projects"                      ║
  ║                                                              ║
  ║  $ mkdir -p projects/web/css                                 ║
  ║    → Creates nested directories (-p = parents)               ║
  ║    → Creates projects/, then web/ inside it, then css/       ║
  ║                                                              ║
  ║  $ mkdir dir1 dir2 dir3                                      ║
  ║    → Creates three directories at once                       ║
  ║                                                              ║
  ║  $ mkdir -m 700 secret_folder                                ║
  ║    → Creates folder with specific permissions                ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  touch — Create Empty Files                                  ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  $ touch readme.txt                                          ║
  ║    → Creates an empty file (or updates timestamp if exists)  ║
  ║                                                              ║
  ║  $ touch file1.txt file2.txt file3.txt                       ║
  ║    → Creates three files at once                             ║
  ║                                                              ║
  ║  $ touch image{1..5}.png                                     ║
  ║    → Creates image1.png through image5.png                   ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  cp — Copy Files and Directories                             ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  $ cp file.txt backup.txt                                    ║
  ║    → Copy file.txt to backup.txt                             ║
  ║                                                              ║
  ║  $ cp file.txt /home/kali/Documents/                         ║
  ║    → Copy file to Documents folder                           ║
  ║                                                              ║
  ║  $ cp -r projects/ projects_backup/                          ║
  ║    → Copy entire directory (-r = recursive)                  ║
  ║                                                              ║
  ║  $ cp -i file.txt /tmp/                                      ║
  ║    → Interactive — asks before overwriting                   ║
  ║                                                              ║
  ║  $ cp -v *.txt /backup/                                      ║
  ║    → Verbose — shows each file being copied                  ║
  ║                                                              ║
  ║  $ cp -rp /var/www/ /backup/www/                             ║
  ║    → Copy preserving permissions and timestamps              ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  mv — Move or Rename Files and Directories                   ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  RENAME:                                                     ║
  ║  $ mv oldname.txt newname.txt                                ║
  ║                                                              ║
  ║  MOVE:                                                       ║
  ║  $ mv file.txt /home/kali/Documents/                         ║
  ║  $ mv *.log /var/log/archive/                                ║
  ║                                                              ║
  ║  $ mv -i important.txt /tmp/                                 ║
  ║    → Interactive — asks before overwriting                   ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  rm — Remove (Delete) Files and Directories                  ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  ⚠️  WARNING: Linux has NO RECYCLE BIN!                      ║
  ║                                                              ║
  ║  $ rm file.txt               → Delete a single file         ║
  ║  $ rm -i file.txt            → Delete with confirmation     ║
  ║  $ rm *.tmp                  → Delete all .tmp files        ║
  ║  $ rm -r folder/             → Delete folder recursively    ║
  ║  $ rm -rf folder/            → Force delete (no prompt)     ║
  ║  $ rmdir empty_folder/       → Delete ONLY if empty (safe)  ║
  ║                                                              ║
  ║  ☠️  NEVER RUN: rm -rf /  — deletes EVERYTHING!             ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  echo — Display Text / Write to Files                        ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  $ echo "Hello World!"                                       ║
  ║  $ echo "You have been hacked" > readme.txt   (overwrite)   ║
  ║  $ echo "New line" >> readme.txt               (append)      ║
  ║  $ echo $HOME                  → /home/kali                  ║
  ║  $ echo $PATH                  → Shows executable paths     ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝
```

---

# 16. Viewing File Contents — cat, more, less, head, tail

```
READING FILE CONTENTS — FIVE ESSENTIAL TOOLS:

  ╔══════════════════════════════════════════════════════════════╗
  ║  cat — Display entire file (best for small files)            ║
  ╠══════════════════════════════════════════════════════════════╣
  ║  $ cat file.txt              → Display file                  ║
  ║  $ cat -n file.txt           → With line numbers             ║
  ║  $ cat file1.txt file2.txt   → Display two files             ║
  ║  $ cat f1.txt f2.txt > combined.txt  → Merge files           ║
  ║  $ cat > newfile.txt         → Create and type (Ctrl+D save) ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  less — Best pager (forward AND backward navigation)         ║
  ╠══════════════════════════════════════════════════════════════╣
  ║  $ less /var/log/auth.log                                    ║
  ║                                                              ║
  ║  Controls:                                                   ║
  ║    Space/PgDn → Next page    b/PgUp   → Previous page       ║
  ║    /pattern   → Search       n        → Next match           ║
  ║    G          → End of file  g        → Start of file        ║
  ║    q          → Quit                                         ║
  ║                                                              ║
  ║  "less is more" — less has more features than more!          ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  head / tail — View beginning or end of files                ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  $ head file.txt             → First 10 lines (default)      ║
  ║  $ head -n 20 file.txt      → First 20 lines                ║
  ║  $ head -n 5 /etc/passwd    → First 5 users                 ║
  ║                                                              ║
  ║  $ tail file.txt             → Last 10 lines (default)       ║
  ║  $ tail -n 20 /var/log/syslog  → Last 20 lines              ║
  ║                                                              ║
  ║  $ tail -f /var/log/auth.log                                 ║
  ║    → FOLLOW mode — shows new lines IN REAL-TIME!             ║
  ║    → Press Ctrl+C to stop                                    ║
  ║    → SOC analysts use this constantly!                       ║
  ║                                                              ║
  ║  $ tail -f /var/log/syslog | grep "error"                   ║
  ║    → Follow log AND filter for errors live                   ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝
```

---

# 17. File Information — file, which

```
  $ file document.pdf     → PDF document, version 1.7
  $ file mystery.bin      → ELF 64-bit LSB executable
  → Use to identify suspicious files hiding their real format

  $ which python3         → /usr/bin/python3
  $ which nmap            → /usr/bin/nmap
  → Locates the path of executable commands
```

---

# 18. Searching Inside Files — grep (Deep Dive)

```
grep — THE MOST POWERFUL SEARCH TOOL IN LINUX:

  grep = Global Regular Expression Print
  Searches for PATTERNS inside files and prints matching lines.

  BASIC USAGE:
  ──────────────────────────────────────────────────────────────
  $ grep "error" /var/log/syslog         → Find "error" in syslog
  $ grep "failed" /var/log/auth.log      → Find failed logins
  $ grep "root" /etc/passwd              → Find root user entry

  ESSENTIAL OPTIONS:
  ──────────────────────────────────────────────────────────────
  $ grep -i "error" logfile.txt          → Case-insensitive
  $ grep -n "warning" logfile.txt        → Show line numbers
  $ grep -c "error" logfile.txt          → Count matches
  $ grep -v "debug" logfile.txt          → Invert (lines WITHOUT "debug")
  $ grep -r "password" /etc/             → Recursive search
  $ grep -l "TODO" *.py                  → List filenames only
  $ grep -w "is" file.txt               → Whole word match only
  $ grep --color "pattern" file.txt      → Highlight matches

  COMBINING OPTIONS:
  ──────────────────────────────────────────────────────────────
  $ grep -rni "password" /var/log/
    → Recursive + line Numbers + case-Insensitive

  $ grep -v "^#" /etc/ssh/sshd_config
    → Show config WITHOUT comment lines

  $ grep -v "^$" config.txt
    → Remove empty lines from output

  USING PIPES WITH grep:
  ──────────────────────────────────────────────────────────────
  $ cat /etc/passwd | grep "bash"        → Users with bash shell
  $ ps aux | grep "apache"              → Find Apache processes
  $ netstat -tulnp | grep ":80"         → What's on port 80
  $ history | grep "ssh"                → SSH commands in history
  $ dmesg | grep -i "usb"              → USB kernel messages

  REGEX WITH grep:
  ──────────────────────────────────────────────────────────────
  $ grep "^root" /etc/passwd            → Lines STARTING with "root"
  $ grep "bash$" /etc/passwd            → Lines ENDING with "bash"
  $ grep -E "(GET|POST|PUT)" access.log → Multiple patterns

  CYBERSECURITY grep:
  ──────────────────────────────────────────────────────────────
  $ grep "Failed password" /var/log/auth.log
  $ grep "Accepted password" /var/log/auth.log
  $ grep "sudo" /var/log/auth.log

  # Top 10 IPs with most failed login attempts:
  $ grep "Failed password" /var/log/auth.log | \
    grep -oE "[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+" | \
    sort | uniq -c | sort -rn | head -10
```

---

# 19. The find Command — Deep Dive

```
find — SEARCH FOR FILES ON THE SYSTEM:

  SYNTAX: $ find [WHERE] [CRITERIA] [ACTION]

  BY NAME:
  $ find / -name "passwd"                → Exact name
  $ find /home -name "*.txt"             → All .txt files
  $ find /etc -name "*.conf"             → All config files
  $ find . -iname "readme*"             → Case-insensitive

  BY TYPE:
  $ find /var -type f -name "*.log"      → Files only
  $ find /home -type d -name "Downloads" → Directories only

  BY SIZE:
  $ find / -size +100M                   → Larger than 100 MB
  $ find /tmp -size +1G                  → Larger than 1 GB
  $ find /var/log -size -1k              → Smaller than 1 KB

  BY TIME:
  $ find /var/log -mtime -1              → Modified in last 24h
  $ find /home -mtime -7                 → Modified in last 7 days
  $ find / -mmin -60                     → Modified in last 60 min

  BY PERMISSIONS (SECURITY):
  $ find / -perm 777                     → World-writable (DANGER!)
  $ find / -perm -4000 -type f 2>/dev/null  → SUID files (privesc!)
  $ find / -perm -2000                   → SGID files
  $ find / -writable -type f             → World-writable files

  BY OWNER:
  $ find / -user root -type f            → Files owned by root
  $ find / -nouser                       → Orphaned files (suspicious!)

  ACTIONS:
  $ find /tmp -name "*.tmp" -delete      → Find and DELETE
  $ find / -perm 777 -exec ls -la {} \;  → Find and list details
  $ find /tmp -executable -type f        → Executable in /tmp (malware?)
```

---

# 20. Text Editors — nano and vi/vim

```
TEXT EDITORS — EDITING FILES IN THE TERMINAL:

  NANO (Beginner-Friendly):
  ──────────────────────────────────────────────────────────────
  $ nano filename.txt          → Open/create file

  Shortcuts (^ means Ctrl):
    Ctrl+O  → Save          Ctrl+X  → Exit
    Ctrl+K  → Cut line      Ctrl+U  → Paste
    Ctrl+W  → Search        Ctrl+G  → Help

  VI / VIM (Professional):
  ──────────────────────────────────────────────────────────────
  $ vim filename.txt           → Open/create file

  TWO MODES:
    COMMAND MODE (default) — keys are commands
    INSERT MODE — type text normally

  Enter INSERT:   Press i
  Exit INSERT:    Press Esc

  COMMAND MODE ESSENTIALS:
    :w       → Save           :q      → Quit
    :wq      → Save & quit    :q!     → Quit without saving
    dd       → Delete line     yy      → Copy line
    p        → Paste           u       → Undo
    /pattern → Search          n       → Next match
    gg       → Go to top       G       → Go to bottom
    :%s/old/new/g → Replace all

  STUCK IN VI? Press Esc, type :q! and press Enter.
```

---

# 21. Archives & Compression — tar, zip, unzip

```
ARCHIVES AND COMPRESSION:

  tar (Tape Archive):
  ──────────────────────────────────────────────────────────────
  $ tar -cvf archive.tar folder/         → Create archive
  $ tar -czvf archive.tar.gz folder/     → Create compressed
  $ tar -xvf archive.tar                 → Extract archive
  $ tar -xzvf archive.tar.gz             → Extract compressed
  $ tar -xzvf archive.tar.gz -C /opt/    → Extract to specific dir
  $ tar -tvf archive.tar.gz              → View contents only

  Flags: c=Create x=eXtract t=lisT v=Verbose f=File z=gZip

  zip / unzip:
  ──────────────────────────────────────────────────────────────
  $ zip archive.zip file1.txt file2.txt  → Compress files
  $ zip -r archive.zip folder/           → Compress folder
  $ unzip archive.zip                    → Extract
  $ unzip archive.zip -d /opt/           → Extract to specific dir
  $ unzip -l archive.zip                 → List contents
```

---

# 22. Command History & Aliases

```
  $ history                → All command history
  $ history 20             → Last 20 commands
  $ !42                    → Re-run command #42
  $ !!                     → Re-run last command
  $ sudo !!                → Re-run last with sudo (USEFUL!)
  $ history | grep "ssh"   → Search history
  Ctrl+R                   → Reverse search history
  $ history -c             → Clear history (security)

  ALIASES:
  $ alias ll='ls -la'
  $ alias update='sudo apt update && sudo apt upgrade -y'
  $ alias ports='netstat -tulnp'
  $ unalias ll             → Remove alias
  → Add to ~/.bashrc for permanent aliases
```

---

# 23. Secure Copy — scp

```
scp — COPY FILES OVER SSH:

  $ scp file.txt user@192.168.1.100:/home/user/      → Upload
  $ scp user@192.168.1.100:/var/log/auth.log ./       → Download
  $ scp -r project/ user@192.168.1.100:/opt/          → Copy dir
  $ scp -P 2222 file.txt user@server:/home/           → Custom port
```

---

# PART V — FILE PERMISSIONS & OWNERSHIP

---

# 24. Understanding Linux Permissions — rwx Explained

```
LINUX PERMISSIONS — THE SECURITY FOUNDATION:

  READING PERMISSIONS:
  $ ls -la
  -rw-r--r-- 1 kali kali 4096 Apr 08 10:00 report.txt

  ┌───┬───────┬───────┬───────┐
  │ - │ rw-   │ r--   │ r--   │
  │   │ OWNER │ GROUP │OTHERS │
  └───┴───────┴───────┴───────┘
  File type: - = file, d = directory, l = link

  PERMISSION MEANINGS:
  ┌──────────┬──────────────────┬──────────────────────┐
  │Permission│ On FILES         │ On DIRECTORIES       │
  ├──────────┼──────────────────┼──────────────────────┤
  │ r (read) │ View contents    │ List files inside    │
  │ w (write)│ Modify contents  │ Create/Delete files  │
  │ x (exec) │ Run as program   │ Enter (cd into) dir  │
  └──────────┴──────────────────┴──────────────────────┘

  NUMERIC (OCTAL) VALUES:
    r = 4,  w = 2,  x = 1,  - = 0
    rwx = 7,  rw- = 6,  r-x = 5,  r-- = 4,  --- = 0

  COMMON PERMISSION SETS:
  ┌──────────┬───────────┬────────────────────────────────┐
  │ Numeric  │ Symbolic  │ Use Case                        │
  ├──────────┼───────────┼────────────────────────────────┤
  │ 777      │ rwxrwxrwx │ ⚠️ Everyone full access — avoid │
  │ 755      │ rwxr-xr-x │ Directories, scripts            │
  │ 700      │ rwx------ │ Private directories             │
  │ 644      │ rw-r--r-- │ Regular files (standard)        │
  │ 600      │ rw------- │ SSH keys, credentials           │
  │ 400      │ r-------- │ Ultra-secure read-only          │
  └──────────┴───────────┴────────────────────────────────┘
```

---

# 25. chmod — Changing Permissions

```
chmod — CHANGE FILE PERMISSIONS:

  NUMERIC METHOD:
  $ chmod 755 script.sh        → rwxr-xr-x
  $ chmod 644 readme.txt       → rw-r--r--
  $ chmod 600 id_rsa           → rw------- (SSH keys!)
  $ chmod 700 my_scripts/      → rwx------
  $ chmod -R 755 website/      → Recursive to all contents

  SYMBOLIC METHOD:
  $ chmod u+x script.sh        → Add execute to owner
  $ chmod g+w file.txt         → Add write to group
  $ chmod o-r file.txt         → Remove read from others
  $ chmod a+r file.txt         → Add read for all
  $ chmod +x script.sh         → Add execute for everyone

  Key: u=user/owner  g=group  o=others  a=all
       + add  - remove  = set exact
```

---

# 26. chown & chgrp — Changing Ownership

```
  $ sudo chown alice file.txt              → Change owner
  $ sudo chown alice:developers file.txt   → Owner + group
  $ sudo chown :webteam file.txt           → Group only
  $ sudo chown -R www-data:www-data /var/www/html/  → Recursive
  $ sudo chgrp developers project/         → Change group only
```

---

# 27. Special Permissions — SUID, SGID, Sticky Bit

```
SPECIAL PERMISSIONS — ADVANCED:

  SUID (Set User ID) — numeric 4:
    Executable runs with OWNER's permissions.
    $ chmod 4755 program     → -rwsr-xr-x (note the 's')
    Example: /usr/bin/passwd (runs as root to change passwords)
    ⚠️ SUID binaries are privilege escalation targets!
    $ find / -perm -4000 -type f 2>/dev/null  → Find all SUID

  SGID (Set Group ID) — numeric 2:
    On dirs: new files inherit directory's group.
    $ chmod 2755 shared/     → drwxr-sr-x (note the 's')

  Sticky Bit — numeric 1:
    On dirs: only file owner can delete their files.
    $ chmod 1755 /tmp        → drwxrwxrwt (note the 't')
    Used on /tmp to prevent users deleting each other's files.
```

---

# 28. Default Permissions — umask

```
  $ umask              → Show current umask (default: 0022)

  Files default:  666 - umask(022) = 644 (rw-r--r--)
  Dirs default:   777 - umask(022) = 755 (rwxr-xr-x)

  $ umask 077          → Files: 600, Dirs: 700 (owner only)
```


---

# PART VI — USERS, GROUPS & ACCESS CONTROL

---

# 29. User Management

```
USER MANAGEMENT COMMANDS:

  $ sudo useradd alice                   → Create user 'alice'
  $ sudo useradd -m -s /bin/bash alice   → Create with home dir + bash shell
  $ sudo userdel alice                   → Delete user
  $ sudo userdel -r alice                → Delete user + home directory
  $ sudo usermod -aG sudo alice          → Add alice to sudo group
  $ sudo usermod -l newname oldname      → Rename account
  $ sudo passwd alice                    → Set/change alice's password
  $ passwd                               → Change YOUR password

  $ whoami                               → Show current username
  $ id                                   → Show UID, GID, groups
  $ id alice                             → Show alice's UID and groups
  $ who                                  → Who is logged in
  $ w                                    → Who is logged in + what they're doing
  $ last                                 → Login history
  $ sudo su                              → Switch to root user
  $ sudo su - alice                      → Switch to alice
  $ sudo -i                              → Root interactive shell
```

---

# 30. Group Management

```
  $ sudo groupadd developers             → Create group
  $ sudo groupdel developers             → Delete group
  $ sudo usermod -aG developers alice     → Add alice to group
  $ groups alice                          → Show alice's groups
  $ cat /etc/group                        → View all groups
  $ sudo gpasswd -d alice developers     → Remove from group
```

---

# 31. The /etc/passwd and /etc/shadow Files

```
/etc/passwd — USER ACCOUNT DATABASE:

  $ cat /etc/passwd
  root:x:0:0:root:/root:/bin/bash
  │    │ │ │ │    │      └─ Login shell
  │    │ │ │ │    └──────── Home directory
  │    │ │ │ └───────────── Full name/comment
  │    │ │ └─────────────── GID (primary group ID)
  │    │ └───────────────── UID (user ID, root=0)
  │    └─────────────────── x = password in /etc/shadow
  └──────────────────────── Username

/etc/shadow — ENCRYPTED PASSWORDS (root-only):

  $ sudo cat /etc/shadow
  alice:$6$abc123...:19500:0:99999:7:::
  │     │             │    │ │     │
  │     │             │    │ │     └─ Warning days before expiry
  │     │             │    │ └─────── Max password age
  │     │             │    └───────── Min password age
  │     │             └────────────── Last password change (epoch)
  │     └──────────────────────────── Encrypted password hash
  └────────────────────────────────── Username

  $6$ = SHA-512 hash (modern, secure)
  $5$ = SHA-256   $1$ = MD5 (weak, legacy)
```

---

# 32. Switching Users — su and sudo

```
su vs sudo — KEY DIFFERENCE:

  su (Switch User):
    $ su              → Switch to root (need root password)
    $ su - alice      → Switch to alice (need alice's password)
    $ su -            → Switch to root with root's environment

  sudo (Superuser Do):
    $ sudo command    → Run ONE command as root (YOUR password)
    $ sudo -i         → Interactive root shell
    $ sudo -u alice command  → Run command as alice

  WHY sudo IS BETTER THAN su:
    ✅ Uses YOUR password (no sharing root password)
    ✅ Logs every command (audit trail in /var/log/auth.log)
    ✅ Can grant limited root access (sudoers file)
    ✅ Time-limited (password cached for ~15 min)

  /etc/sudoers — WHO CAN USE sudo:
    $ sudo visudo     → Edit sudoers safely (syntax checking)
    alice ALL=(ALL:ALL) ALL   → alice can run anything as anyone
    bob ALL=(ALL) /usr/bin/apt  → bob can only run apt
```

---

# PART VII — PROCESSES & SERVICES

---

# 33. What Is a Process

```
PROCESS — A RUNNING PROGRAM:

  Every command you run creates a PROCESS.
  Every process has a unique PID (Process ID).

  PROCESS STATES:
    R  = Running (actively using CPU)
    S  = Sleeping (waiting for input/event)
    T  = Stopped (suspended by signal)
    Z  = Zombie (finished but parent hasn't collected it)
    D  = Uninterruptible sleep (waiting for I/O)
```

---

# 34. Viewing Processes

```
  $ ps                    → Your processes in current terminal
  $ ps aux                → ALL processes on the system (MOST USED)
  $ ps aux | grep "nginx" → Find nginx processes
  $ ps -ef                → Full-format process listing
  $ ps -ef --forest       → Show parent-child tree

  $ top                   → Real-time process monitor
    Keys inside top:
      P → Sort by CPU      M → Sort by Memory
      k → Kill process     q → Quit
      1 → Show individual CPUs

  $ htop                  → Better version of top (install: apt install htop)
    → Color-coded, mouse support, easier to use

  $ pstree                → Show process tree
  $ pgrep nginx           → Get PID of nginx
  $ pidof sshd            → Get PID of sshd
```

---

# 35. Managing Processes

```
  $ kill 1234             → Send SIGTERM to PID 1234 (graceful stop)
  $ kill -9 1234          → Send SIGKILL (force kill — last resort)
  $ killall firefox       → Kill ALL firefox processes by name
  $ pkill -f "python"     → Kill processes matching pattern

  SIGNALS:
    SIGTERM (15) → Please terminate (default, graceful)
    SIGKILL (9)  → Die immediately (cannot be caught)
    SIGHUP (1)   → Reload configuration
    SIGSTOP (19) → Pause/freeze process
    SIGCONT (18) → Resume paused process

  BACKGROUND & FOREGROUND:
  $ command &             → Run command in background
  $ jobs                  → List background jobs
  $ fg %1                 → Bring job #1 to foreground
  $ bg %1                 → Resume job #1 in background
  Ctrl+Z                  → Suspend (pause) current process
  Ctrl+C                  → Interrupt (terminate) current process

  NICE VALUES (PRIORITY):
  $ nice -n 10 command    → Start with lower priority (nice)
  $ renice -n -5 -p 1234  → Change priority of running process
  → Range: -20 (highest) to 19 (lowest)
  → Only root can set negative nice values
```

---

# 36. Linux Services & Daemons

```
systemctl — MANAGE SYSTEM SERVICES:

  $ sudo systemctl start nginx        → Start service
  $ sudo systemctl stop nginx         → Stop service
  $ sudo systemctl restart nginx      → Restart service
  $ sudo systemctl reload nginx       → Reload config (no downtime)
  $ sudo systemctl status nginx       → Check service status
  $ sudo systemctl enable nginx       → Start on boot
  $ sudo systemctl disable nginx      → Don't start on boot
  $ sudo systemctl is-active nginx    → Check if running
  $ sudo systemctl is-enabled nginx   → Check if enabled at boot
  $ systemctl list-units --type=service  → List all services
  $ systemctl list-units --type=service --state=running → Active only

  COMMON SERVICES TO KNOW:
  ┌──────────────┬────────────────────────────────────────┐
  │ Service      │ Purpose                                 │
  ├──────────────┼────────────────────────────────────────┤
  │ sshd         │ SSH server (remote access)             │
  │ nginx/apache2│ Web server                             │
  │ mysql/mariadb│ Database server                        │
  │ ufw          │ Firewall service                       │
  │ cron         │ Task scheduler                         │
  │ networking   │ Network management                     │
  │ rsyslog      │ System logging                         │
  │ fail2ban     │ Intrusion prevention                   │
  └──────────────┴────────────────────────────────────────┘
```

---

# PART VIII — LINUX NETWORKING COMMANDS

---

# 37. Network Configuration — ip, ifconfig

```
NETWORK CONFIGURATION:

  ip (modern — RECOMMENDED):
  ──────────────────────────────────────────────────────────────
  $ ip addr show               → Show all interfaces + IPs
  $ ip addr show eth0          → Show specific interface
  $ ip link show               → Show link layer info
  $ ip link set eth0 up        → Enable interface
  $ ip link set eth0 down      → Disable interface
  $ sudo ip addr add 192.168.1.50/24 dev eth0  → Add IP
  $ sudo ip addr del 192.168.1.50/24 dev eth0  → Remove IP
  $ ip route show              → Show routing table
  $ ip neigh show              → Show ARP table

  ifconfig (legacy — still widely used):
  ──────────────────────────────────────────────────────────────
  $ ifconfig                   → Show all interfaces
  $ ifconfig eth0              → Show specific interface
  $ sudo ifconfig eth0 192.168.1.50 netmask 255.255.255.0 up
    → Set IP address manually
```

---

# 38. DNS Tools — dig, nslookup

```
  $ dig google.com              → Full DNS query
  $ dig google.com +short       → Just the IP
  $ dig -x 8.8.8.8             → Reverse DNS lookup
  $ dig google.com MX           → Mail server records
  $ dig google.com NS           → Nameserver records
  $ dig google.com ANY          → All records

  $ nslookup google.com         → Interactive DNS lookup
  $ nslookup -type=MX google.com → Mail server lookup
  $ nslookup 8.8.8.8            → Reverse DNS
```

---

# 39. Connectivity Testing — ping, traceroute

```
  $ ping 8.8.8.8               → Ping Google DNS (test connectivity)
  $ ping -c 4 192.168.1.1      → Send exactly 4 pings
  $ ping -i 0.5 192.168.1.1    → Ping every 0.5 seconds
  $ ping -s 1000 target         → Send larger packets (1000 bytes)

  $ traceroute google.com       → Trace path to destination
  $ traceroute -n google.com    → Numeric only (faster)
  $ traceroute -T google.com    → Use TCP instead of ICMP
```

---

# 40. Network Statistics — netstat, ss

```
  netstat (classic):
  $ netstat -tulnp              → Show all listening ports (MOST USED)
    -t = TCP  -u = UDP  -l = Listening  -n = Numeric  -p = Process
  $ netstat -an                 → All connections (numeric)
  $ netstat -rn                 → Routing table

  ss (modern replacement — faster):
  $ ss -tulnp                   → Same as netstat -tulnp
  $ ss -s                       → Summary statistics
  $ ss -t state established     → Established TCP connections
```

---

# 41. Routing — route, ip route

```
  $ ip route show               → Show routing table (modern)
  $ route -n                    → Show routing table (classic)
  $ sudo ip route add 10.0.0.0/8 via 192.168.1.1  → Add route
  $ sudo ip route del 10.0.0.0/8                   → Delete route
  $ sudo ip route add default via 192.168.1.1      → Set default gateway
```

---

# 42. ARP — Address Resolution Protocol

```
  $ arp -a                      → Show ARP cache (IP ↔ MAC mappings)
  $ ip neigh show               → Same (modern)
  $ sudo arp -d 192.168.1.1    → Delete ARP entry
```

---

# 43. Downloading Files — wget, curl

```
  $ wget https://example.com/file.zip        → Download file
  $ wget -O custom_name.zip URL              → Download with custom name
  $ wget -q --show-progress URL              → Quiet with progress bar
  $ wget -r -l 2 URL                         → Recursive download (2 levels)

  $ curl https://example.com                  → Fetch URL content
  $ curl -O URL                               → Download file (keep name)
  $ curl -o custom.txt URL                    → Download with custom name
  $ curl -I URL                               → Headers only
  $ curl -X POST -d "data" URL               → POST request
```

---

# 44. Domain Lookup — whois

```
  $ whois example.com           → Domain registration info
  $ whois 8.8.8.8               → IP address ownership info
  → Shows registrant, nameservers, creation/expiry dates
  → Essential for OSINT (Open Source Intelligence)
```

---

# PART IX — LINUX TEXT MANIPULATION (Power Tools)

---

# 45. awk — Pattern Processing Powerhouse

```
awk — PROCESS AND MANIPULATE TEXT DATA:

  awk reads input line-by-line, splits each line into fields,
  and lets you process/filter/transform those fields.

  Basic syntax: awk '{action}' file
  Fields: $1=first, $2=second, $0=entire line, NR=line number

  EXAMPLES:
  $ awk '{print $1}' file.txt                → Print first column
  $ awk '{print $1, $3}' file.txt            → Print columns 1 and 3
  $ awk -F: '{print $1}' /etc/passwd         → Print usernames (: separator)
  $ awk -F: '{print $1, $3}' /etc/passwd     → Username and UID
  $ awk '/error/ {print}' logfile.txt        → Print lines matching "error"
  $ awk '{print NR, $0}' file.txt            → Print with line numbers
  $ awk -F: '$3 >= 1000 {print $1}' /etc/passwd  → Users with UID >= 1000
  $ awk '{sum += $1} END {print sum}' nums.txt    → Sum first column
  $ awk 'END {print NR}' file.txt            → Count total lines
  $ df -h | awk '{print $1, $5}'             → Disk usage: device + % used

  CYBERSECURITY awk:
  $ awk '{print $1}' /var/log/apache2/access.log | sort | uniq -c | sort -rn | head
    → Top IP addresses hitting your web server
```

---

# 46. sed — Stream Editor

```
sed — FIND AND REPLACE IN FILES WITHOUT OPENING THEM:

  $ sed 's/old/new/' file.txt                → Replace first "old" per line
  $ sed 's/old/new/g' file.txt               → Replace ALL occurrences
  $ sed -i 's/old/new/g' file.txt            → Replace IN-PLACE (modifies file!)
  $ sed '3d' file.txt                        → Delete line 3
  $ sed '/pattern/d' file.txt               → Delete lines matching pattern
  $ sed -n '5,10p' file.txt                 → Print only lines 5–10
  $ sed 's/^/#/' config.txt                 → Comment out every line
  $ sed '/^#/d' config.txt                  → Remove all comments
  $ sed -i 's/PermitRootLogin yes/PermitRootLogin no/g' /etc/ssh/sshd_config
    → Disable root SSH login (security hardening!)
```

---

# 47. tr — Translate Characters

```
  $ echo "hello" | tr 'a-z' 'A-Z'           → HELLO (lowercase to upper)
  $ echo "HELLO" | tr 'A-Z' 'a-z'           → hello (upper to lower)
  $ echo "hello  world" | tr -s ' '         → hello world (squeeze spaces)
  $ cat file.txt | tr -d '\r'               → Remove Windows line endings
  $ echo "abc123" | tr -d '0-9'             → abc (delete digits)
```

---

# 48. sort, cut, uniq, wc, diff, tee

```
  sort:
  $ sort file.txt                            → Sort alphabetically
  $ sort -n file.txt                         → Sort numerically
  $ sort -r file.txt                         → Reverse sort
  $ sort -k2 file.txt                        → Sort by column 2
  $ sort -u file.txt                         → Sort and remove duplicates

  cut:
  $ cut -d: -f1 /etc/passwd                  → Cut first field (: delimiter)
  $ cut -d, -f1,3 data.csv                   → Fields 1 and 3 from CSV
  $ cut -c1-10 file.txt                      → First 10 characters per line

  uniq:
  $ sort file.txt | uniq                     → Remove duplicate lines
  $ sort file.txt | uniq -c                  → Count occurrences
  $ sort file.txt | uniq -d                  → Show only duplicates

  wc (word count):
  $ wc file.txt                              → Lines, words, characters
  $ wc -l file.txt                           → Line count only
  $ wc -w file.txt                           → Word count only

  diff:
  $ diff file1.txt file2.txt                 → Show differences
  $ diff -u file1.txt file2.txt              → Unified format (git-style)

  tee:
  $ command | tee output.txt                 → Display AND save output
  $ command | tee -a output.txt              → Append instead of overwrite
```

---

# PART X — SHELL OPERATORS & REDIRECTION

---

# 49. Shell Operators

```
SHELL OPERATORS — COMBINING COMMANDS:

  ┌──────────┬───────────────────────────────────────────────────┐
  │ Operator │ Meaning                                           │
  ├──────────┼───────────────────────────────────────────────────┤
  │ &        │ Run command in BACKGROUND                         │
  │          │ $ nmap target &                                   │
  ├──────────┼───────────────────────────────────────────────────┤
  │ &&       │ Run next ONLY IF previous SUCCEEDED               │
  │          │ $ apt update && apt upgrade                       │
  ├──────────┼───────────────────────────────────────────────────┤
  │ ||       │ Run next ONLY IF previous FAILED                  │
  │          │ $ ping host || echo "Host is down"                │
  ├──────────┼───────────────────────────────────────────────────┤
  │ |        │ PIPE — pass output of one to input of next       │
  │          │ $ cat file | grep "error" | wc -l                │
  ├──────────┼───────────────────────────────────────────────────┤
  │ ;        │ Run commands SEQUENTIALLY (regardless of result)  │
  │          │ $ cmd1 ; cmd2 ; cmd3                              │
  └──────────┴───────────────────────────────────────────────────┘
```

---

# 50. Redirection

```
OUTPUT REDIRECTION:

  $ command > file.txt         → Redirect stdout to file (OVERWRITE)
  $ command >> file.txt        → Redirect stdout to file (APPEND)
  $ command 2> errors.txt      → Redirect stderr to file
  $ command 2>&1               → Redirect stderr to stdout
  $ command > file.txt 2>&1    → Redirect BOTH stdout and stderr
  $ command &> file.txt        → Same (shorthand)
  $ command > /dev/null 2>&1   → Discard ALL output (silent mode)

INPUT REDIRECTION:
  $ command < input.txt        → Feed file as input to command
  $ sort < unsorted.txt > sorted.txt  → Sort with input redirection

WILDCARDS:
  *    → Match any characters    (*.txt = all .txt files)
  ?    → Match single character  (file?.txt = file1.txt, fileA.txt)
  #    → Comment (everything after # is ignored in scripts)
```


---

# PART XI — LINUX CRONTAB (Task Scheduling)

---

# 51. What Is Cron, CronJob, Crontab

```
CRON — AUTOMATED TASK SCHEDULING:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  BEGINNER ANALOGY:                                            │
  │    Cron is like setting an ALARM on your phone:              │
  │    "Every Monday at 10 AM, remind me to take backup."       │
  │    Except instead of reminding, cron RUNS a command.        │
  │                                                               │
  │  TERMINOLOGY:                                                 │
  │    Cron    → The daemon (background service) that runs       │
  │              scheduled tasks automatically                   │
  │    CronJob → A specific scheduled task (e.g., backup at 2AM)│
  │    Crontab → The file containing all scheduled cronjobs     │
  │              (cron + table = crontab)                        │
  │              Usually found at /etc/crontab                   │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘

  MANAGING CRONTAB:
    $ crontab -l          → List YOUR current cronjobs
    $ crontab -e          → Edit YOUR crontab
    $ crontab -r          → Remove ALL your cronjobs (careful!)
    $ sudo crontab -u alice -l  → View alice's crontab
```

---

# 52. Crontab Format & Syntax

```
THE CRONTAB FORMAT:

  ┌───────────── minute (0-59)
  │ ┌─────────── hour (0-23)
  │ │ ┌───────── day of month (1-31)
  │ │ │   ┌─────── month (1-12)
  │ │ │   │   ┌───── day of week (0-7, 0 and 7 = Sunday)
  │ │ │   │   │
  M H DOM MON DOW command

  SPECIAL CHARACTERS:
    *    → Every (any value)
    ,    → Multiple values (1,3,5 = Mon, Wed, Fri)
    -    → Range (1-5 = Monday through Friday)
    /    → Step (*/5 = every 5 units)
```

---

# 53. Crontab Examples

```
CRONTAB EXAMPLES — FROM SIMPLE TO COMPLEX:

  # Run backup every day at 2:00 AM
  0 2 * * * /opt/scripts/backup.sh

  # Run script every Monday at 10:00 AM
  0 10 * * 1 /opt/scripts/weekly-scan.sh

  # Run every 5 minutes
  */5 * * * * /opt/scripts/monitor.sh

  # Run every hour on the hour
  0 * * * * /opt/scripts/check-health.sh

  # Run at midnight on the 1st of every month
  0 0 1 * * /opt/scripts/monthly-report.sh

  # Run Mon-Fri at 9 AM
  0 9 * * 1-5 /opt/scripts/workday-task.sh

  # Run every 30 minutes during business hours (8AM-6PM)
  */30 8-18 * * * /opt/scripts/check-services.sh

  # Scan home directory for viruses every Monday at 10 AM
  0 10 * * 1 clamscan -ir /home/kali

  # Backup home directory every Tuesday at 9 AM
  0 9 * * 2 tar -zcf /var/backups/home.tgz /home/kali

  # Log disk usage every hour
  0 * * * * df -h >> /var/log/disk-usage.log

  # Rotate logs daily at midnight
  0 0 * * * /usr/sbin/logrotate /etc/logrotate.conf

  # Reboot server every Sunday at 3 AM
  0 3 * * 0 /sbin/reboot

  SPECIAL SHORTCUTS:
    @reboot   → Run once at startup
    @daily    → Run once per day (0 0 * * *)
    @weekly   → Run once per week (0 0 * * 0)
    @monthly  → Run once per month (0 0 1 * *)
    @hourly   → Run once per hour (0 * * * *)

  EXAMPLE WITH SHORTCUTS:
    @daily /opt/scripts/daily-backup.sh
    @reboot /opt/scripts/start-services.sh
```

---

# PART XII — PACKAGE MANAGEMENT

---

# 54. Core Concepts — Packages, Repositories, Dependencies

```
PACKAGE MANAGEMENT — INSTALLING SOFTWARE:

  ┌──────────────────────────────────────────────────────────────┐
  │  PACKAGE    → A bundled software archive (.deb or .rpm)      │
  │  REPOSITORY → Online server hosting packages (like app store)│
  │  DEPENDENCY → Software that another package needs to work    │
  │                                                               │
  │  Package managers automatically:                              │
  │    ✅ Download software from repositories                    │
  │    ✅ Install it and all dependencies                        │
  │    ✅ Update to newest versions                              │
  │    ✅ Remove software cleanly                                │
  └──────────────────────────────────────────────────────────────┘

  THREE MAIN PACKAGE MANAGERS:

  ┌──────────┬──────────────┬──────────────────────────────────┐
  │ Manager  │ Distro Family│ Package Format                    │
  ├──────────┼──────────────┼──────────────────────────────────┤
  │ APT/DPKG │ Debian/Ubuntu│ .deb                             │
  │ YUM/DNF  │ Red Hat/CentOS│ .rpm                            │
  │ Pacman   │ Arch/Manjaro │ .pkg.tar.zst                     │
  └──────────┴──────────────┴──────────────────────────────────┘
```

---

# 55. APT — Advanced Package Tool (Debian/Ubuntu)

```
APT — THE COMMAND YOU'LL USE MOST:

  UPDATING:
  $ sudo apt update                → Update package list (check for updates)
  $ sudo apt upgrade               → Install available updates
  $ sudo apt full-upgrade           → Upgrade with dependency changes
  $ sudo apt update && sudo apt upgrade -y  → Common combo

  INSTALLING:
  $ sudo apt install nginx          → Install nginx
  $ sudo apt install nmap wireshark → Install multiple packages
  $ sudo apt install -y package     → Install without confirmation

  REMOVING:
  $ sudo apt remove nginx           → Remove package (keep config)
  $ sudo apt purge nginx            → Remove package + config files
  $ sudo apt autoremove             → Remove unused dependencies

  SEARCHING:
  $ apt search "web server"         → Search for packages
  $ apt show nginx                  → Show package details
  $ apt list --installed            → List all installed packages

  CLEANING:
  $ sudo apt clean                  → Clear downloaded package cache
  $ sudo apt autoclean              → Remove old cached packages

  DPKG (low-level):
  $ sudo dpkg -i package.deb       → Install from .deb file
  $ sudo dpkg -r package            → Remove package
  $ dpkg -L nginx                   → List files installed by nginx
  $ dpkg -l                         → List all installed packages
  $ dpkg -l | grep nginx            → Check if nginx is installed
```

---

# 56. YUM/DNF — Red Hat/CentOS/Fedora

```
  $ sudo yum install package        → Install (CentOS 7)
  $ sudo dnf install package        → Install (Fedora/CentOS 8+)
  $ sudo yum update                 → Update all packages
  $ sudo yum remove package         → Remove package
  $ yum search keyword              → Search packages
  $ yum info package                → Package info
  $ rpm -qa                         → List all installed (RPM)
  $ rpm -ivh package.rpm            → Install from .rpm file
```

---

# PART XIII — BASH SCRIPTING (Automate Everything)

---

# 57. What Is Bash Scripting

```
BASH SCRIPTING — AUTOMATE REPETITIVE TASKS:

  A bash script is a plain text file containing a series of
  commands that the shell executes sequentially.

  The default shell for most Linux distros is the GNU
  Bourne-Again Shell (bash). Bash succeeded the Bourne shell (sh).

  USES OF SHELL SCRIPTS:
    • Automate commonly used commands
    • System administration and troubleshooting
    • Creating simple applications or tools
    • Automation of backups, monitoring, deployments
    • Security auditing and log analysis

  CREATING YOUR FIRST SCRIPT:
  ──────────────────────────────────────────────────────────────

  Step 1: Create the file
  $ nano myscript.sh

  Step 2: Write the script
  #!/bin/bash
  # This is my first bash script
  echo "Hello, World!"
  echo "Today is: $(date)"
  echo "You are logged in as: $(whoami)"
  echo "Current directory: $(pwd)"

  Step 3: Make it executable
  $ chmod +x myscript.sh

  Step 4: Run it
  $ ./myscript.sh

  THE SHEBANG LINE:
  #!/bin/bash     ← This MUST be the first line
  It tells the system which interpreter to use.
  #! is called the "shebang" or "hashbang".
```

---

# 58. Variables, Input, Output

```
VARIABLES AND USER INPUT:

  # Defining variables (NO spaces around =)
  NAME="Jamal"
  AGE=25
  DIRECTORY="/var/log"

  # Using variables (prefix with $)
  echo "Hello, $NAME"
  echo "You are $AGE years old"
  echo "Logs are in $DIRECTORY"

  # Reading user input
  echo "Enter your name:"
  read USERNAME
  echo "Hello, $USERNAME!"

  # Command substitution
  CURRENT_DATE=$(date)
  MY_IP=$(hostname -I)
  KERNEL=$(uname -r)
  echo "Date: $CURRENT_DATE"
  echo "IP: $MY_IP"
  echo "Kernel: $KERNEL"

  # Special variables
  $0     → Script name
  $1     → First argument
  $2     → Second argument
  $#     → Number of arguments
  $@     → All arguments
  $?     → Exit status of last command (0 = success)
  $$     → Current process ID
```

---

# 59. Conditional Statements

```
IF/ELIF/ELSE — DECISION MAKING:

  #!/bin/bash
  echo "Enter a number:"
  read NUM

  if [ $NUM -gt 100 ]; then
      echo "$NUM is greater than 100"
  elif [ $NUM -eq 100 ]; then
      echo "$NUM is exactly 100"
  else
      echo "$NUM is less than 100"
  fi

  COMPARISON OPERATORS:
  ┌──────────────┬────────────────────────────────────┐
  │ Numeric      │ Meaning                             │
  ├──────────────┼────────────────────────────────────┤
  │ -eq          │ Equal to                            │
  │ -ne          │ Not equal to                        │
  │ -gt          │ Greater than                        │
  │ -lt          │ Less than                           │
  │ -ge          │ Greater than or equal               │
  │ -le          │ Less than or equal                  │
  ├──────────────┼────────────────────────────────────┤
  │ String       │ Meaning                             │
  ├──────────────┼────────────────────────────────────┤
  │ =            │ Strings are equal                   │
  │ !=           │ Strings are not equal               │
  │ -z           │ String is empty                     │
  │ -n           │ String is NOT empty                 │
  ├──────────────┼────────────────────────────────────┤
  │ File Tests   │ Meaning                             │
  ├──────────────┼────────────────────────────────────┤
  │ -f           │ File exists and is a regular file  │
  │ -d           │ Directory exists                    │
  │ -e           │ File/directory exists               │
  │ -r           │ File is readable                    │
  │ -w           │ File is writable                    │
  │ -x           │ File is executable                  │
  ├──────────────┼────────────────────────────────────┤
  │ Boolean      │ Meaning                             │
  ├──────────────┼────────────────────────────────────┤
  │ &&           │ AND                                 │
  │ ||           │ OR                                  │
  │ !            │ NOT                                 │
  └──────────────┴────────────────────────────────────┘

  FILE CHECK EXAMPLE:
  #!/bin/bash
  if [ -f /etc/passwd ]; then
      echo "Password file exists"
  else
      echo "Password file is MISSING!"
  fi
```

---

# 60. Loops

```
LOOPS — REPEATING ACTIONS:

  FOR LOOP:
  #!/bin/bash
  for i in 1 2 3 4 5; do
      echo "Number: $i"
  done

  # Loop through files
  for file in /var/log/*.log; do
      echo "Log file: $file"
      wc -l "$file"
  done

  # C-style for loop
  for ((i=1; i<=10; i++)); do
      echo "Count: $i"
  done

  # Loop through IP range (network scanning)
  for ip in $(seq 1 254); do
      ping -c 1 -W 1 192.168.1.$ip > /dev/null 2>&1
      if [ $? -eq 0 ]; then
          echo "192.168.1.$ip is ALIVE"
      fi
  done

  WHILE LOOP:
  #!/bin/bash
  COUNT=1
  while [ $COUNT -le 5 ]; do
      echo "Count: $COUNT"
      COUNT=$((COUNT + 1))
  done

  # Monitor a log file until keyword appears
  while true; do
      if grep -q "ALERT" /var/log/syslog; then
          echo "ALERT FOUND!"
          break
      fi
      sleep 5
  done

  UNTIL LOOP (opposite of while):
  #!/bin/bash
  COUNT=1
  until [ $COUNT -gt 5 ]; do
      echo "Count: $COUNT"
      COUNT=$((COUNT + 1))
  done
```

---

# 61. Functions

```
FUNCTIONS — REUSABLE CODE BLOCKS:

  #!/bin/bash

  # Define a function
  greet() {
      echo "Hello, $1! Welcome to $2."
  }

  # Call the function
  greet "Jamal" "Linux"
  greet "Alice" "Cybersecurity"

  # Function with return value
  is_root() {
      if [ "$(whoami)" = "root" ]; then
          return 0   # success (true)
      else
          return 1   # failure (false)
      fi
  }

  if is_root; then
      echo "You ARE root"
  else
      echo "You are NOT root"
  fi
```

---

# 62. Practical Scripts — Real-World Examples

```
PRACTICAL SECURITY SCRIPTS:

  # SCRIPT 1: System Information Gatherer
  #!/bin/bash
  echo "========= SYSTEM INFO ========="
  echo "Hostname: $(hostname)"
  echo "Kernel: $(uname -r)"
  echo "OS: $(cat /etc/os-release | grep PRETTY | cut -d= -f2)"
  echo "Uptime: $(uptime -p)"
  echo "IP Address: $(hostname -I)"
  echo "Logged in users: $(who | wc -l)"
  echo "Disk usage:"
  df -h | grep -E '^/dev'
  echo "Memory:"
  free -h
  echo "================================"

  # SCRIPT 2: Simple Port Scanner
  #!/bin/bash
  TARGET=$1
  echo "Scanning $TARGET for open ports..."
  for port in 21 22 23 25 53 80 110 143 443 445 3306 3389 8080; do
      (echo > /dev/tcp/$TARGET/$port) 2>/dev/null
      if [ $? -eq 0 ]; then
          echo "Port $port is OPEN"
      fi
  done

  # SCRIPT 3: Failed Login Monitor
  #!/bin/bash
  echo "Top 10 IPs with failed SSH logins:"
  grep "Failed password" /var/log/auth.log | \
      grep -oE "[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+" | \
      sort | uniq -c | sort -rn | head -10

  # SCRIPT 4: Backup Script with Date
  #!/bin/bash
  BACKUP_DIR="/var/backups"
  DATE=$(date +%Y%m%d_%H%M%S)
  SOURCE="/home/kali"
  tar -czvf $BACKUP_DIR/home_backup_$DATE.tar.gz $SOURCE
  echo "Backup completed: $BACKUP_DIR/home_backup_$DATE.tar.gz"
```

---

# PART XIV — SYSTEM PERFORMANCE & TROUBLESHOOTING

---

# 63. Why Monitoring Matters

```
WHY MONITOR SYSTEM RESOURCES?

  • Performance Optimization — find bottlenecks
  • Troubleshooting Issues — diagnose crashes/slowdowns
  • Capacity Planning — predict when you need more resources
  • Security Monitoring — detect anomalous behavior
    (high CPU = cryptominer, high network = data exfiltration)
```

---

# 64. Performance Tools

```
SYSTEM PERFORMANCE COMMANDS:

  ┌──────────────┬─────────────────────────────────────────────┐
  │ Command      │ Purpose                                      │
  ├──────────────┼─────────────────────────────────────────────┤
  │ top / htop   │ Real-time CPU, memory, process monitor      │
  │ free -h      │ Memory usage (total, used, available)        │
  │ df -h        │ Disk space usage per filesystem             │
  │ du -sh dir/  │ Directory size                              │
  │ du -sh * | sort -rh │ Largest items in current directory   │
  │ lsof         │ List open files and their processes         │
  │ lsof -i :80  │ What process is using port 80               │
  │ dstat        │ Real-time CPU, disk, network monitoring     │
  │ vmstat       │ Virtual memory statistics                   │
  │ iostat       │ CPU and I/O statistics                      │
  │ uptime       │ System uptime and load averages             │
  │ uname -a     │ Full system information                     │
  │ hostname     │ System hostname                             │
  └──────────────┴─────────────────────────────────────────────┘

  $ free -h
    → Shows: total, used, free, shared, buff/cache, available
    → "available" is the real amount of free memory

  $ df -h
    → Shows disk space for all mounted filesystems
    → Watch for partitions near 100% — this causes crashes

  $ du -sh /var/log/*  | sort -rh | head -10
    → Find the 10 largest log files (cleanup candidates)
```

---

# 65. Log Files & Journalctl

```
LINUX LOG FILES — WHERE TO LOOK:

  ┌──────────────────────┬──────────────────────────────────────┐
  │ Log File             │ Contents                              │
  ├──────────────────────┼──────────────────────────────────────┤
  │ /var/log/syslog      │ General system log (everything)      │
  │ /var/log/auth.log    │ Authentication events (SSH, sudo)    │
  │ /var/log/kern.log    │ Kernel messages                      │
  │ /var/log/dmesg       │ Boot and hardware messages           │
  │ /var/log/fail2ban.log│ Fail2ban intrusion prevention        │
  │ /var/log/apache2/    │ Apache web server logs               │
  │ /var/log/nginx/      │ Nginx web server logs                │
  │ /var/log/mysql/      │ MySQL database logs                  │
  │ /var/log/cron.log    │ Cron job execution logs              │
  │ /var/log/boot.log    │ System boot messages                 │
  └──────────────────────┴──────────────────────────────────────┘

  journalctl (for systemd-based systems):
  $ journalctl                            → All logs
  $ journalctl -u nginx                   → Logs for nginx only
  $ journalctl -f                         → Follow logs in real-time
  $ journalctl --since "2024-01-01"       → Logs since date
  $ journalctl --since "1 hour ago"       → Last hour
  $ journalctl -p err                     → Errors only
  $ journalctl -b                         → Current boot only
```


---

# PART XV — NETWORK SECURITY TOOLS (Master These From Zero)

---

# 66. tcpdump — Network Packet Capture (Deep Dive)

```
tcpdump — CAPTURE AND ANALYZE NETWORK TRAFFIC FROM THE CLI:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  WHAT IS tcpdump?                                             │
  │                                                               │
  │  tcpdump is a command-line packet analyzer — it captures     │
  │  network packets traveling through your network interfaces   │
  │  and displays them in real-time or saves them for later      │
  │  analysis (e.g., in Wireshark).                              │
  │                                                               │
  │  BEGINNER ANALOGY:                                            │
  │    Imagine standing at a mail sorting center.                 │
  │    tcpdump lets you READ every letter (packet) that          │
  │    passes through. You can see:                              │
  │      • Who sent it (source IP)                               │
  │      • Who it's going to (destination IP)                    │
  │      • What type of mail (TCP, UDP, ICMP)                    │
  │      • What's inside (payload data)                          │
  │                                                               │
  │  WHY LEARN tcpdump?                                           │
  │    • Network troubleshooting                                 │
  │    • Intrusion detection (spot suspicious traffic)           │
  │    • Malware analysis (what is malware connecting to?)       │
  │    • Verifying firewall rules (is traffic being blocked?)    │
  │    • Incident response (capture evidence)                    │
  │                                                               │
  │  REQUIRES: root/sudo privileges (captures raw packets)       │
  │  INSTALL: $ sudo apt install tcpdump                         │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘
```

---

# 67. tcpdump — Basic Usage

```
tcpdump BASIC COMMANDS:

  # Capture all traffic on default interface
  $ sudo tcpdump

  # Capture on specific interface
  $ sudo tcpdump -i eth0

  # List available interfaces
  $ sudo tcpdump -D

  # Capture only N packets then stop
  $ sudo tcpdump -c 10
    → Captures exactly 10 packets, then exits

  # Capture with verbose output
  $ sudo tcpdump -v             → Verbose
  $ sudo tcpdump -vv            → More verbose
  $ sudo tcpdump -vvv           → Maximum verbosity

  # Capture without resolving hostnames (faster, cleaner)
  $ sudo tcpdump -n
    → Shows IPs instead of hostnames (192.168.1.1 not "server.local")

  # Capture without resolving hostnames AND ports
  $ sudo tcpdump -nn
    → Shows 80 instead of "http", 443 instead of "https"

  # Show packet contents in HEX and ASCII
  $ sudo tcpdump -X
    → Displays raw packet data (essential for deep analysis)

  # Show packet contents in HEX only
  $ sudo tcpdump -x

  # Show packet contents in ASCII only
  $ sudo tcpdump -A
    → Great for reading HTTP traffic in plaintext

  # Capture with timestamps
  $ sudo tcpdump -tttt
    → Human-readable timestamps (year-month-day hour:min:sec)
```

---

# 68. tcpdump — Filtering Traffic (Focus on What Matters)

```
tcpdump FILTERS — FIND THE NEEDLE IN THE HAYSTACK:

  FILTER BY HOST:
  ──────────────────────────────────────────────────────────────
  $ sudo tcpdump host 192.168.1.1
    → All traffic to/from 192.168.1.1

  $ sudo tcpdump src host 192.168.1.1
    → Traffic FROM 192.168.1.1 only

  $ sudo tcpdump dst host 192.168.1.1
    → Traffic TO 192.168.1.1 only

  $ sudo tcpdump host 192.168.1.1 and host 10.0.0.2
    → Traffic between these two hosts

  FILTER BY PORT:
  ──────────────────────────────────────────────────────────────
  $ sudo tcpdump port 80
    → All HTTP traffic (port 80)

  $ sudo tcpdump port 443
    → All HTTPS traffic

  $ sudo tcpdump port 22
    → All SSH traffic

  $ sudo tcpdump src port 80
    → Traffic FROM port 80 (web server responses)

  $ sudo tcpdump dst port 80
    → Traffic TO port 80 (web requests)

  $ sudo tcpdump portrange 20-25
    → Traffic on ports 20 through 25

  FILTER BY PROTOCOL:
  ──────────────────────────────────────────────────────────────
  $ sudo tcpdump tcp
    → TCP traffic only

  $ sudo tcpdump udp
    → UDP traffic only

  $ sudo tcpdump icmp
    → ICMP traffic only (ping, traceroute)

  $ sudo tcpdump arp
    → ARP traffic only (IP-to-MAC resolution)

  COMBINING FILTERS:
  ──────────────────────────────────────────────────────────────
  $ sudo tcpdump -i eth0 tcp port 80
    → TCP traffic on port 80 on eth0

  $ sudo tcpdump src 192.168.1.100 and dst port 443
    → HTTPS traffic coming FROM 192.168.1.100

  $ sudo tcpdump 'host 10.0.0.1 and (port 80 or port 443)'
    → Web traffic (HTTP or HTTPS) to/from 10.0.0.1

  $ sudo tcpdump 'not port 22'
    → All traffic EXCEPT SSH (useful when connected via SSH)

  $ sudo tcpdump 'not host 192.168.1.1'
    → All traffic EXCEPT to/from specific host

  $ sudo tcpdump 'tcp[tcpflags] & (tcp-syn) != 0'
    → TCP SYN packets only (connection initiations)

  $ sudo tcpdump 'tcp[tcpflags] & (tcp-rst) != 0'
    → TCP RST packets only (connection resets)
```

---

# 69. tcpdump — Saving and Reading Captures

```
SAVING AND READING PACKET CAPTURES:

  SAVE to file (for later analysis in Wireshark):
  $ sudo tcpdump -i eth0 -w capture.pcap
    → Saves raw packets to capture.pcap file
    → This file can be opened in Wireshark!

  $ sudo tcpdump -i eth0 -w capture.pcap -c 1000
    → Save exactly 1000 packets

  $ sudo tcpdump -i eth0 -w /tmp/evidence.pcap host 10.0.0.5
    → Capture only traffic from suspicious host

  READ from saved file:
  $ tcpdump -r capture.pcap
    → Read and display a saved capture file

  $ tcpdump -r capture.pcap -nn
    → Read without resolving names

  $ tcpdump -r capture.pcap port 80
    → Read and filter for HTTP traffic only

  $ tcpdump -r capture.pcap -X | less
    → Read with hex/ASCII dump, paginated

  ROTATE captures (prevent huge files):
  $ sudo tcpdump -i eth0 -w capture_%Y%m%d_%H%M%S.pcap -G 3600
    → Create new file every hour (3600 seconds)

  $ sudo tcpdump -i eth0 -w capture.pcap -C 100
    → Create new file every 100 MB
```

---

# 70. tcpdump — Comprehensive Real-World Examples

```
tcpdump MASTERY — REAL-WORLD SCENARIOS:

  # SCENARIO 1: Capture all DNS queries on your network
  $ sudo tcpdump -i eth0 -nn port 53
    → See every DNS lookup happening

  # SCENARIO 2: Monitor someone's web browsing
  $ sudo tcpdump -i eth0 -A host 192.168.1.50 and port 80
    → See HTTP requests in plaintext (URLs, cookies, etc.)

  # SCENARIO 3: Detect ARP spoofing
  $ sudo tcpdump -i eth0 arp
    → Watch for duplicate MAC addresses claiming the same IP

  # SCENARIO 4: Capture evidence during incident response
  $ sudo tcpdump -i eth0 -nn -w /evidence/incident_$(date +%Y%m%d).pcap
    → Save all traffic with dated filename

  # SCENARIO 5: Monitor SSH brute force attempts
  $ sudo tcpdump -i eth0 -nn 'dst port 22 and tcp[tcpflags] & tcp-syn != 0'
    → Shows every new SSH connection attempt

  # SCENARIO 6: Capture traffic from suspicious IP
  $ sudo tcpdump -i eth0 -nn -X host 10.0.0.99 -w suspicious.pcap
    → Full capture with payload of suspicious host

  # SCENARIO 7: Monitor for data exfiltration on unusual ports
  $ sudo tcpdump -i eth0 -nn 'dst portrange 4000-9000 and not port 8080'
    → Traffic on uncommon high ports

  # SCENARIO 8: Capture ICMP (ping) traffic
  $ sudo tcpdump -i eth0 icmp
    → Monitor ping sweeps or ICMP tunneling

  tcpdump OUTPUT FORMAT EXPLAINED:
  ──────────────────────────────────────────────────────────────
  14:30:22 IP 192.168.1.10.44356 > 93.184.216.34.80: Flags [S], seq 0
  │        │  │              │      │              │   │         │
  │        │  │              │      │              │   │         └─ seq number
  │        │  │              │      │              │   └─ TCP flags
  │        │  │              │      │              └─ Destination port
  │        │  │              │      └─ Destination IP
  │        │  │              └─ Source port
  │        │  └─ Source IP
  │        └─ Protocol
  └─ Timestamp

  TCP FLAGS:
    [S]  = SYN (connection start)
    [S.] = SYN-ACK (connection accepted)
    [.]  = ACK (acknowledgement)
    [P.] = PSH-ACK (data push)
    [F.] = FIN-ACK (connection close)
    [R]  = RST (connection reset)
    [R.] = RST-ACK
```

---

# 71. iptables — Linux Firewall Engine (Deep Dive)

```
iptables — THE LINUX KERNEL FIREWALL:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  WHAT IS iptables?                                            │
  │                                                               │
  │  iptables is the command-line tool for configuring the       │
  │  Linux kernel's built-in firewall (netfilter framework).     │
  │  It controls which network traffic is ALLOWED, BLOCKED,      │
  │  or MODIFIED as it passes through the system.                │
  │                                                               │
  │  BEGINNER ANALOGY:                                            │
  │    Think of iptables as a SECURITY GUARD at a building:      │
  │      • Checks every person (packet) entering                 │
  │      • Has a LIST OF RULES to follow                         │
  │      • Rule 1: Allow employees with badges (trusted IPs)     │
  │      • Rule 2: Block people on the banned list               │
  │      • Rule 3: Forward deliveries to the warehouse           │
  │      • Default: If not on any list, DENY entry               │
  │                                                               │
  │  REQUIRES: root/sudo privileges                               │
  │  INSTALL: Usually pre-installed on most Linux distros        │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘
```

---

# 72. iptables — Architecture (Tables, Chains, Rules)

```
iptables ARCHITECTURE:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  THREE KEY CONCEPTS:                                          │
  │                                                               │
  │  1. TABLES — Categories of rules                              │
  │     • filter  (DEFAULT) — Accept, drop, or reject packets   │
  │     • nat     — Network Address Translation (IP masquerading)│
  │     • mangle  — Modify packet headers                        │
  │     • raw     — Exemptions from connection tracking          │
  │                                                               │
  │  2. CHAINS — When rules are evaluated                         │
  │     • INPUT    — Traffic COMING TO this machine               │
  │     • OUTPUT   — Traffic LEAVING this machine                 │
  │     • FORWARD  — Traffic PASSING THROUGH (routing)            │
  │     • PREROUTING  — Before routing decision (NAT)            │
  │     • POSTROUTING — After routing decision (NAT)             │
  │                                                               │
  │  3. RULES — Specific conditions and actions                   │
  │     Each rule specifies:                                     │
  │       MATCH (what traffic to match) + TARGET (what to do)    │
  │                                                               │
  │  TARGETS (ACTIONS):                                           │
  │     ACCEPT  — Allow the packet through                       │
  │     DROP    — Silently discard (no response to sender)       │
  │     REJECT  — Block and send error back to sender            │
  │     LOG     — Log the packet to syslog                       │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘

  PACKET FLOW:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  INCOMING PACKET                                              │
  │       │                                                       │
  │       ▼                                                       │
  │  [PREROUTING] ──► Routing Decision                           │
  │                    │           │                               │
  │                    ▼           ▼                               │
  │              [INPUT]      [FORWARD] ──► [POSTROUTING] ──► OUT │
  │                │                                              │
  │                ▼                                              │
  │          Local Process                                        │
  │                │                                              │
  │                ▼                                              │
  │            [OUTPUT] ──► [POSTROUTING] ──► OUT                 │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘
```

---

# 73. iptables — Essential Commands

```
iptables COMMANDS — FROM BASICS TO ADVANCED:

  VIEWING RULES:
  ──────────────────────────────────────────────────────────────
  $ sudo iptables -L
    → List all rules in the filter table

  $ sudo iptables -L -v -n
    → List with verbose output, numeric (no DNS)

  $ sudo iptables -L -v -n --line-numbers
    → List with rule numbers (useful for deleting)

  $ sudo iptables -L INPUT
    → List only INPUT chain rules

  $ sudo iptables -t nat -L
    → List NAT table rules

  SETTING DEFAULT POLICIES:
  ──────────────────────────────────────────────────────────────
  $ sudo iptables -P INPUT DROP
    → DEFAULT: Block all incoming traffic (then allow specific)

  $ sudo iptables -P OUTPUT ACCEPT
    → DEFAULT: Allow all outgoing traffic

  $ sudo iptables -P FORWARD DROP
    → DEFAULT: Block all forwarded traffic

  ⚠️ WARNING: Setting INPUT to DROP without allowing SSH first
  will LOCK YOU OUT of a remote server!

  ALWAYS allow SSH before setting DROP policy:
  $ sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT
  $ sudo iptables -P INPUT DROP
```

---

# 74. iptables — Adding Rules (Comprehensive Examples)

```
iptables — ADDING FIREWALL RULES:

  ALLOW RULES (let traffic through):
  ──────────────────────────────────────────────────────────────

  # Allow incoming SSH (port 22)
  $ sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT

  # Allow incoming HTTP (port 80)
  $ sudo iptables -A INPUT -p tcp --dport 80 -j ACCEPT

  # Allow incoming HTTPS (port 443)
  $ sudo iptables -A INPUT -p tcp --dport 443 -j ACCEPT

  # Allow incoming DNS (port 53)
  $ sudo iptables -A INPUT -p udp --dport 53 -j ACCEPT
  $ sudo iptables -A INPUT -p tcp --dport 53 -j ACCEPT

  # Allow ping (ICMP)
  $ sudo iptables -A INPUT -p icmp -j ACCEPT

  # Allow loopback (localhost) traffic — ALWAYS DO THIS
  $ sudo iptables -A INPUT -i lo -j ACCEPT

  # Allow established/related connections (CRITICAL!)
  $ sudo iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT
    → Without this, responses to YOUR requests would be blocked!

  # Allow from specific IP only
  $ sudo iptables -A INPUT -s 192.168.1.100 -j ACCEPT

  # Allow SSH from specific subnet only
  $ sudo iptables -A INPUT -p tcp -s 192.168.1.0/24 --dport 22 -j ACCEPT

  BLOCK RULES (deny traffic):
  ──────────────────────────────────────────────────────────────

  # Block specific IP
  $ sudo iptables -A INPUT -s 10.0.0.99 -j DROP

  # Block entire subnet
  $ sudo iptables -A INPUT -s 10.0.0.0/8 -j DROP

  # Block specific port from everyone
  $ sudo iptables -A INPUT -p tcp --dport 3306 -j DROP
    → Block MySQL access from outside

  # Block specific port from specific IP
  $ sudo iptables -A INPUT -p tcp -s 192.168.1.50 --dport 80 -j DROP

  # Reject (send error back) instead of silent drop
  $ sudo iptables -A INPUT -p tcp --dport 23 -j REJECT

  LOGGING RULES:
  ──────────────────────────────────────────────────────────────

  # Log dropped packets before dropping them
  $ sudo iptables -A INPUT -j LOG --log-prefix "IPT_DROPPED: " --log-level 4
  $ sudo iptables -A INPUT -j DROP
    → Logs appear in /var/log/syslog or /var/log/kern.log

  DELETING RULES:
  ──────────────────────────────────────────────────────────────

  # Delete by rule number
  $ sudo iptables -D INPUT 3
    → Delete rule #3 in INPUT chain

  # Delete by exact rule match
  $ sudo iptables -D INPUT -s 10.0.0.99 -j DROP

  # Flush ALL rules (clear everything)
  $ sudo iptables -F
    → ⚠️ Removes ALL rules! Be careful on remote servers.

  SAVING AND RESTORING RULES:
  ──────────────────────────────────────────────────────────────

  $ sudo iptables-save > /etc/iptables/rules.v4
    → Save current rules to file

  $ sudo iptables-restore < /etc/iptables/rules.v4
    → Restore rules from file

  $ sudo apt install iptables-persistent
    → Automatically saves/restores rules on reboot
```

---

# 75. iptables — Complete Server Hardening Example

```
iptables — COMPLETE FIREWALL SETUP FOR A WEB SERVER:

  #!/bin/bash
  # Flush existing rules
  iptables -F
  iptables -X

  # Set default policies — DENY ALL incoming, allow outgoing
  iptables -P INPUT DROP
  iptables -P FORWARD DROP
  iptables -P OUTPUT ACCEPT

  # Allow loopback (localhost)
  iptables -A INPUT -i lo -j ACCEPT

  # Allow established connections
  iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT

  # Allow SSH (port 22) from admin network only
  iptables -A INPUT -p tcp -s 192.168.1.0/24 --dport 22 -j ACCEPT

  # Allow HTTP (port 80) from everyone
  iptables -A INPUT -p tcp --dport 80 -j ACCEPT

  # Allow HTTPS (port 443) from everyone
  iptables -A INPUT -p tcp --dport 443 -j ACCEPT

  # Allow ping (limited rate)
  iptables -A INPUT -p icmp --icmp-type echo-request \
    -m limit --limit 1/s --limit-burst 4 -j ACCEPT

  # Log everything else before dropping
  iptables -A INPUT -j LOG --log-prefix "FIREWALL_DROP: "

  # Drop everything else (default policy handles this)
  iptables -A INPUT -j DROP

  # Save rules
  iptables-save > /etc/iptables/rules.v4

  echo "Firewall configured successfully!"
```

---

# 76. UFW — Uncomplicated Firewall (Deep Dive)

```
UFW — THE EASY-TO-USE FIREWALL FOR LINUX:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  WHAT IS UFW?                                                 │
  │                                                               │
  │  UFW (Uncomplicated Firewall) is a user-friendly FRONT-END  │
  │  for iptables. It simplifies firewall management.            │
  │                                                               │
  │  Think of it this way:                                       │
  │    iptables = manual transmission car (full control, complex)│
  │    UFW      = automatic transmission (easy, does the work)   │
  │                                                               │
  │  Under the hood, UFW still uses iptables — it just makes    │
  │  the commands simpler and more intuitive.                    │
  │                                                               │
  │  INSTALL:  $ sudo apt install ufw                            │
  │  DEFAULT:  Installed on Ubuntu, may need install on Kali     │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘
```

---

# 77. UFW — Essential Commands

```
UFW COMMANDS — COMPLETE REFERENCE:

  ENABLE / DISABLE:
  ──────────────────────────────────────────────────────────────
  $ sudo ufw enable              → Turn ON firewall
  $ sudo ufw disable             → Turn OFF firewall
  $ sudo ufw status              → Check firewall status
  $ sudo ufw status verbose      → Detailed status
  $ sudo ufw status numbered     → Show rules with numbers

  DEFAULT POLICIES:
  ──────────────────────────────────────────────────────────────
  $ sudo ufw default deny incoming    → Block all incoming (RECOMMENDED)
  $ sudo ufw default allow outgoing   → Allow all outgoing
  $ sudo ufw default deny outgoing    → Block all outgoing (strict)

  ALLOW RULES:
  ──────────────────────────────────────────────────────────────
  $ sudo ufw allow 22                 → Allow SSH
  $ sudo ufw allow ssh                → Same (using service name)
  $ sudo ufw allow 80                 → Allow HTTP
  $ sudo ufw allow 443                → Allow HTTPS
  $ sudo ufw allow 80/tcp             → Allow HTTP TCP only
  $ sudo ufw allow 53/udp             → Allow DNS UDP
  $ sudo ufw allow 8080               → Allow custom port

  $ sudo ufw allow from 192.168.1.100
    → Allow ALL traffic from specific IP

  $ sudo ufw allow from 192.168.1.0/24
    → Allow ALL traffic from entire subnet

  $ sudo ufw allow from 192.168.1.100 to any port 22
    → Allow SSH from specific IP only

  $ sudo ufw allow from 192.168.1.0/24 to any port 3306
    → Allow MySQL from local network only

  $ sudo ufw allow 6000:6007/tcp
    → Allow port RANGE (6000-6007)

  DENY / BLOCK RULES:
  ──────────────────────────────────────────────────────────────
  $ sudo ufw deny 23                  → Block Telnet
  $ sudo ufw deny from 10.0.0.99     → Block specific IP
  $ sudo ufw deny from 10.0.0.0/8    → Block entire subnet
  $ sudo ufw deny in on eth0 to any port 80
    → Block HTTP on specific interface

  DELETING RULES:
  ──────────────────────────────────────────────────────────────
  $ sudo ufw status numbered          → Show numbered rules
  $ sudo ufw delete 3                 → Delete rule #3
  $ sudo ufw delete allow 80          → Delete by rule specification

  RESET:
  $ sudo ufw reset                    → Remove ALL rules, disable UFW

  LOGGING:
  $ sudo ufw logging on               → Enable logging
  $ sudo ufw logging medium            → Set log level
  → Logs go to /var/log/ufw.log
```

---

# 78. UFW — Complete Server Setup Example

```
UFW — STEP-BY-STEP WEB SERVER FIREWALL:

  # Step 1: Reset to clean state
  $ sudo ufw reset

  # Step 2: Set default policies
  $ sudo ufw default deny incoming
  $ sudo ufw default allow outgoing

  # Step 3: Allow essential services
  $ sudo ufw allow ssh                → SSH (port 22)
  $ sudo ufw allow 80/tcp             → HTTP
  $ sudo ufw allow 443/tcp            → HTTPS

  # Step 4: Allow SSH from admin network only (more secure)
  $ sudo ufw delete allow ssh
  $ sudo ufw allow from 192.168.1.0/24 to any port 22

  # Step 5: Enable logging
  $ sudo ufw logging on

  # Step 6: Enable the firewall
  $ sudo ufw enable

  # Step 7: Verify
  $ sudo ufw status verbose

  EXPECTED OUTPUT:
  Status: active
  Logging: on (low)
  Default: deny (incoming), allow (outgoing), disabled (routed)
  New profiles: skip

  To                    Action      From
  --                    ------      ----
  80/tcp                ALLOW IN    Anywhere
  443/tcp               ALLOW IN    Anywhere
  22                    ALLOW IN    192.168.1.0/24
```

---

# 79. iptables vs UFW — Quick Comparison

```
  ┌───────────────────┬──────────────────┬──────────────────────┐
  │ Feature           │ iptables         │ UFW                  │
  ├───────────────────┼──────────────────┼──────────────────────┤
  │ Difficulty        │ Complex          │ Simple               │
  │ Syntax            │ Long, detailed   │ Short, intuitive     │
  │ Granularity       │ Maximum control  │ Common use-cases     │
  │ NAT support       │ Full support     │ Limited              │
  │ Under the hood    │ IS the engine    │ Wrapper for iptables │
  │ Best for          │ Advanced admins  │ Beginners / quick    │
  │ Persistence       │ Manual save      │ Automatic            │
  ├───────────────────┴──────────────────┴──────────────────────┤
  │ RECOMMENDATION: Learn BOTH. Use UFW for daily tasks.        │
  │ Use iptables when you need fine-grained control or NAT.    │
  └─────────────────────────────────────────────────────────────┘
```


---

# PART XVI — WIRESHARK DISPLAY FILTERS (Complete Reference)

---

# 80. Wireshark — What It Is and Why It Matters

```
WIRESHARK — THE WORLD'S #1 NETWORK PROTOCOL ANALYZER:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  WHAT IS WIRESHARK?                                           │
  │                                                               │
  │  Wireshark is a GUI-based packet analyzer that captures and  │
  │  displays network traffic in a human-readable format.        │
  │  It's the graphical equivalent of tcpdump — but with         │
  │  powerful filtering, coloring, protocol decoding, and        │
  │  statistical analysis capabilities.                          │
  │                                                               │
  │  BEGINNER ANALOGY:                                            │
  │    tcpdump   = Reading mail in a dark room with a flashlight │
  │    Wireshark = Opening mail in a brightly lit office with    │
  │               every tool you need to analyze it               │
  │                                                               │
  │  USES:                                                        │
  │    • Network troubleshooting                                 │
  │    • Security analysis and forensics                         │
  │    • Protocol learning and education                         │
  │    • Malware traffic analysis                                │
  │    • Intrusion detection                                     │
  │    • Compliance auditing                                     │
  │                                                               │
  │  INSTALL:                                                     │
  │    $ sudo apt install wireshark                              │
  │                                                               │
  │  TWO TYPES OF FILTERS:                                       │
  │    Capture filters → Applied DURING capture (BPF syntax)     │
  │    Display filters → Applied AFTER capture (Wireshark syntax)│
  │                                                               │
  │  Below are DISPLAY FILTERS — used in the filter bar at the  │
  │  top of the Wireshark window to focus on specific traffic.  │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘
```

---

# 81. Wireshark Display Filters — IP Address Filters

```
IP ADDRESS FILTERS:

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: ip.addr == 192.168.1.1                              ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows ALL traffic to OR from 192.168.1.1                    ║
  ║  This matches BOTH source AND destination.                   ║
  ║                                                              ║
  ║  USE CASE: "Show me everything related to this host"         ║
  ║  EXAMPLE: Investigating a suspicious server                  ║
  ║                                                              ║
  ║  BEGINNER TIP: This is probably your MOST USED filter.      ║
  ║  Start here when analyzing any specific host.               ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: ip.src == 10.0.0.2                                  ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows ONLY traffic ORIGINATING from 10.0.0.2               ║
  ║  Matches the SOURCE IP address field only.                   ║
  ║                                                              ║
  ║  USE CASE: "What is this host SENDING?"                      ║
  ║  EXAMPLE: Check if a compromised host is sending data out   ║
  ║           (data exfiltration detection)                      ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: ip.dst == 172.16.0.1                                ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows ONLY traffic going TO 172.16.0.1                      ║
  ║  Matches the DESTINATION IP address field only.              ║
  ║                                                              ║
  ║  USE CASE: "What traffic is hitting this server?"            ║
  ║  EXAMPLE: Monitor incoming connections to a web server       ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: ip.addr == 192.168.1.0/24                           ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows traffic to/from ANY host in the 192.168.1.0 subnet   ║
  ║  (192.168.1.1 through 192.168.1.254)                        ║
  ║                                                              ║
  ║  USE CASE: "Show all local network traffic"                  ║
  ║  EXAMPLE: Monitor entire LAN segment                         ║
  ║                                                              ║
  ║  /24 = 255.255.255.0 (256 addresses)                        ║
  ║  /16 = 255.255.0.0 (65,536 addresses)                       ║
  ║  /8  = 255.0.0.0 (16+ million addresses)                    ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝
```

---

# 82. Wireshark Display Filters — Combining IP Filters

```
COMBINING IP FILTERS:

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: ip.addr == 192.168.1.1 && ip.addr == 10.0.0.2      ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows traffic BETWEEN these two specific hosts.             ║
  ║  Both IPs must appear in the same packet.                    ║
  ║                                                              ║
  ║  USE CASE: "Show me the conversation between Host A and B"  ║
  ║  EXAMPLE: Analyze communication between a client and server ║
  ║           to debug connection issues or investigate an       ║
  ║           incident.                                          ║
  ║                                                              ║
  ║  OPERATORS:                                                  ║
  ║    &&  = AND (both conditions must be true)                  ║
  ║    ||  = OR (either condition can be true)                   ║
  ║    !   = NOT (negate/exclude)                                ║
  ║                                                              ║
  ║  MORE EXAMPLES:                                              ║
  ║    ip.addr == 192.168.1.1 || ip.addr == 10.0.0.2            ║
  ║      → Packets involving EITHER host                        ║
  ║                                                              ║
  ║    !(ip.addr == 192.168.1.1)                                 ║
  ║      → All packets EXCEPT those involving 192.168.1.1       ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: ip.src == 10.0.0.1 && tcp.dstport == 8080           ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Traffic FROM 10.0.0.1 going TO port 8080                    ║
  ║  Combines source IP filter with destination port filter.     ║
  ║                                                              ║
  ║  USE CASE: "Show requests from this client to a web app"     ║
  ║  EXAMPLE: Debug a specific client connecting to a            ║
  ║           development web server running on port 8080        ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝
```

---

# 83. Wireshark Display Filters — Protocol Filters

```
PROTOCOL FILTERS:

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: tcp                                                 ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows ALL TCP traffic.                                      ║
  ║                                                              ║
  ║  TCP = Transmission Control Protocol (connection-oriented)   ║
  ║  Used for: HTTP, HTTPS, SSH, FTP, SMTP, MySQL...            ║
  ║                                                              ║
  ║  USE CASE: "Show only reliable, connection-based traffic"    ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: udp                                                 ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows ALL UDP traffic.                                      ║
  ║                                                              ║
  ║  UDP = User Datagram Protocol (connectionless)               ║
  ║  Used for: DNS, DHCP, SNMP, VoIP, streaming, gaming         ║
  ║                                                              ║
  ║  USE CASE: "Focus on fast, connectionless protocols"         ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: icmp                                                ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows ALL ICMP traffic.                                     ║
  ║                                                              ║
  ║  ICMP = Internet Control Message Protocol                    ║
  ║  Used for: ping, traceroute, network diagnostics             ║
  ║                                                              ║
  ║  USE CASE: "Detect ping sweeps, ICMP tunneling"             ║
  ║  SECURITY: Large ICMP packets may indicate ICMP tunneling   ║
  ║            (data exfiltration hidden inside ping packets)    ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: arp                                                 ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows ALL ARP traffic.                                      ║
  ║                                                              ║
  ║  ARP = Address Resolution Protocol (maps IP → MAC)          ║
  ║                                                              ║
  ║  USE CASE: "Detect ARP spoofing/poisoning attacks"           ║
  ║  SECURITY: If you see one MAC claiming multiple IPs, or     ║
  ║  multiple MACs claiming the same IP → possible ARP attack!  ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: http                                                ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows ALL HTTP traffic (unencrypted web traffic).           ║
  ║                                                              ║
  ║  USE CASE: "Analyze web requests and responses"              ║
  ║  SECURITY: HTTP is PLAINTEXT — credentials, cookies, and    ║
  ║  data are visible. Should be HTTPS instead!                  ║
  ║                                                              ║
  ║  RELATED FILTERS:                                            ║
  ║    http.request        → HTTP requests only (GET, POST)     ║
  ║    http.response       → HTTP responses only                ║
  ║    http.request.method == "POST"  → POST requests only      ║
  ║    http.host == "example.com"     → Specific website        ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: dns                                                 ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows ALL DNS traffic (domain name lookups).                ║
  ║                                                              ║
  ║  USE CASE: "What domains are being resolved?"                ║
  ║  SECURITY: DNS tunneling (data hidden in DNS queries),       ║
  ║  suspicious domain lookups, DGA (Domain Generation           ║
  ║  Algorithms) used by malware.                                ║
  ║                                                              ║
  ║  RELATED FILTERS:                                            ║
  ║    dns.qry.name == "evil.com"  → DNS queries for evil.com   ║
  ║    dns.flags.response == 1     → DNS responses only         ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝
```

---

# 84. Wireshark Display Filters — Port Filters

```
PORT FILTERS:

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: tcp.port == 443                                     ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows TCP traffic where EITHER source OR destination        ║
  ║  port is 443 (HTTPS).                                        ║
  ║                                                              ║
  ║  USE CASE: "Show all HTTPS/TLS traffic"                      ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: tcp.srcport == 80                                   ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows TCP traffic FROM port 80 (web server responses).      ║
  ║                                                              ║
  ║  USE CASE: "Show responses FROM the web server"              ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: tcp.dstport == 80                                   ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows TCP traffic TO port 80 (web requests).                ║
  ║                                                              ║
  ║  USE CASE: "Show requests going TO the web server"           ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  COMMON PORT NUMBERS REFERENCE:
  ┌──────────┬────────────────────────────────────────────────┐
  │ Port     │ Service                                         │
  ├──────────┼────────────────────────────────────────────────┤
  │ 20-21    │ FTP (File Transfer Protocol)                   │
  │ 22       │ SSH (Secure Shell)                             │
  │ 23       │ Telnet (insecure remote access)                │
  │ 25       │ SMTP (email sending)                           │
  │ 53       │ DNS (Domain Name System)                       │
  │ 67-68    │ DHCP (IP address assignment)                   │
  │ 80       │ HTTP (unencrypted web)                         │
  │ 110      │ POP3 (email receiving)                         │
  │ 143      │ IMAP (email receiving)                         │
  │ 443      │ HTTPS (encrypted web)                          │
  │ 445      │ SMB (Windows file sharing)                     │
  │ 3306     │ MySQL (database)                               │
  │ 3389     │ RDP (Remote Desktop Protocol)                  │
  │ 8080     │ HTTP Proxy / Alt HTTP                          │
  └──────────┴────────────────────────────────────────────────┘
```

---

# 85. Wireshark Display Filters — Advanced Filters

```
ADVANCED WIRESHARK FILTERS:

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: tcp.flags.syn == 1                                  ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows TCP SYN packets (connection initiations).             ║
  ║                                                              ║
  ║  USE CASE: "Detect port scans and new connections"           ║
  ║  SECURITY: A flood of SYN packets = SYN flood attack        ║
  ║  Many SYNs to different ports = port scanning                ║
  ║                                                              ║
  ║  RELATED FLAG FILTERS:                                       ║
  ║    tcp.flags.syn == 1 && tcp.flags.ack == 0  → SYN only     ║
  ║    tcp.flags.syn == 1 && tcp.flags.ack == 1  → SYN-ACK      ║
  ║    tcp.flags.fin == 1                        → FIN packets   ║
  ║    tcp.flags.reset == 1                      → RST packets   ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: eth.addr == 00:11:22:33:44:55                       ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows traffic to/from a specific MAC address.               ║
  ║                                                              ║
  ║  USE CASE: "Track specific device on local network"          ║
  ║  SECURITY: Useful when IP changes but MAC stays the same    ║
  ║  (DHCP environments). Track a rogue device.                 ║
  ║                                                              ║
  ║  RELATED:                                                    ║
  ║    eth.src == 00:11:22:33:44:55  → Source MAC only          ║
  ║    eth.dst == 00:11:22:33:44:55  → Destination MAC only     ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: frame.len == 128                                    ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows packets with EXACTLY 128 bytes total frame length.    ║
  ║                                                              ║
  ║  VARIATIONS:                                                 ║
  ║    frame.len > 1000    → Packets larger than 1000 bytes     ║
  ║    frame.len < 64      → Suspiciously small packets         ║
  ║    frame.len >= 1500   → Near MTU limit (jumbo frames)      ║
  ║                                                              ║
  ║  USE CASE: "Identify unusual packet sizes"                   ║
  ║  SECURITY: Very large packets may indicate tunneling.       ║
  ║  Very small packets may indicate beaconing/C2 keepalives.   ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: vlan.id == 100                                      ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows traffic tagged with VLAN ID 100.                      ║
  ║                                                              ║
  ║  VLAN = Virtual LAN (network segmentation at Layer 2)       ║
  ║                                                              ║
  ║  USE CASE: "Show only traffic from a specific VLAN"          ║
  ║  EXAMPLE: Filter for server VLAN vs. guest VLAN             ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝

  ╔══════════════════════════════════════════════════════════════╗
  ║  FILTER: frame contains "OpenAI"                             ║
  ╠══════════════════════════════════════════════════════════════╣
  ║                                                              ║
  ║  Shows packets containing the literal string "OpenAI"        ║
  ║  anywhere in the packet (header or payload).                 ║
  ║                                                              ║
  ║  USE CASE: "Find specific keywords in traffic"               ║
  ║  SECURITY: Search for company names, passwords, sensitive   ║
  ║  data, or known malware strings in captured traffic.        ║
  ║                                                              ║
  ║  MORE EXAMPLES:                                              ║
  ║    frame contains "password"     → Find plaintext passwords ║
  ║    frame contains "admin"        → Find admin references    ║
  ║    frame contains "SELECT"       → SQL injection attempts   ║
  ║    frame contains "User-Agent"   → HTTP User-Agent strings  ║
  ║                                                              ║
  ║  NOTE: Only works on UNENCRYPTED traffic (HTTP, FTP, etc.)  ║
  ║  HTTPS/TLS traffic is encrypted — you'll see gibberish.     ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝
```

---

# 86. Wireshark Filters — Quick Reference Summary

```
WIRESHARK DISPLAY FILTERS — COMPLETE QUICK REFERENCE:

  ┌────────────────────────────────────────────────────────┬────────────────────┐
  │ Filter                                                 │ What It Shows      │
  ├────────────────────────────────────────────────────────┼────────────────────┤
  │ ip.addr == 192.168.1.1                                │ All traffic to/from│
  │                                                        │ this IP            │
  │ ip.src == 10.0.0.2                                    │ Traffic FROM IP    │
  │ ip.dst == 172.16.0.1                                  │ Traffic TO IP      │
  │ ip.addr == 192.168.1.0/24                             │ Entire subnet      │
  │ ip.addr == 192.168.1.1 && ip.addr == 10.0.0.2        │ Between two hosts  │
  │ ip.src == 10.0.0.1 && tcp.dstport == 8080             │ Src IP to dst port │
  ├────────────────────────────────────────────────────────┼────────────────────┤
  │ tcp                                                    │ All TCP            │
  │ udp                                                    │ All UDP            │
  │ icmp                                                   │ All ICMP (ping)    │
  │ arp                                                    │ All ARP            │
  │ http                                                   │ All HTTP           │
  │ dns                                                    │ All DNS            │
  ├────────────────────────────────────────────────────────┼────────────────────┤
  │ tcp.port == 443                                        │ HTTPS traffic      │
  │ tcp.srcport == 80                                      │ From web server    │
  │ tcp.dstport == 80                                      │ To web server      │
  ├────────────────────────────────────────────────────────┼────────────────────┤
  │ tcp.flags.syn == 1                                     │ SYN packets        │
  │ eth.addr == 00:11:22:33:44:55                          │ Specific MAC       │
  │ frame.len == 128                                       │ Specific pkt size  │
  │ vlan.id == 100                                         │ Specific VLAN      │
  │ frame contains "OpenAI"                                │ String search      │
  └────────────────────────────────────────────────────────┴────────────────────┘

  FILTER OPERATORS:
    ==    Equal to          !=    Not equal
    >     Greater than      <     Less than
    >=    Greater/equal     <=    Less/equal
    &&    AND               ||    OR
    !     NOT               contains  String search
```

---

# PART XVII — SSH, GIT & ESSENTIAL TOOLS

---

# 87. SSH — Secure Shell (Remote Access)

```
SSH — SECURELY CONNECT TO REMOTE MACHINES:

  $ ssh user@192.168.1.100               → Connect to remote host
  $ ssh user@192.168.1.100 -p 2222       → Connect on custom port
  $ ssh root@server.example.com           → Connect as root
  $ ssh -v user@host                      → Verbose (debug connection)

  SSH KEY PAIR AUTHENTICATION (more secure than passwords):
  ──────────────────────────────────────────────────────────────
  $ ssh-keygen -t rsa -b 4096            → Generate RSA key pair
  $ ssh-keygen -t ed25519                 → Generate Ed25519 key (modern)
    → Creates: ~/.ssh/id_rsa (private) + ~/.ssh/id_rsa.pub (public)

  $ ssh-copy-id user@192.168.1.100       → Copy public key to server
    → Now you can login without password!

  $ chmod 600 ~/.ssh/id_rsa              → REQUIRED: Private key permissions
  $ chmod 644 ~/.ssh/id_rsa.pub          → Public key permissions
  $ chmod 700 ~/.ssh/                    → .ssh directory permissions

  SSH HARDENING (/etc/ssh/sshd_config):
  ──────────────────────────────────────────────────────────────
    PermitRootLogin no                     → Disable root SSH login
    PasswordAuthentication no              → Keys only (disable passwords)
    Port 2222                              → Change from default port 22
    MaxAuthTries 3                         → Limit login attempts
    AllowUsers alice bob                   → Only specific users can SSH
    → After changes: $ sudo systemctl restart sshd

  SSH TUNNELING (Port Forwarding):
  ──────────────────────────────────────────────────────────────
  $ ssh -L 8080:localhost:80 user@server
    → Local port 8080 forwards to server's port 80
    → Access server:80 via localhost:8080

  $ ssh -D 9050 user@server
    → SOCKS proxy (route all traffic through server)
```

---

# 88. Git — Version Control Basics

```
GIT — ESSENTIAL VERSION CONTROL:

  $ git init                             → Initialize new repository
  $ git clone https://github.com/repo   → Clone remote repo
  $ git status                           → Check current status
  $ git add file.txt                     → Stage file for commit
  $ git add .                            → Stage all changes
  $ git commit -m "message"              → Commit with message
  $ git push origin main                 → Push to remote
  $ git pull                             → Pull latest changes
  $ git log --oneline -10                → Show last 10 commits
  $ git branch feature                   → Create new branch
  $ git checkout feature                 → Switch to branch
  $ git merge feature                    → Merge branch into current
  $ git diff                             → Show unstaged changes
```

---

# PART XVIII — DISK MANAGEMENT & MOUNTING

---

# 89. Disk Management Commands

```
DISK AND STORAGE MANAGEMENT:

  $ lsblk                               → List all block devices (drives)
  $ lsblk -f                            → Show filesystem types
  $ fdisk -l                             → Detailed partition table
  $ df -h                                → Disk space usage
  $ du -sh /home/*                       → Size of each user's home dir
  $ mount                                → Show all mounted filesystems
  $ sudo mount /dev/sdb1 /mnt/usb        → Mount USB drive
  $ sudo umount /mnt/usb                 → Unmount drive
  $ sudo mkfs.ext4 /dev/sdb1             → Format partition as ext4

  /etc/fstab — Automatic mounting at boot:
    /dev/sda1  /         ext4  defaults  0  1
    /dev/sdb1  /backup   ext4  defaults  0  2
```

---

# PART XIX — SYSTEM HARDENING CHECKLIST

---

# 90. Linux Security Hardening — Complete Checklist

```
LINUX SECURITY HARDENING — FROM ZERO TO SECURE:

  ┌──────────────────────────────────────────────────────────────┐
  │  1. USER SECURITY                                             │
  │     □ Disable root SSH login                                 │
  │     □ Use SSH key authentication                             │
  │     □ Set strong passwords (min 12 chars)                    │
  │     □ Remove unnecessary user accounts                       │
  │     □ Use sudo instead of root                               │
  │     □ Set proper umask (077 for sensitive servers)           │
  │     □ Review /etc/sudoers regularly                          │
  │                                                               │
  │  2. NETWORK SECURITY                                          │
  │     □ Enable firewall (UFW or iptables)                      │
  │     □ Default deny incoming, allow outgoing                  │
  │     □ Close unused ports                                     │
  │     □ Disable unnecessary services                           │
  │     □ Change SSH default port                                │
  │     □ Install fail2ban for brute-force protection            │
  │     □ Use VPN for remote administration                      │
  │                                                               │
  │  3. FILE SYSTEM SECURITY                                      │
  │     □ Set proper file permissions (no 777!)                  │
  │     □ Find and audit SUID/SGID files                         │
  │     □ Monitor /tmp and /var/tmp for suspicious files        │
  │     □ Enable logging (rsyslog + logrotate)                   │
  │     □ Set up log monitoring (tail -f, ELK, Splunk)          │
  │                                                               │
  │  4. SOFTWARE SECURITY                                         │
  │     □ Keep system updated (apt update && apt upgrade)        │
  │     □ Remove unused packages                                 │
  │     □ Enable automatic security updates                      │
  │     □ Install only from trusted repositories                 │
  │     □ Verify package integrity (checksums)                   │
  │                                                               │
  │  5. MONITORING & AUDITING                                     │
  │     □ Check failed logins: grep "Failed" /var/log/auth.log  │
  │     □ Review cron jobs regularly                              │
  │     □ Monitor running processes                               │
  │     □ Check listening ports: ss -tulnp                       │
  │     □ Set up intrusion detection (AIDE, Tripwire)            │
  │     □ Regular backups (test restoration too!)                │
  │     □ Configure SIEM (Wazuh, Splunk, ELK)                   │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘

  QUICK HARDENING COMMANDS:
  ──────────────────────────────────────────────────────────────

  # Update everything
  $ sudo apt update && sudo apt upgrade -y

  # Install essential security tools
  $ sudo apt install ufw fail2ban unattended-upgrades

  # Configure firewall
  $ sudo ufw default deny incoming
  $ sudo ufw default allow outgoing
  $ sudo ufw allow 22
  $ sudo ufw enable

  # Configure fail2ban
  $ sudo systemctl enable fail2ban
  $ sudo systemctl start fail2ban

  # Disable root SSH login
  $ sudo sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config
  $ sudo systemctl restart sshd

  # Find SUID files (potential threats)
  $ find / -perm -4000 -type f 2>/dev/null

  # Check for world-writable files
  $ find / -perm -0002 -type f 2>/dev/null

  # Check who's logged in
  $ w
  $ last -10

  # Check listening ports
  $ ss -tulnp
```

---

# PART XX — LINUX MASTERY REVIEW

---

# 91. Command Quick Reference — The Complete Cheatsheet

```
THE COMPLETE LINUX COMMAND CHEATSHEET:

  NAVIGATION:
  ┌────────────────────┬────────────────────────────────────────┐
  │ pwd                │ Print current directory                │
  │ cd /path           │ Change directory                       │
  │ cd ~               │ Go to home directory                   │
  │ cd -               │ Go to previous directory               │
  │ ls -la             │ List all files (detailed)             │
  │ tree               │ Show directory tree                    │
  └────────────────────┴────────────────────────────────────────┘

  FILE OPERATIONS:
  ┌────────────────────┬────────────────────────────────────────┐
  │ touch file         │ Create empty file                      │
  │ mkdir -p dir/sub   │ Create nested directories             │
  │ cp -r src dst      │ Copy files/directories                │
  │ mv old new         │ Move/rename files                     │
  │ rm -r dir          │ Delete directory recursively          │
  │ ln -s target link  │ Create symbolic link                  │
  └────────────────────┴────────────────────────────────────────┘

  VIEWING FILES:
  ┌────────────────────┬────────────────────────────────────────┐
  │ cat file           │ View entire file                       │
  │ less file          │ Paginated view                        │
  │ head -n 20 file    │ First 20 lines                        │
  │ tail -f file       │ Follow file in real-time              │
  │ grep "pattern" f   │ Search inside files                   │
  │ find / -name "f"   │ Find files on system                  │
  └────────────────────┴────────────────────────────────────────┘

  PERMISSIONS:
  ┌────────────────────┬────────────────────────────────────────┐
  │ chmod 755 file     │ Set permissions (numeric)             │
  │ chmod u+x file     │ Add execute for owner                 │
  │ chown user:grp f   │ Change ownership                     │
  │ umask 077          │ Set default permissions               │
  └────────────────────┴────────────────────────────────────────┘

  USERS & PROCESSES:
  ┌────────────────────┬────────────────────────────────────────┐
  │ whoami             │ Current username                      │
  │ sudo command       │ Run as superuser                      │
  │ ps aux             │ All running processes                 │
  │ kill -9 PID        │ Force kill process                    │
  │ top / htop         │ Process monitor                       │
  │ systemctl status   │ Service status                        │
  └────────────────────┴────────────────────────────────────────┘

  NETWORKING:
  ┌────────────────────┬────────────────────────────────────────┐
  │ ip addr show       │ Show IP addresses                     │
  │ ping host          │ Test connectivity                     │
  │ ss -tulnp          │ Show listening ports                  │
  │ dig domain         │ DNS lookup                            │
  │ curl URL           │ Fetch web content                     │
  │ wget URL           │ Download files                        │
  │ ssh user@host      │ Remote connection                     │
  │ scp file user@host │ Secure file copy                     │
  └────────────────────┴────────────────────────────────────────┘

  SECURITY TOOLS:
  ┌────────────────────┬────────────────────────────────────────┐
  │ tcpdump            │ Capture network packets               │
  │ iptables           │ Kernel firewall                       │
  │ ufw                │ Simple firewall                       │
  │ wireshark          │ GUI packet analyzer                   │
  │ fail2ban           │ Brute-force protection                │
  │ nmap               │ Network scanner                       │
  └────────────────────┴────────────────────────────────────────┘

  TEXT PROCESSING:
  ┌────────────────────┬────────────────────────────────────────┐
  │ awk '{print $1}'   │ Process text columns                  │
  │ sed 's/old/new/g'  │ Find and replace                     │
  │ sort / uniq        │ Sort and deduplicate                  │
  │ cut -d: -f1        │ Extract fields                        │
  │ wc -l file         │ Count lines                           │
  │ tr 'a-z' 'A-Z'    │ Translate characters                  │
  └────────────────────┴────────────────────────────────────────┘

  PACKAGE MANAGEMENT:
  ┌────────────────────┬────────────────────────────────────────┐
  │ apt update         │ Update package list                    │
  │ apt upgrade        │ Install updates                       │
  │ apt install pkg    │ Install package                       │
  │ apt remove pkg     │ Remove package                        │
  │ dpkg -i file.deb   │ Install .deb package                  │
  └────────────────────┴────────────────────────────────────────┘
```

---

# 92. Devil's Advocate — Test Your Knowledge

```
DEVIL'S ADVOCATE — CHALLENGING QUESTIONS:

  Q: "Why not just use Windows? It has a GUI and is easier."
  A: Linux powers 100% of the top 500 supercomputers, 80%+ of
     servers, all of Android, most IoT devices, and is the
     standard in cybersecurity. You MUST know it.

  Q: "Why learn the CLI? GUIs are more intuitive."
  A: The CLI offers precision, speed, automation, and remote
     access. Servers have NO GUI. Security tools are CLI-based.
     You cannot be a cybersecurity professional without CLI skills.

  Q: "rm -rf / can't really delete everything, right?"
  A: It absolutely can. Modern Linux requires --no-preserve-root,
     but variants like rm -rf /* work. NEVER experiment with this.

  Q: "Why use iptables when UFW exists?"
  A: UFW wraps iptables for simplicity. But iptables gives you
     full control over NAT, mangle tables, custom chains, and
     advanced packet manipulation. Learn both.

  Q: "Is Linux more secure than Windows?"
  A: Not inherently. Linux's security comes from its permission
     model, open-source auditing, and fewer malware targets.
     A misconfigured Linux server is just as vulnerable.

  Q: "Why do I need to learn tcpdump when Wireshark has a GUI?"
  A: Servers don't have GUIs. During incident response on a
     remote server, tcpdump is your only option. Capture with
     tcpdump, analyze with Wireshark — they complement each other.

  Q: "Why are SUID files a security risk?"
  A: SUID binaries run with the file OWNER's permissions (often
     root). If an attacker finds a vulnerable SUID binary, they
     can escalate from normal user to root — game over.
```

---

# END OF GUIDE

```
  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │              🐧 LINUX FUNDAMENTALS — MASTERED 🐧              │
  │                                                               │
  │  You have completed the Zero-to-Hero Linux Guide.            │
  │                                                               │
  │  From the kernel to Bash scripting,                          │
  │  from file permissions to firewall rules,                    │
  │  from tcpdump to Wireshark filters —                         │
  │  you now have a comprehensive foundation.                    │
  │                                                               │
  │  NEXT STEPS:                                                  │
  │    1. Practice DAILY on a Linux VM (Kali/Ubuntu)             │
  │    2. Build personal projects and scripts                    │
  │    3. Set up a home lab (VirtualBox + multiple VMs)          │
  │    4. Get certified (CompTIA Linux+, RHCSA, LPIC-1)         │
  │    5. Contribute to open source projects                     │
  │    6. Never stop learning — man pages are your friend        │
  │                                                               │
  │  "In the world of cybersecurity,                              │
  │   Linux is not optional — it is essential."                  │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘
```


---

# PART XXI — DOCKER ON LINUX (Containers)

---

# 93. What Is Docker — Containers Explained

```
DOCKER — LIGHTWEIGHT VIRTUALIZATION:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  WHAT IS DOCKER?                                              │
  │                                                               │
  │  Docker is a platform for running applications in            │
  │  isolated containers. A container packages an application    │
  │  with ALL its dependencies so it runs identically anywhere. │
  │                                                               │
  │  BEGINNER ANALOGY:                                            │
  │    VM   = Entire apartment (full OS, heavy, slow to start)   │
  │    Container = Shipping container (lightweight, fast, portable)│
  │                                                               │
  │  VM vs CONTAINER:                                             │
  │  ┌────────────┬──────────────┬──────────────────────────┐    │
  │  │ Feature    │ VM           │ Container                │    │
  │  ├────────────┼──────────────┼──────────────────────────┤    │
  │  │ Size       │ GBs          │ MBs                      │    │
  │  │ Boot time  │ Minutes      │ Seconds                  │    │
  │  │ OS         │ Full guest OS│ Shares host kernel       │    │
  │  │ Isolation  │ Strong       │ Process-level            │    │
  │  │ Resources  │ Heavy        │ Lightweight              │    │
  │  └────────────┴──────────────┴──────────────────────────┘    │
  │                                                               │
  │  INSTALL:                                                     │
  │    $ sudo apt update                                         │
  │    $ sudo apt install docker.io                              │
  │    $ sudo systemctl enable docker                            │
  │    $ sudo systemctl start docker                             │
  │    $ sudo usermod -aG docker $USER                           │
  │      → Add yourself to docker group (run without sudo)      │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘
```

---

# 94. Docker Commands — Essential Operations

```
DOCKER COMMANDS — COMPLETE REFERENCE:

  IMAGES (Blueprints):
  $ docker images                        → List downloaded images
  $ docker pull ubuntu                   → Download Ubuntu image
  $ docker pull nginx:latest             → Download specific version
  $ docker rmi image_name                → Remove image
  $ docker build -t myapp .              → Build image from Dockerfile

  CONTAINERS (Running instances):
  $ docker ps                            → List running containers
  $ docker ps -a                         → List ALL containers (incl. stopped)
  $ docker run ubuntu                    → Run container from image
  $ docker run -it ubuntu bash           → Run interactive shell
  $ docker run -d -p 80:80 nginx         → Run nginx in background
    → -d = detached (background)
    → -p 80:80 = map host port 80 to container port 80
  $ docker run --name mybox -it ubuntu bash  → Named container
  $ docker stop container_id             → Stop container gracefully
  $ docker start container_id            → Start stopped container
  $ docker restart container_id          → Restart container
  $ docker rm container_id               → Remove stopped container
  $ docker rm -f container_id            → Force remove running container

  EXECUTING INSIDE CONTAINERS:
  $ docker exec -it container_id bash    → Open shell in running container
  $ docker exec container_id ls /var     → Run command in container
  $ docker logs container_id             → View container logs
  $ docker logs -f container_id          → Follow logs in real-time

  NETWORK & VOLUMES:
  $ docker network ls                    → List Docker networks
  $ docker network create mynet          → Create custom network
  $ docker volume ls                     → List volumes
  $ docker volume create mydata          → Create named volume
  $ docker run -v /host/path:/container/path image  → Mount volume

  CLEANUP:
  $ docker system prune                  → Remove unused data
  $ docker system prune -a               → Remove EVERYTHING unused
```

---

# 95. Dockerfile — Building Custom Images

```
DOCKERFILE — DEFINE YOUR OWN IMAGE:

  A Dockerfile is a text file containing instructions to build
  a Docker image automatically.

  EXAMPLE — Simple Python Web App:
  ──────────────────────────────────────────────────────────────
  # Use Python base image
  FROM python:3.11-slim

  # Set working directory
  WORKDIR /app

  # Copy requirements and install dependencies
  COPY requirements.txt .
  RUN pip install -r requirements.txt

  # Copy application code
  COPY . .

  # Expose port
  EXPOSE 5000

  # Run the application
  CMD ["python", "app.py"]
  ──────────────────────────────────────────────────────────────

  BUILD AND RUN:
  $ docker build -t mywebapp .
  $ docker run -d -p 5000:5000 mywebapp

  DOCKER COMPOSE — Multi-container apps:
  ──────────────────────────────────────────────────────────────
  # docker-compose.yml
  version: '3'
  services:
    web:
      build: .
      ports:
        - "80:80"
    db:
      image: mysql:8.0
      environment:
        MYSQL_ROOT_PASSWORD: secret
      volumes:
        - db_data:/var/lib/mysql
  volumes:
    db_data:

  $ docker-compose up -d              → Start all services
  $ docker-compose down               → Stop all services
  $ docker-compose logs               → View all logs
```

---

# PART XXII — HANDS-ON LABS & CHALLENGES

---

# 96. Practice Labs — Test Your Skills

```
HANDS-ON LABS — DO THESE ON A LINUX VM:

  LAB 1: FILE SYSTEM NAVIGATION
  ──────────────────────────────────────────────────────────────
  1. Create directory structure: ~/lab/project/{src,docs,logs}
  2. Create files: README.md, app.py, config.ini
  3. Navigate using only absolute and relative paths
  4. Use ls -la and tree to verify your structure
  5. Move README.md to docs/ and copy config.ini to src/

  LAB 2: PERMISSIONS AUDIT
  ──────────────────────────────────────────────────────────────
  1. Create a file secret.txt with content "My password is 1234"
  2. Set permissions so ONLY your user can read it (chmod 600)
  3. Verify with ls -la
  4. Try accessing as another user — it should fail
  5. Find all SUID files on the system
  6. Find all world-writable files

  LAB 3: PROCESS MANAGEMENT
  ──────────────────────────────────────────────────────────────
  1. Start a long-running command: sleep 3600 &
  2. Find its PID using ps aux | grep sleep
  3. Check its priority with ps -l
  4. Change its priority with renice
  5. Move it to foreground with fg
  6. Suspend it with Ctrl+Z
  7. Resume in background with bg
  8. Kill it with kill PID

  LAB 4: FIREWALL CONFIGURATION
  ──────────────────────────────────────────────────────────────
  1. Install and enable UFW
  2. Set default deny incoming, allow outgoing
  3. Allow SSH (port 22) from your subnet only
  4. Allow HTTP and HTTPS
  5. Verify with ufw status verbose
  6. Test by connecting from another machine

  LAB 5: BASH SCRIPTING
  ──────────────────────────────────────────────────────────────
  1. Write a script that takes a filename as argument
  2. Check if the file exists
  3. If it does, show its size, permissions, and last modified date
  4. If it doesn't, create it and display a success message
  5. Make the script executable and test it

  LAB 6: NETWORK ANALYSIS
  ──────────────────────────────────────────────────────────────
  1. Use tcpdump to capture 50 packets on your interface
  2. Save to a .pcap file
  3. Filter for DNS traffic only
  4. Open the .pcap in Wireshark
  5. Apply display filters to find HTTP traffic
  6. Identify the top 5 destination IPs
```

---

# PART XXIII — INTERVIEW PREPARATION

---

# 97. Linux Interview Questions — Prove Your Mastery

```
TOP 20 LINUX INTERVIEW QUESTIONS:

  Q1:  What is the difference between a process and a thread?
  A:   A process is an independent program execution with its own
       memory space. A thread is a lightweight execution unit within
       a process that shares memory with other threads.

  Q2:  What does chmod 755 mean?
  A:   Owner: rwx (7), Group: r-x (5), Others: r-x (5).
       Owner can read, write, execute. Everyone else can only
       read and execute.

  Q3:  How do you find all files larger than 100MB?
  A:   $ find / -type f -size +100M 2>/dev/null

  Q4:  What is the difference between hard link and soft link?
  A:   Hard link: points to same inode, same data, survives deletion.
       Soft link: points to filename (path), breaks if target deleted.

  Q5:  How do you check which process is using port 80?
  A:   $ ss -tulnp | grep :80
       $ lsof -i :80
       $ netstat -tulnp | grep :80

  Q6:  What is a zombie process?
  A:   A process that has finished execution but its parent hasn't
       collected the exit status yet. Shows as 'Z' in ps output.

  Q7:  Explain the Linux boot process.
  A:   BIOS/UEFI → Bootloader (GRUB) → Kernel → init/systemd →
       Runlevel/Target services → Login prompt

  Q8:  What is the purpose of /etc/fstab?
  A:   Defines filesystems that are automatically mounted at boot.
       Contains device, mount point, filesystem type, and options.

  Q9:  How do you schedule a task to run every day at 3AM?
  A:   $ crontab -e
       0 3 * * * /path/to/script.sh

  Q10: What is the difference between TCP and UDP?
  A:   TCP: Connection-oriented, reliable, ordered delivery.
       UDP: Connectionless, fast, no delivery guarantee.

  Q11: How do you check memory usage?
  A:   $ free -h (total/used/available)
       $ cat /proc/meminfo
       $ top (real-time)

  Q12: What is the difference between su and sudo?
  A:   su: Switch to another user (need target's password).
       sudo: Run single command as root (need YOUR password).

  Q13: How would you block an IP address?
  A:   $ sudo iptables -A INPUT -s 10.0.0.99 -j DROP
       $ sudo ufw deny from 10.0.0.99

  Q14: What does the sticky bit do?
  A:   On a directory, users can only delete their OWN files,
       even if they have write permission on the directory.
       Example: /tmp has sticky bit set.

  Q15: How do you view the last 50 lines of a log file in real-time?
  A:   $ tail -n 50 -f /var/log/syslog

  Q16: What is inode in Linux?
  A:   A data structure that stores metadata about a file (size,
       permissions, timestamps, data block locations) but NOT the
       filename or content.

  Q17: How to check disk space usage?
  A:   $ df -h (filesystem level)
       $ du -sh /path (directory level)

  Q18: What is the difference between /etc/passwd and /etc/shadow?
  A:   /etc/passwd: Readable by all, contains user info (no passwords).
       /etc/shadow: Root-only, contains encrypted password hashes.

  Q19: How do you capture network traffic on a Linux server?
  A:   $ sudo tcpdump -i eth0 -w capture.pcap
       Analyze with: $ tcpdump -r capture.pcap or open in Wireshark.

  Q20: Explain the meaning of rwx permissions.
  A:   r (4): Read — view file contents or list directory.
       w (2): Write — modify file or add/delete in directory.
       x (1): Execute — run file as program or enter directory.
```

---

# PART XXIV — COMPREHENSIVE GLOSSARY

---

# 98. Linux Glossary — Every Term You Need

```
GLOSSARY — ALPHABETICAL LINUX TERMINOLOGY:

  ┌───────────────┬────────────────────────────────────────────────┐
  │ Term          │ Definition                                      │
  ├───────────────┼────────────────────────────────────────────────┤
  │ Alias         │ Shortcut for a longer command                  │
  │ ARP           │ Maps IP addresses to MAC addresses             │
  │ Bash          │ Bourne-Again Shell, default Linux shell        │
  │ Bootloader    │ Software that loads the kernel (GRUB)          │
  │ CLI           │ Command Line Interface (text-based)            │
  │ Container     │ Lightweight isolated environment (Docker)      │
  │ Cron          │ Daemon for scheduled task execution            │
  │ Daemon        │ Background process that runs as a service      │
  │ DHCP          │ Automatically assigns IP addresses             │
  │ Distro        │ Linux distribution (Ubuntu, Kali, CentOS)     │
  │ DNS           │ Translates domain names to IP addresses        │
  │ ext4          │ Default Linux filesystem                       │
  │ Firewall      │ Network security barrier (iptables, UFW)      │
  │ FQDN          │ Fully Qualified Domain Name                    │
  │ GNU           │ GNU's Not Unix — free software project        │
  │ GPL           │ GNU General Public License                     │
  │ GRUB          │ Grand Unified Bootloader                       │
  │ GUI           │ Graphical User Interface (desktop)             │
  │ inode         │ Data structure storing file metadata            │
  │ Kernel        │ Core of the OS, manages hardware               │
  │ LTS           │ Long Term Support (5-year release)             │
  │ MAC address   │ Physical hardware address of NIC               │
  │ Mount         │ Attach filesystem to directory tree            │
  │ NAT           │ Network Address Translation                    │
  │ NIC           │ Network Interface Card                         │
  │ PCAP          │ Packet Capture file format                     │
  │ PID           │ Process ID (unique per running process)        │
  │ Pipe          │ | operator, passes output to next command      │
  │ Root          │ Superuser account (UID 0)                      │
  │ RPM           │ Red Hat Package Manager format                 │
  │ SGID          │ Set Group ID permission bit                    │
  │ Shell         │ Command interpreter (bash, zsh, sh)            │
  │ SIEM          │ Security Information and Event Management      │
  │ SUID          │ Set User ID permission bit                     │
  │ Swap          │ Disk space used as virtual memory              │
  │ Symlink       │ Symbolic/soft link (shortcut to file)          │
  │ Systemd       │ Init system and service manager                │
  │ TCP           │ Transmission Control Protocol (reliable)       │
  │ TTY           │ Terminal device (TeleTYpe)                     │
  │ UDP           │ User Datagram Protocol (fast, unreliable)      │
  │ UID           │ User ID (numeric identifier)                   │
  │ Umask         │ Default permission mask for new files          │
  │ VLAN          │ Virtual Local Area Network                     │
  │ VM            │ Virtual Machine                                │
  │ VPN           │ Virtual Private Network                        │
  └───────────────┴────────────────────────────────────────────────┘
```

---

# 99. What's Next — Your Linux Journey

```
YOUR LEARNING ROADMAP:

  ┌──────────────────────────────────────────────────────────────┐
  │                                                               │
  │  LEVEL 1 — FOUNDATION (You Are Here ✓)                       │
  │    ✅ File system navigation                                 │
  │    ✅ Basic commands (ls, cd, cp, mv, rm)                    │
  │    ✅ File permissions and ownership                         │
  │    ✅ Users and groups                                       │
  │    ✅ Package management                                     │
  │                                                               │
  │  LEVEL 2 — INTERMEDIATE                                       │
  │    ◻ Shell scripting (Bash)                                  │
  │    ◻ Process management                                      │
  │    ◻ Service management (systemctl)                          │
  │    ◻ Cron scheduling                                         │
  │    ◻ Networking commands                                     │
  │                                                               │
  │  LEVEL 3 — ADVANCED                                           │
  │    ◻ Firewall configuration (iptables + UFW)                 │
  │    ◻ tcpdump packet capture                                  │
  │    ◻ Wireshark analysis                                      │
  │    ◻ System hardening                                        │
  │    ◻ Docker containers                                       │
  │                                                               │
  │  LEVEL 4 — EXPERT                                             │
  │    ◻ Kernel compilation                                      │
  │    ◻ SELinux / AppArmor                                      │
  │    ◻ Infrastructure as Code (Ansible, Terraform)             │
  │    ◻ Kubernetes orchestration                                │
  │    ◻ Penetration testing (Kali Linux)                        │
  │    ◻ Digital forensics and incident response                 │
  │                                                               │
  │  RECOMMENDED CERTIFICATIONS:                                  │
  │    → CompTIA Linux+                                          │
  │    → LPIC-1 (Linux Professional Institute)                   │
  │    → RHCSA (Red Hat Certified System Administrator)          │
  │    → CompTIA Security+                                       │
  │    → CEH (Certified Ethical Hacker)                          │
  │                                                               │
  └──────────────────────────────────────────────────────────────┘
```

---

```
  ╔══════════════════════════════════════════════════════════════╗
  ║                                                              ║
  ║               END OF LINUX FUNDAMENTALS GUIDE                ║
  ║                                                              ║
  ║     Document Version: 1.0                                    ║
  ║     Total Parts: XXIV (24)                                   ║
  ║     Total Sections: 99                                       ║
  ║                                                              ║
  ║     "The penguin is mightier than the sword."               ║
  ║                                                              ║
  ╚══════════════════════════════════════════════════════════════╝
```

---
