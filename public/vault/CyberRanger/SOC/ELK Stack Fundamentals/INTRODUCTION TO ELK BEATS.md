## **WHAT ARE ELK BEATS?**

**Beats** are lightweight, single-purpose data shippers. There are several distinct Beats, each focused on specific types of data, including log files, metrics, network packets, Windows events, audit data, uptime monitoring data, and cloud data.

There are many Beats out there, as they are often created for specific use cases by the Elasticsearch community, but the ones **offered and maintained by Elastic** are

- Metricbeat
    
- Winlogonbeat
    
- Filebeat
    
- Packetbeat
    
- Auditbeat
    
- Heartbeat.
    

## **FILEBEAT**

**Filebeat**, is used for collecting and shipping log files, and is the most commonly used beat. One of the facts that make Filebeat, so efficient is the way it handles _backpressure—_so if Logstash is busy, Filebeat slows down it’s read rate and picks up the beat once the slowdown is over.  
  
Filebeat can be installed on almost any operating system, including as a Docker container, and also comes with internal modules for specific platforms such as Apache, MySQL, Docker, MariaDB, Percona, Kafka and more. There are default configurations and Kibana objects for these platforms.  
  
As of version 7.0.0, Filebeat has added support for ingesting the following kinds of structured logs: audit logs, server logs, slow logs, and deprecation logs. There is also a custom unpacking option for the log hints config.

## **HOW DOES FILEBEAT WORK?**

When you start Filebeat, it starts one or more inputs that look in the locations you’ve specified for log data. For each log that Filebeat locates, Filebeat starts a harvester. Each harvester reads a single log for new content and sends the new log data to libbeat, which aggregates the events and sends the aggregated data to the output that you’ve configured for Filebeat.

## **PACKETBEAT**

Packetbeat is a real-time network packet analyzer that you can use with Elasticsearch to provide an _application monitoring and performance analytics system_. Packetbeat completes the Beats platform by providing visibility between the servers of your network.

Packetbeat works by capturing the network traffic between your application servers, decoding the application layer protocols (HTTP, MySQL, Redis, and so on), correlating the requests with the responses, and recording the interesting fields for each transaction.

Packetbeat can help you easily notice issues with your back-end application, such as bugs or performance problems, and it makes troubleshooting them - and therefore fixing them - much faster.

Packetbeat supports the following protocols:

- ICMP (v4 and v6)
    
- DHCP (v4)
    
- DNS
    
- HTTP
    
- AMQP 0.9.1
    
- Cassandra
    
- Mysql
    
- PostgreSQLAudit
    
- Redis
    
- Thrift-RPC
    
- MongoDB
    
- Memcache
    
- NFS
    
- TLS
    
- SIP/SDP (beta)
    

## **METRICBEAT**

Metricbeat is a lightweight shipper that you can install on your servers to periodically collect metrics from the operating system and from services running on the server. Metricbeat takes the metrics and statistics that it collects and ships them to the output that you specify, such as Elasticsearch or Logstash.

## **HEARTBEAT**

Heartbeat is a lightweight daemon that you install on a remote server to periodically check the status of your services and determine whether they are available. Unlike Metricbeat, which only tells you if your servers are up or down, Heartbeat tells you whether your services are reachable.

Heartbeat is useful when you need to verify that you’re meeting your service level agreements for service uptime. It’s also useful for other scenarios, such as security use cases, when you need to verify that no one from the outside can access services on your private enterprise server.

## **AUDITBEAT**

Auditbeat is a lightweight shipper that you can install on your servers to audit the activities of users and processes on your systems. For example, you can use Auditbeat to collect and centralize audit events from the Linux Audit Framework. You can also use Auditbeat to detect changes to critical files, like binaries and configuration files, and identify potential security policy violations.

## **WINLOGBEAT**

Winlogbeat ships Windows event logs to Elasticsearch or Logstash. You can install it as a Windows service.

Winlogbeat reads from one or more event logs using Windows APIs, filters the events based on user-configured criteria, then sends the event data to the configured outputs (Elasticsearch or Logstash). Winlogbeat watches the event logs so that new event data is sent in a timely manner. The read position for each event log is persisted to disk to allow Winlogbeat to resume after restarts.

Winlogbeat can capture events such as: application events, hardware events, security events, system events.

## **FUNCTIONBEAT**

Functionbeat is an Elastic Beat that you deploy as a function in your serverless environment to collect data from cloud services and ship it to the Elastic Stack.

You can deploy Functionbeat on your serverless environment to collect logs and metrics generated by cloud services and stream the data to the Elastic Stack for centralized analytics.

## **INSTALLATION AND CONFIGURATION OF** **FILEBEAT ON UBUNTU**

> Note, filebeat is already installed for you and the ELK Server is configured for you.

Install Filebeat by running the following command:

```
curl -L -O https://artifacts.elastic.co/downloads/beats/filebeat/filebeat-oss-7.15.1-amd64.deb

sudo dpkg -i filebeat-oss-7.15.1-amd64.deb
```

## **CONFIGURE FILEBEAT**

The Filebeat supports numerous outputs. Still, you usually only send events directly to Elasticsearch or to Logstash for processing. You will use Logstash to perform additional processing on data collected by Filebeat. It will not need to send any data directly to Elasticsearch, so you will disable that output. For this, find the `output.elasticsearch` section. Then, comment out the below lines, preceding them with a `#`:

To configure this, edit the **filebeat.yml** configuration file by using the following command:

```
sudo nano /etc/filebeat/filebeat.yml
```

Comment out the elasticsearch section and then uncomment the logstash section as shown in the figure below:

![](https://cdn.cyberranges.com/public/user/622f0b117733a3000704265a/c2b9bbf2_logsth.png)

This will direct all the logs to logstash

After that, you need to stop filebeat and test the output.

```
systemctl stop filebeat
filebeat -e test output
```

Your output should be as shown below:

![](https://cdn.cyberranges.com/public/user/622f0b117733a3000704265a/7395e2bc_talkok.jpg)

Then test config for any errors by running:

```
filebeat -e test config
```

If all is well, you should get, `Config OK` from the output.

## **ENABLE SYSTEM MODULE**

There are several built in filebeat modules you can use.

Next, enable the **Filebeat system** module, which will examine local system logs by running the following command:

```
sudo filebeat modules list
sudo filebeat modules enable system
```

You can further modify the system module to read only authentication logs. See **var.paths**

> NOte: You can choose to monitor the system logs as well.

```
vim /etc/filebeat/modules.d/system.yml
```

Edit as shown below:

![](https://cdn.cyberranges.com/public/user/622f0b117733a3000704265a/b87738bd_authlogs.jpg)

### Load the index template in Elasticsearch

To load the index template into Elasticsearch, there should be connection to Elasticsearch.

#### Verify connection to Elasticsearch

```
telnet 192.168.125.100 9200
```

![](https://cdn.cyberranges.com/public/user/622f0b117733a3000704265a/090e7938_telnet.png)

#### Load the Index Template

> Note: The username and password on the command are your elastic super user credentials and could be different for you.

```
 filebeat setup --index-management -E output.logstash.enabled=false -E 'output.elasticsearch.hosts=["https://192.168.125.100:9200"]' -E 'output.elasticsearch.username=elastic' -E 'output.elasticsearch.password=D5CnKWgIdqwIRlO9n79l' -E 'output.elasticsearch.ssl.certificate_authorities=["/root/http_ca.pem"]'
```

You see the output:

![](https://cdn.cyberranges.com/public/user/622f0b117733a3000704265a/35dc33af_Screenshotfrom2022-05-1810-00-49.png)

### **Start and Enable Filebeat**

Start and enable the Filebeat service:

```
sudo systemctl start filebeat
```

```
sudo systemctl enable filebeat
```

### **Verify Elasticsearch Reception of Data**

If the Elastic Stack set-up is correct. The Filebeat will begin shipping your authorization logs to Logstash. It will then load that data into the Elasticsearch.

Then, to verify that Elasticsearch is indeed receiving this data, you will have to query the Filebeat index with the following command:

> Note: The username and password on the command are your elastic super user credentials and could be different for you.

```
curl -k -XGET https://192.168.125.100:9200/_cat/indices?v -u elastic:D5CnKWgIdqwIRlO9n79l
```

Your output should be as shown below:

![](https://cdn.cyberranges.com/public/user/622f0b117733a3000704265a/50eb06b4_finally.png)

As you can see, our index health status is **yellow**. This means that all data is available, but some replicas are not yet allocated, this is because it is a single node deployment.

Lets now check our filebeat index,

Run the following command:

```
curl -k -X GET https://192.168.125.100:9200/filebeat-7.17.3/_search?pretty -u elastic:D5CnKWgIdqwIRlO9n79l
```

Output is a shown below

![](https://cdn.cyberranges.com/public/user/622f0b117733a3000704265a/5bcacbea_alias.png)

Now you have your filebeat up and running.

You can now load your ELK on the browser and create an index as you wish.