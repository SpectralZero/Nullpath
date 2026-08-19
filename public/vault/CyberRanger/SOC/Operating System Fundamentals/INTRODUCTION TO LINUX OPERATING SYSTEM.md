## **INTRODUCTION**

Linux is the dominant operating system in server infrastructure, cloud environments, and security appliances. For cyber security professionals, proficiency with Linux is not optional; it is the foundation upon which penetration testing, incident response, and system hardening are built. This scenario provides the essential baseline for interacting with the operating system without a graphical interface.

Linux is renowned for its stability, reliability, and versatility. In this scenario, we will dissect the kernel architecture, utilize the terminal for direct system interaction, and navigate the file system to manage users and resources. You are provided with an Ubuntu VM accessible via SSH to apply these concepts immediately. By the end of this session, you will possess the requisite navigation and architectural knowledge needed to operate effectively within a Linux environment.

## LAB ACCESS GUIDELINES

To support the completion of this scenario, you are provided with an Ubuntu VM.

Browser-based access is provided via the ssh service.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Ubuntu|192.168.125.11|ubuntu|password|

For VPN access steps, see the Rules section.

## **THE LINUX ARCHITECTURE**

To secure or exploit a system, one must understand how it processes requests. Understanding the separation between user space and kernel space is critical for analyzing rootkits, privilege escalation vectors, and system-level vulnerabilities.

The Linux operating system's architecture mainly contains some of 3 components: **the Kernel, System Library and the System utility** components.

1. **Kernel** - This is the core section of the Linux operating system that is responsible for all the major actions of the Linux OS. It consists of various module that interact directly with the underlying hardware, thus providing an abstraction that hides low-level details to the system and running applications
    
2. **System Library** -  These are special functions that are applied for implementing the operating system's functionality and don't need access rights of the modules of the kernel.
    
3. **System Utility Programs** - It is responsible for doing specialized level and individual activities.
    

> |   |   |
> |---|---|
> ||**Reflection Point: Why is the distinction between User Space and Kernel Space critical when analyzing a potential rootkit infection?**|

_Model Answer: Rootkits often operate in Kernel Space to intercept system calls and hide their presence from tools running in User Space (like ls or ps). Understanding this boundary helps an analyst realize why standard tools might return compromised data._

With the architectural components defined, we require a method to interact with them directly. While graphical interfaces exist, the command line provides the precision and speed necessary for security operations.

## **THE LINUX TERMINAL**

In security environments, servers are often "headless" (without a monitor) or accessed remotely. The terminal is the primary interface for automation, scripting, and executing administrative tasks efficiently.

The Linux terminal is a text-based interface used to control the Linux system. It is a tool that comes with all Linux operating systems and can be used to accomplish any task.

You can open a terminal in the VM provided as follows

![](https://cdn.cyberranges.com//public/user/69318465dabdba0ee85a36aa/1f3d7473_openTerminal.jpg)

### Terminal Emulator

A terminal emulator is a program that allows a user to have access to and use the terminal in a graphical environment. Linux's distros have different terminal emulators such as Qterminal, Gnome Terminal, Konsole, XTerm etc.

Terminal emulators can have different features available to the user, such as auto-completion and syntax highlighting. 

### Shell

The shell is a program that processes the terminal input by feeding it to the operating system. Different shells are widely used such as bash, zsh, fish. Each has its own different features, but all have some common operations e.g. using variables, conditionals, I/O redirection etc

**NOTE:** While most Linux systems default to Bash (Bourne Again Shell), some modern security distributions or hardened servers may use ZSH or Sh. Always verify your shell when logging into a new environment to ensure your scripts run as expected.

### Terminal Prompt

Terminal prompt is the information provided to a user once they launch a terminal instance. This is when they can begin typing in commands in the prompt. Below is an example of a prompt

```
linux@ubuntu:~$
```

The prompt is composed of the following details

- **Linux**: Username of the current user 
    
- **Ubuntu**: The hostname of the server
    
- **~:** The current directory, where ~ represents the home directory of the user /home/linux
    
- **$:** The prompt symbol. It denotes the end of the prompt and where the user can input in the terminal
    

> |   |   |
> |---|---|
> ||**Reflection Point: In a scenario where a server has been compromised and the graphical interface is unresponsive, how does proficiency with the Terminal ensure business continuity?**|
> 
> _Model Answer: The Terminal allows for remote SSH access, enabling you to inspect processes, kill malicious tasks, and patch the system even when the GUI is down, reducing downtime and data loss._

Now that you can access the shell, the next step is orienting yourself within the system. Effective movement through directories is a prerequisite for locating logs, configuration files, and forensic artifacts.

## **NAVIGATION**

Incident response often requires traversing deeply nested directories to find specific evidence. Mastering absolute and relative paths ensures you can navigate the filesystem swiftly under pressure.

Navigating the file system is a key part of working with files and different operations in the Linux OS. Let us look at some fundamental commands when navigating the Linux system.

On Linux, every file and directory is under the top-most directory, which is called the “root” directory, but referred to by a single leading slash “/”.

An **absolute path** indicates the location of a directory in relation to this top-level directory.

**Relative paths** refer to directories in relation to the current directory, i.e. for a directory within your current directory, you can reference it without a leading slash. We shall see examples

> |   |   |
> |---|---|
> ||**Easy to Confuse: Absolute vs. Relative Paths**|
> 
> Absolute paths always start with a forward slash `/` (e.g., `cd /etc/systemd`) and work from anywhere in the system. Relative paths do **not** start with a slash (e.g., `cd systemd`) and only work if the folder is inside your current location.

### cd

This command helps you move into directories. Let us use absolute paths

```
ubuntu@ubuntu:~$ cd /etc/systemd
ubuntu@ubuntu:/etc/systemd$
```

While inside the /etc/systemd directory, we can use relative paths to move to folders within our current working directory.

Let us check, using **ls,** the folders and files that are inside our current directory

```
ubuntu@ubuntu:/etc/systemd$ ls
bootchart.conf  journald.conf  logind.conf  network  resolved.conf  system  system.conf  timesyncd.conf  user  user.conf
ubuntu@ubuntu:/etc/systemd$
```

Let us move to a directory using a relative path

```
ubuntu@ubuntu:/etc/systemd$ cd network/
ubuntu@ubuntu:/etc/systemd/network$
```

If we were to use an absolute path, it will be as follows

```
ubuntu@ubuntu:/etc/systemd$ cd /etc/systemd/network/
ubuntu@ubuntu:/etc/systemd/network$
```

You can move back using 2 dots and a slash as follows: **../**

```
ubuntu@ubuntu:/etc/systemd/network$ cd ../
ubuntu@ubuntu:/etc/systemd$
```

One **../** takes you back one directory, **../../** takes you back 2 directories

```
ubuntu@ubuntu:/etc/systemd/network$ cd ../../
ubuntu@ubuntu:/etc$
```

### pwd

This command will show you the current/working directory, which is basically where you currently are.

```
ubuntu@ubuntu:/etc$ pwd
/etc
```

### Viewing Files

The command **less** can be used to view files. It is known as a pager since it allows you to scroll through pages in a file. It continues to run until you issue a **'q'** command, which will exit

Let us open the **/etc/services** file using less

```
less /etc/services
```

You will be able to see a portion of the document which fits your terminal

![](https://cdn.cyberranges.com/public/user/62cfd84524b42e000747e3c1/15f9742c_linux1.png)

You can press the up and down arrow keys to scroll through the pager, or press ctrl + f and ctrl + d for up and down respectively

You can search for text by typing a (forward slash) **/,** followed by the text you want to search and press enter, e.g **/Network** will search for the text Network

![](https://cdn.cyberranges.com/public/user/62cfd84524b42e000747e3c1/6ea93fe0_linux2.png)

You can press **'n'** to go to the next occurrence of the word, or **'N'** to go to the previous occurrence.

Navigation commands are only effective if you understand the underlying structure of the system. We will now examine the Filesystem Hierarchy Standard, which dictates where system files, user data, and temporary files reside.

## **FILESYSTEM AND HIERARCHY STANDARD**

> |   |   |
> |---|---|
> ||**Key Point: "Everything is a File"**|
> 
> In Linux, almost everything is treated as a file, including hardware devices, sockets, and processes. This standard allows security tools to read system memory, hard drives, and network traffic using standard file manipulation commands.

Linux relies on a standardized directory structure known as the Filesystem Hierarchy Standard (FHS). For a security professional, this predictability is vital; it allows you to quickly locate system binaries, configuration files, and potential persistence mechanisms used by attackers.

## **NOTABLE SYMBOLS**

It is important to point out some symbols that you may find useful as you navigate directories on Linux. They can be used in conjunction with different commands such as cd, ls among others:

- / means the root, i.e. the base level, of the directory structure. All other directories stem from it
    
- ~ takes you to your home folder
    
- double dots (**..**) means "go back one level in the directory structure"
    
- single dot (**.**) means "my current location"
    

![](https://cdn.cyberranges.com//public/user/69318465dabdba0ee85a36aa/6c003b7f_linuxCommandSymbols.jpg)

## **TREE STRUCTURE**

The tree structure is how files and folders are organized in the Linux system. Let us navigate to the root directory and view the folders there.

```

ubuntu@ubuntu:~$ cd /
ubuntu@ubuntu:/$ ls -la
total 108
drwxr-xr-x  24 root root  4096 Jul 21 05:28 .
drwxr-xr-x  24 root root  4096 Jul 21 05:28 ..
drwxr-xr-x   2 root root  4096 Jul 21 05:27 bin
drwxr-xr-x   3 root root  4096 Jul 21 05:29 boot
drwxrwxr-x   2 root root  4096 Mar 18  2021 cdrom
drwxr-xr-x  19 root root  4180 Jul 21 05:14 dev
drwxr-xr-x 131 root root 12288 Jul 21 05:29 etc
drwxr-xr-x   3 root root  4096 Mar 18  2021 home
lrwxrwxrwx   1 root root    33 Jul 21 05:28 initrd.img -> boot/initrd.img-4.4.0-210-generic
lrwxrwxrwx   1 root root    32 Jul 21 05:28 initrd.img.old -> boot/initrd.img-4.4.0-21-generic
drwxr-xr-x  22 root root  4096 Mar 18  2021 lib
drwxr-xr-x   2 root root  4096 Jul 21 05:26 lib64
drwx------   2 root root 16384 Mar 18  2021 lost+found
drwxr-xr-x   3 root root  4096 Jul 21 05:49 media
drwxr-xr-x   2 root root  4096 Apr 20  2016 mnt
drwxr-xr-x   2 root root  4096 Apr 20  2016 opt
dr-xr-xr-x 203 root root     0 Jul 21 05:14 proc
drwx------   4 root root  4096 Mar 18  2021 root
drwxr-xr-x  28 root root  1040 Jul 21 06:26 run
drwxr-xr-x   2 root root 12288 Jul 21 05:27 sbin
drwxr-xr-x   2 root root  4096 Jul 21 05:28 snap
drwxr-xr-x   2 root root  4096 Apr 20  2016 srv
dr-xr-xr-x  13 root root     0 Jul 21 06:06 sys
drwxrwxrwt  11 root root  4096 Jul 21 06:25 tmp
drwxr-xr-x  11 root root  4096 Apr 20  2016 usr
drwxr-xr-x  14 root root  4096 Apr 20  2016 var
lrwxrwxrwx   1 root root    30 Jul 21 05:28 vmlinuz -> boot/vmlinuz-4.4.0-210-generic
lrwxrwxrwx   1 root root    29 Jul 21 05:28 vmlinuz.old -> boot/vmlinuz-4.4.0-21-generic
```

There are various important directories that have different functionalities required by the system and the user. We can group these into logical categories:

### 1. System Binaries and Libraries

These directories contain the tools and libraries required for the system to operate.

### /bin

This directory contains the binaries i.e. the applications you use on your system. Many of the commands you find on your system will have their binaries in this folder, or other folders which also contain binaries.

In the above example, we can see that /bin is a symbolic link that points to the /usr/bin folder.

**Hint:** you can use the **whereis** [COMMAND] command to view where the binaries of a command and its man page are located. e.g whereis ls

### /sbin

This contains the executables that are meant to be used by the root user, especially in the administration of system-related tasks.

### /lib

These folders contain the libraries that are needed to execute the binaries in the /bin and other binary locations. Libraries may also be stored in other locations.

### /usr

Usually contains the largest share of data on a system. It is an important directory as it contains all the user binaries, their documentation, libraries, header files,

- **/usr/local** is used to store applications which have been installed locally.
    
- **/usr/bin** - in many distributions, which is where binaries are actually stored, and other binary locations such as /bin only act as links to this directory.
    

### /opt

This directory is used to hold data about packages that you compile in your system. It will have a subdirectory that shows the name of the program, and may further have subdirectories, for example,

to hold libraries (/opt/my-package/lib) or binaries (/opt/my-package/bin) that are provided by your custom package. Additionally, applications do not have to be stored in this location, as there are other possible locations such as the /usr/local as we shall see.

### /boot

This contains files that are required by the system when it is booting up. You clearly should not mess up with this directory.

### 2. Runtime and Virtual Filesystems

These directories interface directly with the kernel and hardware; they are often virtual and exist only while the system is running.

### /dev

This directory contains the device files. If you plug in a device to your computer, you will most likely see it generating a file for itself in this folder.

### /proc

The “/proc” directory houses hardware information and ongoing process information

Below is some of the information that we can find in this directory:

- **/proc/cpuinfo** - Identifies the type of processor used by the system
    
- **/proc/meminfo** - Shows the RAM-related information from the system
    
- **/proc/mounts** - Shows a list of all mounts in the system
    

### **/sys**

The /sys directory is an interface to the kernel. It provides a filesystem-like view of information and configuration settings that the kernel provides like the /proc

### /run

Running applications may store data here for their own temporary use while they are running. It will be lost on reboot.

### 3. Configuration and User Data

These directories store system configs, user files, and variable data.

### /etc

This folder contains configuration files. When an application is installed on the system, it will most often save its configuration files in this folder.

> Errors in files like `/etc/fstab` or `/etc/ssh/sshd_config` can render the system unbootable or inaccessible. Always backup configuration files (e.g., `cp config config.bak`) before editing them.
> 
> |   |   |
> |---|---|
> ||**Watch out for this: Modifying Configuration Files**|

That said, messing up with the configuration files in this folder can cause the system to behave in an unintended way.

### /home

This contains the home folders for the users in the system, except the **root** user, whose home folder is /root. For example, the user analyst has their home folder as /home/analyst.

On Linux, the ~ means the user's home folder.

```

ubuntu@ubuntu:/$ cd ~ 
ubuntu@ubuntu:~$ pwd
/home/ubuntu
```

### /root

This is the home folder of the root user. Note that it is in its own separate location from the home holders of the other users.

### /var

This is used for storing variable data files. For example:

- **/var/log** is used to store logs by different applications.
    
- **/var/spool** - used by the printer for spooling
    

> |   |   |
> |---|---|
> ||**Reflection Point: During an incident response, why would the /var/log and /tmp directories be among the first locations a forensic analyst investigates?**|

_Model Answer: /var/log contains records of system and application activities (auth logs, syslog), while /tmp is often used by malware to store temporary execution scripts because it is world-writable._

### /media

Removable devices such as USB storage disks and CD-ROMs are mounted on subdirectories in the /media/ directory when you attach them. These subdirectories are usually created automatically, but you may also mount the devices physically.

### /mnt

The “/mnt” directory is used for long-term mounts. For example, if I were to add another SSD to a system, you may set up a permanent mount point for it in the “/mnt” directory

You are encouraged to research other directories and see what functionality they entail.

![](https://cdn.cyberranges.com//public/user/69318465dabdba0ee85a36aa/52c21774_LinuxTreeStructure.png)

## **CONCLUSION**

We have come to the end of this scenario, introducing some basic Linux concepts. In this session, you have navigated the interface between the user and the kernel, utilized the shell for system commands, and mapped the filesystem hierarchy.

These foundational skills are critical for understanding where data resides and how the system executes processes—knowledge that is directly applicable to system hardening, forensic analysis, and advanced administration. Part 2 of this scenario will build upon this architecture to cover permission management and process control.