## **INTRODUCTION**

Effective preparation lays the groundwork for a successful incident response, but the true test begins when an alert is triggered. The Detection and Analysis phase is where raw data from security tools is transformed into actionable intelligence, leveraging alerts from Intrusion Detection Systems (IDS), logs, and Security Information and Event Management (SIEM) platforms. This guide details the NIST framework for this critical process, covering how to identify attack vectors, distinguish benign anomalies from genuine indicators of compromise, and make the crucial determination of whether an event constitutes an incident. Mastering this phase is essential for launching a timely, effective, and proportional response, preventing the escalation of potential threats.

NIST goes ahead to classify this phase into 7 phases, namely :

- Attack Vectors
    
- Signs of an Incident
    
- Sources of Precursors and Indicators
    
- Incident Analysis
    
- Incident Documentation
    
- Incident Prioritization
    
- Incident Notification
    

### Attack Vectors

To effectively detect an incident, you must first understand the various ways an attack can manifest. By categorizing threats by their point of origin, or attack vector, response teams can more quickly identify and react to specific types of malicious activity.

Incidents can occur in many ways, it is, therefore, advisable to come up with step-by-step instructions for handling every incident. Different incidents require different response strategies.

The attack vectors listed below are not intended to provide a definitive classification for incidents; instead, they simply list typical methods of attack, which can be used as a basis for defining more specific handling procedures.

**External/Removable Media:** An attack executed from removable media or a peripheral device eg malicious code flaring onto a system from an infected USB flash drive.

**Attrition**: An attack that uses brute force methods to compromise, degrade, or destroy systems, networks, or services eg Distributed Denial Of Service (DDOS)

**Web**: An attack committed from a website or web-based application eg, a cross-site scripting attack used to steal credentials or a redirect to a site that exploits a browser vulnerability and installs malware.

**Email**: An attack executed via an email message or attachment eg a link to a malicious website in the body of an email message

**Impersonation**: An attack involving the replacement of something benign with something malicious eg spoofing, man-in-the-middle attacks

**Improper Usage**: Any incident resulting from a violation of an organization’s acceptable usage policies by an authorized user.

**Loss or Theft of Equipment**: eg a laptop, smartphone, or authentication token.

### Signs of an Incident

Recognizing the subtle signs of an attack is a core skill in incident response. Differentiating between precursors, which are warnings of a potential future incident, and indicators, which signal an active or past compromise, is key to both proactive defense and timely reaction.

Signs of an incident fall into one of two categories: **precursors** and **indicators**.

A **precursor** is a sign that an incident may happen in the future. An **indicator** is a sign that an incident may have happened or may be happening now. If precursors are detected, the organization may have an opportunity to stop the incident by altering its security posture to save a target from attack.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Precursors vs. Indicators**|
> 
> A **precursor** is a warning sign; for example, a threat intelligence report announces a new malware campaign targeting your industry. An **indicator** is direct evidence; for instance, your SIEM alerts on network traffic matching the signature of that specific malware. Precursors allow for proactive defense, while indicators trigger reactive response.

An example of a precursor is web server log entries that show the usage of a vulnerability scanner eg WPscan.

While precursors could be few and rare, Indicators are quite common eg, An application logs multiple failed login attempts from an unfamiliar IP/ IPs, and a network intrusion detection sensor alerts when a buffer overflow attempt occurs against a database server.

> |   |   |
> |---|---|
> ||**Key Point: Indicators are Not Proof**|
> 
> An alert from an IDS or a suspicious log entry is an indicator, not definitive proof of an incident. It is a starting point for analysis. Many indicators turn out to be false positives or benign anomalies. The analysis phase is dedicated to validating these indicators to confirm whether a genuine incident has occurred.

### Sources of Precursors and Indicators

Precursors and indicators are identified using multiple different sources, with the most common being computer security software alerts, logs, publicly available information, and people.

|   |   |
|---|---|
|Source|Description|
|IDPSs|Intrusion Detection and Prevention System? An Intrusion Detection and Prevention System (IDPS) monitors network traffic for indications of an attack, alerting administrators to possible attacks.|
|SIEMs|**Security information and event management** (SIEM) technology supports threat detection, compliance, and security incident management through the collection and analysis of security events, as well as a wide variety of other event and contextual data sources.|
|Antivirus and antispam software|**Anti-spam** software helps prevent malicious emails that deceive users to disclose personal and confidential information.<br><br>**An antivirus** product is a program designed to detect and remove viruses and other kinds of malicious software from your computer or laptop.|
|File integrity checking software|File integrity checking software can detect changes made to important files during incidents. It uses a hashing algorithm to obtain a cryptographic checksum for each designated file. If a file is altered and the checksum recalculated, there is a high probability it won't match the original one|
|Third-party monitoring service|Third parties offer a variety of subscription-based and free monitoring services. An example is fraud detection services that will inform an organization if its IP addresses and domain names are associated with current incident activity involving other organizations.|
|Operating system, service and application logs|Logs from operating systems, services and applications are frequently of great value when an incident occurs, such as recording which accounts were accessed and what actions were performed on them.<br><br>Organizations should require a baseline level of logging on all systems and a higher baseline level on critical systems. Logs can be utilized for analysis by correlating event information. Depending on the event information, an alert can be generated to indicate an incident.|
|Network device logs|Logs from network devices such as firewalls and routers can be valuable in identifying network trends and in correlating events detected by other devices.|
|Network flows|A network flow is a particular communication session occurring between hosts. Routers and other networking devices can give the network flow information, which can be used to find anomalous/ abnormal network activity caused by malware, data exfiltration, and other malicious acts.|
|Information on new vulnerabilities and exploits|Being up to date with new vulnerabilities and exploits can prevent some incidents from occurring and assist in detecting and analyzing new attacks. The National Vulnerability Database (**NVD**) has information on vulnerabilities.|
|People from within the organization|People in the organization can report indicators of an incident and it is important to first validate the report.|
|People from other organizations|Reports of incidents that come from external sources should be taken seriously. For instance, the organization might be contacted by a party claiming a system at the organization is attacking its systems. External users may also report other indicators, such as a defaced web page or an unavailable service. It is essential to have mechanisms in place for external parties to report indicators and for trained staff to monitor those mechanisms carefully.|

### Incident Analysis

Having identified the various sources where incident data can be found, you’re now ready to begin the crucial process of incident analysis. This is where you will correlate data from these sources to validate potential threats and determine the scope of a compromise.

Incident detection and analysis would be easy if every precursor or indicator were guaranteed to be accurate, unfortunately, this is not always the case. Even if an Indicator is accurate, it does not mean that an attack/ incident has occurred. Determining whether an event is an incident sometimes depends on one judgment.

> |   |   |
> |---|---|
> ||**Watch out for this: Analysis Paralysis**|
> 
> While thorough analysis is crucial, spending too much time trying to understand every minor detail of an incident before taking action can allow the attacker to cause more damage. The goal of the initial analysis is to gather just enough information to effectively contain the threat, not to perform a full forensic investigation immediately.

Some indicators are easier to identify as compared to others. In incident handling, detection may be the most difficult task. Incident handlers are responsible for analyzing vague, contradictory, and incomplete symptoms to determine what has happened. Although technical solutions exist that can make detection more effortless, the best remedy is to build a team of highly skilled and experienced staff members who can analyze the precursors and indicators effectively and efficiently and take appropriate actions.

The incident response team is responsible for analyzing and validating each incident following the already predefined processes and documenting each step. When the team acknowledges that an incident has occurred, the team should rapidly perform an initial analysis to determine the incident’s scope, such as which networks, systems, or applications are affected; who or what stemmed the incident; and how the incident is occurring.

Although performing the initial analysis and validation may be challenging, NIST gives recommendations for making incident analysis easier and more effective:

- **Profile Networks and Systems:** _Profiling_ is measuring the attributes of expected activity so that changes to it can be more easily identified. Examples of profiling are running file integrity checking software on hosts to derive checksums for critical files and monitoring network bandwidth usage to determine what the average and peak usage levels are on various days and times
    
- **Understand Normal Behaviors:** The incident response team should study networks, systems, and applications to understand what is normal so that in case of any abnormal behaviour it will be easy to recognize it. One way to gain this knowledge is through reviewing log entries and security alerts. This may be tiresome if filtering is not used to reduce the logs to a reasonable size. As handlers become more familiar with the logs and alerts, they should be able to focus on unexplained entries, which are usually more important to investigate and focus on. Conducting frequent log reviews should keep their knowledge fresh, and the analyst should be able to notice trends and changes over time.
    
- **Create a Log Retention Policy:** Creating and implementing a log retention policy that determines how long log data should be maintained may be helpful in analysis. This is because older log entries may show reconnaissance activity or previous instances of similar attacks. Another reason for retaining logs is that incidents may not be realized until days, weeks, or even months later. The length of time to maintain log data is dependent on several factors, including the organization’s data retention policies and the volume of data.
    
- **Perform Event Correlation:** Evidence of an incident may be captured in several logs that each contain different types of data, a firewall log may have the source IP address that was used, whereas an application log may contain a username. Correlating events among multiple indicator sources can be valuable in validating whether a particular incident occurred.
    
- **Keep All Host Clocks Synchronized**: Protocols such as the Network Time Protocol (NTP) synchronize clocks among hosts. Having different devices have inconsistent clock settings may make event correlation more complicated.
    
- **Maintain and Use a Knowledge Base of Information:** The knowledge base should have information that handlers need for referencing quickly during incident analysis.
    
- **Use Internet Search Engines for Research**: The Internet search engine can help analysts to find information on unusual activities.
    
- **Run Packet Sniffers to Collect Additional Data:** Sometimes the indicators do not record enough detail to permit the handler to understand what is occurring. If an incident is happening over a network, the fastest way to collect the necessary data may be to have a packet sniffer capture network traffic. Configuring the sniffer to record the traffic that matches defined criteria should keep the volume of data manageable and minimize the inadvertent capture of other information.
    
- **Filter the Data:** One effective method is to filter out categories of indicators that tend to be insignificant. Another filtering method is to show only the categories of indicators that are of the highest significance; however, this approach carries substantial risk because new malicious activity may not fall into one of the chosen indicator categories.
    
- **Seek Assistance from Others:** If the team lacks adequate information to contain and eradicate the incident, then it should consult with internal resources and external resources.
    

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it important to establish a baseline of "normal" network and system behavior before an incident occurs?|

_Without a clear understanding of what is normal, it is nearly impossible to spot abnormal or malicious activity. A baseline, developed through profiling and regular log review, acts as a reference point. It allows analysts to quickly distinguish between routine operations and genuine indicators of compromise, reducing false positives and focusing efforts on real threats._

### Incident Documentation

An incident response team that suspects that an incident has occurred should immediately start recording all facts regarding the incident. Documenting system events, conversations, and observed changes in files can lead to a more efficient, more systematic, and less error-prone handling of the problem. Every step taken from the time the incident was detected to its final resolution should be documented.

Every document regarding the incident should be dated and signed by the incident handler. Information of this nature can also be used as evidence in a court of law if legal prosecution is pursued

> |   |   |
> |---|---|
> ||**Key Point: Documentation for Legal and Post-Incident Use**|
> 
> Meticulous documentation is not just for managing the current incident. It serves as a legal record if prosecution is pursued and provides invaluable data for post-incident analysis. This data helps refine security controls, improve response procedures, and prevent similar incidents in the future.

The incident response team should maintain records about the status of incidents, along with other pertinent information. Using an application or a database, such as an issue tracking system, helps ensure that incidents are handled and resolved promptly. The issue tracking system should contain information on the following:

- The current status of the incident (new, in progress, forwarded for investigation, resolved, etc.)
    
- A summary of the incident
    
- Indicators related to the incident
    
- Other incidents related to this incident
    
- Actions taken by all incident handlers on this incident
    
- Chain of custody, if applicable
    
- Impact assessments related to the incident
    
- Contact information for other involved parties (e.g., system owners, system administrators)
    
- A list of evidence gathered during the incident investigation
    
- Comments from the incident handle
    
- Next steps to be taken (e.g., rebuild the host, upgrade an application).
    

### Incident Prioritization

In a real-world environment, analysts often face multiple alerts simultaneously. A systematic approach to prioritization is essential to ensure that the most critical threats to the organization are addressed first, allocating finite resources where they will have the greatest impact.

An incident should not be handled on a first come first serve basis, instead, NIST goes ahead to define various factors that should be considered when prioritizing an incident:

#### Incident Triage

- **Functional Impact of the Incident.** Incident handlers should take into consideration how the incident will affect the functionality of the affected systems. They should also consider the future impact of the incident if it is not immediately contained.
    

|   |   |
|---|---|
|Category|Definition|
|None|No effect on the organization’s ability to provide all services to all users|
|Low|Minimal effect; the organization can still provide all critical services to all users but has lost efficiency|
|Medium|The organization has lost the ability to provide a critical service to a subset of system users|
|High|The organization is no longer able to provide some critical services to any users|

- **Information Impact of the Incident.** An incident may affect the confidentiality, integrity, and availability of an organization's information hence incident handlers should consider how the information exfiltration will impact the organization's overall mission.
    

|   |   |
|---|---|
|Category|Definition|
|None|No information was exfiltrated, changed, deleted, or otherwise compromised|
|Privacy Breach|Sensitive personally identifiable information (PII) of taxpayers, employees, beneficiaries, etc. was accessed or exfiltrated|
|Proprietary Breach|Unclassified proprietary information, such as protected critical infrastructure information (PCII), was accessed or exfiltrated|
|Integrity loss|Sensitive or proprietary information was changed or deleted|

- **Recoverability from the Incident.** The size of the incident and the type of resources it affects will define the amount of time and resources that must be spent on recovering from that incident. In some cases, it is not possible to recover from an incident and it would not make sense to spend limited resources on an extended incident handling cycle unless that effort is directed to ensuring that a similar incident does not occur in the future. In other cases, an incident may require far more resources to handle than what an organization has available. Incident handlers should consider the effort necessary to actually recover from an incident and carefully consider that against the value the recovery effort will create and any requirements related to incident handling.
    

|   |   |
|---|---|
|Category|Definition|
|Regular|Time to recovery is predictable with existing resources|
|Supplemented|Time to recovery is predictable with additional resources|
|Extended|Time to recovery is unpredictable; additional resources and outside help are needed|
|Not recoverable|Recovery from the incident is not possible (e.g., sensitive data exfiltrated and posted publicly); launch an investigation|

> |   |   |
> |---|---|
> ||**Reflection Point:** How would you prioritize an incident involving a single user's workstation infected with ransomware (High Functional Impact, Low Information Impact, Regular Recoverability) versus a stealthy data exfiltration from a database of non-sensitive customer marketing data (Low Functional Impact, Medium Information Impact, Not Recoverable)?|

_This scenario highlights the complexity of prioritization. The ransomware incident has a high immediate impact on a user's productivity but is contained and recoverable. The data exfiltration has a lower immediate functional impact but involves a permanent loss of data (integrity loss) and could have long-term reputational damage. Most organizations would prioritize the ransomware to prevent its spread, but the data exfiltration requires a parallel, albeit different, response track focusing on investigation and breach notification, even if the immediate technical recovery is not possible._

### Incident Notification

When an incident is analyzed and prioritized, the incident response team needs to notify the appropriate individuals so that all who need to be involved will play their roles. The exact reporting requirements vary among organizations, but parties that are typically notified include:

- CIO
    
- Head of information security
    
- Local information security officer
    
- Other incident response teams within the organization
    
- External incident response teams (if appropriate)
    
- System owner
    
- Human resources (for cases involving employees, such as harassment through email)
    
- Public affairs (for incidents that may generate publicity)
    
- Legal department (for incidents with potential legal ramifications)
    
- Law enforcement (if appropriate)
    

> |   |   |
> |---|---|
> ||**Watch out for this: Insecure Communication Channels**|
> 
> When communicating about an incident, especially an active one, avoid using communication channels that may have been compromised by the attacker. For example, if the organization's email system is suspected to be compromised, use out-of-band communication methods like phone calls or a separate, secure messaging service to coordinate the response.

Possible communication methods include:

- Email
    
- Website (internal, external, or portal)
    
- Telephone calls
    
- In-person (e.g., daily briefings)
    
- Paper (e.g., post notices on bulletin boards and doors, hand out notices at all entrance points). etc
    

# **CONCLUSION**

This guide has detailed the core components of the Detection and Analysis phase of the incident response lifecycle. You have learned how to identify attack vectors, distinguish between precursors and indicators, leverage various data sources for analysis, and apply a structured framework for documenting, prioritizing, and reporting on security incidents. A mastery of these skills is fundamental to an effective cybersecurity posture, as it ensures a swift, informed, and proportional response that properly sets the stage for the subsequent phases of Containment, Eradication, and Recovery.