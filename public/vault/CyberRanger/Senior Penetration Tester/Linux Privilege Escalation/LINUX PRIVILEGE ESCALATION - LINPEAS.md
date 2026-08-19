## **INTRODUCTION**

**What is LinPEAS?**

LinPEAS short for **Linux Privilege Escalation Awesome Script** is an enumeration tool for gathering information and for privilege escalation checks. It is a very nice tool that you can use for pentesting after you have exploited a system and have access as a simple user with basic privileges. Using LinPEAS in this situation helps identify privilege escalation vectors much faster.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Ubuntu Desktop|192.168.125.50|ubuntu|password|

For VPN access steps see the Rules section.

## **Usage of LinPEAS**

Log in to the ubuntu VM provided using the ssh service and then change directory to Desktop to see linpeas.sh script. Use the command ./linpeas.sh -h to see for help options.

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/2009b699_linpeashelp.png)

As we see in the image above, linpeas has different options to use. If you want to do a fast scan use the option -s, if you want to do all checks you can use -a option. Every option has its description as in the image, but the most command used is like this **./linpeas.sh**, without any option. You need just to run the command below for the scan to happen:

```
./linpeas.sh       #default mode scan
```

Let's take a look at all the sections of the overall scan default mode.

If you execute default mode, you will have a lot of information on your screen. The first thing you see after the banner image is the **legend** part as in the image that will help you understand the colors that are highlighted in the information that will be output on your screen.

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/2cfc5ae9_linpeaslegend.png)

After this, you will see the **Basic Information** section that is shown in every scan and every option you use with LinPEAS. You can see in the image below that this tab includes:

Linux version, user & groups, hostname, writable folders.

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/d23bf730_basicinfo.png)

Now let's scan with option **-o** so we can take step by step the options and not all the options with the default mode command.

Starting with **-o SysI** will give us everything about the operating system, sudo version, system stats, date, CPU info, environment variables, checking for printers, SELinux, ASLR and if it is a virtual machine or not and so on as you see on the image below.

```
./linpeas.sh -o SysI     #this option can show you only system inforamtion not all the scan info
```

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/0d19eff2_systeminformation.png)

After this let's try another option so we can get only information about **Containers** if the system is running on a docker container or not.

```
./linpeas.sh  -o Container
```

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/3e04c01e_containers.png)

Try the next command to see for some information of the **Devices** that can be found on the /dev directory and if you can mount the unmounted devices.

```
./linpeas.sh  -o Devs
```

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/0b342705_devices.png)

Now to see **Available Software** and compilers that are installed on this system, we use the command below:

```
./linpeas.sh  -o AvaSoft
```

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/2e919d7f_availablesoftware.png)

The next information that we want to gather are **Processes** including Binary processes permissions, Files opened by processes belonging to other users, processes with credentials in memory than other things like cron jobs, services, timers & sockets.

```
./linpeas.sh -o ProCronSrvcsTmrsSocks
```

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/a02e9a12_processes.png)

The next step is we get **Network Information** like hostname, hosts, DNS, interfaces, active ports, network subnet info, and iptables rules with the command provided below :

```
./linpeas.sh -o Net
```

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/a9abaecb_networkinfo.png)

In the next command, we will get **User Information** classified as below:

- My user
    
- Do I have PGP keys
    
- Clipboard or highlighted text
    
- Checking 'sudo -l', /etc/sudoers, and /etc/sudoers.d
    
- Checking sudo tokens
    
- Checking doas.conf
    
- Checking Pkexec policy
    
- Superusers, users with console
    
- All users & groups
    
- Login now
    
- Last logons
    
- Last time logon each user
    
- Password policy
    

```
./linpeas.sh -o UsrI
```

Type the command and see if you can find something useful that you should know to escalate privileges.

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/a2c6a64d_usersinfo.png)

Now let s try a combination of information to take two options directly in one command. For this just use a comma and put another keyword called IntFiles. Build the command as below :

```
./linpeas.sh -o SofI,IntFiles
```

So the output will be for both options at the same time, one will be for software information (SofI) and the other for interesting files (IntFiles).

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/844a828a_softwareinfo.png)

SofI option will give us info as you see in the image above about MySQL version, Postgres version, apache server info, PHP cookies, searching for WordPress config file, drupal config file, tomcat-users file, mongo database binary, and so on all the most used software in the industry if they are installed or not in the system.

Well the other option called IntFiles will give output for interesting files in the system like:

- SUID #will Check for easy privilege escalation, exploits, and write permissions
    
- SGID
    
- Checking misconfiguration of ld.so
    
- Capabilities and users with capabilities
    
- Files with ACLs
    
- .sh files in path
    
- Files (scripts) in /etc/profile.d/
    
- Permissions in init, init.d, systemd, and rc.d
    
- Interesting GROUP writable files
    
- Interesting writable files owned by me or writable by everyone
    
- Readable files inside /tmp, /var/tmp, /private/tmp, /private/var/at/tmp, /private/var/tmp, and backup folders
    
- All hidden files
    
- Web files
    
- Backup files and backup folders
    
- Mail applications
    

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/48e1a19a_interestingfiles.png)

### **Escalating Privileges using information from LinPEAS**

Well, I will showcase how to perform privilege escalation with the info that we have gathered, and let's put it in action. So the words highlighted with red and red+yellow in the system information tab are the ones that we should look at first. The keywords with red+yellow have a 95% chance to do a successful privilege escalation. Look at the image below for more info.

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/7173d834_enumeration.png)

I'm going to take a look at the Linux version 4.4.0-21 generic and research for this version if it has any kernel exploits.

After some research, I have found an exploit called CVE-2017-16995. I have already put this in the folder kernelExploit located inside the Desktop directory. Go inside of it and I have already done the compilation of the C code inside the system. Just run it with the command below:

```
./cve-2017-16995
```

And we are root as in the image.

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/7999e168_kernelexploit.png)

You can verify that with id and also with whoami command. Now just type exit to go again as a simple user, so we find another vector to do another privilege escalation.

Let's begin with another privilege escalation vector. Just look at the suid binaries information from LinPEAS as in the image below.

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/0508bc6d_findbinary.png)

We understand that the SUID is enabled for the find utility. The find binary is /usr/bin/find. We will use this to make a simple execution to get root into the system.

For that to happen, just type the command below:

```
find . -exec /bin/bash -p \; -quit
```

![](https://cdn.cyberranges.com/public/user/621cdadc7733a30007fe4c84/8359b370_gotroot.png)

What do you see? Now you are root, and you can verify that with whoami command.

# **CONCLUSION**

LinPEAS is an awesome tool to automate enumeration/auditing for privilege escalation vectors.