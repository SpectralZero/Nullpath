## **INTRODUCTION**

This lab covers configuration of Modsecurity on Apache server.This Apache server is part of the LAMP stack installed on Ubuntu 20.04.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with an Ubuntu VM that can be used for configuring Modsecurity with Apache.

Browser based access is provided via the web service for GUI and ssh service for webshell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Ubuntu_Apache|192.168.125.120|silensec|password|
|kali|192.168.125.145|rangeadmin|password_CR1|

For VPN access steps see the Rules section.

## **APACHE**

Apache has already been installed in your virtual machine.

## **MODSECURITY**

Modsecurity also has been installed but not configured.

## **ENABLING MODSECURITY**

To enable modsecurity,the Apache security has to be enabled.Enable Apache security module with the following command.

```

sudo a2enmod security2
```

Then restart the Apache server with the following command:

```

systemctl restart apache2
```

Check to ensure that the Apache server is running with the following command:

```

systemctl status apache2
```

## **CONFIGURING MODSECURITY**

Modsecurity will only detect the attacks on the web server but will not block them.To ensure that attacks are blocked,the modsecurity configuration file must be altered.

To enable active blocking of attacks ,type the following command to setup the configuration file:

```

cp /etc/modsecurity/modsecurity.conf-recommended /etc/modsecurity/modsecurity.conf
```

Edit the configuration file:

```

nano /etc/modsecurity/modsecurity.conf
```

We shall edit the section:

```

SecRuleEngine DetctionOnly
```

![](https://cdn.cyberranges.com/public/user/62e9b54c24b42e00074ebcc7/dd1555a0_mod.png)

To :

```

SecRuleEngine On
```

Save and close the file.

## **IMPORT OWASP RULES**

Modsecurity depends on a set of rules for it to be able to identify and block attacks.OWASP is a major contributor for Web Application Firewall rules.To get the rules,We have to download the current setup and rule files in the form of a compressed file.

There are 2 ways to get the rule files.This can be done by

**WGET**

```

wget https://github.com/coreruleset/coreruleset/archive/refs/tags/v3.3.2.tar.gz
```

Or

**GIT**

```

git clone https://github.com/coreruleset/coreruleset.git
```

The ruleset files have already being downloaded and saved at /home/silensec.

Change the directory:

```

cd /home/silensec/
 
```

To use the rules ,go ahead and uncompress the archive file with the following command:

```

tar -xvf v3.3.2.tar.gz
```

The configuration files and rules will have to be moved to the modsecurity directory before setup.Run the following command for this:

```

cd coreruleset-3.3.2/ 

mv crs-setup.conf.example /etc/modsecurity/crs-setup.conf  

mv rules/ /etc/modsecurity/
```

The final part ,is to configure Apache security module to use the ruleset to monitor traffic to the web application.Run the following commands to perform this:

```

nano /etc/apache2/mods-enabled/security2.conf
```

```
     <IfModule security2_module>
	# Default Debian dir for modsecurity's persistent data
	SecDataDir /var/cache/modsecurity
	# Include all the *.conf files in /etc/modsecurity.
	# Keeping your local configuration in that directory
	# will allow for an easy upgrade of THIS file and
	# make your life easier
        IncludeOptional /etc/modsecurity/*.conf
	

        # Include OWASP ModSecurity CRS rules if installed
	IncludeOptional /usr/share/modsecurity-crs/owasp-crs.load
    </IfModule>
```

Add the following lines:

```

IncludeOptional /etc/modsecurity/*.conf 
Include /etc/modsecurity/rules/*.conf
```

IncludeOptional /etc/modsecurity/*.conf may already be present ,so do not add it if this is the case.

Comment the line below with the '#" comment tag to avoid another instance of modsecurity running .This may block Apache from running:

```

#IncludeOptional /usr/share/modsecurity-crs/*.load
```

With the setup complete ,the Apache server has to be restarted to pick the new settings.This is accomplished by the following commands:

```

systemctl restart apache2
```

## **CUSTOMIZING RULES**

The Apache server can be tested by writing customized rules.Customized rules can be written and stored in the /etc/modsecurity/ directory.

> From the kali browser,access the Apache server test page by typing the following address:
> 
> http://<server-ip>/?testparam=test

To test that the rules are working,create a test rule and save it on the custom_rule file with the following command:

```

echo "SecRule ARGS:testparam \"@contains test\" \"id:254,deny,status:403,msg:'Test Successful'\"" > /etc/modsecurity/rules/custom.conf

systemctl restart apache2 
```

Type out the test address again on the browser.Access to the page will be blocked with a block message displayed.

> To further test the effectiveness of the stock rules ,use the following url from the kali browser and try and access the backend of the Apache server.
> 
> http://<server-ip>/index.html?exec=/bin/bash 

The make up of a rule is as follows:

```

SecRule VARIABLES OPERATOR [ACTIONS]
```

Refer to https://github.com/SpiderLabs/ModSecurity/wiki/Reference-Manual-(v3.x) for a complete manual on the syntax.

- SecRule initiates and tags the rule and enables the web application firewall to identify rules.
    
- VARIABLES -This specifies what to look for from a HTTP transactional data.
    
- OPERATORS - This specifies a regular expression, pattern or keyword to be checked in the variable(s). Operators begin with the @ character. The full list of operators is available here.
    
- ACTIONS - This specifies what to do if the rule matches. Each action belongs to one of five groups:
    

Let's say we would like to block the request if the URI contained the word hacker and we wanted to return a 403 page. We could write the rule as follows and restart the Apache server: 

```

nano /etc/modsecurity/rules/custom.conf

SecRule REQUEST_URI "hacker" "id:'1000001',deny,status:403"

```

![](https://cdn.cyberranges.com/public/user/62e9b54c24b42e00074ebcc7/913a1dd8_WAF.png)

Save the file and restart Apache:

```

systemctl restart Apache2
```

We can also customize a message for a deny action on our rule:

```


nano /etc/modsecurity/rules/custom.conf

SecRule REQUEST_URI attack "id:'1000001',deny,status:403,msg:'You are Forbidden'" 
```

save the file and restart Apache 

That is it for this scenario