## **INTRODUCTION**

When ransomware like WannaCry strikes, critical evidence of the attack methodology often resides only in the system's volatile memory, which is lost on shutdown. As modern malware frequently encrypts on-disk artifacts, memory forensics is a vital skill for effective incident response. This scenario provides hands-on practice using the Volatility Framework to dissect a memory image from an infected machine.

Through this analysis, you will practice a standard investigative workflow to reconstruct an attacker's actions from a memory dump. Key activities include:

- Identifying rogue processes created by the ransomware.
- Analyzing loaded DLLs and process handles to understand malware behavior.
- Extracting network artifacts to find command-and-control (C2) indicators.
- Dumping suspicious processes from memory for further analysis.

**Tool(s) Used:** The Volatility Framework

## Lab Access Guidelines

To support the completion of this scenario, you are provided with a VM that has the required samples and tools.

Browser-based access is provided via the SSH service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Analyst|192.168.125.125|silensec|password|

For VPN access steps, see the Rules section.

## **WANNACRY MEMORY FORENSICS**

In this scenario, we will analyze a memory dump of a machine infected by the Wannacry ransomware using Volatility.

### Wannacry

WannaCry (or WannaCrypt, WanaCrypt0r 2.0, Wanna Decryptor) is a ransomware program targeting the Microsoft Windows operating system. On Friday, 12 May 2017, a large cyber-attack in 28 languages was launched, infecting more than 230,000 computers in 150 countries, demanding ransom payments in Bitcoin.

### Use of Designated Analysis Machine:

- Participants are explicitly instructed to conduct all static and dynamic malware analysis exclusively on the provided analysis machine.
    
- Do not attempt to download or execute any malware on personal devices, workstations, or any infrastructure not explicitly designated for this challenge.
    

## **ANALYSIS**

To ensure a thorough and repeatable investigation, the following analysis uses a structured methodology adapted from SANS. This approach helps organize findings and ensures all key areas of the memory image are examined systemically. The primary investigative steps include:

### 1. Identify Rogue Processes

The first step is to establish a baseline of running processes and identify any that are anomalous or unrecognised. We will use `pslist` for visible processes and `psscan` to uncover hidden or terminated processes.

#### Step 1: imageinfo

The `imageinfo` output tells us the suggested profile (The infected Machine) that we pass as the parameter to `--profile=PROFILE` when using other plugins. There may be more than one profile suggestion if profiles are closely related.

```
vol.py -f wcry.raw imageinfo
```

![Volatility imageinfo output showing suggested profiles for the memory dump.](https://cdn.cyberranges.com/public/user/623881c57733a30007168242/6899a423_imageinfo.png)

In this case, we now know that the infected machine was probably running Windows XP.

> |   |   |
> |---|---|
> ||**Key Point:** The `imageinfo` command is the essential first step in any Volatility analysis, as it determines the correct operating system profile needed for all subsequent commands.|

> |   |   |
> |---|---|
> ||**Watch out for this:** Using the wrong profile is the most common cause of errors in Volatility. If subsequent commands fail or return no data, the first step is to double-check that you are using the correct profile identified by `imageinfo`.|

#### Step 2: pslist

To list the processes of a system, we use the `pslist` command. This walks the doubly-linked list pointed to by `PsActiveProcessHead` and shows details for currently running processes.

```
vol.py -f wcry.raw --profile WinXPSP2x86 pslist
```

![Volatility pslist output.](https://cdn.cyberranges.com/public/user/623881c57733a30007168242/92c25aaf_pslist.png)

> |   |   |
> |---|---|
> ||**Easy to Confuse: `pslist` vs. `psscan`**|
> 
> `pslist` is fast and shows active processes by walking the standard OS structures. `psscan` is slower but more thorough; it scans the entire memory image for process objects, which allows it to find hidden or terminated processes that `pslist` would miss.

In this case, PID 1940 initiated PID 740 and both processes look completely strange. We will now run `psscan` to get a more complete view.

#### Step 3: psscan

To enumerate processes using pool tag scanning, we use the `psscan` command. This can find processes that previously terminated or have been hidden by a rootkit.

```
vol.py -f wcry.raw --profile WinXPSP2x86 psscan
```

![Volatility psscan output.](https://cdn.cyberranges.com/public/user/623881c57733a30007168242/2a27d7be_psscan.png)

In our case we can see terminated processes **taskdl.exe**, **taskse.exe** along with parent process PID 1940.

> |   |   |
> |---|---|
> ||**Reflection Point:** Now that `tasksche.exe` and `@WanaDecryptor@.exe` have been identified as suspicious, how would your investigative priorities change if `psscan` had also revealed a legitimate-looking process, like `svchost.exe`, with an unusual parent process?|

_Model Answer: A legitimate process with an unusual parent is a strong indicator of process injection or masquerading. I would prioritize examining its DLLs, network connections, and memory space for injected code using plugins like `malfind`._

Now that we have identified suspicious processes, the next logical step is to examine their loaded DLLs to better understand their capabilities and origin.

### 2. Analyze Process DLLs and Handles

Once suspicious processes are identified, we analyze their loaded modules (DLLs) and handles to understand their functionality and interactions with the system.

#### Step 4: dlllist

To display a process’s loaded DLLs, we use the `dlllist` command. This can give a clear understanding of malicious processes if they are run from uncommon folders and can reveal their capabilities (e.g., networking, encryption).

```
vol.py -f wcry.raw --profile WinXPSP2x86 dlllist -p 740
```

![Volatility dlllist output for PID 740.](https://cdn.cyberranges.com/public/user/623881c57733a30007168242/089e2dc0_dll740.png)

The process @WanaDecryptor@ with PID 740 is running from an unusual path. Based on its loaded DLLs, it can perform socket creation (Ws2_32.dll), high-level network communications (WININET.DLL), querying registry (ADVAPI32.DLL), encryption (SECURE32.DLL) and interacting with browsers (URLMON.DLL).

The loaded DLLs suggest network and encryption capabilities. To investigate further, we will inspect the process handles to see what specific resources, such as files, registry keys, or mutexes, the malware was interacting with.

#### Step 5: handles

To display the open handles in a process, use the `handles` command. This applies to files, registry keys, mutexes, and other system objects.

```
vol.py -f wcry.raw --profile WinXPSP2x86 handles -p 1940 -t mutant
```

![Volatility handles output for PID 1940, filtered for mutant (mutex) objects.](https://cdn.cyberranges.com/public/user/623881c57733a30007168242/67ec6a11_pid1940.png)

Looking at the handles of PID 1940, it has created a mutex named ''MsWinZonesCacheCounterMutexA''.

> |   |   |
> |---|---|
> ||**Key Point:** Mutexes like `MsWinZonesCacheCounterMutexA` are valuable Indicators of Compromise (IOCs). Malware often creates them to prevent multiple instances from running, making their presence a strong signal of a specific infection.|

#### Step 6: printkey

To display the contents of a registry key, we use the `printkey` command. This is useful for checking common persistence locations.

```
vol.py -f wcry.raw --profile WinXPSP3x86 printkey -K "Microsoft\Windows\CurrentVersion\Run"
```

![Volatility printkey output.](https://cdn.cyberranges.com/public/user/623881c57733a30007168242/d9733573_Printkey.png)

No persistent mechanism has been found in this common location. While no obvious persistence mechanisms were found here, process memory can also reveal network activity. We will now search for network artifacts to identify any C2 communications.

### 3. Review Network Artifacts

This step focuses on finding evidence of network connections the malware may have made for C2, data exfiltration, or lateral movement.

#### Step 7: connscan & ethscan

The `connscan` plugin can find terminated connections. For a deeper analysis, the `ethscan` plugin can carve raw network packets from the memory dump, which can then be analyzed with tools like Wireshark or tshark.

> |   |   |
> |---|---|
> ||**Watch out for this:** Plugins that scan the entire memory image, like `ethscan` or `psscan`, can take a significant amount of time to complete on large memory dumps. Be patient and allow the command to finish running.|

```
mkdir pcaps
vol.py --plugins=plugins/ -f wcry.raw --profile WinXPSP2x86 ethscan -C out.pcap -D pcaps/
tshark -T fields -e ip.src -r pcaps/out.pcap | sort -u | tee allips.txt
```

![Using tshark to extract and list unique source IP addresses from the carved pcap file.](https://cdn.cyberranges.com/public/user/623881c57733a30007168242/72f53719_ipsb.png)

The extracted pcap can be opened in Wireshark/Tshark to see any killswitch-related domain name and other network connections. Unfortunately, there was no killswitch found in this pcap extracted from memory except for a few unknown remote IPs.

> |   |   |
> |---|---|
> ||**Reflection Point:** The `ethscan` plugin found network traffic but no connection to the known WannaCry killswitch domain. What are some possible reasons for this, and what does it imply about this specific infection?|

_Model Answer: This could mean several things: the memory dump was taken after the killswitch was activated globally, the malware variant was patched to remove the killswitch check, or the infected machine's network configuration (e.g., firewall, proxy) prevented the DNS lookup. It implies the infection would have proceeded regardless of the killswitch status._

### 4. Dump Suspicious Processes and Drivers

To perform deeper analysis, we can extract suspicious artifacts directly from memory. This includes executable files dropped by the malware and the memory space of the malicious processes themselves.

#### Step 8: filescan & dumpfiles

To find `FILE_OBJECT`s in physical memory, use the `filescan` command. Once a file of interest is located, its contents can be extracted using `dumpfiles` with its physical offset.

```
vol.py -f wcry.raw --profile WinXPSP2x86 filescan | grep ivecuqmanpnirkt615
mkdir dumpfiles
vol.py -f wcry.raw --profile WinXPSP2x86 dumpfiles -Q 0x0000000001f871a0 -D dumpfiles/
```

![Using dumpfiles to extract a file from memory using its physical offset.](https://cdn.cyberranges.com/public/user/623881c57733a30007168242/86405655_dumpfiles.png)

> |   |   |
> |---|---|
> ||**Key Point:** The ability to carve files directly from a memory dump using `filescan` and `dumpfiles` is crucial for recovering malware components or evidence that may have been deleted from the disk or only ever existed in memory.|

#### Step 9: memdump

It's always recommended to dump the memory address space of suspicious processes to check for interesting strings, configuration data, or injected code.

```
mkdir memdumps
vol.py -f wcry.raw --profile WinXPSP2x86 memdump -p1940,740 -D memdumps/
strings memdumps/740.dmp | head -n 100
```

![Strings output from the process memory dump of PID 740, showing TOR .onion domains.](https://cdn.cyberranges.com/public/user/623881c57733a30007168242/159a4afb_btccconion.png)

Looking at the strings of @WanaDecryptor@ (PID 740) process dump, it was found that the malware uses TOR hidden services for command and control. The onion domains and Bitcoin address are valuable IOCs.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is finding artifacts like C2 domains and cryptocurrency wallet addresses directly in a process memory dump more definitive than finding them in a file on disk?|

_Model Answer: Artifacts in a process memory dump confirm that the malware actively loaded and was using that data at the time of the memory capture. Data on disk could be part of a dormant file, a log, or a misidentified artifact. Finding it in active memory provides direct evidence of its operational use by the malicious process._

### 5. Create an Incident Timeline

To reconstruct the sequence of events, we consolidate data from multiple memory-resident artifacts into a chronological timeline.

#### Step 10: Timeline Analysis

Volatility supports various plugins like `timeliner`, `mftparser`, and `shellbags` to create a timeline of activity in a bodyfile format, which can be further analyzed with the `mactime` utility.

```
vol.py -f wcry.raw --profile WinXPSP2x86 timeliner --output-file=timeline.txt --output=body
cat timeline.txt >> largetimeliner.txt
mactime -b largetimeliner.txt -d -z UTC+0530 | egrep -i '(tasksche|@WanaDecryptor@|taskdl|tasksw)'
```

![mactime output showing a chronological timeline of events related to the WannaCry processes.](https://cdn.cyberranges.com/public/user/623881c57733a30007168242/79ed9c74_timeliness.png)

The above screenshot is a snippet of timeline activity and it's evident how taskdl.exe and taskse.exe were used in the infection process.

## **CONCLUSION**

Following a structured analysis of the WannaCry-infected memory dump, we successfully reconstructed key phases of the ransomware attack. The investigation began by identifying the suspicious processes **tasksche.exe** and **@WanaDecryptor@.exe**. By examining their DLLs, handles, and memory contents, we uncovered their malicious capabilities, including the use of a mutex for singularity and TOR for C2 communications.

Key artifacts, including dropped files and process memory dumps, were successfully extracted for further analysis. Finally, a timeline of events was constructed, showing the sequence of process execution. This scenario demonstrates how memory forensics with Volatility can be used to uncover critical indicators of compromise and reconstruct attacker activity, even when disk-based evidence is unavailable or encrypted.