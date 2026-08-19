## **WHAT IS ELASTICSEARCH?**

Elasticsearch is a distributed, open-source search and analytics engine built on Apache Lucene and developed in Java. It started as a scalable version of the Lucene open-source search framework, then added the ability to horizontally scale Lucene indices. Elasticsearch allows you to store, search, and analyze huge volumes of data quickly and in near real-time and give back answers in milliseconds.

It’s able to achieve fast search responses because instead of searching the text directly, it searches an index. It uses a structure based on documents instead of tables and schemas, and comes with extensive REST APIs for storing and searching the data. At its core, you can think of Elasticsearch as a server that can process JSON requests and give you back JSON data.

## **HOW DOES ELASTICSEARCH WORK?**

Elasticsearch takes in unstructured data from different locations, stores and indexes it according to user-specified mapping (which can also be derived automatically from data), and makes it searchable.

Its distributed architecture makes it possible to search and analyze huge volumes of data in near real time. It allows you to start with one machine and scale to hundreds.

## **COMMONLY USED TERMS**

|Term|Usage|
|---|---|
|**Cluster**|A cluster is a collection of nodes which together holds data and provides joined indexing and search capabilities.|
|**Node**|A node is an Elasticsearch Instance. It is created when an Elasticsearch instance begins.|
|**Index**|An index is a collection of documents which has similar characteristics. e.g., customer data, product catalog. It is very useful while performing indexing, search, update, and delete operations. It allows you to define as many indexes in one single cluster.|
|**Document**|It is the basic unit of information which can be indexed. It is expressed in JSON (key: value) pair. ‘{“user”: “nullcon”}’. Every single Document is associated with a type and a unique id.|
|**Shard**|Every index can be split into several shards to be able to distribute data. The shard is the atomic part of an index, which can be distributed over the cluster if you want to add more nodes.|

## **INSTALLATION AND CONFIGURATION OF ELASTICSEARCH**

### Note: For this scenario, Elasticsearch is already installed for you on the Ubuntu server, the following commands are just to show you how you go about the installation. This means we will start from the configuration of Elasticsearch bit.

We will begin by setting our host-name. To do so, run the following command:

```
hostnamectl set-hostname elk.cyberrange-demo.com
```

![](https://cdn.cyberranges.com/public/user/623047b97733a3000714bf3e/e21ace1b_hostname.png)

Update DNS records locally on hosts file by running the following command:

```
echo "192.168.125.100 elk.cyberrange-demo.com elk" >> /etc/hosts
```

Note: This is basically telling the domain name to resolve to that particular IP.

The next thing we are going to do is installing the Elastic Stack 8.x Repositories

To do so, we begin by installing Elastic stack 8.x repository signing key by running the following command:

```
wget -qO - https://artifacts.elastic.co/GPG-KEY-elasticsearch | sudo apt-key add -
```

Then we can go ahead and install the Elastic Stack repository by running the following command:

This adds the Elastic source list to the `sources.list.d` directory. It is where APT will search for the new sources

```
echo "deb https://artifacts.elastic.co/packages/8.x/apt stable main" > /etc/apt/sources.list.d/elastic-8.x.list
```

The next step is to run the system updates by running the following command:

```
sudo apt update                                                                                                                                                                                                                                                                      
```

Now that we have our hostname, we have the Elastic Stack Repository installed, let's dive into how we install elastic search

## **INSTALLING ELASTICSEARCH**

To install elastic search, run the following command:

```
apt install elasticsearch -y
```

During the installation, the Security features will be enabled by default;

- Authentication and authorization are enabled.
    
- TLS for the transport and HTTP layers is enabled and configured.
    
- Elastic superuser account (elastic) and its password is created. (Take note of the password as we will use it later)
    

## **CONFIGURING ELASTICSEARCH**

To configure Elasticsearch, you edit the following file `/etc/elasticsearch/elasticsearch.yml`  
  
To edit it, run the following command:

```
sudo nano /etc/elasticsearch/elasticsearch.yml
```

Here you are able to see all the security configurations.

Move to the Network section and comment out the following lines as shown in the figure below. For the IP you can choose to change it to your IP address, in this case 192.168.125.100 or set it to localhost.

For the port, leave it at 9200

## **ADJUST ELASTICSEARCH JVM SETTINGS**

By default, **JVM heap size** is set at 1GB. The recommended setting should not be more than half the size of your total memory. Open /etc/elasticsearch/jvm.options for editing by running the following command

```
sudo nano /etc/elasticsearch/jvm.options
```

Find the lines starting with `-Xms` and `-Xmx`. In the example below, the maximum (`-Xmx`) and minimum (`-Xms`) size is set to 512MB as shown in the figure below:

Note: avoid any white spaces

![](https://cdn.cyberranges.com/public/user/623047b97733a3000714bf3e/1a8e0967_JVM.png)

##   
  
**RUNNING ELASTICSEARCH**

To start Elasticsearch service, we run the following command:  
  

```
sudo systemctl start elasticsearch.service
```

To enable Elasticsearch to start on boot, run the following command:

```
sudo systemctl enable elasticsearch.service
```

To check whether Elasticsearch is running, use the following command:

```
sudo systemctl status elasticsearch.service
```

The output should be as shown in the figure below:

![](https://cdn.cyberranges.com/public/user/623047b97733a3000714bf3e/dd222e6b_status.png)

## **TEST ELASTICSEARCH**

To test whether Elasticsearch works, we use the curl command, replace the IP accordingly

```
curl https://192.168.125.100:9200 --cacert /etc/elasticsearch/certs/http_ca.crt -u elastic
```

When prompted for the password, enter the password generated for the superuser account when you ran the Elasticsearch installation command.

If you get the following results, then that means that Elasticsearch is up and running.

![](https://cdn.cyberranges.com/public/user/623047b97733a3000714bf3e/80ad0dcb_running.png)

## **CONCLUSION**

In this scenario we have been able to learn about Elasticsearch, what it is, how we can install it and finally how to run and test if it works.