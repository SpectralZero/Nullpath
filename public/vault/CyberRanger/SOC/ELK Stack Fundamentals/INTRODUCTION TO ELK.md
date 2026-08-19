## **WHAT IS ELK STACK?**

The **ELK Stack** is a collection of three open-source products — Elasticsearch, Logstash, and Kibana. ELK stack provides centralized logging in order to identify problems with servers or applications. It allows you to search all the logs in a single place. It also helps to find issues in multiple servers by connecting logs during a specific time frame.

Later in 2015, Elastic added another open source technology called Beats.

## **ELK STACK COMPONENTS**

1. Beats
    
2. Logstash
    
3. Elasticsearch
    
4. KIbana
    

## **ELK STACK COMPONENTS EXPLAINED**

- **Elasticsearch** is a distributed, free and open search and analytics engine for all types of data, including textual, numerical, geospatial, structured, and unstructured. Commonly known for its simple REST APIs, distributed nature, speed, and scalability, Elasticsearch is the central component of the Elastic Stack, a set of free and open tools for data ingestion, enrichment, storage, analysis, and visualization. It also provides the storage and analytics engine for all the logs collected.
    
    **How does Elasticsearch work?**
    
    Raw data flows into Elasticsearch from a variety of sources, including logs, system metrics, and web applications. _Data ingestion_ is the process by which this raw data is parsed, normalized, and enriched before it is _indexed_ in Elasticsearch. Once indexed in Elasticsearch, users can run complex queries against their data and use aggregations to retrieve complex summaries of their data.
    
- **Logstash**, one of the core products of the Elastic Stack, is used to aggregate and process data and send it to Elasticsearch. Logstash is an open source, server-side data processing pipeline that enables you to ingest data from multiple sources simultaneously and enrich and transform it before it is indexed into Elasticsearch.
    
- **Kibana** is a data visualization and management tool for Elasticsearch that provides real-time histograms, line graphs, pie charts, and maps. Kibana also includes advanced applications such as Canvas, which allows users to create custom dynamic infographics based on their data, and Elastic Maps for visualizing geospatial data.
    
- **Beats** are lightweight, single-purpose data shippers. There are several distinct Beats, each focused on specific types of data, including log files, metrics, network packets, Windows events, audit data, uptime monitoring data, and cloud data.Beats can reside on servers or be deployed as functions. Each Beat has a simple task: gather data and ship it to Elasticsearch.
    

The figure below gives you a diagrammatic explanation of how the ELK stack works:

![](https://cdn.cyberranges.com/public/user/622ef2337733a3000703c1c2/30c3f8e3_elks1.png)

1. What happens is that beats are used to collect logs from the various hosts and are also used to ship the logs to the logstash.
    
2. Logstash in return acts as a server-side data processing pipeline that dynamically ingests data, transforms it, and ships it to the elasticsearch.
    
3. Elasticsearch acts as the storage and analytic engine of all the logs that have been collected.
    
4. Finally, kibana is responsible for visualization of the data collected in a more user-friendly manner.