## **INTRODUCTION**

Once an incident is confirmed through detection and analysis, the response effort shifts to active remediation. This guide details the critical post-detection phases of the Incident Response lifecycle: Containment, Eradication, and Recovery. A structured approach during these stages is essential for minimizing operational and financial damage, preventing further intrusion, and restoring services securely. By mastering these procedures, cybersecurity professionals can effectively manage threats, preserve forensic evidence, and strengthen an organization's security posture against future attacks. The objective is to provide a clear framework for making time-sensitive decisions to systematically neutralize a threat and return the environment to a trusted state.

The following are simple definitions of the terms:

- **Containment**: The actions needed to prevent the incident or event from spreading across the network
    
- **Eradication**: The actions that are needed to completely wipe the threat from the network or system
    
- **Recovery**: The actions needed to bring back the network or system to its former functionality and use
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Containment vs. Eradication**|
> 
> While related, these terms are not interchangeable. **Containment** focuses on stopping the immediate spread of an incident; it's the "first aid" to prevent a wider breach. **Eradication** is the subsequent, deeper process of completely removing the threat and its artifacts from all affected systems. It is possible to contain an incident (e.g., by isolating a network segment) without having yet eradicated the malware within it.

### Choosing a Containment Strategy

Once an incident has been identified and initially assessed, the immediate priority is to limit its impact. Containment is very important as it prevents the incident from spreading across the organization's network. It also gives the incident handlers time to come up with a strategy on how to eradicate and recover from the incident. An essential part of containment is decision-making (e.g., shut down a system, disconnect it from a network, or disable certain functions). This becomes easier if the organization has predetermined strategies and procedures for containing the incident.

Containment strategies will vary based on the type of incident. For instance, how you contain a DDOS will be different from how you contain an email-borne malware infection.

Organizations should come up with separate containment strategies for each major incident type, with criteria documented clearly to facilitate decision-making.

> |   |   |
> |---|---|
> ||**Key Point: Balancing Security and Availability**|
> 
> The decision to shut down a critical system or disconnect a network segment is never easy. It requires balancing the need to stop the attack with the operational cost of service disruption. A pre-approved policy based on data classification and system criticality is vital for making these high-pressure decisions quickly and defensibly.

Criteria for determining the appropriate strategy include:

- Need for evidence preservation
    
- Potential damage to and theft of resources
    
- Service availability (e.g., network connectivity, services provided to external parties)
    
- Effectiveness of the strategy (e.g., partial containment, full containment)
    
- Time and resources needed to implement the strategy
    
- Duration of the solution (e.g., an emergency workaround to be removed in four hours, a temporary workaround to be removed in two weeks, a permanent solution).
    

> |   |   |
> |---|---|
> ||**Reflection Point:** Why might a team choose partial containment (e.g., isolating a VLAN) over full containment (e.g., unplugging the entire network from the internet)?|

_Model Answer: A team might choose partial containment to minimize business disruption. If an incident is confined to a non-critical development VLAN, isolating just that segment prevents the threat from spreading while allowing core business functions, like e-commerce or production servers on other VLANs, to continue operating. Full containment is a last resort for widespread, fast-moving threats where the damage of the incident outweighs the cost of a complete shutdown._

### Evidence Gathering and Handling

While containment is underway, parallel efforts must be made to preserve evidence for analysis and potential legal action. Although the primary reason for collecting evidence during an incident is to resolve the incident, it may also be required for legal proceedings. In such circumstances, it is important to clearly document how all evidence, including compromised systems, has been preserved. Evidence should be collected according to procedures that satisfy all applicable laws and regulations that have been developed from previous discussions with legal staff and appropriate law enforcement agencies so that any evidence can be admissible in court.

> |   |   |
> |---|---|
> ||**Watch out for this: Chain of Custody**|
> 
> Failure to maintain a proper chain of custody is one of the most common reasons that digital evidence is challenged in court. Every action taken on a piece of evidence—from the moment it's collected to when it's presented—must be meticulously documented. This includes who handled it, when, why, and where it was stored. Any gap can compromise the integrity of the entire investigation.

A detailed log should be kept for all evidence, including the following:

- Identifying information eg: serial number, model number, etc
    
- Name, title, and phone number of each individual who collected or handled the evidence during the investigation
    
- Time and date of each occurrence of evidence handling (including time zone)
    
- Locations where the evidence is stored.
    

### Identifying the Attacking Hosts

After stabilizing the environment, you can begin to investigate the source. Identifying an attacking host or hosts can be a time-consuming and ineffective process, so it should not prevent the team from achieving its primary goal of minimizing business impact.

The following items represent the most commonly performed activities for attacking host identification:

- **Validating the Attacking Host’s IP Address:** Confirming if the source IP is legitimate or spoofed, and gathering information through reverse DNS lookups and WHOIS data.
    
- **Using Incident Databases:** Correlating the attacker's IP, domains, or malware hashes against threat intelligence platforms to find previous reports or related indicators.
    
- **Researching the Attacking Host through Search Engines:** Searching for the attacker's source IP or other indicators may lead to more information on the attack campaign or the threat actor.
    
- **Monitoring Possible Attacker Communication Channels:** Analyzing firewall, proxy, and DNS logs to identify C2 (Command and Control) channels used by the attacker.
    

### Eradication and Recovery

With the incident contained and initial evidence collected, the focus shifts to removing the threat and restoring normal operations. In the **eradication and recovery** stage, you should work to remove all elements of the incident from the environment, such as deleting malware and disabling breached user accounts, as well as identifying and mitigating all vulnerabilities that were exploited.

In recovery, administrators restore systems to normal operation, ensure that the systems are functioning normally, and remediate vulnerabilities to prevent similar incidents if necessary.

> |   |   |
> |---|---|
> ||**Watch out for this: Restoring from Tainted Backups**|
> 
> A critical error in recovery is restoring from a backup that was created *after* the initial compromise. This can re-introduce the malware or vulnerability into the clean environment, undoing all eradication efforts. Always validate that your recovery point predates the "time of compromise" identified during the investigation.

Recovery may involve actions such as restoring systems from clean backups, rebuilding systems from scratch, replacing compromised files with clean versions, installing patches, and tightening network perimeter security etc

> |   |   |
> |---|---|
> ||**Key Point: Recovery is Not Just Restoration**|
> 
> True recovery involves more than just bringing a system back online. The root cause of the incident must be addressed. If a vulnerability was exploited, it must be patched. If credentials were stolen, they must be rotated. Failure to address the root cause leaves the organization vulnerable to a repeat incident.

The eradication and recovery phase is done in phases and can take a couple of months to recover depending on the incident. The intent of the early phases should be to increase the overall security relatively quickly to prevent further incidents.

The later phases should focus on longer-term changes (e.g., infrastructure changes) and continuous work to keep the enterprise as secure as possible.

> |   |   |
> |---|---|
> ||**Reflection Point:** How would you determine if a backup is 'clean' and safe to restore from after a malware incident?|

_Model Answer: First, establish a timeline of the incident to identify the earliest known point of compromise. Select a backup that predates this timestamp. Before restoring, mount the backup in an isolated sandbox environment, disconnected from the network. In this sandbox, run antivirus scans, integrity checks (comparing file hashes to known-good versions), and search for any indicators of compromise (IoCs) related to the incident. Only after it's validated as clean in isolation should it be used for production recovery._

## **CONCLUSION**

You have reviewed the essential framework for the Containment, Eradication, and Recovery phases of incident response. The key takeaways are that a successful response hinges on a structured, phased approach. First, contain the incident to prevent further damage. Second, ensure all forensic evidence is handled meticulously to support investigation and potential legal action. Finally, eradicate the threat completely and recover systems to a hardened, trusted state by not only restoring data but also addressing the root-cause vulnerability. These steps are foundational for moving from a reactive to a resilient security posture.

After the incident handlers have completed the containment, eradication, and recovery phase, the next step is the post-incident phase which is the last phase of incident response. This is going to be covered in our next scenario on this playlist.