## **DESCRIPTION**

In this scenario, an attacker has infiltrated your organization and is targeting one of the servers. They have carried out a brute-force attack. Luckily, your organization has put in place security measures to monitor all its assets. In this case, the targeted asset had a Wazuh agent installed, hence all logs are being sent to the Wazuh manager.

As a member of the threat and vulnerability management team, you are required to do a log analysis and answer the questions provided in this scenario.

## **GUIDELINES**

The following tools are available to you for analyzing the events and responding to the incident.

|Tool Name|Access Via|Username|Password|
|---|---|---|---|
|ELK/Wazuh|192.168.125.11|N/A|N/A|

# **HOST INTRUSION DETECTION SYSTEM WITH WAZUH**

## **INTRODUCTION**

This guide provides a practical walkthrough of using Wazuh as a Host-based Intrusion Detection System (HIDS). Organizations face numerous cyber-attacks, and early detection is key to preventing damage. You will learn how HIDS fits into a modern defense strategy by using the Wazuh platform to perform integrity monitoring, analyze security events, and manage compliance. The tools used in this lab include a Windows VM for generating logs and a Wazuh server for analysis.

### **What is an intrusion detection system?**

Intrusion detection systems are devices or software that help modern organizations defend against intrusions and malicious activities. There are two major categories:

1. **Host-Based Intrusion Detection Systems (HIDS):** Run on individual hosts to detect attacks specific to that system.
2. **Network-Based Intrusion Detection Systems (NIDS):** Monitor inbound and outbound network traffic to detect anomalies.

> |   |   |
> |---|---|
> ||**Easy to Confuse: HIDS vs. NIDS**|
> 
> While both are intrusion detection systems, their focus is different. **HIDS** provides deep visibility into a specific machine (e.g., file changes, process execution), making it excellent for detecting malware or unauthorized user activity on a server. **NIDS** provides a broader view of the network, detecting threats like port scanning or network-based exploits, but it cannot see what is happening inside an encrypted data stream or on the host itself.

In this scenario, you will learn about Host Intrusion Detection Systems (HIDS) by using Wazuh. You will gain a practical understanding of how to navigate Wazuh’s interface and use its core components to perform integrity monitoring, security event analysis, and compliance reporting.

## Lab Access Guidelines

To support the completion of this scenario, you are provided with a Windows VM for generating logs and a Wazuh server for log analysis.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Workstation|192.168.125.100|admin|p_assword7|

## **WHAT IS HIDS (HOST INTRUSION DETECTION SYSTEM)**

### **Why this is important**

A HIDS monitors the computer infrastructure on which it is installed, analyzing traffic and logging malicious behavior. It provides visibility into what is happening on your critical systems, helping you detect and respond to malicious activities and anomalies. By continuously monitoring the host, you can catch threats that network-based tools might miss, making it a key component in a defense-in-depth strategy.

### **HIDS Detection Methods**

1. **Signature-Based Detection:** Compares files and activity against a database of known malicious signatures. It’s effective for identifying known threats but can miss new or unknown attacks.
2. **Anomaly-Based Detection:** Detects abnormal behavior by comparing it against a model of normal activity. It has a higher potential for false positives but is capable of detecting brand-new attacks.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Signature vs. Anomaly-Based Detection**|
> 
> Think of it this way: **Signature-based** detection is like having a list of known criminals' photos. If you see a face that matches, you sound the alarm. It's very accurate for known threats. **Anomaly-based** detection is like knowing how people normally behave in a secure building. If someone starts trying to open every door, that's unusual behavior and triggers an alert, even if you've never seen that person before.

## **WAZUH FEATURES EXPLAINED**

### **Why this is important**

Now that we understand the concepts of IDS and HIDS, let's learn the specific features of Wazuh we will be using. Understanding Wazuh’s architecture is key to using it effectively for security event analysis, integrity monitoring, and compliance management.

Wazuh is a free, open-source security monitoring solution for threat detection, integrity monitoring, incident response, and compliance. It provides XDR and SIEM features, including log data analysis, intrusion detection, file integrity monitoring, and vulnerability detection.

Wazuh has the following main components:

- **Wazuh Server:** Analyzes data received from agents, processes it through decoders and rules, and uses threat intelligence to find indicators of compromise (IOCs).
- **Wazuh Indexer:** A scalable search and analytics engine that indexes and stores alerts generated by the Wazuh server.
- **Wazuh Dashboard:** The web user interface for data visualization and analysis. It includes dashboards for security events, regulatory compliance, vulnerabilities, and more.
- **Wazuh Agent:** Installed on endpoints (laptops, servers, cloud instances) to provide threat prevention, detection, and response capabilities.

> |   |   |
> |---|---|
> ||**Key Point: Wazuh Architecture**|
> 
> No single component works alone. **Agents** collect data from your hosts. The **Server** analyzes this data to create alerts. The **Indexer** stores these alerts efficiently. The **Dashboard** lets you search, visualize, and analyze everything. Understanding this workflow is crucial for effective threat hunting.

Now that we understand what Wazuh is and its various components, we will look at the features of the Wazuh manager. We will begin by navigating the dashboard, viewing agent status, and drilling down into security events and integrity monitoring alerts to see how we can bring the theory of HIDS to life through real-world analysis.

> |   |   |
> |---|---|
> ||**Reflection Point:** Considering the features and components of Wazuh, how would you integrate it into an organization’s existing security architecture? Which feature would you prioritize for immediate deployment, and why?|
> 
> _Model Answer: I would first integrate Wazuh agents on critical servers (e.g., domain controllers, web servers) to leverage its HIDS capabilities. The highest priority for deployment would be the File Integrity Monitoring (FIM) feature. FIM provides immediate value by creating a baseline of critical system files and alerting on any unauthorized changes, which is a primary indicator of compromise and a core requirement for many compliance frameworks like PCI DSS._

Power on the Wazuh server from the lab section to access the pre-installed Wazuh manager.

Once Wazuh loads, you will see the main dashboard.

### **Agents Panel**

On the top panel, you will see the following:

- **Total Agents:** The sum of all agents configured to send logs to the Wazuh manager.
- **Active Agents:** Agents that are currently online and sending logs as expected.
- **Disconnected Agents:** Agents that were previously connected but are now offline due to the host being down, service stoppage, or network issues.
- **Never Connected Agents:** Agents that have been registered but have never successfully connected to the manager.

> |   |   |
> |---|---|
> ||**Watch out for this: Never Connected Agents**|
> 
> This status is a critical health indicator for your deployment. A "Never Connected" agent often points to a fundamental issue like incorrect manager IP configuration in the agent's settings, a firewall blocking the communication port (typically 1514/TCP), or issues with agent registration keys. This should be investigated immediately during deployment.

### **Wazuh Modules Panel**

The Wazuh Modules Panel is where you access the specialized monitoring and detection features. While the Agents Panel tells you _who_ is talking to the server, the Modules Panel shows you _what kind_ of information those agents are sending.

For this tutorial, we will focus on the **Security Information Management** module, which includes two critical submodules:

- **Security Events:** This module helps you browse through security alerts, identifying issues and threats in your environment. Each event can be expanded to see metadata such as source IP, affected files, detection rule, and timestamp.
- **Integrity monitoring:** This module contains alerts related to file integrity changes, including permissions, content, ownership, and attributes.

To begin, click on **Active Agents**. This will take you to a list of all active agents.

In our case, we only have one active agent: `workstation`. Click on it to see its details.

## **LOG ANALYSIS**

### **Why this is important**

Now that you know how to navigate to an agent's data, the next step is to analyze it. Understanding the log analysis interface is fundamental to threat hunting. Here, you will learn how to use search, time filters, and other tools to sift through vast amounts of data to find specific events of interest.

Click on **Security Events**. You will see two tabs: **Dashboard** (a graphical representation of events) and **Events** (detailed logs for analysis).

Open the **Events** module to understand the analysis process.

The key fields for analysis are:

- **Search:** This bar is used to query for specific strings, IPs, or other data points.
- **Time:** This allows you to customize the time range for your analysis.
- **Filters:** These are used to narrow down your search, for example, to a specific agent name or rule ID.
- **Logs:** This area shows a graphical representation of log volume over time and the detailed log entries.

> |   |   |
> |---|---|
> ||**Watch out for this: Search Syntax**|
> 
> The search syntax must be precise. For instance, to search for a source IP address, you must use the correct field name and format, such as `data.srcip : "192.168.125.100"`. An incorrect field name (e.g., `src.ip`) or missing quotes around the IP address will yield no results. Always verify the field names by expanding a log entry to see its JSON structure.

Each log can be expanded by clicking the `>` symbol at the beginning of the entry to get more information.

The same filtering and search capabilities are available in the **Integrity monitoring** module.

# **CONCLUSION**

In this scenario, we have gone through how Wazuh can serve as a robust security solution for HIDS. Through hands-on navigation of the Wazuh Dashboard, you have learned how to navigate its interface and conduct threat analysis. This foundational knowledge of Wazuh's features, from agent management to log analysis, is essential for effective security monitoring.

Now that we have a basic understanding of how to use the different features of Wazuh, in our next scenario, we will dive deeper into how we use Wazuh as a HIDS and apply these capabilities in a simulated attack scenario.

## **METADATA**

### **Description**

This scenario introduces the fundamental concepts of Host-based Intrusion Detection Systems (HIDS) using the Wazuh security platform. Learners will explore the Wazuh dashboard, understand its core components and architecture, and learn to navigate the interface to find and interpret security events and file integrity monitoring alerts. This lab serves as a foundation for using Wazuh to perform threat analysis in more advanced scenarios.

### **Learning Objectives**

- Define HIDS and differentiate it from NIDS.
- Identify and describe the main components of the Wazuh architecture (Agent, Server, Indexer, Dashboard).
- Navigate the Wazuh Dashboard to view the status of connected agents.
- Locate and differentiate between the Security Events and Integrity Monitoring modules.
- Utilize basic search and filtering functionalities to query log data.