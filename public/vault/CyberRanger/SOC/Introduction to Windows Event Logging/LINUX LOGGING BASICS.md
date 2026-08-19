In cybersecurity operations, Linux logs serve as the primary evidence trail for all system activity. The ability to efficiently interrogate this data is not just a troubleshooting skill—it is fundamental to incident response, threat hunting, and security auditing. This scenario moves beyond theory to provide hands-on practice with the essential command-line tools used to dissect log files. You will use `grep` for pattern matching, `tail` for real-time monitoring, and `awk` for precise data extraction. Mastering these commands will enable you to quickly find critical security events, filter out noise, and transform raw log entries into actionable intelligence, a core competency for any security professional.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with an Ubuntu VM.

Browser-based access is provided via ssh service for webshell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Ubuntu|192.168.125.100|silensec|password|

  

To effectively analyze logs, you first need to understand the system that creates and manages them. We'll start with Syslog, the foundational logging standard in Linux, to build a strong base for understanding how messages are generated, formatted, and stored.

## **WHAT IS SYSLOG**

Syslog is a standard for creating and transmitting logs. The word “syslog” can refer to any of the following.

- The syslog service, which receives and processes syslog messages. It listens for events by creating a socket located at `/dev/log`, which applications can write to. It can write messages to a local file or forward messages to a remote server. There are different syslog implementations, including rsyslogd and syslog-ng.
    
- The syslog protocol (RFC 5424), which is a transport protocol that specifies how to transmit logs over a network. It is also a data format, defining how messages are structured. By default, it uses port 514 for plaintext messages and port 6514 for encrypted messages.
    
- A syslog message, which is any log formatted in the syslog message format. A syslog message consists of a standardized header and message containing the log’s contents.
    

Since syslog can forward messages to remote servers, it’s often used to forward system logs to log management solutions such as SolarWinds Loggly, Splunk, LogRythm and Sumo Logic.

## **SYSLOG FORMAT AND FIELDS**

Syslog messages contain a standardized header with several fields. These include the timestamp, the name of the application that generated the event, the location in the system where the message originated, and its priority. You can change this format in your syslog implementation’s configuration file, but using the standard format makes it easier to parse, analyze, and route syslog events.

> **NOTE:** All commands in this scenario are run as the root user. To elevate your privileges, run the command below and enter the password: **password**
> 
> ```
> sudo su -
> ```

> |   |   |
> |---|---|
> ||**Watch out for this:** Running commands as the root user grants full system privileges. Always exercise caution and ensure you are running the correct commands to avoid unintended system changes.|

Here is an example log message using the default format. It’s from the sshd daemon, which controls remote logins to the system. This message describes a failed login attempt:

```
Dec 15 08:30:45 ubuntu sshd[105654]: Failed password for john from 10.2.0.4 port 51698 ssh2
```

From the above log, we can see the below fields:

- **Timestamp - Dec 15 08:30:45**
    
- **Hostname - ubuntu**
    
- **App-Name - sshd**
    
- **Message details - Failed password for john**
    
- **Username - john**
    
- **Src IP - 10.2.0.4**
    
- **Src Port number - 51698**
    

> |   |   |
> |---|---|
> ||**Key:** The standard syslog format is crucial for interoperability. While it can be customized, sticking to the standard ensures that automated log analysis tools can parse the data correctly.|

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is having a standardized log format like syslog beneficial for centralized log management across different types of devices and applications?|

_A standard format allows a central log server to parse and categorize messages from diverse sources (routers, servers, applications) without needing a custom parser for each one. This simplifies searching, alerting, and analysis across the entire infrastructure._

Now that you understand the structure of a syslog message, let's look at the background process, or daemon, responsible for handling these messages.

## **SYSTEM LOGGING DAEMON**

A daemon is a program that runs in the background to perform essential system operations. In Linux logging, the syslog daemon is the core process that receives, processes, and stores log messages from across the system.

The main configuration file for the traditional syslog daemon is located at `/etc/syslog.conf`. This file uses a selector and an action field to determine where to send specific types of log messages. The daemon can also be configured to forward logs to a remote server, which is essential for centralized log collection and analysis.

## **APPLICATION LOGS**

In addition to system-level events, many applications generate their own logs. These files are critical for debugging application-specific errors, monitoring performance, and identifying potential security issues, such as unauthorized access attempts or exploitation.

Common examples of application logs include those from the CUPS printing system, Rootkit Hunter (rkhunter), Apache HTTP Server, Samba SMB server, and the X11 display server.

## **LOGGING WITH SYSTEMD**

Many modern Linux distributions ship with `systemd`, a system and service manager that centralizes many core functions. One of its key components is `journald`, a dedicated service that captures and manages log data from the kernel, system services, and applications in a structured, indexed format.

While syslog is the traditional logging standard, modern Linux distributions often use `systemd` and its component, ``journald`.`` Understanding `journald` is essential as it offers a centralized and structured approach to logging that complements or sometimes replaces syslog.

## **SYSTEMD JOURNAL BASICS**

The _journal_ is a component of systemd. It’s a centralized location for all messages logged by different components in a systemd-enabled Linux system. This includes kernel and boot messages, messages coming from syslog, or different services.

Here is an example of the systemd journal's storage directory:

```
root@ubuntu:~# ls -lah /var/log/journal/
total 12K
drwxr-sr-x+ 3 root systemd-journal 4.0K Jan 21  2021 .
drwxrwxr-x  10 root syslog          4.0K Dec 20 00:00 ..
drwxr-sr-x+ 2 root systemd-journal 4.0K Dec 14 18:48 be740b9b12f347cb87fbe62d6ed5cfae
root@ubuntu:/var/log/journal# 
```

With the systemd journal, traditional log rotation utilities like `logrotate` are often unnecessary. The `journald` daemon can be configured to manage its own disk usage by setting limits on the total size of the journal files. Once the limit is reached, it automatically archives or removes the oldest entries to make space for new ones, ensuring the log system doesn't exhaust disk space.

## **LINUX SYSTEM LOGS**

In a typical Linux server, most system and application logs are stored in the `/var/log/` directory. Knowing your way around this directory is a fundamental skill for any system administrator or security analyst.

```
root@ubuntu:/var/log# ls -lah
total 1.8M
drwxrwxr-x  10 root      syslog          4.0K Dec 10 11:37 .
drwxr-xr-x  14 root      root            4.0K Dec 10 11:37 ..
-rw-r--r--   1 root      root             11K Dec 10 12:15 alternatives.log
drwxr-x---   2 root      adm             4.0K Dec 10 11:38 apache2
-rw-r-----   1 root      adm             1.8K Dec 10 11:23 apport.log
drwxr-xr-x   2 root      root            4.0K Dec 10 12:04 apt
-rw-r-----   1 syslog    adm              22K Dec 10 12:39 auth.log
-rw-rw----   1 root      utmp               0 Jul 20  2020 btmp
...
-rw-rw-r--   1 root      utmp             12K Dec 10 09:12 wtmp
root@ubuntu:/var/log# 
```

Some of the most important Linux system logs include:

#### General System Messages (/var/log/syslog or /var/log/messages)

These files store all global system activity data, including startup messages. Debian-based systems like Ubuntu store this in `/var/log/syslog`, while Red Hat-based systems like RHEL or CentOS use `/var/log/messages`.

#### Authentication Logs (/var/log/auth.log or /var/log/secure)

These files store all security-related events such as logins, root user actions, and output from pluggable authentication modules (PAM). Ubuntu and Debian use `/var/log/auth.log`, while Red Hat and CentOS use `/var/log/secure`.

> |   |   |
> |---|---|
> ||**Easy to confuse:** Note the different filenames for similar logs on Debian-based (e.g., Ubuntu) and Red Hat-based (e.g., CentOS, RHEL) systems. `auth.log` on Debian corresponds to `secure` on Red Hat, and `syslog` corresponds to `messages`.|

#### Kernel Logs (/var/log/kern.log)

These files store kernel events, errors, and warning logs, which are particularly helpful for troubleshooting custom kernels.

#### Cron Job Logs (/var/log/cron)

These files store information about scheduled tasks (cron jobs). Use this data to verify that your cron jobs are running successfully.

#### Package Manager Logs (/var/log/dpkg.log or /var/log/yum.log)

These files log the installation, removal, and updating of software packages, providing a crucial audit trail for system changes. Debian systems use `dpkg.log`, while Red Hat systems use `yum.log` (or `dnf.log`).

> |   |   |
> |---|---|
> ||**Key:** The `/var/log` directory is the central repository for most system and application logs on a Linux system. Knowing the common log file names and their purposes is the first step in any troubleshooting process.|

> |   |   |
> |---|---|
> ||**Reflection Point:** How would you approach troubleshooting an application that doesn't have its own log file in `/var/log`?|

_I would first check the general system logs like_ `/var/log/syslog` _or use_ `journalctl` _to see if the application is sending its logs there. These logs often capture messages from applications that don't write to a dedicated file._

You've seen where the most common log files are located. Next, we will explore the commands used to read their contents, from binary-formatted user logs to plain-text system logs.

## **VIEWING LOG FILE CONTENTS**

The **wtmp** and **utmp** files keep track of users logging in and out of the system. You cannot directly read the contents of these files using `cat` – there are specific commands for that.

To see who is currently logged in to the Linux server, simply use the `who` command. This command gets its values from the /var/run/utmp file (for CentOS and Debian) or /run/utmp (for Ubuntu).

```
root@ubuntu:/var/log# who
silensec pts/0        2021-12-16 06:44 (10.2.0.4)
root@ubuntu:/var/log# 
```

The `last` command tells us the login history of users:

```
root@ubuntu:/var/log# last
silensec pts/0        10.2.0.4         Thu Dec 16 06:44   still logged in
...
wtmp begins Thu Jan 21 11:00:16 2021
root@ubuntu:/var/log# 
```

To find out when was the system last rebooted, we can run the following command:

```
root@ubuntu:/var/log# last reboot
reboot   system boot  5.4.0-1050-kvm   Tue Dec 14 14:37   still running
...
wtmp begins Thu Jan 21 11:00:16 2021
root@ubuntu:/var/log# 
```

To see when did someone last log in to the system, use `lastlog`:

```
root@ubuntu:/var/log# lastlog
Username         Port     From             Latest
root                                       **Never logged in**
...
john                                       **Never logged in**
root@ubuntu:/var/log# 
```

For other text-based log files, you can use `cat`, `head` or `tail` commands to read the contents. In an example below, we are tailing the `/var/log/auth.log`file. We will use the `-f` to track the logs as they are being saved to the log file.

```
root@ubuntu:/var/log# tail -f auth.log
Dec 16 08:17:01 ubuntu CRON[114677]: pam_unix(cron:session): session opened for user root by (uid=0)
Dec 16 08:17:01 ubuntu CRON[114677]: pam_unix(cron:session): session closed for user root
Dec 16 08:39:01 ubuntu CRON[114687]: pam_unix(cron:session): session opened for user root by (uid=0)
```

Having located the log files, the next step is to extract meaningful information. The following sections cover powerful command-line tools that allow you to search, filter, and parse log data efficiently, turning raw text into actionable insights.

## **ANALYZING LINUX LOGS**

There’s a great deal of information stored within your Linux logs, but the challenge is, knowing how to extract it. There are a number of tools you can use to do this, from command-line tools to more advanced analytics tools capable of searching on specific fields, calculating summaries, generating charts, and much more.

## **SEARCHING WITH GREP**

One of the simplest ways to analyze logs is by performing plain text searches using grep. grep is a command line tool that can search for matching text in a file, or in output from other commands. It’s included by default in most Linux distributions and is also available for Windows and Mac.

To perform a simple search, enter your search string followed by the file you want to search. Here, we search the authentication log for lines containing “user silensec”.

```
root@ubuntu:/var/log# grep "user silensec" auth.log
Dec 20 12:12:09 ubuntu sshd[130726]: pam_unix(sshd:session): session opened for user silensec by (uid=0)
Dec 20 12:12:09 ubuntu systemd-logind[366]: New session 457 of user silensec.
Dec 20 12:12:09 ubuntu systemd: pam_unix(systemd-user:session): session opened for user silensec by (uid=0)
root@ubuntu:/var/log# 
```

## **TAIL**

Tail is another command line tool that can display the latest changes from a file in real time. This is useful for monitoring ongoing processes, such as restarting a service or testing a code change. You can also use tail to print the last few lines of a file, or pair it with grep to filter the output from a log file.

```
root@ubuntu:/var/log# tail -f auth.log
Dec 21 06:17:01 ubuntu CRON[133905]: pam_unix(cron:session): session opened for user root by (uid=0)
...
Dec 21 07:17:01 ubuntu CRON[134220]: pam_unix(cron:session): session closed for user root
```

## **FILTERING AND PARSING WITH AWK**

Filtering allows you to search on a specific field value instead of doing a full text search. This makes your log analysis more accurate because it will ignore undesired matches from other parts of the log message. In order to search on a field value, you need to parse your logs first, or at least have a way of searching based on the event structure. To do this, we can use `awk`.

`awk` is a powerful command line tool that provides a complete scripting language, so you can filter and parse out fields more effectively. For example, let’s say we want to extract the username from all failed login attempts. Our logs have the following format.

Let's authenticate with one of the invalid users `allan` and `guest`

```
root@ubuntu:/var/log# ssh allan@192.168.125.100
root@ubuntu:/var/log# ssh guest@192.168.125.100
```

Here’s how you can use the `awk` command. First, we use the regular expression /sshd.*invalid user/ to match the sshd invalid user lines. Then we print the eleventh field (`$11`), which corresponds to the username.

```
root@ubuntu:/var/log# awk '/sshd.*invalid user/ { print $11 }' /var/log/auth.log
guest
guest
allan
allan
allan
allan
root@ubuntu:/var/log# 
```

> |   |   |
> |---|---|
> ||**Watch out for this:** The field numbers in `awk` (e.g., `$9`, `$11`) can change if the log format is modified. Always inspect a few lines of the log manually to confirm the correct field number before building a script around it.|

> |   |   |
> |---|---|
> ||**Reflection Point:** Besides finding invalid users, what other security-related events could you efficiently filter from `/var/log/auth.log` using a combination of `grep` and `awk`?|

_You could filter for all successful `sudo` commands to audit administrative actions, identify repeated failed login attempts from a specific IP address to detect brute-force attacks, or track all sessions opened by a particular user._

You can find out more useful resources about grep, awk and regular expressions by visiting the following links:

- [https://www.digitalocean.com/community/tutorials/using-grep-regular-expressions-to-search-for-text-patterns-in-linux#regular-expressions](https://www.digitalocean.com/community/tutorials/using-grep-regular-expressions-to-search-for-text-patterns-in-linux#regular-expressions)
    
- [https://ryanstutorials.net/linuxtutorial/grep.php](https://ryanstutorials.net/linuxtutorial/grep.php)
    

## **CONCLUSION**

In this scenario, you moved from theory to practice in Linux log analysis. You learned to locate critical log files within `/var/log`, distinguish between syslog and `journald`, and applied `tail`, ``grep`, and awk`` to transform raw data into actionable insights`.` These command-line skills are fundamental for any cybersecurity role, enabling rapid threat detection, incident investigation, and system auditing directly on the command line.