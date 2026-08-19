## **INTRODUCTION**

Investigating program execution is a critical skill in digital forensics and incident response. A clear understanding of which programs ran on a system is essential for identifying unauthorized activity and determining the scope of a compromise. This guide focuses on using Velociraptor, a powerful endpoint analysis tool, to trace program execution. You will learn to apply the Velociraptor Query Language (VQL) to extract and analyze data from key Windows artifacts, including Prefetch files, the Registry, command history, and Event Logs. Mastering these techniques will enable you to efficiently reconstruct event timelines and identify indicators of compromise in an investigation.

## Lab Access Guidelines

To support the completion of this scenario, you are provided with a Windows Machine and a Velociraptor instance.

Browser-based access is provided via the web service for GUI and SSH service for web shell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Windows- Workstation|192.168.125.100|admin|p_assword7|
|Velociraptor|192.168.125.121|admin|password|

For VPN access steps see the Rules section.

### Prefetch File Analysis For Program Execution with Velociraptor

Windows creates Prefetch files to speed up application loading, but for a forensic investigator, these files are a goldmine. They provide a reliable record of which programs were executed, how many times, and when they were last run, making them a primary source for establishing a timeline of activity. Stored with a *.pf extension in the **C:\Windows\Prefetch\** directory, these files are a critical aspect of Velociraptor's forensic capabilities.

Velociraptor provides specific artifacts designed for the forensic analysis of Prefetch files:

**Windows.Forensics.Prefetch**

Windows stores prefetch files to make running executables faster. These files keep records of past executable runs. On Windows 10, we can check the last 8 times an executable was run and its creation time (up to 9 potential runs).

> |   |   |
> |---|---|
> ||**Key Point: Timeline Bookends**|
> 
> Prefetch files store the file creation time (often the first execution) and up to eight subsequent last-run times. These timestamps are crucial for "bookending" an incident timeline, helping you establish the earliest and latest known times a suspicious program was active.

For this artifact, you can use different parameters:

- Use "dateAfter" to search for prefetch evidence after a specific date.
    
- Use "dateBefore" to search for prefetch evidence before a certain date.
    
- Use "binaryRegex" to filter by the binary name (e.g., evil.exe).
    
- Use "hashRegex" to filter by prefetch hash.
    

The screenshot below indicates the values extracted from prefetch files by the Windows.forensics.prefetch artifact.

![](https://cdn.cyberranges.com/public/user/65574dc4f564d9001b46bad5/84c1bd14_windows-forensics-prefetch.png)

As shown above, the event shows a chrome_updater.exe prefetch event that shows the creation time of the file and the last run time which is crucial when conducting an incident response that involves the execution of malware.

**Windows.Attack.Prefetch**

This artifact is used to extract the prefetch file, mod time, and modified time. The screenshot below shows the results generated from the following artifact.

![](https://cdn.cyberranges.com/public/user/65574dc4f564d9001b46bad5/f2e744e8_windows-attack-prefetch.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Beyond simple execution, how might an attacker try to manipulate or abuse the Prefetch mechanism to mislead an investigator?|

_Model Answer: An attacker could perform "timestamping" by executing legitimate system tools immediately after running their malware. This could push evidence of their malicious executable out of the "last 8" run times stored in the Prefetch file, making a cursory examination seem normal._

Having examined Prefetch files for evidence of GUI-based program execution, we now turn to another critical source of information: the command line, which can reveal an attacker's direct interactions with the system.

### Hunting Program Execution in Command History

Command history provides a literal transcript of an operator's actions. Analyzing PowerShell history is especially important, as PowerShell is a powerful administration tool frequently abused by attackers for post-exploitation activities, including lateral movement and persistence. Velociraptor's artifact-centric design simplifies the process of collecting and analyzing this data.

**Windows.System.Powershell.PSReadline**:

> |   |   |
> |---|---|
> ||**Watch out for this: Volatile Evidence**|
> 
> PowerShell command history is valuable but can be easily cleared by an attacker using commands like `Clear-History` or by simply deleting the history file. Always treat command history as a potentially incomplete record and corroborate findings with other artifacts.

This artifact is designed to retrieve PowerShell command execution by searching and extracting lines from the PSReadline history file. The screenshot below shows the results of using the Windows.system.powershell.psreadline artifact.

![](https://cdn.cyberranges.com/public/user/65574dc4f564d9001b46bad5/83b33ab0_powershell-command-execution.png)

As shown above, the screenshot will display different formats of time generated when the event occurred the command that was executed, and lastly the path of the history file where the logs were fetched.

These variables are important as they provide an incident responder with the required IOCs when looking for evidence of program execution.

> |   |   |
> |---|---|
> ||**Reflection Point:** If you find a suspicious command in PSReadline history, what other artifacts would you immediately check to corroborate the finding and understand its impact?|

_Model Answer: I would immediately check Event Logs (specifically ID 4688 for process creation) to see if the command actually executed and what its parent process was. I would also check Prefetch files for the executable mentioned in the command and the file system for any files that might have been created or modified by the command._

While command history gives us insight into interactive sessions, many program executions are tracked by the operating system automatically. Next, we will explore the Windows Registry, a rich database of system and application activity.

### Windows Registry Analysis for Program Execution

The Windows Registry is a centralized database that tracks application usage, system configuration, and user activity. For forensics, it contains multiple keys that serve as independent records of program execution, often retaining data even if other logs are cleared, making it invaluable for corroborating evidence. Velociraptor utilizes artifacts to streamline the collection and analysis of data from these keys.

> |   |   |
> |---|---|
> ||**Easy to Confuse: UserAssist vs. AmCache**|
> 
> While both artifacts pull from the Registry, they serve different purposes. **UserAssist** primarily tracks interactive program executions from the GUI (e.g., a user double-clicking an icon). **AmCache** is more comprehensive, tracking applications that have been executed as part of program installations and general system use, providing a broader view of what software exists and has run on the system.

#### Key Registry Artifacts for Program Execution

**Windows.Registry.UserAssist**  
  
Windows keeps a record of program executions in the registry (UserAssist keys), including the number of times and the last time they were executed. These are mostly applications that make use of Windows graphical user interface (GUI). This artifact enables analysts to extract this data, providing insights into the applications used by different users.

> |   |   |
> |---|---|
> ||**Key Point: ROT13 Encoding**|
> 
> The program names and paths within the UserAssist keys are not stored in plain text; they are obfuscated using the simple ROT13 cipher. Velociraptor's artifact automatically handles the decoding, but it's crucial to be aware of this encoding if you ever analyze the raw registry data manually.

The artifact displays the following results when used to collect various important Indicators of Compromise (IOCs) from the UserAssist registry key.

![](https://cdn.cyberranges.com/public/user/65574dc4f564d9001b46bad5/da0be536_windows-userassist.png)

**Key Features of UserAssist Keys in Investigations**:

- **Execution Count and Timestamps**: UserAssist keys maintain a record of how many times an application has been launched, along with the last execution time, providing a timeline of user activity.
    
- **User-Specific Insights**: These keys are user-specific, making it possible to differentiate activities among different user accounts on a single machine.
    
- **GUI Interaction Tracking**: Since these keys track programs executed via the GUI, they can be especially useful in understanding user behavior in a Windows environment.
    

**Windows.Registry.AppCompatCache**

Also known as the ShimCache, this registry key lists information about executables that have been run on the system, which can be critical in identifying recently executed programs, especially in cases where other execution logs have been cleared or tampered with.

The following screenshot shows the results of using the artifact above

![](https://cdn.cyberranges.com/public/user/65574dc4f564d9001b46bad5/6b675c48_user-assist.png)

As shown above, the artifact extracts crucial information about the path of the executed application, the registry key associated with the event, and the time of modification which is similar to the creation time of the event.

**Windows.Registry.AmCache/InventoryApplicationFile**

The AmCache registry key holds detailed information about executed applications, including file paths and timestamps. It's a relatively newer addition to the Windows Registry but has quickly become a focal point in forensic investigations due to the wealth of data it offers.

> |   |   |
> |---|---|
> ||**Key Point: Hash-Based IOCs**|
> 
> A major advantage of AmCache is that it stores the SHA1 hash of the executed program. This allows you to hunt for specific malicious files across your entire fleet, even if the attacker renames the file (`evil.exe` to `svchost.exe`).

Each of these artifacts can be fine-tuned using various parameters in Velociraptor, such as specifying user profiles, time frames, or particular registry paths, to focus on the most relevant data for an investigation.

The following screenshot showcases some of the important data that is fetched by this artifact.

![](https://cdn.cyberranges.com/public/user/65574dc4f564d9001b46bad5/f31b3471_amcache.png)

Similar to the user assist artifact, this artifact also fetches the path of the application executed, the name of the application, the Version, and the publisher if present. These are all important IOCs for an incident responder to establish different characteristics of a malware execution event.

**Key Features of Amcache.hve in Investigations**:

- **Execution History**: It records a comprehensive list of executables and applications run on the system, offering a timeline of program execution.
    
- **File Path and Timestamps**: For each executed program, the Amcache.hve file records the file path and relevant timestamps, aiding in reconstructing the sequence of events.
    
- **Binary File Hashes**: It also stores the hashes of executed binaries, which can be crucial for identifying malicious programs or verifying the integrity of applications.
    

Registry analysis provides deep insights into application history, but for real-time and system-level events, we must turn to the Windows Event Logs.

### EventLog Analysis For Execution Evidence

Windows Event Logs are the authoritative source for system and security events, including user logons, process creation, and service installations. Analyzing these logs allows an investigator to see not just *what* was executed, but also the context around it, such as the parent process or the user account responsible. Velociraptor's use of VQL makes it an invaluable tool for delving into these rich data sources.

> |   |   |
> |---|---|
> ||**Watch out for this: Log Tampering**|
> 
> A primary goal for any skilled attacker is to cover their tracks. This often involves clearing or disabling specific Windows Event Logs. Always use the `Windows.EventLogs.Modifications` artifact at the start of an investigation to check for signs of such tampering.

**Windows.EventLogs.EvtxHunter**

This artifact searches the Event Log message field for specific values like an IP, username, or string using regular expressions. It's useful for quickly assessing and scoping incidents by searching for Indicators of Compromise (IOCs) or other strings of interest across the Event Log system.

Parameters:

- **EvtxGlob:** Glob of EventLogs to target. Defaults to all but can be narrowed down.
    
- **dateAfter:** Search for events after this date.
    
- **dateBefore:** Search for events before this date.
    
- **IocRegex:** Regex searches over the message field.
    
- **WhitelistRegex:** Regex whitelist for the Message field.
    
- **PathRegex:** Filter on evtx path for specific log targeting.
    
- **ChannelRegex:** Allows specific EVTX Channel targets.
    
- **IdRegex:** Regex query to select specific event IDs.
    
- **SearchVSS:** Enables searching over VSS.
    

The following screenshot shows the logs expected from running the artifact above on the analysis machine:

![](https://cdn.cyberranges.com/public/user/65574dc4f564d9001b46bad5/ef22a8c1_eventlogs-hunter.png)

**Windows.EventLogs.Modifications**

This tool checks the Windows event log system's registry to detect if event logs have been disabled. Attackers might disable specific logs to avoid detection, so this artifact helps identify such tampering.

The following screenshot shows the modifications done on the analysis machine :

![](https://cdn.cyberranges.com/public/user/65574dc4f564d9001b46bad5/cb66401e_event-modify.png)

As shown above, detailed data of the event logs is displayed adjacent to the event log ProviderName.

> |   |   |
> |---|---|
> ||**Reflection Point:** The `EvtxHunter` artifact has a parameter `SearchVSS`. Why is searching Volume Shadow Copies (VSS) a critical step when you suspect an attacker has cleared event logs?|

_Model Answer: Volume Shadow Copies are snapshots of the system at a point in time. Even if an attacker clears the "live" event logs, older versions of those logs may still exist within a VSS snapshot. Searching VSS allows an investigator to potentially recover "deleted" logs and uncover the attacker's activity._

## **CONCLUSION**

In this lab, you have explored multiple methods for investigating program execution on a Windows endpoint using Velociraptor. You learned to query key forensic artifacts, including Prefetch files for application launch history, PowerShell's PSReadline for command-line activity, and critical Registry keys like UserAssist, AppCompatCache, and AmCache for deeper insights into program usage. Furthermore, you utilized Event Log analysis to hunt for specific indicators of compromise. By combining data from these diverse sources, you can build a comprehensive timeline of events, attribute actions to users or processes, and effectively uncover evidence of malicious activity during an incident response investigation.