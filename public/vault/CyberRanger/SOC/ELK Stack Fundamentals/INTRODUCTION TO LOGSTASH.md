## **WHAT IS LOGSTASH?**

**Logstash** is the “L” in the ELK Stack — the world’s most popular log analysis platform and is responsible for aggregating data from different sources, processing it, and sending it down the pipeline, usually to be directly indexed in Elasticsearch.

Logstash is a free and open server-side data processing pipeline that ingests data from a multitude of sources, transforms it, and then sends it to your favorite "stash."

Data is often scattered or siloed across many systems in many formats. Logstash supports **a variety of inputs** that pull in events from a multitude of common sources, all at the same time. Easily ingest from your logs, metrics, web applications, data stores, and various AWS services, all in continuous, streaming fashion.

As data travels from source to store, Logstash filters parse each event, identify named fields to build structure, and transform them to converge on a common format for more powerful analysis and business value.

Logstash dynamically transforms and prepares your data regardless of format or complexity:

- NODerive structure from unstructured data with grok
    
- Decipher geo coordinates from IP addresses
    
- Anonymize PII data, exclude sensitive fields completely
    
- Ease overall processing, independent of the data source, format, or schema.
    

## **INSTALLATION AND CONFIGURATION OF LOGSTASH**

## **INSTALLATION OF LOGSTASH**

To install Logstash, we do so by running the following command:

```
sudo apt-get install logstash
```

### Note:

### Logstash is already installed for you, you can now start from the next step.

## **START AND ENABLE LOGSTASH**

To enable Logstash service to run on boot, use the following command:

```
sudo systemctl enable logstash
```

To start Logstash service, run the following command:

```
sudo systemctl start logstash
```

To check the status of your logstash run the following command:

```
sudo systemctl status logstash
```

The output should show that logstash is active or running as shown below:

## **CONFIGURATION OF LOGSTASH**

Logstash has a simple configuration DSL that enables you to specify the inputs, outputs, and filters described above, along with their specific options. Order matters, specifically around filters and outputs, as the configuration is basically converted into code and then executed.

So you can have a configuration file for each of the functions or integrations that you would like Logstash to perform. Each of those files will contain the necessary inputs, filters, and outputs to perform that function.

Create a configuration file named,`02-beats-input.conf`. It is where you will set up your Filebeat input using the below command:

```
sudo nano /etc/logstash/conf.d/02-beats-input.conf
```

Now, insert the following `input` configuration. It will specify `beats` input that will listen on TCP-port `5044`:

```
/etc/logstash/conf.d/02-beats-input.conf
input {
  beats {
    port => 5044
  }
}
```

Then, create a configuration file known as `30-elasticsearch-output.conf`:

```
sudo nano /etc/logstash/conf.d/30-elasticsearch-output.conf
```

Next, insert the following `output` configuration. The output will configure Logstash to store the Beats data in Elasticsearch. It is running at the  `localhost:9200`. The Beat used here is Filebeat:

```
/etc/logstash/conf.d/30-elasticsearch-output.conf
output {
  if [@metadata][pipeline] {
    elasticsearch {
    hosts => ["localhost:9200"]
    manage_template => false
    index => "%{[@metadata][beat]}-%{[@metadata][version]}-%{+YYYY.MM.dd}"
    pipeline => "%{[@metadata][pipeline]}"
    }
  } else {
    elasticsearch {
    hosts => ["localhost:9200"]
    manage_template => false
    index => "%{[@metadata][beat]}-%{[@metadata][version]}-%{+YYYY.MM.dd}"
    }
  }
}
```

You will test your Logstash configuration with the below command:

```
sudo -u logstash /usr/share/logstash/bin/logstash --path.settings /etc/logstash -t
```

If you have no syntax errors then your output will display `Config Validation Result: OK. Exiting Logstash` after a few seconds as shown in the figure below

If the configuration test is successful then you can now start and enable Logstash. It will enable to put the configuration changes to the effect:

```
sudo systemctl start logstash
sudo systemctl enable logstash
```

Now your Logstash is running correctly and configuration is fully complete.