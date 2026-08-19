## **INTRODUCTION**

Memory Forensics refers to the analysis of volatile data in a computer's **memory dump**. We are going to use Volatility as our tool for analysis. This scenario is based on memory forensics of windows machine memory dumps.

This scenario is based on analyzing windows operating system memory dumps using volatility. The assessment is based on finding the hidden flags within the memory dumps. You can access the server through the web shell or ssh. To use kali for GUI click on the open web console icon.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Ubuntu/Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI and ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Ubuntu Serve|192.168.125.97|student|password|
|Kali Linux:|192.168.125.96|kali|hacker|

For VPN access steps see the Rules section.

> Memory dumps are located under /home/student/MemLabs/Labs. All examples used below-utilized Lab0.

## **MEMORY DUMP ANALYSIS**

We'll be analyzing the memory dump file (challenge.raw) using **Volatility 2.6** as it is best suited to our needs. All the labs in the repository can be solved using Volatility 2.

The very first thing that anyone needs to know before proceeding to forensic analysis of a memory dump is to determine the **profile** to be used.

The profile tells us the OS of the system or computer from which the dump was extracted. Volatility has a built-in plugin to help us determine the profile of the dump called **imageinfo.** Most often this command is used to identify the operating system, service pack, and hardware architecture (32 or 64 bit), but it also contains other useful information such as the DTB address and time the sample was collected.

navigate to  
  
`cd /home/student/MemLabs/Labs/Lab0`

in the above directory, Run

```
volatility -f Challenge.raw imageinfo 
```

![](https://cdn.cyberranges.com/public/user/605ac1a68ab2940006e9bcb9/1bbc4122_K1.png)

As you can see, volatility provides a lot of suggestions as to which profile you should use. In some cases, all of the suggested profiles may not be correct. To help get over this barrier, you may use another plugin called **kdbgscan**. As far as this challenge is concerned, using kdbgscan isn't required.

As forensic analysts, one of the most important things we would like to know from a system during analysis would be:

- Active processes
    
- Commands executed in the shell/terminal/Command prompt
    
- Hidden processes (if any) or Exited processes
    
- Browser History (This is very much subjective to the scenario involved)
    
    And many more
    

### **CHALLENGE 1**

### Access the memory dump stored in /home/student/MemLabs/Labs/Lab1 and answer the following questions on the mission:

1. What is the volatility framework version in use?
    
2. When was this image created in UTC time format (yyyy-mm-dd hh:mm:ss)
    
3. After running the imageinfo plugin, how many profiles were suggested?
    

To list the active or running processes, we use the help of the plugin **pslist**. This plugin does not detect hidden or unlinked processes (but **psscan** can do that).

```
volatility -f Challenge.raw --profile=Win7SP1x86 pslist             
```

![](https://cdn.cyberranges.com/public/user/605ac1a68ab2940006e9bcb9/78d116ae_k2.png)

Executing this command gives us a list of processes that were running when the memory dump was taken. The output of the command gives a fully formatted view which includes the name, PID, PPID, Threads, Handles, start time etc.

Observing closely, we notice some processes which require some attention.

- cmd.exe - This is the process responsible for the command prompt. Extracting the content from this process might give us the details as to what commands were executed in the system
    
- DumpIt.exe - This process was used by me to acquire the memory dump of the system.
    
- explorer.exe - This process is the one that handles the File Explorer.
    

## **CHALLENGE 2**

### Access the memory dump stored in /home/student/MemLabs/Labs/Lab0 and answer the following questions on the mission:

1. What's the process ID of the lsass.exe
    
2. Which process name is associated with the process ID 480
    

Since we have seen that cmd.exe was running, let us try to see if there were any commands executed in the shell/terminal.

For this, we use the **cmdscan** plugin. The **cmdscan** plugin searches the memory of csrss.exe on XP/2003/Vista/2008 and conhost.exe on Windows 7 for commands that attackers entered through a console shell (cmd.exe).

```
volatility -f Challenge.raw --profile=Win7SP1x86 cmdscan
```

![](https://cdn.cyberranges.com/public/user/605ac1a68ab2940006e9bcb9/ecbedadd_k3.png)

From the above output above, a python file was executed. The executed command was `C:\Python27\python.exe C:\Users\hello\Desktop\demon.py.txt`

So our next step would be to check if this python script sent any output to **stdout**.

For this, we use the **consoles** plugin. Similar to cmd scan the consoles plugin finds commands that attackers typed into cmd.exe or executed via backdoors. However, instead of scanning for COMMAND_HISTORY_,_ this plugin scans for CONSOLE_INFORMATION. The major advantage to this plugin is it not only prints the commands attackers typed, but it collects the entire screen buffer (input and output). For instance, instead of just seeing "dir", you'll see exactly what the attacker saw, including all files and directories listed by the "dir" command.

```
volatility -f Challenge.raw --profile=Win7SP1x86 consoles                                                                                                                                          
```

![](https://cdn.cyberranges.com/public/user/605ac1a68ab2940006e9bcb9/f4edcafb_k4.png)

We see that a certain string `335d366f5d6031767631707f` has been written out to **stdout**. Now as one might observe, this is a **hex-encoded** string. Once we try to revert out the hex encoding, we get a gibberish text.

Previously, we tried to deduce some clues from the challenge description. The first one was something with the word "environment". There are certain system determined variables called **Environment variables**

To view the environment variables in a system, use the **envars** plugin. **envars** is used display a process's environment variables. Typically this will show the number of CPUs installed and the hardware architecture, the process's current directory, temporary directory, session name, computer name, user name, and various other interesting artifacts.

Going down the output, we see a strange variable by the name **Thanos** , the value of the variable is `xor and password`.

```
 volatility -f Challenge.raw --profile=Win7SP1x86 envars
```

![](https://cdn.cyberranges.com/public/user/605ac1a68ab2940006e9bcb9/4e47632f_k6.png)

So far, we have 3 outputs in total:

- The gibberish text resulted from reverting the hex-encoded string
    
- Xor
    
- Password
    

Well, the next part is `password`. Using volatility, we can extract the NTLM password hashes using the **hashdump** plugin.

```
volatility -f Challenge.raw --profile=Win7SP1x86 hashdump
```

![](https://cdn.cyberranges.com/public/user/605ac1a68ab2940006e9bcb9/8d24ea29_k5.png)

The password hash we have to decrypt it `101da33f44e92c27835e64322d72e8b7`.

We can use online NTLM hash-cracking websites.

Another important concept is the ability to detect files in a memory dump. To achieve this, we use filescan, dumpfiles plugins

Filescan is used to scan for files while dumpfiles is used to dump any file identified during the scan: under `/home/student/MemLabs/Labs/Lab1`

To scan for file:

```
volatility -f MemoryDump_Lab1.raw --profile=Win7SP1x64 filescan
```

![](https://cdn.cyberranges.com/public/user/605ac1a68ab2940006e9bcb9/0d748bfc_k7.png)

## CHALLENGE 3

### Access the memory dump stored in /home/student/MemLabs/Labs/Lab1 and answer the following questions on the mission:

1. After running the consoles plugin, identify the base64 string generated
    
2. The cmd command was executed. During its execution, a variable was assigned to it. What was the variable name?
    
3. What is the NTLM hash for Allisas' account?
    
4. What is the plain text password for Allisas' account
    
5. Dump all of the files associated with the Winrar process. What's the flag in the zipped file?