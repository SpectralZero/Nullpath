## **INTRODUCTION**

Email attachment analysis is a process that involves examining the attachments that are included in an email message. This can help determine whether an attachment is malicious or not. In this scenario, we will look at the techniques and tools that can be used for that.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Windows VM.

Browser-based access is provided via the web service for GUI.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|analyst_machine|192.168.125.18|admin|p_assword7|
|DESKTOP-1T43HO0|192.168.125.18|rangeadmin|password_CR1|

For VPN access steps, see the Rules section.

The Windows VM has been configured with an Ubuntu subsystem using WSL and can be accessed as shown:

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/1234d9bb_common11.png)

For VPN access steps see the Rules section.

## **EMAIL ATTACHMENT TYPES**

Attackers utilize different types of attachments to deliver their malicious payloads. The payloads could be used to install malware to a device further or direct someone to external pages for credential harvesting. Below is an example phishing email utilizing an office document to deliver malware.

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/5690a53c_Attachment1.png)

Let us look at some of the various phishing attachments that one can find:

1. **Executable files**: These are files that can be run as a program, such as .exe or .bat files. Attackers may send these types of attachments in an attempt to install malware on the victim's computer. They may try to disguise the attachment as a legitimate file, such as a software update or an important document.
    
2. **Microsoft Office documents**: Attackers may send phishing emails with attached documents, such as Word or Excel files, that contain malicious macros or links. When the victim opens the document and enables the macros, the attacker can gain access to the victim's computer. Attackers may try to disguise the attachment as a legitimate document, such as an invoice or a report.
    
3. **PDF files:** Attackers may send phishing emails with attached PDF files that contain malicious links or exploit vulnerabilities in the victim's PDF viewer. They may try to disguise the attachment as a legitimate document, such as a contract or a presentation.
    
4. **Image files:** Attackers may send phishing emails with attached image files that contain hidden malicious code or links. They may try to disguise the attachment as a legitimate image, such as a company logo or a personal photo.
    
5. **Archive files:** Attackers may send phishing emails with attached archive files, such as .zip or .rar files, that contain malicious files. They may try to disguise the attachment as a legitimate file, such as a collection of documents or a software installation.
    
6. **LNK files:** shortcut files that are used to link to other files or programs on a computer. Attackers may send LNK files in phishing emails to trick victims into running malicious programs or visiting malicious websites. For example, an attacker may send an email with an LNK file that appears to link to a legitimate document but actually installs malware on the victim's computer when clicked.
    
7. **ISO files:** ISO files are disk image files that contain a copy of the contents of a CD, DVD, or Blu-ray disc. Attackers may send ISO files in phishing emails to trick victims into running malicious programs or visiting malicious websites. For example, an attacker may send an email with an ISO file that appears to be a legitimate software installation but actually installs malware on the victim's computer when opened.
    

To carry out further analysis on these documents, there are various offline and online tools that you can use for this purpose.

## **OFFLINE TOOLS**

### 1. Sandbox environments

Sandbox environments are isolated environments where you can safely run and analyze suspicious files, such as email attachments, without exposing your computer to potential threats. You can use tools such as VirtualBox, VMware, or QEMU to create a sandbox environment on your computer or a separate device. Some sandbox environments such as Remnux and FlareVM come preinstalled with tools you can use to carry out further analysis.

> In this scenario, you have been provided with a sandbox environment to carry out your analysis.

### 2. Hex editors

Hex editors are tools that allow you to view and edit the raw binary data of a file. You can use hex editors, such as Hex Workshop or HxD, to analyze the contents of an email attachment and identify any malicious code or indicators of compromise.

### 3. Disassemblers

Disassemblers are tools that allow you to view the underlying assembly code of a compiled program. You can use disassemblers, such as IDA Pro or OllyDbg, to analyze the behaviour of an executable email attachment and identify any malicious actions it may be attempting to perform.

### 4. CLI tools: emlAnalyzer

There are a number of command line-based tools for Linux that can be used to carry out analysis on the email attachment. emlAnalyzer is a tool that can be used to analyze email attachments by parsing and extracting information from .eml files, which are files that contain the content of an email message.

> Note that emlAnalyzer has been installed for you and can be used as shown below

```
rangeadmin@DESKTOP-1T43HO0:~$ emlAnalyzer
```

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/6d715de7_Attachment12.png)

### 5. Malware scanners

We can use LMD with CLAMAV which are tools that can scan folders or files for malware.

> Note that LMD and CLAMAV has already been configured for you

The CLI tool for LMD and CLAMAV is called **maldet** and its usage is as shown

You can use the following command to check for malicious files

```
rangeadmin@DESKTOP-1T43HO0:~$ sudo maldet --recursive -a /home/rangeadmin/
```

The command utilizes LMD's command line utility maldet and CLAMAV as its scanning engine, to perform a recursive such using the `--recursive` flag and scan the entire directory using the `-a` flag

The output would be as shown, indicating 1 malicious file was detected:

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/0a706e53_Attachment7.png)

You can view the report using the report-id and the command below:

```
rangeadmin@analysis-vm1:~$ sudo maldet --report 221222-2322.3036
```

You will get the output below, showing you the exact file where the malware was located:

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/c6ef8caa_Attachment8.png)

## **ONLINE TOOLS**

### 1. VirusTotal

This is a free online tool that allows users to scan attachments for viruses and other types of malware. It uses a variety of different antivirus engines to analyze the attachment, and it can provide detailed information about any threats that are detected. You can access VirusTotal at **https://www.virustotal.com/gui/home/upload**

You can upload attachments, URLs, and hashes as shown:

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/f9db6c43_Phishing19.png)

Then get your results as shown

![](https://cdn.cyberranges.com/public/user/6386fc8639db6c001d9f46a3/87263d5b_Phishing20.png)

The results can give you the malware family, metadata or even behaviour of the malware according to MITRE ATT&CK.

### 2. Anyrun

This is a cloud-based sandbox that allows users to safely open and analyze attachments in an isolated environment. It can be used to test attachments for malware, as well as to examine the behaviour of the attachment to determine its purpose. You can access Anyrun at **https://any.run/**

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/34365470_anyrun.png)

### 3. Emailrep

Emailrep is a service that provides reputation scores and information for email addresses. The service analyzes various factors to determine the reputation of an email address, including the domains used by the email address, the patterns and frequency of emails sent, and whether the email address has been involved in any known spam or phishing campaigns. The reputation score generated by Emailrep can be used by organizations to assess the risk of interacting with a given email address and to help identify potentially malicious email addresses.

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/34475038_emailrep.png)

Note that one may require an API key after a few free tries on the platform

### 4. Inquest Labs

Inquest Labs is another site that analyzes threat intelligence from hundreds of public, private, and internal sources. You can use it to perform IOC lookups to determine whether any obtained IOC is associated with common malware or malicious activity

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/7976ee5f_inquest.png)

### 5. AbuseIPDB

AbuseIPDB is a website that allows users to report and look up IP addresses that have been associated with abusive or malicious activity on the internet. The service is designed to help organizations and individuals identify and mitigate the risks associated with interacting with potentially malicious IP addresses. You can use the site to perform checks on IPs picked up from attachments. These IPs could indicate network traffic from C&C servers or malicious sources.

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/631cbb36_Abuseip.png)

These are a couple of examples of the types of online tools that can be used to analyze attachments. Many other similar tools are available, and the specific tool that is best for a given situation will depend on the needs and resources of the user.

## **ATTACHMENT ANALYSIS OF A SUSPICIOUS SAMPLE**

Let us look at how one would approach email attachment analysis to identify whether the file is malicious or not. Once a suspicious email is received, we can proceed to download the **.eml** file as shown in the previous scenarios.

In this case, the downloaded eml file in the ubuntu subsystem is located in `/home/rangeadmin/headers2.eml.`

We will use emlAnalyzer to carry out an analysis. You can view its options as shown

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/d26931d2_Attachment6.png)

Begin by using emlAnalyzer to view the email's metadata

```
emlAnalyzer -i headers2.eml
```

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/1182176d_Attachment4.png)

We see that the email had an attachment embedded in it.

We can extract the attachment as follows

```
emlAnalyzer -i headers2.eml --extract-all
```

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/c4358679_Attachment5.png)

With the extracted attachment, a common first step is to find the sha256sum of the document and do a quick search on the online platform to ascertain whether the attachment is malicious

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/83ad4133_Attachment9.png)

Let us load the hash into VirusTotal

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/e0aa391e_Attachment10.png)

You get the results as shown

![](https://cdn.cyberranges.com/public/user/639aee3f4ebeda001deea6c6/bf3146d3_Attachment11.png)

This confirms the document is malicious and should be discarded.

## **CONCLUSION**

In this scenario, we have covered the tools and techniques you can use to determine if an email attachment is malicious