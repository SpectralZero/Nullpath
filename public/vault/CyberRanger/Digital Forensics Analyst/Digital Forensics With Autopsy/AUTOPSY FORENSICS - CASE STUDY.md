## **INTRODUCTION**

In digital forensics, a methodical approach is crucial to ensure evidence is discovered while its integrity is preserved. This scenario provides hands-on practice using the **Autopsy** platform to analyze a disk image from a suspected Wi-Fi hacking case. The exercise follows a structured workflow to locate key system artifacts, identify installed hacking tools, and analyze user-generated data to reconstruct a suspect's actions and answer critical forensic questions.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with an Analyst VM that can be used for the necessary analysis.

Browser based access is provided via the web service for GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|analyst|192.168.125.150|admin|p_assword7|

For VPN access steps, see the Rules section.

## **CASE SCENARIO**

A complaint was made to the authorities describing alleged Wi-Fi hacking activity. When the authorities reached the spot, they found an abandoned Dell computer, it is suspected that this computer was used for hacking purposes. Schardt uses "Mr. Evil" nickname when he goes online.

He is also accused of parking his car in wireless range (like Netlify and other Moja Wi-Fi Hotspots) where he would then intercept internet traffic, attempting to get credit card numbers, usernames & passwords.

We are to find any hacking software, evidence of their use, and any data that might have been generated. Attempt to tie the computer to the suspect, Greg Schardt.

### Let's start our investigation

The investigation will proceed in five parts, moving from foundational system identification to specific user actions.

## Part 1: System Identification and User Accounts

The initial phase focuses on establishing the computer's baseline identity. The following steps will identify the system's operating environment, registered owner, user accounts, and last known state, which are foundational for building the case.

### Q1. What is the image hash?

Verifying the hash of a forensic image is the first step in ensuring evidence integrity. It confirms that the data has not been altered since it was acquired.

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/e2853b22_Imagehash.png)

Steps :

1. Click on Data Sources
    
2. Click on the Image in Question
    
3. Click on File metadata
    
4. The calculated MD5 hash can be found here
    

MD5 : aee4fcd9301c03b3b054623ca261959a

> |   |   |
> |---|---|
> ||**Key Point: Evidence Integrity**|
> 
> Confirming the image hash (e.g., MD5, SHA-1) is a non-negotiable step in digital forensics. It establishes the chain of custody and proves that the evidence you are analyzing is an exact, unaltered copy of the original data.

### Q2 : What operating system was used on the computer?

Determining the operating system is a foundational step, as it dictates the file system structure, artifact locations, and the types of tools the suspect could have used.

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/0fe6cb67_WinOS.png)

Steps :

1. Click on Data Artifacts, for extracted results
    
2. Click on Operating System Information
    
3. Click on Software
    
4. The Program name stands for the Operating System installed on the Computer, in this case it being Microsoft Windows XP.
    

OS : Microsoft Windows XP

### Q3 : When was the installation date?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/b3e55dab_Date.png)

Steps :

1. Click on Data Artifacts, for extracted results
    
2. Click on Operating System Information
    
3. Click on Software
    
4. The Date/Time Table contains the Installation Date for the Particular Operating System.
    

Date : 2004-08-19 15:48:27 PDT

### Q4 : Who is the registered owner?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/f45b42a7_Owner.png)

Steps :

1. Click on Data Artifacts, for extracted results
    
2. Click on Operating System Information
    
3. Click on Software
    
4. The Owner Table contains info on the registered owner.
    

Owner : Greg Schardt

> |   |   |
> |---|---|
> ||**Key Point: Tying the Device to a Person**|
> 
> Discovering the registered owner's name is a critical step that directly links the digital evidence (the computer) to a real-world individual (Greg Schardt), fulfilling a primary objective of the investigation.

### Q5 : What is the computer account name?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/6ea8ccac_Accountname.png)

Steps :

1. Click on Data Artifacts, for extracted results
    
2. Click on Operating System Information
    
3. Click on System
    
4. The Name Table contains The Account name.
    

Name : N-1A9ODN6ZXK4LQ

### Q6 : When was the last recorded computer shutdown date/time?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/056d730b_Q6.png)

Steps :

1. Click on Data Sources, select Vol2
    
2. Navigate to : WINDOWS\system32\config\software\Microsoft\WindowNT\CurrentVersion\Prefetcher\ExitTime
    

Date/Time : 2004/08/27-10:46:27

> |   |   |
> |---|---|
> ||**Watch out for this: Path Precision**|
> 
> Navigating to specific file paths or registry keys requires absolute precision. A single typo can lead you to the wrong location. Always double-check your path as you navigate through the file system in Autopsy.

### Q7 : How many accounts are recorded (total number)?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/af95dfdf_Q7.png)

Steps :

1. Click on Analysis Results
    
2. OS Accounts
    
3. The table will have all accounts that were recorded
    

Total : 5 accounts namely Mr. Evil, Guest, HelpAssistant, Administrator, SUPPORT_388945a0

### Q8 : Who was the last user to log on to the computer?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/c96dc678_Q8.png)

Steps :

1. Click on Data Sources, select Vol2
    
2. Navigate to :WINDOWS/sytstem32/config/software/MICROSOFT/WINDOWS NT/CURRENT VERSION/WINlOGON/DefaultUserName
    

User : Mr. Evil

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is establishing the OS, owner, and user accounts a critical first phase before searching for specific hacking evidence?|

_It builds a foundational context. Knowing the OS helps predict artifact locations, and linking the machine to a specific individual (Greg Schardt) and user alias ("Mr. Evil") provides the necessary link between the digital evidence and the suspect._

## Part 2: Network and Connectivity Analysis

With the system's identity established, the next step is to examine its network configuration. This will reveal how the computer connected to networks, which is critical for investigating the alleged Wi-Fi hacking.

### Q9: List the network cards used by this computer?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/0ce6c348_N1.png)![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/68ad1eaf_N2.png)

Steps :

1. Click on Data Sources, select Vol2
    
2. Navigate to: WINDOWS\system32\config\software\Microsoft\Windows NT\CurrentVersion\NetworkCards\
    
3. click on Descriptions
    
4. Check under Metadata Value
    

Ans : Compaq WL110 Wireless LAN PC Card, Xircom CardBus Ethernet 100 + Modem 56 (Ethernet Interface)

### Q10 : What is the IP address and MAC address of the computer?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/651e32d7_Q10.png)

Steps :

1. Click on vol2\Program files\Look@LAN
    
2. click on `irunin.ini`
    
3. Check values under `%LANIP%` and `%LANNIC%`
    

IP : 192.168.1.111  
MAC : 00:10:a4:93:3e:09

> |   |   |
> |---|---|
> ||**Easy to Confuse: MAC vs. IP Address**|
> 
> The **MAC address** (00:10:a4:93:3e:09) is a unique, permanent hardware identifier for a network card. The **IP address** (192.168.1.111) is a temporary address assigned to the device by the network it's connected to. Both are crucial, but the MAC address is tied to the physical device itself.

> |   |   |
> |---|---|
> ||**Reflection Point:** How might the discovery of both a wireless LAN card and an Ethernet card influence the direction of your investigation into Wi-Fi hacking?|

_It indicates the suspect had multiple ways to connect to networks. The wireless card is the primary tool for the alleged Wi-Fi hacking, but the Ethernet card could have been used for data exfiltration or connecting to a home network, opening up another avenue of investigation._

## Part 3: Analysis of Installed Programs and Malicious Tools

Now that the system and network baseline is understood, the investigation will search for specific software that could have been used to perform the alleged activities. This includes known hacking tools and other suspicious files.

### Q11 : Search for programs/tools that aided in the crime (Wireless Hacking)

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/6cc9a904_Q11.png)

Steps :

1. Click on Data Artifacts
    
2. Installed Programs
    

3. **Look@LAN:** An advanced network monitor that allows you to monitor your net in few clicks.
    
4. **Cain:** Cain and Abel is a password recovery tool for Microsoft Windows. It can recover many kinds of passwords using methods such as network packet sniffing, cracking various password hashes by using methods such as dictionary attacks, brute force and cryptanalysis attacks.
    
5. **Network Stumbler:** A tool for Windows that facilitates detection of Wireless LANs using the 802.11b, 802.11a and 802.11g WLAN standards.
    
6. **mIRC:** An Internet Relay Chat client for Windows, created in 1995.
    
7. **Ethereal/Wireshark:** A free and open-source packet analyzer used for network troubleshooting, analysis, and protocol development.
    
8. **123WASP:** Displays all passwords of the currently logged-in user that are stored in the Microsoft PWL file.
    

### Q15: Are there any malware on the computer?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/53c5bf47_Q15.png)

Steps:

1. Click on Analysis Results
    
2. Click on Interesting Files
    

Ans : [redacted]

### Q16: A popular IRC (Internet Relay Chat) program called mIRC was installed. What are the user IDs?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/b36e40a7_Q16.png)

Steps:

1. Click on vol2\Program files\mIRC
    
2. mirc.ini file
    

Ans: [redacted]

### Q17: Ethereal, a popular “sniffing” program that can be used to intercept wired, and wireless internet packets, was also found to be installed. What is the name of the file that contains the intercepted data?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/cb1d1f91_Q17.png)

Steps:

1. Click on Vol2 -> Documents and Settings -> Mr. Evil
    
2. Our desired file will be found under `.gtk-bookmarks`
    

Ans : [redacted]

> |   |   |
> |---|---|
> ||**Reflection Point:** Beyond simply listing the installed hacking tools, what would be the next logical forensic step to prove they were actually used?|

_The next step would be to search for artifacts generated by these tools. This could include log files, configuration files (like mirc.ini), saved packet captures from Ethereal/Wireshark, or password hash lists from Cain, which would prove active use rather than just installation._

## Part 4: User Communication and Web Activity

This section focuses on reconstructing the user's online behavior. By analyzing email clients, web history, and communication software, we can find evidence of intent and action.

### Q12: Which Email client is used by Mr. Evil?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/8106cb4e_q12.png)

Steps :

1. Click on Data Artifacts, for extracted results
    
2. WINDOWS\system32\config\software\Clients\Mail
    
3. We can see installed clients from here
    

Ans : Outlook Express, Forte Agent, MSN Explorer, MSN (Hotmail) Email

### Q13: What is the SMTP email address for Mr. Evil?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/474d8234_Q13.png)

Steps

1. Click on vol2\Program files\Agent\Data
    
2. Click on `AGENT.INI`
    

Address : iswhoknowsme@sbcglobal.net

> |   |   |
> |---|---|
> ||**Easy to Confuse: SMTP vs. Webmail**|
> 
> An SMTP address is configured in a desktop email client (like Outlook Express or Forte Agent). Web-based email is accessed through a browser. Each leaves different artifacts. Finding an SMTP address in a configuration file like `AGENT.INI` points to the use of a specific client application.

### Q18: Which internet browser was used?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/9131793d_Q18.png)

Steps :

1. Click on Vol2 -> Documents and Settings -> Mr. Evil
    
2. Our desired file will be found under `.gtk-bookmarks`
    
3. opening it and scrolling down, we can see the Browser in use by checking under `User-Agent`
    

Ans : [redacted]

### Q19: What websites victim was accessing?

Steps:

1. Click on Vol2 -> Documents and Settings -> Mr. Evil
    
2. Our desired file will be found under `.gtk-bookmarks`
    
3. opening it and scrolling down, we can see the sites visited by scrolling or searching for `Host :`
    

Ans : [redacted]

### Q20: What is the web-based email address for the main user?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/bc0efa8f_Q20.png)

Steps :

1. Click on Data Artifacts
    
2. Web History
    
3. Yahoo.com history
    

Ans : [redacted]

> |   |   |
> |---|---|
> ||**Reflection Point:** If the suspect had used browser privacy modes or deleted their history, what other artifacts within the disk image could you search for to reconstruct their web activity?|

_Even if browser history is cleared, other artifacts might remain. These could include DNS cache records, Prefetch files indicating browser execution, unallocated disk space containing remnants of web pages, or temporary internet files that weren't properly deleted._

## Part 5: File System and Artifacts

Finally, an examination of the file system can uncover deleted files or other artifacts that the user may have attempted to hide.

### Q14: How many executable files are in the recycle bin?

![](https://cdn.cyberranges.com/public/user/62ab2b2af9faf40008ab7533/12fe813e_q14.png)

Steps:

1. Click on vol2\RECYCER
    

Ans : 4

> |   |   |
> |---|---|
> ||**Watch out for this: Redacted Answers**|
> 
> Several answers in this guide are marked as `[redacted]`. This is intentional to encourage you to perform the steps yourself and find the answers within Autopsy. Do not mistake this for missing information or an error in your process.

## **CONCLUSION**

This scenario demonstrated a complete forensic workflow using Autopsy. The investigation began by establishing the integrity of the disk image and identifying key system and user account information. Following this, analysis of network artifacts, installed hacking programs, and user web history provided crucial evidence of the machine's use. The findings, including the owner's name, specific hacking tools, and associated email addresses, successfully tied the computer to the suspect and the alleged Wi-Fi hacking activities. This methodical process is essential for building a verifiable and comprehensive digital forensics case.