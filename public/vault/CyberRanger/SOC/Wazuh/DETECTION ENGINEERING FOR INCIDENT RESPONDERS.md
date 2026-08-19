## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with various VMs listed below. Browser-based access is provided via the web service for GUI and ssh service for webshell:

|**VM**|**Role**|**IP**|**Username**|**Password**|
|---|---|---|---|---|
|CRJumpbox|Jump Box To Access Kali and Desk001|N/A|N/A|N/A|
|ArkimeVelo|Node used for Network Traffic Analysis using Zeek and Suricata|N/A|admin|password|
|Desk001|Node used for Windows Log Management Lab with Sysmon|N/A|admin|p_assword7|
|Kali|Node used for Wireshark lab|N/A|kali|password|
|Wazuh_SIEM|Node with auditd|N/A|admin|password|

The participants of this scenario will have a greater understanding of the following:

1. Log management technologies and tools.
    
2. Intrusion Detection and Analysis
    

# **PART 1**

## **LOG MANAGEMENT, TECHNOLOGIES, AND TOOLS**

Log management is a continuous process of centrally collecting, parsing, storing, analyzing, and disposing of data to provide actionable insights for supporting troubleshooting, performance enhancement, or security monitoring. ~ Solarwinds

Logs are application and system events being traced in a log file. Most systems have their own logging software and defined locations where logs are stored.

Logs typically have a standard format and IDs mapped to various events.

### **LOG MANAGEMENT IN WINDOWS**

Logs in Windows are typically stored in `%SystemRoot%\System32\winevt\Logs`

Navigating to the above path on your personal machine or on Desk001 will list all the log files in windows systems as shown below:

![](https://cdn.cyberranges.com/public/user/62f62dcdfc833500085c71f8/7fe3e962_Selection_298.png)

The most common event logs in Windows are:

**Security**

A detailed log of security events gets generated when security events occur on the computer. Security logs collect various types of events such as unsuccessful login attempts, failed authentication requests, password changes, or file deletion. Administrators can usually configure the events they want to record and track in the security log.

**Application**

These logs are generated when an event occurs inside an application. Code developers use application logs to understand and measure how applications behave during the development cycle and before release.

**System**

These logs record events generated within the OS, like driver errors during start-up, sign-in, and sign-out events, among other activities.

**Sysmon**

It provides detailed information about process creations, network connections, and changes to file creation time, enriching events we get from the standard windows logs.

## **Accessing Log Events in Windows**

Windows by default uses Windows EventViewer. Windows logs can be enriched by enabling additional logging or installing additional logging software e.g., Sysmon.

Event Viewer offers additional actions that can be performed on its logs e.g., Saving or clearing logs, and searching logs.

Event Viewer can be accessed by either running `eventvwr` from cmd or searching for **Event Viewer** from the program menu. Launching Event Viewer will launch a GUI that can be used to access windows events.

You can additionally access events using a PowerShell cmdlet called **Get-EventLog.** This will be covered in the next section.

Some Windows Event IDs:

|Event ID|Description|
|---|---|
|4624|Successful account log on|
|4625|Failed account log on|
|4634|An account logged off|

> Additional events can be found at https://docs.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor

Some Windows Sysmon Event IDs:

|Event ID|Description|
|---|---|
|1|The process creation event provides extended information about a newly created process. The full command line provides context on the process execution. The ProcessGUID field is a unique value for this process across a domain to make event correlation easier. The hash is a full hash of the file with the algorithms in the HashType field.|
|3|The network connection event logs TCP/UDP connections on the machine. It is disabled by default. Each connection is linked to a process through the ProcessId and ProcessGUID fields. The event also contains the source and destination host names IP addresses, port numbers and IPv6 status.|
|11|File creation operations are logged when a file is created or overwritten. This event is useful for monitoring autostart locations, like the Startup folder, as well as temporary and download directories, which are common places malware drops during initial infection|

> Additional events can be found at https://docs.microsoft.com/en-us/sysinternals/downloads/sysmon

### **Accessing Event ID 4624 via Event Viewer and Powershell**

Open Event Viewer, Click on Windows Logs -> Security -> Filter Current Logs as shown below.

_Logs on the host may differ slightly from the screenshots below._

![](https://cdn.cyberranges.com/public/user/62f62dcdfc833500085c71f8/27d4cc44_GreatEastern2022.png)

From the resulting page, filter for the 4624 Event ID and click Ok.

![](https://cdn.cyberranges.com/public/user/62f62dcdfc833500085c71f8/af3868af_2022-08-31_14-37.png)

From the resulting page, all Successful account logs are displayed. Select any event to view more details as shown below:

![](https://cdn.cyberranges.com/public/user/62f62dcdfc833500085c71f8/381bcbf1_2022-08-31_14-41.png)

Apart from the Windows event viewer GUI, we can use the Get-EventLog cmdlet.

To achieve this, open Powershell as an administrator and paste the following command:

```

Get-EventLog -LogName Security -InstanceId 4624
```

Your output should resemble this:

![](https://cdn.cyberranges.com/public/user/62f62dcdfc833500085c71f8/432f73e7_2022-08-31_14-50.png)

## **Sysmon Configuration.**

Sysmon is a Windows system service and device driver that, once installed on a system, remains resident across system reboots to monitor and log system activity to the Windows event log. It provides detailed information about process creations, network connections, and changes to file creation time. Sysmon v14 introduced FileBlock abilities.

### Common Sysmon Commands

> To install Sysmon, you need to first download the binary and have a configuration file. In this lab, the files have been stored at **c:\Users\admin\Downloads.** Installation needs to be done with an adminstraive command.

Install Sysmon

`sysmon.exe -accepteula -i sysmonconfig-export.xml`

Update Sysmon Configuration

`sysmon.exe -c sysmonconfig-export.xml`

Uninstall Sysmon

`sysmon.exe -u`

### Custom Sysmon Configuration File

Basic Sysmon configuration format:

```
<Sysmon schemaversion="4.82">
<!--SYSMON META CONFIG-->
<HashAlgorithms>md5,sha256,IMPHASH</HashAlgorithms> <!-- Both MD5 and SHA256 are the industry-standard algorithms. Remove IMPHASH if you do not use DLL import fingerprinting. -->
<CheckRevocation/> <!-- Check loaded drivers, log if their code-signing certificate has been revoked, in case malware stole one to sign a kernel driver -->
<EventFiltering>

</EventFiltering>
</Sysmon>
```

The rules go between the **EventFiltering** tags. We will create our own file to detect some IOCs associated with QBot S0650. Our focus will be on File stream creation (File download) and File creation events.

The IOCs we will be detecting are:

1. ISO or IMG files created or downloaded
    
2. Files named FXS_4115927.zip or xtcy.dat
    

You will need to access the Desk001 server from the Servers menu.

Steps:

1. Unzip **Sysmon_latest** folder and navigate to it.
    
2. Open Powershell and run this command to create our configuration file named simple-sysmonconfig.xml. The file should be created in the unzipped folder eg **C:\Users\admin\Downloads\Sysmon_latest**.
    
    `notepad.exe simple-sysmonconfig.xml`
    
3. Paste in the following contents and save the file:
    

```
<Sysmon schemaversion="4.82">
<!--SYSMON META CONFIG-->
<HashAlgorithms>md5,sha256,IMPHASH</HashAlgorithms> <!-- Both MD5 and SHA256 are the industry-standard algorithms. Remove IMPHASH if you do not use DLL import fingerprinting. -->
<CheckRevocation/> <!-- Check loaded drivers, log if their code-signing certificate has been revoked, in case malware stole one to sign a kernel driver -->


<EventFiltering>
<!--SYSMON EVENT ID 1 : PROCESS CREATION-->
<ProcessCreate onmatch="include">
<Image name="QBot Process Detected" condition="end with">regsvr32.exe</Image>
<Image name="CMD Detected" condition="contains">cmd.exe</Image>

</ProcessCreate>
<!--SYSMON EVENT ID 11 : FILE CREATION-->
<FileCreate onmatch="include">
<TargetFilename name="IMG File Detected" condition="contains">.img</TargetFilename> 
<TargetFilename name="ISO File Detected" condition="end with">.iso</TargetFilename>
<TargetFilename name="Critical QBot DAT File Creation Detected" condition="end with">xtcy.dat</TargetFilename>
<TargetFilename name="Critical QBot ZIP File Detected" condition="end with">FXS_4115927.zip</TargetFilename>
</FileCreate >

<!--SYSMON EVENT ID 15 : ALTERNATE DATA STREAM CREATED [FileCreateStreamHash]-->
<!--EVENT 15: "File stream created"-->
<FileCreateStreamHash onmatch="include">
<TargetFilename name="Critical QBot DAT File Dowload Detected" condition="end with">xtcy.dat</TargetFilename>
</FileCreateStreamHash>

</EventFiltering>
</Sysmon>
```

> Spend some time trying to understand what the rules do and work.

With the configuration file done, install Sysmon with this command.

```
.\Sysmon64.exe -accepteula -i simple-sysmonconfig.xml
```

Next, let's trigger this rule `<TargetFilename name="Critical QBot DAT File Dowload Detected" condition="end with">xtcy.dat</TargetFilename>`

Open the browser and navigate to `http://malware.cr/samples/xtcy.dat`

Let's check the Events on Sysmon. This is what you should see

![](https://cdn.cyberranges.com/public/user/62f62dcdfc833500085c71f8/17631f19_2022-08-31_16-51.png)

For the file creation events, you can trigger them with this command from Powershell:

`notepad.exe qbot.iso`

### **LOG MANAGEMENT IN LINUX**

Linux logs are written to a file with each log event occupying a line. Each log entry will have a standardized header.

The headers typically have:

1. Timestamp: indicates the time and date the message was generated on the system sending the message
    
2. Hostname: indicates the name of the host or system that originally sent the message.
    
3. App Name and Process ID: indicates the name and process ID of the application that sent the message.
    

Linux logs can be enriched by enabling additional logging or installing additional logging software e.g., Sysmon for Linux, auditd.

## **Auditd Overview**

Auditd is the userspace component of the Linux Auditing System. It's responsible for writing audit records to the disk. Viewing the logs is done with the ausearch or aureport utilities. It doesn’t come by default in all Linux OS.

Auditd has been installed on the **Wazuh_SIEM** server:

### **Common Auditd Commands and Sample Rules**

To list commands

`auditctl -l`

To Reload rule files

`auditctl –R <rule names>`

Detect when /data/topsecret.data is accessed.

`auditctl -w /data/topsecret.data -p rwxa -k "Top_Secret_Accessed"`

Detect whenever a specific user runs commands

```
auditctl -a exit,always -F auid=1000 -F arch=b32 -S execve
auditctl -a exit,always -F auid=1000 -F arch=b64 -S execve
```

### **Detecting BDFDoor using Auditd**

BPFDoor is backdoor malware associated with the Chinese APT – Red Menshen. It is a highly evasive malware that targets Linux and Solaris-based systems. It is said to have been unnoticed for up to 5 years before its discovery.

**File Locatiin IOCs**

- /dev/shm/kdmtmpflush
    
- /var/run/haldrund.pid
    
- /var/run/kdevrund.pid
    
- /var/run/xinetd.lock
    
- /var/run/syslogd.reboot
    

```
auditctl -w /dev/shm/kdmtmpflush -p wa -k possible_bpfdoor_infection
auditctl -w /var/run/haldrund.pid -p wa -k possible_bpfdoor_infection
auditctl -w /var/run/kdevrund.pid -p wa -k possible_bpfdoor_infection
auditctl -w /var/run/xinetd.lock -p wa -k possible_bpfdoor_infection
auditctl -w /var/run/syslogd.reboot -p wa -k possible_bpfdoor_infection
```

### **Accessing Linux Logs**

Logs are stored in `/var/log`

The following are some common logs you need to be aware of:

**/var/log/syslog and /var/log/messages:**

Store all global system activity data, including startup messages. Debian-based systems like Ubuntu store this in /var/log/syslog, while Red Hat-based systems like RHEL or CentOS use /var/log/messages.

**/var/log/auth.log and /var/log/secure:**

Store all security-related events such as logins, root user actions, and output from pluggable authentication modules (PAM). Ubuntu and Debian use /var/log/auth.log, while Red Hat and CentOS use /var/log/secure.

**/var/log/kern.log**

Stores kernel events, errors, and warning logs, which are particularly helpful for troubleshooting custom kernels.

**/var/log/cron**

Stores information about scheduled tasks (cron jobs). Use this data to verify that your cron jobs are running successfully.

In Linux, you can access logs using native tools like tail, less or cat. For example, to search for ssh login logs for the admin user, run

```
[root@wazuh-siem log]# grep -i admin /var/log/secure
Aug 31 10:22:48 wazuh-siem sshd[14153]: Accepted password for admin from 10.2.0.5 port 59332 ssh2
Aug 31 10:22:48 wazuh-siem sshd[14153]: pam_unix(sshd:session): session opened for user admin by (uid=0)
Aug 31 12:04:22 wazuh-siem sshd[14153]: pam_unix(sshd:session): session closed for user admin
Sep  1 11:23:03 wazuh-siem sshd[4543]: Accepted password for admin from 10.2.0.5 port 34226 ssh2
Sep  1 11:23:03 wazuh-siem sshd[4543]: pam_unix(sshd:session): session opened for user admin by (uid=0)
Sep  1 11:24:34 wazuh-siem sudo:   admin : TTY=pts/0 ; PWD=/home/admin ; USER=root ; COMMAND=/bin/su -
```

### **Wazuh and ELK stack**

Wazuh is an open-source security platform, that provides a set of tools for log analysis, intrusion detection, and security monitoring. Wazuh is a fork of OSSEC (Open Source Security), and it expands upon its capabilities and offers a more comprehensive solution. The main feature of Wazuh are:

- Log Analysis: Wazuh collects, normalizes, and analyzes logs from various sources, including operating systems, applications, and network devices.
    
- Intrusion Detection: Wazuh leverages a robust set of rules and correlation mechanisms to identify suspicious activities and potential security breaches.
    
- File Integrity Monitoring (FIM): Wazuh monitors and alerts on unauthorized changes to critical system files, helping to detect malware or unauthorized modifications.
    
- Threat Intelligence Integration: Wazuh integrates with external threat intelligence feeds to enhance its detection capabilities.
    
- Scalability: Wazuh can scale to meet the needs of small organizations to large-scale enterprise deployments.
    
- Real-time Alerting: Wazuh provides real-time alerts, enabling rapid incident response.
    

ELK (Elastic Logstash and Kibana), is a set of tools that work together to provide a comprehensive log management and analysis platform. Through the stack, you have the capabilities of log centralization, search and analysis , visualization and threat hunting. The main features of ELK are:

- Elasticsearch: A distributed, real-time search and analytics engine that stores and indexes logs, enabling fast and efficient searching.
    
- Logstash: A data processing pipeline that ingests and processes logs from various sources, transforming them into a consistent format. Sometimes, Filebeat is used in place of Logstash, if log processing is not needed, or alongside it.
    
- Kibana: A visualization and reporting tool that provides a user-friendly interface to explore and analyze log data.
    

**Log Analysis with Wazuh and ELK**

In this scenario, Wazuh is loaded in as a plugin on the ELK stack. As such, we can leverage both log centralization capabilities of ELK and SIEM capabilities of Wazuh, during our log analysis. Access the Wazuh instances running on the **Wazuh_SIEM** server. Once you have loaded the website, the Wazuh dashboard should be displayed as shown:

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/7b5f01f6_Wazuh.png)

The Wazuh dashboard highlights the various modules and features it supports. For this scenario, we will focus on its SIEM capabilities by reviewing the security events modules. But first, lets take a look at the endpoints wazuh is monitoring (**agents**). Click on the **Total Agents** value and you will be navigated to the agents page.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/2c30b07e_Agents.png)

In the agents page, we are able to see some basic information about the agents wazuh is monitoring. A domain controller (dc01) and a workstation (Desk001).

> Click on the Wazuh drop down menu to see the other modules supported by wazuh, and other options.

To review events of a given agent, simply select the agent you want to view and you will be navigated to its dedicated page (For example, below is the agent Desk001):

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/09dec90b_Desk001.png)

For each agent, you can then proceed to view some of the events or use some of Wazuh's SIEM capabilities, e.g., FIM (Which will showcase how to activate on the Desk001). From here, if we need to review some of the security events that are associated with this agent, click on the **Security Events** tab:

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/157c5952_SecEvents.png)

A visualized dashboard is provided, however, if you wish to review the specific logged events, select the **Events** tab:

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/796116e7_kibana.png)

This section uses Kibana's interactive interface, as such take note of the following:

1. A search bar that can take KQL (Kibana Query Language), which is a simple text-based query language to filter data. Lucene can be used in place of KQL (Lucene is a free and open-source search engine software library).
    
    An example of KQL: `agent.name:"Desk001"` where, **_agent.name_** is the field name in the data you wish to search, **_:_** refers to "equals to" and **_"Desk001"_** is the text/string you are looking for. For more details, visit https://www.elastic.co/guide/en/kibana/current/kuery-query.html.
    
2. A filter section exists that allows you to select the fields you want to filter in. For example, instead of using the KQL string above, you could alternatively add filter and select the field you want to filter in:
    
    ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/0a8bffc3_AddFilter.png)
3. A refresh option to update the log data with the most recent entries or based of the select filters.
    
4. A time filter to set the appropriate timestamps when filtering through the logs.
    
5. Index/Indices can be selected. For example, the selected index is wazuh-*.
    
6. Fields that are currently present in the log sources displayed on the right pane (7).
    
7. The various log entries will be displayed here.
    

When filtering for logs using Wazuh, it is always a good idea to have an understanding of the environment you are working with. For example, while Wazuh will primarily focus on events that are classified as security events, if you had different logs sources such as, Filebeat, using the **Discover** section of the ELK interface can help you review the logs associated with that log source.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/27c27f89_toDiscover.png)

> Both of the log pages still use Kibana's interface and query language, etc. However, in the discover section, you have the freedom to explore other indicies that may not have been accessible in the Wazuh plugin.

**Filtering through logs**

Regardless of whether you are using the discover section or under the security events in the Wazuh plugin, knowing how to filter your logs, can greatly reduce the amount of time you will take during your analysis phase.

For example, from earlier where we looked at event IDs, if we wanted to look for, Successful logins on the domain controller (dc01) or Workstation (Desk001): we could construct the following filters:

- First, we can select if we want to focus on one device or all of them. For this example, we are using the discover section to focus on all the endpoints being monitored.
    

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/d5a65c09_discoverKibana.png)

- Next, we need to make the log source area more readable. As such, we may want to **_toggle in_** some extra columns, and remove others in the data table. To do so, first, lets look at how we can manipulate the data table:
    

Open any one of the logs.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/af12de62_aLog.png)

Next, go to a field and on the left pane of that field, hover over the icons to read out their actions:

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/660615e8_filtering.png)

The above four actions are as follows:

1. Filter in the value: for the select field, add it and its value to the filter.
    
    ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/d7647efa_filterFor.png)
2. Filter out the value: for the select field, remove it, and its value, exclude it from the filter.
    
    ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/0c7ff6c3_FilterOut.png)
3. Toggle column in table: add/remove that field as a column on the data table.
    
    ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/09ac8571_Togglein.png)
4. Filter for field present: this will add a filter that states, filter in for value in which that data field exists.
    
    ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/68146d92_fieldPresent.png)

- Now to make our log table more readable, look for the field `data.win.system.eventID` . (Use the fields table on the left side menu or look for this field in one of the log entries.
    
- Select toggle column:
    
    ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/e6832e5d_eventID.png)
- Once you select, take note of the columns on the log/data table above:
    
    ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/7e778589_tableData.png)
- The field is now the only column (and the timestamp) in the table. Making it easier to read. Next, which column can we add to make it more easier to read? `agent.name`.
    
    ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/e336ba3c_agentNames.png)
- Now the log data is starting to be more readable. At this stage, we need to then narrow down our search. The example we are looking at, is successful logins, whats windows event ID for this is? **4624**. As such, we need to now add filter to capture this ID. At this stage, you have 3 methods that you can use to achieve this, either:
    
    1. Write a query in the search bar, such as `data.win.system.eventID: 4624`
        
    2. Add a filter, filtering for the field as data.win.system.eventID and setting the operator, then setting the value as shown:
        
        ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/e982809c_fielterBuilder.png)
    3. Lastly, in the log source, select the **filter for value** option, to add the data.win.system.eventID field in as a filter. Then you can edit the filter and set the value to the appropriate event ID.
        
        ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/7b11172f_filterFORvAL.png)![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/432b029e_2filter.png)![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/2b2061d8_change.png)
- Regardless of the option you take, you should get ideally the same result:
    
    ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/53c46b73_success.png)
- Now that you have an understanding of how to setup, filter and view the logs. Test some other filters and take note of how the UI behaves.
    

As a final example, try filtering in for events related to a process creation and ensure you toggle the columns to show case the command line arguments (if any) for the process that were created. Below is the expected output from the above task:

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/0a6c4ae5_example2.png)

> If you are not seeing any records, adjust your time filter or that records matching your queries are not present in the logs.

## **PART 2**

|System|PCAP Location|
|---|---|
|ArkimeVelo|/home/admin/malwaretraffic|

## **NETWORK TRAFFIC ANALYSIS USING SURICATA**

Suricata is an open-source network monitoring and threat detection tool. It can be used to quickly identify IOCs in a PCAP file.

Let's run Suricata on our PCAP file using the following commands:

```
mkdir suricata && cd suricata
sudo suricata -r /home/admin/malwaretraffic/2022-07-27-first-run-IcedID-infection-traffic.pcap > /dev/null
```

If you run an **ls** command, you will be able to see all the logs generated by Suricata. Our focus will be on the **fast.log** file which contains alerts.

```
[admin@NIDS suricata]$ ls 
certs  eve.json  fast.log  http.log  stats.log  tls.log  unified2.alert.1662030481
```

- **stats.log:** Regular statistics about your network traffic
    
- **http.log:** HTTP traffic found by Suricata.
    
- **tls.log:** TLS traffic found by Suricata.
    
- **fast.log:** Suspicious activity found by Suricata
    
- **eve.json:** The traffic of your local network in JSON messages, and the alerts sent to fast.log in JSON format
    

To get the alerts, we will use this command:

```
[admin@NIDS suricata]$ grep -iv "Not Suspicious" fast.log 
07/27/2022-22:00:51.318113  [**] [1:2032086:1] ET MALWARE Win32/IcedID Request Cookie [**] [Classification: A Network Trojan was detected] [Priority: 1] {TCP} 10.7.27.101:62429 -> 104.248.153.44:80
```

The above commands discards alerts without the keyword **Not Suspicious.**

From the above alerts, Suricata has triggered this alert `ET MALWARE Win32/IcedID Request Cookie.` hinting at the presence of the IceID/BokBot banking trojan malware. Additionally, we can see the internal and public IPs flagged in this alert.

> Try to identify if any domains were mapped to the IPs identified

You can additionally view the other files eg **http.log** to identify additional IOCs.

## **NETWORK TRAFFIC ANALYSIS USING ZEEK**

Zeek is an open-source network monitoring. It can be used to quickly identify IOCs in a PCAP file.

Lets run Zeek on our PCAP.

```
cd /home/admin/malwaretraffic/
zeek -r 2022-07-27-first-run-IcedID-infection-traffic.pcap
```

If you run an **ls** command, you will be able to see all the logs generated by Zeek. Our focus will be on the **http.log** file

```
[admin@NIDS malwaretraffic]$ ls -lh
total 704K
-rw-r--r--. 1 admin admin 663K Aug 30 15:38 2022-07-27-first-run-IcedID-infection-traffic.pcap
-rw-rw-r--. 1 admin admin 6.4K Sep  1 17:21 conn.log
-rw-rw-r--. 1 admin admin 4.3K Sep  1 17:21 dns.log
-rw-rw-r--. 1 admin admin  749 Sep  1 17:21 files.log
-rw-rw-r--. 1 admin admin  891 Sep  1 17:21 http.log
-rw-rw-r--. 1 admin admin  254 Sep  1 17:21 packet_filter.log
-rw-rw-r--. 1 admin admin 6.3K Sep  1 17:21 ssl.log
-rw-rw-r--. 1 admin admin 2.0K Sep  1 17:21 x509.log
[admin@NIDS malwaretraffic]$ 
```

- **dns.log:** DNS activity
    
- **files.log:** File analysis results
    
- **http.log:** HTTP requests and replies
    
- **packet_filter.log:** List packet filters that were applied
    
- **ssl.log:** SSL/TLS handshake info
    
- **x509.log:** X.509 certificate info
    

Open the http.log using the **less** command as shown below

> You can open any of the log files. In this lab, we'll use the http.log

```
[admin@NIDS malwaretraffic]$ less -S http.log
```

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/aa981872_2022-09-01_12-37.png)

The **uid** field uniquely identifies each flow and can be used to track the same flow. The host field identifies the domain that was requested. To better visualize this, we can use the **zeek-cut** command and supply it with the field we want to view. This is shown below:

```
[admin@NIDS malwaretraffic]$ cat http.log | zeek-cut host
handsquestiona.com
```

> Can you identify the A record of the domain?

Let's use the **C3gPBV1o89iPlLo2Bi** uid to find other related events. This can be used to get more IOCs.

```
[admin@NIDS malwaretraffic]$ grep -i C3gPBV1o89iPlLo2Bi *.log
```

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/dddb20a8_2022-09-01_12-45.png)

From the above, we have IPs and file format IOCs that be used to further our analysis.

## **NETWORK TRAFFIC ANALYSIS USING WIRESHARK**

|System|PCAP Location|
|---|---|
|Kali|/Desktop/Malwaretraffic|

Wireshark is a free and open-source packet analyzer. It is used for network troubleshooting, analysis, software and communications protocol development, and education.

Malware distribution frequently occurs through web traffic, and we also see this channel used for data exfiltration and command and control activity. Wireshark’s default column is not ideal when investigating such malware-based infection traffic. However, Wireshark can be customized to provide a better view of the activity.

Lets open Wireshark and load our pcap file.

Now imagine you require the following columns in your Wireshark display:

- Date & time in UTC
    
- Source IP and source port
    
- Destination IP and destination port
    
- HTTP host
    
- HTTPS server
    
- Info
    

### **CHANGING TIME TO UTC**

To change the time display format, go to the **View** menu, maneuver to **Time Display Forma**t, and change the value from **Seconds Since Beginning of Capture** to **UTC Date and Time of Day**.Use the same menu path to change the resolution from **Automatic** to **Seconds**. The figure below shows the menu paths for these options.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/2464b7ad_wireshark_13-768x543.png)

### **HIDING COLUMNS**

To hide columns, you need to:

1. Right-click on any of the column headers to bring up the column header menu.
    
2. Left-click any of the listed columns to uncheck them.
    

The figure below shows the **No.**, **Protocol**, and **Length** columns are unchecked and hidden. In our PCAP, uncheck the Length and Info columns.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/39ea1b8a_wireshark_2-768x604.png)

_Image Credit: Unit42_

### **REMOVING COLUMNS**

We will be removing the **No.** column.

1. Right-click on the column headers you want to remove.
    
2. Select **Remove this Colum** from the column header menu.
    

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/8d9f6d8d_wireshark_3-768x434.png)

_Image Credit: Unit42_

### **ADDING COLUMNS**

We will be adding the **No.** column.

To add columns in Wireshark, use the Column Preferences menu.

1. Right-click on any of the column headers, then select **Column Preferences**
    
2. The Column Preferences menu lists all columns, viewed or hidden. Near the bottom left side of the Column Preferences menu are two buttons. One has a plus sign to add columns. The other has a minus sign to remove columns. Left-click on the plus sign. An entry titled **New Column** should appear at the bottom of the column list.
    
    ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/61069cf3_wireshark_6-768x376.png)
3. Double-click on the **New Column** and rename it as **No.** The column type for any new columns always shows **Number**: We will use this.
    
4. Our new column is now named **No.** with a column type of **Number**. Select the column and drag it to the first position.
    
5. After adding the **No.** column, click the “OK” button to apply the changes. The new column is automatically aligned to the right, so right-click on each column header to align them to  the left, so they match the other columns
    
    You should end up with something similar to this:
    
    ![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/9d908e8c_2022-09-02_12-45.png)

### **ADDING CUSTOM COLUMNS**

Wireshark allows us to add custom columns based on almost any value found in the frame details window.  
  
To quickly find domains used in HTTP traffic, use the Wireshark filter **http.request** and examine the frame details window. In the frame details window, expand the line titled **Hypertext Transfer Protocol**. Scroll down to the line starting with **Host:** to see the HTTP host name.

Click on this line to select it. Right-click on the line to bring up a menu, and select **Apply as Column.** This should create a new column (Host) with the HTTP hostname.

> If you can't see the column, scroll to the right and resize other adjacent columns.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/cf3c5a01_2022-09-02_13-14.png)

## **EXPORTING OBJECTS FROM HTTP TRAFFIC**

We can export these objects from the HTTP object list by using the menu path: **File –> Export Objects –> HTTP…** the screenshot below shows this menu path in Wireshark.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/8c3c35b8_word-image-1.png)

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/14ba0427_2022-09-02_13-23.png)

Once saved, you can do further analysis on the object to get additional IOCs.

## **NETWORK TRAFFIC ANALYSIS USING ARKIME**

While Wireshark is pretty handy tool to use, another solution would be to use Arkime, formerly known as Moloch. Arkime is an open source packet capture and search tool. It can be deployed across multiple clustered systems and has the capabilities to perform pcap retention, though limited to the available disk space.

To access Arkime, access the server **Arkime_Velo**, and open the Arkime webproxy. When prompted for a password, supply the credentials, username = **admin** and password = **password.**

### Arkime Pages

Arkime has various pages that you can explore, for now, will focus on the 3 primary ones, that are maybe useful to an analyst:

**Sessions**

This page displays a list of indexed sessions for the selected time period and search expression.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/2dcec7a5_ArkimeSessions.png)

Similar to Wireshark, you can use search expressions to search for specific keywords, IP address, etc. For example, to look for an IP address, you can use the search expression:

`ip == <ip-address>` where, IP is the field to search for a value, the double equals (==) is the operator to use (equals to) and the <ip-address> you can replace with the ip address you would like to search for.

> For more info on the various operators and expression syntax, visit Arkime's documentation page: https://arkime.com/learn

For example, we can search for the ip **101.90.90.254,** with the search expression: `ip == 101.90.90.254`.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/684d7c51_searching.png)

Another example, if we are interested in a protocol, we can use the **protocols** field, e.g., `protocols == http`.

To view a packet, click on the **+** plus icon:

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/9f7dd11a_results.png)

In the above example, we can then proceed to view details regarding this packet such as:

The request headers, response codes, request methods, etc.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/b79dd905_details1.png)

We can then view the body of the request/response, provided its not encrypted:

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/13120d18_details2.png)

We can even perform some operations/functions on the body, such as decoding any base64 strings, filtering in for only source or destination packets, etc.

**SPI View**

Session Profile Information (SPI) View page allows you to view unique values with session counts for each of the captured fields. It can be a good source to quickly identify the various source and destination address, and protocols in use.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/91078e30_SPI.png)

If you hover over a given entry, for example, under protocols, hover your mouse on SMB, and select the drop down icon:

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/98bfd22d_amb.png)

A set of option will appear that can enable you to filter in/out for a value, among other options:

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/2b922816_addtofilter.png)

If you select, **and smb**, take note that, the search box will automatically add the expression `protocols == smb`.

> Note, this applies to fields in the Session Page, SPI View Page and Connections Page (Discussed later)

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/084f0aaf_added.png)

Remember that, you can use the time filters to adjust the time-range you wish to work with.

**Connections**

Connections page will show case a network graph based of your search expression. If none, are provided, it wills till show all the network connections that exist within the allocated time-range.

![](https://cdn.cyberranges.com/public/user/63106faea85b73000733e954/fbae83d9_Connections.png)

This graph is useful to identify the flow of traffic between different hosts, amount of traffic (the thicker the connection line, the higher the packet count), etc.

This marks the end of this scenario.