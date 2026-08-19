## **INTRODUCTION**

In this scenario, we will cover how to perform and detect Brute Force techniques against a Windows target. The scenario is laid out in a format where you shall do the attacks then look for the logs in the SIEM and network monitoring tool.

> Adversaries use brute force to guess unknown passwords or crack obtained password hashes, either online through services or offline with acquired data. This tactic may be used at different breach stages, leveraging knowledge from other activities like credential dumping and account discovery, and can be combined with methods like remote access for initial entry.
> 
> Source: [_https://attack.mitre.org/techniques/T1110/_](https://attack.mitre.org/techniques/T1110/)

Typically, management services over commonly used ports are used when Password Guessing and Password Spraying attacks are used. Commonly targeted services include the following:

- SSH (22/TCP)
    
- Telnet (23/TCP)
    
- FTP (21/TCP)
    
- NetBIOS / SMB / Samba (139/TCP & 445/TCP)
    
- LDAP (389/TCP)
    
- Kerberos (88/TCP)
    
- RDP / Terminal Services (3389/TCP)
    
- HTTP/HTTP Management Services (80/TCP & 443/TCP)
    
- MSSQL (1433/TCP)
    
- Oracle (1521/TCP)
    
- MySQL (3306/TCP)
    
- VNC (5900/TCP)
    

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM to receive reverse connections.

Browser-based access is provided via the web service for GUI and SSH service for web shell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Kali|192.168.125.211|rangeadmin|password_CR1|
|Wazuh/ELK|192.168.125.50|||

For VPN access steps see the Rules section.

## **Accessing the SIEM (Security Event Logs)**

In this scenario, we shall be using Wazuh as a Security Information and Event Management (SIEM) utility and focusing on the Windows Event logs primarily to detect the attacks laid out from the Security Events logs.

Open the Kibana Service on the SIEM and click on the menu icon as shown below:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/f5fe2aaf_wazuh01.png)

Click on Wazuh as shown below:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/6eefdb2f_wazuh02.png)

Once the dashboard loads, click on the drop-down arrow as shown below to display the Wazuh modules:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/4e5bf2a5_wazuh03.png)

Click on Security Events:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/fa203176_wazuh04.png)

On the Security Events dashboard click on Events:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/add1f4b6_wazuh05.png)

We should be able to access the Event logs for our detection phase of each attack.

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/e07ddfea_wazuh06.png)

Since we shall be doing the attacks and looking for the logs immediately after execution, we can reduce the period to 15 minutes to lessen the number of logs.

Click on the time range:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/851cea3c_wazuh07.png)

Change the period to 15 Minutes and click on Update:

![](https://cdn.cyberranges.com/public/user/6686b1ce1db171001b2dfa0f/f8aec6cc_wazuh08.png)

We are now ready to proceed with the attacks.

## **T1110.001: Password Guessing**

> Adversaries may try to gain access by systematically guessing passwords, often using lists of common passwords. This approach, which may not always consider password complexity or account lockout policies, can lead to authentication failures and account lockouts, making it a significantly risky tactic.
> 
> Source: [_https://attack.mitre.org/techniques/T1110/001/_](https://attack.mitre.org/techniques/T1110/001/)

### Attack

When performing Password Guessing attacks the brute force is against a targetted user and multiple passwords are tested for authentication. On the Kali Machine, we shall perform Password Guessing using the _crackmapexec_ tool.

We will start by creating our list of passwords. Access the Kali Machine via RDP, open the terminal, and execute the following command:

```
echo "123456
password
123456789
qwerty
12345678
111111
abc123
password1
123123
admin
welcome
letmein
sunshine
12345
password_CR1
iloveyou" > passwords.txt
```

After that, execute the following command:

```
crackmapexec smb 192.168.125.25 -u Administrator -p ./passwords.txt --continue-on-success
```

![](https://cdn.cyberranges.com/public/user/67345c347f87733d2d7cc242/c1b2608c_1.png)

### Detection

As the above attack causes multiple authentication failures or successes, we can look for the "_An account failed to log on"_ event and the "_An account was successfully logged on"_ event. On the Security Events dashboard, we can filter for **Windows Event ID 4625** (An account failed to log on) or **Windows Event ID 4624** (An account was successfully logged on) on DC01.

```
(agent.name: "dc01") AND (data.win.system.eventID: "4625" OR data.win.system.eventID: "4624")
```

![](https://cdn.cyberranges.com/public/user/67345c347f87733d2d7cc242/08123c44_4.png)![](https://cdn.cyberranges.com/public/user/67345c347f87733d2d7cc242/bb75afbb_5.png)

We can see that there are multiple Logon failures for the _Administrator_ user.

We can go in and view the event system message field of the logs for more information:

![](https://cdn.cyberranges.com/public/user/67345c347f87733d2d7cc242/d7657470_BF1.png)

## **T1110.003: Password Spraying**

> Adversaries attempt to gain access by using one or a few common passwords across many accounts to avoid account lockouts. This method targets multiple accounts with widely used passwords that often meet domain complexity requirements, differing from traditional brute force attacks focused on a single account.
> 
> Source: [_https://attack.mitre.org/techniques/T1110/003/_](https://attack.mitre.org/techniques/T1110/003/)

When performing Password Spraying attacks the brute force is against a list of users using a single password tested for authentication. On the Kali Machine, we shall perform Password Spraying using the _crackmapexec_ tool.

On the shell execute the following command:

```
echo "root                                                                                         
admin   
test     
guest 
info    
adm   
mysql 
user     
Administrator
oracle
ftp    
pi     
puppet  
ansible
ec2-user    
vagrant" > users.txt
```

After that, execute the following command:

```
crackmapexec smb 192.168.125.25 -u ./users.txt -p password_CR1 --continue-on-success
```

![](https://cdn.cyberranges.com/public/user/67345c347f87733d2d7cc242/068f6aad_7.png)

### Detection

As the above attack causes multiple authentication failures or successes, we can look for the "_An account failed to log on_" event and the "_An account was successfully logged on_" event. On the Security Events dashboard, we can filter for **Windows Event ID 4625** (An account failed to log on) or **Windows Event ID 4624** (An account was successfully logged on) on DC01.

```
(agent.name: "dc01") AND (data.win.system.eventID: "4625" OR data.win.system.eventID: "4624")
```

![](https://cdn.cyberranges.com/public/user/67345c347f87733d2d7cc242/08123c44_4.png)![](https://cdn.cyberranges.com/public/user/67345c347f87733d2d7cc242/b2083840_8.png)

We can see that there are multiple Logon failures for various users.

We can go in and view the event system message field of the logs for more information:

![](https://cdn.cyberranges.com/public/user/67345c347f87733d2d7cc242/bb4cc695_BF2.png)

## **CONCLUSION**

This concludes this scenario, which examines how attackers perform some Brute Force techniques and how one can detect them.