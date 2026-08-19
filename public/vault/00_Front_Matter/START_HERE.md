# Start Here: Complete Guide to OSCP Security Vault Mastery

---
title: "START HERE - Complete Vault Navigation Guide"
parent: "[[00_Front_Matter]]"
tags:
  - guide
  - getting-started
  - oscp
  - methodology
  - study-guide
created: 2026-01-23
updated: 2026-01-23
---

> **Executive Summary**: This comprehensive guide provides everything you need to effectively use this OSCP Security Vault, including learning methodologies, study strategies, time management techniques, lab setup procedures, and exam preparation frameworks. This is your roadmap to mastering offensive security concepts from foundational principles to advanced exploitation techniques.

---

## Table of Contents

1. [Welcome to Advanced Security Training](#1-welcome-to-advanced-security-training)
2. [Understanding This Vault's Philosophy](#2-understanding-this-vaults-philosophy)
3. [Vault Architecture & Navigation](#3-vault-architecture--navigation)
4. [Learning Methodologies for Offensive Security](#4-learning-methodologies-for-offensive-security)
5. [Study Strategies & Time Management](#5-study-strategies--time-management)
6. [Setting Up Your Learning Environment](#6-setting-up-your-learning-environment)
7. [How to Use This Vault Effectively](#7-how-to-use-this-vault-effectively)
8. [Practice Methodologies & Lab Work](#8-practice-methodologies--lab-work)
9. [Note-Taking Systems for Penetration Testing](#9-note-taking-systems-for-penetration-testing)
10. [OSCP Exam Preparation Framework](#10-oscp-exam-preparation-framework)
11. [Common Pitfalls & How to Avoid Them](#11-common-pitfalls--how-to-avoid-them)
12. [Safety, Ethics & Legal Compliance](#12-safety-ethics--legal-compliance)
13. [Getting Started - Your First Steps](#13-getting-started---your-first-steps)

---

## 1. Welcome to Advanced Security Training

### 1.1 The Purpose of This Vault

This vault represents a **comprehensive, living textbook** for offensive security professionals, specifically designed for:

- **OSCP (Offensive Security Certified Professional) candidates** preparing for certification
- **Junior to Mid-level Penetration Testers** seeking to deepen their technical knowledge
- **Security Engineers** transitioning into offensive security roles
- **System Administrators** wanting to understand attacker methodologies
- **Red Team operators** building foundational knowledge
- **Bug Bounty Hunters** expanding their technical toolkit

### 1.2 What Makes This Vault Different

This is **NOT** a collection of:
- Simple cheat sheets or command lists
- Surface-level "copy-paste" tutorials
- Isolated tool demonstrations without context
- Theoretical concepts without practical application

Instead, this vault provides:

**Deep Architectural Understanding**
- How protocols actually work at the packet level
- Why systems behave the way they do
- The relationship between different security concepts
- Historical context that explains modern vulnerabilities

**Realistic Scenarios**
- Real-world attack chains from reconnaissance to exploitation
- Defensive perspectives (Blue Team) alongside offensive techniques
- Production environment considerations
- Post-exploitation strategies and cleanup

**Practical Implementation**
- Step-by-step walkthroughs with detailed explanations
- Comprehensive code examples with line-by-line analysis
- Lab exercises that simulate real penetration tests
- Troubleshooting guides for common issues

**Professional Context**
- Industry-standard methodologies (PTES, OWASP, MITRE ATT&CK)
- Report writing and documentation techniques
- Client communication strategies
- Legal and ethical frameworks

### 1.3 Who Should Use This Vault

**Ideal Candidates:**
- You have basic Linux/Windows command-line experience
- You understand fundamental networking concepts (IP addresses, ports, protocols)
- You can write simple scripts in at least one language (Bash, Python, PowerShell)
- You're committed to hands-on practice and lab work
- You approach learning with patience and persistence

**Prerequisites Knowledge:**
- Basic understanding of TCP/IP networking
- Familiarity with Linux command line (bash shell)
- Understanding of basic programming concepts
- Ability to set up and use virtual machines
- Basic understanding of web technologies (HTTP, HTML, JavaScript)

**Not Required (But Helpful):**
- Prior penetration testing experience
- Computer science degree
- Professional IT certifications
- Years of system administration experience

### 1.4 Expected Time Investment

**Full Vault Mastery:**
- **Estimated Total Time**: 400-600 hours
- **Recommended Study Period**: 4-8 months at 15-25 hours/week
- **Intensive Track**: 3-4 months at 30-40 hours/week

**Chapter-by-Chapter Estimates:**
- **Foundations (Ch 01)**: 40-50 hours
- **Networking (Ch 02)**: 60-80 hours
- **Linux Security (Ch 03)**: 50-70 hours
- **Bash Scripting (Ch 03b)**: 40-60 hours
- **Windows & AD (Ch 04)**: 60-80 hours
- **Web Security (Ch 05)**: 70-90 hours
- **AD Attacks (Ch 06)**: 60-80 hours
- **Cryptography (Ch 07)**: 30-40 hours
- **Tooling (Ch 08)**: 40-50 hours
- **Reporting (Ch 09)**: 20-30 hours

> [!TIP]
> **Quality over Quantity**: It's better to spend 2 hours truly understanding a concept than 8 hours passively reading without retention. Prioritize hands-on practice.

---

## 2. Understanding This Vault's Philosophy

### 2.1 The "Three-Dimensional Learning" Approach

This vault employs a unique three-dimensional learning methodology:

**Dimension 1: Theoretical Foundation**
- Understanding the "why" behind every concept
- Historical context and evolution of technologies
- Architectural deep-dives into systems
- Protocol specifications and RFCs

**Dimension 2: Practical Application**
- Hands-on tool usage with real examples
- Lab environments and vulnerable machines
- Command syntax and parameter explanations
- Troubleshooting and debugging techniques

**Dimension 3: Adversarial Thinking**
- Red Team perspective (attacker mindset)
- Blue Team perspective (defender awareness)
- Detection and mitigation strategies
- Real-world attack scenarios and chains

### 2.2 The "Pyramid of Penetration Testing Knowledge"

```mermaid
graph TD
    A[Advanced Techniques<br/>AD Attacks, Pivoting, Evasion] --> B[Intermediate Exploitation<br/>Web Vulns, Privilege Escalation]
    B --> C[Core Tooling<br/>Nmap, Burp, Metasploit, Wireshark]
    C --> D[System Fundamentals<br/>Linux, Windows, Networking]
    D --> E[Foundation<br/>Security Mindset, Ethics, Methodology]
    
    style E fill:#90EE90
    style D fill:#87CEEB
    style C fill:#FFD700
    style B fill:#FFA500
    style A fill:#FF6347
```

**Foundation (Where We Start)**
- Security mindset and attacker psychology
- Legal and ethical frameworks
- Lab setup and operational security
- Documentation and reporting standards

**System Fundamentals (Building Blocks)**
- Deep Linux/Windows OS knowledge
- Networking protocols and packet analysis
- Scripting and automation capabilities
- Cryptography and authentication mechanisms

**Core Tooling (The Practitioner's Toolkit)**
- Reconnaissance and enumeration (Nmap, masscan)
- Web application testing (Burp Suite, ffuf)
- Exploitation frameworks (Metasploit, Cobalt Strike)
- Post-exploitation and persistence

**Intermediate Exploitation (Real-World Skills)**
- Web vulnerability chains (SQLi → RCE → Pivot)
- Linux/Windows privilege escalation
- Password cracking and hash attacks
- Basic Active Directory enumeration

**Advanced Techniques (OSCP+ Level)**
- Complex Active Directory attack paths
- Network pivoting and tunneling
- Firewall and IDS evasion
- Custom exploit development basics

### 2.3 The "Interactive Learning Mandate"

**Core Principle**: You cannot learn penetration testing by reading alone.

For every topic in this vault:

**Step 1: Read & Understand (25% of time)**
- Read the conceptual explanation thoroughly
- Research unfamiliar terms in the [[GLOSSARY]]
- Review diagrams and architectural overviews
- Watch any referenced video demonstrations

**Step 2: Reproduce & Experiment (50% of time)**
- Open your terminal/VM and follow along
- Execute every command shown in examples
- Modify parameters and observe changes
- Break things intentionally to understand error messages

**Step 3: Document & Internalize (15% of time)**
- Create your own notes in your own words
- Screenshot interesting findings
- Build a personal command cheatsheet
- Write "why" explanations, not just "what"

**Step 4: Challenge & Extend (10% of time)**
- Complete the chapter checkpoint questions
- Attempt related HackTheBox/TryHackMe machines
- Research additional attack vectors not covered
- Share knowledge with study groups or forums

### 2.4 The "Both Sides of the Coin" Methodology

Every security professional must understand both offensive and defensive perspectives:

| 🔴 **Red Team (Offense)** | 🔵 **Blue Team (Defense)** |
|:-------------------------|:---------------------------|
| How to exploit vulnerabilities | How to detect exploitation attempts |
| Bypassing security controls | Implementing effective controls |
| Maintaining persistence | Identifying and removing persistence |
| Covering tracks in logs | Analyzing logs for anomalies |
| Privilege escalation techniques | Hardening and least privilege |
| Lateral movement strategies | Network segmentation and monitoring |

**Why This Matters:**
- **Better Attacker**: Understanding defenses makes you more effective at bypassing them
- **Career Flexibility**: Many roles require both offensive and defensive knowledge
- **Ethical Grounding**: Appreciating the defender's challenges builds empathy and professionalism
- **Real-World Scenarios**: Modern security teams often perform both red and blue team functions

---

## 3. Vault Architecture & Navigation

### 3.1 Folder Structure Overview

This vault is organized into **12 major sections**, numbered for sequential learning:

```
OSCP_and_Securityprep/
│
├── 00_Front_Matter/              # Start here - guides and references
│   ├── START_HERE.md             # This file - complete vault guide
│   ├── BOOK_OUTLINE.md           # Detailed chapter roadmap
│   ├── VAULT_STYLE_GUIDE.md      # Formatting and contribution standards
│   └── GLOSSARY.md               # Comprehensive security terminology
│
├── 01_Foundations/               # Core concepts and setup (12 chapters)
│   ├── 01_Security_Mindset.md
│   ├── 02_Legal_and_Ethics.md
│   ├── 03_Kali_Linux_Deep_Dive.md
│   └── ... (essential groundwork)
│
├── 02_Networking/                # Protocols, packets, pivoting (16 chapters)
│   ├── 01_Networking_Architecture_Models.md
│   ├── 03_Internet_Protocol_Deep_Dive.md
│   ├── 10_Tunneling_and_Pivoting.md
│   └── ... (OSI to advanced evasion)
│
├── 03_Linux/                     # Linux internals and exploitation (10 chapters)
│   ├── 01_Linux_Kernel_Architecture.md
│   ├── 09_Linux_Privilege_Escalation.md
│   └── ... (kernel to privilege escalation)
│
├── 03b_Bash_Scripting/           # Automation from zero to hero (30 chapters)
│   ├── 01_Intro_Shebang_Permissions.md
│   ├── 15_String_Manipulation.md
│   ├── 30_Final_Project_The_Recon_Suite.md
│   └── ... (basics to full automation suite)
│
├── 04_Windows_AD/                # Windows and Active Directory (10 chapters)
│   ├── 01_Windows_OS_Architecture.md
│   ├── 03_Active_Directory_Structure.md
│   └── ... (architecture to persistence)
│
├── 05_Web_Security/              # Web application hacking (10 chapters)
│   ├── 02_OWASP_Top_10_Modern.md
│   ├── 03_Injection_Attacks_Deep_Dive.md
│   └── ... (reconnaissance to cache poisoning)
│
├── 06_Active_Directory_Attacks/  # Advanced AD exploitation (10 chapters)
│   ├── 02_Kerberos_Attacks_I.md
│   ├── 09_BloodHound_Analysis.md
│   └── ... (credential harvesting to forest recovery)
│
├── 07_Cryptography/              # Crypto theory and practice (10 chapters)
│   ├── 01_Cryptography_Foundations.md
│   ├── 03_Password_Cracking_Methodology.md
│   └── ... (foundations to steganography)
│
├── 08_Tooling_Workflows/         # Tools and frameworks (10 chapters)
│   ├── 01_Advanced_Nmap_Scripting.md
│   ├── 05_Python_for_Pentesters.md
│   └── ... (nmap to cloud tools)
│
├── 09_Reporting_Professional_Skills/ # Professional skills (4 chapters)
│   ├── 01_Executive_Reporting.md
│   ├── 04_Note_Taking_Strategies.md
│   └── ... (reporting to communication)
│
└── 10_Appendix/                  # Reference materials
    ├── 01_Global_Cheatsheets.md
    └── 02_Building_Home_Lab_Detailed.md
```

### 3.2 Chapter Numbering System

Each file uses a two-digit numbering system:
- `01_` through `10_` = Chapter sequence within folder
- `XX_Descriptive_Name.md` = Clear, searchable titles

**Example:**
- `03b_Bash_Scripting/15_String_Manipulation.md`
  - Folder: `03b_Bash_Scripting`
  - Chapter: `15`
  - Topic: `String_Manipulation`

### 3.3 Internal Linking System

This vault uses Obsidian's wiki-style linking:

**Linking to Another Chapter:**
```markdown
See [[05_DNS_Architecture_and_Attacks]] for details on DNS tunneling.
```

**Linking to Specific Section:**
```markdown
Review [[03_Kali_Linux_Deep_Dive#Package Management]] for apt usage.
```

**Linking to Parent Topics:**
```markdown
parent: "[[01_Foundations]]"
```

**Linking to Glossary Terms:**
```markdown
Understanding [[GLOSSARY#Kerberoasting]] is essential for this attack.
```

### 3.4 Tag System

Every chapter includes YAML front matter with tags:

```yaml
---
title: "Full Chapter Title"
parent: "[[Parent_Folder]]"
tags:
  - category (linux, windows, network, web, ad, crypto, tools)
  - difficulty (beginner, intermediate, advanced)
  - type (theory, practical, lab, reference)
  - oscp (exam-relevant topics)
created: YYYY-MM-DD
updated: YYYY-MM-DD
---
```

**Using Tags for Study:**
- Search: `tag:#oscp` - Find all OSCP exam-relevant notes
- Search: `tag:#practical tag:#web` - Find web security labs
- Search: `tag:#advanced tag:#ad` - Find advanced AD topics

### 3.5 Navigation Strategies

**Sequential Learning Path (Recommended for Beginners):**
1. Start at `01_Foundations/01_Security_Mindset.md`
2. Complete each chapter in numerical order
3. Finish all chapters in a folder before moving to the next
4. Use [[BOOK_OUTLINE]] to track progress

**Topic-Specific Learning (Experienced Users):**
1. Identify weak areas (e.g., Active Directory)
2. Jump directly to relevant folder (e.g., `06_Active_Directory_Attacks/`)
3. Review prerequisites mentioned in chapter intro
4. Complete all related chapters in that topic

**Exam-Focused Learning (OSCP Candidates):**
1. Search for `tag:#oscp` to find exam-relevant content
2. Prioritize: Web Security, Privilege Escalation, AD Basics
3. Focus on practical labs and command usage
4. Build comprehensive attack methodology notes

**Reference Mode (Professionals):**
1. Use search functionality (Ctrl/Cmd + O in Obsidian)
2. Bookmark frequently-used commands in `10_Appendix/01_Global_Cheatsheets.md`
3. Create custom index notes for your workflow
4. Utilize graph view to discover related concepts

---

## 4. Learning Methodologies for Offensive Security

### 4.1 The Feynman Technique for Security Concepts

Named after physicist Richard Feynman, this technique is particularly effective for complex security topics:

**Step 1: Choose a Concept**
- Example: "Kerberos Authentication Protocol"

**Step 2: Teach It to a Child (Simple Language)**
- Write an explanation as if teaching a 12-year-old
- Avoid jargon; use analogies and simple terms
- If you can't simplify it, you don't fully understand it

*Example:*
> "Kerberos is like a ticket system at an amusement park. Instead of showing your ID at every ride, you buy tickets once at the entrance. The ticket booth (Key Distribution Center) gives you special tickets (TGTs) that prove you paid. When you want to ride (access a service), you show your ticket, and the ride operator (service) trusts it because it came from the official ticket booth."

**Step 3: Identify Knowledge Gaps**
- Where did you struggle to explain?
- What questions would a beginner ask that you can't answer?
- Which parts required technical jargon?

**Step 4: Review and Simplify**
- Go back to source material for gaps
- Refine your explanation
- Create diagrams or analogies

**Step 5: Test Your Understanding**
- Can you explain it to a non-technical friend?
- Can you answer "why" questions?
- Can you apply it to a real-world scenario?

### 4.2 The "Rubber Duck Debugging" Method

Borrowed from programming, this technique forces you to articulate your thought process:

**How It Works:**
1. Get a rubber duck (or any inanimate object)
2. When stuck on a concept or problem, explain it aloud to the duck
3. Line by line, step by step, verbalize what you're doing and why
4. Often, the act of explaining reveals the solution

**Example Scenario:**
```
You're trying to understand why your SMB relay attack isn't working.

You: "Okay duck, I'm using Responder to capture NTLM hashes..."
You: "Then I'm relaying them with ntlmrelayx.py to target 192.168.1.50..."
You: "Wait... the target has SMB signing enabled! That's why it's failing!"
```

**Application in This Vault:**
- Explain each command in a lab walkthrough to your duck
- Verbalize why an attack works before executing it
- Talk through error messages and troubleshooting steps

### 4.3 Spaced Repetition System (SRS)

**The Forgetting Curve**
Human memory follows an exponential decay curve. Without reinforcement, you will forget approximately:
- 50% of what you learn within 1 hour
- 70% within 24 hours
- 90% within a week

**The Solution: Spaced Repetition**
Reviewing material at increasing intervals stops the decay.
- Review 1: Immediately after learning
- Review 2: 24 hours later
- Review 3: 3 days later
- Review 4: 1 week later
- Review 5: 1 month later

**Implementing SRS for OSCP:**
1.  **Use Anki**: Create a deck specifically for this vault.
2.  **Card Types**:
    *   *Command Syntax*: `nmap -sC -sV -oA output target` -> What does each flag do?
    *   *Concepts*: Explain "Kerberoasting" in one sentence.
    *   *Ports*: What service typically runs on TCP/5985? (WinRM)
3.  **The "2-Minute Rule"**: If you look up a command twice, make an Anki card for it immediately.

### 4.4 Active Recall

**Passive vs. Active Learning**
- *Passive*: Reading this vault, watching videos, highlighting text. (Retention: < 20%)
- *Active*: Quizzing yourself, writing code from memory, teaching concepts. (Retention: > 60%)

**Techniques in This Vault:**
1.  **Checkpoint Challenges**: At the end of every chapter, do not skip the questions. Write answers down *before* checking the solution.
2.  **Blind Reconstruction**: After a lab, delete the VM snapshot. Can you do the exploit again without looking at the guide?
3.  **The "Empty File" Test**: Open a blank text file. Can you write a basic Python port scanner from scratch? If not, you don't know it yet.

---

## 5. Study Strategies & Time Management

### 5.1 The Pomodoro Technique for Hackers

Penetration testing requires intense focus, but mental fatigue leads to mistakes.

**The Cycle:**
- **25 Minutes**: Deep Work (No phone, no email, just terminal)
- **5 Minutes**: Short Break (Stand up, stretch, look away from screen)
- **Repeat 4x**
- **30 Minutes**: Long Break

**Why It Works for OSCP:**
- Prevents "Rabbit Hole" fatigue (getting stuck on one problem for 4 hours)
- Enforces regular mental resets
- Creates a rhythm for tackling large machines

**Modifications for Exams/Labs:**
- During a 24-hour exam, extend intervals to 50/10 or 90/15.
- NEVER skip breaks. A tired brain misses obvious vulnerabilities.

### 5.2 Deep Work Zones

**The Concept:**
Deep Work is the ability to focus without distraction on a cognitively demanding task.

**Rules for Deep Work Sessions:**
1.  **Phone Away**: In another room or "Do Not Disturb".
2.  **Single Monitor (Optional)**: Sometimes, having 3 monitors is a distraction. Focus on the terminal.
3.  **Environment**: Noise-canceling headphones + instrumental music (binaural beats or lo-fi).
4.  **Defined Goal**: "In this session, I will understand Buffer Overflows," not "I will study security."

### 5.3 Managing Burnout

**Symptoms of Burnout:**
- "I hate this."
- Staring at a screen for 10 minutes without typing.
- Forgetting basic commands (`ls`, `cd`).
- Irritability or anxiety about the exam.

**The "Stop-Loss" Strategy:**
If you make **3 simple mistakes** in a row (typos, wrong IP, forgetting a flag), **STOP**.
- Step away from the computer.
- Walk outside.
- Drink water.
- Do not return for at least 30 minutes.
- Pushing through burnout reinforces bad habits and frustration.

### 5.4 Sample Study Schedules

**The "Weekend Warrior" (Full-Time Job)**
*   **Mon-Thu**: 1 hour/night (Anki reviews + 1 Theory Chapter)
*   **Fri**: Rest
*   **Sat**: 6 hours (Deep Dive Lab / Exploitation Practice)
*   **Sun**: 4 hours (Review + Reporting + Planning next week)
*   *Total*: ~14 hours/week

**The "Full Immersion" (Between Jobs/Student)**
*   **09:00 - 11:00**: Theory/Reading (Fresh brain)
*   **11:00 - 11:30**: Break
*   **11:30 - 13:30**: Guided Labs (Following walkthroughs)
*   **13:30 - 14:30**: Lunch/Exercise
*   **14:30 - 17:30**: Blind Practice (HTB/PG machines)
*   **17:30 - 18:00**: Documentation/Review
*   *Total*: ~35 hours/week

---

## 6. Setting Up Your Learning Environment

### 6.1 Hardware Recommendations

You do not need a supercomputer, but virtualization requires resources.

**Minimum Specs:**
- **CPU**: i5/Ryzen 5 (4 cores/8 threads)
- **RAM**: 16 GB (Critical for running multiple VMs)
- **Storage**: 500 GB SSD (VMs are large; HDDs are too slow)

**Recommended Specs:**
- **CPU**: i7/Ryzen 7 (8 cores/16 threads)
- **RAM**: 32 GB or 64 GB
- **Storage**: 1 TB NVMe SSD
- **Monitors**: Dual monitors (One for attack box, one for research/notes)

### 6.2 Virtualization Software

**Type 2 Hypervisors (Runs on top of Windows/macOS/Linux)**
1.  **VMware Workstation Pro / Player**:
    *   *Pros*: Industry standard, very stable, excellent networking stack.
    *   *Cons*: Pro costs money (though often free for students/personal use now).
    *   *Recommendation*: **Preferred choice** for stability.
2.  **VirtualBox**:
    *   *Pros*: Free, open-source.
    *   *Cons*: Networking can be buggy, slower performance than VMware.
    *   *Recommendation*: Good backup, but VMware is smoother for labs.

**Hyper-V (Windows)**:
*   *Warning*: Often conflicts with VMware/VirtualBox. It is generally recommended to **disable** Hyper-V if using VMware.

### 6.3 The Attack Machine: Kali Linux vs. Parrot OS

**Kali Linux**:
- *Pros*: The industry standard. Everyone uses it. Tutorials assume it. OSCP course uses it.
- *Cons*: Can be bloated, runs as root by default (historically).
- *Verdict*: **Use Kali**. Stick to the standard to minimize compatibility issues during learning.

**Parrot OS**:
- *Pros*: Lightweight, beautiful UI, good privacy tools.
- *Verdict*: Great for daily driving, but stick to Kali for this vault to ensure commands match exactly.

### 6.4 The Target Environment (The Lab)

You will need to build a lab. See [[02_Building_Home_Lab_Detailed]] for the full guide, but briefly:

1.  **Windows 10 Target**: For client-side attacks and AD membership.
2.  **Windows Server 2019/2022**: For Active Directory Domain Controller.
3.  **Metasploitable 2/3**: Intentional vulnerable Linux targets.
4.  **Ubuntu Server**: For simulating web servers and Linux pivots.

**Network Isolation**:
> [!WARNING]
> **Vulnerable Machines are Dangerous!**
> Never bridge vulnerable machines (like Windows XP or Metasploitable) directly to the internet or your home Wi-Fi.
> - Use **Host-Only** or **NAT Network** adapters.
> - Ensure your host machine firewall is active.

### 6.5 Snapshot Strategy

**The "Golden Rule" of Labs**:
Always take a snapshot **before** you start attacking.

**Snapshot Workflow:**
1.  Install OS.
2.  Update OS.
3.  Install Tools.
4.  **TAKE SNAPSHOT 1: "Clean Install"**
5.  Configure Vulnerability (e.g., install bad web app).
6.  **TAKE SNAPSHOT 2: "Vulnerable State"**
7.  *Attack the machine.*
8.  *Break the machine.*
9.  **Revert to Snapshot 2** to try again.

---

## 7. How to Use This Vault Effectively

### 7.1 The "Living Document" Concept

This vault is not a static PDF. It is a database of knowledge that should grow with you.

**Customize It:**
- Add your own findings to the notes.
- If a command doesn't work on your system, note the fix.
- Paste screenshots of your successful exploits.

**Maintain It:**
- Keep the `updated` date in the front matter current.
- Refactor notes if you learn a better way to do something.

### 7.2 Linking and Graphing

**Connect the Dots:**
Security is interconnected.
- When studying *SQL Injection* ([[03_Injection_Attacks_Deep_Dive]]), link back to *Database Fundamentals*.
- When studying *Pass-the-Hash* ([[05_Lateral_Movement_Techniques]]), link to *NTLM Authentication* ([[04_Authentication_Protocols_Windows]]).

**Using the Graph View:**
- Open Obsidian's Graph View.
- Look for "Orphaned Notes" (dots with no lines). These are concepts you haven't connected to anything else.
- Connect them. Understanding relationships is key to "pivoting" in a real network.

### 7.3 Code Block Standards

All code blocks in this vault follow a standard format:

**Command Lines**:
```bash
# Comments explain the action
command -flag argument
```

**File Contents**:
```python
# filename.py
import socket

def functionality():
    pass
```

**Output Examples**:
```text
Port 80/tcp open  http
Port 443/tcp open https
```

**Copy-Paste Warning**:
> [!CAUTION]
> **Do not blindly copy-paste commands.**
> Formatting characters (like smart quotes `“` vs standard quotes `"`) can break shells.
> IP addresses in examples (`192.168.1.10`) will almost certainly differ from your lab.
> **ALWAYS** type commands out manually until you are an expert. This builds muscle memory.

---

## 8. Practice Methodologies & Lab Work

### 8.1 The "Try Harder" Mindset

"Try Harder" is the Offensive Security motto. It is often misunderstood as "struggle more."
**Real Meaning**: "Try Differently."

If an exploit fails:
1.  **Don't** just run it again.
2.  **Don't** just guess random flags.
3.  **DO** analyze the output. Why did it fail?
4.  **DO** change one variable at a time.
5.  **DO** research the error message.
6.  **DO** re-read the documentation.

### 8.2 The Iterative Enumeration Loop

Beginners scan once. Pros scan continuously.

**The Loop:**
1.  **Broad Scan**: Find live hosts.
2.  **Service Scan**: Find open ports.
3.  **Targeted Scan**: Interrogate specific services (e.g., HTTP, SMB).
4.  **Analysis**: Identify version numbers, configurations.
5.  **Research**: Look for CVEs, default creds, misconfigs.
6.  **Exploit Attempt**: Try the attack.
7.  **Failure?** -> Go back to Step 3 or 4. Did you miss a UDP port? Did you miss a hidden directory?

### 8.3 Platform Recommendations

**1. HackTheBox (HTB)**
- *Focus*: CTF-style machines, varying realism.
- *Best For*: Learning specific techniques and "thinking outside the box."
- *Track*: "TJ Null's List" (OSCP-like machines).

**2. Proving Grounds (PG) Play/Practice**
- *Focus*: Created by Offensive Security.
- *Best For*: Direct exam preparation. The machines "feel" like the exam.
- *Recommendation*: Prioritize PG Practice in the month before your exam.

**3. TryHackMe (THM)**
- *Focus*: Guided learning paths.
- *Best For*: Foundations and theory. The "Offensive Pentesting" path is excellent.

**4. VulnHub**
- *Focus*: Local VMs you download and run.
- *Best For*: Offline practice and building your own lab.

### 8.4 Building Your Own Checklist

As you practice, build a personal "Enumeration Checklist."

*Example snippet:*
- [ ] Ping sweep
- [ ] Nmap full TCP
- [ ] Nmap top 100 UDP
- [ ] **If HTTP:**
    - [ ] Robots.txt
    - [ ] Nikto scan
    - [ ] Gobuster directory brute-force
    - [ ] Check source code for comments
    - [ ] Check HTTP headers for versions
- [ ] **If SMB:**
    - [ ] Null session allowed?
    - [ ] List shares
    - [ ] Check permissions

This checklist prevents you from forgetting simple steps under pressure.

---

## 9. Note-Taking Systems for Penetration Testing

### 9.1 Why Documentation Wins Exams

You can hack every machine in the exam, but **if your report is bad, you fail.**
You can hack a client's network, but **if you can't explain the risk, you provide no value.**

### 9.2 Tool Selection

**1. Obsidian (Recommended)**
- *Pros*: Markdown based, local files, fast, excellent linking, code highlighting.
- *Cons*: Syncing requires setup.
- *Use For*: Knowledge base (this vault) and daily logs.

**2. CherryTree**
- *Pros*: Classic choice, hierarchical tree, easy to use.
- *Cons*: Proprietary format (xml/ctb), can get slow with images, hard to version control.
- *Use For*: Many OSCP students still love it for exam logging.

**3. Notion/OneNote**
- *Pros*: Great UI, cloud sync.
- *Cons*: **Cloud-based**. Do not put sensitive client data here. Code formatting can be messy.

### 9.3 Structure of an Engagement Note

For every machine/target, create a structured note:

**1. Summary Table**
| IP | Hostname | OS | Difficulty |
|:---|:---|:---|:---|
| 10.10.10.5 | DEVEL | Windows 7 | Easy |

**2. Service Enumeration**
- Copy-paste Nmap output.
- Highlight key ports.

**3. Exploitation Chain**
- Step 1: Found anonymous FTP.
- Step 2: Uploaded aspx reverse shell.
- Step 3: Triggered via web.
- **Proof**: Screenshot of initial shell (`whoami`).

**4. Privilege Escalation**
- Enumeration: Ran `systeminfo`.
- Vulnerability: Kernel exploit MS11-046.
- Exploit: Compiled `40564.c`.
- **Proof**: Screenshot of SYSTEM shell (`whoami`, `ipconfig`, `proof.txt`).

**5. Loot**
- User Hash: `...`
- Root Hash: `...`
- Passwords found: `...`

### 9.4 Evidence Management

**Screenshots**:
- Take them **IMMEDIATELY**. Do not wait until the end.
- Include the command *and* the output in the shot.
- Include your IP (`ip a`) and the target IP in the shot if possible.
- Name files logically: `10.10.10.5_01_nmap.png`, `10.10.10.5_02_web_login.png`.

**Terminal Logs**:
- Use `script` command in Linux to record everything.
```bash
script -a log_10.10.10.5.txt
```
- Or use a terminal multiplexer like `tmux` or `terminator` with logging enabled.

---

## 10. OSCP Exam Preparation Framework

### 10.1 The Exam Format

- **Duration**: 23 hours and 45 minutes for the exam. 24 hours for reporting.
- **Goal**: Achieve 70 points out of 100.
- **Targets** (Subject to change - always check offsec.com):
    - **AD Set**: 40 points (Must compromise Domain Controller).
    - **Standalone Machines**: 3 machines x 20 points each = 60 points.
    - **Bonus Points**: 10 points for completing course exercises + lab report.

### 10.2 Strategy for the 24 Hours

**Phase 1: The Start (0-1 Hour)**
- Read the exam control panel carefully.
- Start Nmap scans on ALL targets immediately.
- While scanning, set up your directory structure and notes.
- Take a deep breath.

**Phase 2: The AD Set (Hours 1-8)**
- The AD set is "all or nothing" usually. Focus here first.
- If you crack AD, you have 40 points. You just need 20-30 more (depending on bonus).
- If you get stuck on AD for > 6 hours without *any* foothold, consider switching to standalone to build confidence.

**Phase 3: Standalone Machines (Hours 8-16)**
- Work on the machine with the most promising scan results.
- Rotate machines if stuck (Stop-Loss rule).

**Phase 4: Buffer/Sleep (Hours 16-20)**
- **SLEEP**. 4 hours of sleep makes you smarter than 4 hours of staring at a screen.

**Phase 5: Cleanup (Hours 20-23.45)**
- Verify all screenshots.
- Rerun exploits to ensure reproducibility.
- Double-check flags.

### 10.3 The Report

- **Don't wait** until the exam ends to write.
- Write the "Walkthrough" section *as you hack*.
- Copy command outputs to the report immediately.
- The 24 hours after the exam should be for formatting and polishing, not writing from memory.

---

## 11. Common Pitfalls & How to Avoid Them

### 11.1 The "Rabbit Hole"

**Definition**: Pursuing a false lead for hours with no progress.
**Solution**: Time-boxing.
- "I will try to exploit this FTP service for 45 minutes."
- "If I haven't succeeded, I will move to the next open port."

### 11.2 "It Works on My Machine"

**Issue**: Exploit code you download usually needs modification.
**Solution**: Read the code.
- Check IP addresses.
- Check ports.
- Check payload types (staged vs non-staged).
- Check architecture (x86 vs x64).

### 11.3 Enumeration Blindness

**Issue**: Missing the obvious because you're looking for the complex.
**Solution**:
- Check the basics first. Default credentials (`admin:admin`) work surprisingly often.
- Read the banner.
- Read the source code of the HTML page.
- Check `robots.txt`.

### 11.4 Tool Dependency

**Issue**: "Metasploit failed, so I can't hack it."
**Solution**: Learn the manual method.
- Use `netcat` instead of Meterpreter.
- Use `curl` instead of Burp Repeater.
- Use python scripts instead of auto-exploit modules.
- **Note**: Metasploit usage is restricted on the OSCP exam (usually allowed on one machine only).

---

## 12. Safety, Ethics & Legal Compliance

### 12.1 The Golden Rule of Authorization

> [!DANGER]
> **Written Permission is Non-Negotiable.**
> You typically need a "Get Out of Jail Free" card (Scope of Work / Rules of Engagement) signed by a C-level executive or asset owner.

**Without permission, it is a crime.**
- Even if you don't damage anything.
- Even if you fix the hole you found.
- Even if "you were just helping."

### 12.2 Scope Management

**In-Scope**:
- IP addresses explicitly listed.
- Domains explicitly listed.

**Out-of-Scope**:
- Third-party hosting (AWS, Azure) unless authorized.
- Personal emails of employees.
- Physical security (unless specified).
- Denial of Service (DoS) attacks (almost always forbidden).

### 12.3 Data Handling

- **PII (Personally Identifiable Information)**: If you find credit cards, SSNs, or patient data:
    1.  **Stop**.
    2.  Take a redacted screenshot (blur the data) as proof.
    3.  **Do not** dump the database.
    4.  Report immediately.
- **Encryption**: Store all client data on encrypted drives (Veracrypt / BitLocker).

---

## 13. Getting Started - Your First Steps

Ready to begin? Here is your immediate checklist:

1.  **Read the Rules**: Review [[VAULT_STYLE_GUIDE]] to understand how to contribute and format notes.
2.  **Setup Lab**: Go to [[03_Virtual_Lab_Setup]] and get your virtualization running.
3.  **Mindset Shift**: Read [[01_Security_Mindset]]. This is the most important chapter.
4.  **First Tool**: Open [[04_Essential_Tools_Overview]] and ensure you can run Nmap.
5.  **Start the Journey**: Proceed to **Chapter 01** in the **01_Foundations** folder.

> "The only way to learn a new programming language is by writing programs in it." — *Dennis Ritchie*
>
> **The only way to learn security is by hacking (ethically).**

**Good luck.**

---
**Jamal-AlDhamsha
**End of Guide

