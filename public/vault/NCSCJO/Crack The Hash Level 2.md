Crack The Hash Level 2

---

## 🧠 Key Concepts

> 💡 **Core Idea:** Advanced hash cracking relies on three pillars — **hash identification**, **wordlist engineering** (custom generation + mutation rules), and **intelligent use of cracking tools** (Hashcat / John the Ripper) to crack hashes that simple dictionary attacks can't touch.
> 

> **Hash Identification with Haiti**
> 
> - CLI tool that instantly identifies hash type, plus gives you the **Hashcat mode** (`m`) and **John format** (`-format=`) codes
> - Install: `gem install haiti-hash`
> - Usage: `haiti <hash>` → outputs candidate types ranked by probability
> - Online alternative: https://suip.biz/?act=hashtag — web-based hash identifier

> **Cracking Modes Overview**
> 
> - **Wordlist (Dictionary)**: tries every word in a file (`a 0`)
> - **Incremental (Brute-force)**: tries all character combinations — powerful but slow for long passwords (`a 3`)
> - **Rule-based**: applies transformations (mutations) to a wordlist — **the most efficient method** because it avoids storing massive files while maximizing keyspace
> - **Hybrid**: combines wordlist + mask in a single pass (`a 6` / `a 7`)

> **Mutation Types**
> 
> - **Border** — append/prepend digits or symbols (`password` → `password123!`)
> - **Freak (Leetspeak)** — replace letters with look-alike symbols (`a→@`, `s→$`, `o→0`)
> - **Case** — toggle upper/lowercase variations (`password` → `PaSsWoRd`)
> - **Order** — reverse the string (`password` → `drowssap`)
> - **Repetition** — repeat the word (`hack` → `hackhackhack`)
> - **Vowels** — omit or capitalise vowels
> - **Strip** — remove characters
> - **Swap** — swap character positions
> - **Duplicate** — double specific characters
> - **Delimiter** — insert delimiters between characters

---

-{ Task~7 Sol. }-

---

## 🔧 Tool Deep-Dives

---

### 🔍 wordlistctl

> **What It Is**
> 
> - A Python script to **search, fetch, install, update, and decompress** wordlists from online repositories
> - Aggregates **6300+ wordlists** from multiple sources (SecLists, weakpass, etc.)
> - Ships with category-based browsing: `passwords`, `usernames`, `fuzzing`, `misc`, etc.

| Command | Description |
| --- | --- |
| `wordlistctl search rockyou` | Search remote archives for "rockyou" |
| `wordlistctl search -l rockyou` | Search **local** archives only |
| `wordlistctl fetch -l rockyou` | Download and install rockyou |
| `wordlistctl fetch -l rockyou -d` | Download **and decompress** (.tar.gz → .txt) |
| `wordlistctl list -g fuzzing` | List all wordlists in the "fuzzing" category |
| `wordlistctl list -g usernames` | List all wordlists in the "usernames" category |
- 💡**How It Works:**
    
     wordlistctl maintains an index of known wordlist URLs. When you `fetch`, it downloads the archive to `/usr/share/wordlists/<category>/`. The `-d` flag decompresses it in-place. When you `search -l`, it checks your local filesystem for installed lists.
    

---

### 🕷 CeWL (Custom Word List Generator)

> **What It Is**
> 
> - A Ruby CLI spider that **crawls a website** and extracts unique words to build a targeted wordlist
> - Ideal for creating wordlists relevant to a specific target (company name, jargon, product names)

| Flag | Description | Example |
| --- | --- | --- |
| `-d N` | Spider depth (link levels to follow) | `cewl -d 2 <https://example.org`> |
| `-w FILE` | Write output to file | `cewl -w words.txt <https://target.com`> |
| `-m N` | Minimum word length | `cewl -m 5 <https://target.com`> |
| `-e` | Extract email addresses too | `cewl -e -w words.txt <https://target.com`> |
| `--lowercase` | Force all words to lowercase | `cewl --lowercase <https://target.com`> |
- 💡**How It Works:**
    
    CeWL sends HTTP requests to the target URL, parses the HTML, extracts visible text, and splits it into individual words. It follows `<a>` links up to the specified depth. De-duplicated words are written to the output file. This is powerful for **web scraping** scenarios where the password is likely derived from content on a specific site.
    

```bash
# Scrape words from a site with depth 2
cewl -d 2 -w $(pwd)/target_words.txt <https://example.org>
```

---

### 🔑 TTPassGen

> **What It Is**
> 
> - A Python CLI tool for **generating wordlists from scratch** using pattern rules
> - Generates permutations/combinations based on character classes and length ranges
> - Can also **combine multiple wordlists** with custom separators

| Command | Description |
| --- | --- |
| `ttpassgen --rule '[?d]{4:4:*}' pin.txt` | All 4-digit PINs (0000–9999) |
| `ttpassgen --rule '[?l]{1:3:*}' abc.txt` | All lowercase combos, length 1–3 |
| `ttpassgen --rule '[?u?l?d]{6:8:*}' out.txt` | Mixed-case alphanumeric, length 6–8 |

> **Combining Wordlists:**
> 

```bash
# Combine pin.txt and abc.txt with a dash separator
ttpassgen --dictlist 'pin.txt,abc.txt' --rule '$0[-]{1}$1' combination.txt
# $0 = word from first dict, $1 = word from second dict
# [-]{1} = literal dash, repeated once
```

- **💡How It Works:**
    
    The `--rule` flag defines a pattern: `[charset]{min:max:*}` where `?d` = digits, `?l` = lowercase, `?u` = uppercase, `?s` = symbols, `?a` = all. The `{min:max:*}` controls length range (`*` = all permutations). For `--dictlist`, `$0` and `$1` reference dictionaries by index. **Warning:** Cartesian products of wordlists grow exponentially (10K × 18K = 182M lines = ~1.6 GB).
    

---

### 🧠 Mentalist (GUI Wordlist Generator)

> **What It Is**
> 
> - A **graphical** wordlist generator that models common human password patterns
> - Uses a **node-chain** pipeline: Base Words → transformations → output
> - Can export a **full wordlist** OR **Hashcat/John rules** (rules are far more storage-efficient)

!Screenshot 2026-03-22 002929.png

> **How the Node Chain Works**
> 
> 1. **Base Words Node** — always first; loads a dictionary file (e.g., `male_names.txt`)
> 2. **Case Node** — applies casing: Capitalize, UPPERCASE, lowercase, Toggle, etc.
> 3. **Substitution Node** — character replacements (e.g., `a→@`, `s→$`, `o→0` for leet/freak mutations)
> 4. **Append Node** — adds strings/numbers to the end (e.g., `0-10000`, special chars)
> 5. **Prepend Node** — adds strings/numbers to the beginning
> 6. Each node **de-duplicates** automatically before passing to the next

> **Practical Example (from this room)**
> 
> - Load `dogs.txt` → Case: toggle one char of two → Substitution: `s→$` → Process → Save
> - Result: `Colossus` → `cOlO$$u$` → matches hash `ed91365105bba79fdab20c376d83d752`

> **Export Options**
> 
> - **Full Wordlist** — writes every generated candidate to a `.txt` file
> - **Hashcat Rules** — exports a `.rule` file usable with `r`
> - **John Rules** — exports rules for `john.conf` / `john-local.conf`

> **Key Limitation:** Mentalist is a **legacy GUI-only** tool (Python 2/3 + Qt). It lacks CLI mode, has no active development, and struggles with very large chain outputs. For serious work, modern alternatives are superior.
> 

> **Modern Alternatives to Mentalist**
> 
> 
> 
> | Tool | Type | Strengths |
> | --- | --- | --- |
> | **Hashcat `maskprocessor`** | CLI | Generates rules from mask patterns; native Hashcat integration |
> | **CUPP** | CLI (interactive) | Profile-based wordlist from target's personal info (name, birthday, pet) |
> | **Crunch** | CLI | Brute-force pattern-based generation with charset/length control |
> | **Pydictor** | CLI | Feature-rich Python dictionary builder with social engineering modes |
> | **bopscrk** | CLI | Smart targeted wordlists with lyrics fetching + leet transforms |
> | **Passpwn** | CLI | JSON-template-based rules with year/season/leet placeholders |
> | **PPG (Personal Pass Generator)** | Web GUI | Online UI builder with 60+ language support and fine-tuning |
> | **cook** | CLI (Go) | Modern wordlist framework for security researchers; actively maintained |
> | **Hashcat rules natively** | CLI | Writing `.rule` files directly is the most powerful and flexible approach |

---

## ⚔️ Hashcat & John the Ripper — Complete CLI Reference

---

### 🟠 Hashcat Attack Modes

| Mode | Flag | Description |
| --- | --- | --- |
| Dictionary | `-a 0` | Test every word in a wordlist |
| Combination | `-a 1` | Combine two wordlists (word1 + word2) |
| Brute-force / Mask | `-a 3` | Try all combinations defined by a mask |
| Hybrid: Wordlist + Mask | `-a 6` | Append mask to each wordlist word |
| Hybrid: Mask + Wordlist | `-a 7` | Prepend mask to each wordlist word |

---

### 🟠 Hashcat — Optimal Command Anatomy

```bash
# Anatomy of a fast Hashcat command
hashcat -m <MODE> -a <ATTACK> <hashfile> <wordlist|mask> -w 4 -O -d 1
#   -m  : hash type (e.g. 0=MD5, 100=SHA1, 1800=sha512crypt, 3200=bcrypt)
#   -a  : attack mode (0=dict, 3=mask, 6=hybrid-append, 7=hybrid-prepend)
#   -w 4: workload profile (4 = Nightmare — max GPU usage, may freeze desktop)
#   -O  : optimized kernels — limits password length to 32 chars but 2-3x faster
#   -d 1: select device #1 (use -d 1,2 for multi-GPU)
```

- **When to DISABLE `-O` (Optimized Kernels):~**
    - When cracking passwords **longer than 32 characters** (e.g., passphrases, full sentences, reversed lyrics)
    - The `O` flag limits max password length to **31 or 32 chars** depending on hash type
    - Example: Advice #5's reversed lyric answer is 55 characters — **must remove `O`**

---

### 🟠 Hashcat — Dictionary Attack with Rules

```bash
# Apply a single rule file to a wordlist
hashcat -m 0 -a 0 hash.txt rockyou.txt -r /usr/share/hashcat/rules/best64.rule -w 4 -O

# Stack multiple rule files (Cartesian product of all rules)
hashcat -m 0 -a 0 hash.txt rockyou.txt -r rule1.rule -r rule2.rule -w 4 -O
# Warning: 3 rules × 3 rules = 9 total combinations per word; large files multiply fast

# Apply ALL built-in rules by concatenating them into one mega-file
cat /usr/share/hashcat/rules/*.rule > all_mega_rules.rule
hashcat -m 0 -a 0 hash.txt wordlist.txt -r all_mega_rules.rule -w 4 -O
# NOTE: Hashcat has no --rules=all flag; you must combine files manually,John have.
```

> **Key Difference vs John:** In John, you can pass `--rules=all` to apply every rule section in `john.conf` at once. Hashcat has **no equivalent** — you must manually concatenate rule files with `cat *.rule > combined.rule`.
> 

---

### 🟠 Hashcat — Inline Rule with `j` / `k`

```bash
# -j applies a rule to the LEFT wordlist word (dict attack or hybrid)
# -k applies a rule to the RIGHT wordlist word
hashcat -m 0 -a 0 hash.txt rockyou.txt -j '$1$!' -w 4 -O
# Appends "1!" to every candidate: password → password1!

hashcat -m 0 -a 0 hash.txt rockyou.txt -j 'c $1 $!' -w 4 -O
# Capitalize + append "1!": password → Password1!
```

---

### 🟠 Hashcat — Mask / Brute-Force Attack

```bash
# Default incremental: tries all ?a masks from length 1 upward
hashcat -m 0 -a 3 hash.txt --increment -w 4 -O -d 1

# Explicit mask: 7 characters, all charsets
hashcat -m 0 -a 3 hash.txt ?a?a?a?a?a?a?a --increment -w 4 -O -d 1
# --increment starts at ?a and grows to ?a?a?a?a?a?a?a

# Custom charset example
hashcat -m 0 -a 3 hash.txt -1 '?l?d' '?1?1?1?1?1?1' -w 4 -O
# -1 defines custom charset 1 = lowercase + digits; then use ?1 in the mask
```

> **Built-in Mask Charsets**
> 
> 
> 
> | Placeholder | Character Set |
> | --- | --- |
> | `?l` | a–z (lowercase) |
> | `?u` | A–Z (uppercase) |
> | `?d` | 0–9 (digits) |
> | `?s` | Special characters |
> | `?a` | All of the above combined |
> | `?b` | 0x00–0xff (full byte range) |

---

### 🟠 Hashcat — Hybrid Attacks

```bash
# -a 6: Wordlist + Mask (APPEND mask to words)
hashcat -m 0 -a 6 hash.txt rockyou.txt '?d?d?d' -w 4 -O
# password → password000...password999

# -a 7: Mask + Wordlist (PREPEND mask to words)
hashcat -m 0 -a 7 hash.txt '?d?d?d' rockyou.txt -w 4 -O
# password → 000password...999password

# Use rules WITH hybrid attacks via -j/-k
hashcat -m 0 -a 6 hash.txt rockyou.txt '?d?d' -j 'c' -w 4 -O
# Capitalize word, then append 2 digits: password → Password00...Password99
```

> **Hybrid Rules Files:** Hashcat includes dedicated rule files for hybrid use cases in `/usr/share/hashcat/rules/hybrid/`. These contain rules specifically designed to combine with mask attacks, e.g., `append_d.rule` for digit-appending patterns.
> 

---

### 🟠 Hashcat — Writing Rule Files

Each line in a `.rule` file is one rule. Multiple functions on the same line are applied sequentially left-to-right.

```
# /usr/share/hashcat/rules/custom.rule
# Common rule syntax examples:

:                   # No-op (test base word as-is)
l                   # Lowercase all
u                   # Uppercase all
c                   # Capitalize first, lowercase rest
C                   # Lowercase first, uppercase rest
t                   # Toggle case of every character
r                   # Reverse the word
d                   # Duplicate the word (fred → fredfred)
$1                  # Append "1"
$!                  # Append "!"
^!                  # Prepend "!"
sa@                 # Substitute all 'a' with '@'
so0                 # Substitute all 'o' with '0'
ss$                 # Substitute all 's' with '$'
$1$2$3$4            # Append "1234"
c $1 $!             # Capitalize + append "1!"
$[0-9]$[0-9]        # (JtR syntax — NOT valid in Hashcat, use maskprocessor instead)
```

> **Generating Rules with maskprocessor:**
> 

```bash
# Generate all 2-digit append rules
maskprocessor '$?d$?d' > append_2digits.rule
# Output: $0$0, $0$1, ..., $9$9 (100 rules)

# Generate prepend-uppercase + append-digit rules
maskprocessor '^?u$?d' > prepend_upper_append_digit.rule
```

---

### 🔵 John the Ripper — Complete CLI Reference

```bash
# Basic dictionary attack
john hash.txt --wordlist=/usr/share/wordlists/rockyou.txt --format=raw-md5

# Dictionary + specific rule section
john hash.txt --wordlist=wordlist.txt --rules=THM01 --format=raw-sha1

# Apply ALL rule sections at once (Hashcat cannot do this natively)
john hash.txt --wordlist=wordlist.txt --rules=all --format=raw-md5

# Incremental (brute-force) mode
john hash.txt --incremental --format=raw-md5

# Show cracked passwords
john --show hash.txt
```

---

### 🔵 John — Creating Custom Rules in `john-local.conf`

John's rules go in `john.conf` or `john-local.conf` (preferred to avoid overwriting on updates).

```
# /usr/share/john/john-local.conf

# Border mutation: append 2 digits (00-99)
[List.Rules:THM01]
$[0-9]$[0-9]

# Border mutation: append 4 digits + 1 special char
[List.Rules:BorderFull]
$[0-9]$[0-9]$[0-9]$[0-9]$[!@#$%^&*]

# Freak mutation (leetspeak)
[List.Rules:Freak]
sa@ so0 ss$ se3 si1

# Case toggle every other character
[List.Rules:ToggleAlt]
T0 T2 T4 T6 T8

# Reverse the word (Order mutation)
[List.Rules:Reverse]
r

# Duplicate the word (Repetition mutation)
[List.Rules:Repeat]
d
```

```bash
# Use your custom rule
john hash.txt --wordlist=10k-most-common.txt --rules=THM01 --format=raw-sha1
```

---

### 🔵 John — Rule Syntax Quick Reference

| Syntax | Effect | Example |
| --- | --- | --- |
| `l` | Lowercase all | `PASS` → `pass` |
| `u` | Uppercase all | `pass` → `PASS` |
| `c` | Capitalize first | `pass` → `Pass` |
| `r` | Reverse word | `pass` → `ssap` |
| `d` | Duplicate word | `pass` → `passpass` |
| `f` | Reflect (mirror) | `pass` → `passssap` |
| `$X` | Append char X | `pass` + `$1` → `pass1` |
| `^X` | Prepend char X | `pass` + `^!` → `!pass` |
| `sXY` | Substitute X→Y | `sa@` : `cat` → `c@t` |
| `TN` | Toggle case at pos N | `T0` : `pass` → `Pass` |
| `[` | Delete first char | `pass` → `ass` |
| `]` | Delete last char | `pass` → `pas` |
| `$[0-9]` | Append any digit (0–9) | `pass` → `pass0`…`pass9` |
| `Az"STR"` | Append string STR | `Az"123"` : `cat` → `cat123` |

> **The Preprocessor:** John's `[0-9]` bracket syntax is a **preprocessor**, not regex. It expands the single rule line into multiple rules (one per value). This is what makes `$[0-9]$[0-9]` generate 100 rules (one for each 2-digit combo). Hashcat does **NOT** support this syntax — use `maskprocessor` to achieve the same result.
> 

---

### ⚖️ Hashcat vs John — Key Differences

| Feature | Hashcat | John the Ripper |
| --- | --- | --- |
| **Engine** | GPU-accelerated (CUDA/OpenCL) | CPU-based (better in VMs) |
| **Apply all rules** | Must `cat *.rule > mega.rule` | `--rules=all` flag |
| **Rule preprocessor `[0-9]`** | ❌ Not supported; use `maskprocessor` | ✅ Native bracket expansion |
| **Inline rules** | `-j` / `-k` flags | Not available |
| **Hybrid attacks** | `-a 6` (append), `-a 7` (prepend) | Not natively supported |
| **Multi-rule stacking** | `-r file1.rule -r file2.rule` (Cartesian) | N/A |
| **Random rule generation** | `--generate-rules=NUM` | N/A |
| **Debug/stdout** | `--stdout` (test rules without hashing) | `--stdout` |
| **Save matched rules** | `--debug-mode=1 --debug-file=matched.rule` | N/A |
| **Max password length** | 256 chars (no `-O`), ~32 chars (with `-O`) | No hard limit |
| **Rule function limit** | 31 functions per line / across multi-rules | No hard limit |
| **Best for** | Fast GPU cracking on host OS | VM environments, flexible rules |

---

## 🛠 Command / Syntax Reference

| Command | Description | Example |
| --- | --- | --- |
| `haiti <hash>` | Identify hash type + tool codes | `haiti 741ebf5166b9...` |
| `wordlistctl search <name>` | Search remote wordlist archives | `wordlistctl search rockyou` |
| `wordlistctl fetch -l <name> -d` | Download + decompress a wordlist | `wordlistctl fetch -l rockyou -d` |
| `cewl -d N -w FILE URL` | Spider a website for words | `cewl -d 2 -w words.txt <https://site.com`> |
| `ttpassgen --rule 'PATTERN' FILE` | Generate wordlist from pattern | `ttpassgen --rule '[?d]{4:4:*}' pin.txt` |
| `hashcat -m M -a A hash wordlist` | GPU hash cracker | `hashcat -m 0 -a 0 h.txt rockyou.txt -w 4 -O` |
| `john --wordlist=WL --rules=R hash` | CPU hash cracker with rules | `john --wordlist=rockyou.txt --rules=all h.txt` |
| `maskprocessor 'MASK'` | Generate rules from mask pattern | `maskprocessor '$?d$?d' > digits.rule` |

---

## ⚡️ Practical Scenarios

### 1. Identify an Unknown Hash

```bash
# Identify hash type
haiti 741ebf5166b9ece4cca88a3868c44871e8370707cf19af3ceaa4a6fba006f224ae03f39153492853
# Output: RIPEMD-320 (HC: N/A | JtR: dynamic_150)
```

### 2. Crack with Border Mutation (Custom Rule)

English male name + appended digits + special char.

```bash
# Create the rule
echo '$[0-9]$[0-9]$[0-9]$[0-9]$[!@#$%^&*]' > /usr/share/john/john-local.conf
# (Wrap in [List.Rules:Border] section header)

# Crack with John
john hash1.txt --wordlist=male_names.txt --rules=Border --format=raw-md5
# Result: Zachariah1234*
```

### 3. Crack with Freak Mutation (Leetspeak Rule)

```bash
# Use Hashcat's built-in leetspeak rule against a Mexican towns wordlist
hashcat -m 0 -a 0 hash3.txt mexico_towns.txt -r /usr/share/hashcat/rules/Incisive-leetspeak.rule -w 4 -O
# Result: Tl@xc@l@ncing0
```

### 4. Crack with Case Mutation (Toggles Rule)

```bash
# Use Hashcat's built-in toggles rule for random case variations
hashcat -m 100 -a 0 hash4.txt own_name.txt -r /usr/share/hashcat/rules/toggles5.rule -w 4 -O
# Result: DavIDgUEtTApAn
```

### 5. Crack Reversed Lyrics (Order Mutation)

```bash
# Fetch lyrics, clean, reverse
sed 's/[[:punct:]]//g' lyrics.txt | tr '[:upper:]' '[:lower:]' | rev > reversed.txt

# Crack (REMOVE -O because password is 55 chars!)
hashcat -m 0 -a 0 hash5.txt reversed.txt -w 4 -d 1
# Result: uoy ot miws ot em rof peed oot ro ediw oot si revir oN
```

### 6. Crack Phone Number with Mask Attack

```bash
# Direct GPU mask attack — no file needed
hashcat -m 0 -a 3 hash6.txt '+1721?d?d?d?d?d?d?d' -w 4 -O
# Result: +17215440375
```

### 7. Crack SHA3-512 with Rockyou (No Mutation)

```bash
# Mode 17600=Keccak-256, 17800=Keccak-256, 18000=Keccak-512 (SHA3-512)
hashcat -m 17600 -a 0 hash7.txt /usr/share/wordlists/rockyou.txt -w 4 -O
# Result: !@#redrose!@#
```

### 8. Crack BLAKE2 with CeWL + Repetition

```bash
# Scrape words from the target site
cewl -d 2 -w base_words.txt http://MACHINE_IP/rtfm.re/en/sponsors/index.html

# Generate repeated words with bash loop
while read word; do echo "$word$word$word$word" >> repeated.txt; done < base_words.txt

# Crack BLAKE2b-512 (mode 600)
hashcat -m 600 -a 0 hash8.txt repeated.txt -w 4 -O
# Result: hackinghackinghackinghacking
```

### 9. Crack SHA512-crypt with Rockyou

```bash
# $6$ prefix = SHA512-crypt = mode 1800
hashcat -m 1800 -a 0 hash9.txt /usr/share/wordlists/rockyou.txt -w 4 -O
# Result: kakashi1
```

---

## 🧩 Edge Cases & Gotchas

> ⚠️ **`-O` Length Limit**: Optimized kernels cap password length at ~32 chars. **Always remove `-O`** for passphrases, reversed lyrics, or any expected long output.
> 

> ⚠️ **Hashcat Rule Preprocessor**: Hashcat does NOT support John's `$[0-9]` bracket syntax in `.rule` files. Use `maskprocessor` to generate equivalent rules.
> 

> ⚠️ **Hashcat Has No `--rules=all`**: Unlike John, Hashcat cannot natively apply all rules at once. Concatenate rule files manually: `cat /usr/share/hashcat/rules/*.rule > mega.rule`.
> 

> ⚠️ **Multi-Rule Explosion**: Stacking `-r` files in Hashcat creates a Cartesian product. Two files of 1000 rules each = 1,000,000 rule combinations per word. Use sparingly.
> 

> ⚠️ **Wordlist Combination File Sizes**: TTPassGen's `--dictlist` does Cartesian products. 10K × 18K words = 182 million lines (~1.6 GB). Plan storage accordingly.
> 

> ⚠️ **SHA-3 vs Keccak**: SHA-3 (FIPS 202) and Keccak are related but have different padding. Hashcat uses separate modes: `17600` (Keccak-256), `17700` (Keccak-384), `17800` (Keccak-256 with salt), `18000` (Keccak-512/SHA3-512). Use Haiti to confirm which one.
> 

> ⚠️ **GPU vs VM**: Hashcat needs GPU access. If you're in a VM without GPU passthrough, use **John the Ripper** instead — it's CPU-optimized and works everywhere.
> 

> ⚠️ **Mentalist Is Legacy**: Mentalist has no CLI mode and limited maintenance. For production wordlist engineering, prefer `maskprocessor` + Hashcat rules or `CUPP`/`Pydictor`/`bopscrk`.
> 

---

## 🔑 Quick-Reference Answer Table

| #   | Hash (truncated) | Type         | Cracked Password                    | Method                              |
| --- | ---------------- | ------------ | ----------------------------------- | ----------------------------------- |
| ID  | `741ebf51...`    | RIPEMD-320   | —                                   | `haiti` identification              |
| ID  | `1aec7a56...`    | Keccak-256   | —                                   | HC: `17800` / JtR: `raw-keccak-256` |
| 1   | `b16f211a...`    | MD5          | `Zachariah1234*`                    | Male names + border rule            |
| 2   | `7463fcb7...`    | MD5          | `Angelita35!`                       | Female names + border rule          |
| 3   | `f4476669...`    | MD5          | `Tl@xc@l@ncing0`                    | Mexico towns + freak/leet rule      |
| 4   | `a3a321e1...`    | SHA1         | `DavIDgUEtTApAn`                    | Own name + toggles rule             |
| 5   | `d5e08577...`    | MD5          | `uoy ot miws ot em rof peed oot...` | Lyrics reversed (no `-O`!)          |
| 6   | `377081d6...`    | MD5          | `+17215440375`                      | Mask attack `+1721?d?d?d?d?d?d?d`   |
| 7   | `ba6e8f9c...`    | SHA3-512     | `!@#redrose!@#`                     | Rockyou, no mutation                |
| 8   | `9f737670...`    | BLAKE2b-512  | `hackinghackinghackinghacking`      | CeWL + repetition loop              |
| 9   | `$6$kI6VJ0...`   | SHA512-crypt | `kakashi1`                          | Rockyou, no mutation                |