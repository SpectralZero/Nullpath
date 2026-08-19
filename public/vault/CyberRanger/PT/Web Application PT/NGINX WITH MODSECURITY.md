## **INTRODUCTION**

**Nginx** is a high performance open source web server software that powers 400 million websites. It is a much more flexible and lightweight program than Apache HTTP Server.

In this scenario, you are going to learn how to install and configure **Nginx** with support of **Modsecurity** to secure the web server from any form of web attacks to web applications.

> **Note:** _The VM doesn't have internet access. All packages, builds, tools, necessary files and other dependencies have been pre-installed on the VM. You will only compile and configure the source files available on the server under the_ /tmp/*** directory and as such, commands that require internet access are only used for demo purposes.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with a CentOS VM that can be used for receiving ssh connections.

Browser based access is provided via the web service for GUI and ssh service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|CentOS|192.168.125.254|admin|password|

For VPN access steps, see the Rules section.

## **CONFIGURE LIBMODSECURITY WITH NGINX ON CENTOS 8**

In this step, we are going to configure LibModsecurity with Nginx on our server (Cent0S 8)

> **Note:** All commands are being executed as a root user or sudoers user

### Install Required Build Tools And Dependencies

Both Nginx and LibModsecurity are going to be compiled from the source, and thus a number of build tools and dependencies are required.

> **Note:** The following command is for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design. Links package is already installed.

Run the following commands to install the required dependencies:

```
dnf install gcc-c++ flex bison yajl curl-devel curl zlib-devel pcre-devel autoconf automake git curl make libxml2-devel pkgconfig libtool httpd-devel redhat-rpm-config git wget openssl openssl-devel vim
dnf --enablerepo=PowerTools install doxygen yajl-devel
```

Next, install the GeoIP libraries using the commands below:

```
dnf install https://dl.fedoraproject.org/pub/epel/epel-release-latest-8.noarch.rpm
dnf install https://rpms.remirepo.net/enterprise/remi-release-8.rpm
dnf --enablerepo=remi install GeoIP-devel
```

### Download Libmodsecurity Source Code

You can download the LibModsecurity source code to any location on your server. But for uniformity, we can create a directory in **_/tmp/_**

> **Note:** The following command is for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design. Links package is already installed.

Run the command below to create a temporary directory where you are going to store archived files.

```
mkdir /tmp/modsec
```

then

```
cd /tmp/modsec
```

### Clone The Latest Libmodsecurity From The GitHub Repository

> **Note:** The following command is for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design. Links package is already installed.

```
git clone --depth 1 -b v3/master --single-branch https://github.com/SpiderLabs/ModSecurity
```

Compile and Install LibModSecurity

Navigate to the LibModsecurity source directory, configure, compile and install it

```
cd ModSecurity
```

Download libInjection code which is available as part of ModSecurity source code in a format of a git-submodule

```
git submodule init
git submodule update
```

From here, you can simply run the scripts:

```
cd /home/admin
sudo su
cp -R /tmp .
cd tmp/modsec/ModSecurity
./build.sh
./configure
```

> **Note:** While installing the tools and dependencies on a personal vm, the "**fatal: No names found, cannot describe anything"** can be safely ignored.

You can now compile and install LibModSecurity using the commands below:

```
make
make install
```

### Install Nginx With Libmodsecurity Support

To set up Nginx with LibModsecurity, you need to compile Nginx with support for LibModsecurity.

Therefore, download the ModSecurity-nginx connector, which provides a communication channel between Nginx and LibModsecurity by cloning its git repository.

> **Note:** This VM does not have internet, anything that we are downloading from the internet has been installed and as such, these commands are for demo purposes.

```
cd /home/admin/tmp/modsec
git clone https://github.com/SpiderLabs/ModSecurity-nginx.git
```

Next, download the latest stable version of Nginx from Nginx downloads. The latest version at the time of writing is version nginx-1.17.6.tar.gz.

```
wget http://nginx.org/download/nginx-1.17.6.tar.gz
```

Extract the archive.

```
tar xvzf nginx-1.17.6.tar.gz
```

Create a non-privileged Nginx system user and group.

```
useradd -r -M -s /sbin/nologin -d /usr/local/nginx nginx
```

Navigate to the Nginx source directory and configure it.

```
cd nginx-1.17.6
./configure --user=nginx --group=nginx --with-pcre-jit --with-debug --with-http_ssl_module --with-http_realip_module --add-module=/tmp/modsec/ModSecurity-nginx
```

Compile and install Nginx.

```
make
make install
```

## **CONFIGURE NGINX WITH MODSECURITY**

To begin with, copy the sample ModSecurity configuration file on the source directory to the Nginx configuration directory.

```
cp /home/admin/tmp/modsec/ModSecurity/modsecurity.conf-recommended /usr/local/nginx/conf/modsecurity.conf
```

Copy the `unicode.mapping` file from ModSecurity source directory to the Nginx configuration directory.

```
cp /home/admin/tmp/modsec/ModSecurity/unicode.mapping /usr/local/nginx/conf/
```

Next, edit the Nginx configuration file and make the changes as shown below.

> **Note:** It is essential to backup any configuration files before making any changes.

Therefore, we are going to back up our configuration file before proceeding.

```
cp /usr/local/nginx/conf/nginx.conf /usr/local/nginx/conf/nginx.conf.bak
```

Next, open the configuration file using your favorite editor. Ensure that your configuration looks exactly like below.

```
sudo vi /usr/local/nginx/conf/nginx.conf
```

```
user nginx;

worker_processes 1;

pid /run/nginx.pid;


events {

    worker_connections 1024;

}


http {

    include mime.types;

    default_type application/octet-stream;

    sendfile on;

    keepalive_timeout 65;

    server {

        listen 80;

        server_name nginx.kifarunix-demo.com;

        modsecurity on;

        modsecurity_rules_file /usr/local/nginx/conf/modsecurity.conf;

        access_log /var/log/nginx/access_kifarunix-demo.log;

        error_log /var/log/nginx/error_kifarunix-demo.log;

       location / {

           root html;

           index index.html index.htm;

       }

       error_page 500 502 503 504 /50x.html;

       location = /50x.html {

            root html;

       }

    }

}

```

Note the lines below;

```
modsecurity on;
modsecurity_rules_file /usr/local/nginx/conf/modsecurity.conf;
```

This will turn on Modsecurity and will specify the location of the Modsecurity rules.

> **Note:** ModSecurity 3 can be turned on per directory basis

Create Nginx log directory.

```
mkdir /var/log/nginx
```

### Create Nginx Systemd Service

For you to be able to run Nginx as a service, create a systemd service as per below;

Using your favorite text editor, open and edit the **nginx.service** file as per below;

```
vim /etc/systemd/system/nginx.service
```

Edit the file as indicated below:

```
[Unit]

Description=The nginx HTTP and reverse proxy server

After=network.target remote-fs.target nss-lookup.target

[Service]

Type=forking

PIDFile=/run/nginx.pid

ExecStartPre=/usr/bin/rm -f /run/nginx.pid

ExecStartPre=/usr/sbin/nginx -t

ExecStart=/usr/sbin/nginx

ExecReload=/bin/kill -s HUP $MAINPID

KillSignal=SIGQUIT

TimeoutStopSec=5

KillMode=mixed

PrivateTmp=true

[Install]

WantedBy=multi-user.target
```

Create a symbolic link of the Nginx binary to `/usr/sbin/` the path.

```
ln -s /usr/local/nginx/sbin/nginx /usr/sbin/
```

Reload systemd configurations.

```
systemctl daemon-reload
```

Finally, you can run the Nginx configuration syntax error verification to check if you have any issues with your configuration. Troubleshoot and fix where necessary.

```
nginx -t
```

The below output is expected.

```
nginx: the configuration file /usr/local/nginx/conf/nginx.conf syntax is ok 
nginx: configuration file /usr/local/nginx/conf/nginx.conf test is successful
```

If all is well, start and enable Nginx to run on system boot.

```
systemctl enable nginx
```

Check the status

```
systemctl status nginx
```

Expected output:

```
● nginx.service - The nginx HTTP and reverse proxy server
Loaded: loaded (/etc/systemd/system/nginx.service; enabled; vendor preset: disabled)
Active: active (running) since Sat 2019-11-30 09:52:05 EAT; 9s ago
Process: 2679 ExecStart=/usr/sbin/nginx (code=exited, status=0/SUCCESS)
Process: 2678 ExecStartPre=/usr/sbin/nginx -t (code=exited, status=0/SUCCESS)
Process: 2676 ExecStartPre=/usr/bin/rm -f /run/nginx.pid (code=exited, status=0/SUCCESS)
Main PID: 2681 (nginx)
Tasks: 2 (limit: 11524)
Memory: 3.5M
CGroup: /system.slice/nginx.service
├─2681 nginx: master process /usr/sbin/nginx
└─2682 nginx: worker process
```

If Nginx is not running, type the following command to start the service :

```
systemctl start nginx
systemctl status nginx 
```

## **TURN ON MODSECURITY RULE ENGINE**

By default, ModSecurity is set on detection-only mode, where it only logs the requests based on the triggered rules without blocking anything. This can be changed by setting the value of `SecRuleEngine` to `On`.

```
sed -i 's/SecRuleEngine DetectionOnly/SecRuleEngine On/' /usr/local/nginx/conf/modsecurity.conf
```

You can also change the default log directory for ModSecurity

```
sed -i 's#/var/log/modsec_audit.log#/var/log/nginx/modsec_audit.log#' /usr/local/nginx/conf/modsecurity.conf
```

## **INSTALL OWASP MODSECURITY CORE RULE SET (CRS)**

The **OWASP ModSecurity Core Rule Set (CRS)** is a set of generic attack detection rules for use with ModSecurity. It aims at protecting web applications from a wide range of attacks, including the OWASP Top Ten, a minimum of false alerts.

> **Note:** The CRS has already been downloaded into the server. The below command is only for demo purposes.

Clone the CRS from GitHub repository to `/tmp/owasp-csr` then copy everything inside that directory to `/usr/local/nginx/conf/` as shown below;

```
# git clone https://github.com/SpiderLabs/owasp-modsecurity-crs.git /tmp/owasp-crs
# cd /tmp/ 
# cp -R owasp-crs /usr/local/nginx/conf/
```

Next, rename `crs-setup.conf.example` to `crs-setup.conf`

```
cp /usr/local/nginx/conf/owasp-crs/crs-setup.conf.example /usr/local/nginx/conf/owasp-crs/crs-setup.conf
```

Once the OWASP rules are in place, configure ModSecurity to use these rules. You, therefore, need to enter the following lines on the ModSecurity configuration file to tell it where to find the rules.

```
echo -e "Include owasp-crs/crs-setup.conf\nInclude owasp-crs/rules/*.conf" >> /usr/local/nginx/conf/modsecurity.conf
```

This command will append the lines below on `/usr/local/nginx/conf/modsecurity.conf`.

```
Include owasp-crs/crs-setup.conf
Include owasp-crs/rules/*.conf
```

Once you have made all these changes, confirm once again that there are no errors with Nginx configurations files by running the command:

```
nginx -t
```

If everything is okay, you can restart the nginx service once again.

```
systemctl restart nginx
```

If nginx is running without any issues, proceed to test Modsecurity on Nginx

## **TESTING MODSECURITY ON NGINX**

We are now going to test ModSecurity.

You can test the effectiveness of Modsecurity with OWASP rules, for example, using the command injection. Run the command below;

```
curl localhost/index.html?exec=/bin/bash
```

You should get `403 Forbidden` if the rules are fine.

```
[root@centos8 tmp]# curl localhost/index.html?exec=/bin/bash
<html>
<head><title>403 Forbidden</title></head>
<body>
<center><h1>403 Forbidden</h1></center>
<hr><center>nginx/1.17.6</center>
</body>
</html>

```

You can also check the log file by running the command

```
tail /var/log/nginx/error_kifarunix-demo.log
```

The output will be as shown below:

```
[root@centos8 tmp]# tail /var/log/nginx/error_kifarunix-demo.log
2022/12/30 11:03:49 [error] 15571#0: *1 [client 127.0.0.1] ModSecurity: Access denied with code 403 (phase 2). Matched "Operator `Ge' with parameter `5' against variable `TX:ANOMALY_SCORE' (Value: `5' ) [file "/usr/local/nginx/conf/owasp-crs/rules/REQUEST-949-BLOCKING-EVALUATION.conf"] [line "79"] [id "949110"] [rev ""] [msg "Inbound Anomaly Score Exceeded (Total Score: 5)"] [data ""] [severity "2"] [ver ""] [maturity "0"] [accuracy "0"] [tag "application-multi"] [tag "language-multi"] [tag "platform-multi"] [tag "attack-generic"] [hostname "127.0.0.1"] [uri "/index.html"] [unique_id "167241622995.720249"] [ref ""], client: 127.0.0.1, server: nginx.kifarunix-demo.com, request: "GET /index.html?exec=/bin/bash HTTP/1.1", host: "localhost"
[root@centos8 tmp]# 
```

You can also create your own test rules. For example, append the line below to your `/usr/local/nginx/conf/modsecurity.conf` and save the configuration.

```
SecRule ARGS "@streq test" "id:1,phase:1,deny,msg:\'Mytest Rule\'"
```

> **Note:** Make sure to include your test rules in the `modsecurity.conf` file.

And as usual, restart the Nginx service since we have made changes to the configuration files using the command below:

```
 systemctl restart nginx
```

You can then test your rule

```
curl localhost/index.html?a=test
```

The output will be as shown below:

```

[root@centos8 tmp]# curl localhost/index.html?a=test
<html>
<head><title>403 Forbidden</title></head>
<body>
<center><h1>403 Forbidden</h1></center>
<hr><center>nginx/1.17.6</center>
</body>
</html>
[root@centos8 tmp]# tail /var/log/nginx/error_kifarunix-demo.log
2022/12/30 11:03:49 [error] 15571#0: *1 [client 127.0.0.1] ModSecurity: Access denied with code 403 (phase 2). Matched "Operator `Ge' with parameter `5' against variable `TX:ANOMALY_SCORE' (Value: `5' ) [file "/usr/local/nginx/conf/owasp-crs/rules/REQUEST-949-BLOCKING-EVALUATION.conf"] [line "79"] [id "949110"] [rev ""] [msg "Inbound Anomaly Score Exceeded (Total Score: 5)"] [data ""] [severity "2"] [ver ""] [maturity "0"] [accuracy "0"] [tag "application-multi"] [tag "language-multi"] [tag "platform-multi"] [tag "attack-generic"] [hostname "127.0.0.1"] [uri "/index.html"] [unique_id "167241622995.720249"] [ref ""], client: 127.0.0.1, server: nginx.kifarunix-demo.com, request: "GET /index.html?exec=/bin/bash HTTP/1.1", host: "localhost"
2022/12/30 11:15:55 [error] 15600#0: *1 [client 127.0.0.1] ModSecurity: Access denied with code 403 (phase 1). Matched "Operator `StrEq' with parameter `test' against variable `ARGS:a' (Value: `test' ) [file "/usr/local/nginx/conf/modsecurity.conf"] [line "255"] [id "1"] [rev ""] [msg "\'Mytest Rule\'"] [data ""] [severity "0"] [ver ""] [maturity "0"] [accuracy "0"] [hostname "127.0.0.1"] [uri "/index.html"] [unique_id "167241695585.399107"] [ref "v18,4"], client: 127.0.0.1, server: nginx.kifarunix-demo.com, request: "GET /index.html?a=test HTTP/1.1", host: "localhost"
[root@centos8 tmp]# 
```

Your ModSecurity is now running as the WAF on your CentOS 8 server.

No more steps are required after this for ModSecurity.

## **CONCLUSION**

We have come to the end of this scenario.