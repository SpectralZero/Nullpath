## **INTRODUCTION**

Proficiency in Linux administration is a cornerstone of cybersecurity operations. Whether hardening a system against vulnerabilities, setting up defense tools, or conducting forensic analysis, understanding the core operating system mechanisms is essential. This scenario builds upon fundamental Linux skills, focusing on the administration tasks required to maintain system integrity. You will utilize an Ubuntu environment via SSH to master package management for dependency control and updates, command-line text editing for configuration auditing, and user management for robust access control and privilege separation.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with an Ubuntu VM.

Browser-based access is provided via the ssh service.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Ubuntu|192.168.125.101|rangeadmin|password_CR1|

For VPN access steps, see the Rules section.

## **PACKAGE MANAGEMENT**

Effective package management is critical for maintaining system security and operational stability. It ensures that vulnerability patches are applied promptly, software dependencies are resolved to prevent conflicts, and tools are sourced from verified repositories to maintain the integrity of the supply chain.

### Packaging systems

Different Linux distribution families utilize specific packaging formats to manage software. Identifying the correct format is the first step in system administration.

Debian (e.g. Ubuntu, Kali, Parrot) uses **_.deb,_** CentOS uses **.rpm**, openSUSE uses ***.rpm,** etc.

> |   |   |
> |---|---|
> ||**Key Point: Identifying the Distribution**|
> 
> Before running commands, verify the OS family using `cat /etc/os-release`. This ensures you select the correct package manager (apt vs yum/dnf) and file format (.deb vs .rpm).

### High-level and low-level package management tools

Package management involves two layers of interaction: low-level tools for direct manipulation of package files, and high-level tools that handle complex tasks like metadata searching and dependency resolution.

|   |   |   |
|---|---|---|
|**DISTRIBUTION**|**LOW-LEVEL TOOL**|**HIGH-LEVEL TOOL**|
|Debian|dpkg|apt/ apt-get / aptitude|
|CentOS|rpm|yum|
|openSUSE|rpm|zypper|

> |   |   |
> |---|---|
> ||**Easy to Confuse: Low-level vs. High-level Tools**|
> 
> It is common to confuse when to use `dpkg` versus `apt`. Use `apt` for standard installations to ensure dependencies are met. Use `dpkg` only when you have a specific standalone `.deb` file that is not in a repository.

### Low-level tools usage

Low-level tools are often used when installing specific software binaries not found in standard repositories.

**NOTE:** Note that the attached VM is a Debian based VM and only debian package management commands will work.

**1. Installing a package from a compiled .deb or .rpm file**

```
dpkg -i file.deb [Debian]
```

In the example below we install the containerd.io package

```
ubuntu@ubuntu:~$ cd Downloads
ubuntu@ubuntu:~/Downloads$ sudo dpkg -i containerd.io_1.6.7-1_amd64.deb
Selecting previously unselected package containerd.io.
(Reading database ... 210182 files and directories currently installed.)
Preparing to unpack containerd.io_1.6.7-1_amd64.deb ...
Unpacking containerd.io (1.6.7-1) ...
Setting up containerd.io (1.6.7-1) ...
Processing triggers for man-db (2.7.5-1) ...
```

An rpm installation would be as follows:

```
rpm -i file.rpm [CentOS / openSUSE]
```

> |   |   |
> |---|---|
> ||**Watch out for this: Missing Dependencies**|
> 
> Installing via `dpkg -i` does not automatically download dependencies. If the command fails, you may need to run `sudo apt -f install` immediately after to fix broken dependencies.

**2. Upgrading a package from a compiled .deb or .rpm file**

```
dpkg -i file.deb [Debian]
```

In the example below we upgrade the containerd.io package. The command above will upgrade a package only if it is already installed in the system.

```
ubuntu@ubuntu:~/Downloads$ sudo dpkg -i containerd.io_1.6.7-1_amd64.deb
(Reading database ... 210198 files and directories currently installed.)
Preparing to unpack containerd.io_1.6.7-1_amd64.deb ...
Unpacking containerd.io (1.6.7-1) over (1.6.7-1) ...
Setting up containerd.io (1.6.7-1) ...
Processing triggers for man-db (2.7.5-1) ...
ubuntu@ubuntu:~/Downloads$ 
```

**3. Listing installed packages**

Auditing installed packages is vital for identifying unauthorized software or outdated versions.

```
# dpkg -l [Debian]
```

In the example below, we pass the output to **less** command which paginates our output for easier navigation. Press **q** to exit.

```
ubuntu@ubuntu:~$ dpkg -l | less
```

The output will resemble the following:

```
Desired=Unknown/Install/Remove/Purge/Hold
| Status=Not/Inst/Conf-files/Unpacked/halF-conf/Half-inst/trig-aWait/Trig-pend
|/ Err?=(none)/Reinst-required (Status,Err: uppercase=bad)
||/ Name Version Architecture Description
+++-==========================================-===================================================-============-================================================================================
ii a11y-profile-manager-indicator 0.1.10-0ubuntu3 amd64 Accessibility Profile Manager - Unity desktop indicator
ii account-plugin-facebook 0.12+16.04.20160126-0ubuntu1 all GNOME Control Center account plugin for single signon - facebook
...
```

Listing in rpm will look as follows:

```
# rpm -qa [CentOS / openSUSE]
```

**4. Check if a package is installed**

```
# dpkg --status package_name [Debian and derivative]
```

Since we already installed containerio.d package we can check for its status as shown:

```
ubuntu@ubuntu:~$ dpkg --status containerd.io
Package: containerd.io
Status: install ok installed
Priority: optional
...
```

In rpm the command will be as follows:

```
# rpm -q package_name [CentOS / openSUSE]
```

> |   |   |
> |---|---|
> ||**Reflection Point:**Why would a system administrator prefer using `dpkg -l` output piped to a file during an incident response engagement?|
> 
> _Model Answer: To create a static snapshot of installed software that can be analyzed offline for unauthorized tools or vulnerable versions without modifying the live system further._

### High-level tools usage

High-level tools streamline the process of managing software by automatically handling dependencies and repository updates.

**NOTE:** Note that we use sudo for package management commands as it requires root permissions.

**1. Updating and searching for a package**

```
apt update && apt search [package_name]
```

In the example below we search for the **containerd.io** package

```
ubuntu@ubuntu:~/Downloads$ apt search containerd.io
Sorting... Done
Full Text Search... Done
containerd.io/now 1.6.7-1 amd64 [installed,local]
An open and reliable container runtime


ubuntu@ubuntu:~/Downloads$ 
```

In yum, we can do it as follows

```
# yum search package_name
# yum search all package_name
# yum whatprovides “*/package_name”
```

**2. Installing packages**

```
apt install package_name [debian]
yum install package_name [centos]
zypper install package_name [openSUSE]
```

**3. Removing a package**

We can use the option **remove** to uninstall a package, but it will leave config files intact. The option **purge** will erase every trace of the program, including config files from the system. Purging is recommended for security tools to ensure no residual configuration remains.

```
apt remove/purge package_name [debian]
yum erase package_name [centos]
zypper remove -package_name [openSUSE]
```

In the example below we remove the **containerd.io** package that we installed previously.

```
ubuntu@ubuntu:~/Downloads$ sudo apt remove containerd.io
...
Do you want to continue? [Y/n] y
(Reading database ... 210197 files and directories currently installed.)
Removing containerd.io (1.6.7-1) ...
Processing triggers for man-db (2.7.5-1) ...
ubuntu@ubuntu:~/Downloads$ 
```

**4. Display information about a package**

```
# apt show birthday [debian]
# yum info birthday [centos]
# zypper info birthday [openSUSE]
```

In the example below we show information about a package called **birthday**

```
ubuntu@ubuntu:~/Downloads$ apt show birthday
Package: birthday
Version: 1.6.2-4
...
Description: Display information about pending events on login
...
ubuntu@ubuntu:~/Downloads$
```

## **TEXT EDITORS IN LINUX**

In cybersecurity scenarios, such as incident response or remote server hardening, graphical interfaces are rarely available. Proficiency with command-line text editors is vital for configuring services, analyzing logs, and modifying scripts directly on remote servers or compromised hosts via shell access.

There are 2 types of text editors on Linux:

- **Command-line text editors** - nano, vi, pico
    
- **GUI text editors** - gedit, sublime, emacs
    

**NOTE:** Since we have only been provided with a webshell, we shall only focus on command-line text editors.

### 1. vi/vim editor

Vim (Vi Improved) is a ubiquitous command-line editor found on nearly all Linux distributions, making it a reliable tool for security professionals working in diverse environments.

Vi has 2 modes:

1. **Command Mode:** This mode allows one to carry out actions on files. When you start up vi/vim, it enters the command mode by default.
    
2. **Insert Mode:** This mode allows one to insert text into files. You can switch from command mode to insert mode by typing the "i" key and pressing "esc" to go back to command mode.
    

> |   |   |
> |---|---|
> ||**Key Point: Switching Modes**|
> 
> If you are typing and nothing appears, check if you are in Command Mode. You must press **i** to enter Insert Mode. Conversely, press **ESC** to return to Command Mode to save or quit.

You can invoke the vi editor as follows

```
vi <file name>
```

An example:

```
ubuntu@ubuntu:~$ vi sample
```

You will get an output as shown:

![](https://cdn.cyberranges.com/public/user/62da743124b42e0007493be3/4a1facd3_linux3.png)

Here are some of the commands you can use when in vi command mode:

![](https://cdn.cyberranges.com//public/user/6932bd05dabdba0ee85a39f8/d7ffe324_linuxCommandPrompt.jpg)

### Inserting text

|   |   |
|---|---|
|**i**|before cursor|
|**a**|after cursor|
|**A**|at the end of the line|
|**o**|open a line below the current line|
|**O**|open a line above the current line|
|**r**|replace the current character|
|**R**|replace characters until <ESC>, overwrite|

### Delete text

|   |   |
|---|---|
|**d0**|delete to the beginning of the line|
|**dd**|delete current line|
|**dw**|delete to the end of the word|

### Ending an editing session

|   |   |
|---|---|
|**:w**|writes the contents of the work buffer to the file|
|**:q**|quit|
|**:q!**|quit without saving changes|
|**ZZ**|save and quit|
|**:wq**|save and quit|
|**:w _filename_**|saves to the _filename_ (allows you to change the name of the file)|

> |   |   |
> |---|---|
> ||**Watch out for this: Discarding Changes**|
> 
> If you make a mistake in a configuration file and want to exit without saving, use `:q!`. This is safer than trying to manually correct errors if you are unsure of the original state.

### Searching for a word

When in command mode, type **/,** followed by a word as shown. Click enter

![](https://cdn.cyberranges.com/public/user/62da743124b42e0007493be3/c4802637_search1.png)

The cursor will shift to where the word multiplexer is in the file

![](https://cdn.cyberranges.com/public/user/62da743124b42e0007493be3/8b127fa6_linux2.png)

You can type in **n** or **N** to go to the next occurrence or the previous occurrence, respectively.

### 2. Nano

Nano is a user-friendly editor with a lot of customization features. It comes pre-installed in most Linux distros.

You can invoke nano editor as follows:

```
nano <file name>
```

An example

```
ubuntu@ubuntu:~$ nano sample
```

The output is as shown:

![](https://cdn.cyberranges.com/public/user/62da743124b42e0007493be3/9a48d187_linux3.png)

The most common operations in nano are:

### File handling

|   |   |
|---|---|
|Ctrl+S|Save current file|
|Ctrl+O|Offer to write file ("Save as")|
|Ctrl+R|Insert a file into the current one|
|Ctrl+X|Close buffer, exit from nano|

### **Deletion**

|   |   |
|---|---|
|Ctrl+H|Delete character before the cursor|
|Ctrl+D|Delete the character under the cursor|
|Alt+Bsp|Delete the word to the left|
|Ctrl+Del|Delete the word to the right|

> |   |   |
> |---|---|
> ||**Reflection Point:**Why might a security engineer prefer using `vi` over `nano` when connecting to a legacy server?|
> 
> _Model Answer: Vi is part of the POSIX standard and is guaranteed to be present on almost any Unix-like system, whereas Nano might not be installed on minimal or older systems._

## **USER MANAGEMENT**

User management is the foundation of access control. Implementing the Principle of Least Privilege requires granular management of user identities and group memberships to limit the potential impact of a compromised account.

###  Adding User Accounts

Isolating users ensures that a breach in one account does not automatically compromise the entire system.

All users on Linux are located in the /etc/passwd file and can be viewed using the following command in the terminal:

```
ubuntu@ubuntu:~$ awk -F':' '{ print $1}' /etc/passwd
```

The **useradd** utility allows us to create users on Linux. Key parameters for security configuration include:

- **-c**: Adds description/comment to a user account.
    
- **-d**: Sets the home directory for the specified user. **useradd** by default 
    
- **-g**: Allows you to set the primary group of a user. A user is added to a group by default if this option is not specified
    
- **-G**: Adds the user to multiple groups.
    
- **-o**: Creates a new user account using the UID of an existing user. 
    
- **-p**: Used to add an encrypted password to the account. You can also add your password later using the **passwd** command.
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Primary vs. Secondary Groups**|
> 
> It is easy to confuse `-g` (lowercase) and `-G` (uppercase). Use `-g` to set the single, primary group (e.g., "analyst"). Use `-G` to add the user to supplementary groups (e.g., "sudo", "docker").

Let us look at a sample command that uses the above parameters:

```
ubuntu@ubuntu:~$ sudo useradd -g analyst -G soc,silensec -s /bin/zsh -c "Trevor Saudi" saudi
```

**NOTE:** Note that the command above will result into a **useradd: user 'saudi' already exists** since the user has already been added to the system.

- The primary group of the user has been set as **analyst**
    
- The user has been added to other multiple groups: **soc, silensec.** This option will additionally create new entries in the /etc/group file
    
- /home/saudi will be set as the default home directory
    
- A user **saudi** will be created
    

We append **sudo** at the beginning of the command since useradd needs root permission to work.

**NOTE:** Note that the groups have to be created first before adding a user to the group. This can be done using the groupadd command.

A new entry will be created in the /etc/passwd and /etc/shadow file.

You can view the /etc/passwd file as shown

```
ubuntu@ubuntu:~$ cat /etc/passwd | tail -n 3
```

The entry will look as follows:

```
ubuntu:x:1000:1000:ubuntu,,,:/home/ubuntu:/bin/bash
sshd:x:121:65534::/var/run/sshd:/usr/sbin/nologin
saudi:x:1001:1001:Trevor Saudi:/home/saudi:/bin/zsh
```

- **saudi:** is the username of the user
    
- **x:** is the redacted encrypted password of the user, which is usually stored in the /etc/shadow file which is password protected
    
- **1001**: is the user's ID
    
- **1001**: is the user's group ID
    
- **Trevor Saud**i: is the comment that we put while creating the user
    
- **/home/saudi:** is the home directory of the user
    
- **/bin/zsh:** is the shell of the user
    

![](https://cdn.cyberranges.com//public/user/6932bd05dabdba0ee85a39f8/9f2d50a3_anatomyPasswordLinux.jpg)

### Modifying User Account Information

**usermod** is a utility that can be used to modify user account details. It contains different options that you can use, which are shown below:

- **-a, --append:** add a user to a supplementary group. Used with **-G** option
    
- **-c:** update the comment on the user account
    
- **-d:** update the login directory of the user
    
- **-e:** update the date of expiry of the user account
    
- **-l:** update the login name of the user
    

In the command below, we update the groups that user saudi is part of.

```
ubuntu@ubuntu:~$ sudo usermod -aG socteam2 saudi
ubuntu@ubuntu:~$ cat /etc/group | tail -n 10
...
socteam2:x:1010:saudi
```

### Deleting User Accounts

Removing unused accounts is a critical hardening step to remove potential backdoors.

**userdel** is a utility that can be used to delete any account. The syntax is as follows:

```
userdel [username]
```

The command above only removes details from the /etc/passwd file. If you want to remove the home directory as well, you can use -r flag:

```
ubuntu@ubuntu:~$ sudo userdel -r saudi
```

> |   |   |
> |---|---|
> ||**Watch out for this: Orphaned Files**|
> 
> Deleting a user without the `-r` flag leaves their home directory and mail spool on the system. This can waste disk space and potentially leave sensitive data accessible to others. Always verify deletion requirements.

### Adding Groups

Groups are used to organize and administer user accounts. With groups, you can define privileges like reading, writing, and executing permissions for resources, and share those permissions with users in that group.

The **groupadd** command can be used to create new groups. One required root privileges to run this command. The syntax is as follows

```
groupadd [OPTIONS] groupname
```

Below are some of the options that can be used with groupadd:

- **-f, --force:** This option suppresses any error messages in case a group being created already exists
    
- **-g, --gid:** This option accepts a numerical value which is the group's ID
    
- **-K, --key KEY=VALE:** Overrides the /etc/login.defs default values
    
- **-o:** Add a group with a non-unique GID
    
- -**r:** Creates a system group.
    

**NOTE:** Note that the groups have already been added in the system and the commands are for reference purposes.

To create a group called 'socteam' you run the following

```
ubuntu@ubuntu:~$ sudo groupadd socteam
ubuntu@ubuntu:~$
```

The group has already been added for you. Running the command again will print the following error

```
ubuntu@ubuntu:~$ sudo groupadd socteam
groupadd: group 'socteam' already exists
ubuntu@ubuntu:~$
```

You can suppress the error using -f option

```
ubuntu@ubuntu:~$ sudo groupadd -f socteam
ubuntu@ubuntu:~$
```

An entry will be created in the /etc/group and /etc/shadow files. The command below will print the last ten entries in the /etc/group file.

```
ubuntu@ubuntu:~$ cat /etc/group | tail -n 10
...
socteam:x:1004:
ubuntu@ubuntu:~$ 
```

We can also add a group with a specific GID. If a GID is not specified, a default is going to be supplied. Note the value of the group we create is reflected in the /etc/group file as shown below:

```
ubuntu@ubuntu:~$ sudo groupadd -g 1010 socteam2
ubuntu@ubuntu:~$ cat /etc/group | tail -n 10
...
socteam2:x:1010:
```

You can get the entries of databases supported by the name service switch libraries using the **getent** utility.

```
ubuntu@ubuntu:~$ cat /etc/nsswitch.conf
...
```

Let us use **getent** to display the /etc/group entries

```
ubuntu@ubuntu:~$ getent group | tail -n 10
...
socteam2:x:1010:
```

### Modifying Groups

To modify an existing group, we can use the **groupmod** command. You can modify the GID, set a password, and change the name of a group. The syntax is as shown

```
groupmod [option] [groupname]
```

Some of the options that can be used are as shown below:

- **-g:** specifies a new GID
    
- **-o:** specified a duplicate GID
    
- **-p:** modify the group password
    
- **-n:** changes the name of the group
    

In the example below, we modify the name of a group called test.

```
ubuntu@ubuntu:~$ sudo groupmod -n test123 test
ubuntu@ubuntu:~$ 
```

## **CONCLUSION**

In this scenario, you have practiced essential Linux administration tasks critical for system hardening and maintenance. You have utilized package managers to maintain software integrity, manipulated configuration files using command-line editors (vi/nano), and enforced access controls through user and group management.

These skills are foundational for securing Linux environments, ensuring that only authorized software is installed and that user privileges are strictly segmented to minimize the attack surface.

> |   |   |
> |---|---|
> ||**Reflection Point:**Consider how the ability to effectively audit package lists and user group memberships contributes to identifying potential persistence mechanisms used by attackers.|
> 
> _Model Answer: Attackers often install malicious packages or create backdoored users (e.g., adding a user to the sudo group) to maintain access. Regular auditing allows administrators to spot these anomalies._