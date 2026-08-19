## **INTRODUCTION**

In this scenario, we will learn about Network Intrusion Detection Analysis Frameworks (NIDs)

## **NETWORK INTRUSION DETECTION SYSTEM (NIDS)**

A Network Intrusion detection system can be termed as a device or system that monitors both inbound and outbound connections to and from all devices in a network NIDS detect nefarious behavior on a network such as hacking, port scanning, and denial of service.,

## **HOW NIDS WORK**

NIDS works by examining a variety of data points from different sources within the network. Packet headers, statistics, and protocol/application data flows are analyzed to determine whether malicious or anomalous activity has taken place. It can identify possible security breaches on a system including sniffers and attacks on services such as HTTP/S, SMB, SSH, etc.

There are two types of Network Intrusion Detection Systems:

### Network sensors

Network sensors are often dedicated devices or applications that run exclusively as NIDS. The sensor monitors and analyzes network traffic for malicious behavior. The sensor can be located at various points on the network, depending on where it is needed. For example, a router may have a sensor installed to monitor traffic that passes through the router or a switch could have a sensor that monitors traffic as it passes from one port to another.

### Host-based intrusion detection systems

For this type of system, the sensor is software that monitors network traffic from within a single host on the network. A host-based IDS is usually used only to monitor traffic within the local host or a particular service or application. However, in some cases, it may monitor packets as they pass through a firewall from one network to another, or it could monitor activity on an entire host running multiple services and applications simultaneously.

## **TECHNOLOGIES THAT CAN BE MONITORED BY NIDS**

Network Intrusion Detection Systems use one or more technologies to analyze for threats on your network. These can include:

### Packet headers

Packet headers contain specific information about the packet being transmitted across your network. Information in the header can include source and destination IP addresses, ports, protocol types, etc. The NIDS will analyze this information for suspicious activity or malicious behavior.

### Packets/transmissions

The total packets per second is a common technology used by a NIDS to monitor for threats on your network. This may be a configuration option that you specify when installing a traffic monitoring system on your network. An IDS can compare normal traffic rates, with those being transmitted at any one time across the network, to detect anything out of the ordinary. For example, if there is no heavy traffic on the network, but packets are still being transmitted at a high rate of speed, this could indicate suspicious activity.

### Protocols and applications

Network Intrusion Detection Systems use various types of protocols to monitor for threats on your network. These can include:

- **Packet protocols**. TCP/IP, UDP/IP, ICMP, etc.
    
- **Anomaly-based protocols**. This is where an IDS has been programmed to detect anomalies in protocols that are otherwise benign when working normally. For example, if you had a specific protocol that was known to have 50% packet loss during normal operation and a packet loss percentage significantly different from the norm is detected, this would trigger an alarm or alert enabling you to investigate the problem further.
    
- **Data flow analysis**. NIDS can analyze data flow throughout the network to determine where a problem may be taking place. For example, if a user suddenly begins transmitting a large amount of data, an IDS will recognize this and alert you to possible security breaches occurring on your network.
    

## **TYPES OF NETWORK INTRUSION DETECTION SYSTEMS**

Five common types of NIDS can be used to monitor traffic on your network. Each has its benefits and drawbacks, depending on your business needs:

### Signature-based system

This type of NIDS uses signatures from previously analyzed attacks. It learns which patterns indicate malicious activity, so future events with similar characteristics will be detected immediately. Signature-based systems do not need any knowledge about the normal behavior of users or applications to operate.

### The stateful protocol analysis system

This type of NIDS is similar to a signature-based system in that it learns which patterns indicate malicious activity. Stateful protocol analysis systems differ because they do not need to know what specific attacks look like before they are detected. Instead, it can maintain temporary information about how your network normally operates and will compare new events against the normal traffic rate of existing connections.

### Behavioral-based system

This type of NIDS uses behavioral analysis to determine whether any suspicious activity has occurred. If the behavior being analyzed meets certain conditions set by the administrator, an alert will be triggered so appropriate action can be taken in response to malicious activity.

### Anomaly-based system

This type of NIDS is similar to the behavior-based system, except that it learns what typical network behavior looks like by analyzing how real connections are established and used over time. The administrator may also need to provide information about which events should trigger alerts if anomalies are detected. This type of system is configured to learn what the normal traffic on your network looks like, which can reduce false-positive rates, however, changes in user computer activity or changes made by new software installations could also trigger false alarms.

### Heuristic-based system

This type of NIDS uses heuristics to look beyond attacks with known signatures and analyze them against a set of rules to determine whether any suspicious activity has occurred. The heuristic-based system is capable of detecting advanced attacks without previously knowing what those attacks look like by looking for a combination of characteristics that indicate a possible security issue.

## **ADVANTAGES AND DISADVANTAGES OF NETWORK INTRUSION DETECTION SYSTEMS**

There are several benefits and drawbacks associated with deploying a Network Intrusion Detection System on your organization’s network. Some advantages include:

- **Detects known and unknown malware**. A NIDS can be configured to detect common types of malware, as well as new or unknown threats, so you will quickly know when hackers have compromised your systems.
    
- **Reduces downtime**. Once an intrusion is detected, NIDS immediately shuts down the process and alerts you so you can react quickly to stop further damage.
    
- **Prevents attacks.** The NIDS constantly monitors network traffic to identify suspicious activity and block it before hackers can gain access to your system.
    
- **Detects compromised devices.** A NIDS can detect when a user’s computer has been compromised so, that the attacker cannot gain access to other machines on the network or use the compromised machine as an attack vector into other parts of your business’s information technology infrastructure.
    

Disadvantages associated with deploying the Network Intrusion Detection System include:

- **Requires frequent updating**. It is important to update your NIDS regularly, so it will continue to recognize known threats and keep up with new ones. There are several ways to perform this update; updates are essential to the success of your NIDS.
    
- **Requires extensive configuration**. To be most effective, a NIDS must be configured with information about how your network normally operates and what types of activities should trigger an alert. This can require some effort on your part but will ensure that you receive alerts for suspicious behavior or malware only after it has been detected.
    
- **Requires maintenance**. Many systems require manual updating and configuration and therefore need constant management by IT staff to be most effective. If you do not have dedicated IT resources available to maintain the system, it may need to be removed from your network until these resources become available.
    

### Network intrusion detection system vs. network intrusion prevention system (NIPS)

A NIDS is a passive system that compares the current network traffic against known malware signatures. In contrast, a NIPS actively analyzes the network traffic in real-time and blocks any suspicious activities. It can be configured to prevent an intruder from gaining access to your private information even if it doesn’t completely understand all possible security threats.

### Network intrusion detection system vs firewall

A firewall is a network security system that controls the incoming and outgoing network traffic by monitoring which computer or IP address is allowed to access other computers on your network. A NIDS analyzes the data packets that are transmitted over your business’s network to identify possible cyber-attacks or malicious activities.

While both systems monitor your private information networks looking for suspicious activity, they do it in different ways. A NIDS performs continuous analysis of all traffic passing through your business’s network looking for known malware signatures, whereas a firewall denies access to specific users and/or IP addresses trying to access your network.

### Network intrusion detection system vs. host-based intrusion prevention systems

A host-based intrusion prevention system monitors and blocks suspicious activity that is taking place on a single computer, whereas a NIDS looks for unusual or suspicious activity across all your business’s computers, servers, and other devices in real-time to identify potential attacks against the entire network. In addition, a NIDS can be configured to automatically react to an attack by shutting down processes, blocking access from compromised machines, and alerting IT staff to the possible presence of malware.

### Network intrusion detection system vs. virus protection

Virus protection software identifies and eliminates computer viruses after they have been downloaded onto your system, whereas NIDS monitors and analyzes data packets as they pass through the network to identify suspicious activities that may indicate a security breach.

### Network intrusion detection system vs. anti-virus software

Both anti-virus software and NIDS work together to automatically scan all incoming and outgoing data and compare it against known malware signatures. At first glance, you might think that these two products do the same thing, but there are subtle differences between them:

Anti-virus software is designed to protect single host computers from attack by locating specific types of malware on those computers; it scans binaries for known malware signatures and flags them as either safe or infected with malware. A NIDS analyzes all the data packets passing through your business’s network to identify signs of an attack; it monitors the network traffic looking for patterns that may indicate suspicious activities such as port scanning or brute force attacks against common services like FTP or Telnet using default usernames and passwords.

A major difference between anti-virus software and NIDS is how they work in practice. Anti-virus software relies on you to update it regularly so it can detect new viruses, whereas most NIDS products are updated automatically overnight without requiring intervention from the user.

### Network intrusion detection system vs. anomaly-based intrusion detection system (ABIDS)

An anomaly-based intrusion detection system (ABIDS) works in much the same way that a NIDS does, but it uses statistical analysis to identify unusual activity instead of using signatures to flag suspicious traffic. This form of IDS is most effective against zero-day attacks because it looks for data patterns rather than known malware signatures. ABIDS analyzes all activity taking place on your network and identifies anomalous behavior, whereas NIDS analyzes only network traffic looking for signs of known malicious activities.

ABIDS must process all network data before any activity is flagged as anomalous or suspicious, whereas NIDS only processes the potentially malicious packets. Since this form of IDS is more proactive in its monitoring of your network traffic, it can sometimes be more of a drain on your business’s resources than a NIDS.

### Network intrusion detection system vs. anomaly-based intrusion prevention system

This form of IDS works in the same way that ABIDS do, but instead of generating alerts they automatically react to anomalies by blocking suspicious activities and shutting down compromised processes on your computers much like a host-based intrusion prevention system would.  Since it does not rely on signatures to identify malware it is typically more effective at preventing zero-day attacks because it can react to any suspicious activities detected on your network.

The disadvantage of this form of IDS is that if a false positive occurs, legitimate traffic could be blocked, or processes shut down unnecessarily. This means that its accuracy should be carefully monitored and configured by an experienced security specialist so as not to result in too many false positives which would impact the performance of your business’s computer systems.

### What are the Top Free NIDS for Enterprise?

1. **Snort:** The leader in free open-source NIDS maintained by Cisco Systems. It's the most well-known open-source tool and is capable of running on Windows, Linux, and Unix operating systems while analyzing real-time traffic. Snort has three modes: packet sniffer mode, packet logger, and intrusion detection. The intrusion detection mode is based on a set of rules which you can create yourself or download from the Snort community. Snort can detect OS fingerprinting, port scanning, SMB probes, and many other attacks by using signature-based and anomaly-based techniques. The two main downsides of Snort are its lack of GUI (the community has introduced some) and the fact that creating rules can be complicated, leading to false positives. 
    
2. **Suricata:** A direct competitor to Snort that employs signature-based, anomaly-based, and policy-driven intrusion detection methods. Snort provides real-time intrusion detection and prevention, as well as monitoring network security. For many, Suricata is a modern alternative to Snort with multi-threading capabilities, GPU acceleration, and multiple model statistical anomaly detection. It's also compatible with Snort's data structure and you can implement Snort policies in Suricata. Suricata can examine TLS/SSL certificates, HTTP requests, and DNS transactions.  
    
3. **Zeek:** formerly known as Bro, can run on Unix, Linux, and Mac OS and follows two operations: traffic logging and analysis. Zeek differs from Snort as it also runs on the application layer, giving you the ability to track different services from different OSI layers such as HTTP, DNS, SNMP, and FTP. Zeek uses signature-based and anomaly-based detection methods and has a diverse user community. 
    
4. **OpenWIGS-ng:** a free open-source NIDS dedicated to wireless networks, developed by the same team as well-known network intrusion tool Aircrack-ng. OpenWIGS-ng can be used as a Wi-Fi packet sniffer or for intrusion detection. The downside is it only works on Linux systems. OpenWIGS-ng has three major components, a sensor to collect and send commands, a server that contains the analysis engine as well as an interface to display events and alerts.
    
5. **Sguil:** Sguil is a collection of components for network security monitoring. It can run on any operating system that supports Tcl/Tk. Once installed, analysts can receive alerts from Snort, Suricata, OSSEC, Zeek, and other data sources.
    
6. **Security Onion:** an Ubuntu-based Linux distribution for IDS and network security monitoring (NSM), and consists of several of the above open-source technologies working in concert with each other. The platform offers comprehensive intrusion detection, network security monitoring, and log management by combining the best of Snort, Suricata, and Zeek, as well as other tools such as Sguil, Squirt, Snorby, ELSA, and Xplico, among others. For those desiring the best of the aforementioned tools in one single package, Security Onion is worth considering.
    

|   |   |   |
|---|---|---|
||Pros|Cons|
|Snort|Fairly easy to install and get up and running. A vast community of users and many support resources are available online.|Comes with no GUI, though community-developed add-ons exist. Packet processing can be slow.|
|Suricata|Can use Snort’s rulesets. Has advanced features such as multi-threading capabilities and GPU acceleration.|Prone to false positives. System and network resource intensive.|
|Zeek|The platform can be tailored for a variety of network security use cases, in addition to NIDS.|Some programming experience is required. Gaining proficiency in Bro DSL can take some effort.|
|OpenWIPS-ng|Modular and plugin-based. Software and hardware required can be built by DIYers.|Primarily a wireless security solution.|
|Sguil|Runs on any operating system that supports Tcl/Tk and can receive alerts from Snort, Suricata, OSSEC, Zeek, and other data sources.|Cannot run on operating systems that don't support TCL/TK.|
|Security Onion|Comprehensive security stack consisting of multiple, leading open-source solutions. Provides an easy setup tool for installing the whole stack.|As a platform made up of several technologies, Security Onion inherits the drawbacks of each constituent tool.|