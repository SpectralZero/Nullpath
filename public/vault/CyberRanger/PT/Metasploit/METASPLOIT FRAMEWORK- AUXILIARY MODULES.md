## INTRODUCTION

The Metasploit Framework includes hundreds of auxiliary modules designed to perform critical reconnaissance tasks such as scanning, fuzzing, sniffing, and credential capture. Unlike exploit modules, auxiliary modules do not deliver a payload or establish a shell; however, they are essential for the initial stages of an engagement, specifically for fingerprinting, port scanning, and vulnerability verification. This scenario focuses on the practical application of these modules to map attack surfaces and gather actionable intelligence, demonstrating how to leverage the framework's existing capabilities to conduct effective information gathering without the need for custom scripting.

## LAB ACCESS GUIDELINES

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the web service for the GUI and the SSH service for the web shell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Kali|192.168.125.200|kali|password|
|Ubuntu|192.168.125.150|N/A|N/A|
|Windows7|192.168.125.180|N/A|N/A|

For VPN access steps, see the Rules section.

## OBJECTIVE

You'll use a Kali VM to access the Metasploit framework. By the end, you will have learned how to use the auxiliary modules in the Metasploit framework. This provides a practical view of how this framework operates in a controlled setting.

## AUXILIARY MODULES

The auxiliary modules are located at `/usr/share/metasploit-framework/modules/auxiliary`.

Let's list the contents that are inside this directory.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/28bc1219_auxiliarylocation.png)

We see that there are many of them, starting from the admin folder, analyze, bnat, and so on. The scanner is a popular auxiliary category as it helps perform various scans, such as port scans and vulnerability scans.

On the kali machine, we can launch Metasploit by executing `msfconsole` on the terminal. When Metasploit launches, we can see the summary from the number of modules, including how many auxiliary modules exist on the welcome banner.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/466ed078_2022-11-10_00-17.png)

> |   |   |
> |---|---|
> ||**Key Point: Auxiliary Modules vs. Exploits**|
> 
> The defining characteristic of an **auxiliary module** is that it does not use a payload. If you need to execute code or gain a command shell, you would typically look for an **exploit module**. Auxiliary modules are strictly for scanning, sniffing, and enumeration.

To show all auxiliary modules, we can execute:

```
show auxiliary
```

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/947a6239_showauxiliary.png)

We can see all the auxiliary modules with the columns' disclosure date, rank, check, and description. The check column tells us if a module supports the check command, which is mainly used for vulnerability verification. This allows for confirmation of the presence of the vulnerability without actually performing an exploit. We will use this command later.

To search for specific auxiliary modules, we can use the search command. For example, to show all the scanner types of auxiliary modules, we can use the command below.

```
search auxiliary/scanner
```

It will output all the auxiliary modules in the scanner folder.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/5080829f_auxiliarysearch.png)

If you want to search the admin folder, you change from scanner to admin, and then only the admin-type auxiliary modules will be shown.

You can also search through all auxiliary modules using a keyword and limiting the search as below.

```
search ftp type:auxiliary
```

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/f782a893_2022-11-10_00-34.png)

## PORT SCANNING

Identifying open ports is the foundational prerequisite for mapping an attack surface and selecting appropriate exploitation vectors.

Let's try to perform a port scan against our Ubuntu target using an auxiliary module. First, we need to identify the specific module we'd like to use by searching for it.

```
search portscan type:auxiliary
```

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/8d5061db_2022-11-10_00-39.png)

We can also use the folder-like searching approach to focus on the scanner directory.

```
search auxiliary/scanner/port
```

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/90be7c29_searchportscan.png)

Let's use the TCP port scanner, which we can select by using the use command.

```
use auxiliary/scanner/portscan/tcp
```

You can also select the module based on the ID from the search results. For example, from the search output above, we see the ID of our target module is 4.

```
use 4
```

To configure our module properly to scan our target, we need to see the options needed by executing the `show options`.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/20ef9562_showoptions.png)

> |   |   |
> |---|---|
> ||**Watch out for this: RHOSTS vs RHOST**|
> 
> Metasploit uses **RHOSTS** (plural) for scanner modules that can target multiple IPs or ranges, and **RHOST** (singular) for exploit modules that target a single host. Double-check your spelling; setting the wrong variable will result in the module failing to find the target.

The Required column indicates that the option must be set for the module to execute. Most of the time, required options have some defaults that are comfortable to use. For the module above, we'll leave the default options as is and configure the blank RHOSTS option.

RHOSTS stands for the target host that we want to scan.

To configure the target IP, use the set command.

```
set RHOSTS 192.168.125.150
```

If you execute `show options` again, you will notice that the option RHOSTS has the IP provided above.

To show additional options that allow for advanced configuration, we can execute `show advanced`.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/6cc1ebe6_showadvanced.png)

Now we can run the module by executing `run`, and the scanning starts.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/3bc563f9_runcommand.png)

From the output above we see that ports 21, 22, 139, 445, 3389, and 10000 are open.

## SERVICE ENUMERATION

Once ports are identified, we must interrogate the specific services running on them to discover vulnerabilities or weak configurations.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is obtaining the specific version number of a service (like FTP or SMB) critical for a penetration tester?|

_Model Answer: Version numbers allow testers to search for specific Common Vulnerabilities and Exposures (CVEs) and exploit code that targets that exact software build, reducing the risk of using incompatible exploits._

### FTP

The port scan revealed that Port 21 is open. FTP is frequently misconfigured to allow anonymous access or weak credentials, representing a common low-hanging fruit.

Let's search for FTP modules to see if some of them can come in handy.

```
search auxiliary/scanner/ftp
```

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/3de60876_searchftpmodule.png)

From the results, we can see 9 modules that are all about the FTP service. To see each of them requires time, so we will go with the anonymous module. Select module number 0.

```
use auxiliary/scanner/ftp/anonymous
set RHOSTS 192.168.125.150
run
```

Configure the options as below.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/cbd6f3cc_anonymousftp.png)

Once we run the module, we see that we can access the FTP as an anonymous user, and we also see the version of FTP installed. Very good information gathering.

Let's try to log in to the FTP service using another module. Starting from the assumption that we know the username is ftp1, but we don't know the password, we can try performing brute force. On the desktop, you are provided with a password list text file named ftppass.

To perform brute force against the FTP service to discover the password, we can use the following steps:

```
use auxiliary/scanner/ftp/ftp_login
set USERNAME ftp1
set PASS_FILE ftppass
set RHOSTS 192.168.125.150
run
```

**NOTE:** You can use the **Tab** key to autocomplete filenames and paths in the Metasploit console, just like in a standard bash terminal.

You can switch to the Desktop folder as you normally would be using cd.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/d708b62b_ftpbrute.png)

We successfully discovered the password to the ftp1 account.

### SMB

The presence of open port 445 indicates the SMB service. Precise version enumeration is critical here, as it determines susceptibility to specific high-impact exploits such as EternalBlue.

We can use the following auxiliary module.

```
use auxiliary/scanner/smb/smb_version
set RHOSTS 192.168.125.150
run
```

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/a7301886_2022-11-10_01-32.png)

After setting the needed options and running the module, we get the SMB version.

### Webmin

Our initial scan also identified Port 10000, which commonly hosts the Webmin administrative interface. We will now attempt to interact with this service using a specific module located in the admin folder.

```
use auxiliary/admin/webmin/edit_html_fileaccess
set RHOSTS 192.168.125.150
set USERNAME root
set PASSWORD rootubuntu1
run
```

If you run `show options`, you will see that the auxiliary action of this module is to download an arbitrary file, which by default is /etc/shadow.

Configure the options as shown below and run the module.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/22751cd3_webminmodule.png)

The module is completed, but we weren't lucky enough to retrieve any sensitive files. This is because we aren't running the version of Webmin that this module targets, but you get the idea.

## CREDENTIAL HARVESTING

Beyond active scanning, the framework provides server modules designed for passive credential harvesting. These modules configure a rogue server to listen for and capture authentication attempts from connecting clients.

> |   |   |
> |---|---|
> ||**Reflection Point:** What is a primary operational advantage of using a "Server/Capture" module compared to a "Scanner/Brute Force" module?|

_Model Answer: Server modules are passive; they wait for the victim to connect to them. This generates significantly less network noise than brute-forcing, making it stealthier and less likely to trigger Intrusion Detection Systems (IDS)._

We will use a telnet capture module that sets up a telnet server to capture any login credentials supplied. To see the module in action, we will simulate the login ourselves.

First, use the module:

```
use auxiliary/server/capture/telnet
run
```

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/e87793e2_telnetmodule.png)

The auxiliary module is running in the background, starting the server and waiting for credentials to be captured.

Now open another terminal and interact with the server

```
telnet 127.0.0.1
```

On login, supply any username and password, then go back to the msfconsole terminal, and you will see credentials captured as below.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/6d0b5a02_telnetcaptured.png)

So if you want to capture credentials, you just put the rhosts option to the target IP and then wait for it to capture the credentials if the target logs in to the service.

Let's try and capture smb login using smb server module.

Use the following module and options:

```
use auxiliary/server/capture/smb
set SRVHOST 0.0.0.0
run
```

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/6797c4a0_smbcaptured.png)

On another terminal, go and log in to smb with the following command:

```
smbclient -L 127.0.0.1 -U rangeadmin
```

You will see the login hash and the username also in the msfconsole terminal, as in the image above.

## VULNERABILITY VERIFICATION

Finally, we will use scanner modules to verify the presence of known vulnerabilities (CVEs). This "check" capability allows us to confirm susceptibility without executing dangerous exploit code that might crash the service.

In this section, our target is the Windows 7 VM. We will check the following CVE.

The CVE-2019-0708 or also called BlueKeep, is a vulnerability that affects RDP in the following systems that are unpatched:

- Windows 2000
    
- Windows Vista
    
- Windows XP
    
- Windows 7
    
- Windows Server 2003
    
- Windows Server 2003 R2
    
- Windows Server 2008
    
- Windows Server 2008 R2
    

An attacker who successfully exploits this vulnerability could execute arbitrary code on the target system. We will use the auxiliary module to test if the target is vulnerable or not.

Follow the steps:

```
use auxiliary/scanner/rdp/cve_2019_0708_bluekeep
set RDP_CLIENT_IP 192.168.125.200
set RHOST 192.168.125.180
check
```

> |   |   |
> |---|---|
> ||**Easy to Confuse: Check vs. Run**|
> 
> The `check` command is safe and verifies if a target is vulnerable without exploiting it. The `run` command executes the module's main function (which may be scanning _or_ exploiting). However, not all modules support the `check` command. If `check` is unsupported, you must rely on `run`.

We will use the check command. Not all the modules allow the check command, but in this module, it does allow us to check. It should appear as below.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/e6260f8b_checkvuln.png)

The target is vulnerable, as shown by the check command. Since this is an auxiliary module, the behaviour of the check command is similar to running the module.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/62d6abf6_runvuln.png)

Let's check for another vulnerability on RDP. The module auxiliary/scanner/rdp/ms12_020_check will check for MS12-020 Microsoft Remote Desktop vulnerability.

```
use auxiliary/scanner/rdp/ms12_020_check
set RHOSTS 192.168.125.180
run
```

Configure the options as below and run the module.

![](https://cdn.cyberranges.com/public/user/633a90f39dd3590007a93681/63030f4c_ms12_020.png)

The target seems vulnerable, we will not exploit anything because we will encounter the exploitation part of the Metasploit framework in another scenario.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why would a penetration tester prefer using a specific scanner module (like `ms12_020_check`) over a generic vulnerability scanner?|

_Model Answer: Specific modules often provide more accurate results with fewer false positives because they interact directly with the service using the specific protocol nuances required to trigger or detect the vulnerability._

## CONCLUSION

You have successfully navigated the core functions of Metasploit's auxiliary modules, progressing from initial port scanning to service enumeration, credential harvesting, and vulnerability verification. By mastering these non-destructive reconnaissance tools, you can now effectively map attack surfaces and validate risks before moving to the exploitation phase. It's time to put your new skills to the test. Answer the questions and show what you've learned.