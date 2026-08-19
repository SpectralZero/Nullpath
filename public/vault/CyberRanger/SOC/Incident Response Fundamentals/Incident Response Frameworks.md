## **INTRODUCTION**

A structured incident response (IR) framework is essential for minimizing the impact of a security breach. It provides a consistent, repeatable process for handling incidents, which is critical for reducing recovery time, meeting compliance requirements, and strengthening an organization's overall security posture. This guide examines the most common IR frameworks—NIST, SANS, and ISACA—to provide a clear understanding of their phases, core components, and practical application. By understanding these structures, cybersecurity professionals can better select, implement, and execute a plan that is effective for their specific environment.

### What is an incident?

An incident is an event that breaches an organization's system policy, hence affecting its confidentiality, integrity and availability.

### What is incident response?

This is the effort to quickly identify an attack, minimize its effects, contain damage, and remediate the cause to reduce the risk of future incidents. It is an organized approach in nature, that helps an organization eventually recover from a security breach/ incident.

### What is an incident response framework?

The purpose of an Incident response framework is to assist organizations with the creation of standardized response plans. The Framework outlines systems, processes, and responsibilities that guide the planning and response to a critical incident, as well as the support plans and training that provide the practical application.

> |   |   |
> |---|---|
> ||**Key Point: What vs. How**|
> 
> A framework typically guides **what** needs to be done, but not **how** it is done. A framework is also loose and flexible enough to allow elements to be added or removed as necessary to satisfy a particular organization or constituency.

### What are the benefits of using an incident response framework when responding to an incident?

- Quicker mitigation
    
- Organized approach
    
- Strengthens overall security
    
- Builds trust
    
- Compliance
    

### What are the various incident response frameworks?

- NIST (National Institute of Standards and Technology) Framework
    
- SANS (SysAdmin, Audit, Network, and Security) Framework
    
- ISACA (Information Systems Audit and Control Association) Framework
    

Now that we have established the core concepts of incident response, we will examine each of these frameworks in more detail.

## **NIST (NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY) FRAMEWORK**

The NIST framework is a foundational and widely adopted model, particularly within U.S. government agencies and large enterprises. It provides a high-level, cyclical process that emphasizes continuous improvement.

The National Institute of Standards and Technology (NIST) is an agency operated by the United States Department of Commerce which provides standards and recommendations for many technology sectors.

Within NIST, the Information Technology Laboratory (ITL) is responsible for developing standards and measurement methods for IT, including information security. It developed an influential model for incident response (IR), the Computer Security Incident Handling Guide Special Publication 800-61 (https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-61r2.pdf)

As per NIST, the major phases of the Cybersecurity Incident Response Process include:

1. Preparation
    
2. Detection & Analysis
    
3. Containment, Eradication & Recovery
    
4. Post-Incident Activity
    

![](https://cdn.cyberranges.com/public/user/62cffbfc24b42e0007480ce4/177e216b_IR.png)

### Preparation

Preparation is key to rapid response. Incident response methodologies typically emphasize preparation—not only establishing an incident response capability so that the organization is ready to respond to incidents, but also preventing incidents by ensuring that systems, networks, and applications are sufficiently secure. This section provides basic advice on preparing to handle incidents and on preventing incidents.

> |   |   |
> |---|---|
> ||**Key Point: Preparation is Foundational**|
> 
> For this stage, you need to prepare how to handle an incident. NIST defines several ways in which you can handle an incident with the available tools and resources in your organization. This is arguably the most critical phase; without proper preparation, all subsequent phases will be less effective.

The chain of communication in case of an incident is important, and that is why NIST defines it in the preparation stage. NIST organizes preparation into the following key areas:

#### **People and Communication**

##### Incident Handler Communications and Facilities

- Contact information for team members and external parties
    
- On-call information
    
- Incident reporting mechanisms (e.g., email, ticketing system)
    
- Issue tracking system for managing incidents
    
- Secure communication channels (e.g., using encryption software)
    
- Secure storage facility for evidence and sensitive materials
    

#### **Technology and Tools**

##### Incident Analysis Hardware and Software:

- Digital forensic workstations and/or backup devices
    
- Laptops for analyzing data, sniffing packets, and writing reports
    
- Spare hardware (workstations, servers, networking equipment)
    
- Blank removable media
    
- Packet sniffers and protocol analyzers
    
- Digital forensic software
    
- A "jump kit" with trusted versions of programs for evidence gathering
    

##### Incident Mitigation Software:

- Access to images of clean OS and application installations for restoration.
    

#### **Information and Documentation**

##### Incident Analysis Resources:

- Port lists and protocol documentation
    
- Security tool documentation (e.g., IDS, antivirus)
    
- Network diagrams and lists of critical assets
    
- Current baselines of normal network, system, and application activity
    
- Cryptographic hashes of critical files to detect unauthorized changes
    

> |   |   |
> |---|---|
> ||**Reflection Point:** How would you prioritize the list of 'Incident Analysis Hardware and Software' for an organization with a limited budget?|

_Model Answer: For a limited budget, prioritize versatile and essential tools. A digital forensic workstation (can be a powerful laptop), packet analysis software (like Wireshark, which is free), and a set of blank removable media for evidence collection are non-negotiable. Spare hardware could be virtualized to save costs. The focus should be on core capabilities: acquiring data, analyzing it, and storing it securely._

### Detection and Analysis

**Detection** involves collecting data from IT systems, security tools, publicly available information and people inside and outside the organization, and identifying precursors (signs that an incident may happen in the future) and indicators (data showing that an attack has happened or is happening now).

Essentially, users need to know the kinds of activities or indicators they should note and have an easy reporting process.

The major incident detection method is using various monitoring systems, which include the following:

- Firewalls
    
- Intrusion detection/prevention systems (IDS/IPS)
    
- Network traffic analysis systems
    
- Security information and event management (SIEM) systems
    

**The analysis** involves identifying a baseline or normal activity for the affected systems, correlating related events and seeing if and how they deviate from normal behaviour.

### Containment, Eradication, and Recovery

The goal of **containment** is to stop the attack before it overwhelms resources or causes damage. Most incidents require containment, so that is an important consideration early in the course of handling each incident. Containment provides time for developing a tailored remediation strategy. An essential part of containment is decision-making (e.g., shut down a system, disconnect it from a network, disable certain functions).

> |   |   |
> |---|---|
> ||**Watch out for this: Tipping Off the Attacker**|
> 
> Containment actions, such as disconnecting a server, can alert the attacker that they have been discovered. This may cause them to erase their tracks, deploy additional backdoors, or accelerate their attack. Decisions about containment must balance the need to stop damage with the need to preserve evidence and intelligence.

Organizations should create separate containment strategies for each major incident type, with criteria documented clearly to facilitate decision-making.

Criteria for determining the appropriate strategy include:

- Potential damage to and theft of resources
    
- Need for evidence preservation
    
- Service availability (e.g., network connectivity, services provided to external parties)
    
- Time and resources needed to implement the strategy
    
- Effectiveness of the strategy (e.g., partial containment, full containment)
    
- Duration of the solution (e.g., an emergency workaround to be removed in four hours, a temporary workaround to be removed in two weeks, a permanent solution).
    

After an incident has been contained, **eradication** may be necessary to eliminate components of the incident, such as deleting malware and disabling breached user accounts, as well as identifying and mitigating all vulnerabilities that were exploited. During eradication, it is important to identify all affected hosts within the organization so that they can be remediated.

In **recovery**, administrators restore systems to normal operation, confirm that the systems are functioning normally, and (if applicable) remediate vulnerabilities to prevent similar incidents. Recovery may involve such actions as restoring systems from clean backups, rebuilding systems from scratch, replacing compromised files with clean versions, installing patches, changing passwords, and tightening network perimeter security (e.g., firewall rulesets, boundary router access control lists).

Eradication and recovery should be done in a phased approach so that remediation steps are prioritized. For large-scale incidents, recovery may take months; the intent of the early phases should be to increase the overall security with relatively quick (days to weeks) high-value changes to prevent future incidents.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it critical to treat Containment, Eradication, and Recovery as distinct activities, even though NIST groups them into one phase?|

_Model Answer: They represent logically separate goals. Containment is about stopping the bleeding. Eradication is about removing the infection and its root cause. Recovery is about safely returning to business operations. Rushing from containment to recovery without proper eradication almost guarantees the incident will recur, as the underlying vulnerability or backdoor remains._

### Post-Incident Activity

A key part of the NIST Incident Response methodology is learning from incidents to improve the overall response process. Post-incident activity centres on lessons learned to accomplish two things: Improve the incident response capability and prevent the incident from recurring

Each incident response team should evolve to reflect new threats, improved technology, and lessons learned

The types of questions asked during the post-incident phase include the following:

- What happened, exactly? Build an incident timeline to determine this.
    
- What worked well? What didn't work as well?
    
- Which procedures failed or failed to scale to respond to the incident?
    
- Which staff roles worked and were performed appropriately?
    
- Were any mistakes made that impeded recovery?
    
- What staff actions could be improved?
    
- Which policies and procedures could be improved?
    
- How could this incident have been avoided?
    

While the NIST framework is comprehensive, some organizations prefer a more granular approach. We will now look at the SANS framework, which breaks down the response process into more discrete steps.

## **SANS (SYSADMIN, AUDIT, NETWORK, AND SECURITY) FRAMEWORK**

The SANS framework is highly regarded in the industry for its practical, six-step process that provides a clear and actionable guide for incident handlers.

The SANS Institute is a private organization which was established in 1989. It offers research ad education on information security. SANS is the world's biggest provider of security certifications and security training, as well as the largest collection of research about cybersecurity.

According to SANS, there are six steps involved in properly handling a computer incident:

1. Preparation
    
2. Identification
    
3. Containment
    
4. Eradication
    
5. Recovery
    
6. Lessons Learned
    

### Preparation

Preparation involves coming up with and defining principles, rules and practices that will guide the incident response process. Regardless of the cause of the incident, preparation is the most crucial phase, as it determines how well your team will respond to an incident.

In a SANS incident response plan, these are key elements that should be implemented in advance in this phase to help in mitigating any potential problems that may hinder one's ability to handle an incident:

#### **Governance and Planning**

- **Policy**: Provides a written set of principles, rules or practices. It guides whether an incident has occurred in an organisation. Ensure the policy is highly visible.
    
- **Response Plan/Strategy**: A plan to handle incidents, including a prioritization matrix based on business impact.
    
- **Documentation**: A critical, non-optional step. Documentation must answer: Who, What, When, Where, Why, and How?
    

#### **Operational Readiness**

- **Communication**: A plan for who to contact, when, and why, covering both internal and external stakeholders.
    
- **Team**: A well-defined Computer Incident Response Team (CIRT) with diverse expertise (e.g., security, legal, HR, PR).
    
- **Access Control**: Ensuring the CIRT has the necessary permissions to perform their duties effectively.
    
- **Tools**: Having the necessary hardware and software (e.g., forensic suites, analysis laptops, network taps) ready for use.
    
- **Training**: Regular drills and training exercises to ensure the team is skilled and the plan is effective.
    

### Identification

This step involves detecting deviations from normal operations in the organization, understanding if a deviation represents a security incident, and determining how important the incident is.

The SANS incident response identification procedure includes the following elements:

- **Setting up monitoring** for all sensitive IT systems and infrastructure eg using IDS
    
- **Analyzing events** from multiple sources including log files, error messages, and alerts from security tools eg firewalls and IDS.
    
- **Identifying an incident** by correlating data from multiple sources, and reporting soon to allow the CIRT team time to collect evidence and prepare for the preceding steps.
    
- **Notifying CSIRT members** and establishing communication with a designated command centre (for example this could be senior management or IT operations) as defined in the preparation phase.
    
- **Reporting** Assigning at least two incident responders to a live incident, one as the primary handler who assesses the incident and makes the decision, and the other to help investigate and gather evidence.
    
- **Documenting** everything that incident responders are doing as part of the attack—answering the Who, What, Where, Why, and How questions as defined in the preparation phase.
    
- **Threat prevention and detection capabilities** across all main attack vectors.
    

### Containment

The purpose of this step is to limit the damage and prevent any further damage from being caused

SANS incident response defines this in the following steps:

**Short Term Containment:** The aim of this is to limit the damage as soon as possible. This can be for instance isolation of a network segment of infected workstations or taking down a production server that was hacked and routing all traffic to a failover server.

**System Back Up:** This is necessary before wiping and reimaging any system to take forensic images of the affected system. The reason for this is to preserve evidence and have the forensic team analyze the images as they were during the time of the incident.

**Long-term containment:** This is the last step, which is where the affected systems can be temporarily fixed to allow them to continue being used in production while rebuilding clean systems. This involves removing accounts and backdoors left behind by the attacker on the affected systems and doing other work to minimize further escalation of the incident while allowing resuming of normal business operations.

### Eradication

This phase is intended to actually remove any artifacts introduced by the attacker and fully restore all the affected systems.

> |   |   |
> |---|---|
> ||**Watch out for this: Addressing the Root Cause**|
> 
> Simply deleting malware or reimaging a system is not enough. If the initial vulnerability (e.g., an unpatched application, a weak password) is not identified and fixed, the attacker can and will regain access. True eradication must address the root cause.

SANS eradication process includes:

- Reimaging include completely wiping and reimaging the affected system hard drive to ensure all malicious content is removed
    
- Preventing the root cause will be possible if the team understands what caused the incident, preventing further compromise. eg patching the vulnerability that the attacker leveraged.
    
- Applying basic security best practice
    
- Scan all the affected systems to ensure that all the malicious content is removed
    

### Recovery

The purpose of this phase is to bring affected systems back into the production environment carefully, as to ensure that it will not lead to another incident.

Some of the important decisions to make during this phase are:

- Time and date to restore operations – it is vital to have the system operators/owners make the final decision based on the advice of the CIRT.
    
- How to test and verify that the compromised systems are clean and fully functional.
    
- The duration of monitoring to observe for abnormal behaviours.
    
- The tools to test, monitor, and validate system behaviour
    

### Lessons Learned

The purpose of this phase is to complete any documentation that was not done during the incident, as well as any additional documentation that may be beneficial in future incidents The report should answer the Who, What, Where, Why, and How questions that may come up during the lessons learned meeting. The overall goal is to learn from the incidents that occurred within an organization to improve the team’s performance and provide reference materials in the event of a similar incident. The report should be kept short to not lose the audience's attention and remain professional.

> |   |   |
> |---|---|
> ||**Watch out for this: Avoid a Blame Session**|
> 
> The "Lessons Learned" meeting must be a "blameless post-mortem." The goal is to improve processes, not to punish individuals. Fostering a culture of psychological safety is crucial for honest feedback and genuine improvement.

Good lessons learned should include:

- When was the problem first detected and by whom?
    
- The scope of the incident.
    
- How it was contained and eradicated,
    
- Worked performed during recovery.
    
- Areas where the CIRT teams were effective.
    
- Areas that need improvement
    

It should also include time for suggestions and discussion between members on how to improve the overall team. This phase is extremely beneficial to have members share ideas and information to improve team effectiveness in future incidents.

> |   |   |
> |---|---|
> ||**Reflection Point:** Beyond the suggested questions, what is the single most important cultural element an organization needs to ensure the 'Lessons Learned' phase is truly effective?|

_Model Answer: A commitment to action. It is not enough to identify areas for improvement; the organization must allocate the resources (time, budget, personnel) to implement the recommended changes. Without this commitment, the lessons learned meeting becomes a hollow exercise, and the same mistakes will be repeated._

## **NIST VS SANS INCIDENT RESPONSE STEPS**

|   |   |
|---|---|
|### NIST|### SANS|
|Preparation|Preparation|
|Detection and Analysis|Identification|
|Containment, Eradication and Recovery|Containment|
|Post Incident Activity|Eradication|
||Recover|
||Lessons Learned|

> |   |   |
> |---|---|
> ||**Easy to Confuse: NIST vs. SANS Phases**|
> 
> The primary difference is granularity. NIST groups **Containment, Eradication, and Recovery** into a single phase, acknowledging they are related activities. SANS separates them into three distinct steps to emphasize that each requires a different focus and skillset. Similarly, NIST's "Post-Incident Activity" is functionally identical to SANS' "Lessons Learned." Both frameworks cover the same complete lifecycle.

## **ISACA (INFORMATION SYSTEMS AUDIT AND CONTROL ASSOCIATION) FRAMEWORK.**

The ISACA framework is often used by organizations with a strong focus on governance, risk, and compliance (GRC), as its structure aligns well with audit and control processes.

ISACA is engaged in the "development, adoption and use of globally accepted, industry-leading knowledge and practices for information systems."

The following are the phases of incident response by ISACA Framework:

1. Planning and preparation
    
2. Detection, triage and investigation
    
3. Containment, analysis, tracking and recovery
    
4. Post-incident assessment
    
5. Incident closure
    

### Other frameworks that guide incident response include:

- The Institute of Electrical and Electronic Engineers
    
- The Internet Engineering Task Force
    
- The European Union Agency for Cybersecurity
    

## **CONCLUSION**

Incident response frameworks like NIST, SANS, and ISACA provide the essential structure needed to manage security incidents effectively. While they may differ in the number of phases or terminology, they all follow the same fundamental lifecycle: prepare for incidents, identify and contain them when they occur, eradicate the threat and recover operations, and finally, learn from the experience to improve future responses. The choice of framework is less important than the commitment to adopting, practicing, and refining a structured approach. A well-rehearsed plan is the most critical tool for minimizing the damage and cost of any security breach.