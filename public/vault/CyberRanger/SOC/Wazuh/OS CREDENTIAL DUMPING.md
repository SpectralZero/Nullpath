## **INTRODUCTION**

In this scenario, we will cover how to perform and detect OS Credential Dumping techniques against a Windows target. The scenario is laid out in a format where you shall do the attacks and look for the logs in the SIEM.

> OS Credential Dumping is whereby adversaries may try to extract credentials to gain access to account login information and credential materials, typically as a hash or clear text password. They can acquire these credentials from operating system caches, memory, or structures. Once obtained, these credentials can facilitate lateral movement and access to restricted information.
> 
> Source: [_https://attack.mitre.org/techniques/T1003/_](https://attack.mitre.org/techniques/T1003/)

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM to receive reverse connections.

Browser-based access is provided via the web service for GUI and SSH service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.211|rangeadmin|password_CR1|
|Wazuh/ELK|192.168.125.50|||

For VPN access steps see the Rules section.

## **VIDEO WALKTHROUGH**

## **Accessing The Target**

Access the Kali Machine via RDP, open the terminal, and type the following command to connect to the WinRM port of the target (DC01):

```
evil-winrm -i 192.168.125.25 -u rangeadmin -p 'password_CR1'
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/01eb4ad8_1.png)

Once we have a shell on the target we shall perform some OS Credential techniques. On the shell we received, navigate to the "**C:\Users\Public**" directory as we have several tools set there for the next phase of the mission.

```
cd C:\Users\Public
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/c2b8071e_evil-winrm01.png)

## **Accessing The SIEM (Security Event Logs)**

In this scenario, we shall be using Wazuh as a Security Information and Event Management (SIEM) utility and focusing on the Windows Event logs primarily to detect the attacks laid out from the Security Events logs.

Open the Kibana Service on the SIEM and click on the menu icon as shown below:  
  

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/f5fe2aaf_wazuh01.png)

Click on Wazuh as shown below:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/6eefdb2f_wazuh02.png)

Once the dashboard loads, click on the arrow as shown below to display the Wazuh modules:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/4e5bf2a5_wazuh03.png)

Click on Security Events:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/fa203176_wazuh04.png)

On the Security Events dashboard click on Events:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/add1f4b6_wazuh05.png)

We should be able to access the Event logs for our detection phase of each attack.

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/e07ddfea_wazuh06.png)

Since we shall be doing the attacks and looking for the logs immediately after execution, we can reduce the period to 15 minutes to lessen the number of logs. Click on the time range:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/851cea3c_wazuh07.png)

Change the period to 15 Minutes and click on Update:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/f8aec6cc_wazuh08.png)

We are now ready to proceed with the attacks.

## **T1003.001: LSASS Memory**

> Adversaries might try to access credential materials stored in the process memory of the Local Security Authority Subsystem Service (LSASS). When a user logs in, the system generates and stores various credential materials in the LSASS process memory. These materials can be harvested by an administrative user or the SYSTEM account and used for Lateral Movement by employing Alternate Authentication Material.
> 
> Source: [_https://attack.mitre.org/techniques/T1003/001/_](https://attack.mitre.org/techniques/T1003/001/)

**ATTACK**

From the shell we got on the Kali Machine, and while in the "**C:\Users\Public**" directory, we shall perform an LSASS Memory dump using the Windows Internal utility called **procdump**. On the shell execute the following command:

```
.\procdump64.exe -accepteula -64 -ma lsass.exe  lsass.dmp
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/b71eeccb_2.png)

**DETECTION**

As the above attack focuses on touching the **lsass.exe** process and writing a file to disk we can look for Process Create event and File Create events. On the Security Events dashboard, we can filter for **Windows Event ID 1 (Process Create Event)** on DC01 and look for processes that touch the lsass.exe process.

```
agent.name: "dc01" and data.win.system.eventID: "1" and *lsass.exe*
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/12f02789_wazuh01.png)

We get a hit with the procdump binary:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/c0361b3e_wazuh02.png)

We can go in and view the event system message field for more information:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/26ad5061_wazuh03.png)

Additionally, if we filter for **Windows Event ID 11 (File Create Event)** on DC01 we should be able to get a hit on the lsass.dmp file being created.

```
agent.name: "dc01" and data.win.system.eventID: "11"
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/08cf5158_wazuh04.png)

We can see the lsass.dmp file being created:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/12081fd8_wazuh05.png)

## **T1003.002: Security Account Manager**

> Adversaries may attempt to extract credential material from the Security Account Manager (SAM) database either through in-memory techniques or through the Windows Registry where the SAM database is stored. The SAM is a database file that contains local accounts for the host, typically those found with the net user command. Enumerating the SAM database requires SYSTEM level access.
> 
> Source: [_https://attack.mitre.org/techniques/T1003/002/_](https://attack.mitre.org/techniques/T1003/002/)

**ATTACK**

From the shell we got on the Kali Machine, and while in the "**C:\Users\Public**" directory, we will use the inbuilt Windows **reg** utility to export the Security Account Manager (SAM). Type the following command:

```
reg save HKLM\sam sam
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/524bf2f2_3.png)

**DETECTION**

As the above attack uses the inbuilt utility reg to dump the credentials we can look for Process Create events. On the Security Events dashboard, we can filter for **Windows Event ID 1 (Process Create Event)** on DC01.

```
agent.name: "dc01" and data.win.system.eventID: "1"
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/d9198e39_wazuh01-02.png)![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/eb172305_wazuh02-02.png)

We can go in and view the event system message field for more information:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/49986a99_wazuh03-02.png)

## **T1003.003: NTDS**

> Adversaries may attempt to access or create a copy of the Active Directory domain database in order to steal credential information, as well as obtain other information about domain members such as devices, users, and access rights. By default, the NTDS file (NTDS.dit) is located in %SystemRoot%\NTDS\Ntds.dit of a domain controller.
> 
> Source: [_https://attack.mitre.org/techniques/T1003/003/_](https://attack.mitre.org/techniques/T1003/003/)

**ATTACK**

From the shell we got on the Kali Machine, we shall make a copy of the **NTDS.dit** database of the Active Directory domain using the inbuilt Windows Server utility called **vssadmin** and the **reg** utility to copy the SYSTEM file from the registry or volume shadow copy, since it contains the Boot Key that will be needed to decrypt the Ntds.dit file later. Type the following command:

```
vssadmin create shadow /for=C:
reg save HKLM\system system
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/b15ad5f6_6.png)

**DETECTION**

As the above attack uses the inbuilt utilities **vssadmin** and **reg** to dump the credentials we can look for Process Create events. On the Security Events dashboard, we can filter for **Windows Event ID 1 (Process Create Event)** on DC01.

```
agent.name: "dc01" and data.win.system.eventID: "1"
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/d9198e39_wazuh01-02.png)![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/9a17421d_wazuh03-01.png)

We can go in and view the event system message field of the log regarding the **vssadmin.exe** binary for more information:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/6d30d4f1_wazuh03-02.png)

## **T1003.004: LSA SECRETS**

> Adversaries with SYSTEM access to a host may attempt to access Local Security Authority (LSA) secrets, which can contain a variety of different credential materials, such as credentials for service accounts. LSA secrets are stored in the registry at HKEY_LOCAL_MACHINE\SECURITY\Policy\Secrets. LSA secrets can also be dumped from memory.
> 
> Source: [_https://attack.mitre.org/techniques/T1003/004/_](https://attack.mitre.org/techniques/T1003/004/)

**ATTACK**

From the shell we got on the Kali Machine, and while in the "**C:\Users\Public**" directory, we will use the open-source tool **LaZagne** to extract the LSA Secrets on the target. Type the following command:

```
.\LaZagne.exe windows
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/10a03292_4.png)

**DETECTION**

The above attack uses the open-source binary **LaZagne.exe** to dump the credentials we can look for Process Create events. On the Security Events dashboard, we can filter for **Windows Event ID 1 (Process Create Event)** on DC01.

```
agent.name: "dc01" and data.win.system.eventID: "1"
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/d9198e39_wazuh01-02.png)![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/8d38a5a6_wazuh04-01.png)

We can go in and view the event system message field of the log for more information:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/9e28937b_wazuh04-02.png)

Additionally to the **LaZagne.exe** binary being executed, we can see it running other commands on the target using the cmd and reg utilities. We can further prove this by looking for the Parent Process to one of the subsequent events:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/911b488c_wazuh04-03.png)![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/3b034a39_wazuh04-04.png)

## **T1003.006: DCSync**

> Adversaries may attempt to access credentials and other sensitive information by abusing a Windows Domain Controller's application programming interface (API) to simulate the replication process from a remote domain controller using a technique called DCSync.
> 
> Source: [_https://attack.mitre.org/techniques/T1003/006/_](https://attack.mitre.org/techniques/T1003/006/)

**ATTACK**

From the shell we got on the Kali Machine, and while in the "**C:\Users\Public**" directory, we will use the open-source **Mimikatz** tool to perform the DCSync attack. Type the following command:

```
.\mimikatz.exe "lsadump::dcsync /domain:acme.com /user:acme\krbtgt" "exit"
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/07a3b83e_5.png)

**DETECTION**

The DCSync attack above uses the open-source binary mimikatz.exe to dump the credentials from an Active Directory domain controller by abusing the **replication functionality** which creates a **Windows Event ID 4662**. This replication should only happen between domain controllers so when seen on other computers that should be an indicator of attack. On the Security Events dashboard, we can filter for **Windows Event ID 4662** on DC01.

```
agent.name: "dc01" and data.win.system.eventID: "4662"
```

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/92d13f82_wazuh06-01.png)![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/111f79f7_wazuh06-02.png)

We can go in and view the event system message field of the log for more information:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/528ee612_wazuh06-03.png)

##   
  
**CONCLUSION**

This brings us to an end to this scenario looking into how attackers perform some OS Credential dumping techniques and how one can detect them.