## **INTRODUCTION**

Computer forensics is the process of systematically examining computer media (hard drives, floppy disks, tapes, etc.) for evidence. When considering computer forensics, registry forensics ranks highly due to the amount of data stored in the registry and the importance of the data stored.

Extraction of this data is therefore very important in research. Due to the limitations of tools that can extract forensically valuable data from registry files, investigators must extract them manually. The registry file format (.REG) makes extracting information a difficult task for investigators. Registry files typically store data under unique values ​​called "keys." A challenge facing investigators is the lack of knowledge about registry keys and the data stored under those keys.

This scenario provides an overview of registry file retrieval and registry structure

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI and ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Win10|192.168.125.120|administrator|Password_7|

For VPN access steps see the Rules section.

## **REGISTRY FILE ACQUISITION**

The Windows Registry is a centralized, hierarchical database for storing the information needed to configure the system for one or more users, applications, or hardware devices.

There are four main registry files:

- System
    
- Software
    
- Security
    
- SAM Registry.
    

Each registry file contains various information under keywords. The structure of the Windows Registry resembles a file system directory. The registry file is located in the file path "C: drive/Windows/System32/config/". Each registry contains a lot of forensically valuable information.

Examining the Windows registry is a very difficult task. This is because the registry must be extracted from the computer to be properly investigated. Extracting the registry file is not a normal copy-and-paste function. Registry files store all of your computer's configuration information and are automatically updated every second. To extract Windows registry files from a computer, investigators must use third-party software such as FTK Imager, EnCase Forensic or similar tools. FTK Imager is one of the most commonly used tools for this task. Some research has been done to show how to extract registry information from Windows CE memory dumps and volatile memory (RAM) besides using third-party software.

## **ACCESS DATA FTK IMAGER**

FTK Imager (formerly AccessData) from Exterro is the most popular, commonly used for forensics evidence acquisition, we will be using it in this scenario to acquire a registry file from a live machine

> In the event of real life forensics case, it's recommended that Access Data FTK Imager should not be installed on the target machine as this may tamper with the evidence collection process, as so this should be installed on an external drive that can be plugged into the target machine to collect the evidence.

FTK Imager 4.7.1 scans the hard drive to identify various pieces of information. This tool can be used for a variety of processes when extracting the Windows registry.

These include: 

- Physical Drive – Extract from a hard drive
    
- Logical Drive – Extract from a partition
    
- Image File – Extract from an image file
    
- Contents of a Folder – Logical file-level analysis only: excludes deleted files and unallocated space
    

The steps to extract registry files from Access Data FTK Imager 4.7.1 are as follows.

**Step 1**: Open "Access Data FTK Imager 4.7.1”

![](https://cdn.cyberranges.com/public/user/638463b9dbd982001d5ccfac/d70fc5df_step1.png)

**Step 2**: Click File > Add Evidence;

![](https://cdn.cyberranges.com/public/user/638463b9dbd982001d5ccfac/38f174a2_Step2.png)

**Step 3:** Select ‘Logical Drive’ and then click ‘Next’ 

![](https://cdn.cyberranges.com/public/user/638463b9dbd982001d5ccfac/f7190c30_logical.png)

**step 4**: Select Source Drive, In this case, the default being C:\ [NTFS], then click Finish.

![](https://cdn.cyberranges.com/public/user/638463b9dbd982001d5ccfac/d9080344_Step3.png)

**Step 5:** Under Evidence Tree; Click on the Expand button next to C:\ Icon; Click the expand button again next to NONAME [NTFS] a Popup will appear with the message “Scanning MFT” by expanding" as seen below

![](https://cdn.cyberranges.com/public/user/638463b9dbd982001d5ccfac/5cfec5ec_MFT.png)

after a successful MFT ( Master File Table ) Scan, the following directories should appear

![](https://cdn.cyberranges.com/public/user/638463b9dbd982001d5ccfac/582d52a4_Step4.png)

**Step 5:** Expanding the [root] folder on the left pane navigate to the config subdirectory under `C:\ NONAME [NTFS]/[root]/Windows/System32/config`

![](https://cdn.cyberranges.com/public/user/638463b9dbd982001d5ccfac/c9d46faf_Step5.png)

**Step 6:** On the right pane, locate the registry files you would like to acquire for forensics, Right-click on each file and select "Export Files".

![](https://cdn.cyberranges.com/public/user/638463b9dbd982001d5ccfac/599e44d4_Step6.png)

**Step 7:** Save them to a destination of your liking.

![](https://cdn.cyberranges.com/public/user/638463b9dbd982001d5ccfac/6c48ba9e_Step7.png)

In this case scenario, we have successfully exported the SYSTEM registry file, we can repeat the processes above for the other 3 registry files as seen above.

## **REGISTRY STRUCTURE**

When collecting evidence and in this case, the registry, the analyst tasked with collection should be conversant with the file structure of windows and which files will be important for the forensics investigation.

With that, we will briefly go through this registry file system. Open the Registry Editor application you will be able to see Registry Structure as shown below:

![](https://cdn.cyberranges.com/public/user/638463b9dbd982001d5ccfac/76470c70_Windows.png)

As captured in the figure above of a Registry Editor window of a computer. It shows the internal structure of the registry. A Hive is a logical group of keys, sub-keys and values in the registry that has a set of supporting files containing backups of its data. There are five main Hives:

- HKEY_CLASSES_ROOT (HKCR)
    
- HKEY_USERS (HKU)
    
- HKEY_CURRENT_USER (HKCU)
    
- HKEY_LOCAL_MACHINE (HKLM)
    
- HKEY_CURRENT_CONFIG (HKCC)
    

Registry Hive and its supporting files are unique to each other. According to Microsoft, the hives and supporting files are:

- HKEY_CURRENT_CONFIG – System, System.alt, System.log, System.sav
    
- HKEY_CURRENT_USER – Ntuser.dat, Ntuser.dat.log
    
- HKEY_LOCAL_MACHINE\SAM – Sam, Sam.log, Sam.sav
    
- HKEY_LOCAL_MACHINE\Security – Security, Security.log, Security.sav
    
- HKEY_LOCAL_MACHINE\Software – Software, Software.log, Software.sav
    
- HKEY_LOCAL_MACHINE\System – System, System.alt, System.log, System.sav
    
- HKEY_USER\.DEFAULT – Default, Default.log, Default.sav
    

In the HKEY_LOCAL_MACHINE Hive, there are five main Keys. Each Key contains Sub Keys with configuration information. These are:

- HARDWARE
    
- SAM (Security Accounts Manager)
    
- SECURITY
    
- SOFTWARE
    
- SYSTEM
    

|**Filename**|**Associated Hive**|**File Path**|**Information contained**|
|---|---|---|---|
|Software|HKEY_LOCAL_MACHINE\SOFTWARE|windows/system32/config/Software|Information about all the software items in the system, windows performance parameters and windows defaults|
|System|HKEY_LOCAL_MACHINE\SAM|windows/system32/config/System|Information about all the hardware items in the system|
|Sam|HKEY_LOCAL_MACHINE\SYSTEM|windows/system32/config/Sam|Information about the Security Accounts Manager Service|
|Security|HKEY_LOCAL_MACHINE\SECURITY|windows/system32/config/Security|Information about Security, unfortunately, this and the SAM file are unreadable using Regedit|
|Default|HKEY_LOCAL_MACHINE\.DEFAULT|windows/system32/config/Default|Default user settings|
|Userdiff|N/A|N/A|Information about the corresponding subkeys in the HKEY_USERS Hive of each registered user|

The table above captures the Filenames and their associated Hives and the Information they contain.

## **CONCLUSION**

In this walkthrough, we have gone through the process of registry retrieval using Access Data FTK imager as well as the registry structure enabling the forensics investigator to gather the necessary files for the forensics investigation