## **INTRODUCTION**

Effectively managing cyber threats requires a structured approach to operationalize vast amounts of data into actionable intelligence. Cyber Threat Intelligence (CTI) frameworks, such as the Diamond Model, Cyber Kill Chain, and MITRE ATT&CK, provide the essential methodologies for analyzing adversary behaviors and attack patterns. Complementing these are CTI platforms like ThreatConnect and Recorded Future, which are the software solutions used to aggregate, analyze, and disseminate this intelligence. A proficient understanding of how to leverage both frameworks and platforms enables security teams to move from a reactive to a proactive defense, systematically identifying threats, assessing risk, and mitigating attacks more effectively.

> |   |   |
> |---|---|
> ||**Key Point: Frameworks are the "How," Platforms are the "Where"**|
> 
> Think of CTI frameworks as the methodologies and mental models for how to analyze threats. CTI platforms are the software tools where you execute that analysis by aggregating and managing the data.

## **CYBER THREAT INTELLIGENCE FRAMEWORKS**

To make sense of the vast and chaotic landscape of cyber threats, security professionals rely on established frameworks to structure their analysis and response.

### **Frameworks for Modeling Attacks**

These frameworks are used to describe and understand the lifecycle and stages of a cyber attack.

#### **1: Cyber Kill Chain**:

This framework describes the stages of a cyber attack, from initial reconnaissance to exfiltration of data. By understanding each stage of the attack, organizations can better defend against it and prevent it from progressing to the next stage.

The framework was developed by Lockheed Martin as a way to help organizations better understand and defend against advanced persistent threats (APTs). The Cyber Kill Chain consists of seven stages, which are as follows:

![](https://cdn.cyberranges.com/public/user/63f5f893d63345001e571653/70381e64_THE-CYBER-KILL-CHAIN-bodypngpc-adaptive1920medium.png)

1. **Reconnaissance**: The attacker gathers information about the target organization, such as its infrastructure, systems, and employees.
    
2. **Weaponization**: The attacker creates or acquires a weapon, such as a malware payload, and combines it with a delivery mechanism, such as an email attachment or a malicious link.
    
3. **Delivery**: The attacker sends the weapon to the target, often through a phishing email or social engineering.
    
4. **Exploitation**: The weapon is executed on the target's system, taking advantage of a vulnerability or weakness in the system's defenses.
    
5. **Installation**: The attacker gains a foothold in the system, allowing them to establish persistence and move laterally through the network.
    
6. **Command and Control (C2)**: The attacker sets up a communication channel with the compromised system, allowing them to remotely control it and extract information.
    
7. **Actions on Objectives**: The attacker achieves their ultimate goal, such as stealing data, disrupting operations, or causing damage to the target organization.
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Cyber Kill Chain vs. Diamond Model**|
> 
> The **Cyber Kill Chain** describes a chronological sequence of an attack from start to finish (a _process_ view). The **Diamond Model**, in contrast, analyzes the four core components of any single intrusion event and their relationships to one another (an _event_ view). They are often used together to first map the attack timeline and then deconstruct specific events within it.

#### **2: MITRE ATT&CK:**

MITRE ATT&CK (Adversarial Tactics, Techniques, and Common Knowledge) is a framework that provides a detailed catalog of tactics, techniques, and procedures (TTPs) used by threat actors during cyber attacks. It was developed by MITRE Corporation as a way to help organizations understand and defend against advanced persistent threats (APTs) and other sophisticated cyber threats.

The ATT&CK framework is organized into two main sections:

**Tactics:** The tactics represent the objectives of an attack. There are eleven tactics, including initial access, execution, persistence, privilege escalation, defense evasion, credential access, discovery, lateral movement, collection, exfiltration, and command and control.

**Techniques:** The techniques represent the specific methods used by attackers to achieve their objectives. There are hundreds of techniques organized under each of the eleven tactics.

The figure below shows the Tactics and Techniques.

![](https://cdn.cyberranges.com/public/user/63f5f893d63345001e571653/70d2cebb_mitre.png)

> |   |   |
> |---|---|
> ||**Key Point: ATT&CK is a Knowledge Base, Not a Sequence**|
> 
> Unlike the Cyber Kill Chain, which describes a linear progression, MITRE ATT&CK is a comprehensive library of observed adversary behaviors (TTPs). It's used to model threats, assess defensive coverage, and improve detection based on real-world intelligence.

> |   |   |
> |---|---|
> ||**Reflection Point:** How would you decide whether to use the Cyber Kill Chain or the MITRE ATT&CK framework when analyzing a specific breach report?|

_Model Answer: I would use the Cyber Kill Chain first to establish a high-level, sequential timeline of the breach—from initial recon to final objective. Then, I would use the MITRE ATT&CK framework to dive deeper into each stage, mapping the specific adversary techniques (e.g., T1566.001 for Phishing, T1059.001 for PowerShell execution) to understand the "how" of the attack and identify gaps in our defenses._

### **Frameworks for Analyzing Intrusions**

These frameworks are used to deconstruct an event or intrusion to understand the relationships between its components.

#### **3: Diamond Model of Intrusion Analysis:**

This framework breaks down cyber attacks into four components: adversary, capability, infrastructure, and victim. By analyzing each of these components, organizations can better understand the tactics, techniques, and procedures (TTPs) used by cybercriminals and develop more effective countermeasures.

The four elements are described below:

![](https://cdn.cyberranges.com/public/user/63f5f893d63345001e571653/bcf4e0a3_diamond-model.jpg)

_image courtesy of hawkeye_

1. **Adversary**: This element refers to the individual or group responsible for the cyber attack. It includes their motivation, objectives, tactics, techniques, and procedures (TTPs), as well as their level of sophistication and resources.
    
2. **Infrastructure**: This element refers to the systems and networks used by the adversary to carry out the attack. This includes the tools and techniques used for reconnaissance, exploitation, command and control, and exfiltration.
    
3. **Capability**: This element refers to the adversary's technical abilities and knowledge. This includes their understanding of vulnerabilities, exploits, and defenses, as well as their ability to create or modify tools and techniques.
    
4. **Victim**: This element refers to the target of the attack, including their vulnerabilities, defenses, and security posture.
    

#### **4: The Pyramid of Pain:**

This framework describes the hierarchy of indicators of compromise (IOCs) and other forensic artifacts. By focusing on high-value IOCs, organizations can better prioritize their response and more effectively defend against cyber threats.

The IOCs can be classified into two types - **automation/traditional and behavioral-based detection.**

**Traditional automation** **IOCs** are indicators of compromise that can be detected and blocked using automated security tools. These types of IOCs typically involve static information that can be easily identified and associated with known malicious activity. Some examples of traditional automation IOCs include:

- **Hash values:** These are unique identifiers that are generated based on the contents of a file. By comparing the hash value of a file to a database of known malicious hashes, security tools can quickly identify and block files that are associated with malware.
    
- **IP addresses**: These are numerical identifiers assigned to devices on a network. Malicious IP addresses can be quickly identified and blocked by security tools to prevent connections to known bad actors.
    
- **Domain names:** These are human-readable names that are associated with IP addresses. Malicious domain names can be blocked by security tools to prevent connections to known bad actors.
    

**Behavioral-based detection IOCs**, on the other hand, involve analyzing patterns of behavior to identify indicators of compromise. These types of IOCs are often more difficult to automate, as they involve more complex analysis of network and system activity. Some examples of behavioral-based detection IOCs include:

- **Artifacts related to networks/hosts**: These can include logs of network activity, such as connections to known malicious IP addresses or domains, or unusual patterns of traffic.
    
- **Tools used**: Malicious actors often use specific tools or techniques to carry out attacks. By identifying these tools or techniques, security teams can more effectively detect and block future attacks.
    
- **TTPs employed**: TTPs are the tactics, techniques, and procedures used by attackers to achieve their goals. By analyzing patterns of behavior across multiple attacks, security teams can identify common TTPs and develop more effective countermeasures.
    

The figure below shows the pyramid of pain:

![](https://cdn.cyberranges.com/public/user/63f5f893d63345001e571653/b1c1754b_0105-CS-Pyramid-Graphic-1024x648.png)

_image courtesy of criticalstart_

> |   |   |
> |---|---|
> ||**Key Point: Focus on the Top of the Pyramid**|
> 
> The strategic value of the Pyramid of Pain is its guidance to prioritize detection and response efforts. Focusing on an adversary's TTPs (the top) is far more effective and costly for them than simply blocking hash values or IP addresses (the bottom), which they can change with minimal effort.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is focusing on an adversary's TTPs more strategically valuable than blocking their known malicious IP addresses?|

_Model Answer: Blocking an IP address is a temporary fix because an adversary can easily switch to a new one with minimal cost or effort. Focusing on their TTPs—such as their specific method of PowerShell abuse or persistence—forces them to fundamentally change their tradecraft. This is much more difficult, time-consuming, and costly for them, making it a more durable and effective defense._

### **Frameworks for Organizing and Sharing Intelligence**

These frameworks focus on the standardization, collection, and management of threat data.

#### **5: Structured Threat Information eXpression (STIX):**

This framework provides a standardized language for sharing cyber threat intelligence. By using STIX, organizations can more easily share and collaborate on threat intelligence, enabling them to better defend against cyber threats.

STIX is designed to provide a common language for sharing information about cyber threats, including indicators of compromise (IOCs), tactics, techniques, and procedures (TTPs), and other relevant data. It uses a structured format based on the Extensible Markup Language (XML) to enable automated processing and analysis of threat intelligence data.

STIX consists of several components:

1. **STIX Core:** This is the main component of STIX and provides a structured language for describing cyber threat intelligence.
    
2. **STIX Indicators:** This component provides a standard format for representing IOCs, such as IP addresses, domain names, and file hashes.
    
3. **STIX Cyber Observables**: This component provides a standard format for representing cyber-related objects, such as files, registry keys, and network connections.
    
4. **STIX Threat Actor**: This component provides a standard format for representing threat actors, including their motivation, capabilities, and TTPs.
    
5. **STIX TTP**: This component provides a standard format for representing TTPs used by threat actors, such as spear-phishing, remote access tools, and command and control infrastructure.
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: STIX vs. a CTI Platform**|
> 
> STIX is not a tool or platform; it is a standardized **language and format** for structuring and sharing threat intelligence. A CTI platform is the **software application** that consumes, produces, or exchanges data written in the STIX format. Think of STIX as the grammar and vocabulary, and the platform as the word processor.

#### **6: Open Source Threat Intelligence (OSINT) Framework**:

The Open Source Threat Intelligence (OSINT) Framework is a collection of tools and techniques for gathering and analyzing publicly available information to generate actionable threat intelligence. The framework is designed to support the collection and analysis of information from a wide range of sources, including social media, blogs, forums, and other open-source platforms.

This framework provides a structured approach to collecting and analyzing open-source intelligence (OSINT) for threat intelligence purposes. By using this framework, organizations can leverage publicly available information to better understand the cyber threat landscape.

Here are some of the most popular OSINT tools.

1. **Maltego**: Maltego is a data visualization tool used to gather and analyze information about individuals, organizations, and networks. It can be used for OSINT investigations, network reconnaissance, and threat intelligence gathering.
    
2. **Spiderfoot**: Spiderfoot is an open-source OSINT automation tool that allows users to collect and analyze data from a wide range of sources, including social media platforms, public records, and dark web sites. It can be used for reconnaissance and threat intelligence gathering.
    
3. **Intelligence X:** Intelligence X is a search engine that allows users to search for information across multiple data sources, including pastes, data leaks, and dark web sites. It can be used for OSINT investigations and threat intelligence gathering.
    
4. **Spyse:** Spyse is a cybersecurity search engine that allows users to search for information about IP addresses, domain names, and SSL certificates. It can be used for reconnaissance and threat intelligence gathering.
    
5. **BuiltWith**: BuiltWith is a web technology profiler that allows users to identify the technologies and frameworks used by a website. It can be used for reconnaissance and identifying potential vulnerabilities in web applications.
    
6. **Shodan**: Shodan is a search engine that allows users to search for internet-connected devices and systems, including webcams, routers, and servers. It can be used for reconnaissance and identifying potential attack surfaces and vulnerabilities.
    

#### **7: Cyber Threat Intelligence Matrix (CTIM)**:

This framework provides a structured approach to organizing and prioritizing threat intelligence. By using CTIM, organizations can better understand the potential impact of a cyber threat and prioritize their response accordingly.

The Cyber Threat Intelligence Matrix (CTIM) also provides a structured approach to organizing and analyzing threat intelligence data. The CTIM is a two-dimensional matrix that classifies threat intelligence data based on two criteria: the type of intelligence and the stage of the attack lifecycle.

Understanding these diverse frameworks is the first step. Adopting them provides tangible benefits that directly enhance an organization's defensive capabilities.

## **BENEFITS OF CYBER THREAT INTELLIGENCE FRAMEWORKS**

Cyber threat intelligence (CTI) frameworks offer several benefits to organizations looking to improve their security posture and defend against cyber threats. Some of the benefits of using CTI frameworks include:

1. **Standardization**: CTI frameworks provide a standardized approach to collecting, analyzing, and disseminating threat intelligence. By using a common language and methodology, organizations can more easily share and collaborate on threat intelligence, enabling them to better defend against cyber threats.
    
2. **Efficiency**: CTI frameworks enable organizations to automate the collection, analysis, and dissemination of threat intelligence. This reduces the time and effort required to manually collect and analyze threat intelligence, enabling organizations to respond more quickly to security incidents.
    
3. **Prioritization**: CTI frameworks provide a structured approach to prioritizing threats, enabling organizations to focus their resources on the most significant threats. By identifying high-priority threats, organizations can develop more effective strategies for mitigating those threats and minimizing their impact.
    
4. **Contextualization**: CTI frameworks provide context around cyber threats, enabling organizations to better understand the motivations and tactics of cyber criminals. By understanding the context of a cyber threat, organizations can develop more effective countermeasures and better defend against future attacks.
    
5. **Collaboration**: CTI frameworks facilitate collaboration between different organizations and security teams. By sharing threat intelligence, organizations can benefit from the knowledge and expertise of others, enabling them to better defend against cyber threats.
    

## **CYBER THREAT INTELLIGENCE PLATFORMS**

While frameworks provide the conceptual models for understanding threats, platforms are the operational tools that enable the collection, analysis, and management of threat data at scale.

Cyber threat intelligence (CTI) platforms are software solutions that enable organizations to collect, analyze, and share information about potential cyber threats. CTI platforms are designed to help organizations proactively identify and mitigate cyber threats by providing them with up-to-date intelligence on emerging threats, vulnerabilities, and indicators of compromise.

There are a variety of cyber threat intelligence (CTI) platforms available that can help organizations collect, analyze, and share threat intelligence. Here is an overview of some of the most common CTI platforms:

1. **Commercial CTI platforms**: These are commercially available CTI platforms that offer a range of capabilities, including threat data collection, analysis, and sharing. Examples of commercial CTI platforms include Anomali, Recorded Future, and ThreatConnect.
    
2. **Open-source CTI platforms**: These are open-source CTI platforms that are available for free and can be customized to meet an organization's specific needs. Examples of open-source CTI platforms include MISP and OpenCTI.
    
3. **Threat intelligence feeds**: These are subscription-based services that provide organizations with access to a curated list of indicators of compromise (IOCs), including IP addresses, domains, and hashes. Examples of threat intelligence feeds include IBM X-Force Exchange and Palo Alto Networks WildFire.
    

> |   |   |
> |---|---|
> ||**Watch out for this: Intelligence is More Than Just a Data Feed**|
> 
> Subscribing to a threat feed or purchasing a CTI platform is not a substitute for an intelligence program. Raw data from feeds must be analyzed, contextualized for your specific environment, and validated by human analysts. Without this crucial analysis step, data is just noise, not actionable intelligence.

Cyber threat intelligence from the above tools will in most cases be used by a Security Information and Event Management (SIEM) tool to enrich events and detections.

## **EXAMPLES OF CTI PLATFORMS BEING USED TODAY IN CYBERSECURITY**

**ThreatConnect**: It is a platform that provides a suite of tools for intelligence analysts and security teams. It has an extensive library of threat data that can be used to identify, analyze, and respond to cyber threats.

**Recorded Future**: It is a platform that uses machine learning and AI to collect, analyze, and disseminate threat intelligence. It provides real-time intelligence and analytics to help organizations identify and respond to threats.

**Anomali**: It is a platform that provides threat intelligence and analytics to help organizations detect, investigate, and respond to threats. It uses machine learning and AI to identify threats and provide insights to security teams.

**Intel471**: It is a platform that provides threat intelligence and analysis to help organizations understand the threat landscape and develop effective strategies to mitigate risks. It offers actionable intelligence that can be used to identify and respond to cyber threats.

## **BENEFITS OF CYBER THREAT INTELLIGENCE PLATFORMS**

There are several benefits that cyber threat intelligence (CTI) platforms can provide to organizations. Here are some of the most significant benefits:

1. **Improved threat detection:** CTI platforms can help organizations detect potential cyber threats more quickly and accurately by providing real-time information about emerging threats, vulnerabilities, and indicators of compromise.
    
2. **Enhanced incident response**: CTI platforms can help organizations respond to cyber threats more effectively by providing actionable intelligence that can be used to develop and implement an incident response plan.
    
3. **Better situational awareness**: CTI platforms can provide organizations with a comprehensive view of the cyber threat landscape, enabling them to better understand the potential risks and vulnerabilities they face.
    
4. **Cost savings:** By providing organizations with a more efficient and effective way to detect and respond to cyber threats, CTI platforms can help organizations save money on security-related expenses.
    
5. **Collaboration and information sharing**: CTI platforms can facilitate collaboration and information sharing between organizations, enabling them to work together to better defend against cyber threats.
    
6. **Compliance**: CTI platforms can help organizations comply with regulations and standards related to cyber security, such as the General Data Protection Regulation (GDPR) and the Payment Card Industry Data Security Standard (PCI DSS).
    

The benefits of CTI platforms are compelling, but realizing them requires more than just purchasing software; it depends on disciplined implementation and operation.

## **BEST PRACTICES WHILE USING CTI PLATFORMS AND FRAMEWORKS**

To maximize the return on investment and operational effectiveness of CTI programs, organizations should adhere to a set of established best practices.

1. **Choose the right platform**: Select a CTI platform that meets the needs of your organization, taking into account factors such as the volume and type of threat intelligence you need to manage, your budget, and your technical capabilities.
    
2. **Ensure data quality**: To ensure the accuracy and reliability of your threat intelligence data, establish processes to validate and verify the data from your sources, and ensure that the data is relevant and up-to-date.
    

> |   |   |
> |---|---|
> ||**Watch out for this: The "Garbage In, Garbage Out" Principle**|
> 
> The effectiveness of your entire CTI program hinges on the quality of your intelligence sources. Relying on unvetted or irrelevant data feeds will lead to a high volume of false positives, waste analyst time, and erode trust in the security team's capabilities. Always prioritize data quality and relevance over sheer quantity.

1. **Integrate with existing systems**: Ensure that your CTI platform can integrate with your existing security systems, such as your security information and event management (SIEM) solution, to provide a unified view of your security posture.
    
2. **Develop processes for analysis and dissemination**: Develop processes for analyzing and disseminating threat intelligence to the appropriate stakeholders in your organization. This may involve developing standard operating procedures (SOPs) for handling different types of threats, and establishing protocols for sharing intelligence with external partners, such as industry peers or law enforcement agencies.
    
3. **Train your staff**: Ensure that your staff are trained in the use of your CTI platform and framework, and that they understand how to analyze and interpret threat intelligence data. This will help ensure that your organization can effectively leverage the data to improve its security posture.
    
4. **Stay up-to-date**: Keep your CTI platform and framework up-to-date with the latest threat intelligence data and new features, and ensure that you are aware of emerging threats and trends in the cyber threat landscape.
    

> |   |   |
> |---|---|
> ||**Reflection Point:** If you integrate a CTI platform with your SIEM, what kind of new, enriched alerts could you create that weren't possible before?|

_Model Answer: By integrating CTI data, you could create an alert that triggers not just when a user logs in from a new country, but when that login comes from an IP address specifically associated with a known APT group's C2 infrastructure. You could also raise the priority of an alert if a file hash seen on an endpoint matches an indicator from a feed related to a brand new ransomware campaign, allowing for much faster and more accurate prioritization of threats._

## **CONCLUSION**

This guide has detailed the distinct yet complementary roles of Cyber Threat Intelligence frameworks and platforms. Frameworks like the Cyber Kill Chain and MITRE ATT&CK provide the essential conceptual structures for analyzing threat actor TTPs, while CTI platforms such as ThreatConnect and Anomali provide the operational capabilities to manage and act upon that intelligence. By integrating a structured framework with a capable platform and adhering to best practices, security organizations can significantly mature their defensive posture, moving from reactive incident response to a proactive, intelligence-driven approach to cybersecurity.