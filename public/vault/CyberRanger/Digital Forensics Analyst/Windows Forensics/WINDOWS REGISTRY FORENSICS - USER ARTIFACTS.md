## **INTRODUCTION**

In this scenario, we will be acquiring and analysing Windows Registry user Artifacts and in this case NTUSER.DAT file.

The NTUSER.DAT file is a file that contains user-specific settings and configuration information for the Microsoft Windows operating system. It is stored in the user's profile directory and is used to store settings such as

- Desktop backgrounds
    
- Keyboard layouts, and other user preferences.
    

In a forensic context, the NTUSER.DAT file can be an important source of information for investigating a potential crime.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Windows 10 VM containing the required analysis tools.

Browser-based access is provided via the Remote Desktop service for GUI.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Win10|192.168.125.120|admin|p_assword7|

For VPN access steps see the Rules section.

## **ACQUISITION**

To begin our analysis of the NTUSER.DAT file, we will need first to acquire a copy of the file. This can be done by accessing the user's profile directory on the computer where the file is stored.

The location of the user's profile directory will vary depending on the version of Windows being used. Still, it is typically found in a folder called "Users" in the root directory of the system drive (e.g. "C:\Users[username]").

Using FTK we can follow the same steps as seen in the Acquisition Scenario.

Acquisition of NTUSER.DAT from a live machine using FTK Imager 4.7.1:

`File -> Add evidence item -> Logical drive -> Source Drive Selection [[NTFS] -> Finish`

`Under Evidence Tree -> [root] -> Users > “admin” -> NTUSER.DAT*`

(there will be several ntuser.dat.log files, copy those as well.

Windows will make a copy of NTUSER.DAT when there is some change in settings or preferences and save the backup as ntuser.dat.log).

When the user logs off, the changes are saved into NTUSER.DAT however, we can still find some deleted entries in NTUSER.DAT.LOG.

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/b94ff1ff_Ntuser.png)

Having acquired the NTUSER.DAT files

We shall use Registry Explorer by Eric Zimmerman, to reconstruct the NTUSER file we acquired.

We go to File -> Load Hive -> “folder with our ntuser export” -> select NTUSER.DAT -> Open (we will get a warning -> click Yes) -> “add ntuser.dat.logs” -> “save clean hive” (click through warnings).

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/3c328260_DirtyHive.png)

> In the context of Windows registry forensics, a dirty hive refers to a registry hive file that has been modified or is in the process of being modified. This can happen when a program is in the middle of writing to the registry, or if the system is shutting down and has not yet saved the changes to the hive file.
> 
> A dirty hive can be a potential source of evidence in an investigation, but it can also be more difficult to analyze because the data may be incomplete or inconsistent.

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/a89e6bb4_loadlog.png)

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/05d27862_logs.png)

## **ANALYSIS**

Once we have obtained a clean copy of the NTUSER.DAT file, we will need to use a forensic tool to parse the file and extract its information. while there are several forensic tools available for this purpose, some popular options include EnCase, FTK, and X-Ways Forensics.

These tools will allow us to view the contents of the NTUSER.DAT file in a readable format and search for specific keywords or phrases.

However, for our case, we will proceed with Registry Explorer as we have already used it to clean the NTUSER.DAT file to parse the NTUSER.DAT and decode it for us to a more human-readable data

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/f47fff43_registry.png)

Once we have decoded the NTUSER.DAT file, we can begin our analysis of its contents.

Some common types of information that can be found in the file include:

- Executed programs and applications
    
- File Extensions
    
- Recently opened Directories, Files and Applications
    
- Files Executed with the Run command
    
- Documents Opened in office Suite
    
- Paths typed into Windows explorer
    
- Desktop Contents, Shellbags
    
- Internet Settings and Sharepoint name
    
- URLs typed into Internet Explorer
    
- User Search history in the search bar
    
- Recently opened Documents
    
- Programs that run on startup for the current user
    
- Connected Printer Devices
    

### I. Executed programs and applications

In order to find this information we can use registry explorer to navigate through the decoded NTUSER.DAT file as

`ROOT -> Software -> Microsoft -> CurrentVersion -> Explorer -> UserAssist -> #GUID -> Count`

Registry Explorer will automatically translate most of the key values into a readable format, however, if you would look at those same keys in Regedit, or with some other tool that shows you the keys in their original format, you’d notice that the values are

obfuscated. Key values are ciphered with ROT13, which is just a variant of Caesars cypher (skip 13 letters ahead). We can transform the key values into a readable format with scripts or we can use tools such as CyberChef.

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/33dfa1b7_programs.png)

UserAssist Count key holds the list of applications that were executed on the user’s system.

That means, we can find applications executed by the user, the file path to where the application was installed and a link or shortcut to the application that was executed.

For example, GUID for a list of shortcut links used to start programs is {F4E57C4B-2036-45F0-A9AB-443BCFE33D9F}, a list with applications, files, links and other objects can be found in {CEBFF5CD-ACE2-4F4F-9178-9926F41749EA}.

It should be noted that only items that were accessed through Windows Explorer and not through the command line, PowerShell or windows-Linux shell. Additionally, you can find how often and when each item was run.

### II. FIle Extensions

In order to find this information we can use registry explorer to navigate through the decoded NTUSER.DAT file as

`ROOT -> Software -> Microsoft -> Windows -> CurrentVersion -> Explorer -> FileExts`

Alternatively, we can use the file/folder name in the search bar in our case being `fileExts`

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/26cf7917_FileExts.png)

You can use the "Opens with Executables" Column to look for any programs that do call for a closer look.

Use Case Scenario: One can find torrent clients and other unapproved software that should not be present on the workstation

### III. Recently Opened directories, files, applications

In order to find this information we can use registry explorer to navigate through the decoded NTUSER.DAT file as

`ROOT -> Software -> Microsoft -> Windows -> CurrentVersion -> Explorer -> ComDlg23`

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/41a70fbb_Recent.png)

In this registry’s sub-directory we have arguably the most useful entries which are:

- **CIDSizeMRU** – recently launched applications.
    
- **LastVisitedPidMRU** - tracks the specific executable used by an application to open the files documented in the OpenSaveMRU key and points to the directory location for the last file accessed by that application. 2
    
- **LastVisitedPidMRULegacy** – previously visited folders.
    
- **OpenSavePidMRU** – recently opened files within the Windows shell dialogue box. Moreover, this also includes files opened on network shares and external hard drives.
    

Use case Scenario: This key is a very valuable location when searching for evidence of file access, execution, or mapping user interaction within. "Opened on" values in the OpenSavePidMRU table can help us create a rough timeline during an investigation or provide proof of tampering with file timestamps.

### IV. Files Executed with the Run command

In order to find this information we can use registry explorer to navigate through the decoded NTUSER.DAT file as

`ROOT -> Software -> Windows -> Microsoft -> CurrentVersion -> Explorer -> RunMRU`

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/bc8014ae_RunMRU.png)

As mentioned above, this table holds expressions that run in the Windows Run command box. These values are also what is shown as history in the Run box, if you delete those entries, you will remove the history for the Run application.

A malicious actor can try to remove the evidence of command executions and delete those entries.

> In our case study the file is empty, however this is not to say in real life analysis the results will be the same

Use Case Scenario: this is a secondary source of forensic artefacts

### V. Paths typed into Windows Explorer

In order to find this information we can use registry explorer to navigate through the decoded NTUSER.DAT file as

`ROOT -> Software -> Microsoft -> CurrentVersion -> Explorer -> TypedPaths`

This key is populated by the last 25 directories manually typed into Windows explorer. Value in the key is named url1, url2 and so on.

When the first value is added it gets assigned the value of “url1”, the next key will get the value “url1” and the previous entry will move to “url2”.

However, each Explorer window saves only typed directories for its current session. So if you have two windows open and you close them consecutively, entries will get overwritten and only the final windows will remain in the registry.

Use Case Scenario: secondary or tertiary source of forensic artefacts.

> From now henceforth we will be switching to a different NTUSER.DAT file that can be found under C:\Users\admin\Desktop\Artifacts\Case Study\Vibranium-NTUSER.DAT for further analysis

### VI. Urls typed into internet explorer

In order to find this information we can use registry explorer to navigate through the decoded NTUSER.DAT file as

`CMI-CreateHive{6A1C4018-979D-4291-A7DC-7AED1C75B67C} -> Software -> Microsoft -> Internet Explorer -> TypedURLs`

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/c02768a9_IEurls.png)

This key contains a listing of 2 recent URLs that are typed in the Internet Explorer (IE) or Windows Explorer address bar: the key will only show links that are fully typed, automatically completed while typing or links that are selected from the list of stored URLs in IE address bar.

Use case Scenario: User activity, evidence of access

### VII. User search history in the search bar

In order to find this information we can use registry explorer to navigate through the decoded NTUSER.DAT file as

`CMI-CreateHive{6A1C4018-979D-4291-A7DC-7AED1C75B67C} -> Software -> Microsoft -> Windows -> CurrentVersion -> Explorer -> WordWheelQuery`

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/58672984_WordWheelQuery.png)

While a skilled threat actor will not search for files through a graphical interface or by typing into the Explorer search bar. Therefore it's highly unlikely to expect evidence of malicious activities when dealing with advanced attackers.

Use Case Scenario: This can be used to gain insight into user behaviour

### VIII. Recently Opened Docs

In order to find this information we can use registry explorer to navigate through the decoded NTUSER.DAT file as

`CMI-CreateHive{6A1C4018-979D-4291-A7DC-7AED1C75B67C} -> Software -> Microsoft -> Windows -> CurrentVersion -> Explorer -> RecentDocs`

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/41c045eb_Docs.png)

We can find information on what files and folders the user accessed and when, although there will be some constraints as we cannot trust the time indications in this key unless verified from other sources e,g disk images, logs, and other registry files.

Use Case Scenario: To find out if a user opened malicious files or sensitive documents, we can also find evidence of execution for files accessed on a network share or removable media.

### IX. Programs that run in Startup for the current user

In order to find this information we can use registry explorer to navigate through the decoded NTUSER.DAT file as

`CMI-CreateHive{6A1C4018-979D-4291-A7DC-7AED1C75B67C} -> Software -> Microsoft -> Windows -> CurrentVersion -> Run`

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/a1283b90_autorun.png)

This way we can find paths to executables or files that run on the startup of the user whose NTUSER.DAT we are analyzing.

Use Case Scenario: We can use this to look for persistence created by trojans or malware running under the permissions of that user.

### X. Connected printer devices

In order to find this information we can use registry explorer to navigate through the decoded NTUSER.DAT file as

`CMI-CreateHive{6A1C4018-979D-4291-A7DC-7AED1C75B67C} -> Software -> Microsoft -> Windows -> CurrentVersion -> Devices`

![](https://cdn.cyberranges.com/public/user/6389ac9339db6c001d9f7f1c/3debec46_Printers.png)

Under this key, we can find a list of currently active drivers loaded by Device Manager. In case we want to find the history of USBs connected to this workstation at some point, we need to look into the SYSTEM\...\USBSTOR hive key.

Use Case Scenario: Secondary or tertiary source of forensics artifacts