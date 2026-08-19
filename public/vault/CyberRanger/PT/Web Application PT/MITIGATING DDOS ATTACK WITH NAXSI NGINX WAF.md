## **INTRODUCTION**

NAXSI stands for Nginx Anti XSS & SQL Injection. It is a third-party Nginx module available for many UNIX-like platforms. This module, by default, reads a small subset of simple (and readable) rules containing 99% of known patterns involved in website vulnerabilities. Unlike other WAFs that rely on signatures to detect and prevent web attacks such as SQLi, XSS, etc, NAXSI relies on unexpected characters contained in the HTTP GET and POST requests.

In this scenario, we are going to focus on detecting unusual HTTP traffic using NAXSI and displaying the logs of the attack being simulated by GoldenEye which is a Python script for simulating DoS attacks. The script is meant for testing purposes and you can modify it to suit your needs if you have advanced skills in Python.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with 3 VMs that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI and SSH service for web shell.

> NOTE: NAXSI and GoldenEye have been installed. All commands requiring Internet access have been disabled by default but the configurations are accessible. All the installation instructions are for personal reference.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|naxsi|192.168.125.130|rangeadmin|password_CR1|
|golden_eye|192.168.125.131|rangeadmin|password_CR1|
|elk|192.168.125.132|rangeadmin|password_CR1|

## **WHAT IS DENIAL-OF-SERVICE ATTACK**

Denial-of-Service (DoS), is an attack launched by a single attacker using his computer and network by flooding the victim’s server in order to shut down the target service. In most common cases, the attacker is simply sending partial requests to keep the connection open, over and over again until the server can not handle it any longer. If the server is overloaded with requests or connections, it is exhausted and can no longer accept any new connections.

A recent event impacting numerous organizations worldwide was the series of attacks orchestrated by Anonymous Sudan. Anonymous Sudan is a group of religiously and politically motivated hacktivists from Sudan who have been conducting religiously motivated Denial-of-Service attacks against several Western countries since January 2023. Anonymous Sudan attacks are characterized as Web DDoS attacks combined with alternating waves of UDP and SYN floods. Attacks originate from tens of thousands of unique source IP addresses with UDP traffic reaching up to 600Gbps and HTTPS request floods up to several million RPS. The group leverages public cloud server infrastructure to generate traffic and attack floods while leveraging free and open proxy infrastructures to hide and randomize the source of the attacks.

We are going to simulate an example of a DDoS attack using GoldenEye targeting an Nginx server that has NAXSI configured on it while capturing the logs on Wazuh.

### Installing NAXSI

To install NAXSI you need an Ubuntu server and perform the following commands:

```
apt update
apt upgrade
```

To install the required dependencies, run the following command:

```
apt install libpcre3-dev libssl-dev unzip build-essential daemon libxml2-dev libxslt1-dev libgd-dev libgeoip-dev
```

Since the Nginx-Naxsi package is not available by default on Ubuntu repositories, you have to download and compile both Nginx and NAXSI from the source.

To download the latest sources of Nginx, you can use the following to pull from the source using wget:

```
wget http://nginx.org/download/nginx-1.15.8.tar.gz
```

Unzip the source code:

```
tar xzf nginx-1.15.8.tar.gz
```

Download and unzip NAXSI:

```
wget https://github.com/nbs-system/naxsi/archive/master.zip
unzip master.zip
```

Run the following command to configure Nginx for NAXSI support:

```
cd nginx-1.15.8
```

```
./configure \
--conf-path=/etc/nginx/nginx.conf \
--add-module=../naxsi-master/naxsi_src/ \
--error-log-path=/var/log/nginx/error.log \
--http-client-body-temp-path=/var/lib/nginx/body \
--http-fastcgi-temp-path=/var/lib/nginx/fastcgi \
--http-log-path=/var/log/nginx/access.log \
--http-proxy-temp-path=/var/lib/nginx/proxy \
--lock-path=/var/lock/nginx.lock \
--pid-path=/var/run/nginx.pid \
--user=www-data \
--group=www-data \
--with-http_ssl_module \
--without-mail_pop3_module \
--without-mail_smtp_module \
--without-mail_imap_module \
--without-http_uwsgi_module \
--without-http_scgi_module \
--prefix=/usr
```

If you configure everything correctly, the output should appear as shown below:

```

...
creating objs/Makefile

Configuration summary
  + using system PCRE library
  + using system OpenSSL library
  + using system zlib library

  nginx path prefix: "/usr"
  nginx binary file: "/usr/sbin/nginx"
  nginx modules path: "/usr/modules"
  nginx configuration prefix: "/etc/nginx"
  nginx configuration file: "/etc/nginx/nginx.conf"
  nginx pid file: "/var/run/nginx.pid"
  nginx error log file: "/var/log/nginx/error.log"
  nginx http access log file: "/var/log/nginx/access.log"
  nginx http client request body temporary files: "/var/lib/nginx/body"
  nginx http proxy temporary files: "/var/lib/nginx/proxy"
  nginx http fastcgi temporary files: "/var/lib/nginx/fastcgi"
```

To complete the compilation, run the commands below to generate a makefile that can be used to compile Nginx:

```
make 
make install
```

Once the installation is complete, Create Nginx dynamic data libraries directories:

```
sudo mkdir -p /var/lib/nginx/{body,fastcgi}
```

## **CONFIGURING NGINX NAXSI**

After the installation is complete, you will need to configure the rules.

First copy the NAXSI core rules to the Nginx configuration directory. These are the base rules of a WAF:

```
sudo cp ~/naxsi-master/naxsi_config/naxsi_core.rules /etc/nginx/
```

Now that the rules are in place, you need to enable these rules to act on a per-location basis. You can also define different types of attacks that can be blocked by NAXSI.

```
sudo vim /etc/nginx/naxsi.rules
```

```

SecRulesEnabled;
DeniedUrl "/RequestDenied";

## Check Naxsi rules
CheckRule "$SQL >= 8" BLOCK;
CheckRule "$RFI >= 8" BLOCK;
CheckRule "$TRAVERSAL >= 4" BLOCK;
CheckRule "$EVADE >= 4" BLOCK;
CheckRule "$XSS >= 8" BLOCK;
```

The above rules can be manipulated according to your needs.

- _SecRulesEnabled enables the NAXSI rules in a specific web location. SecRulesEnabled directive disables this._
    
- _Note that you can set NAXSI in learning mode using the directive, LearningMode, which automatically generates whitelisting rules based on a website’s behavior. In this mode, NAXSI doesn’t block any attack._
    
- _The DeniedUrl defines where NAXSI will redirect blocked requests._
    
- _The CheckRule directive asks NAXSI to act on a specific request based on the score. The action can either be ALLOW, BLOCK, LOG,_ or _DROP. The score level ranges from 0 to 9 and is set by the specific rules_
    

Next, configure the NGINX server to include these rules such that it looks like the below without comments.

```
sudo vim /etc/nginx/nginx.conf
```

```
user www-data;
#user  nobody;
worker_processes  1;

#error_log  logs/error.log;
#error_log  logs/error.log  notice;
user www-data;
#user  nobody;
worker_processes  1;

#error_log  logs/error.log;
#error_log  logs/error.log  notice;
#error_log  logs/error.log  info;

#pid        logs/nginx.pid;

events {
    worker_connections  1024;
}


http {
    include       mime.types;
    include /etc/nginx/naxsi_core.rules;
    include /etc/nginx/conf.d/*.conf;
    include /etc/nginx/sites-enabled/*;
    default_type  application/octet-stream;
    access_log /var/log/nginx/access.log;
    error_log /var/log/nginx/error.log;
    #log_format  main  '$remote_addr - $remote_user [$time_local] "$request" '
    #                  '$status $body_bytes_sent "$http_referer" '
    #                  '"$http_user_agent" "$http_x_forwarded_for"';

    #access_log  logs/access.log  main;

    sendfile        on;
    #tcp_nopush     on;

    #keepalive_timeout  0;
    keepalive_timeout  65;

    #gzip  on;
    limit_conn_zone $binary_remote_addr zone=two:1m;
    server {
        listen       80;
        server_name  192.168.56.130;

        #charset koi8-r;

        #access_log  logs/host.access.log  main;

        location / {
            limit_conn two 10;
            include /etc/nginx/naxsi.rules;
            root   html;
            index  index.html index.htm;
        }

        #error_page  404              /404.html;

        # redirect server error pages to the static page /50x.html
        #
        error_page   500 502 503 504  /50x.html;
        location = /50x.html {
            root   html;
        }
    }
}
```

Save and verify that there are no syntactical errors:

```
sudo nginx -t
```

### Create the Nginx Startup Service

Since Nginx was installed from the source, you need to create its startup script. To create the Nginx systemd unit file, run the commands as illustrated below:

```
sudo vim /lib/systemd/system/nginx.service
```

```
[Unit]
Description=A high performance web server and a reverse proxy server
Documentation=man:nginx(8)
After=syslog.target network.target remote-fs.target nss-lookup.target

[Service]
Type=forking
PIDFile=/run/nginx.pid
ExecStartPre=/usr/sbin/nginx -t
ExecStart=/usr/sbin/nginx
ExecReload=/usr/sbin/nginx -s reload
ExecStop=/bin/kill -s QUIT $MAINPID
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

Reload and start Nginx

```
sudo systemctl daemon-reload
sudo systemctl start nginx
```

### Simulating DDoS Attacks With GoldenEye

> NOTE: GoldenEye has been installed, the VMs don't have Internet by design.

To install GoldenEye, log in to the golden_eye server and run the following commands to clone the GoldenEye repo:

```
git clone https://github.com/jseidl/GoldenEye.git
```

Navigate to the folder and give permissions as illustrated below:

```
cd GoldenEye
chmod +x goldeneye.py
```

GoldenEye requires Python to run. In my case, I am using python3. Begin the installation by running:

```
python3 goldeneye.py
```

### Simulating DDoS Attacks

We are going to use GoldenEye to simulate DDoS attacks.

Navigate to the GoldenEye location directory:

```
cd /home/rangeadmin/GoldenEye
```

Run the following command to simulate the DDoS attack against the Nginx Server behind the NAXSI WAF:

```
python3 goldeneye.py http://192.168.125.130 -w 100 -d
```

For the above target, we set:

- 100 workers
    
- Randomly generated user-agents (default)
    
- 500 sockets (default)
    
- ‘get’ HTTP method (default)
    
- Use debug
    

If NAXSI is not configured correctly, you will see errors such as `Connection timed out` implying that our call request is not getting answered, which might be because the targets are down. However, with NAXSI Installed, you should see these requests being blocked and receiving alerts instead of the culprits doing it.

To tail the alerts from the NAXSI server, use the following command:

```
tail -f /var/log/nginx/error.log
```

## **MONITORING THE LOGS FROM WAZUH**

Since our Nginx server running behind a NAXSI WAF is being monitored using Wazuh Agent, log in to ELK and navigate to Wazuh to view the Security Events.

The logs can be monitored on the Wazuh instance as shown below:

![](https://cdn.cyberranges.com/public/user/64ccc3f0bea936001beec193/961063df_wazuh.PNG)