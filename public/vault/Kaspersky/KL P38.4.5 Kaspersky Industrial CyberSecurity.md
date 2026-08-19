## Glossary

Administration Server

Kaspersky Security Center Administration Server

AMSI

Antimalware scan interface

API

Application programming interface

DMZ

Demilitarized zone

DPI

Deep packet inspection

EDR

Endpoint detection and response

EPP

Endpoint protection platform

ICS

Industrial control system

IDS

Intrusion detection system

IED

Intelligent electronic device

IoC

Indicator of compromise

IT

Information technology

KICS

Kaspersky Industrial CyberSecurity

KSC

Kaspersky Security Center

KSN

Kaspersky Security Network

KUMA

Kaspersky Unified Monitoring and Analysis Platform

MITRE ATT&CK

MITRE Adversarial Tactics, Techniques, and Common Knowledge

Network Agent

Kaspersky Security Center Network Agent

OS

Operating system

OT

Operational technology

PLC

Programmable logic controller

RDP

Remote desktop protocol

SCADA

Supervisory control and data acquisition

SIEM

Security information and event management

XDR

Extended detection and response

## [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_introduction)Introduction

This course describes **Kaspersky Industrial CyberSecurity (KICS)**.

KICS consists of specialized products and services designed to provide cybersecurity to industrial organizations. This solution implements a comprehensive approach to cybersecurity at all levels, from security analysis and employee training to advanced industrial network protection and incident response technologies.

This course provides an introduction to KICS for those unfamiliar with the specifics of industrial control systems (ICS) and the associated information security threats, demonstrating the main capabilities of the KICS solution.

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_what_this_course_is_about)What this course is about

The course consists of the following parts:

1. Introduction to industrial control system security
    
2. Kaspersky Security Center
    
3. Kaspersky Industrial CyberSecurity for Networks
    
4. Kaspersky Industrial CyberSecurity for Nodes
    
5. EDR capabilities
    

![[Pasted image 20260524190348.png]]

“Introduction to industrial control system security” gives a general idea of information security in the domain of contemporary automation systems designed for industrial processes and introduces the main elements of an industrial control system. This part of the course is primarily aimed at participants who are new to industrial control systems.  
In addition to automated control systems, we will present the Kaspersky Industrial CyberSecurity solution, describe its main elements and show what it can do to protect an industrial enterprise today.

In the **Kaspersky Security Center** part, we will briefly review the purpose and functions of Kaspersky Security Center, which allows you to manage Kaspersky solutions centrally.

The other parts elaborate on functions and capabilities of the products included in the Kaspersky Industrial CyberSecurity solution.

This course only covers theory. To study the KICS products in more detail, enroll on the technical edition of this course _KL 038 Kaspersky Industrial CyberSecurity_, which includes both theoretical and practical parts.

In this course, we will:

- Define industrial control systems
    
- Discuss the main threats to an automated control system and production process in the context of information security
    
- Explain the specifics of protecting operational technology (OT) networks, and how this differs from protecting information technology (IT) networks.
    
- Present and briefly describe the functionality of the products included in the KICS solution, and demonstrate real-world scenarios in which it is useful.
    

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_who_this_course_is_intended_for)Who this course is intended for

![[Pasted image 20260524190413.png]]

This course is intended for information security professionals who may not yet be familiar with the specifics of information security at industrial sites and who need an overview of the protection capabilities that Kaspersky Industrial CyberSecurity offers.

There are no specific requirements for participants to be acquainted with industrial control systems; the course does not presume profound knowledge of automation either; although knowledge and familiarity with industrial automation will definitely be an advantage.

## [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_1_introduction_to_industrial_control_system_security)1. Introduction to industrial control system security

In this part, we will talk about main threats and the security challenges of an automated control system and how Kaspersky Industrial CyberSecurity can protect such a system.

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_1_1_general_information_about_icss)1.1 General information about ICSs

Before we dive into the security of automated industrial systems, let’s take a look at industrial control systems.

|   |   |
|---|---|
||This part introduces the main tasks and components of a contemporary automated control system, but does not go into detail.|

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_ics_concept)ICS concept

- An industrial control system (ICS) monitors and automatically controls manufacturing processes.
    

![[Pasted image 20260524190437.png]]

As a rule, an ICS includes:

- Devices for controlling industrial equipment (sensors, relays, transducers). Controlled industrial equipment may include industrial pumps, boilers, turbines, electric motors, transformers.
    
- Programmable logic controllers (PLC), relay protection and automation (RPA) devices, transducers. These devices control the industrial process by collecting data from equipment, digitizing and processing it, and sending control signals to actuators.
    
- Network equipment and data gateways
    
- Database servers, archive (Historian) servers
    
- Stationary and mobile workstations of engineers and operators
    
- SCADA servers and operator panels (HMI). These servers host software that collects industrial process data from the entire system, processes signals from various automation and control devices, and displays this data on a human-machine interface (HMI).
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_what_is_the_purpose_of_an_ics)What is the purpose of an ICS?

Let’s look at a hypothetical example of a petrochemical process.

Our imaginary petrochemical plant produces some products. For the purposes of this course, it does not matter what these products are or how exactly they are produced. To keep things simple, we’ll just take a top-level look at the process.

Our products are obtained from a reaction of gases. First, the gases enter a reactor, where they react with each other. The products leave the reactor as vapors and are fed into a condenser and then into a vapor-liquid separator. The liquid enters a stripping column that separates the fractions, ultimately yielding our products.

You can see a simplified plant diagram in the image below.

![[Pasted image 20260524190504.png]]

To control and monitor the industrial process, we need to track the parameters involved in the process, for example:

- Pressure of gas in the pipes
    
- Temperature of the gas
    
- Pressure and temperature in the stripping column
    
- Gas flow rate in the pipes
    

If these parameters are not tracked, the industrial process could deviate from its optimal conditions, potentially resulting in:

- Reduced product quality
    
- Disruption of the industrial process
    
- Damaged industrial equipment
    
- Other adverse effects
    

Automation can help improve the efficiency of industrial processes and prevent accidents.

Industrial PLCs process the status information and parameters of the industrial process, and this data is sent to the SCADA system that visualizes it and makes it human-readable. This lets the operators monitor and control all elements of the system in a centralized manner.

![[Pasted image 20260524190515.png]]

ICS developers use PLCs and SCADA to monitor and control an industrial process:

- Monitor the current status of the industrial process.
    
- Automatically control the industrial process
    
- Handle lockout and safety controls
    
- Remotely control equipment
    

Deploying such an automation system can improve product quality, process reliability, and workplace safety.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_composition_and_typical_structure_of_an_ics)Composition and typical structure of an ICS

Let’s now examine the main ICS elements of our industrial process in more detail. This will help us understand how best to protect it against cybersecurity threats.

The main elements of the ICS design under consideration are:

- Primary equipment
    
- PLCs
    
- Network equipment
    
- ICS and archive servers
    
- Workstations
    

![[Pasted image 20260524190527.png]]

**Primary equipment** comprises apparatus and machines directly involved in the industrial process. These are equipped with various instrumentation devices (such as sensors and relays), which are electrically connected to input/output modules of PLCs using various methods, such as:

- Analog input/output
    
- Discrete input/output
    
- Twisted pair
    
- CAN bus
    

When designing the ICS, the engineer chooses a suitable PLC type and a set of I/O modules, depending on the specific primary equipment.

**PLCs** are specialized microprocessor-based devices running proprietary operating systems (firmware) tailored to domain-specific tasks. Modern PLCs have a modular architecture and include the following components:

- Power supply
    
- Central processing unit managed by a real-time operating system
    
- I/O modules
    
- Communication modules
    

Combining modular architecture with software-defined logic allows using the same hardware and software platform to implement automation systems for various industries, accommodating the special features of the processes involved.

A PLC:

- Receives, processes and stores data.
    
- Runs a loop that implements the process control logic.
    
- Communicates with other smart devices and the SCADA server.
    
- Controls actuators automatically or at the operator’s command
    

The developer of the PLC provides a specialized software package that is used to create a PLC project: a program stored in PLC memory which contains the configuration of the device, its settings, a list of processed signals, and the logic.

Other elements of an ICS include **ICS servers** and **archive servers**. One of the most important is the server hosting the SCADA system.

A **SCADA (supervisory control and data acquisition)** system:

- Collects process data from field devices
    
- Processes data from the entire system and provides a visual representation of the data
    
- Controls the industrial process
    
- Notifies operators of disruptions to normal operations
    
- Provides operators with a graphical user interface
    

A SCADA system’s distribution package contains a set of drivers and software modules for communicating with various devices via industrial data transfer protocols. Drivers are normally installed together with the SCADA system’s main package.

The ICS programmer develops logic for the SCADA system in a software development environment. This development environment is often provided together with the SCADA system’s main package. The industrial program that is developed is called a SCADA project.

The designer can allocate specialized servers for storing historical data in the ICS. They are called archive (historian) servers.

**Workstations** are used in the ICS to create automated workplaces for administrators, engineers of various departments, operators and other personnel.

In addition to general-purpose applications, special-purpose software is installed on industrial workstations, for example, an integrated development environment (IDE) for programming industrial devices (RSLogix, Siemens TIA Portal, Schneider Electric Control Expert, CODESYS, etc.)

Multiple workstations connect to ICS servers to visualize operational data and provide a user interface. An operator uses a workstation to monitor and control the industrial process. Depending on their roles, employees have access to different subsets of functionality of the SCADA system. For instance, an electrical engineer sees only the electrical schematic of the facility and its parameters, while on-duty operators see only the general schematic and its state.

**Network and telecommunications equipment** combines all ICS components into a local area network and transmits data:

- Switches
    
- Routers and firewalls
    
- Converters
    
- Data diodes
    
- Wi-Fi routers and IoT gateways
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_industrial_control_system_software)Industrial control system software

We have examined ICS components in detail. Now, we need to study the software installed on system nodes.

![[Pasted image 20260524190548.png]]

Software used in an ICS can fall into several categories:

- **System software**.  
    Used on devices of all types to manage hardware resources and application software. It depends on the device type, and can include the following:
    
    - General-purpose desktop or server operating systems
        
    - Embedded operating systems
        
    - Firmware and real-time operating systems (RTOS)
        
    - Virtualization systems
        
    - Drivers
        
    
- **General-purpose application software**.  
    Runs on top of an operating system. Such software performs generic tasks and can be found on most workstations. Examples of packaged software:
    
    - Office software
        
    - Graphics editors
        
    - Browsers
        
    - Archiving software
        
    
- **Special-purpose application software**.  
    Software for narrowly defined tasks. In ICS systems, such software typically includes:
    
    - DBMS
        
    - Applications and modules for SCADA and archive servers
        
    - Software for visualization in HMI
        
    - Engineering software for workstations: CAM/CAD, IDE
        
    - Software for simulation and testing
        
    
- **Software that runs on industrial devices**:
    
    - Runtime environment for high-level languages
        
    - PLC software units for logic instructions and diagrams (SFC, FBD)
        
    

Software can be the target or a tool of an attack. Therefore, its security is one of the most important requirements for office software where security-minded continuous delivery (DevSecOps) is widely used.

However, in case of industrial automation systems, security is sometimes sacrificed for competitiveness or technological independence (import substitution). Nevertheless, there are some positive trends, and some vendors are becoming mature enough to implement various measures aimed at hardening their solutions, for example, static code analysis, digitally-signed firmware, or support for encryption protocols.

The existence of vulnerabilities should not be an excuse to forgo digitalization, but it is paramount to fix the most critical vulnerabilities or apply mitigation measures until they can be fixed. Cybersecurity regulators, vendors and researchers issue regular security bulletins that describe vulnerabilities found in popular applications and how to fix them. Nevertheless, in ICS networks, application software often contains unfixed vulnerabilities that attackers may use to compromise the system.

To better understand the protection mechanisms that we describe in this course, we must also consider the most critical data stored on ICS devices:

- Databases
    
- PLC projects
    
- SCADA projects
    

PLC and SCADA projects are unique in that they are purpose-built for a specific industrial process and equipment. Such data can be considered confidential because an adversary may use it to prepare an attack on the industrial process itself; however, the most critical goal is preserving their integrity and availability.

By compromising such data, an attacker may gain full control of the ICS or trigger an accident.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_possible_measures_to_protect_an_ics)Possible measures to protect an ICS

We have discussed which components comprise the ICS of our petrochemical plant and which software is installed in it. Now we can proceed to cybersecurity issues.

The best way to protect our industrial network is to completely isolate it from any communications with any other systems.

This method is genuinely effective. However, before we employ such a radical method, let’s analyze the advantages of integrating our ICS with other systems.

- We can forward industrial data from the ICS to office systems (MES, ERP). This improves various business processes, such as:
    
    - Resource accounting and procurement scheduling
        
    - Production planning and maintenance scheduling
        
    - Calculation of production volumes
        
    - Calculation of performance indicators
        
    
- In accordance with industry regulations, we are obligated to send various data from our system to regulators. Separate data collection systems are currently used for this purpose. However, we can send data directly from the ICS and eliminate these unnecessary systems.
    
- A typical petrochemical production chain is large and geographically distributed. We have a dispatch control center that monitors the operation of all geographically distributed facilities to ensure optimal performance. Current measurements and the state of equipment forwarded from the ICS will help operators respond faster to any changes in the system.
    

![[Pasted image 20260524190602.png]]

You can see that complete isolation of ICS from related systems increases the cost of production and sets back business processes.

|     |     |
| --- | --- |
 
|Moreover, complete isolation (or "air gap") does not by itself guarantee security. Industrial networks regularly undergo maintenance and servicing. During these operations, contractors and maintenance personnel will connect the following to the ICS:<br><br>- External devices<br>    <br>- External storage media<br>    <br>- External management interfaces|![[Pasted image 20260524190622.png]]|

All these operations are fraught with cyber-risks.

This means that even an isolated system needs an information security system that, at a minimum, must be able to:

- Protect against file threats
    
- Identify devices
    
- Control access from external information systems
    
- Control the connection of storage media
    

We must conclude that any industrial network needs an information security system. In this course, we will consider an ICS integrated with other systems.

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_1_2_cybersecurity_threats_to_an_ics)1.2 Cybersecurity threats to an ICS

We have discussed industrial control system structure; now let’s talk about threats.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_why_would_anyone_attack_an_ics_network)Why would anyone attack an ICS network?

|   |   |
|---|---|
 
|By attacking industrial facilities and critical infrastructure, attackers may pursue varied goals, such as:<br><br>- Data encryption with subsequent extortion<br>    <br>- Crypto mining<br>    <br>- Cyber espionage<br>    <br>- Sabotage<br>    <br>- Hacktivism|![[Pasted image 20260524190650.png]]|

The attacker may be an amateur hacker, a seasoned hacker collective, or a hostile state actor. The better the perimeter is protected, the more time and resources an attacker needs to succeed.

In addition to targeted attacks, devices in industrial networks regularly become exposed to infection by worms and viruses that spread across networks or via removable media.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_threats)Threats

The industrial network contains computers running common operating systems that, in addition to specialized industrial software, also run office and auxiliary software for everyday tasks, as well as remotely accessible applications and services, such as web servers, FTP servers, DBMSs and remote access services. Adversaries can find information about the vulnerabilities of these operating systems and software in open sources or on the dark web, and select malware and tools to attack these computers.

![[Pasted image 20260524190700.png]]

This situation is made worse by the fact that industrial networks are more vulnerable to typical cybersecurity threats because of the following specific characteristics of these networks:

- Software is rarely updated in industrial control systems because updates typically require personnel to plan maintenance, obtain approvals, and stop the industrial process or temporarily put devices out of service.
    
- The average service life of industrial control systems is 10-15 years, which means that software often runs on obsolete and weak hardware.
    

Even a simple virus or Trojan could damage this sort of network, not to mention targeted attacks on ICS facilities.

There is also an entire class of threats that are especially dangerous for industrial networks. Such threats target vulnerabilities of industrial control systems to directly interfere with the process.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_how_do_threats_reach_an_ot_network)How do threats reach an OT network?

Despite the existence of international and industry-specific industrial cybersecurity standards, stringent laws and regulatory requirements for critical information infrastructure (CII) in each country, the probability of a threat being realized in an OT network is quite high; publicized cases can hardly serve as a reliable gauge of this probability. In practice, unfortunately, even large organizations can succumb to attacks despite employing information security staff and essential protection measures.

Attacks are facilitated by:

- Weak segmentation of the corporate network
    
- Legacy software and hardware with vulnerabilities
    
- Remote access for contractors
    
- Weak remote access (SSH, RDP) passwords
    
- Lack of control over removable storage media
    
- Employees failing to maintain robust digital hygiene (visiting suspicious websites, following phishing links)
    
- Falsely believing that isolated networks can never be attacked (lack of essential threat protection of endpoint devices).
    

The MITRE website lists known techniques and tactics used in industrial attacks [https://attack.mitre.org/techniques/ics/](https://attack.mitre.org/techniques/ics/).

Kaspersky ICS Cert experts have prepared a [**list of cybersecurity measures**](https://ics-cert.kaspersky.com/publications/reports/2026/02/05/recommendations/) that we recommend for reducing the attack surface of corporate infrastructure across all sectors and industries.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_current_information_security_challenges)Current information security challenges

Industrial information security experiences a digital transformation trend that is similar to what is happening in enterprise systems, but with some special features:

- Switching to digital communication technologies (mostly Ethernet)
    
- Modern architectural solutions:
    
    - Decentralized management control systems from distributed control systems (DCS) to cloud/edge computing
        
    - Open ICS and app stores
        
    
- Modern digital technologies:
    
    - Industrial Internet of Things (IoT) and М2М communications
        
    - Big Data and digital twins
        
    - Artificial intelligence
        
    
- Growing numbers of IT systems integrated with OT networks: MES, QMS, WMS, ERP
    

|   |   |
|---|---|
 
|It’s clear that implementing such solutions multiplies the number of digital devices and the amount of data that has to be exchanged, and necessitates ever larger and more complex industrial networks. Maintaining such an infrastructure is not easy, and keeping it protected from cyber threats can be an even more daunting task.|![[Pasted image 20260524190721.png]]|

The advent of such systems increases cybersecurity risks:

- Cybersecurity measures and tools are not always implemented right away when infrastructure changes. The need to commission a facility on schedule often supersedes security considerations, so security measures are implemented in a limited fashion.
    
- Network connectivity of IT systems with previously isolated OT networks increases the likelihood of an attack spreading from the enterprise environment, despite network segmentation and network protection measures.
    
- Network devices for IoT (routers, gateways) and proprietary digital solutions (which may be, for example, developed in-house) are often based on open-source code. Such solutions may have weak protection measures and even vulnerabilities. Keeping track of vulnerabilities, let alone eliminating them is difficult and expensive, which may leave such systems open to exploitation, letting an attacker gain a foothold in the infrastructure.
    
- Developers are prone to reliance on AI when coding their applications. However, code snippets suggested by AI may not take into account the special characteristics or purpose of the systems being developed, which may lead to security lapses or undocumented features.
    
    Moreover, neural networks may be vulnerable to data manipulation because they rely on their training data. Theoretically speaking, an attacker can manipulate the training dataset (data poisoning) to influence the results produced by the model in a certain way.
    
- Attackers keep abreast of trends and also leverage AI for their nefarious purposes. Many services detect and block attempts to create malicious code or gain information about ways to attack a system, but hackers have learned to formulate their prompts in ways that allow them to circumvent such checks. In addition to development and obfuscation of malicious code, neural networks can be used to adapt tools, automate the analysis of gathered intelligence about the infrastructure, produce personalized phishing copy, and do many other things. All this allows preparing and realizing an attack quicker, and helps evade detection.
    
- The greater the variety of systems and services, the greater the likelihood of a software supply chain attack aimed at developers and vendors of solutions used at the facility. This tactic can be used to gain access to the infrastructure of a target facility if a direct attack on the perimeter of the organization is impossible or would require disproportional effort.
    
- Given the tumultuous geopolitical environment in various parts of the world, recent years have seen the rise of [**hacktivism**](https://encyclopedia.kaspersky.com/glossary/hacktivism/), that is, attacks whose perpetrators do not pursue financial gain, but instead focus on causing harm to the target organization.
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_consequences)Consequences

**The consequences of cybersecurity threats being realized include:**

- Disruption of the industrial process
    
- Lost control of the industrial process
    
- Loss of connectivity with remote facilities
    
- Destruction of data
    

An incident due to an ICS cyberthreat being realized may be just the beginning. The consequences of an accident could include:

|   |   |
|---|---|
 
|- Disruption of critical infrastructure<br>    <br>- Threat to human health<br>    <br>- Environmental damage<br>    <br>- Destruction of information and wrecking of equipment<br>    <br>- Fines and other financial sanctions imposed by customers, contractors and regulators<br>    <br>- Criminal charges for failing to secure CII assets<br>    <br>- Large-scale social and political consequences, including endangering the national security of the country where the incident occurs|![[Pasted image 20260524190800.png]]|

In the end, the attacked company will need to investigate the incident, submit reports to regulators, and restore normal operation, which will definitely be accompanied by financial losses.

On the one hand, managers of most industrial companies recognize the importance of keeping assets and technology up to date, and implementing monitoring and predictive analytics systems to maximize efficiency. On the other hand, they often underestimate the importance of cybersecurity measures for preventing outages, leaving the company vulnerable to cyberthreats which can eventually be realized.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_examples_of_cybersecurity_incidents)Examples of cybersecurity incidents

History knows many cybersecurity incidents that have brought down industrial facilities. In some cases, ransomware was used to destroy data on computers, and in other cases, malware was purpose-built for industrial systems and tailored to specific types of industrial devices.

Information about cybersecurity incidents involving critical infrastructure rarely becomes publicized, but there have been a number of large-scale events impacting enterprises and even whole industries around the world. The following table lists the most notorious incidents with cyberphysical effects.
# Table 1. Notorious cybersecurity incidents in the industrial sector

| Year | Cyber incident                 | Target of the attack                               | Effects                                                                                                                                                                  | MITRE |
| ---- | ------------------------------ | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----- |
| 2010 | STUXNET                        | Uranium enrichment facility                        | A worm destroyed almost a fifth of Iran’s nuclear centrifuges, infected over 200,000 computers, and caused physical degradation of 1000 machines                         | S0603 |
| 2016 | CrashOverride / Industroyer    | Automation systems of power plants and substations | A whole malware toolkit was used to infect SCADA servers, exploit vulnerabilities of automation devices, and disable the primary equipment of power plants               | S0604 |
| 2017 | NotPetya/ExPetr                | Windows servers and workstations                   | Massive damage caused to a variety of companies and industries. Files affected by the virus were not intended to be decryptable; destruction of information was the goal | S0368 |
| 2017 | WannaCry                       | Windows servers and workstations                   | The worm spread rapidly and encrypted data on over 100,000 computers around the world in less than one day                                                               | S0366 |
| 2017 | Triton                         | Emergency prevention system                        | Immediate effect on industrial devices of a hazard monitoring and emergency prevention system                                                                            | S1009 |
| 2021 | Attack on Iranian gas stations | Gas station information system                     | 70% of Iranian gas stations disrupted, fuel supply impacted                                                                                                              | -     |
| 2025 | Attack on Polish power plants  | Automation systems of power plants and substations | RTUs disabled; the operator lost control over distributed power generation                                                                                               | -     |
Manufacturing and logistics companies are often forced to halt operations because of their manufacturing execution systems becoming disabled or in order to contain a threat. For example:

- [**Colonial Pipeline attack (2021)**](https://ics-cert.kaspersky.com/publications/reports/2021/05/21/darkchronicles-the-consequences-of-the-colonial-pipeline-attack/) — an attack on one of the largest pipeline operators in the United States. To prevent more grave consequences, some OT systems were disabled, resulting in a 5-day halt in all pipeline operations on the East Coast.
    
- [**Attack on Jaguar Land Rover (2025)**](https://ics-cert.kaspersky.com/publications/reports/2025/12/18/a-brief-overview-of-the-main-incidents-in-industrial-cybersecurity-q3-2025/#attacks-leading-to-denial-of-operations). The attack paralyzed the JLR manufacturing facility for 4 weeks and impacted 5000 British organization, causing 2 billion dollars in total damage to the economy of the UK. Perhaps, the timely shutdown of some process systems prevented the attackers from getting to the OT segment, however the data stolen by hackers was later found to include backend development files of the vehicle infotainment system, which theoretically might have led to consequences of a more global nature.
    

For reports on the latest attacks on industrial sites, refer to the corresponding section of the Kaspersky ICS CERT portal: [https://ics-cert.kaspersky.com/publications/reports/](https://ics-cert.kaspersky.com/publications/reports/). There you can find quarterly reports on the most important incidents and the evolution of the threat landscape for industrial automation systems.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_threat_landscape)Threat landscape

According to the report on threats for the 3rd quarter of 2025, more than 20% of computers encountered cyberthreats. Malicious objects that Kaspersky products block on ICS computers can belong to one of three groups based on purpose and propagation method:

- **Malicious objects for initial infection**  
    Online resources from the deny list, infected documents, malicious scripts and phishing JS/HTML pages (can also be employed at later stages of an attack, for example, for persistence or lateral movement).
    
- **Next-step malware**  
    Spyware, ransomware, and crypto miners.
    
- **Self-propagating malware**  
    Viruses and worms
    

![[Pasted image 20260524191055.png]]

Notably, old ICS-related viruses and worms (whose C&C servers have already been disabled) are detected quite often. They can still impair security — for example, by opening network ports and reconfiguring systems — and may also lead to software malfunctions and denial of service.

New versions of worms are also detected in ICS networks; adversaries use them to spread spyware, ransomware and miners. To propagate over the network, these worms typically use the following:

- Exploits of known vulnerabilities of network services (for example, SMB, RDP), which can still be found in industrial networks
    
- Previously stolen authentication credentials (including access tokens)
    
- Brute-forcing passwords
    

The threat landscape also depends on the industry, the state of geopolitics in the given region, and the activity level of large hacker groups.

In light of the above, it’s worth reiterating that any company can become the victim of an attack targeting the OT segment, therefore comprehensive protection has to be ensured beforehand and must not boil down to basic perimeter defenses such as firewalls and data diodes.

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_1_3_specifics_of_industrial_cybersecurity)1.3 Specifics of industrial cybersecurity

Now that we have looked at the threats and risks, we can see that implementing information security measures in the industrial segment of the network is a necessary condition for uninterrupted operation of facilities.

In this sections we will discuss why specialized means of protection must be used in operational technology (OT) networks, which are not the same as the classical antivirus solutions geared towards IT systems.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_comparing_ot_and_it_networks)Comparing OT and IT networks

We have examined the cybersecurity threats facing our plant’s ICS. Now, let’s discuss the specifics of operational technology (OT) systems and how they differ from information technology (IT) systems.

**Data type**

IT and OT systems perform different functions in the organization. The purpose of IT systems is primarily data storage, processing and transmission, as well as giving the user the means to work with the data. In contrast, the main purpose of OT systems is to control the environment, physical processes, and equipment, ensuring the efficiency and safety of the process.

IT networks deal with a great variety of data types such as text document, tables, databases, audio and video, etc. OT networks are geared towards real-time information about the state of the process and storage of historical data and special files, such as configuration projects of SCADA servers and programmable devices, whose integrity must be maintained at all times.

![[Pasted image 20260524191108.png]]

**Infrastructure**

IT and OT infrastructures are also composed of different assets. Computers in IT networks run general-purpose operating systems (predominantly Windows and Linux) that focus on data-related tasks. While OT networks do contain many such computers as well, workstation and server machines in industrial networks are relatively less prominent than in the IT sector because the majority of assets is represented by industrial systems and automation devices running proprietary operating systems.

The software of IT systems is regularly updated and can be easily delivered to endpoints because they are connected to the internet. In an enterprise environment, administrators centrally distribute updates to computers linked by a common network. Installing updates is easy, and offers obvious benefits to users, such as new functionality, improved performance, and elimination of vulnerabilities, so most IT professionals strive to keep their assets up to date.

Industrial networks face an almost opposite situation, where a major factor is uninterrupted operation of devices. This necessitates careful planning of updates, which are typically deployed in stages:

- Studying the changes if an update introduces functional changes in addition to vulnerability-related fixes
    
- Evaluating whether the update is necessary
    
- Examining the update procedure and the recommendations of the vendor/developer
    
- Checking the table of compatibility with other software and hardware
    
- (In some cases) working out new parameters and settings if firmware of industrial devices is being updated
    
- Preliminary testing (for especially important systems)
    
- Preparing backup devices in case something goes wrong
    
- Harmonizing the update schedule with other departments and management
    
- Carrying out the procedure strictly within maintenance windows
    

All of this is labor-intensive and risky for the responsible personnel. We should not forget the main rule of engineering either: "if it ain’t broke, don’t fix it". As an example, let’s look at an automation system for electrical substations. Updating firmware requires taking the primary and backup sets of equipment out of service one by one, and if the update fails or falls behind schedule for one of those, the risk of damaged equipment in case of an incident somewhere in the power network is steeply increased.

**Life cycle**

IT hardware typically has a short lifecycle and quickly becomes obsolescent, given the pace of change in the IT sector. The software is regularly updated, raising the bar for the performance of computers. Developers also tend to limit or discontinue the support of software versions that are too old.

In contrast, in OT networks, legacy hardware and vulnerable versions of operating systems remain in use because of the long lifecycle of industrial automation systems, which can reach 20 to 25 years. Many major global vendors do not set a fixed end-of-life date for their devices, pointing out that with proper maintenance and in benign environmental conditions, the electronics may stay serviceable for 25 years or longer.

Throughout the lifecycle of industrial systems, the list of assets and installed software rarely changes, which again follows from the strictly defined purpose of the systems. Sometimes updating software or operating systems is an impossible or financially unsound proposition (setting aside the cybersecurity risks). This leads to a broad range of devices in OT networks running with known vulnerabilities for a long time; attackers may exploit these based on publicly available information.

**Networking differences**

Enterprise IT networks typically use a limited set of communication protocols, but in OT networks, one can find a variety of communication technologies and a multitude of standardized and proprietary protocols (for example, IEC, OPC, Modbus, Profinet, Siemens S7, Ethernet/IP). The main focus of such protocols is fast and reliable communication, while security may be an afterthought. Some modern Ethernet-based protocols support encryption and authentication, but in practice, their use is far from universal. Here are some of security problems that exist:

- Receiving and executing commands from illegitimate sources
    
- Vulnerability to DoS attacks
    
- Possible eavesdropping on communication between devices
    
- Open standards and protocols make it easier for attackers to prepare utilities and self-propagating malware to issue control signals to digital devices (for example, Industroyer, Triton).
    

**Architecture**

Enterprise IT systems are easy to administer for several reasons: the operating systems and application software are uniform across the network and connected to a common network controlled using a domain controller. In industrial networks, system may be varied even within one facility, and products of different automation vendors may coexist. For example:

- Automation of a complex and multi-stage manufacturing facilities (different shops and production lines)
    
- Power supply control
    
- Fire protection and physical security systems
    
- HVAC and lighting control
    

OT networks are also typically segmented and have fully isolated parts (ranging from a handful of computers to subnets with hundreds of devices), which naturally makes administration more complicated and impairs observability.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_priorities_of_information_security)Priorities of information security

As for priorities, in the world of enterprise cybersecurity, experts frequently refer to the "CIA triad".

The **CIA (confidentiality, integrity and availability) triad** is a fundamental cybersecurity model. Cybersecurity experts use this model to assess the cybersecurity of an enterprise infrastructure.

It comprises three key aspects:

- Confidentiality
    
- Integrity
    
- Availability
    

Let’s compare the information security priorities of IT and OT systems.

**Information security priorities of IT systems**:

|   |   |
|---|---|
 
|Data confidentiality is the highest priority for cybersecurity in IT systems. All cybersecurity measures are primarily aimed at ensuring that only users with the appropriate permissions can access specific information.<br><br>The next priority is **integrity**. Integrity means that users can trust the data or information system. In other words, only employees with appropriate access rights can change all data or the system.<br><br>The third priority for IT system security is **availability**. All data and systems must be available when needed.|![ciatriadforinformationtechnology](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/media/ciatriadforinformationtechnology.png)|

**Information security priorities of OT systems**:

|   |   |
|---|---|
 
|The top priorities in an industrial network are **continuity** and **safety** of the industrial process. This is the main difference between the security principles of OT and IT systems.<br><br>The next highest security priorities in OT systems are **availability** and **integrity** of the main ICS functions.<br><br>Data **confidentiality** is the lowest priority in an industrial network.|![[Pasted image 20260524191210.png]]|

In practice, the priorities of teams responsible for IT and OT infrastructures may clash. The IT personnel that is often responsible for the overall security policy, procedures, and requirements, may not have a deep understanding of the OT systems, which makes it harder to adopt an effective information security strategy at the company.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_standardization)Standardization

Special features of ICS networks have necessitated a series of cybersecurity standards [ISA/IEC 62443](https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards), which describe the comprehensive protection of infrastructure. These standards regulate technical and procedural measures and spreads the responsibility for minimizing cyberattack risks across operators, system integrators, and equipment vendors.

ISA/IEC 62443 covers five areas: basic information security requirements, zone and conduit model, security levels, security level lifecycle, and risk analysis.

There is another equally well-known series of standards used in industrial information security: NIST SP 800-82 "Guide to Industrial Control Systems (ICS) Security" and NIST SP 800-53 "Security and Privacy Controls for Federal Information Systems and Organizations".

These international standards are the most popular, but each country may stipulate local standards, laws, and industry-specific regulations, and large organizations may have their own corporate profiles.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_industrial_network_limitations)Industrial network limitations

We cannot use conventional security tools for an ICS.

Typically, such security tools immediately block a detected threat. For example, they may block legitimate utilities on workstations or communication between industrial devices. This could disrupt the continuity of industrial processes.

![[Pasted image 20260524191236.png]]

When designing the security protections of a typical ICS, one also needs to account for the following limitations:

- The diversity of operating systems, some of which may be past their EOL (Windows XP, Windows 7)
    
- No internet access on endpoints
    
- Infrequent updates
    
- Automatic response to threats is risky or impossible
    
- Certified software must be used
    

Conventional antivirus protection tools are unable to work effectively in this type of system. Moreover, using such tools in an industrial network will leave the following unprotected:

- Lower level of the ICS
    
- Data transmission networks
    
- Nodes on which the tool cannot be installed because of technical reasons
    

Considering all these peculiarities and limitations, it is clear that the OT network must be protected by a specialized and comprehensive solution supported by a vendor with deep expertise in ICS information security.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_requirements_for_industrial_network_protection)Requirements for industrial network protection

An ICS security solution must meet the following requirements:

![[Pasted image 20260524191248.png]]

|   |   |
|---|---|
 
|KICS meets most of the international standards requirements for protecting industrial facilities. In particular, the products are certified to comply with the requirements of IEC 62443-4-1:2018 ("Secure product development lifecycle requirements"), which outlines security requirements for the development of products used in industrial systems. In addition, using KICS software products helps cover many requirements of the IEC 62443-3-3 standard regarding the security of systems used to control and manage industrial processes.|![[Pasted image 20260524191254.png]]|

The solution is also regularly tested for compatibility with widespread industrial software, and the test results are tracked in a registry. To view the complete list of certificates and compatibility statements, go to [https://www.kaspersky.com/enterprise-security/industrial-cybersecurity/certification](https://www.kaspersky.com/enterprise-security/industrial-cybersecurity/certification).

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_1_4_kaspersky_industrial_cybersecurity_solutions)1.4 Kaspersky industrial cybersecurity solutions

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_a_comprehensive_approach_to_protecting_ot_systems)A comprehensive approach to protecting OT systems

Now we are familiar with the cybersecurity threat model and specific characteristics of an ICS. To complete the introductory part of the course, let’s look at the architecture of an XDR (Extended Detection and Response) solution.

It would be a mistake to focus on protecting network nodes and simply install endpoint protection applications and a separate application for network control, monitoring and analysis.

An information security system with this type of setup would be able to:

- Protect the ICS against classic cybersecurity threats
    
- Detect some advanced threats
    

Cybersecurity analysts would only be able to investigate security incidents using the network monitor interface based on an attack’s network activity traces. To find advanced threats in the ICS, analysts would have to manually correlate events received from endpoint protection and network monitoring applications. This type of correlation is vulnerable to human error, meaning some threats may go undetected due to mistakes or lapses in attentiveness.

Cybersecurity personnel will attempt to neutralize a threat detected by an analyst using an endpoint protection application. To neutralize the threat, they must reconfigure the policy of endpoint protection applications or block the threat based on specific attributes such as:

- File hash
    
- File path
    
- Application name
    
- IP address
    

Personnel may fail to neutralize a threat in time because this process is tedious and time-consuming. In addition, information from two separate data sources is sometimes simply not enough to fully neutralize a threat.

An XDR (extended detection and response) approach provides better protection for an ICS.

XDR helps detect and respond to incidents by analyzing the following data on a single platform:

- Data on detected threats
    
- Telemetry
    
- Data from crucial cybersecurity applications (firewalls, endpoint protection, EDR, web gateways, etc.)
    

This approach simplifies cybersecurity operations and improves analysis of network security.

In an ICS, XDR helps:

- Manage security tools in a centralized manner
    
- Monitor the security system
    
- Consolidate data on threats, telemetry and devices in the industrial network
    
- Correlate collected information
    
- Respond to security incidents in a centralized manner
    

But we remember that ICS cybersecurity has its own specifics. Its main priority is safety and continuity of the industrial process. Therefore, in the industrial world, XDR cannot just automatically respond to all security threats. The response must be performed manually or semi-automatically by qualified engineers. This will reduce the impact on the industrial process.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_xdr_for_industrial_enterprises)XDR for industrial enterprises

Kaspersky offers an industrial XDR platform that consists of the following components:

- Kaspersky Industrial CyberSecurity for Networks — network monitoring, analysis and control
    
- Kaspersky Industrial CyberSecurity for Nodes — end node protection
    
- Kaspersky Endpoint Agent or the EDR agent built into the EPP — EDR
    
- Kaspersky Security Center — centralized management
    
- Kaspersky Professional Services
    

![[Pasted image 20260524191404.png]]

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_products_included_in_kics_xdr)Products included in KICS XDR

Software products provided as part of the Kaspersky Industrial CyberSecurity XDR platform:

- Detect network and file threats.
    
- Take an inventory of the network based on actual network activity.
    
- Take an inventory of software on nodes.
    
- Log and display information security risks.
    
- Track changes of hardware configuration.
    
- Audit the security of the most critical nodes.
    

Kaspersky Industrial CyberSecurity for Nodes protects nodes against classical cybersecurity threats and can monitor the integrity of programs that run on PLCs and control the industrial process.

The EDR component can be either installed as a standalone **Kaspersky Endpoint Agent** application or built into the EPP (for the sake of simplicity, from now on, we will refer to any of these versions of the EDR agent as the **Endpoint Agent**). This agent gathers telemetry and extended context of the threat. Information security personnel can view this information in KSC and KICS for Networks and thoroughly analyze incidents and respond to detected threats by isolating a host, preventing execution of files, etc.

The **Kaspersky Industrial CyberSecurity for Networks** software is deployed on a dedicated server in one or more points in the network to analyze copies of traffic and telemetry from nodes. Based on this data, the application trains on the "normal" state of the network to then be able to identify any deviations or anomalies. In addition, the application:

- Has an Intrusion Detection System (IDS)
    
- Detects device vulnerabilities, insecure network architecture, and information security risks of industrial control systems
    
- Groups and correlates its own events and events from KICS for Nodes
    

**Kaspersky Security Center** lets you centrally manage KICS applications via policies and tasks. It also provides a single interface for analyzing and responding to security events sent by all Kaspersky applications.

Additionally, you can install **Kaspersky Unified Monitoring and Analysis Platform (KUMA)**, a SIEM system that can be configured to receive data from both OT and IT networks. Transmitting security events from the OT network not only allows you to monitor its status from the SIEM system, but also supplies data necessary to detect large incidents affecting both networks.

|   |   |
|---|---|
||Kaspersky Unified Monitoring and Analysis Platform is not included with the KICS solution.|

![[Pasted image 20260524191415.png]]

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_cybersecurity_training)Cybersecurity training

Implementing the right software-based protection tools is just one aspect of fully securing industrial facilities.

Employee training is also critical: human error due to a lack of cybersecurity knowledge and awareness is the leading cause of cyber-incidents. Kaspersky offers different kinds of training for employees and managers as well as information security personnel:

![[Pasted image 20260524191428.png]]

- [**Kaspersky Security Awareness**](https://www.kaspersky.com/enterprise-security/security-awareness).  
    Various formats of cybersecurity culture training for IT personnel, including interactive training sessions and strategic games.
    
- [**Kaspersky Cybersecurity Training**](https://www.kaspersky.com/enterprise-security/cyber-security-training).  
    Over 15 narrowly focused training programs: secure development, malware analysis, incident response, and digital forensics.
    
- [**Kaspersky ICS CERT training program**](https://ics-cert.kaspersky.com/services/).  
    Narrow-focus industrial cybersecurity training programs
    
- [**Kaspersky product training programs**](https://support.kaspersky.com/learning/programs).  
    Kaspersky software training courses that include theory as well as hands-on labs.
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_services_included_with_kics_xdr)Services included with KICS XDR

The deployment of comprehensive security tools must be accompanied by other technical and organizational measures to set up an effective protection of the corporate infrastructure.

KICS, the Kaspersky XDR solution, also offers professional services that not only help develop the right development strategy for an information security system, but also provide expert support in the event of an incident:

- Kaspersky Security Assessment
    
- Kaspersky Incident Response
    
- Kaspersky ICS Threat Intelligence
    
- Penetration testing
    

Kaspersky experts possess extensive international experience in various industries. They use a consistent approach to identify relevant threats and investigate and prevent cybersecurity incidents.

![[Pasted image 20260524191436.png]]

The **Kaspersky Security Assessment** service reveals potentially vulnerable infrastructure elements and provides insight into cybersecurity levels. This minimally invasive pre-installation assessment is the first step in establishing security requirements within the context of operational needs.

Based on the analysis, Kaspersky experts prepare detailed technical reports that can be used to develop a roadmap for strengthening the enterprise’s security system.

**Threat landscape analysis** is a service that helps organizations understand how they can be attacked and identify the routes and information available to an attacker. Our experts use open-source intelligence to piece together a comprehensive picture of the customer’s current attack surface. Knowing their weaknesses and receiving Kaspersky’s recommendations on how to eliminate them, the customer can fix existing vulnerabilities and avoid possible negative consequences of attacks by intruders or insiders.

When rendering **Kaspersky Incident Response** services, our experts will conduct independent forensic analysis, reconstruct the incident timeline, determine possible sources and causes and develop a plan to provide remediation and minimize damage.

In addition, Kaspersky offers a malware analysis service. Kaspersky experts categorize the malware sample received from the customer, analyze its functions and behavior and develop recommendations and a plan to eliminate the malware and roll back its activities.

**Kaspersky ICS Threat Intelligence** is a set of data services that provides organizations with detailed information about the global threat landscape. These services help organizations counter the most pressing threats and promptly eliminate system vulnerabilities.

Relevant **ICS Threat Data Feeds** about the current industrial threat landscape are generated according to the customer’s region, industry and ICS parameters. Our experts analyze data from attacks around the world, extracting useful information about the attackers’ tactics, techniques and procedures. The data helps us investigate current attacks and prevent new ones. Enterprise management may also take it into account when making decisions.

Integrating data feeds with a SIEM system lets you enrich alerts with additional data and automate the incident prioritization process. This enables specialists to promptly handle events requiring immediate response or investigation.

Our experts can provide you with analytical reports about ICS threats and vulnerabilities to help identify industrial and regional cybersecurity compliance gaps. These reports include recommendations on the defense-in-depth strategy to ensure the security and integrity of industrial control systems and minimize risks.

For more information, see [https://www.kaspersky.com/enterprise-security/services](https://www.kaspersky.com/enterprise-security/services).

## [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_2_kaspersky_security_center)2. Kaspersky Security Center

Now let’s take a closer look at the functions and purpose of each application included in the KICS XDR platform.

Let’s begin by looking at the application that participates in any deployment of Kaspersky endpoint protection: **Kaspersky Security Center (KSC)**, a solution for administration and control of an information security system based on Kaspersky products.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_purpose_and_functions_of_kaspersky_security_center)Purpose and functions of Kaspersky Security Center

![[Pasted image 20260524191453.png]]

KSC is used for centralized management of Kaspersky products and allows the administrator to:

- Deploy Kaspersky applications and other software on computers
    
- Manage Kaspersky and third-party licenses
    
- Distribute updates for application modules and databases
    
- Manage the settings of protection applications via policies
    
- Automate actions on managed computers using tasks
    

The following video shows how to use KSC Web Console to remotely install KICS for Nodes on a computer managed via Network Agent.

To help a cybersecurity analyst monitor the state of the protected nodes of industrial systems, KSC also can:

- Take an inventory of hardware, installed software, and executable files on managed computers
    
- Assign [statuses](https://support.kaspersky.com/help/KSCLinux/16.1/en-US/191051_1.htm) to devices to draw attention
    
- Gather and store events from the managed products
    
- Prepare reports based on selections
    
- Display a dashboard with key information about the protection status of the network
    
- Detect vulnerabilities in application software and manage patches
    
- Send email and SMS notifications
    
- Export events to SIEM systems (in Syslog format)
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_managing_products_from_kaspersky_security_center)Managing products from Kaspersky Security Center

To manage a product using Kaspersky Security Center, you need to install Kaspersky Network Agent, which handles the interaction between installed applications and Kaspersky Security Center Administration Server.

After the installation, the agent connects to the KSC server and periodically sends node status information.

To centrally manage application settings, you need to create a **policy** in KSC, which is a collection of settings for a certain application; a policy is assigned to an administration group. As soon as a device is added to an administration group, it enforces application settings from the active policy on that group. After that, it becomes impossible to locally change any settings configured in the policy.

To manage an application, in addition to policies, the administrator uses **tasks**, which are automatic operations with a logical end result. For example:

- Application activation
    
- Database update
    
- Scanning a certain scope for malware
    
- Starting or stopping a utility
    

Each task type has its own settings. For example, On-Demand Scan task settings include a scope and file scan settings, while a Database Update task has a specific update source. While the task is running or after it has finished, you can find out its status on each device that is part of the task scope.

Tasks can be started from KSC (group and global tasks) as well as locally on a computer (local tasks).

![[Pasted image 20260524191533.png]]

You can connect to Administration Server locally or remotely, via the MMC-based or web console of Kaspersky Security Center. To automate actions or query information, you can also use the [**OpenAPI interface**](https://support.kaspersky.com/help/KSCLinux/16.1/en-US/211453.htm).

To manage an application, you need to install the corresponding management plug-in. Different plug-ins are required for different administration consoles. Note that the plug-in version must match the version of the managed application.

The following table list the most important product management functionality provided by KSC.
# Table 2. Managing KICS products from KSC

| Feature                               | KICS for Networks | KICS for Nodes (Windows/Linux) | Endpoint Agent |
| ------------------------------------- | :---------------: | :----------------------------: | :------------: |
| Install and uninstall product         |         ❌         |               ✅                |       ✅        |
| Manage licenses                       |         ✅         |               ✅                |       ✅        |
| Receive and store events              |         ✅         |               ✅                |       ✅        |
| Create reports                        |         ❌         |               ✅                |       ✅        |
| Update databases and software modules |         ❌         |               ✅                |       ✅        |
| Manage settings                       |         ❌         |               ✅                |       ✅        |
| Run protection component tasks        |         ❌         |               ✅                |       ✅        |

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_event_processing)Event processing

Kaspersky Security Center can collect and store security events from managed products installed on the devices across the network.

Kaspersky Security Center Administration Server can also generate various reports based on the received data and send email or SMS notifications if critical events are detected.

![[Pasted image 20260524191616.png]]

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_integration_with_external_systems)Integration with external systems

Administration Server centrally collects events from managed devices and can forward them to SIEM systems such as Kaspersky Unified Monitoring and Analysis Platform, ArcSight, Splunk and QRadar using the Syslog protocol.

![[Pasted image 20260524191622.png]]

Finally, Kaspersky Security Center Administration Server can send information about the security status of protected devices via the **Kaspersky Security Gateway** component to external systems that support IEC 60870-5-104, OPC DA and OPC UA, thus providing integration with, for example, a SCADA system.

![[Pasted image 20260524191628.png]]

A KSC license is not strictly necessary to manage protection based on the KICS XDR platform, but KSC facilitates vulnerability and patch management and enables integration with other systems for incident response purposes. For details, see [https://support.kaspersky.com/help/KSCLinux/16.1/en-us/65277.htm](https://support.kaspersky.com/help/KSCLinux/16.1/en-us/65277.htm).

It’s worth pointing out that KSC allows managing the protection of IT as well as OT network segments from a common console, with one caveat: OT networks are typically isolated. Therefore, in practice, a dedicated KSC server is often deployed for the OT network, and database updates are copied to this server manually (for example, using removable media).

|   |   |
|---|---|
||Kaspersky Security Center is scrutinized in the following technical training courses: _KL 046 Kaspersky Next EDR Foundations_ and _KL 047 Vulnerability and Patch Management_.|

## [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_3_kaspersky_industrial_cybersecurity_for_networks)3. Kaspersky Industrial CyberSecurity for Networks

Let’s begin our survey of protection tools from a Network Traffic Analysis (NTA) product: KICS for Networks.

First we’ll look at the architecture of the application, its functions and purpose. Then we’ll examine the capabilities and the tool set provided by the product for incident analysis. We will illustrate this with a few typical scenarios.

We’ll close out the module by discussing integration with other products and systems.

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_3_1_general)3.1 General

**Kaspersky Industrial CyberSecurity for Networks** is a product for passive traffic monitoring to keep track of the state of the industrial network and detect indicators of network attacks and anomalies.

![[Pasted image 20260524191638.png]]

KICS for Networks:

- Discovers networked devices and their attributes, identifies security risks in industrial software
    
- Analyzes industrial processes in real time based on intercepted traffic
    
- Detects unauthorized hosts and data flows on the network
    
- Detects network attacks, manipulations and intrusions within the protected network perimeter
    
- Controls commands transmitted using industrial protocols
    
- Conducts active polling on demand
    
- Conducts security audits of network hosts to identify weak security settings and device vulnerabilities
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_using_kics_for_networks)Using KICS for Networks

![[Pasted image 20260524191645.png]]

An important feature of KICS for Networks is non-interference in industrial processes. The product’s main technologies analyze a copy of network traffic obtained using SPAN or TAP. If necessary, a copy of traffic can be transferred through a data diode, which eliminates the possibility of any impact on the industrial process at the physical level. This is important for the protection of an industrial control system where process continuity is essential.

If passive traffic monitoring fails to collect enough data about networked devices, you can poll target devices or configure integration with Endpoint Agent to collect additional information.

KICS for Networks is implemented as a software suite to be installed on dedicated Linux servers. You can deploy the product components on a single physical server or on different machines to distribute the load or monitor the status of network segments.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_kics_for_networks_technologies)KICS for Networks technologies

![[Pasted image 20260524191652.png]]

KICS for Networks includes the following technologies:

- **Intrusion Detection System** (IDS) — detects indicators of network attacks based on updatable and uploadable rules, statistical data, and anomalies (possibly intentional) in TCP and IP packets.
    
- **Asset Management** (AM) — lists network devices based on their presence in network traffic (and network telemetry from KICS for Nodes), automatically recognizes device characteristics and types, including models and versions of industrial devices. It uses this data to detect unauthorized devices that later appear on the network.
    
- **Risk Detection** (RD) detects risks to the system by analyzing the characteristics and types of devices, as well as the telemetry received from them. This technology detects vulnerabilities in devices, problems with device configurations, ICS cybersecurity violations, and insecure network architectures.
    
- **Network Integrity Control** (NIC) — analyzes network interactions between devices; in monitoring mode it detects unexpected and unauthorized interactions.
    
- **Command Control** (CC) — recognizes control actions (commands) in industrial protocols and can detect unauthorized commands sent to industrial devices.
    
- **Rule-based Process Control** (DPI group of technologies) — recognizes and analyzes the transmitted values of industrial process parameters (tags) in industrial protocols, can detect discrepancies between observed parameter values and predefined limits, as well as malicious reconfiguration of the industrial process.
    
- **Network Map** (NM) visually depicts the state of the network. It includes two entities:
    
    - **Network interactions map** represents the results of the aforementioned technologies as a graph that shows network nodes, their statuses and network interactions.
        
    - **Topology map** displays the structure of physical connections between devices via network equipment.
        
    
- **External Systems** (EXT) — allows external integrated systems to request information from KICS for Networks and send data to it via the REST API. This integration lets you implement automatic response capabilities, such as having network equipment block unauthorized devices from accessing the network. EXT technology also automatically correlates and groups related events.
    
- **Integration with KICS for Nodes** (Endpoint Protection Platform, EPP):
    
    - Helps inventory the network by analyzing network telemetry from nodes protected by KICS for Nodes without receiving a copy of traffic from network equipment.
        
    - More precisely defines characteristics of devices on which KICS for Nodes is installed and displays the device’s protection status in the list of assets and on the network map.
        
    - Transmits security events of KICS for Nodes to the KICS for Networks console, allowing you to manually or automatically correlate network and node events.
        
    - Allows you to respond to an incident from the KICS for Networks console by isolating a host, preventing object execution, and quarantining a file (using Endpoint Agent).
        
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_supported_devices_and_protocols)Supported devices and protocols

Some of the most important properties of any industrial system that performs NTA are the industrial protocols and devices it supports. KICS for Networks supports a wide variety of devices and data transfer protocols. Furthermore, the product will be able to support new protocols and devices in the future. This capability is implemented through a regular update mechanism.

You can find the list of supported industrial devices and data transfer protocols in the [**online help**](https://support.kaspersky.com/help/KICSforNetworks/4.5/en-US/134901.htm).

![[Pasted image 20260524191702.png]]

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_3_2_deploying_the_application)3.2 Deploying the application

This section describes the composition and architecture of the KICS for Networks solution:

- Which components it consists of
    
- Which deployment scenarios are typically used
    
- Requirements for the physical servers on which the installation is performed
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_kics_for_networks_architecture)KICS for Networks architecture

![[Pasted image 20260524191709.png]]

KICS for Networks consists of two principal components: **Server** and **Sensor**. KICS for Networks Server is the main component that provides the following features:

- Product management via its web interface and REST API
    
- Processing and storing information about discovered assets and network interactions
    
- Registration and storage of security events
    
- Correlation of events to identify threats and incidents
    
- Logging of product and user activity
    
- Integration with Kaspersky Security Center
    
- Control of internal and external sensors and processing data from them
    

The **Sensor** component receives and analyzes traffic. The server component has all the functions of a sensor component (a so-called built-in sensor). The sensor component provides the following functions:

- Receives traffic for analysis via monitoring points
    
- Analyzes traffic using available technologies and logs events
    
- Stores event traffic for expert analysis
    
- Receives telemetry from Endpoint Agent installed on hosts
    
- Interacts with external systems via connectors
    
- Remotely connects to devices for active polling and security audit
    
- Sends collected data to KICS for Networks Server
    

A standalone sensor must always be connected to KICS for Networks Server. It cannot work independently.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_monitoring_points)Monitoring points

Server and Sensor components receive a copy of the traffic for analysis on a dedicated network interface: a monitoring point. To receive a copy of traffic, you can use TAP devices or configure the SPAN technology on the network switch in the subnet that you want to monitor.

Alternatively, you can transmit a copy of the traffic via an L2 network using RSPAN (Remote SPAN) or an L3 network using ERSPAN (Encapsulated Remote SPAN). You can also transmit traffic to the Server or a sensor via the Kaspersky SD-WAN infrastructure.

![[Pasted image 20260524191720.png]]

The product monitors traffic arriving at the monitoring point; it generates an event if there is no traffic for a long time.

The interface of the web server of the product is not used as a monitoring point to avoid analyzing the product’s own traffic. At the same time, the management interface can be used for all other functions:

- Management via REST API
    
- Integration with Kaspersky Security Center
    
- Getting telemetry from nodes and KICS for Nodes events
    
- Interaction with external systems via special connectors
    

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_technology_modes)Technology modes

You can enable or disable any KICS for Networks technology. The following technologies can be set to either **Learning** or **Monitoring** mode:

- Device Activity Detection
    
- Device Information Discovery
    
- Command Control
    
- Rule-based Process Control
    
- Network Integrity Control
    

**Learning mode** helps record the “normal state” of an industrial network segment, which will be considered expected (in other words, secure). In general, the technologies register new entities (assets and their attributes, network interactions, and process parameters) in learning mode without creating security events.

In **monitoring mode**, these technologies create security events, update the attributes and security status of devices, and log risks when deviations from the previously recorded "normal" state are detected.

The operating mode of all KICS for Networks technologies is configured on the:

- Server
    
- Sensors
    
- Monitoring points
    

![[Pasted image 20260524191729.png]]

You can configure the same modes for technologies throughout the KICS for Networks solution or specify custom settings for individual sensors or monitoring points. By default, child objects automatically inherit technology settings from their parent objects.

|   |   |
|---|---|
||Meaning, sensors **inherit** the Server technology settings, and monitoring points inherit the settings of the node where they are created.|

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_kics_for_networks_installation_options)KICS for Networks installation options

Like KICS for Networks Server, KICS for Networks Sensor is installed on a dedicated server running Linux. As of the time of writing, the following versions of the product are up-to-date:

- KICS for Networks **4.5** (global version) supports installation on Linux CentOS Stream 9.
    
- KICS for Networks **4.3** (version for Russia and CIS) supports installation on Astra Linux SE 1.8.
    

Server and sensor components are installed from the same distribution. You cannot install both components on the same machine, and in any case, this would not make sense because Server has a built-in sensor component, so it provides the whole functionality of the solution.

Before you deploy KICS components, you need to install several additional utilities and libraries on all target nodes to ensure all functions work properly.

Detailed requirements, recommendations and installation instructions can be found in the [**online help**](https://support.kaspersky.com/help/KICSforNetworks/4.5/en-US/102347.htm).

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_server_without_external_monitoring_points)Server without external monitoring points

The simplest KICS for Networks installation consists of a single server. One server can support up to four monitoring points, meaning, it can receive traffic from up to four network devices. This installation option is good for smaller networks, provided that the computer hosting the server has enough network interfaces.

This option is also ideal if you are exploring or demonstrating the product’s capabilities.

![[Pasted image 20260524191740.png]]

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_server_with_external_monitoring_points)Server with external monitoring points

If you want to process traffic from a large number of network devices, or if industrial sites are dispersed (several plants, buildings, workshops, etc.) and you want to reduce traffic between the industrial segment and KICS for Networks Server, use external sensors. You can also transmit traffic from remote objects via the Kaspersky SD-WAN infrastructure, which enables encryption of the transmitted data.

![[Pasted image 20260524191746.png]]

KICS for Networks Sensor supports up to eight monitoring points. At the same time, there can be no more than 50 monitoring points in any configuration of a single server with sensors. Within these limits, any combination is possible, for example:

- One server and six sensors, eight monitoring points on each sensor + two monitoring points on the server
    
- One server and 10 sensors, five monitoring points per sensor
    
- One server and 50 sensors, one monitoring point per sensor
    

|   |   |
|---|---|
||Integration with Kaspersky SD-WAN increases the total per-installation and per-node monitoring point limit to 100. This is made possible by leveraging virtual interfaces of the computer.|

**Managing multiple servers from Kaspersky Security Center**

You can deploy more than one KICS for Networks Server. KICS for Networks Server components do not interact with each other directly and are managed using a special web interface. To create a single monitoring system with a single console, you need to connect all KICS for Networks Servers to Kaspersky Security Center.

![[Pasted image 20260524191755.png]]

This architecture means that the organization can arrange the maintenance of separate KICS for Networks installations and provide information security personnel with network access to each server. In this case, full system management is only possible via the KICS for Networks web console.

Kaspersky Security Center allows using this common console to get information from multiple KICS for Networks Servers, keeping track of the protection status of all assets at the same time.

![[Pasted image 20260524191802.png]]

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_3_3_inventory)3.3 Inventory

Protection applications can identify explicitly malicious network interactions without studying the protected objects. It is equally important to be able to detect unauthorized devices and interactions; but to achieve this, the product must have information about a normal (secure) state. KICS for Networks technologies allow you to automatically record the state of devices and data transmission networks in an industrial system, thereby laying the foundation for the subsequent detection of anomalies.

We’ll now explain how KICS for Networks helps industrial security professionals inventory an industrial network, discovering and classifying network devices and interactions.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_device_inventory)Device inventory

The **Device Activity Detection** technology analyzes network traffic and automatically creates a list of assets (computers as well as network and industrial devices) by extracting their L2 and L3 (MAC and IP) addresses from the traffic.

The program also analyzes the network activity of nodes and automatically identifies the attributes of computers and industrial devices (PLC, IED, RTU):

- Network name
    
- Device type: server, workstation, gateway, engineering workstation, SCADA/HMI, PLC, IED, RTU and others (20+ device types in total)
    
- Type and version of operating system or firmware
    
- Hardware manufacturer
    
- Models and versions of network interfaces
    
- Supported industrial protocols and signals (system commands)
    

This data is collected using **Device Information Detection** technology.

KICS for Networks can more precisely identify and update device attributes based on data received from Endpoint Agent as well as OVAL scanning. It also allows you to manually change and correct automatically discovered information about devices.

On devices included in the list of assets, KICS for Networks also monitors the software environment and the list of registered users:

- User accounts
    
- Applications
    
- Patches
    
- Executable files
    

The application can obtain this information from traffic, during security audits and when integrated with Endpoint Agent or external sources.
# Table 3. Collecting extended information about nodes

| Monitored artifacts      | Source | Security audit | Telemetry from Endpoint Agent | Traffic | External source (API) |
| ------------------------ | ------ | :------------: | :---------------------------: | :-----: | :-------------------: |
| User accounts            | ✅      |       ✅        |               ✅               |    ✅    |           ✅           |
| Applications and patches | ✅      |       ✅        |               ❌               |    ❌    |           ✅           |
| Executable files         | ✅      |       ❌        |               ✅               |    ❌    |           ✅           |

|   |   |
|---|---|
||Information may be updated over time when new data is received from a more reliable source.|

All inventory data is stored on KICS for Networks Server and can be viewed in the **Assets** menu section.

This allows the organization to maintain a baseline state for the network that KICS for Networks will use as a reference to identify changes. This makes it possible to identify attempts to penetrate the network at an early stage.

Taking an inventory of assets helps an organization better understand which devices operate in industrial network segments, identify vulnerable nodes and unused devices and accounts, detect network addressing issues, and, when integrated with Endpoint Agent, ensure that all devices have the necessary security applications (KICS for Nodes).

In addition to computers, KICS for Networks recognizes types and manufacturers of industrial devices (PLC, IED, RTU), as well as the industrial data transfer protocols used.

This information enables the security team to detect known vulnerabilities and unauthorized commands or operations in the controller communication protocols.

![assetinventory](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/media/assetinventory.png)

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_active_polling)Active polling

When you need to collect more complete information about devices or get information from devices that do not send a copy of traffic to the application, use **active polling**.

Active polling allows you to:

- Discover the network of a remote facility and inventory it.
    
- Gather additional information on devices in the network or update that information.
    

|   |   |   |
|---|---|---|
  
|Active polling supports the following data transfer protocols:|   |![[Pasted image 20260524191842.png]]|
|- ARP<br>    <br>- SNMP<br>    <br>- SSH<br>    <br>- SMB<br>    <br>- WinRM (HTTP/HTTPS)<br>    <br>- WMI|- DNP3<br>    <br>- IEC 61850: MMS<br>    <br>- Beckhoff ADS/AMS over UDP<br>    <br>- Modbus TCP<br>    <br>- PROFINET-DCP<br>    <br>- Siemens S7comm|

When using SSH to poll Cisco network equipment or computers running Linux, KICS for Networks can analyze the risks on these devices. For example, it can detect whether a device allows remote access via SSH for the root user.

If a network is built on managed switches that can send CAM table contents over SNMP (this table contains information indicating which MAC addresses are available at different ports of the switch), KICS for Networks automatically builds a network topology map when conducting active polling of this switch over SNMP.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_device_configuration_control)Device configuration control

When dealing with ICS networks, just like with any complex systems, companies often have to contend with a shortage or high turnover of qualified personnel. Such difficulties, coupled with poor documentation, can make it hard to understand how certain devices are configured or how they are even supposed to work. This problem is especially pertinent for network devices (routers and switches) and industrial devices.

KICS for Networks helps monitor changes to a device’s configuration. The product centrally stores current configurations and detects unauthorized modification of settings or the software environment of a device, which can impact its security. This functionality can detect, for example:

- Changing the configuration of a network device or PLC
    
- Installing vulnerable software
    
- Creating an account
    
- Modifying the authentication settings
    
- Providing network access to a folder
    
- Creating startup objects
    

![[Pasted image 20260524191857.png]]

KICS for Networks 4.5.1 supports configuration control for the following device types:

- Windows hosts
    
- Linux hosts
    
- CISCO, Siemens, Moxa, Hirschmann, D-Link, MikroTik and Eltex network devices
    
- Some lines of PLCs by Siemens, Schneider Electric, Emerson, and Rockwell Automation.
    

You can find the full list of supported devices and extractable configuration components in the [**online help**](https://support.kaspersky.com/help/KICSforNetworks/4.5/en-US/301154.htm).

This function also allows you to detect changes compared to the reference configuration. To do this, first assign a previously saved configuration as the reference configuration.

As with active polling, to determine the connection type of the device, the device card must contain certain attributes (operating system, type and model of the device). Endpoint Agent integration offers an alternative way of getting data from Linux and Windows hosts.

A configuration control job can be started manually or automatically on a schedule.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_network_inventory)Network inventory

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_network_map)Network map

KICS for Networks displays discovered assets not only as a list, but also as a network map.

Two versions of the network map are available:

- **Network interactions map** represents the results of the aforementioned technologies as a graph that shows network nodes, their statuses and network interactions.  
    Industrial security personnel can group devices or use automatic categorization by subnet, device type or manufacturer.  
    The network interactions map provides a visual and intuitive view of network status, highlights problem nodes and interactions. The map is fully interactive: analysts can consult and modify asset properties, display related security events, create exclusions or control rules from the network map interface.
    
- **Topology map** displays the structure of physical connections between devices via network equipment.  
    The topology map can be built automatically or manually.
    

![[Pasted image 20260524191909.png]]

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_network_sessions)Network sessions

In addition to the network interactions map, the application displays a list of **Network sessions**.

KICS for Networks captures network sessions identified by the application and saves information that helps analyze the network activity of devices; you can also download traffic dump files to get data about transmitted network packets.

Unlike links displayed on the network map, captured network sessions provide more detailed information about device interactions. This is because sessions are captured separately for the different ports and protocols used. Each record of a captured network session contains information about the communicating devices, including their addresses (MAC and/or IP), port numbers, the application protocol used, and the name of the application that initiated the network session.

![[Pasted image 20260524191918.png]]

To enable network session detection functionality in industrial network traffic, activate the **Network session detection** technology. This technology can analyze traffic coming to monitoring points and receive data from EPP applications (computers with Endpoint Agent). The latter option allows you to receive information about network sessions even when the application does not analyze a copy of the traffic from these devices.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_address_spaces)Address spaces

An industrial enterprise may have multiple identical sites with identical ICSs, such as:

- Multiple identical conveyor lines
    
- Oil production wells
    
- Switchgear of electrical substations
    

Local networks of these sites may also be identical and have identical address ranges. In addition, the data from these ICSs are sent to a single, top-level ICS server. The cybersecurity system servers will most likely also be shared by all facilities.

|   |   |
|---|---|
 
|KICS for Networks features **address spaces** that allow you to organize device addresses according to specific attributes (rules):<br><br>- Data source<br>    <br>- OSI model layer (L2, L3 or both)<br>    <br>- Range of IP addresses<br>    <br>- VLAN ID<br>    <br><br>Address spaces enable the application to differentiate traffic and telemetry from networks with the same address ranges.|![[Pasted image 20260524191942.png]]|

Examples of using address spaces are provided in the [**online help**](https://support.kaspersky.com/help/KICSforNetworks/4.5/en-US/234943.htm).

When KICS for Networks is installed, a shared address space named _Default_ is created. This includes the entire IPv4 address space and a group of local subnets that are most commonly used in industrial enterprises:

- 10.0.0.0/8
    
- 172.17.0.0/12
    
- 192.168.0.0/24
    

|   |   |
|---|---|
||You cannot delete the _Default_ address space.|

You can create new address spaces and configure rules defining which traffic belongs to them. KICS for Networks uses this traffic to distribute devices (as well as security events, allow rules and risks associated with these devices) among the specified address spaces.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_network_integrity_control)Network Integrity Control

As a rule, industrial networks are static. New devices rarely appear on them, and network interactions between devices are strictly regimented. If a device from the industrial segment suddenly starts interacting with a node in the company’s enterprise network or a node on the internet, it should arouse suspicion.

**Network Integrity Control** makes it possible to monitor the network interactions of devices in the industrial segment and report any unexpected activity.

The technology supports two modes: learning and monitoring. In learning mode, all detected network interactions are treated as authorized. Allow rules are created for these interactions.

In monitoring mode, all interactions for which there are no allow rules are treated as suspicious, and security events are logged for them.

![[Pasted image 20260524191951.png]]

Traffic and telemetry that KICS for Networks receives for analysis may include not just network interactions within the industrial segment, but also interactions that take place within the DMZ or the office network. For this reason, to avoid swamping the product and the administrator by superfluous network interactions, the application monitors incoming and outgoing connections only for devices in the _Private OT_ and _Link-local_ networks.

Therefore, before enabling this technology, you need to specify which subnets belong to the industrial (OT) network and which do not. This can be done in the address space settings menu.

_Network Integrity Control_ allow rules are initially created for each interaction, which is characterized by the protocol, as well as the source and destination MAC addresses, IP addresses and ports. Similar allow rules are automatically merged into a single rule over time. Most often, the only difference between merged rules is the source ports that are dynamically assigned by the operating system.

Administrators can also create a broader rule if they see several rules of the same type that have not yet been merged. KICS for Networks automatically identifies individual instances of general rules and suggests deleting them.

If the network interaction control rules are broken, the application not only logs security events, but also allows the analyst to check if any individual device broke the rule. You can do this using the _Network Interaction Control_ and _Learning quality_ widgets. If there are any deviations, the analyst can drill down to event analysis from the device card, have allow rules automatically added, or simply process the events.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_allow_rules)Allow rules

What if KICS for Networks considers authorized activity to be abnormal or dangerous? In this case, there are flexible allow rules that can prevent the creation of events in specific situations. You can specify full parameters of the network activity source and destination in a rule, as well as the event type (which determines the detection technology) and other technology-specific parameters. For example, for the network attack detection technology, you can create an exception for a specific threat name.

![[Pasted image 20260524192002.png]]

It is assumed that KICS for Networks will automatically create most allow rules during the learning period. These rules are displayed as system rules. Later, you will be able to create new rules with a couple of clicks from the corresponding detection events. These rules (along with any manually modified rules) are displayed as user rules.

The more comprehensive the list of allow rules for legitimate interactions, the more meaningful the events that analysts process, and the faster they can respond to truly important incidents.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_detecting_cybersecurity_risks)Detecting cybersecurity risks

With information about devices and network structure, KICS for Networks can detect security risks and notify maintenance personnel in the industrial network segment. Attackers can exploit the security risks of a system to compromise it.

![[Pasted image 20260524192011.png]]

This is where **Risk Detection** technology can help. It detects the four risk categories shown on the slide below.

![[Pasted image 20260524192016.png]]

To detect _vulnerabilities of devices_, this technology uses updatable vulnerability descriptions and compares them with the hardware types and versions of the assets. When devices with known vulnerabilities are detected, the technology logs this information and adds each vulnerability to the description of the respective devices.

To detect risks in other categories, Risk Detection analyzes the attributes of known assets, traffic and telemetry. For example, it checks the device OS against a list of outdated operating systems, checks the data transfer protocols used on the network against lists of unwanted and unsafe data transfer protocols, and checks whether industrial data is being securely transmitted.

KICS for Networks not only detects risks, but also provides an extended description of possible consequences and recommendations for risk elimination or mitigation. Risks in the _Vulnerability_ category also include conditions for exploiting the vulnerability.

Unlike vulnerability scanners that run on a schedule, KICS for Networks analyzes data continuously. As a result, Risk Detection reacts as soon as a new risk appears.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_sources_of_information_about_vulnerabilities)Sources of information about vulnerabilities

The vulnerability database is regularly updated during the standard KICS for Networks update process. You can select which sources of information about vulnerabilities to use.

![[Pasted image 20260524192023.png]]

The most reliable source is Kaspersky ICS CERT (KlIcsCert). Kaspersky ICS CERT specialists accumulate and enrich information about vulnerabilities found in various industries, and also discover vulnerabilities in industrial equipment.

The Kaspersky ICS CERT department is certified to register new vulnerabilities and assign CVE numbers to them.

KICS for Networks receives information about vulnerabilities with updates. Vulnerable devices are highlighted in the list of assets and on the network map.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_detecting_weak_settings_in_encryption_protocols)Detecting weak settings in encryption protocols

In addition to specific vulnerabilities in industrial configurations, KICS for Networks detects weak settings in SSL/TLS IT encryption protocols, such as the use of self-signed certificates, or vulnerable protocols and encryption methods.

![[Pasted image 20260524192030.png]]

It is much easier for adversaries to conduct a man-in-the-middle attack and gain access to transferred data, including passwords and industrial secrets, when a deprecated version of TLS or a self-signed certificate is used. Although self-signed certificates are often used by default in many systems, they should be replaced with certificates issued by a trusted certification authority wherever possible.

To make it easier for personnel to understand the context of using underprotected connections, KICS for Networks not only creates discovery events, but also highlights these connections on the network map. Depending on the specific systems that establish the connection, it may be vulnerable to attacks to a different extent, which is important for risk assessment and mitigation.

**Command Control** (CC) technology is responsible for detecting security issues in encryption protocols.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_security_audit)Security audit

A security audit of network hosts allows you to identify weak security settings and vulnerabilities and to check the system’s compliance with regulatory requirements.

|   |   |
|---|---|
 
|The **Security Audit** task checks whether the target nodes comply with rules that can detect:<br><br>- Vulnerabilities<br>    <br>- Installed applications<br>    <br>- Running processes<br>    <br>- Users’ membership in groups<br>    <br>- Files|![[Pasted image 20260524192040.png]]|

|   |   |
|---|---|
 
|Security rules are stored in an XML file and are described in the **Open Vulnerability and Assessment Language (OVAL)** format, an international standard for vulnerability description and assessment.<br><br>A security analyst can use built-in rule sets and additionally import custom OVAL definitions created manually or downloaded from a trusted public repository.|![[Pasted image 20260524192047.png]]|

A security audit can be performed:

- Using Endpoint Agent
    
- Without an agent (using the active polling module of KICS for Networks)
    

The audit produces a report, in which for each OVAL definition it is stated whether the checked parameter matches criteria or not. The audit result can be downloaded from the Web Console or sent to an email address.

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_3_4_detection_of_attacks)3.4 Detection of attacks

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_attack_scenario)Attack scenario

Network inventory is an important, but not the primary function of KICS for Networks. The main objective of the product is to detect and help prevent attacks on industrial facilities.

This section describes how KICS for Networks helps an industrial security specialist and provides common examples of adversarial actions.

Attacks on industrial facilities are quite common. Many of them involve data encryption and extortion. Such attacks are extremely dangerous and can cause critical systems to become unavailable.

On the one hand, ransomware attacks do not use specific knowledge of an industrial object’s operations, and can often be prevented by EPP applications.

On the other hand, the approach in which EPP is the sole protection measure has the following drawbacks:

- A threat is detected at a late stage when it has reached the host.
    
- Protection covers only nodes on which EPP applications can be installed.
    
- There are no means to detect illegitimate devices and network interactions.
    
- Effectiveness depends on signature databases being regularly updated.
    
- There are no ways to correlate events logged on different nodes.
    

_Let’s consider a likely scenario of a successful attack on a petrochemical plant:_

|   |   |
|---|---|
 
|The attacker has hacked into the infrastructure of a contractor and delivered malicious software to a computer of one of the service engineers in order to commandeer that computer. The attacker only has to wait for the moment when the engineer visits the facility for scheduled maintenance, carrying an infected laptop.|![[Pasted image 20260524192058.png]]|

Let’s see what KICS for Networks shows at each stage of an attack.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_detecting_an_unauthorized_device_on_the_network)Detecting an unauthorized device on the network

As soon as a new device connects to the industrial segment of the network, it receives a unique IP address and sends an ARP announcement. The **Device Activity Detection** technology of KICS for Networks detects this activity and shows the new device in the list of assets and on the network map.

The device receives the _unauthorized_ status, which requires attention. Such devices are displayed in widgets of the dashboard in the main menu.

![[Pasted image 20260524192104.png]]

A new device on the network should cause security personnel to become more alert and pay closer attention to what is going on in order to react quickly. The new device could simply be the laptop of a maintenance contractor working on-site. But it could be infected and controlled by adversaries.

As the adversary explores the network and tries to communicate with devices, the **Device Information Detection** technology of KICS for Networks analyzes traffic, discovers the network addresses and operating system of the unauthorized device, and identifies the network services that it uses, along with other attributes.

While it updates the information in the device card, the application logs security events with all emerging information about the unknown device.

In addition, KICS for Networks highlights the communications of the new device on the network map and logs security events because any network interactions involving this device do not have **Network Integrity Control (NIC)** allow rules in the database.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_automatically_restricting_network_access)Automatically restricting network access

You can restrict network access for devices connected to a CISCO switch based on their status. When assigning or updating a device’s status, KICS for Networks can send the appropriate syntax commands via the SSH protocol to the switch and thereby add or remove network access blocking (restriction) rules.

|   |   |
|---|---|
 
|Thus, when a new unknown device receives the _Unauthorized_ status, a rule to block it is automatically created on the network switch. If analysis shows that the device is legitimate (for example, a new laptop of an engineer or a contractor) and the status of this device changes to _Authorized_, the rule restricting its network access is removed from the access control list on the switch.<br><br>This integration is configured using a _Cisco switch_ connector. The procedure for creating and configuring a connector is discussed in the [Network isolation of an unauthorized device](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#cisco-connector) section.|![[Pasted image 20260524192116.png]]|

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_discovery)Discovery

As soon as an adversary starts scanning the network to discover the environment and find targets for an attack, the **Rule-based Intrusion Detection (IDS)** technology detects this activity and creates corresponding events in the console for the analyst.

|   |   |
|---|---|
||KICS for Nodes can also detect network scanning if it is aimed at the endpoint it protects. If scanning is directed at an industrial controller or a computer where KICS for Nodes is not installed, only KICS for Networks will be able to detect it.  <br>When KICS for Networks is integrated with KICS for Nodes, automatic event correlation technology (EXT) can create a composite incident by linking traces of network scanning found in the traffic to scan detection events from computers.|

![[Pasted image 20260524192125.png]]

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_network_attack)Network attack

The Intrusion Detection Module (IDS) looks for traces of network attacks in traffic according to the specified rules. System rules come from Kaspersky with updates; they can be supplemented with custom rules.

System rules are grouped into several sets. For example, there are sets of rules for detecting network scanning, attacks on IT systems, and specific attacks on industrial control systems. Each custom file with rules also forms a separate set. You can disable any group of rules if you are not satisfied with the quality of its detections.

![[Pasted image 20260524192131.png]]

The mechanism for using rules to detect attacks is based on the Suricata open-source threat detection engine. Accordingly, custom rules must be in Suricata (or Snort 2.x) format.

In addition to classic network attacks, the IDS module can also detect the following:

- ARP spoofing
    
- Anomalies in the IP protocol
    
- Anomalies in the TCP protocol
    

After scanning a network and studying the network environment, the adversary begins an attack against computers on the network. The first stage of such an attack could involve cracking a password to gain access to a computer (for example, an attack on RDP or SMB services).  
With ARP spoofing, an attacker can spy on the traffic or attempt to organize a man-in-the-middle attack to manipulate network packets (for example, spoof system commands).

Attackers can generate malformed TCP/IP packets to evade rule-based attack detection systems. Such anomalies may indicate attacks.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_brute_force_attacks_and_exploitation_of_known_vulnerabilities)Brute-force attacks and exploitation of known vulnerabilities

Suppose an adversary passively listens to network traffic and notices an enabled SMB service on computers. This protocol is vulnerable to brute-force attacks.  
The adversary attempted to exploit a vulnerability of this protocol and attack a computer in the industrial network. The rule-based intrusion detection module of KICS for Networks detects this activity, creates the respective events, and shows the attack on the network map.

![[Pasted image 20260524192141.png]]

If KICS for Networks detects an attack on the SMB service on the computer, it generates a sequence of specific security events. In addition to IDS events, **Network Integrity Control** (NIC) events can also indicate unauthorized network activity, as well as events sent by the KICS for Nodes integration agent. Such events are marked by the **EPP** technology in the event list.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_lateral_movement_and_exfiltration)Lateral movement and exfiltration

It’s unlikely that compromising a single node would be enough to harm an enterprise in a significant way, so the attacker will try to gain persistence in the system and gain access to other computers in the network to identify nodes that are critical for the system. To achieve this, the attacker will need a way to elevate privileges, introduce backdoors, or gain remote access to other computers using stolen credentials.

In addition to logging network sessions, KICS for Networks stores attributes of such sessions in a separate database, which lets it detect anomalies and suspicious activity. Characteristics of sessions are detected by the **Getting Attributes of Protocols** technology, which supports DCE/RPC, DNS, Kerberos, and LDAP protocols.

By analyzing session attributes for these protocols, KICS for Networks can **detect network anomalies** using preset rules, which use the SQL query language and are triggered if the described attributes, values, and/or patterns are found in a network session.

In this way, for example, the following actions of an attacker result in a security event:

- Requesting information about scheduler tasks via DCE/RPC
    
- Suspicious LDAP queries
    
- Kerberos user enumeration
    

To build capabilities and plan the impact, the attacker may need to analyze information stored on compromised nodes. This may require sending a substantial amount of data to the attacker’s server using various exfiltration techniques.

![[Pasted image 20260524192150.png]]

In network anomaly detection rules, you can describe conditions that may indicate data exfiltration:

- UDP/TCP/ICMP sessions with a large volume of data
    
- Queries to unknown DNS servers
    
- DNS tunneling via TXT records
    

The application provides preset templates for all these rules. Analysts can supplement these with custom rules and configure search depth.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_network_map_showing_attacks)Network map showing attacks

Let’s return to the attacker’s actions.

KICS for Networks visualizes network attacks and abnormal activity on the network map.

This allows analysts to quickly determine that the source of suspicious activity is a new unidentified device without having to analyze security events in detail. The network map displays unauthorized network interactions and indicates the application protocol used. Select a device on the map to navigate to its associated security events or device card.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_interference_with_industrial_device_operation)Interference with industrial device operation

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_monitoring_the_status_of_industrial_devices)Monitoring the status of industrial devices

An attacker may try to connect to industrial devices using specialized engineering software. Typically, these devices are password-protected, but technicians often fail to change the default passwords. It is not difficult to determine a device’s type and manufacturer and find information about its default password and operational specifics on the internet. Therefore, if industrial devices use default passwords, they essentially have no protection against intruders.

The application’s **default password detection** function can detect default passwords in the traffic of certain PLCs and IEDs. The program will also detect an attempt to change a secure password to the default password specified in the documentation.

A list of supported devices can be found in the [**online help**](https://support.kaspersky.com/help/KICSforNetworks/4.5/en-US/166818.htm).

If attackers successfully connect to a PLC, they may attempt to retrieve its current configuration, which contains the device’s operating parameters, a list of processed signals, and a PLC project (for example, a ladder logic diagram).

![[Pasted image 20260524192159.png]]

KICS for Networks can log PLC project read or write events in whole or in part (one or more blocks). This function is implemented by the **Monitoring read and write of PLC projects** technology, which supports the following industrial devices:

- Emerson Delta V
    
- Siemens SIMATIC S7-300, S7-400, S7-1200, S7-1500
    
- Schneider Electric Modicon M340/M580
    
- Siemens SIPROTEC 4
    

The technology only runs in monitoring mode, recording a security event when it detects one of the operations described above.

The **PLC configuration control** task can monitor PLC status and settings. This task lets you periodically poll the PLC and compare the newly received configuration with the previously saved one.

The **Getting extended PLC configuration** polling method lets you get information about the current operating mode of the device, its vendor, model, firmware version, engineering software version, I/O module configuration, hashes of PLC projects and project units, and for some models also the CPU event log. If any of this listed information changes, the application logs the corresponding security events, allowing you to assess the impact on the industrial process.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_rule_based_process_control)Rule-based process control

Finally, the **Command Control** technology can detect if an attacker compromises devices responsible for process control and sends system commands via an industrial protocol to a PLC or IED. This module focuses on commands sent from unauthorized sources or unusual commands sent from legitimate devices. Thus, the module not only notifies you about the attacker’s activity, but also helps detect deviations in the operation of the automation system.

|   |   |
|---|---|
||System commands include device control signals, system messages with device status information and the results of processing commands sent to a device (for example, _Success_ or _Failed_).|

![[Pasted image 20260524192209.png]]

While simultaneously analyzing control commands, KICS for Networks uses the **Rule-based Process Control (DPI)** technology to analyze values of industrial process parameters in the network traffic:

- In write operations, which may include adversarial attempts to destabilize the process
    
- In read operations, when data is transferred from one industrial device to another, or to an upper level of an automation system, such as telemetry collected by SCADA systems
    

The DPI module issues notifications about any deviations of the industrial process parameters from the prescribed values or patterns, which may result in:

- A halt in production
    
- Production outside optimal, stable or safe operating limits
    
- Overproduction, damage to products or equipment
    
- Any other disruptions in the production process
    

KICS for Networks’ control of industrial process parameters does more than just duplicate the SCADA system’s control functions. KICS for Networks protects against situations where the SCADA system is compromised by attackers and ceases to be a reliable source of information, or when an attack is performed by an insider with extensive rights in the SCADA system.

**Industrial process control rules**

_Process Control_ rules specify the permissible set of values and value ranges of process parameters (tags). Analysts can create rules to detect:

- An invalid parameter value*
    
- A parameter value that exceeds the permissible range*
    
- Violation of parameter monotonicity*
    
- The absence of an expected parameter in the controller’s telemetry
    
- The appearance of a new parameter in traffic
    
- A parameter value that falls outside of the allowed range
    

*The application can automatically create rules of the first 3 types as a result of process parameter monitoring in learning mode.

|   |   |
|---|---|
||Process control rules can only be created for device types and data transfer protocols [**supported by KICS for Networks**](https://support.kaspersky.com/help/KICSforNetworks/4.5/en-US/134901.htm).|

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_tags_for_industrial_process_control_rules)Tags for industrial process control rules

Process control rules are created for certain device-specific parameters (tags). Tags must be added to the KICS for Networks database prior to configuring _process control_ rules. There are three ways to add industrial device tags to KICS for Networks:

- Automatically extract tags from traffic using the **Unknown tag detection** technology
    
- Import tags from the project configuration file of a SCADA system or industrial device
    
- Add tags manually
    

![[Pasted image 20260524192326.png]]

|   |   |
|---|---|
||Not all of the protocols supported by the Deep Packet Inspection technology support Unknown Tag Detection. The list of protocols for which it is possible to extract tags from traffic is available in the [**online help**](https://support.kaspersky.com/help/KICSforNetworks/4.5/en-US/188806.htm).|

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_3_5_integration_with_other_products_and_external_systems)3.5 Integration with other products and external systems

![[Pasted image 20260524192332.png]]

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_integration_with_kaspersky_security_center)Integration with Kaspersky Security Center

To monitor the state of industrial networks in Kaspersky Security Center Web Console, you can use special widgets on the dashboard and additional sections of the user interface that display assets and events logged by KICS for Networks. This lets you use the KSC Web Console as a single vantage point for monitoring the security of multiple network segments or facilities, each of which has its own KICS for Networks Server.

|   |   |
|---|---|
||Only KSC **Web Console** offers filtering criteria for searching devices and events, web widgets, a map showing the locations of KICS for Networks Servers, and single sign-on technology. The MMC console only lets you view the list of security events and configure notifications and data transmission to a SIEM system.|

By default, Kaspersky Security Center does not store either the list of devices or list of events that it receives from KICS for Networks. To display them, the KSC console sends queries to the KICS for Networks REST API via its plug-in, so the server must be available when the queries are made.

![[Pasted image 20260524192340.png]]

|   |   |
|---|---|
||You can configure sending KICS for Networks events to KSC Administration Server in KICS for Networks Web Console. The period for storing events on the KSC server (30 days by default) is configured in the application properties in the KSC console.|

To examine events or asset attributes in greater detail, you can go from the KSC console to the KICS for Networks console.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_integration_with_kics_for_nodes)Integration with KICS for Nodes

KICS for Networks and KICS for Nodes can be integrated, provided that Endpoint Agent is installed on hosts, letting you monitor the following in the KICS for Networks console:

- Information about computer protection: status of the protection application and its activation, version of the NPP application and its antivirus databases
    
- KICS for Nodes threat detection events
    
- Extended detection context for some technologies
    

Additionally, Endpoint Agent transmits the following to KICS for Networks from the endpoint nodes:

- Telemetry of network interactions logged on the computer with KICS for Nodes
    
- Information about computer configuration: operating system, hardware and network interfaces
    
- Information about accounts and executable files
    
- Security audit report (upon request)
    

|   |   |
|---|---|
||On Windows hosts, the agent can be present regardless of the existence and type of the EPP; for this purpose, you can install the standalone Kaspersky Endpoint Agent application.|

![[Pasted image 20260524192350.png]]

Events received from the EPP are grouped with related events detected in traffic and a common incident event of type EXT is generated as a result of the correlation.

When creating incidents, KICS for Networks also correlates the incident type with techniques and tactics from MITRE ATT&CK knowledge base. If information about a technique/tactic is available, it is added to the incident header and event description.

KICS for Networks Web Console is a comprehensive tool for ICS cybersecurity incident analysis because it:

- Displays all events logged by KICS for Networks, KICS for Nodes, and Endpoint Agent
    
- Groups identical events
    
- Correlates events and clusters them into incidents
    
- Provides easy to use search and filtering tools
    
- Links events to devices, connections on the network map, and network sessions
    
- Permits downloading incident-related traffic dumps for in-depth analysis
    

It is also important to note that integration with Endpoint Agent allows KICS for Networks to inventory the network and create a network map without receiving a copy of traffic from network equipment. Configuring SPAN ports on hubs and routers, as well as installing sensors in the industrial network segment, must be approved first, which can take considerable time. Integrating the solution with KICS for Nodes provides immediate benefits, even without configuring network equipment.

However, the Endpoint Agent integration cannot be a full replacement of traffic copy processing because traffic from nodes is not sent to KICS for Networks. Telemetry alone is not sufficient for command control (CC), rule-based process control (DPI), network attack and anomaly detection (IDS) technologies.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_integration_with_sd_wan)Integration with SD-WAN

|   |   |
|---|---|
 
|Another way to transfer mirrored traffic and EPP data from remote sites is to integrate KICS for Networks with the Kaspersky SD-WAN solution. To achieve this, customer-premises equipment (CPE) is deployed at remote sites. This equipment transmits data to other CPE devices acting as SD-WAN gateways installed at the same site as the KICS for Networks components. In this case, the data is transmitted via secure channels in encrypted form.|![[Pasted image 20260524192400.png]]|

The SD-WAN gateway forwards traffic to the virtual network interfaces of the KICS for Networks nodes. Traffic from different remote CPE devices is differentiated by VLAN IDs. Thus, in this scenario you need to assign appropriate VLAN IDs to server/sensor network interfaces so that they match those on the CPE side.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_interactions_with_external_systems)Interactions with external systems

In addition to integration with KSC and KICS for Nodes, KICS for Networks can interact with various external systems via connectors, for which you can flexibly configure connection and data transfer settings.

Connectors allow you to send security events, application messages and audit events to external systems. The list of security event types that can be sent via each connector is configured in the **Event types** menu section. All application messages and audit events are sent by default. You cannot select specific types of messages to send. You can only disable sending them.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_integration_with_kuma_and_other_siem)Integration with KUMA and other SIEM

|   |   |
|---|---|
 
|To set up integration with SIEM, you need to create a connector that requests events from KICS for Networks Server and forwards them to a SIEM system using the syslog protocol.<br><br>You can accomplish this using two types of connectors in KICS for Networks: SIEM and Syslog. They differ in the event format:<br><br>- A Syslog connector sends events using the syslog protocol in Syslog format.<br>    <br>- A SIEM connector also sends events using the syslog protocol, but in CEF format.|![[Pasted image 20260524192410.png]]|

If the receiving SIEM system is Kaspersky Unified Monitoring and Analysis Platform, you can use ready-made resources to parse, normalize and correlate KICS for Networks events. Integration with third-party SIEM systems may require additional configuration.

You can also use the KUMA connector type. This allows you to send security events, as well as information about devices and risks to the KUMA SIEM. It also allows you to send device status change commands from the SIEM web interface.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_email_notification)Email notification

|   |   |
|---|---|
 
|An _Email_ connector receives events from the KICS for Networks Server and forwards them as email messages to the addresses specified in the connector’s settings.<br><br>The settings of an email connector do not include a server address for sending messages. Instead, the connector sends messages through a Postfix server, which must be installed on the node with the KICS for Networks component. Therefore, the necessary settings for connecting to the organization’s email server must be specified in the Postfix configuration file.|![[Pasted image 20260524192418.png]]|

You can configure templates for the subject and body of emails for each event category in the settings of an email connector. To add specific information about an event (for example, address, date and time the event was logged, event code), use general variables in the $variable name format.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#cisco-connector)Network isolation of an unauthorized device

A _Cisco switch_ connector provides the ability to configure automatic network access control for devices on managed Cisco switches.

![[Pasted image 20260524192543.png]]

|   |   |
|---|---|
||For this function to work properly, a device’s IP or MAC address must be specified in its card as well as in the switch ARP table.|

To integrate with a Cisco switch, specify the IP address and SSH port of the switch as well as the authentication credentials. You also need to select one of the methods for restricting network access:

- Blocking by MAC address
    
- Blocking by IP address
    
- Blocking by Ethernet port
    

When a connector performs actions or receives data from the switch, security events are logged.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_integration_via_rest_api)Integration via REST API

KICS for Networks supports a REST API that allows external applications to access its functions.

|   |   |
|---|---|
 
|External systems can use JSON requests to do the following:<br><br>- Monitor the current application state and operating mode of technologies<br>    <br>- Receive data about assets<br>    <br>- Receive data on registered events<br>    <br>- Send events to KICS for Networks (they will be marked EXT)<br>    <br>- Receive data on detected vulnerabilities<br>    <br>- Request other data, share device information and manage allow rules|![[Pasted image 20260524192555.png]]|

You can find the full list of supported requests in the REST API documentation. A link to the document is available in the [**online help**](https://support.kaspersky.com/help/KICSforNetworks/4.5/en-US/155163.htm).

To enable an external system to connect to KICS for Networks via the REST API, create a _Generic_ connector.

## [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_4_kaspersky_industrial_cybersecurity_for_nodes)4. Kaspersky Industrial CyberSecurity for Nodes

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_4_1_general)4.1 General

This part of the course looks at the main functions and components of KICS for Nodes, and demonstrates how they help ensure industrial cybersecurity and repel various attacks.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_use_of_kics_for_nodes)Use of KICS for Nodes

In the industrial segment of the network, it is necessary to:

- Protect nodes against traditional IT threats
    
- Protect nodes from specific threats inherent in industrial networks
    
- Control the integrity of the automated control system and maintain the specified parameters of the production process
    

But protection applications mustn’t affect the ICS functionality. Critical servers, embedded systems and ICSs operate around the clock almost every day of the year. A failure, downtime or unplanned restart can interrupt the industrial process or prevent the timely processing of data, resulting in direct losses or fines for the enterprise.

**Kaspersky Industrial CyberSecurity for Nodes** ensures comprehensive protection against cyberthreats for servers and workstations in industrial control systems. This program is designed to solve all the aforementioned tasks.

![[Pasted image 20260524192608.png]]

KICS for Nodes includes the following tools:

- Advanced protection against malicious and illegitimate software
    
- Environment control
    
- Integrity control for SCADA files and PLC projects
    

With their default settings, virtually all KICS for Nodes components merely notify the administrator about detected threats. This reduces the protection application’s impact on the ICS. The administrator can enable blocking mode for individual application components and configure the necessary exclusions.

KICS for Nodes has more key features that allow using it in industrial networks:

- Optimized system requirements
    
- Modular installation. Bare minimum components can be installed on the node, thereby reducing consumption of system resources
    
- Installation, uninstallation and full unload from memory without restarting the computer
    
- Extended list of supported operating systems, including legacy versions
    
- Installation without the user interface is possible
    
- Remote management via the console
    
- Management through the command line
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_kics_for_nodes_versions)KICS for Nodes versions

The versions of the application for Windows and Linux operating systems are different, and they have different sets of functionality. As of the time of writing, the following versions of the application are up-to-date:

- KICS for Nodes 4.0 (Windows) with EDR functionality implemented as the standalone Kaspersky Endpoint Agent application
    
- KICS for Nodes 4.5 (Windows) with a built-in EDR agent
    
- KICS for Linux Nodes 2.0 with a built-in EDR agent
    

The figure below compares the features of the application versions for Windows and Linux devices.

![[Pasted image 20260524192619.png]]

As regards the special features of the version for Windows, KICS for Nodes 4.5 has the following new functionality in addition to the built-in EDR agent:

- Firewall (used instead of the Windows Firewall)
    
- BadUSB Attack Prevention
    
- Analysis of the most active applications and files
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_kics_for_nodes_management)KICS for Nodes: management

|   |   |
|---|---|
 
|The main way of managing KICS for Nodes is the Kaspersky Security Center console because it allows using a policy to centrally manage the settings of EPP applications on all devices connected to Administration Server.<br><br>An alternative way of managing the application for Windows is the local MMC-based administration console, and on Linux, it’s the command line.|![[Pasted image 20260524192626.png]]|

The MMC-based management console can be deployed either locally on a protected computer or on another computer on the local network from which management will be performed remotely.

Typically, the console is installed only on the workstation of the engineer who administers the industrial control system and configures a security policy for ICS nodes. The computer of the administrator engineer connects to TCP port 135 of protected nodes and exchanges data using the DCOM protocol.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_kics_for_nodes_components)KICS for Nodes: components

We can conventionally group the protection measures implemented in KICS for Nodes into the following categories:

1. **Comprehensive protection for industrial control system nodes**.  
    Components of KICS for Nodes protect against malware, network attacks, malicious data encryption, exploitation of base software vulnerabilities, and exploits targeting memory of running processes.
    
2. **Application control**.  
    Components of KICS for Nodes can control or restrict applications on computers. Only applications that are required for managing the industrial process are allowed to run. When any other applications attempt to run on industrial network nodes, the protection application either blocks them or logs a security event for further investigation. Likewise, the application can also restrict the access of connected external devices and network connections.
    
3. **Process integrity check**.  
    To protect ICS nodes and the overall industrial process, KICS for Nodes components monitor unchangeable SCADA data and PLC projects, and also audit event logs and Windows registry to prevent unauthorized changes to SCADA data.
    
4. **Notifications about incidents**.  
    If a cybersecurity incident occurs on a protected node, KICS for Nodes lets you save the maximum amount of information about the incident and inform the appropriate cybersecurity experts. In addition to event registration and notification, KICS for Nodes stores and protects the information necessary for incident investigation.
    

![[Pasted image 20260524192636.png]]

To protect nodes against traditional IT threats, KICS for Nodes uses **signature-based protection components**. Each of the following components uses a signature database to detect threats :

- **Real-time file protection** intercepts all files that an application or user reads or writes, and scans objects for known signs of malicious code;
    
- **Network Threat Protection** checks incoming network traffic for activities typical of network attacks.
    
- **Anti-Cryptor** controls a remote device’s attempts to access files in shared folders on the protected device and blocks access to network resources if signs of malicious encryption are detected.
    
- **AMSI Protection** checks executable scripts for malicious code.
    

KICS for Nodes controls and restricts undesired activities using **non-signature protection** such as:

- **Applications Launch Control** monitors users’ attempts to start applications and checks whether the applications are on the allowlist.
    
- **Device Control** monitors the registration and use of external USB-pluggable devices and CD/DVD drives.
    
- **Wi-Fi Control** manages access to Wi-Fi networks.
    
- **Firewall Management** controls the integrity of the firewall rules on the host, thus preventing adversaries or malware from making malicious modifications and establishing prohibited connections.
    
- **Exploit Prevention** protects process memory from exploitation of vulnerabilities on Windows devices.
    
- **Web Control** controls user access to web resources based on rules.
    
- **Behavior Detection** tracks suspicious activity of processes on Linux devices.
    

KICS for Nodes also includes specialized functions for **industrial process control**:

- **Log Inspection** analyzes Windows event logs and registers a security event when it detects signs of atypical behavior in the system;
    
- **PLC Project Integrity Check** periodically polls the controller and compares the currently loaded project with the reference project.
    
- **File Integrity Monitor** monitors the integrity of files or folders within the specified scope.
    
- **Registry Access Monitor** tracks actions performed with registry branches and keys specified in the monitoring scope.
    

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_4_2_product_overview)4.2 Product overview

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_attack_scenario_2)Attack scenario

Let’s return to the example of an attack on our petrochemical plant. This time, let’s see how KICS for Nodes reacts to different stages of the attack and what protection tools it offers.

|   |   |
|---|---|
 
|Let’s recall the attack scenario. An adversary:<br><br>1. Infects the laptop of an external contractor employee and waits for the laptop to connect to the industrial network of a target facility<br>    <br>2. Scans the network to explore the environment and plan an attack<br>    <br>3. Tries to attack one of the discovered computers on the network to gain a foothold<br>    <br>4. Issues commands to the industrial equipment to impact the industrial process|![[Pasted image 20260524192658.png]]|

Another possible scenario that poses a serious threat to industrial enterprises is a malware infection of devices involved in process control and the further development of an attack without the direct participation of the attacker. For example, servers may be infected with ransomware to demand a ransom for the recovery of critical information, such as databases or SCADA configuration files.

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_detecting_an_unauthorized_device)Detecting an unauthorized device

|   |   |
|---|---|
 
|Suppose a flash drive infected with malware is connected to a computer on an industrial network. In this case, infection of computers can be prevented by blocking the connection of the unknown device using the **Device Control** component.<br><br>Let’s also consider the basic scenario in which an attacker plans to remotely control a contractor’s laptop via a command and control (C&C or C2) server to conduct reconnaissance and actively manage an attack. The attacker will use the hacked laptop as a tool to compromise the network that it connects to.|![[Pasted image 20260524192704.png]]|

The contractor’s laptop can be scanned for malware using the **Portable Scanner** component, which uses KICS for Nodes signature databases.

Now let’s take a closer look at how these functions work.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_control_of_external_devices)Control of external devices

Let’s start with the **Device Control** component of KICS for Nodes that controls the use of pluggable external devices.

**_Operation principles_**

|   |   |
|---|---|
 
|The **Device Control** task tracks attempts to connect external devices to the protected device, and if no allow rules exist, blocks the connection (the device becomes unavailable) or logs an event for the connection of an unauthorized device.|![[Pasted image 20260524192711.png]]|

The program assigns one of the following statuses to each connected external device:

- _Trusted_ if the device has a corresponding allow rule
    
- _Untrusted_ — data exchange is blocked
    

|   |   |
|---|---|
 
|The operating system defines the _Device instance Path_, which becomes the unique identifier of the external device.|![[Pasted image 20260524192719.png]]|

**_Device Control modes_**

**Device Control** operates in one of two modes:

- In **Active** mode, the application blocks the connection of all controlled devices except trusted devices.
    
- In **Statistics only** mode, the application allows all devices to connect, but for a device from the list of controlled devices, an event is logged (even if an allow rule exists).  
    This mode helps generate rules based on information from the product’s events logged by the task, for example, when commissioning the industrial control system.
    

**_Creating Device Control rules_**

Instead of configuring the component manually, you can use the **Rule Generator for Device Control** task. This task lets you automatically generate a list of allow rules based on operating system data for:

- Devices connected to the computer when the task is running (recommended)
    
- All devices that have ever been connected to the computer
    

![[Pasted image 20260524192729.png]]

After scanning the information about external devices, the task saves allow rules for these devices into an XML file or immediately adds these rules to the _Device Control_ task.

You can run the Rule Generator task in the KSC console as a group task on all selected computers at the same time. This will help you create profiles of ICS nodes and centrally store and manage these settings using the KSC Administration Server.

**_Demonstrating Device Control operation_**

In our scenario, unless the USB drive with a malicious object is trusted in the system, the connection will be blocked and the security specialist will be notified of a potential incident.

Thus, malware will not reach the protected node and its further propagation to other nodes of the industrial control system will also be prevented.

If an incident occurs, the event body displays information for further analysis.

![[Pasted image 20260524192756.png]]

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_scanning_unprotected_devices)Scanning unprotected devices

Let’s imagine that for some reason the laptop of a contractor’s employee does not have antimalware protection, and we cannot install our own security application or utility to scan the computer for threats (for example, due to the lack of local administrator rights).

In this case, the following KICS for Nodes tools can help us:

- Virus Removal Tool
    
- Portable Scanner
    

**Kaspersky Virus Removal Tool** doesn’t require installation. It detects viruses, Trojans and other threats on a computer, and allows you to select the actions to take on infected objects before an EPP application is installed on the node. Kaspersky Virus Removal Tool is also useful if an active infection hinders the installation of KICS for Nodes on an ICS node.

|   |   |
|---|---|
||For servers that need to operate continuously, the utility should only be launched during system maintenance because a computer reboot is required after an infected object is disinfected.|

Another way to scan an unprotected computer for malware is to use the KICS for Nodes **portable scanner** component, which installs an antimalware scanner on a flash drive. You can connect the flash drive to a computer and scan the specified areas for malware. After scanning, the portable scanner automatically creates a report for each scanned device.

|   |   |
|---|---|
||Antivirus databases are up-to-date as of the moment when the Portable Scanner is installed on the USB drive, which means they need to be updated before each scan.|

![[Pasted image 20260524192807.png]]

The Portable Scanner can also record incoming/outgoing traffic of the scanned node, and perform a security audit, which means scanning the system for vulnerable software or checking the compliance of the current configuration with information security standards and regulations.

Thus, you can use a portable scanner to:

- Scan a device for threats, if protection/scanning software cannot be installed on this device because of limitations.
    
- Perform a security audit of isolated hosts that are not connected to the industrial network, such as an HMI workstation on a manufacturing machine.
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_infection_prevention)Infection prevention

If a malicious object finds its way onto a protected node, KICS for Nodes can use the following protection tools to prevent the malicious code from running:

- Real-Time File Protection
    
- Applications Launch Control
    

![[Pasted image 20260524192814.png]]

**Real-Time File Protection** does not require additional configuration and can delete and disinfect malicious objects. However, continuous effective operation requires regular database updates and connection to KSN, which may be complicated in an industrial network segment. Another shortcoming of this component is the relatively high resource consumption when compared with Applications Launch Control.

**Applications Launch Control** can operate offline and consumes fewer computing resources and disk space on a protected node. However, this component requires thorough setup and cannot delete a malicious object, it can only block it from starting.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_real_time_file_protection)Real-time file protection

The **Real-Time File Protection** task of KICS for Nodes scans the following objects when they are accessed:

- Files
    
- NTFS alternate data streams
    
- Master boot record and boot sectors of local hard drives and external devices
    
- Windows Server 2016 and Windows Server 2019 containers.
    

The task also detects malicious activity in Windows Subsystem for Linux (WSL) processes.

![[Pasted image 20260524192824.png]]

KICS for Nodes intercepts all files that are accessed by an application or user to perform read/write operations. KICS for Nodes scans these files for threats. If it detects a threat, it attempts to disinfect the file, quarantines or deletes it.

Prior to disinfecting or deleting the original file, KICS for Nodes saves an encrypted copy to a backup storage. You can restore the file from that copy if necessary.

**_How KSN works in KICS for Nodes_**

We recommend that you use Kaspersky Security Network (KSN) for the component to operate efficiently.

**Kaspersky Security Network (KSN)** is an online infrastructure that provides access to cutting-edge Kaspersky information about the reputation of files, websites and applications. The use of KSN data improves the efficiency of some protection components, reduces the likelihood of false positives and ensures that KICS for Nodes reacts faster to new threats.

![[Pasted image 20260524192830.png]]

To enable the use of KSN in the product, you must accept the terms of the KSN statement, enable the corresponding task and ensure that components can access the cloud directly or through the KSN proxy (a Kaspersky Security Center component).

**_Configuring exclusions for KICS for Nodes_**

For Real-Time Protection and on-demand scan tasks, you can add files to exclusions as recommended by **Microsoft** and **Kaspersky**. You can do this locally when installing KICS for Nodes or via a policy.

If necessary, the administrator can also create custom exclusions in the protection scope and scan scope.

![[Pasted image 20260524192837.png]]

Depending on the protection type, you can add different exclusion objects to the trusted zone: disks, folders, files, web addresses, and even autorun objects.

**_Preventing a malicious object from running_**

In our scenario, if an infected USB drive is connected to a protected node, when the user or the system attempts to interact with the malicious object, KICS for Nodes will block the operation, perform the configured action (disinfect, delete, etc.) and create a security event.

This means malicious code will not be able to run on the protected endpoint and its further propagation to other nodes of the automated control system will also be prevented.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_applications_launch_control)Applications Launch Control

|   |   |
|---|---|
 
|The **Applications Launch Control** component of KICS for Nodes monitors users’ attempts to start applications and checks whether those applications are on the allowlist.<br><br>This component sends the administrator information about the start of any application that is not on the allowlist, or automatically blocks it.|![[Pasted image 20260524192849.png]]|

Even in non-blocking mode, Applications Launch Control makes the administrator more aware of processes running on ICS nodes.

In blocking mode, Applications Launch Control prevents malicious code execution, reduces the attack surface and repels targeted attacks.

**_Operation principles_**

The **Applications Launch Control** task uses the Default Deny principle by default: all programs that are not specified as allowed in the task parameters are blocked.

Each time an object starts, the task checks to see if any rules exist for the object. Start is allowed if there is a matching allow rule and no block rules.

![[Pasted image 20260524192855.png]]

Prohibition has priority over permission (or positive reputation) in the task. For example, if a rule prohibits a program from running, such an application will be blocked even if has positive reputation in KSN. At the same time, if KSN considers a program that matches an allow rule to be untrusted, it will also be blocked.

Applications Launch Control rules monitor the start of files that meet one of the criteria listed in the rule settings:

- A signature by the specified **digital certificate**
    
- The specified **SHA256 hash** or location at the specified **path**
    

**_Mode_**

**Applications Launch Control** can operate in one of the following modes:

- In **Statistics only** mode, the component logs the start of non-allowed objects without blocking applications. It is used for testing before you turn on Active mode, or permanently for:
    
    - Gathering statistics
        
    - Passive monitoring
        
    - Generating or supplementing the list of rules.
        
    
- In **Active mode**, the component blocks the start of unauthorized objects. It helps to:
    
    - Protect the node against malware
        
    - Protect against malevolent or erroneous user activities
        
    - Reduce the attack surface and protect the environment from various cyberattacks, including targeted ones.
        
    

![[Pasted image 20260524192902.png]]

|   |   |
|---|---|
||If you plan to use Applications Launch Control in active mode, you must make sure that all _system files_ are allowed. Otherwise, the operating system or critical ICS components may fail to run. Use **Statistics only** mode to verify that system files and applications critical for the industrial process are not blocked.|

**_Creating Application Startup Control rules_**

The best method for creating the list of allow rules is the built-in rule generator. When scanning the system, the task automatically creates allow rules for executable files, scripts, and running processes in memory, and in case of Windows devices, also for MSI packages and DLLs. This way, you receive a ‘snapshot’ of the software installed on the model computer. The best time to use **Statistics only** mode to generate and apply the list of rules is immediately after the industrial control system undergoes factory acceptance tests.

![[Pasted image 20260524192907.png]]

You can run the **Rule Generator for Applications Launch Control** as a group task on all protected computers simultaneously using Kaspersky Security Center. This will help you create profiles of ICS nodes and centrally store and manage these settings on the KSC Administration Server.

**_Preventing an untrusted application from running_**

If an attacker manages to deliver malware to a protected node and attempts to run it in an attack scenario, KICS for Nodes will block the start of an unauthorized executable file or the launch of authorized software by an unauthorized user. It will also generate a corresponding security event.

This means malicious code will not be able to run on the protected endpoint and its further propagation to other nodes of the automated control system will also be prevented. The blocked object will remain on the hard drive or storage device. It will only be deleted or quarantined if the Real-Time File Protection component detects a threat.

|   |   |
|---|---|
 
|**Applications Launch Control** provides security personnel with a list of incidents containing detailed information about each object, such as the date and time of launch, the user account that started the file, the checksum, and the parent process of the object.|![[Pasted image 20260524192916.png]]|

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_brute_force_attack)Brute-force attack

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_log_inspection)Log Inspection

The **Log Inspection** component of KICS for Nodes can detect lateral movement of the attacker around the network, for example, an attempt to brute-force a password.

This component analyzes Windows event logs and registers a security event when it detects signs of atypical behavior in the system. These signs may indicate attempted cyberattacks, such as a suspicious activity of a new service or the creation of a new scheduler task that will affect the system when launched.

![[Pasted image 20260524192922.png]]

KICS for Nodes detects violations in accordance with rules:

- Rules based on the ID of an individual event
    
- Rules that use the heuristic analyzer (analysis of a combination of events taking into account their order, repetition frequency, logging time, etc.)
    

|   |   |
|---|---|
||To ensure proper operation of the component, enable logging for the corresponding audit events at the level of the Windows Event Log.|

**_Predefined rules_**

The Log Inspection task has seven _predefined heuristic rules_ that help reveal attempts to compromise the system. Heuristics settings are not editable, with the exception of brute force detection and suspicious logon attempt detection rules.

![[Pasted image 20260524192928.png]]

In the task settings, you can also configure exclusions for specific users or IP addresses. The heuristic analyzer does not react if a trusted user logs on (or any user from a trusted IP address).

When a rule is matched, the program writes the respective _Critical_ event to the report of the Log Inspection task.

**_Custom rules_**

In addition to _heuristic detection rules_, you can use _custom rules_, which trigger if Windows logs an event whose ID is found in a rule.

By default, Log Inspection has 4 example custom rules, which detect suspicious activity in the system; you can edit the settings of these rules.

![[Pasted image 20260524192939.png]]

Administrators can also add a custom rule for a third-party application (if it writes its events to the Applications and Services Log) and specify an Event ID in that rule.

**_Demonstrating the Log Inspection task_**

In our scenario (brute-force or dictionary attack), there will be numerous logon failure events in the Windows Event Log, and the component will generate an incident for analysis.

![[Pasted image 20260524192947.png]]

Security events are also created if an attacker attempts to clear the Windows event log or delete individual events to hide the traces of an attack.

![[Pasted image 20260524192954.png]]

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_attack_on_an_industrial_network_node)Attack on an industrial network node

The attacker may use vulnerabilities in network services or applications to compromise other nodes in the industrial network.

It is not always possible to eliminate absolutely all vulnerabilities by installing an OS or software update in a timely manner in an industrial segment. The following KICS for Nodes tools help protect systems with vulnerable software components:

- Network threat protection
    
- Exploit Prevention
    

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_network_threat_protection)Network Threat Protection

**Network Threat Protection** scans inbound network traffic for activity typical of network attacks. When KICS for Nodes detects a network attack attempt targeting the protected host, it can either block network activity from the attacking computer and log information about the attack, or only notify personnel about the incident.

![[Pasted image 20260524193000.png]]

By default, the Network Threat Protection task runs in _Only inform about network attacks_ mode. In this mode, KICS for Nodes scans all inbound network traffic, logs attack detection events, but does not block network activity initiated from the attacking host.

In the _Block connections when attack is detected_ mode, the product adds the IP address of a computer exhibiting activity resembling an attack to the block list.

Network Threat Protection can work at the level of the network driver, when the main service of the product is not running. This lets you deal with attacks at operating system startup before the application is started. However, in this case, incident information cannot be logged by KICS for Nodes because it is not running.

**_Network attack prevention_**

If a network attack is launched against a protected node, KICS for Nodes blocks the connection with the node where the attack originated, and registers a security event in the log.

![[Pasted image 20260524193010.png]]

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_exploit_prevention)Exploit prevention

Another attack technique is exploiting vulnerabilities in popular software installed on industrial nodes.

Suppose that only connections from the industrial network to the enterprise network are allowed on the network equipment. However, documents from a folder shared in the enterprise segment can be opened on a workstation in the OT segment. The documents are opened using popular software with known vulnerabilities.

![[Pasted image 20260524193016.png]]

An attacker that has access to the enterprise network can place a file with an exploit in the shared folder; when this file is opened, it runs malicious code in the memory of the vulnerable application and grants remote access to the node in the industrial network using the reverse shell method.

**_Process protection agent_**

The **Exploit Prevention** component of KICS for Nodes protects the memory of running processes from vulnerability exploits by injecting an external _Protection agent (exploitblocker.dll)_, which is a KICS for Nodes DLL that controls the integrity of protected processes.

![[Pasted image 20260524193028.png]]

Depending on its mode, when an attempt to exploit a vulnerability is detected, KICS for Nodes logs a security event and either terminates the process of the protected application or allows it to run.

By default, the Exploit Prevention component protects most popular software processes (according to a list compiled by Kaspersky experts).

If necessary, the protection agent can be added to a custom process. To do this, you only need to know the name of the process (path, hash, and other attributes are not needed).

You can find a list of all exploit prevention techniques in the [**online help**](https://support.kaspersky.com/help/KICS4Nodes/4.0/en-US/146656.htm).

**_Preventing a vulnerable application from running_**

Upon an attempt to exploit a vulnerability through a document with malicious contents, the **Exploit Prevention** task will stop the vulnerable process and log a corresponding information event.

The product will notify the user why the process was terminated, and provide the security administrator with the necessary information to analyze the incident and take appropriate measures.

![[Pasted image 20260524193034.png]]

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_compromised_node)Compromised node

|   |   |
|---|---|
 
|Suppose that an attacker has compromised the SCADA server. Having learned the type and version of the SCADA system and the specifics of its operation, the attacker can prepare files to spoof the SCADA configuration. For example, the attacker could modify the mnemonic diagram or industrial data processing options.|![[Pasted image 20260524193040.png]]|

Spoofing the project could result in the operator receiving distorted operational data instead of the actual data. After that, the adversary will be able to attack industrial equipment, and operational personnel will not immediately notice changes in the industrial process parameters.

The following KICS for Nodes components can detect unauthorized changes in files and registry keys:

- File Integrity Monitor
    
- Windows Registry Access Monitor.
    

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_file_integrity_monitor)File Integrity Monitor

The **File Integrity Monitor** task of KICS for Nodes monitors the integrity of files or folders in the monitoring scope and notifies the administrator about changes that may indicate that a node is compromised or a user is engaging in illegitimate activity.

![[Pasted image 20260524193047.png]]

In our scenario, it makes sense to include data of the SCADA system in the _monitoring scope for file operations_. This data includes the SCADA configuration project and a variety of logs and files with collected data related to system operation. As a rule, only services of specialized software are allowed to edit these files. Changes in the individual attributes of such files (for example, security settings) made by a user can also be indicative of data compromise.

You can draw up a list of _Trusted users_: accounts or groups allowed to perform file operations in the specified monitoring scope (for example, the system account NT AUTHORITY\SYSTEM or special accounts under which SCADA software services start).

**_USN log protection_**

The _Block attempts to compromise the USN log_ option prevents attempts to manipulate the USN journal:

- Modify the journal contents
    
- Delete the journal
    

![[Pasted image 20260524193053.png]]

If somebody tries to hide data change traces by modifying the USN journal, the component will block access and log the corresponding event.

**_Baseline File Integrity Monitor_**

|   |   |
|---|---|
 
|Finally, the **Baseline File Integrity Monitor** task can generate a reference value for the data in the monitoring area and periodically verify that the data in the monitoring scope matches the reference value.<br><br>The first run of the task forms the reference values, and subsequent runs compare current files in the folder with the baseline.|![[Pasted image 20260524193059.png]]|

The task periodically scans the contents of monitoring scopes and logs an event if the following changes occur:

- A new file appears in the monitoring scope.
    
- A file from the baseline is missing in the monitoring scope.
    
- The hash of a file in the monitoring scope differs from its hash in the baseline.
    

![[Pasted image 20260524193110.png]]

Thus, if an attacker manages to spoof the data of the SCADA system, KICS for Nodes detects the modification at the next run of any of the File Integrity Monitor tasks. The security administrator will be informed about an incident on the protected object in time and will be able to quickly investigate and resolve it.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_registry_access_monitor)Registry Access Monitor

|   |   |
|---|---|
 
|To attack the SCADA system, adversaries can modify not only files, but also the values of Windows registry keys. For example, an attacker may attempt to add a malicious script as a startup object, change the system security settings or the settings of the SCADA system.<br><br>The **Registry Access Monitor** task tracks actions taken on registry branches and hives specified in the monitoring scope on the host OS, as well as inside containers with Windows Server 2016 and later.|![[Pasted image 20260524193119.png]]|

Registry Access Monitor can operate in two different modes:

- In **Block operations according to the rules** mode, the task creates security events and blocks actions involving the registry (registry scopes are protected from modification).
    
- In **Statistics only** mode, the task allows modification of the monitored scopes of the registry, but creates a security event.
    

**_Configuring the Registry Access Monitor task_**

The Registry Access Monitor task only controls operations defined by the administrator within the specified area.  
For detailed information about the type of supported operations, limitations of their use and support for various operating systems, refer to the product [**online help**](https://support.kaspersky.com/help/KICS4Nodes/4.0/en-US/223205.htm).

![[Pasted image 20260524193125.png]]

By default, the component considers all users to be _untrusted_. If any user performs a monitored action in the monitoring scope, the component responds. You can create a **list of trusted users** for each system registry monitoring rule.

Registry Access Monitor can control only _specific values within the monitoring area_ rather than an entire registry hive. This will reduce the number of events created by the component.

If an attacker attempts to modify registry keys, the component blocks these actions and notifies the administrator.

![[Pasted image 20260524193131.png]]

|   |   |
|---|---|
||We recommend thoughtful consideration when defining the monitoring scope and list of exclusions for these tasks. Enabling monitoring of folders or registry keys that are regularly modified by legitimate processes will fill up the event log with entries about those changes. What’s more, information about potentially dangerous actions may go unnoticed amid the overwhelming number of events.|

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_malicious_encryption)Malicious encryption

According to our scenario, the attackers gained access to the network, compromised a computer and spoofed a SCADA project.

|   |   |
|---|---|
 
|They can now proceed to the final stage of disrupting the enterprise’s normal operations by directly impacting the industrial process and encrypting files in shared folders on the ICS nodes, for example, to complicate system recovery and/or demand a ransom in exchange for the encryption key.|![[Pasted image 20260524193138.png]]|

First, let’s see how KICS for Nodes will react to encrypting data in a shared folder.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_anti_cryptor)Anti-Cryptor

The **Anti-Cryptor** task checks the access of remote devices to shared file resources of the protected device and uses heuristics to detects attempts to encrypt files.

![[Pasted image 20260524193144.png]]

In **Active mode**, if the application detects activity similar to that of ransomware, the task blocks the corresponding remote computer’s network session using its LUID. By default, the session is blocked for 30 minutes.

In **Notify only** mode, the task only records remote malicious encryption attempts in the task log without blocking the connection. This mode is intended for the rare cases when files created and processed by some software are stored in shared folders. You can use this mode to gather statistics for blocked legitimate actions, configure exclusions as necessary, and then switch the task to active mode.

If an adversary attempts to encrypt data in the monitoring scope of this component, KICS for Nodes will block the respective session to protect shared folders and will log a security event.

![[Pasted image 20260524193151.png]]

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_attempt_to_disrupt_the_industrial_process)Attempt to disrupt the industrial process

|   |   |
|---|---|
 
|If adversaries compromise an engineer’s workstation through installed engineering software or gain direct access to the PLC via the network, they may attempt to disrupt the industrial process by altering the parameters or logic of the PLC. This can be done by modifying the PLC project.|![[Pasted image 20260524193156.png]]|

During site commissioning, engineers may regularly update and modify a PLC project. While this may seem like a routine process, plant engineers cannot simply modify a project after a facility is put into operation. First, they must justify their actions and get approval from various departments of the facility. Therefore, such changes may indicate a potential breach.

An attacker can modify a PLC project (or create a new one) and upload it to one or more PLCs in an industrial segment. Changes to the PLC project may be intended to cause the process to enter an emergency or uncontrollable mode.

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_plc_project_integrity_check)PLC Project Integrity Check

The **PLC Project Integrity Check** component of KICS for Nodes can detect such attacks.

![[Pasted image 20260524193202.png]]

An adversary can potentially spoof a PLC project over the network or locally by directly connecting to PLC interfaces or via the control panel. KICS for Networks will detect a project replacement based on the traffic data, but local adversarial actions could remain unnoticed.

|   |   |
|---|---|
 
|The **PLC Integrity Control** function of KICS for Nodes can detect the spoof over the network or locally, but it requires a two-stage configuration process and supports a [**limited set of PLCs, IEDs, and IDEs**](https://support.kaspersky.com/help/KICS4Nodes/4.5/en-US/281620.htm).|![[Pasted image 20260524193209.png]]|

To use the PLC Project Integrity Check function:

- Identify nodes that have KICS for Nodes installed and network access to the target PLCs. Create PLC Project Investigation tasks on these nodes.
    
- Select a reference project for every PLC.
    
- Configure KICS for Nodes to periodically inspect every PLC and compare the current project with the baseline.
    
- If the checksum differs, you will receive an alert about compromised project integrity.
    

|   |   |
|---|---|
||It is important to understand that this function detects an integrity violation when a modified project has already been loaded onto the PLC and has probably been running on the PLC for some time because the scan task is scheduled. Therefore, using this function will not protect against instantaneous changes in PLC operating parameters. Instead, it will allow you to detect a delayed or gradual impact on the industrial process.|

## [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_5_edr_functions)5. EDR functions

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_how_to_respond_to_an_incident)How to respond to an incident?

The diagram below shows typical incident response actions. In practice, each organization needs to have an approved investigation procedure and response scenarios that take many details into account:

- Specifics of the company’s business processes
    
- Network architecture
    
- Capabilities of cybersecurity personnel
    
- Protection solutions
    

![[Pasted image 20260524193220.png]]

As soon as a threat is detected, an analyst can use extended context to **classify** the incident and identify:

- Threat type
    
- Source of attack and its stages
    
- Devices that have already been affected or could be affected by the attack
    

After an initial analysis of threat details, you need to:

- Assign a priority to the incident.
    
- Draw up an action plan.
    
- Assign personnel responsible for investigating and dealing with the incident.
    

|   |   |
|---|---|
 
|If a serious threat is detected, the first-order action is **containment**:<br><br>- Isolate hosts where suspicious activity was detected<br>    <br>- Prevent execution of suspicious executable files, documents, or scripts on network computers<br>    <br>- Quarantine suspicious files so that they cannot cause more harm before the response is complete|![[Pasted image 20260524193230.png]]|

During **investigation**, analysts scrutinize gathered detection details, identify affected system components and files, and use detected indicators of compromise to look up threat information in the Threat Intelligence portal.

After completing the investigation, the task force decides whether the incident can be closed or whether additional actions are required to **eliminate the threat and recover the system**, such as:

- Terminate malicious processes
    
- Delete malicious objects
    
- Restore legitimate files from quarantine
    
- Restore damaged data from backup
    

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_extended_visibility)Extended visibility

KICS for Nodes protects nodes against cybersecurity threats, but only shows that a malicious object was detected and indicates the actions that were or were not taken on the malicious object.

This information is not sufficient for the analyst to detect the attack vector, understand the stage at which the protection application blocked the attack, or determine how it started.

To analyze the cause of the incident and fix the effects, an application is needed that continuously monitors:

- Processes running on a node
    
- Open network connections
    
- Modification of files and system registry keys
    

All this information that enriches an incident with extended context is collected by **Endpoint Agent**, a component that can be installed on hosts protected by KICS for Nodes.

![[Pasted image 20260524193240.png]]

When KICS for Nodes detects a threat, Endpoint Agent collects related extended context and sends it.

- Kaspersky Security Center via Network Agent
    
- KICS for Networks via REST API
    

In the web console of either application, the analyst can open an incident card with the kill chain displayed as a graph, study details, apply response actions, and conduct a security audit.

An incident card with extended context of the threat is created when certain components are triggered. The conditions for creating a card in the KSC and KICS for Networks web consoles are different:
# Table 4. Conditions for creating a detection card

|                            | In Kaspersky Security Center | In KICS for Networks |
| -------------------------- | :--------------------------: | :------------------: |
| Real-Time Protection       |              ✅               |          ✅           |
| On-Demand Scan             |              ✅               |          ✅           |
| Application Launch Control |              ❌               |          ✅           |
| File Integrity Monitor     |              ❌               |          ✅           |
| Anomaly Detection (SIGMA)  |              ✅               |          ✅           |

##### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_alert_details)Alert details

Let’s use the KICS for Networks console as an example of how detection details are represented in the incident card. When a protection tool logs an incident on a node, the application creates a separate EPP technology event and, if extended context is available, marks it with the [EDR] icon.

![[Pasted image 20260524193310.png]]

In the **incident card**, you can find the following information:

- Action taken by KICS for Nodes against the threat
    
- Kill chain in the form of a graph that shows processes
    
- Information about the detected object
    
- History of files appearing, registry modifications, and network connections
    

![[Pasted image 20260524193317.png]]

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_threat_containment)Threat containment

To stop the propagation of the thread in the network, containment must start as soon as possible.

We recommend that you take some containment actions before completing a detailed analysis. For example, if the alert details indicate that a node is attempting to establish a large number of network connections, the analyst is advised to immediately isolate the device from the network and prevent execution of objects. An analyst can do this in the detection card either in the KSC or in the KICS for Networks console.

**Network isolation of a host**

|   |   |
|---|---|
 
|After the isolation is applied, a notification is displayed for the user telling about the restriction of network access; current connections are terminated on the device, and new connections are prohibited, except:<br><br>- Connections of KICS for Nodes services<br>    <br>- Connections of Kaspersky Security Center Network Agent<br>    <br>- Connections of Endpoint Agent integration agent<br>    <br>- Exclusions from network isolation configured by the administrator|![[Pasted image 20260524193329.png]]|

The duration of network isolation is specified in the settings of this function. The isolation time must be long enough to ensure a device is not released before specialists complete their investigation and eliminate the threat.

![[Pasted image 20260524193336.png]]

**Execution prevention**

Sometimes malicious objects are launched by child processes of legitimate applications or run in their memory (fileless threats).

|   |   |
|---|---|
 
|If, during the analysis of threat details, it turns out that the cause of the threat was the launch of a file not blocked by file threat protection, such a file must be prevented from running again on this computer and from ever running on other computers in the network.|![[Pasted image 20260524193343.png]]|

|   |   |
|---|---|
||We’ll assume that the object that we want to block is allowed by Application Launch Control rules, or the component is running in notification mode (otherwise, the object would have been blocked automatically).|

For execution prevention to work from the incident card, the MD5 hash of the object must be known; execution prevention works differently depending on the console that you are using:

- When you click **Prevent execution** in the **KICS for Networks** console, the application creates a local object execution prevention rule **on the target device only**.
    
- When you click **Prevent execution** in the **KSC** console, the application creates a deny rule **for devices in the administration group** that the computer belongs to.
    

![[Pasted image 20260524193356.png]]

You can manually configure a policy to block executables, scripts and Microsoft Office documents using an MD5 or SHA256 checksum and/or object path.

![[Pasted image 20260524193401.png]]

**Quarantine**

It makes sense to quarantine files that the security application does not consider to be dangerous, but that do not appear to be part of the operating system or well-known software.

|   |   |
|---|---|
 
|When you quarantine a file, it is moved from its original folder to a special encrypted local storage. Neither the user nor any processes will be able to run it again. However, if investigation reveals that the file is not dangerous, analysts can restore it to its original folder from Quarantine.|![[Pasted image 20260524193409.png]]|

You can quarantine a file from an incident card: when this action is performed in KICS for Networks Web Console, files can be moved to the quarantine based on their file path or hash (if known), and KSC Web Console only allows an analyst to quarantine executable files because a hash is calculated only for them.

![[Pasted image 20260524193415.png]]

Non-executable files can be quarantined using a **Quarantine file** group task. Specify the target devices and the full path to the file (or its full path and MD5 or SHA256 hash) in the task parameters.

The following video shows how to use the KICS for Networks web console to isolate a compromised node and prevent the malicious object from being re-launched, and how to find quarantined files in the KSC console.

**Scanning for indicators of compromise (IoC)**

|   |   |
|---|---|
 
|When a suspicious file is blocked and quarantined, we recommend that you scan other network nodes for signs of similar malicious activity and apply automatic response if anything is found. The **IoC Scan** task allows you to do this.|![[Pasted image 20260524193421.png]]|

Suppose that the started malware creates files and makes changes to the registry. An analyst can use information about these objects to determine if such files and registry keys exist on other computers, and to find out whether the threat has propagated to those computers.

Indicators of compromise (IoC) can be:

- Created from a malicious activity detection card
    
- Generated based on open-source data
    
- Obtained from Threat Intelligence data feeds
    

![[Pasted image 20260524193427.png]]

You can use an incident card in any console to produce indicators of compromise in OpenIOC format, but the IOC Scan task must be created specifically in the KSC Web Console. If any indicators are found on the computer, the task can:

- Isolate the device from the network. Use this response very carefully because sudden isolation of a device may disrupt the industrial process.
    
- Scan critical areas.
    
- Quarantine a file.
    

If matches are detected during IoC scanning, Endpoint Agent generates an incident card. The incident card shows which objects on the computer matched the IoC conditions.

![[Pasted image 20260524193436.png]]

#### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_anomaly_detection_using_sigma_rules)Anomaly Detection using Sigma rules

The Endpoint Agent component can analyze system event logs and application event logs on Windows computers.

The **Anomaly detection using Sigma rules** function uses special indicators and rules in Sigma format to scan the computer for events that potentially affect security.

![[Pasted image 20260524193442.png]]

This approach is similar to scanning traffic for network threats and anomalies based on Snort/Suricata rules and anti-malware scanning based on YARA rules. Sigma rules are written in YAML and have a unified structure. You can find a description, as well as an example of a rule, in the online help at [https://support.kaspersky.com/help/KICS4Nodes/4.5/en-US/290656.htm](https://support.kaspersky.com/help/KICS4Nodes/4.5/en-US/290656.htm).

![[Pasted image 20260524193451.png]]

By default, the application provides ready-made collections of rules prepared by Kaspersky experts.

In addition, administrators can write custom rules or add ready-made rules obtained from a reliable source if necessary.

This function of Endpoint Agent lets you identify traces of an intruder’s presence in the system.

## [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_6_licensing_and_support)6. Licensing and support

To use products included in Kaspersky Industrial CyberSecurity, you need to purchase a license. A basic license allows you to:

- Use the software
    
- Upgrade the software to a newer version
    
- Update the product within the current version (patches and critical updates)
    
- Download antivirus database updates and detection rules
    
- Get technical support at the MSA Enterprise tier
    

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_kics_for_networks_licenses)KICS for Networks: licenses

To activate KICS for Networks, you need a license key. You can install it from the KICS for Networks web console or through Kaspersky Security Center (using the automatic license distribution feature).

![[Pasted image 20260524193459.png]]

To use KICS for Networks, you need to purchase a basic software license (separately for the server and sensor components). In addition to granting the right to use the application’s basic functionality, the license provides regular updates to the databases and software modules. Different licenses activate the active polling and security audit technologies.

The following types of KICS for Networks licenses are available:

- **Standard Server, Updates and Support (Upd&Sup)**. A basic license that grants the right to use basic product functionality and request technical support. It allows you to update the product version and receive database and software module updates, including the following:
    
    - Vulnerability registry
        
    - IDS rules
        
    - Rules of correlation and grouping of events
        
    - Added support for new devices and industrial protocols
        
    - Security audit rulesets and profiles
        
    
- **Standard Server, Updates and Support, Security Audit**. In addition to the capabilities of the basic license, this license activates the following functions:
    
    - Active polling
        
    - Security audit
        
    
- **Remote collector**. For use with the Kaspersky SD-WAN solution in integration scenarios (does not require addition of a license key to the application).
    

Only one license key can be added to the application. You cannot add a backup key that will be activated automatically when the active key expires.

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_kics_for_nodes_and_endpoint_agent_licenses)KICS for Nodes and Endpoint Agent licenses

Licensing for KICS for Nodes works the same way as licensing for most other Kaspersky products.

![[Pasted image 20260524193510.png]]

The following types of KICS for Nodes licenses are available:

- **Workstation/Server**. A basic license that grants the right to use the product, update the product version, receive database and software module updates, and request technical support.
    
- **Workstation/Server, EDR**. In addition to the capabilities of the basic license, this license activates the following Endpoint Agent functions:
    
    - KICS for Networks integration for telemetry
        
    - Endpoint Detection and Response (EDR)
        
    
- **EDR, Integration Agent**. A license that allows you to expand the functionality of the basic KICS for Nodes license by adding Endpoint Agent functions.
    
- **Portable Scanner**. A license that allows you to create a portable scanner. It requires a basic license for KICS for Nodes.
    

The license has an expiration date and can only be used on the specified number of nodes. After a license expires, updates stop loading, and protection gradually becomes obsolete.

You can distribute a license to nodes in several ways:

- Add a license key or activation code to the KICS for Nodes management console.
    
- Add the key or code to the Administration Server repository. Options for activating the application on a node:
    
    - Enable the _Automatically distribute license key to managed devices_ option in the properties of the added license key. KSC will automatically activate KICS for Nodes on managed computers.
        
    - Use a group activation task that activates the product on a schedule.
        
    

### [](https://partners.kaspersky.com/upload/courses-materials/P38.4.5/en/online-course/index.html#_technical_support_for_kics_enterprise)Technical support for KICS Enterprise

**MSA Enterprise** technical support is included with the basic KICS for Nodes and KICS for Networks licenses.

Technical consultations on questions related to operating KICS and the acceptance of requests to eliminate the negative consequences of incidents are performed via:

- Kaspersky Technical Support Internet Portal with the ability to submit requests 24/7/365
    
- Phone calls on a dedicated high-priority line:
    
    - 24/7/365 for requests with severity levels 1-2
        
    - Weekdays from 10:00am to 6:30pm (Moscow time) for requests with severity levels 3-4.
        
    
- Email requests 24/7/365 (around the clock, including weekends and holidays) if it is impossible to create a request through the internet portal.
    

Detailed terms of premium technical support for KICS products can be found on the [Kaspersky technical support website](https://support.kaspersky.com/corporate/msa#tab2).

![[Pasted image 20260524193522.png]]