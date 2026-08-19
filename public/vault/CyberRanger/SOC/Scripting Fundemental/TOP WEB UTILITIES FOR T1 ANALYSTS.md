## **INTRODUCTION**

In this scenario, we will be reviewing various web tools and their uses in aiding tier 1(T1) analysts' activities.

## **UTILITIES**

- VirusTotal
    
- AbuseIPDB
    
- CyberChef
    
- vx-underground
    
- CVEStalker and CVE-Trends
    

These are among the top web utilities that can be used by tier-1 analysts:

## **1. VirusTotal**

### Introduction to VirusTotal

You can access this through: [https://virustotal.com](https://virustotal.com)

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/6ff264bd_VirusTotal-Home.png)

VirusTotal is a web service for analyzing files and URLs for threats and a crowdsourced threat intelligence platform.

The service was founded in 2004 by cybersecurity company Hispasec Sistemas, acquired by Google in 2012, and transferred to Chronicle in 2018. Since then, the service has grown to be a massive collaborative platform between Chronicle, security product vendors, security researchers, and the open-source community. Today, VirusTotal is a feature-packed tool utilized in various cybersecurity-related tasks.

Threat intelligence analysts are likely to find it useful for mapping threat campaigns and threat actor infrastructures, security analysts can use it to contextualize often bare-bones alerts, forensic analysts may be able to find essential artefacts which are no longer available on compromised devices, and malware researchers have it as a library of malware from which new and old samples can be downloaded for offline studies. It is a valuable tool for the cybersecurity community and companies. VirusTotal collects information on files using contributed antivirus products, sandbox products and characterization tools. Intrusion Detection Systems (IDS) equipped with crowdsourced rules are used to monitor network traffic during sandbox execution. Sysmon logs produced during sandbox execution are scanned with crowdsourced Sigma rules. Files are also matched against crowdsourced YARA rules to identify malware attributes and binary patterns.

VirusTotal collects information on URLs using contributed URL scanners. URLs, domains, and IP addresses are matched against various contributed threat feeds and datasets. In addition to collecting lots of information on files, URLs, domains, and IP addresses, VirusTotal also stores information about how all these items are related. This is a key feature. It allows users to uncover much more information about threats. For example, a submitted malware sample may be linked with information about its command-and-control (C2) server locations, other malware it may have dropped during its execution, or URLs it has been served from.

VirusTotal exposes an extensive public API that allows users and developers to programmatically interact with the web service using hypertext transfer protocol (HTTP). Its feature-set reflects most of the web interfaces capabilities. A key is required to authenticate API requests; thus, it is only available to registered users. Some other features are available only for paying customers via VirusTotal Enterprise subscription.

The core functionality in the API revolves around three concepts: objects, collections, and relationships. Objects are items in the VirusTotal database such as files and URLs, and collections are sets of objects of common type. Relationships are two-way links that describe how objects are related to each other. For instance, a file object might be linked to a URL object by “in the wild URLs” relationship, meaning that this file has been downloaded from that URL at some point. In turn, the URL object is linked to the file object by “downloaded files” relationship, meaning that this URL has served that file at some point.

### Using VirusTotal

### Manual Alert Triage

A fictitious security alert that a SOC analyst might receive is used for this purpose.

The security alert concerns an anomaly in DNS traffic within the client network: on 19th of May 2022, multiple internal hosts have attempted to resolve a newly registered domain [judyhus19.dvrlists.com:5050](http://judyhus19.dvrlists.com:5050) in a short span of time. Domain registration is easy, cheap, and quick, and because of this threat actors tend to abuse the system profusely.

Investigating the subdomain `judyhus19.dvrlists.com:5050` with VirusTotal, we check the **Details** section which gives us the following information:

DNS Records show that it's currently hosted in Switzerland on the IP `185.19.85.178`

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/155a4d43_VirusTotal-Domain-judyhus19-dvrlists-com.png)

VirusTotal stores passive DNS replication data as well as sibling data.

Passive DNS Replication data reveals the IP address's history over time, while the sibling data section reveals a list of similar domains, subdomains and their reputational score on Virustotal.

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/6123f1e7_VirusTotal-Domain-judyhus19-dvrlists-com1.png)

Under the file relations, we can see that the domain has been used to spread a couple of malicious files.

Our interest for this scenario lies under the `ok3.vbs` file with antivirus detections that have communicated with it.

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/9f9e373a_VirusTotal-Domain-judyhus19-dvrlists-com2.png)

The file was submitted with the name `ok3.vbs` and it has a SHA256 value of `f067f8acfbfadd69d542b521cc19a1d6cf585033063c97258f61e683d7cda053`.

It is detected as malware by `Dr.Web vxCube` sandbox and 24 out of 58 antivirus engines.

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/c93f7396_VirusTotal-File-f067f8acfbfadd69d542b521cc19a1d6cf585033063c97258f61e683d7cda053.png)

VirusTotal also has more information based on Sigma, IDS and other IOC rules

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/b7ff9706_VirusTotal-File-f067f8acfbfadd69d542b521cc19a1d6cf585033063c97258f61e683d7cda0531.png)

  
  
VirusTotal also gathers noteworthy runtime behaviours from files and aggregates them into an easy-to-understand form in the **BEHAVIOR** tab.

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/3223ed91_VirusTotal-File-f067f8acfbfadd69d542b521cc19a1d6cf585033063c97258f61e683d7cda0532.png)

For example, "Files Opened" behavior May likely originate from dynamic analysis on the malware file.

Antivirus products in VirusTotal are command-line versions configured by the vendors as they see fit and perform only static analysis. For this reason, it is important to understand that antivirus engine detections in VirusTotal may vary greatly from a real-world scenario. Depending on how long it has been since the last analysis, submitting files for reanalysis may improve the results, as vendors may have updated their signatures.

VirusTotal privacy policy mentions that antivirus vendors receive submitted files for review if they are labelled as malicious by at least one other vendor. `ok3.vbs` is a recent submission. It may take some time for the other vendors to pick it up. Legitimacy of unknown files should not be judged based solely on the amount of antivirus detections in VirusTotal.

### Summary

Based on a single static IOC, it is already possible to hypothesize a scenario for the events using information from VirusTotal alone. The client was possibly targeted in a phishing campaign and a couple of employees fell for it. The employees had opened malicious documents in Microsoft Word and unknowingly allowed the execution of malicious code by enabling macros. This may have started an infection chain where malware with yet unknown capabilities was downloaded and executed on their devices, unless endpoint protection software successfully intercepted it. The security alert is highly likely a true positive and should be escalated to incident response for further investigation and remediation.

## **2. AbuseIPDB**

### Introduction to AbuseIPDB

You can access AbuseIPDB through: [https://www.abuseipdb.com](https://www.abuseipdb.com)

### What is AbuseIPDB?

AbuseIPDB is a project dedicated to helping combat the spread of hackers, spammers, and abusive activity on the Internet.

The project's mission is to help make the web space safer by providing security analysts, webmasters, system admins as well as other interested parties with a central blacklist to report and find IP addresses that have been associated with malicious activity online.

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/e9b6bfd8_AbuseIPDB-IP-address-abuse-reports-Making-the-Internet-safer-one-IP-at-a-time.png)

### Using AbuseIPDB

For this scenario, we will be using the IPs collected from our initial analysis via VirusTotal

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/84473d2c_VirusTotal-File-f067f8acfbfadd69d542b521cc19a1d6cf585033063c97258f61e683d7cda0533.png)

The IPs in question being `107.172.100.226` and `185.19.85.175` respectively.

Paste the first IP (107.172.100.226) on the search bar as shown below:

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/8d50266c_107-172-100-226-DediSpot-AbuseIPDB.png)

We instantly get a hit that the IP has been reported, a total of 5 times from 3 distinct sources.

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/d29b63e1_107-172-100-226-DediSpot-AbuseIPDB2.png)

The reports above are all from January 2022, with common categories being hacking attempts in the patterns of `Port Scanning` and `Web App Attacks`

We can also deduce the ports targetted in the scans are `442` and `80`

Port: **442/TCP**

|   |   |   |
|---|---|---|
|**Service**|**Details**|**Source**|
|**cvc_hostd**|**cvc_hostd**|IANA|
|**cvc_hostd**|**_**|SANS|

In an investigation scenario, one may be able to determine the form of attacks under the comment section where reporters attach IOCs and other forms of informational content from using AbuseIP**DB.**

Other Features included in AbuseIPDB may include :

- API Integration with Fail2Ban, Suricata, Splunk, CSF and ArGoSoft
    
- IP tool services, Subnet Calculator, IP format Converter, Bulk IP checker, PING service and DNS lookup capabilities.
    

## **3. CVE Crowd and CVE Shield**

You can access the site through:

- [https://cvecrowd.com](https://cvecrowd.com)
    
- [https://cveshield.com](https://cveshield.com)
    

### Introduction to CVE Crowd

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/f412a2af_CVE-Crowd-Currently-Discussed-CVEs-in-the-Fediverse-10-22-2024_09_58_AM.png)

[CVECrowd.com](http://CVECrowd.com) is a platform designed to provide comprehensive insights into Common Vulnerabilities and Exposures (CVEs). It serves as a valuable resource for security professionals, including SOC analysts, by aggregating and analyzing vulnerability data.

### About

The site offers a user-friendly interface that allows users to search for specific CVEs, view detailed descriptions, and understand the potential impact of vulnerabilities on their systems. It also includes features like trending vulnerabilities, which can help analysts stay updated on the most critical threats in real time. The platform emphasizes community engagement, allowing users to contribute insights and share experiences related to specific vulnerabilities.

### Utility for SOC Analysts

For SOC analysts, [CVECrowd.com](http://CVECrowd.com) is particularly handy as it provides a centralized location for vulnerability information, enabling them to quickly assess risks associated with their organization's assets. The ability to track trending vulnerabilities helps analysts prioritize their response efforts and allocate resources effectively. Additionally, the community-driven aspect fosters collaboration and knowledge sharing, which is essential in the fast-evolving landscape of cybersecurity threats.

### Introduction to CVEShield

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/7541ebff_CVEShield-10-22-2024_10_04_AM.png)

[CVEShield.com](http://CVEShield.com) is another essential tool for cybersecurity professionals, focusing on providing real-time alerts and insights related to CVEs. It aims to enhance the security posture of organizations by offering timely information about vulnerabilities that could affect their systems.

### About

The platform features a robust alert system that notifies users about new vulnerabilities as they are disclosed. CVEShield.com also provides detailed analysis and recommendations for mitigating risks associated with specific CVEs. This proactive approach helps organizations stay ahead of potential threats by ensuring they are informed about vulnerabilities that could impact their operations.

### Utility for SOC Analysts

SOC analysts can greatly benefit from [CVEShield.com](http://CVEShield.com) as it allows them to receive immediate notifications about vulnerabilities relevant to their environment. This capability enables them to respond swiftly to emerging threats, conduct timely assessments, and implement necessary security measures. The detailed analysis and mitigation recommendations further empower analysts to make informed decisions, enhancing their overall effectiveness in protecting their organization from cyber threats.

In summary, both [CVECrowd.com](http://CVECrowd.com) and [CVEShield.com](http://CVEShield.com) are invaluable resources for SOC analysts, providing essential information and tools to manage vulnerabilities effectively and maintain a strong security posture.

## **4. CyberChef**

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/2447eec4_To-Base64-CyberChef.png)

You can access CyberChef by visiting [https://gchq.github.io/CyberChef/](https://gchq.github.io/CyberChef/)

### The Cyber Swiss Army Knife

CyberChef is a simple, intuitive web app for carrying out all manner of "Cyber" operations within a web browser. These operations include simple encoding like XOR and Base64, more complex encryption like AES, DES and Blowfish, creating binary and hexdumps, compression and decompression of data, calculating hashes and checksums, IPv6 and X.509 parsing, changing character encodings, and much more.

The tool is designed to enable both technical and non-technical analysts to manipulate data in complex ways without having to deal with complex tools or algorithms. It was conceived, designed, built and incrementally improved by an analyst in their 10% innovation time over several years.

CyberChef usage has been covered within the [Introduction To CyberChef](https://app.cyberranges.com/scenario/61d523f216e4af000762395b) scenario.

## **5. VX-UNDERGROUND**

![](https://cdn.cyberranges.com/public/user/627cc422574e500007cc305f/e7e8f765_vx-underground.png)

VX-Undeground is accessible using [https://vx-underground.org](https://vx-underground.org)

VX-Underground can only be termed as the Internet Archive for Information Security Analysts, with its vast collection of

- Malware Source Codes for Analysts
    
- AntiVirus Technical Papers
    
- Archive for Random Security Papers
    
- ICS SCADA Papers
    
- Linux Papers
    
- Windows Papers
    
- Vast Collection of Malware Samples
    
- APT News collection
    

### Usage

One can use VX-Underground for

- Training on malware analysis by using the provided malware samples and performing both static and dynamic analysis,
    
- As a T1 analyst, one may come across a new malware sample from the SIEMs and wish to report it, this allows for more analysts to get their hands on it and kickstart further analysis on the same.
    
- While it's an archive, it provides more than sufficient resources for an analyst to learn more about APTs as well as other threat actors in depth.
    

Through the scenario, we have covered a number of web utilities that might come in handy for Information Security Analysts in their day-to-day activities.

We do hope that you have learnt a thing or two!