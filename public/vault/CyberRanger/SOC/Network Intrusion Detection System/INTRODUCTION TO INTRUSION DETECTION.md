## **INTRODUCTION**

In this scenario, we will learn about Intrusion Detection and Intrusion Detection Systems (IDS)

## **INTRUSION DETECTION**

Intrusion detection can be defined as the ability to monitor and react to computer misuse, this is aided by using an Intrusion detection system (IDS).

## **INTRUSION DETECTION SYSTEM**

An Intrusion Detection System is a system/device that monitors inbound and outbound network traffic continuously for any suspicious activity and policy breaches, to which it issues alerts when malicious activity is discovered,

Any malicious activity or policy violation is reported to an administrator or collected centrally using a security information and event management system (SIEM) to be reviewed and actions are taken to remove the threat.

For example, an IDS can inspect the data carried within the network traffic, checking for any known malware and other malicious content, if detected, it will send an alert to the security team, which will, in turn, will investigate and act accordingly,

once the alert is received, the security team must act fast to prevent an attack from taking control of the system.

To ensure that the IDS doesn't slow down network performance, these solutions in most cases used as switched port analysers (SPAN) or test access ports (TAP) to analyse a copy of the inline data traffic.

Some IDSs can block threats once they are detected within the network, they are called Intrusion Prevention Systems (IPS).

## **TYPES OF INTRUSION DETECTION SYSTEMS**

While IDSs have the same goal, they come in different flavours and detect this suspicious/malicious activities using different methods, some of these methods can be classified into different types:

1. Network Intrusion Detection Systems (NIDS)
    
2. Host Intrusion Detection Systems (HIDS)
    
3. Application Protocol-based Intrusion Detection System (SIDS)
    

### 1. Network Intrusion Detection Systems (NIDS)

- Often deployed at strategic point(s) within the network, where it(they) can monitor inbound and outbound traffic to and from all the devices in the network, examples of NIDS include Zeek, Snort, Suricata etc
    

### 2. Host Intrusion Detection Systems (HIDS)

- HIDS runs on all computers or devices within the network with direct access to the internet as well as the internal network, this gives HIDS an advantage over NIDS in that they can pick up anomalous network packets that originate internally or malicious traffic that originates from the host itself. Examples of HIDS include OSSEC, Splunk Samhain etc
    

### 3. Application Protocol-based Intrusion Detection System (APIDS)

- APIDS is a system that resides within a group of servers, it identifies the intrusions by monitoring and interpreting the communication on application-specific protocols, for example, it can be applied to monitor SQL protocol explicit to the middleware as it transacts with the database in the web server.
    

## **DETECTION METHODS OF IDS**

### 1. Signature-based Intrusion Detection (SID)

- In Signature-based Intrusion Detection, an IDS monitors all the packets traversing the network and compares them against a database of attack signatures, in this case, it functions more like an antivirus software/engine
    

### 2. Anomaly-based Intrusion Detection (AID)

- In Anomaly-based Intrusion Detection, an IDS monitors network traffic and compares it against an established baseline to determine what is normal for the network regarding bandwidth, protocols, ports and other devices.
    

## **CAPABILITIES OF IDS**

Intrusion detection systems monitor network traffic to detect when an attack is being carried out by unauthorized entities, in doing so the IDSs provide some of these functions to security professionals

- Provide administrators with a way to tune, organise and understand relevant OS audit trails and other logs that may prove difficult to parse or track
    
- actively monitoring routers, firewalls, critical servers and files that are needed by other security controls aimed at detecting, preventing or recovering from cyberattacks.
    
- Provide a user-friendly interface so non-expert staff members can assist with managing system security
    
- include extensive attack signature databases against which information from the system can be matched against
    
- react to intruders by blocking them
    

## **EVASION TECHNIQUES**

The ability of Security professionals to be aware of the techniques available to threat actors who are actively trying to breach a secure can help them understand better how IDS systems can also be tricked into missing actionable threats

These techniques may include

1. Fragmentation: an attacker can evade an IDS by crafting packets in such a way that the end host interprets the attack payload correctly while the IDS interprets the attack incorrectly or determines that the traffic is benign too quickly, this can be done through Fragmentation, which involves splitting the attack payload into multiple small packets in that the IDS must reassemble the whole stream to detect the attack.
    
2. Avoiding defaults: a port utilized by a protocol does not always indicate the protocol that's being transported. If an attacker had reconfigured it to use a different port, the IDS may not be able to detect the presence of a trojan.
    
3. Obfuscation: an attacker can evade an IDS by obfuscating or encoding the attack payload in a way that the target computer will reverse, but the IDS will not.
    
4. Address Spoofing/Proxying: attackers can obscure the source of the attack by using poorly secured or incorrectly configured proxy servers to bounce an attack. If the source is spoofed and bounced by a server, it makes it very hard to detect.
    

## **IDS BEST PRACTICES**

Once one identifies the IDS, they need to set up, they should ensure their strategy follows these best practices.

- Train IT Staff. Ensure the team setting up the IDS has a thorough understanding of your asset inventory and each device's role
    
- Determine a Baseline. Establishing a baseline ensures that one is aware of what's in their network, this ensures the IDS can detect abnormal behaviours in the network
    
- IDS Deployment. Deploy the IDS at the highest point of visibility to not overwhelm the system with data
    
- Tune the IDS to the Network, changing the default settings of the IDS only where it makes sense for the network, configuring it to accommodate all devices, applications, ports, protocols, and security points on the network.
    
- Set up Stealth Mode. Set up the IDS in stealth mode to make the system hard to detect for malicious actors. Among the ways for this is by ensuring the system has two network interfaces, one for the network and the other for generating alerts.
    
- Test the IDS, Testing the IDS to ensure that it detects potential threats and responds to them properly.
    

## **WHY INTRUSION DETECTION SYSTEMS ARE IMPORTANT**

Modern networked business environments require a high level of security to ensure safe and trusted communication of information between various organizations. An intrusion detection system acts as an adaptable safeguard technology for system security after traditional technologies fail. Cyberattacks will only become more sophisticated, so protection technologies must adapt along with their threats.