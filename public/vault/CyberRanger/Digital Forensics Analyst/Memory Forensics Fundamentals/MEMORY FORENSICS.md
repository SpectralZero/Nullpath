Memory forensics is a critical component of incident response, allowing analysts to recover volatile data—such as running processes, active network connections, and encryption keys—that is lost once a system is powered down. Unlike disk forensics, which analyzes static data, memory analysis provides a snapshot of the system's runtime state, often revealing evidence of malware that operates entirely in memory (fileless malware). In this scenario, you will use **Volatility** to analyze a raw memory dump from a compromised Windows machine, reconstructing the attack timeline and recovering artifacts that disk-based analysis would miss.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with Kali and Ubuntu VMs that can be used for receiving SSH connections. Browser-based access is provided via the web service for the GUI and the SSH service for webshell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Ubuntu_Server|192.168.125.97|student|password|

For VPN access steps, see the Rules section.

## **CHALLENGE DESCRIPTION**

This scenario is based on analyzing Windows operating system memory dumps using Volatility. The assessment is based on finding the hidden flags within the memory dumps. You can access the server through the webshell or SSH.

Memory dumps are located under `/home/student/MemLabs/Labs/Lab0`

Remember to read the README.md from each directory that contains the memory dump to get information on the challenge description.

> For the Questions that require more than one flag, concatenate the flags and separate them using commas (,) for example;
> 
> **flag{you_are_good_but1_4m_b3tt3r},flag{you_are_good_but1_4m_b3tt3r}**

## **MEMORY DUMP ANALYSIS**

We will analyze the memory dump file (`challenge.raw`) using **Volatility 2.6**. All labs in this repository are designed for Volatility 2.

### **Phase 1: Profile Identification**

The first step in any memory forensic analysis is determining the **profile**. The profile identifies the Operating System, Service Pack, and hardware architecture (32 or 64 bit) of the capture. Volatility uses this information to locate critical kernel structures (like the KDBG).

Use the **imageinfo** plugin to identify the correct profile:

```
volatility -f Challenge.raw imageinfo
```

**Output Analysis:**

```
Volatility Foundation Volatility Framework 2.6.1
INFO : volatility.debug : Determining profile based on KDBG search...
Suggested Profile(s) : Win7SP1x86_23418, Win7SP0x86, Win7SP1x86_24000, Win7SP1x86
AS Layer1 : IA32PagedMemoryPae (Kernel AS)
...
Number of Processors : 1
Image Type (Service Pack) : 1
Image date and time : 2018-10-23 08:30:51 UTC+0000
```

Volatility suggests several profiles. We will proceed with `Win7SP1x86` as our target profile. While plugins like **kdbgscan** can help if `imageinfo` fails, they are not required for this challenge.

**Watch out for this:** It is common for `imageinfo` to return multiple profiles. Always start with the most specific profile (e.g., one including a Service Pack). If plugins fail or return garbage data, try the next suggested profile.

### **Phase 2: Active Process Reconnaissance**

With the system profile established, the next logical step is to map the execution environment. This allows us to identify what code was actually running at the time of the capture, including active applications, background services, and potentially hidden malware.

We use the **pslist** plugin to view running processes.

```
volatility -f Challenge.raw --profile=Win7SP1x86 pslist
```

> |   |   |   |
> |---|---|---|
> |||**Key:** Do not confuse `pslist` with `psscan`. `pslist` walks the OS's internal linked list of processes. Malware can use Direct Kernel Object Manipulation (DKOM) to unlink itself, becoming invisible to `pslist`. `psscan` finds these hidden processes by scanning memory for process headers, but it may also show terminated processes.|

**Output Analysis:**

```
Offset(V) Name PID PPID Thds Hnds Sess Wow64 Start Exit
---------- -------------------- ------ ------ ------ -------- ------ ------ ------------------------------ ------------------------------
...
0x851a6610 cmd.exe 2096 324 1 22 1 0 2018-10-23 08:30:18 UTC+0000
0x851a5cd8 conhost.exe 2104 380 2 52 1 0 2018-10-23 08:30:18 UTC+0000
0x845a8d20 DumpIt.exe 2412 324 2 38 1 0 2018-10-23 08:30:48 UTC+0000
... 
```

The output reveals several processes of interest:

- **cmd.exe (PID 2096):** The Windows Command Prompt. Investigating this may reveal commands executed by the attacker.
    
- **DumpIt.exe (PID 2412):** The tool used to acquire this memory dump.
    
- **explorer.exe:** The user interface process handling file navigation.
    

### **Phase 3: Command & Console Analysis**

The presence of `cmd.exe` and `conhost.exe` in the process list suggests interactive shell activity. To understand the attacker's intent, we must pivot from simply listing processes to inspecting the command history associated with them.

**1. Command History Scan**

The **cmdscan** plugin searches the memory of `csrss.exe` (XP/Vista) or `conhost.exe` (Win7) for command history buffers.

```
volatility -f Challenge.raw --profile=Win7SP1x86 cmdscan
```

**Output Analysis:**

```
CommandProcess: conhost.exe Pid: 2104
...
Cmd #0 @ 0x2f43c0: C:\Python27\python.exe C:\Users\hello\Desktop\demon.py.txt
```

We see that a Python script located at `C:\Users\hello\Desktop\demon.py.txt` was executed.

> |   |   |
> |---|---|
> ||Reflection Point**:** Why is `cmdscan` often insufficient on its own for reconstructing an attack timeline?|

_Model Answer: cmdscan only reveals the input commands typed by the user. It does not show the output generated by those commands (e.g., file listings, error messages, or script results), which often contain the critical data being stolen or manipulated._

**2. Console Output Retrieval**

To see what the script actually outputted to the screen, we use the **consoles** plugin. Unlike `cmdscan`, which only finds the input commands, `consoles` recovers the entire screen buffer (input and output), allowing us to see exactly what the user saw.

```
volatility -f Challenge.raw --profile=Win7SP1x86 consoles
```

**Output Analysis:**

```
C:\Users\hello>C:\Python27\python.exe C:\Users\hello\Desktop\demon.py.txt
335d366f5d6031767631707f
```

The script wrote a hex-encoded string to stdout: `335d366f5d6031767631707f`. Decoding this hex string directly results in gibberish, suggesting further obfuscation.

### **Phase 4: Artifact Correlation & Decryption**

The decoded string provides the first clue, but it appears incomplete. Recalling the challenge description's hint regarding the "environment," we need to investigate system-level variables that might persist across processes.

We use the **envars** plugin to dump environment variables for running processes. This often reveals configuration paths, user details, or hidden flags.

```
volatility -f Challenge.raw --profile=Win7SP1x86 envars
```

Scanning the output for the `csrss.exe` process reveals a suspicious variable:

```
380 csrss.exe 0x002307f0 Thanos xor and password
```

> |   |   |   |
> |---|---|---|
> |||**Key:** Malware authors often hide ephemeral configuration data (like keys or IPs) in Environment Variables because they are volatile and do not leave a footprint on the hard disk, evading traditional forensic techniques.|

**Data Correlation:**

We now have three pieces of intelligence:

1. **Ciphertext:** `335d366f5d6031767631707f` (from Console output)
    
2. **Algorithm:** XOR (from `envars`)
    
3. **Next Step:** Password (from `envars`)
    

**Decryption Logic:**

We can brute-force the XOR key (since it is likely a single byte, 0-255). Below is a Python snippet to attempt decoding:

```
a = "335d366f5d6031767631707f".decode("hex")


for i in range(0, 255):
b = ""
for j in a:
b = b + chr(ord(j) ^ i)
print b
```

Reviewing the output reveals a readable string: **1_4m_b3tt3r}**. This matches the format of the second half of the flag.

### **Phase 5: Credential Extraction**

The environment variable also mentioned "password." In a Windows environment, NTLM password hashes are a primary target. We can extract these using the **hashdump** plugin.

```
volatility -f Challenge.raw --profile=Win7SP1x86 hashdump
```

**Output Analysis:**

```
hello:1000:aad3b435b51404eeaad3b435b51404ee:101da33f44e92c27835e64322d72e8b7:::
```

Using an online NTLM cracker on the hash `101da33f44e92c27835e64322d72e8b7` yields the cleartext string: **flag{you_are_good_but**.

> |   |   |
> |---|---|
> ||Reflection Point**:** If the `hashdump` plugin fails to retrieve credentials, what other system hives might you need to locate in memory manually?|

_Model Answer: To extract hashes, Volatility needs the virtual addresses of the SYSTEM and SAM registry hives. If `hashdump` fails, you may need to use `hivelist` to manually find the offsets for these hives and pass them as arguments to `hashdump` using `-y` and `-s`._

## **CONCLUSION**

By concatenating the decrypted hash and the XOR-decoded string, we reconstruct the full flag.

**FLAG: flag{you_are_good_but1_4m_b3tt3r}**

This scenario validated the application of the Volatility Framework to reconstruct complex user activity from a Windows memory dump. By correlating artifacts across disparate plugins—using `consoles` to recover command history, `envars` to identify hidden encryption keys, and `hashdump` to retrieve NTLM credentials—you successfully pieced together a fragmented attack timeline.