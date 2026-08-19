Domain data is a critical source of Cyber Threat Intelligence (CTI), offering direct insight into threat actor infrastructure and behavior. Proactively identifying and mitigating threats often depends on the effective collection and analysis of this data. This guide provides a practical overview of methods for domain-based CTI collection, covering essential tools and services such as WHOIS, urlscan.io, Lookyloo, VirusTotal, Shodan, and Maltego to enhance an organization's security posture.

By collecting and analyzing information about domains, organizations can proactively identify and mitigate cyber threats before they cause harm. In this context, understanding the methods and tools used for collecting CTI via domains is critical for any organization seeking to enhance its security posture.

## **HOW CAN YOU COLLECT CYBER THREAT INTEL VIA DOMAINS?**

A domain investigation typically starts with foundational data to understand its registration and ownership before moving to its live behavior and reputation. The following sections are organized to reflect this workflow.

## **Foundational Intelligence: Registration and Ownership**

The first step in analyzing a domain is to query its registration records. This data reveals who owns the domain, when it was created, and the registrar involved, which can provide immediate indicators of malicious intent, such as a very recent registration date.

### **WHOIS Data**

WHOIS is a protocol used to query databases of domain registration data. By querying WHOIS databases, organizations can gather information about the owner of a domain, the domain registrar, and the creation and expiration dates of the a domain. This information can be useful for identifying potential threat actors and tracking the lifecycle of a domain. There are several tools available for querying WHOIS data, including WHOIS Lookup, DomainTools, and ICANN WHOIS.

![](https://cdn.cyberranges.com/public/user/6438f992d3eed4001ee08493/d43a3bfd_whois.png)

When you search a domain on WHOIS domain lookup, you can gather various pieces of information about the domain, including the domain information, registrant contact, administrative contact, and technical contact. Here's a breakdown of what each of these modules contains and why this information is important in cybersecurity:

- **Domain Information:** This module contains basic information about the domain, such as the domain name, registration date, expiration date, and the name of the domain registrar. This information can be useful for understanding the domain's lifecycle and ownership, which can help identify potential risk factors.
    

![](https://cdn.cyberranges.com/public/user/6438f992d3eed4001ee08493/31fd09c1_domaininfo.png)

> |   |   |
> |---|---|
> ||**Key Point: Registration Date as an Indicator**|
> 
> One of the most valuable pieces of information in a WHOIS record is the domain's creation date. Threat actors often use newly registered domains for phishing campaigns or malware distribution. A domain created within the last few hours, days, or weeks should be treated with a high degree of suspicion.

- **Registrant Contact:** This module contains contact information for the person or organization that registered the domain, including the name, email address, phone number, and mailing address. This information can be useful for understanding who is responsible for the domain and for contacting them if there are issues related to the domain.
    

![](https://cdn.cyberranges.com/public/user/6438f992d3eed4001ee08493/92a4f195_contact.png)

- **Administrative Contact:** This module contains contact information for the person or organization responsible for managing the domain, including the name, email address, phone number, and mailing address. This information can be useful for understanding who is responsible for managing the technical aspects of the domain, such as DNS configuration and website hosting.
    

![](https://cdn.cyberranges.com/public/user/6438f992d3eed4001ee08493/d9faafc7_admin.png)

- **Technical Contact:** This module contains contact information for the person or organization responsible for managing the technical aspects of the domain, including the name, email address, phone number, and mailing address. This information can be useful for understanding who is responsible for configuring the domain's technical security.
    

![](https://cdn.cyberranges.com/public/user/6438f992d3eed4001ee08493/ff471e31_technical.png)

> |   |   |
> |---|---|
> ||**Watch out for this: WHOIS Privacy Protection**|
> 
> Many domain registrars offer privacy services that redact the registrant's personal information from public WHOIS records, replacing it with the details of a proxy service. While this is a legitimate service, it is also frequently used by threat actors to hide their identities. If you encounter a privacy-protected domain, it can be an obstacle, but you may still be able to pivot your investigation using other data points, such as the name servers or hosting IP address.

> |   |   |
> |---|---|
> ||**Easy to Confuse: WHOIS vs. DNS Records**|
> 
> WHOIS records contain information about the **ownership** and registration of a domain (the "who"). DNS records, on the other hand, contain information about the **location** and technical configuration of a domain, such as its IP address (the "where"). Both are critical for an investigation, but they answer different questions.

### **ICANN Lookup**

ICANN (Internet Corporation for Assigned Names and Numbers) is the non-profit organization responsible for managing the domain name system (DNS). As the central authority, its lookup tool provides an authoritative search of the WHOIS database, containing information about the registrant, administrative contact, and technical contact for each domain.

An ICANN lookup allows you to retrieve official information about a domain, including the owner, registration and expiration dates, and contact details. This information is crucial for investigating potential threats associated with a domain, such as phishing, malware distribution, or other cyber attacks, by providing a verified starting point.

> |   |   |
> |---|---|
> ||**Reflection Point:** After finding a suspicious, newly registered domain with privacy-protected WHOIS data, what other data points from the initial lookup could you use to pivot your investigation?|

_Model Answer: Even with privacy protection, a WHOIS record provides the domain registrar and name servers. An analyst could investigate if the registrar or hosting provider is known for abuse. They could also perform a reverse search on the name servers or hosting IP to see if other malicious domains are using the same infrastructure, a technique known as infrastructure pivoting._

## **Behavioral Analysis: Live Website Scanning**

After reviewing registration data, the next step is to understand what a domain does when accessed. Live scanning tools analyze a website's active content, structure, and behavior in a sandboxed environment, revealing its true function and potential threats without exposing the analyst's network to risk.

### [urlscan.io](http://urlscan.io)

[urlscan.io](http://urlscan.io) collects domain threat intelligence by scanning and analyzing websites for potential threats. By providing details about a website's infrastructure, technologies, and HTTP response headers, [urlscan.io](http://urlscan.io) can help users identify potential vulnerabilities, such as outdated software or misconfigured web servers. It can also be used to search for related websites and IP addresses, which can help identify potential threat actors and attack surfaces.

![](https://cdn.cyberranges.com/public/user/6438f992d3eed4001ee08493/e183b34d_urlscanpng.png)

> |   |   |
> |---|---|
> ||**Key Point: Safe, Sandboxed Analysis**|
> 
> Tools like urlscan.io are essential because they allow you to "visit" a potentially malicious website and observe its behavior without any risk to your own computer or network. The scan is performed on a remote, disposable virtual machine, and the results, including a screenshot, DOM content, and network requests, are presented in a safe report.

### **Lookyloo**

Lookyloo is particularly useful for untangling complex, malicious web activity. It collects domain threat intelligence by tracking a website's redirection chain and providing a visual representation of the interactions between different sites. By tracking this chain, users can identify potentially malicious activity, such as phishing or malware distribution, that might be hidden behind legitimate-looking domains. Lookyloo can also submit websites to VirusTotal for malware scanning, which can provide additional insight into a website's potential threats.

![](https://cdn.cyberranges.com/public/user/6438f992d3eed4001ee08493/c2758cc6_lookyloo.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it more valuable for an analyst to see a full redirection chain from a tool like Lookyloo, rather than just the final landing page provided by urlscan.io?|

_Model Answer: A redirection chain reveals the entire infrastructure used in an attack. Threat actors often use a series of compromised or temporary domains to obscure the final destination. Analyzing the full chain can uncover additional malicious domains, tracking services, and the different stages of the attack (e.g., filtering victims before sending them to the final phishing page), providing much richer intelligence than just the final URL._

## **Reputation and Malware Scanning**

Once you have an understanding of a domain's registration and behavior, it is important to check its reputation against known threat data. Reputation services aggregate threat intelligence from a global network of sensors to determine if a domain or IP address is associated with malicious activity.

### **VirusTotal**

VirusTotal is a free online tool that allows users to scan domains and files for malware using multiple antivirus engines. The platform also offers a domain analysis feature that provides information about the IP address associated with a domain, as well as any malicious activity associated with that IP address, based on historical data.

![](https://cdn.cyberranges.com/public/user/6438f992d3eed4001ee08493/aa0d6a33_domain.png)

### **Domain Reputation Services**

Beyond individual scans, broader domain reputation services provide a wealth of information about domains and their associated IP addresses. These services use a variety of techniques, such as analyzing domain registration data, monitoring DNS requests, and scanning websites for malware, to identify potential threats. By subscribing to a domain reputation service, organizations can receive alerts when a domain associated with their network is flagged as potentially malicious. They can also use these services to proactively monitor their own domains for signs of compromise.

## **Infrastructure and Device Discovery**

Understanding the visible infrastructure behind a domain provides another layer of intelligence. This includes identifying the types of servers, services, and devices that are publicly accessible, which can reveal potential vulnerabilities.

### **Shodan**

Shodan is a search engine that allows users to search for internet-connected devices, including the servers hosting a domain. By searching for a domain on Shodan, users can gain insight into the technology used by the domain, such as web servers, IoT devices, or open ports. This information can be useful for identifying potential vulnerabilities or misconfigurations that could serve as attack surfaces.

![](https://cdn.cyberranges.com/public/user/6438f992d3eed4001ee08493/a59738f5_shodan.png)

## **Data Aggregation and Open-Source Intelligence**

Effective CTI relies on connecting disparate pieces of information. OSINT tools aggregate data from public sources to build a comprehensive picture of a domain, its owner, and its relationship to other entities, which can reveal connections that are not obvious from a single source.

### **Maltego**

Maltego is a popular open-source intelligence (OSINT) tool that allows users to visualize and analyze relationships between domains, IP addresses, and other entities. Maltego offers a variety of data sources, including WHOIS records, social media profiles, and web search results. The platform also includes a range of data transformation tools that allow users to extract and visualize relevant information. On the figure below we are able to see by just using maltego we can get some of the emails associated with facebook.com

![](https://cdn.cyberranges.com/public/user/6438f992d3eed4001ee08493/98cfe325_maltego.png)

### **Open-Source Intelligence (OSINT)**

Beyond specialized tools, general OSINT refers to gathering intelligence from publicly available information. By searching for mentions of a domain on social media, forums, or other public sources, organizations can gain insights into how the domain is being used and whether it is associated with malicious activity. For example, if a domain is mentioned in a forum post about a phishing campaign, this could be a strong indicator that the domain is being used for malicious purposes. There are several tools available for conducting OSINT research, including the aforementioned Maltego, as well as SpiderFoot and Recon-ng.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Active vs. Passive OSINT**|
> 
> **Passive OSINT** involves collecting information from public sources without directly interacting with the target. This includes searching public records, social media, and forums. **Active OSINT**, on the other hand, involves direct interaction, such as scanning a website or connecting to a port. While active techniques can provide more detailed information, they also carry the risk of alerting the target to your investigation.

> |   |   |
> |---|---|
> ||**Reflection Point:** When using OSINT tools like Maltego that pull data from many different sources (social media, WHOIS, web pages), what challenges might you face in determining the reliability of the information you find?|

_Model Answer: A major challenge is data verification. Information from public sources can be outdated, intentionally misleading, or simply incorrect. An analyst must cross-reference findings from multiple, independent sources to build confidence. Another challenge is context; a piece of data might be technically accurate but irrelevant or misinterpreted without understanding the full picture. Tools like Maltego help visualize connections, but the analyst must still critically evaluate the quality of each data point._

## **Internal Network Intelligence**

In addition to external sources, an organization's internal logs provide a unique and valuable perspective on domain activity, showing how threats are interacting directly with the network.

### **DNS Logs**

DNS logs are a valuable source of data for CTI collection. By analyzing DNS logs, organizations can identify which domains are being accessed by their network and which IP addresses are associated with those domains. This information can be used to identify potential threats, such as domains that are known to be associated with malware or phishing campaigns. DNS logs can be collected using tools like syslog-ng or Graylog, which can parse the logs and generate reports that highlight suspicious activity.

> |   |   |
> |---|---|
> ||**Watch out for this: DNS-over-HTTPS (DoH)**|
> 
> While internal DNS logs are incredibly valuable, the increasing adoption of DNS-over-HTTPS (DoH) can create blind spots. DoH encrypts DNS queries and sends them over port 443, making them indistinguishable from normal web traffic. This means that if clients on your network are using DoH, their DNS queries may not appear in your internal logs, limiting your visibility.

## **Best Practices When Collecting C.T.I via Domains**

To ensure the collected intelligence is accurate, relevant, and actionable, it's important to follow a structured approach. The following best practices provide a framework for conducting effective domain-based CTI collection:

1. **Use multiple sources:** It's important to gather CTI from multiple sources to get a comprehensive view of potential threats. Use a combination of tools and techniques, such as WHOIS record analysis, DNS record analysis, SSL certificate analysis, and passive DNS analysis, to get a complete picture of a domain's infrastructure and potential threats.
    
2. **Verify information**: Always verify the CTI you collect to ensure its accuracy and reliability. Check multiple sources to confirm information and look for inconsistencies or discrepancies that could indicate potential errors or inaccuracies.
    
3. **Keep up-to-date**: CTI can change quickly, so it's important to keep your information up-to-date. Set up alerts or notifications to stay informed of any changes or updates to the domains you're monitoring.
    
4. **Focus on relevance:** Not all CTI will be relevant to your organization or specific threat landscape. Focus on gathering information that is relevant to your business and the types of threats you're most likely to encounter.
    
5. **Protect privacy:** When collecting CTI, be mindful of any personal or sensitive information that may be included in the data. Take steps to protect privacy and ensure that any data you collect is handled securely and in compliance with relevant laws and regulations.
    

# **CONCLUSION**

Effective domain-based threat intelligence relies on a structured, multi-faceted approach. This process begins with foundational registration data from WHOIS and ICANN lookups, progresses to behavioral analysis with tools like urlscan.io and Lookyloo, and is enriched with reputation checks from services like VirusTotal and infrastructure discovery via Shodan. By correlating these findings with broader OSINT and internal DNS logs, analysts can build a comprehensive profile of a domain's threat potential. Ultimately, the key takeaway is that no single tool is sufficient. Combining these methods transforms isolated data points into actionable intelligence, enabling organizations to proactively identify and neutralize threats before they escalate.