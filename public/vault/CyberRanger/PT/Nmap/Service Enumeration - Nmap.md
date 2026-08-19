## **INTRODUCTION**

This guide provides a practical, hands-on walkthrough for using the Nmap Scripting Engine (NSE) to perform detailed service enumeration. Moving beyond basic port scanning, you will learn how to leverage Nmap’s powerful scripting capabilities to extract valuable information—such as service versions, configurations, and potential vulnerabilities—from both Windows and Linux targets. By using tools like Nmap on a Kali Linux VM, you will practice targeted enumeration techniques against common services like SMB, DNS, and FTP. This lab is designed to build on your existing scanning skills, equipping you to conduct more thorough security assessments by uncovering critical details that are essential for identifying attack vectors.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via ssh service for webshell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Kali (Attack Box)|192.168.125.101|kali|hacker|
|Linux Target|192.168.125.102|N/A|N/A|
|Windows Target|192.168.125.103|N/A|N/A|

For VPN access steps see the Rules section.

### **Why this is important**

After identifying live hosts and open ports, the next critical step in a penetration test is service enumeration. This process moves beyond simply knowing a port is open to understanding exactly what service is running, its version, and its configuration. This detailed information is what uncovers potential vulnerabilities and misconfigurations that can be exploited.

### **THE NMAP SCRIPTING ENGINE (NSE)**

The Nmap Scripting Engine (NSE) is one of Nmap's most powerful and flexible features which enables us to write and share with other users. It is a framework that executes code/scripts written in the Lua programming language.

The Nmap Scripting Engine (NSE) works by executing Nmap scripts that allow for the automation and enumeration of specific information pertinent to a specific service.

Now that we have a foundational understanding of NSE, let's examine the different types of scripts available and how they are categorized. This will help you select the right script for the right task during an engagement.

### **NSE Script Types and Categories**

There are four types of NSE scripts:

- **Prerule scripts:** Run before any of Nmap’s scan operations. They execute when Nmap has not yet gathered any information about a target.
    
- **Host scripts:** Run after Nmap has performed host discovery, port scanning, OS detection, and version detection against a target.
    
- **Service scripts:** Run against specific services listening on a target host, such as an HTTP or FTP server.
    
- **Postrule scripts:** Run after Nmap has scanned all of its target hosts.
    

### **WHAT YOU CAN DO WITH NMAP SCRIPTS?**

Nmap comes pre-packaged with nearly 600 scripts developed by the security community and the Nmap development team. As a penetration tester, we can utilize these existing scripts to automate scans and enumerate information from specific services. Nmap scripts can be used to perform and automate activities like:

- DNS enumeration
    
- Brute-force attacks
    
- OS fingerprinting and banner grabbing
    
- Vulnerability detection and exploitation
    
- Backdoor identification
    
- Malware discovery
    

and so much more...

Nmap scripts are developed in the Lua programming language and are quite easy to read. The following image is an example of what an Nmap script looks like.

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/17398f0f_NmapScript.png)

As shown in the preceding screenshot, Nmap scripts follow a standardized syntax and work similarly to Metasploit modules. Ideally, Nmap scripts should be simple in design and should perform one action/scan as opposed to convoluting functionality.

You can get a comprehensive list of all Nmap scripts that come pre-packaged with Nmap by visiting the following webpage: https://nmap.org/nsedoc/scripts/

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/1d8e3ab6_Nmapscripts.png)

As shown in the preceding screenshot, the aforementioned webpage will provide you with an alphabetically sorted list of all available Nmap scripts. You can click on a script to learn more about what it does and how to use it.

> |   |   |
> |---|---|
> ||**Watch out for this: Third-Party Scripts**|
> 
> Whenever utilizing Nmap scripts, it is important to note the following:
> 
> - Do not execute scripts from third parties without critically looking through them because these scripts are not fully tested and could maliciously damage your system or invade your privacy.
>     
> - Many of these scripts may possibly run as either a prerule or postrule script. Considering this, it is recommended to use a prerule for purposes of consistency.
>     
> - Nmap uses the scripts and script.db database to figure out the available default scripts and categories.
>     

### **NMAP SCRIPT CATEGORIES:**

Nmap scripts are typically sorted into the following categories based on their purpose and level of intrusiveness:

|   |   |
|---|---|
|**Nmap Script Name**|**Description**|
|Auth|These scripts are used for the purpose of authentication or for bypassing authentication.<br><br>For example, the ftp-anon.nse script is used to identify whether anonymous logins are allowed on an FTP server.|
|Broadcast|These are network discovery scripts that are typically used to discover hosts via broadcasting.|
|Brute|These scripts are used to perform and automate brute-force attacks against various services like FTP, SSH etc.<br><br>For example, the http-brute.nse script is used to perform a brute-force attack against a website with an authentication form.|
|Default|These are the default set of Nmap scripts executed when using the `-sC` or the `-A` scan options.|
|Discovery|Scripts related to network, service, and host discovery.|
|Dos|Scripts are used to perform DoS and flood attacks.|
|Exploit|These scripts are used to actively exploit specific vulnerabilities in operating systems or third-party applications.<br><br>For example, the http-shellshock.nse script can be used to exploit the Shellshock vulnerability on Linux servers.|
|External|These scripts are typically used to send data to external services and databases. For example, the whois-ip.nse script is used to perform a whois lookup on a specific domain.|
|Fuzzer|Fuzzer scripts are used to perform fuzzing on specific services or third-party applications.|
|Intrusive|Intrusive scripts are considered intrusive due to their high resource consumption when executed on the host (network bandwidth and CPU usage).|
|Malware|Malware scripts are used to identify whether a target system has been infected with malware.|
|Safe|Safe and non-intrusive scripts that do not consume a high amount of resources and do not exploit a specific vulnerability.|
|Version|These scripts are used to perform service version detection and are typically executed whenever the `-sV` argument is specified.|
|Vuln|Vuln scripts check services for specific vulnerabilities.|

The scripts prepackaged with Nmap are stored by default in `/usr/share/nmap/scripts` directory as shown below.

```

ls /usr/share/nmap/scripts
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/600320cd_nmap___ls.png)

You can also use the **locate** command and query the extension to list the scripts _NB: all scripts end with_ `.nse`

```
locate *.nse
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/ad84ad81_nmap_locate.png)

### **Why this is important**

Enumeration is where the real work of finding vulnerabilities begins. While port scanning tells you which doors are open, enumeration is the process of peeking through those doors to see what’s inside. It’s about gathering specific details—like service versions, user accounts, and shared resources—that are essential for identifying exploitable weaknesses.

### **WHAT IS ENUMERATION?**

Enumeration is often the 3rd phase of Penetration Testing after reconnaissance and scanning. It is the process of gaining/extracting additional information on services running on a system once you have performed port scanning and identified open ports on the target host.

Enumeration typically involves pulling service versions from identified ports, checking for authentication requirements or is the service accessible anonymously, probing server information, and possibly vulnerability identification among other things that are service specific.

In this phase, we gain a better understanding of the services running on the open ports and also identify potential misconfigurations or vulnerabilities in said services that can be exploited.

The following diagram illustrates the various phases of enumeration:

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/c791c94f_Screenshotfrom2021-10-1017-48-12.png)

_Image Source_ `knowledgehut.com`

With a clear understanding of what enumeration is and why it's a critical phase, we can now move on to the practical application. The next sections will demonstrate how to use Nmap and its scripting engine to perform targeted enumeration against both Windows and Linux systems, turning theoretical knowledge into hands-on skill.

### **HOW TO USE NMAP AND NSE FOR ENUMERATION**

To begin with, we can learn more about the Nmap Scripting Engine options available to us by displaying the Nmap help menu:

```

nmap --help
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/765dcafd_ScriptScanOptions.png)

### **WINDOWS SERVICE ENUMERATION**

Before performing service enumeration, we will need to perform a port scan on the Windows Target in order to identify open ports we can perform service enumeration on.

To begin with, we can run an Nmap service version detection scan and a default script scan against the windows machine _(Windows Target)_ to identify open ports and the services. This can be done by using the options `-sC -sV`

> |   |   |
> |---|---|
> ||**Key Point: Foundational Scans**|
> 
> - `-sC` is a shortcut option that enables the running of all Nmap scripts in the **default** category
>     
> - `-sV` tells Nmap to perform version enumeration on the discovered services.
>     

```
nmap -sC -sV 192.168.125.103
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/e87d9db0_some_nmap_service_Scan.png)

As shown in the preceding screenshot, the scan results reveal that several ports are open, however, in this case, we will focus on a few important ports `53 (DNS), 80 (HTTP), 389 (LDAP) and 445 (SMB).`

We also obtain additional information from the services running on the open port because we utilized the`-sC` scan option.

The default Nmap script scan (-sC) helped us identify the following information from the open ports:

- **Port 53 (DNS)**: Suggests the server may be a Domain Controller.
    
- **Port 80 (HTTP)**: Running an IIS server, potentially version 8.5.
    
- **Port 445 (SMB)**: Indicates Windows file sharing is active.
    
- **OS**: Identified as Windows Server 2012 R2.
    
- **Identity**: Common Name is `windows-target.ad.onboarding.com`, NetBIOS name is `WINDOWS_TARGET`, and the domain is `ad.onboarding.com`.
    

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it important to run targeted NSE scripts against individual services even after a default `-sC` scan has already provided some information?|

_Answer: A default `-sC` scan runs a safe, general-purpose set of scripts that provide a good baseline of information. However, for each specific service (like SMB, DNS, or HTTP), there are dozens of more specialized scripts that can uncover deeper details, check for specific vulnerabilities, or attempt more advanced enumeration like listing user accounts or shares. Targeted scripts are essential for a thorough assessment because they go beyond the surface-level information gathered by default scans._

While this information is important and useful, we will need to further enumerate individual ports and services using specific NSE scripts to build a strong foundation for the exploitation phase and eliminate false positives.

To use an Nmap script with NSE we specify `--script` option. This scan option will require you to specify the script name, NSE category, the path to the Nmap script (if using a custom script), a folder containing scripts, or even an expression.

### **DNS ENUMERATION - PORT 53**

For DNS we can use several NSE scripts for enumeration and exploitation. We can check for the available DNS scripts by running the following command:

```
ls /usr/share/nmap/scripts | grep dns
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/bb2bfca7_dns_shiet.png)

In this case, we will use `--script=broadcast-dns-service-discovery` which will discover host services using DNS service discovery protocol. The script sends a query `for_service._dns-sd._udp.local` to get a list of services available.

```
nmap --script=broadcast-dns-service-discovery 192.168.125.103
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/55c3d12c_dns_discovery.png)

The script discovered SMB service on host 192.168.125.102 which is our Linux_Target

### **HTTP ENUMERATION - PORT 80**

Similarly to check the HTTP NSE scripts at our disposal

```
ls /usr/share/nmap/scripts | grep http
```

We will use `--script=http.enum` to gather more information about the http port and service

The script confirms our earlier predictions that the `IIS` version as 8.5

There are several http scripts which can be used to get more and desired results e.g `http-brute and http-traceroute`

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/61a8b00a_http_enum.png)![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/b7c8ea35_http_traceroute.png)

### **SMB ENUMERATION - PORT 445**

SMB has evolved through several versions, and identifying the correct one is key to finding vulnerabilities:

- **CIFS**: The original version, used in Windows NT 4.0.
    
- **SMB 1.0**: Used in Windows 2000, XP, and Server 2003. (Notorious for the WannaCry vulnerability).
    
- **SMB 2.0/2.1**: Introduced in Windows Vista/7 and Server 2008.
    
- **SMB 3.0/3.02/3.1**: Modern versions used in Windows 8/10 and Server 2012/2016 and later, with enhanced security features.
    

SMB Enumeration with NMAP Scripts.We start by NetBIOS name lookup using `–script=nbstat`

```
nmap --script nbstat.nse -p445,139 192.168.125.103
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/4f555d49_asas.png)

Then we use `--script=smb-os-discovery` to check OS

```

nmap --script smb-os-discovery -p445,139,135 192.168.125.103
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/8cce31b8_asas.png)

Now let’s use `--script=smb-enum-shares` to list shared folders

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/f701d2d4_asas.png)

We can also use `--script=smb-enum-users` for user but let’s check if the SMB version is vulnerable with

`--script=smb-vuln*`

> |   |   |
> |---|---|
> ||**Easy to Confuse: `-p` vs. No Port Specification**|
> 
> When running service-specific scripts like those for SMB, it is crucial to specify the correct ports with the ``-p`` flag (e.g., ``-p 139,445``). If you don't specify a port, Nmap will run the script only against the ports it finds open in its default port scan list. Since SMB can run on different ports, explicitly targeting them ensures your scripts are executed correctly and you don't miss any findings.

```
nmap --script smb-vuln* 192.168.125.103 -p 445,139,135
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/43cff874_asas.png)

Our server is not SMB vulnerable however that’s how we use the script to find vulnerabilities

### **LDAP ENUMERATION - PORT 389**

LDAP (Lightweight Directory Access Protocol) is a software protocol for enabling anyone to locate organizations, individuals, and other resources such as files and devices in a network whether on the public Internet or on a corporate intranet.

Now lets use NSE scripts to further enumerate LDAP service `--script="ldap* and not brute"`

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/6f8d7fe3_asas.png)

The output from the script reveals sensitive information i.e `namingContexts, DC, CN` which can be used by more LDAP NSE scripts and tools like `ldapsearch` to dump users

Having thoroughly enumerated the Windows target, we now shift our focus to the Linux machine. This will allow us to apply similar enumeration principles to a different operating system and a new set of common services, highlighting the versatility of Nmap's scripting engine.

## **Linux Target Enumeration**

We will start with the default nmap script scan `"-sV"` to check open ports, services and their versions.

```
nmap -sV 192.168.125.102
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/0d34e004_asas.png)

Several ports are open but most interesting are `21`, `22`, `80`, `111` and `2049` .Default script deep scan show more details about the ports as shown below.

### **FTP ENUMERATION - PORT 21**

Lets us `--script=ftp-anon` to check if ftp anonymous login is enabled

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/54c03c80_asas.png)

We can use below scripts combined or individually to check for ftp vulnerabilities, ftp bounce etc .In our case one ftp anonymous login is enabled

```
nmap -p21 --script ftp-anon,ftp-bounce,ftp-libopie,ftp-proftpd-backdoor,ftp-vsftpd-backdoor,ftp-vuln-cve2010-4221,tftp-enum 192.168.125.102
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/042f98ab_asas.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** What kind of follow-up actions would you take after discovering anonymous FTP login is enabled?|

_Answer: After finding an anonymous FTP login, the immediate next steps would be to log in to the FTP server using the username 'anonymous' and a blank password. Once connected, I would explore the directory structure to identify any sensitive files, configuration files, user data, or directories with write permissions. Finding a writable directory could be a critical vulnerability, allowing for file uploads that could lead to further compromise._

### **SSH ENUMERATION - PORT 22**

SSH is used to get secure shells to remote hosts

We can use `--script=ssh2-enum-algos.nse` to check the encryption algorithms an SSH server supports

```
nmap -p22 -sV --script=ssh2-enum-algos.nse 192.168.125.102
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/61d382c5_asas.png)

Also there are various ssh NSE scripts we can use to get more information

### **HTTP ENUMERATION - PORT 80**

In our scenario we don't have much to enumerate on this port however we can use below `http` script to get desired results

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/9a2dbd79_asas.png)![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/9969af81_asas.png)

### **RPC/NFS ENUMERATION - PORT 111**

This is a port that is used with `NFS`, `NIS`, or any `rpc-based` service, and we are going to enumerate all the services individually.

```

nmap --script rpcinfo.nse 192.168.125.102 -p 111
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/09402f12_asas.png)

Whenever you find `rpcbind` and `nfs` running, you have the ability to upload, download and list files. Let's use below command with `(*)` to execute all nfs related scripts (`nfs-ls, nfs-showmount, nfs-statfs`)

```

nmap -sV --script=nfs-* 192.168.125.102 -p111
```

![](https://cdn.cyberranges.com/public/user/61629c2be7142e0007154b85/ce66bdc7_asas.png)

After running the script, we get access to shared directories

We have full permissions on those directories which may be useful during the exploitation and privilege escalation stages

> |   |   |
> |---|---|
> ||**Reflection Point:** Besides listing files, what is a primary security risk associated with misconfigured NFS shares that grant full read/write permissions?|

_Answer: A primary security risk is the potential for privilege escalation. An attacker could upload a malicious executable or script to the share, set the SUID bit on it (`chmod +s`), and then execute it from the target machine. If the share is mounted in a way that allows execution, this could grant the attacker root or high-privileged user access on the NFS client machine._

### **SAMBA (SMB) ENUMERATION - PORTS 139 & 445**

To enumerate samba ( SMB Linux version) we use similar scripts and techniques used during windows enumeration.

## **CONCLUSION**

In this lab, you have moved beyond basic port scanning to perform detailed service enumeration using the Nmap Scripting Engine. You successfully identified active services, versions, and configurations on both Windows and Linux targets. Key takeaways include using default scripts (`-sC`) for baseline information, running targeted scripts (e.g., `smb-enum-shares`, `ftp-anon`) to uncover specific misconfigurations, and leveraging scripts to test for known vulnerabilities (`smb-vuln*`). This hands-on practice demonstrates that effective enumeration is a critical step in any penetration test, providing the detailed intelligence needed to identify and exploit security weaknesses.