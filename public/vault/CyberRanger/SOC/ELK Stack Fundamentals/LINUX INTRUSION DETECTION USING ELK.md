## **INTRODUCTION**

Network security is important for system administration in companies considering the type of cyber threats that are faced by business networks. Network security is always vital to integrate into any security strategy. However, big or small your business is, You have to make sure your network is well monitored and secured to stop data thievery and privacy spoofing. The collection and processing of logs are vital techniques to get updated on activities happening on your network. Since it's usually difficult to monitor, filter and visualize logs using text editors and terminal text editors, one widely known tool is the ELK Stack. The ELK stack is composed of:

- Kibana, which is the dashboard where the user interacts with the data
    
- Elastic search, an indexing unit that acts as a pipeline between Logstash and kibana
    
- Logstash, which takes logs as input and depending on the configuration sends it to kibana.
    

Through this scenario, You will learn how logs are collected on Linux in a centralized way and how to filter and visualize the logs with kibana.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with an Elastic stack Web service that can be used to access the ELK dashboard.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|ELKServer|192.168.125.11|N/A|N/A|
|||||

For VPN access steps, see the Rules section.

## **HOW TO COLLECT LOGS ON LINUX**

For a system administrator or any Linux user, it is important to check the logs for important information about the system. Additionally, real-time monitoring and the ease of search give a user the ability to easily monitor log events as they occur for immediate insight and reliable resolution. Here are some of the reasons why one should monitor logs:

- Real-Time visual feedback about your logs
    
- One is able to aggregate information and visualize it using pie charts and heat maps.
    
- Ability to quickly filter for specific strings and expressions
    

### ELK architecture for an efficient logging system

1. rsyslog: An extension of the Syslog server, rsyslog will forward logs to Logstash as defined in the RFC 5424 format.
    
2. Logstash: A component of the ELK stack. Logstash processes logs from the Syslog format to JSON format, since ElasticSearch only takes JSON as an input.
    
3. ElasticSearch: A search engine that stores logs in a dedicated log index (logstash-*) and then automatically indexes the logs and avail them for analysis.
    
4. Kibana: An exploration and visualization platform that hosts the final dashboard. It provides an easy way to navigate and visualize the Logs.
    

The image below simplifies the whole architecture for a logging system for a Linux host and the function of every component.

![](https://cdn.cyberranges.com/public/user/63071866a85b730007338447/91630b83_linux-logging-2.png)

### Process of gathering Logs

Rsyslog is the default program for logging in Debian and Red Hat distributions. It is an improvement of the original Syslog protocol, offering more features such as rich filtering capabilities, a flexible configuration and content-based filtering.

The Rsyslog daemon is used to gather log messages from servers and running programs, then ship those logs to local log files, remote hosts or devices.

For each incoming message, Rsyslog interpolates the log properties into a JSON format and then forwards it to Logstash.

Logstash, as described above, is an open-source, server-side data processing pipeline. It provides the capability to collect data from a variety of sources, processes it on the fly, and ship it to the desired destination. In the ELK stack, Logstash acts as a data pipeline from Rsyslog daemon, to the ELK visualization and searching dashboard.

With its powerful log processing capabilities, and over 200 pre-built open-source plugins, Logstash helps the user to easily index data and thus detect intrusions easily.

## INTRUSION DETECTION THROUGH LOG VISUALIZATION

Kibana is the open user interface that allows users to visualize Elasticsearch data and navigate through logs. It gives you the ability to track queries and understand the way your system handles authentication, authorization and generally the flow of data through programs.

In this section, I will illustrate how to view program-specific logs, for the benefit of detecting intrusions. Let's attempt to view ssh logs through the visualization dashboard.

Using the link on the server tab, open the ELK application. The first window will be as shown below:

![](https://cdn.cyberranges.com/public/user/63071866a85b730007338447/fd0d8dee_first-elk-dash.png)

Navigate the left pane to kibana ⇾ **“Discover”** tab in order to build your panel.

![](https://cdn.cyberranges.com/public/user/63071866a85b730007338447/a1968513_navigate-kibana.png)

When viewing the Discover tab, your “Logstash-*” is automatically selected.

From there, in the filter bar, use the following filter **“predecoder.program_name : sshd”** as shown below. Other filters that can be used to view program-specific logs are program_name and data.program_name.

Note: Change the time range to relative ⇾ 1 week ago.

![](https://cdn.cyberranges.com/public/user/63071866a85b730007338447/f25c483e_sshd.png)

As shown in the screenshot above, one is able to visualize every log related to the SSHD service on their Linux machine. Using the same process but with different a filter, you can easily track illegal access attempts or wrong logins for your machine.

To check for users added to the system, use the filter “**predecoder.program_name: useradd**”

![](https://cdn.cyberranges.com/public/user/63071866a85b730007338447/26ce402d_useradd.png)

As shown above, Logs containing events of added users are clearly visualized.

## CONCLUSION

The ELASTIC STACK provides an efficient enterprise-ready platform that offers a lot of features that are beneficial to intrusion detection. When combined with the capabilities of the Rsyslog daemon, a user is able to monitor different systems systematically. To grasp more filters that are beneficial to intrusion detection, engage the filters that are listed on the left pane.