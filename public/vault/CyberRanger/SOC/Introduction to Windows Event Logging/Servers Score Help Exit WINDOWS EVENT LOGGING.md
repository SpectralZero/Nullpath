Event logs are records of actions that occur on a computer or device, performed either by a user or a running process. For cybersecurity professionals, logs are a primary source of evidence for troubleshooting, threat hunting, and forensic analysis. This guide provides the foundational skills needed to navigate, search, and interpret these logs using the built-in Windows Event Viewer, focusing on the key events that indicate potential security incidents.

Logs play a key role in different areas of system management and security. For example:

- **System administrators** use logs to troubleshoot issues affecting devices or services.
    
- **SOC analysts** rely on logs to detect and analyze any suspicious or abnormal activities within networks, workstations, or servers.
    
- **Forensic investigators** use event logs to recreate timelines and understand what happened during security incidents.
    

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with a Windows VM that can be used for receiving reverse connections.

Browser based access is provided via the web service for GUI and ssh service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Windows_logging|192.168.125.105|admin|p_assword7|

For VPN access steps see the Rules section.

## **INTRODUCTION TO WINDOWS EVENT LOGS**

Before you can manage logs, you need to first gain some familiarity with different types of logs and log formats which you can come across in any organisational environment. All our systems will generally produce a large number of logs but not all of them are analysed on regular basis.

Therefore it is essential that we familiarize ourselves with logs from some of the most common operating systems such as Windows and a number of important applications.

Windows systems generates logs related to service status change, network connections, application pop-up and other system related events.

Windows logs are stored under the **C:\Windows\System32\config** directory and are not stored in plain-text. Therefore you need a tool which can decode and display the logs in human readable format. Example of such a tool is **Windows** **Event Viewer**.

However, to be able to collect this information the audit features need to be turned on. This means that the event logs can be turned off with administrative privileges.

> |   |   |   |
> |---|---|---|
> |||**Remember this key point:** Event logs are only generated if the corresponding audit policies are enabled. No auditing, no evidence.|

## **TYPES OF WINDOWS EVENT LOGS**

To find relevant information quickly, you first need to know how Windows categorizes logs. Understanding these categories helps you narrow your search to the correct log file from the start.

Windows event logs are classified into different categories namely:

- **Application Log:** records application related events that are installed in the system e.g. errors that occur in an application, informational events and warnings from the application
    
- **System Log:** records events that are logged by the Operating system e.g. hardware changes, device drivers, system changes etc.
    
- **Security Log:** these events are specified by the system's audit policy. it contains logon/logoff activity and other security related activities.
    
- **Directory Service log:** records AD related events (available only on domain controllers)
    
- **DNS server log:** records DNS specific events (available only for DNS servers)
    
- **File replication service logs:** records events related to domain controller replication (available only on domain controllers)
    

> **Easy to confuse:** The System log and Application log can seem similar. The System log records events from the Windows OS itself and its core components (like drivers failing to load). The Application log records events from installed software (like an SQL server error or a browser crash).

Now that you know the different types of logs, let's explore the primary tool used to view and analyze them: the Windows Event Viewer.

## **WINDOWS EVENT VIEWER**

**Event Viewer** is an application that is designed to collect event logs from apps and system components into an easily digestible structure, which you can then analyze to troubleshoot and fix software or hardware problems with your computer and investigate an incident.

To open the event viewer click on **Start** --> **search for event viewer** and click **open**

![](https://cdn.cyberranges.com/public/user/6194c67c8e0b2b00070b94b4/6917fc1c_Screenshot2022-02-14at141033.png)

It is divided into 4 main groups based on the type of logs they store: Custom Views, Windows Logs, Application and Service logs and Subscriptions. Although this is the case most of the time, we will only be analysing Application, Security and System logs inside the Windows Logs. Inside "**Application**," you'll find events about the interface and other essential components to run an app. In the "**Security**" category that's where the logs events related to login attempts and security features are grouped, and the "**System**" category records the logs related to apps installed on Windows 10.

![](https://cdn.cyberranges.com/public/user/6194c67c8e0b2b00070b94b4/50ed14c1_Event_Viewer_commonly_used.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** After opening Event Viewer and seeing the main log categories (Application, Security, System), why do you think Windows separates logs in this way instead of combining them into a single file?|

_Answer: Separating logs makes analysis more efficient. A system administrator troubleshooting a driver issue can go directly to the System log, while a SOC analyst investigating a login attempt can focus on the Security log. This division of labor prevents investigators from having to sift through irrelevant data, speeding up troubleshooting and incident response._

The Event Viewer can track three kinds of event levels, including **Error**, **Warning**, and **Information**. The "Error" logs, as the name implies, indicate problems that require immediate attention. The "Warning" logs are not necessarily significant. However, they might signal that something is not working as expected, and the "Information" logs are simply events that record normal operation of apps and services.

> **Watch out for this:** Don't get lost in the noise. The sheer volume of 'Information' level events can be overwhelming. Start your analysis by filtering for 'Error' and 'Warning' events, or by creating custom views for specific, high-value Event IDs. An unfiltered log view is rarely useful for security analysis.

While in the console, you can select one of the main groups to view additional information, such as the number of events and size on disk for each view. Or you can select "**Event Viewer**" from the top-left to get an overview and summary events, recently view notes, and log summary.

![](https://cdn.cyberranges.com/public/user/6194c67c8e0b2b00070b94b4/8f466388_Event_Viewer.png)

If you select one of the groups, on the right side, you'll see all the events with their "Level" information, "Date and Time" of creation, "Source," and "Event ID," and "Task Category." If you want to see more details, you can select the event, and the information will be displayed at the bottom of the console, or you can double-click the event to access more details.

![](https://cdn.cyberranges.com/public/user/6194c67c8e0b2b00070b94b4/a121c21b_Opening_an_event.png)

In the event properties window, the "General" tab includes an easy-to-understand description of the error, warning, or information. The description should give you enough information to understand and resolve the issue. However, the "Event ID" is also an important piece of information, as you can use it to search online to find out more information, and possible instructions to fix the problem. We will look more into the Event ID in a few.

While browsing logs is useful, the sheer volume of events makes direct searching a critical skill. Next, you'll learn how to filter and find specific events efficiently.

## **SEARCHING FOR SPECIFIC LOGS**

Because production systems generate thousands of logs, manually searching for a single event is impractical. Using filters and search functions is essential for isolating relevant information during an investigation.

### **Advanced Search**

To use the filter to search for specific events, follow the following steps:

On the right side of the console, click on **Filter current log** and a console similar to the one shown below will pop-up

![](https://cdn.cyberranges.com/public/user/6194c67c8e0b2b00070b94b4/77953482_Screenshot2022-02-14at145301.png)

1. Use the "Logged" drop-down menu to select a time range when the event might have occurred. The time range includes anytime, last hour, last 12hours, last 24hours, last 7days etc.
    
2. Select the event level that includes the following options: critical, warning, information, verbose and error
    
3. (Optional) select the event source. If you are not sure of what to choose, click on the drop down button to have a look at the different options
    
4. (Optional) select a keyword that will help narrow down the logs
    
5. Use the default selection for User and Computer(s)
    
6. Click OK
    

> **Watch out for this:** Timestamps in Windows Event Logs are recorded based on the local time of the machine where the event occurred. When correlating events across multiple systems or with network logs (which often use UTC), always be mindful of timezone differences to maintain an accurate timeline.

Once you complete the steps, related logs will appear filtered in the console. If you want to clear the current filter, right-click the group, and select the **Clear Filter** option.

You can also access the Filter Current log option by right clicking on a specific category and selecting the option as shown below

![](https://cdn.cyberranges.com/public/user/6194c67c8e0b2b00070b94b4/ff08685e_Filter_Current_log.png)

### **Basic Search**

To use a keyword to find an error, warning, or information event or a logon event with Event Viewer, use these steps:

1. On event viewer, right click on a specific category and choose the **Find** option
    

![](https://cdn.cyberranges.com/public/user/6194c67c8e0b2b00070b94b4/cd37e62b_Find.png)

2. On the pop-up dialog box, type in your keyword and click **Find Next** button

![](https://cdn.cyberranges.com/public/user/6194c67c8e0b2b00070b94b4/39790ab7_keyword_search.png)

Once you have completed these steps, an event will be highlighted in the list above if a match is found as shown above.

> |   |   |
> |---|---|
> ||**Reflection Point:** You've just been told a user's account was compromised sometime yesterday. How would you use the 'Filter Current Log' feature in the Security log to start your investigation?|

_Answer: I would start by filtering the Security log for the last 24 hours. I would then filter for Event ID 4625 (Failed Logon) to look for signs of a brute-force attack against the user's account, and Event ID 4624 (Successful Logon) to see if there were any successful logins from unusual IP addresses or at strange times._

###   
**Creating Custom Views**

As a SOC analyst, you may find yourself frequently searching for the same type of events every time. The Event Viewer comes with an option to create custom views to quickly filter the logs to view only those that are relevant to you.  

To create a custom view, use the following steps:

On the right-side of the console, **Create custom view** and a po-up screen will appear

![](https://cdn.cyberranges.com/public/user/6194c67c8e0b2b00070b94b4/362ea787_Custom_view_selection.png)

1. Click the Filter tab
    
2. Using the "Logged" option, click on the drop-down menu to select a time range
    
3. Select the "By log" option
    
4. Use the "Event logs" drop-down menu and select the event category you want to filter. For example, **System**.
    
5. (Optional) Select the task category
    
6. Select a keyword to help narrow down the logs
    
7. Use the default selection of User and Computer(s)
    
8. Click OK
    

![](https://cdn.cyberranges.com/public/user/6194c67c8e0b2b00070b94b4/c069713b_Custom_view_options.png)

1. Confirm a name for the custom view (the name should be relevant to the filter)
    
2. Compose a description for your custom view
    
3. Select where to save them (the default location is always recommended but you can always create a new folder to store them)
    
4. Click OK
    

![](https://cdn.cyberranges.com/public/user/6194c67c8e0b2b00070b94b4/ed478094_Screenshot2022-02-14at154005.png)

Once you complete the steps, the next time you need to view specific logs, you can expand the "Custom Views" folder and select the view you created.

> |   |   |
> |---|---|
> ||**Reflection Point:** Now that you know how to create a Custom View, what specific criteria would you include in a custom view named 'Potential Brute-Force Activity' to make your daily monitoring more efficient?|

_Answer: For a 'Potential Brute-Force Activity' custom view, I would filter the Security log for Event ID 4625 (Failed Logon). I would configure it to show events from the last hour or last 24 hours. This would give me a quick, at-a-glance dashboard to spot any unusual spikes in failed login attempts across the network without having to manually apply the filter each time._

Searching by time or keyword is powerful, but for security analysis, knowing specific Event IDs provides the fastest way to pinpoint critical activities.

## **WINDOWS EVENT IDs**

While general searching is useful, knowing specific Event IDs is crucial for a SOC analyst. These IDs act as shortcuts to identify significant security events, such as failed logins or privilege escalations, allowing for a much faster and more targeted investigation.

Among the multiple windows event logs we have, there are few that can be classified as critical such as:

- Events whose single occurrence indicate a malicious activity for example a new user has been added to a system and unexpectedly added to a security group
    
- Events whose successive occurrence indicate a malicious activity is taking place for example multiple failed login attempts
    

> |   |   |   |
> |---|---|---|
> |||**Remember this key point:** Not all critical events are about volume. While a spike in failed logins (Event ID 4625) is suspicious, a single instance of the audit log being cleared (Event ID 1102) can be a high-severity indicator of an attacker covering their tracks.|

Below is a list of critical Event IDs and the reasons they warrant monitoring:

- **Event ID 1 (Process Creation):**
    
    - **Why it's critical:** Helps identify the execution of unauthorized software, malware, or suspicious scripts. A baseline of normal process activity is essential for spotting anomalies.
- **Event ID 4624 (Successful Logon):**
    
    - **Why it's critical:** Can detect unauthorized insider activity, such as users logging on at unusual hours or accessing sensitive systems outside of their typical behavior.
- **Event ID 4625 (Failed Logon):**
    
    - **Why it's critical:** A high volume of failed logons from a single source or for a single account can indicate a brute-force or password-spraying attack in progress.
- **Event ID 4728 / 4732 / 4756 (Member added to a security group):**
    
    - **Why it's critical:** Tracks privilege escalation. An unauthorized addition of a user to a high-privilege group (like Domain Admins) is a major security red flag.
- **Event ID 4738 (A user account was changed):**
    
    - **Why it's critical:** Can detect unauthorized modifications to user accounts, such as password resets or account lockouts, which could be part of an account takeover attempt.
- **Event ID 1102 (The audit log was cleared):**
    
    - **Why it's critical:** This is a classic indicator of an attacker attempting to cover their tracks. Audit logs should almost never be cleared outside of established maintenance procedures.
- **Event ID 4663 (An attempt was made to access an object):**
    
    - **Why it's critical:** When enabled for specific sensitive files or folders, this event can act as a tripwire, alerting on unauthorized attempts to access critical data.
- **Event ID 4950 (A Windows Firewall setting has changed):**
    
    - **Why it's critical:** An attacker may alter firewall rules to allow malicious connections, exfiltrate data, or disable protections. This event helps detect such tampering.

Depending on the type of attacks you receive as an organization, the list may increase. Based on this, you can always create a custom view to aid in your investigation.

> |   |   |
> |---|---|
> ||**Reflection Point:** Consider two critical events: a single instance of Event ID 1102 (The audit log was cleared) and one hundred instances of Event ID 4625 (Failed Logon) for a single account. How would your immediate response differ for each of these alerts?|

_Answer: One hundred instances of Event ID 4625 indicate a likely automated attack (like brute-force) is in progress. The immediate response would be to investigate the source IP and potentially lock the targeted account to prevent a breach. A single instance of Event ID 1102 is arguably more severe, as it implies an attacker may have already gained administrative access and is now covering their tracks. This would trigger a much wider incident response, including searching for other signs of persistence, privilege escalation, and data exfiltration, as the system is likely fully compromised._

## **Conclusion**

In this guide, you have walked through the fundamentals of Windows Event Logging. You learned how to navigate the Event Viewer, filter logs for specific criteria, create custom views for efficient analysis, and identify critical Event IDs that point to potential security incidents. Mastering these skills is essential for any cybersecurity professional, as they form the basis of effective system troubleshooting, threat hunting, and incident response investigations.