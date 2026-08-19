# Vault Style Guide & Authoring Standards

---
title: "Vault Style Guide"
parent: "[[00_Front_Matter]]"
tags:
  - meta
  - style-guide
  - contributing
  - standards
created: 2026-01-23
updated: 2026-01-23
---

> **Executive Summary**: This document defines the strict authoring standards for the OSCP Security Vault. All notes must adhere to these guidelines to ensure consistency, professional quality, and educational value.

---

## 1. Core Philosophy

### 1.1 The "Why" Before the "How"
We are engineers, not script kiddies.
- **Bad**: "Run `nmap -sS target`."
- **Good**: "We use a SYN Scan (`-sS`) because it does not complete the TCP handshake, making it faster and stealthier than a Connect Scan. It sends a SYN packet, waits for SYN-ACK, and sends RST."

### 1.2 Professional Tone
- **Voice**: Authoritative, concise, technical.
- **Avoid**: Slang ("pwned", "l33t"), emojis in main text (unless in specific callouts), conversational filler.
- **Perspective**: Maintain objectivity.

### 1.3 Reproducibility
Every lab walkthrough must be reproducible.
- Specify exact software versions if relevant.
- Provide the exact command syntax.
- Explain expected output variations.

---

## 2. File Organization

### 2.1 Naming Conventions
- **Files**: `XX_Topic_Name_With_Underscores.md`
    - `XX`: Two-digit number matching the chapter order.
    - `Topic`: Capitalized words separated by underscores.
    - *Example*: `05_DNS_Architecture_and_Attacks.md`
- **Folders**: `XX_Category_Name`
    - *Example*: `02_Networking`
- **Images**: `attachments/XX_Topic_Name_image01.png`

### 2.2 Directory Structure
The vault is strictly hierarchical. Do not create "loose" files in the root. Every file belongs to a numbered module.

---

## 3. Metadata (Front Matter)

Every file **must** begin with a YAML block.

```yaml
---
title: "Full Chapter Title (e.g., DNS Architecture & Attacks)"
parent: "[[Parent_Folder_Name]]"
tags:
  - category (network, web, ad, linux, windows)
  - type (theory, attack, tool, lab)
  - oscp (if exam relevant)
created: YYYY-MM-DD
updated: YYYY-MM-DD
---
```

---

## 4. Note Templates

Select the appropriate structure for the content type.

### 4.1 Type A: Concept/Theory Note
*Used for: Networking protocols, Kernel architecture, Cryptography theory.*

```markdown
# [Title]

> **Executive Summary**: Definition of the concept.

## 1. Fundamentals
- What is it?
- History/Origin.
- Why is it important?

## 2. Architecture & Mechanics
- Packet structure / Code flow / Logic.
- **Mermaid Diagram** required here.

## 3. Security Implications
- Why is this dangerous?
- Common vulnerabilities associated with it.

## 4. Analysis
- How to analyze it (Wireshark, Debugger).
```

### 4.2 Type B: Attack/Technique Note
*Used for: SQL Injection, Kerberoasting, Buffer Overflows.*

```markdown
# [Attack Name]

> **Executive Summary**: High-level description of the attack vector.

## 1. Attack Theory
- **Vulnerability**: What specific flaw is exploited?
- **Prerequisites**: What access/conditions are needed?

## 2. The Attack Chain (Step-by-Step)
1. **Recon**: How to find it.
2. **Weaponization**: Creating the payload.
3. **Delivery/Execution**: Running the exploit.
4. **Post-Exploitation**: What do we get?

## 3. Lab Walkthrough
- Target: [Machine Name]
- Tool: [Tool Name]
- **Code Block**: The exact commands.

## 4. Detection & Mitigation (Blue Team)
- **Signatures**: What does it look like in logs?
- **Defense**: How to patch/configure against it.
```

### 4.3 Type C: Tool Note
*Used for: Nmap, Metasploit, Burp Suite.*

```markdown
# [Tool Name]

> **Executive Summary**: What the tool does and when to use it.

## 1. Usage Guide
- Basic Syntax.
- Key Flags Table.

## 2. Common Workflows
- Scenario A: Fast Scan.
- Scenario B: Stealth Scan.

## 3. Advanced Features
- Scripting / Modules.
```

---

## 5. Formatting Standards

### 5.1 Headings
- Use H1 (`#`) for the document title only.
- Use H2 (`##`) for main sections.
- Use H3 (`###`) for subsections.
- **Do not** go deeper than H4 (`####`). If you need H5, refactor the note.

### 5.2 Code Blocks
All code must be in fenced code blocks with language identifiers.

**Bash**:
```bash
# Good: Comment explaining the flags
nmap -sC -sV -p- 192.168.1.10
```

**Python**:
```python
import socket
# Good: clear variable names
target_ip = "192.168.1.10"
```

**Output**:
Use `text` or `console` for command output.
```text
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http
```

### 5.3 Diagrams (Mermaid)
We use Mermaid.js for diagrams. **Every major concept should have a visual.**

**Sequence Diagram (For Protocols):**
```mermaid
sequenceDiagram
    participant A as Attacker
    participant S as Server
    A->>S: SYN
    S->>A: SYN-ACK
    A->>S: ACK
    Note over A,S: TCP Handshake Complete
    A->>S: HTTP GET /
```

**Flowchart (For Logic):**
```mermaid
graph TD
    A[Start] --> B{Is Port Open?}
    B -- Yes --> C[Banner Grab]
    B -- No --> D[Next Port]
```

### 5.4 Callouts
Use callouts to break up text and highlight critical info.

**Note (General Info):**
> [!NOTE]
> This technique works on Windows 10 and 11.

**Tip (Optimization):**
> [!TIP]
> Use `-v` to see progress bars during long scans.

**Warning (Potential Issues):**
> [!WARNING]
> This script may crash the target service.

**Danger (Illegal/Destructive):**
> [!DANGER]
> **NEVER** run this on a production network without authorization. It will cause a Denial of Service.

---

## 6. Linking & Knowledge Graph

### 6.1 Internal Links
- Link liberally to related concepts.
- Use the format: `[[XX_File_Name|Display Text]]`.
- *Example*: "This relies on the [[04_Transport_Layer_Mechanics|TCP 3-way handshake]]."

### 6.2 External Links
- Only link to:
    - Official Documentation (Microsoft, Linux Man Pages).
    - RFCs (IETF).
    - High-quality research (Google Project Zero, SpecterOps).
- Avoid linking to:
    - Random Medium articles (unless verified).
    - Paywalled content.

---

## 7. Quality Assurance Checklist

Before marking a note as "Complete", ask:
1.  [ ] Does it start with an Executive Summary?
2.  [ ] Are all commands copy-pasteable and correct?
3.  [ ] Is there at least one diagram?
4.  [ ] Is the "Blue Team" perspective included?
5.  [ ] Did I spell-check?
6.  [ ] Are all acronyms defined in the [[GLOSSARY]]?

---
*End of Style Guide*
