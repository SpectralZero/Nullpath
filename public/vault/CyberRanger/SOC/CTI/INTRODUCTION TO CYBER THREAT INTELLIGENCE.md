This guide provides a comprehensive overview of Cyber Threat Intelligence (CTI), a critical discipline for any modern cybersecurity program. Effective CTI enables organizations to shift from a reactive to a proactive security posture by understanding adversary motives, methods, and targets. Throughout this document, you will learn the structured process for developing intelligence through the CTI Lifecycle, differentiate between the four types of intelligence to serve various stakeholders, and understand how to apply foundational CTI frameworks, including the Lockheed Martin Cyber Kill Chain, the Diamond Model, and the MITRE ATT&CK® Framework. Mastering these concepts will equip you to better anticipate, detect, and respond to cyber threats.

## **WHAT IS CYBER THREAT INTELLIGENCE (CTI)**

Cyber Threat Intelligence (CTI) is data that is collected, processed, and analyzed to understand a threat actor’s motives, targets, and attack behaviors.

Cyber Threat Intelligence (CTI) helps one to be on top of all the threats that might affect your organization and respond proactively.

## **THREAT INTELLIGENCE LIFECYCLE**

### **Why this is important**

Before threat intelligence can be used, it must be created. Understanding the Threat Intelligence Lifecycle is essential because it provides a structured, repeatable process for converting raw data into refined, actionable intelligence that can guide security decisions.

The intelligence lifecycle is a process of transforming raw data into finished intelligence for decision-making and action

It consists of 6 phases that include:

1. Direction
    
2. Collection
    
3. Processing
    
4. Analysis
    
5. Dissemination
    
6. Feedback
    

![](https://cdn.cyberranges.com/public/user/63859e28dbd982001d5ce09e/69a9cd6e_cti.png)

### Direction

The **direction** phase, also known as the planning phase, is used for setting the goals and requirements for the threat intelligence process.

In this phase, you need to understand the following:

- Which types of assets, processes, and personnel are at risk and need protecting
    
- The potential impact that can be caused to those assets
    
- What specific actions should be taken to strengthen their defenses against a future attack
    
- The types of threat intelligence that the security organization requires to protect assets and respond to threats
    

### Collection

Once you have planned what your goals are, the second step is to collect information that will be useful in accomplishing your objectives.

The process of information gathering can be through various ways including:

- Collecting logs and metadata from internal security tools eg logs from your SIEMs
    
- Subscribing to threat data feeds eg subscribing to Crowdstrike’s Falcon X
    
- Scanning open-source news and blogs 
    
- Holding conversations with knowledgeable sources
    
- Infiltrating closed forums eg the dark web.
    

> |   |   |
> |---|---|
> ||**Watch out for this: Data Overload without Clear Direction**|
> 
> A common pitfall is collecting vast amounts of data without clear goals defined in the Direction phase. This leads to "analysis paralysis," where security teams are overwhelmed with information but lack actionable insights. Always ensure your collection strategy is tightly aligned with your intelligence requirements.

### Processing

**Processing** is the third phase, this involves the conversion of the information and data collected into a meaningful format that is usable by the organization.

For this process to be effective, one must understand the data collection plan, the requirements of the consumer, and the different types of data being processed. This process can either be done by a machine or by human beings

Automated tools are used eg to decrypt, language translation, parse, filter, and data correlation.

### Analysis

Once data has been processed, the next step is **analysis**. This is a human process that involves turning processed information into intelligence that can be used informatively in the decision-making process 

Examples of decision-making may include investigating a potential threat, what actions to take in case of an attack, to block or contain it, how to improve the already existing security measures, or should additional security controls be put in place.

> |   |   |
> |---|---|
> ||**Key Point: Analysis is a Human Endeavor**|
> 
> While collection and processing can be heavily automated, analysis remains a fundamentally human process. It requires critical thinking, context, and expertise to connect disparate data points and determine the "so what?" for the organization. Tools provide data; analysts provide intelligence.

**NOTE:** The format in which you present this information is very important, this is because it needs to be easily understood. Sometimes it’s advised to present the intelligence in different formats for different audiences.

### Dissemination

This phase involves delivering the finished intelligence output to the various teams that will benefit from it.

For each audience, you need to ask yourself the following question:

- How can the intelligence be presented to each audience for easier understanding?
    
- After how long should you provide an update to the audience
    
- Through which media should intelligence be disseminated?
    
- In case of any questions, how should they follow up?
    

### Feedback

This is the final phase and is very important as it helps you understand if you are meeting the goals and requirements that you set during the first stage.

This will help you make adjustments as the priorities may change as well.

The feedback provided by stakeholders will help you improve your threat intelligence.  
  

> |   |   |
> |---|---|
> ||**Reflection Point:** How might the Feedback phase fail in a real-world organization, and what could be the consequences?|
> 
> _Model Answer: The Feedback phase can fail if there isn't a formal process for it, or if intelligence consumers (like the SOC or executives) don't see the value in providing it. The consequence is that the CTI team continues to produce intelligence that isn't useful or relevant, wasting time and resources, and potentially missing critical threats that align with the organization's actual needs._

Now that we have covered the process of creating intelligence, let's explore the different kinds of intelligence that this lifecycle can produce.

## **TYPES OF THREAT INTELLIGENCE**

### **Why this is important**

Not all intelligence is the same. Understanding the four types of CTI is crucial because each serves a different purpose and a different audience, from SOC analysts needing immediate indicators to executives making long-term strategic security investments.

There are four types of threat intelligence, this includes:

1. Strategic Threat Intelligence
    
2. Tactical Threat Intelligence
    
3. Operational Threat Intelligence
    
4. Technical Threat Intelligence
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Strategic vs. Tactical Intelligence**|
> 
> **Strategic Intelligence** is high-level, forward-looking, and focuses on risk and threat trends. It answers the "who" and "why" for executives (e.g., "Which threat actors are likely to target our industry?"). **Tactical Intelligence** is more immediate and focuses on adversary Tactics, Techniques, and Procedures (TTPs). It answers the "how" for security practitioners (e.g., "How does this specific ransomware group gain initial access?").

### Strategic Threat Intelligence(STI)

Strategic Threat Intelligence (STI) focuses on long-term planning and identifying trends. It is used to provide high-level information about the overall organization's security and risk posture and come up with strategies in which those risks can be mitigated. Understanding current and future threats help one formulate a plan for countermeasures and mitigation strategies to avoid any impact that could be caused by threats

The STI is in the form of white papers reports and briefings. The audience is usually high-level executives and management, e.g. CISO. STI is continuously collected to keep the organization on top of any new threats that may impact the organization

### Tactical Threat Intelligence (TTI)

Tactical Threat Intelligence is gathering information regarding a certain threat and identifying mitigation for those threats. It plays a huge role in protecting the resources of the organization. It provides intelligence related to the Tactics, Techniques, and Procedures that are used by attackers.

It also helps security teams with threat hunting as it gives them intel about certain types of attacks and the methodologies that attackers commonly use.

The primary audience is the IT managers, security operation managers, and network security administrators.

This intelligence is mostly acquired by reading white papers, communicating with different organizations, or getting intelligence from third parties. It includes extremely technical info like malware, campaigns, techniques, and tools in the form of forensic reports.

### Operational Threat Intelligence(OTI)

Operational threat intelligence (OTI) is the real-time information that’s most useful for responding to active threats. This method gathers data from several places, such as chat rooms, social media, antivirus logs, and historical occurrences.

It provides contextual info about security events and incidents that help defenders disclose potential risks, offers bigger insight into offender methodologies, establishes past malicious activities, and perform investigations on malicious activity in a very more economical way.

It helps organizations understand the possible threat actors and their intention, capability, and opportunity to attack, vulnerable IT assets, and also the impact of the attack

It’s consumed by security managers or heads of incident response, network defenders, security forensics, and fraud detection groups.

### Technical Threat Intelligence

Technical threat intelligence provides information about resources an attacker uses to perform an attack, this includes command and control channels, tools, etc. It has a shorter lifespan compared to tactical threat intelligence and mainly focuses on a specific loC. It provides rapid distribution and response to threats.

This form of threat intelligence is sometimes paired with operational threat intelligence, it is however flexible since hackers are always changing their strategies.

Examples of Technical Threat Intelligence include specific IP addresses and domains used by malicious endpoints, phishing email headers, the hash checksum of malware, etc

The indicators of technical threat intelligence are collected from active campaigns, attacks that are performed on other organizations, or data feeds provided by **external third parties**.

Technical threat intelligence is consumed by **SOC** staff and **IR teams**.

> |   |   |
> |---|---|
> ||**Key Point: Intelligence is Audience-Specific**|
> 
> The effectiveness of CTI depends on delivering the right information to the right people in the right format. A CISO needs high-level strategic reports to justify budget, while a SOC analyst needs technical indicators (IPs, hashes) to block threats in real-time. A mature CTI program can produce all four types of intelligence.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it crucial for an organization to produce all four types of threat intelligence, rather than just focusing on one, like technical IOCs?|
> 
> _Model Answer: Focusing only on technical intelligence (like IP addresses) is a purely reactive strategy; these indicators change rapidly and provide little context. A mature program uses all four types: Technical for immediate blocking, Tactical to understand TTPs for better detection, Operational to get insight into specific impending attacks, and Strategic to align security efforts with business risk and secure long-term funding._

Understanding the different types of CTI is the first step. Next, we will look at the tools that help gather and manage this information.

## **THREAT INTELLIGENCE TOOLS**

### **Why this is important**

While intelligence is a human-driven process, the sheer volume of threat data makes specialized tools essential. These tools automate the collection and processing of data from countless sources, enabling analysts to focus on analysis rather than manual data gathering.

A cyber threat intelligence tool is a tool that helps in collecting and analyzing threat information from various external sources and in turn, helps in protecting your enterprise from already existing vulnerabilities and preparing for future ones.

> |   |   |
> |---|---|
> ||**Watch out for this: Tools Are Not a Silver Bullet**|
> 
> Threat intelligence platforms are powerful but are not a substitute for skilled analysts. A tool can provide a feed of malicious IPs, but it takes an analyst to determine if those IPs are relevant to the organization, if the threat is credible, and what the appropriate response should be. Intelligence is the outcome of analysis, not just data collection.

### Key Features of a Cyber Threat Intelligence Tool

- It should be data-driven: It should collect data from various sources, public, gated, and third party so as to create reliable information.
    
- It should be flexible: this will help in meeting diverse use cases.
    
- It should be externally focused: As much as the tool is integrated with internal systems to help in detection, the threat intelligence tool should be externally focused which involves scanning of external data feeds and sources to document emerging threats. This will help you stay protected from zero-day attacks
    
- It should be comprehensive: This is achieved by scanning volumes of external feeds that cover threat information from all over the world.
    
- It should be extensible: This helps with integration into other cybersecurity landscapes
    

### Example Cyber Threat Intelligence Tools

The following are examples of CTI tools:

- Cisco Umbrella
    
- DeCYFIR
    
- Echosec
    
- GreyNoise
    
- IntSights External Threat Protection (ETP) Suite
    
- Luminar by Cognyte
    
- ThreatFusion
    

Tools and data feeds provide the raw materials. Frameworks provide the structure needed to make sense of it all.

## THREAT INTELLIGENCE FRAMEWORKS

### **Why this is important**

Frameworks provide a standardized language and structure for analyzing and communicating threat activity. They allow security teams to deconstruct complex attacks, identify defensive gaps, and share information consistently, both internally and with the broader security community.

Threat intelligence frameworks promote an understanding of how attackers think, the methods and procedures they use, and wherein the threat intelligence lifecycle the events occur.

All this information helps security personnel, mainly defenders, to take decisive actions faster and stop attackers sooner.

The frameworks also help one focus on that which requires investigation to ensure that threats have been fully removed and necessary countermeasures put in place to prevent future attacks.

In this scenario, we will cover 3 main threat intelligence frameworks.

These include:

- The Lockheed Martin Cyber Kill Chain
    
- The Diamond Model
    
- The MITRE ATT&CK Framework
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Cyber Kill Chain vs. MITRE ATT&CK**|
> 
> The **Cyber Kill Chain** is a high-level, linear model that describes the sequence of stages an adversary must go through to succeed. It's excellent for visualizing the overall attack flow and identifying opportunities to "break the chain." The **MITRE ATT&CK Framework** is a detailed, non-linear knowledge base of specific adversary Tactics, Techniques, and Procedures (TTPs). It's used for in-depth analysis, threat hunting, and mapping defensive controls to known adversary behaviors.

### The Lockheed Martin Cyber Kill Chain

Developed by Lockheed Martin, the Cyber Kill Chain framework is part of the Intelligence Driven Defense® model for the identification and prevention of cyber intrusions activity. The model identifies what the adversaries must complete in order to achieve their objective.

The seven steps of the Cyber Kill Chain enhance visibility into an attack and enrich an analyst’s understanding of an adversary’s tactics, techniques, and procedures.

- **Reconnaissance**: This is the first stage of the cyber chain, this involves gathering information about your potential victim before carrying out any penetration testing.
    
- **Weaponization**: This is the second stage of the cyber kill chain. It occurs after you have gained all the necessary information about your potential victim, e.g. the vulnerabilities you can exploit.
    
- **Delivery**: In this stage is where the attacker identifies a means by which they will infiltrate the target. This could be by sending phishing emails containing malware attachments.
    
- **Exploitation**: This is the stage where the attacker takes advantage of the vulnerabilities they had identified in the previous stages. In this stage, they can use lateral movement to reach their target.
    
- **Installation**: This is the stage where the attacker after exploiting the vulnerabilities tries to install malware and any other cybersecurity tool to take control of the system.
    
- **Command and Control**: In the C2 stage, the attacker has already installed malware or any other cybersecurity tool on the target and now would like to communicate with them to carry out their objectives
    
- **Actions on Objectives:** This is the final stage where the attacker carries out their objectives, e.g. DDoS
    

### The Diamond Model

This is an intrusion analysis model that is used by security professionals to track cyber threats. This model has four models:

- **Adversary**: Who is the attacker, and where are they attacking from?
    
- **Capability**: What are the adversary’s tools and techniques they use?
    
- **Infrastructure**: The logical or physical communication used by an adversary?
    
- **Victim**: The target who is being hit by the adversary?
    

### The MITRE ATT&CK Framework

MITRE ATT&CK® is a globally-accessible knowledge base of adversary tactics and techniques based on real-world observations. The ATT&CK knowledge base is used as a foundation for the development of specific threat models and methodologies in the private sector, in government, and in the cybersecurity product and service community.

> |   |   |
> |---|---|
> ||**Key Point: Based on Real-World Observations**|
> 
> The power of the MITRE ATT&CK Framework comes from its foundation in empirical data. It is not a theoretical model but a curated repository of TTPs that have been observed being used by adversaries in real-world intrusions. This makes it an invaluable resource for creating realistic threat models and defense strategies.

This framework uses 14 tactics under which there are techniques and procedures that describe adversary behavior. These tactics are logically grouped below:

#### Reconnaissance & Resource Development

- **Reconnaissance**: This contains techniques that can be used by adversaries when actively or passively gathering information that can be used to support targeting a victim
    
- **Resource Development**: Consists of techniques that involve adversaries creating, purchasing, or compromising/stealing resources that can be used to support targeting
    

#### Initial Compromise

- **Initial Access**: Consists of techniques that use various entry vectors to gain their initial foothold within a network.
    
- **Execution:** Consists of techniques that result in adversary-controlled code running on a local or remote system.
    

#### Post-Compromise

- **Persistence**: Consists of techniques that adversaries use to keep access to systems across restarts, changed credentials, and other interruptions that could cut off their access.
    
- **Privilege Escalation:** This consists of techniques that adversaries use to gain higher-level permissions on a system or network.
    
- **Defense Evasion**: Consists of techniques that adversaries use to avoid detection throughout their compromise
    
- **Credential Access**: Consists of techniques for stealing credentials like account names and passwords
    
- **Discovery**: Consists of techniques an adversary may use to gain knowledge about the system and internal network.
    
- **Lateral movement:** Consists of techniques that adversaries use to enter and control remote systems on a network
    
- **Collection**: Consists of techniques adversaries may use to gather information and the sources information is collected from that are relevant to following through on the adversary's objectives.
    
- **Command and Control:** Consists of techniques that adversaries may use to communicate with systems under their control within a victim network
    

#### Impact

- **Exfiltration**: This consists of techniques that adversaries may use to steal data from your network.
    
- **Impact**: Consists of techniques that adversaries use to disrupt availability or compromise integrity by manipulating business and operational processes.
    

> |   |   |
> |---|---|
> ||**Reflection Point:** You are analyzing a breach report. How would you use the MITRE ATT&CK framework differently than the Cyber Kill Chain to understand the adversary's actions?|
> 
> _Model Answer: I would use the Cyber Kill Chain first to get a high-level, chronological understanding of the attack stages: where did they do recon, how did they deliver the payload, etc. Then, I would use the MITRE ATT&CK framework to map the specific actions described in the report to known TTPs. For example, instead of just saying "Lateral Movement," I could identify the specific technique used, like "Pass the Hash," which provides much deeper insight for detection and defense._

## **CONCLUSION**

Cyber Threat Intelligence is not merely about collecting data on threats; it is a structured, cyclical process for creating decision advantage. By understanding and implementing the CTI Lifecycle, security teams can produce relevant, timely, and accurate intelligence. Differentiating between Strategic, Tactical, Operational, and Technical intelligence ensures that insights are delivered to the right stakeholders in a useful format. Finally, leveraging established frameworks like the Cyber Kill Chain and MITRE ATT&CK® provides a common lexicon to analyze threats, identify defensive gaps, and proactively strengthen an organization's security posture against real-world adversaries.

### Importance of Threat Intelligence

- CTI reduces the risk of cyber attacks
    
- CTI helps collect actionable data
    
- CTI increases the efficiency of your staff
    
- CTI helps you avoid data breaches
    
- CTI protects you from new vulnerabilities
    
- CTI helps when it comes to making security-informed decisions
    
- CTI keeps you ahead of the cybercriminals
    
- CTI helps in preventing financial loss
    

### References

https://attack.mitre.org/

https://theimportantsite.com/reasons-why-cyber-threat-intelligence-is-important/

https://www.crowdstrike.com/

https://info-savvy.com/types-of-threat-intelligence/

malwarepatrol.net/three-types-of-cyber-threat-intelligence/

https://flashpoint.io/blog/three-types-of-threat-intelligence/

https://cyware.com/educational-guides/cyber-threat-intelligence/what-is-the-threat-intelligence-lifecycle-9981

https://www.recordedfuture.com/threat-intelligence-lifecycle-phases