
## **INTRODUCTION**

Let's start off with a small introduction to the tool and what exactly it does and why we would need it:

- Memory forensics(volatile memory) is done to a system that was life and the investigator managed to grab a copy of the memory snapshot at the current time, this would and can help us investigate a few things, including, processes, files, IP addresses(network information) , user information heck even dump some passwords, the list is huge!!
    
- This would help an investigator find patterns as to how/who attacked the system or they navigated, also find how malware infected a system too, etc. the possibilities are so many we wouldn't be able to cover them here, however, take a look at volatility's wiki and read more.
    

> - This scenario is based on a CTF which is based on a memory dump from a windows machine.
>     
> - The setup on this is actually very simple, seeing we will be focusing on one tool, Volatility (GitHub). Volatility supports Linux, macOS, and Windows. Volatility is a terminal(CMD) based application, meaning you have to run it via the terminal (the GUI version Volatility WorkBench can also be used but wont be covered here seeing its windows based GUI).
>     

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI and ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Server|**192.168.125.85**|Ubuntu|password|

For VPN access steps see the Rules section.

## **INSTALLING VOLATILITY**

Volatility can be installed from the official repository on Ubuntu 18. 

> Note: The following command is for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design. Volatility has already been installed.

```
# apt install volatility -y
```

The above command installs additional packages which are dependencies of the Volatility tool:

Validate volatility installation by running the following command which outputs the tool usage command options:

```
# volatility --help
```

Sample Output:

![](https://cdn.cyberranges.com/public/user/600577f1006f57000689cc03/c311ece6_V1.png)

## **LABS SET UP**

This scenario will be using **MemLabs** cloned from https://github.com/stuxnet999/MemLabs. The labs contain the CTF memory images as referenced earlier.

> Note: The following command is for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design. The labs have already been cloned located at /home/admin/labs/MemLab.

```
# git clone https://github.com/stuxnet999/MemLabs.git
```

The scenario will head start on the first lab, Lab 1:

_According to ReadMe, this is the easiest of them all, and currently what i would urge all beginners to start from, starting from this will show you a clear path to how memory forensics work, and best of all an easier approach to what sometimes may be a huge learning curve, note also we will be learning about the tool more than the CTF itself which is crucial._

## **MEMORY FORENSICS STEPS**

### STEP 1: Change the directory to the first Lab:

```
# cd /home/ubuntu/labs/MemLabs/Lab\ 1
```

Check the contents of the README.md for lab challenge description and challenge instructions. 

```
# cat README.md 
```

The readme file indicates the location of the image and pretty much where to download it. 

> Note: The image file has been downloaded and is located in the Lab 1 directory.

The Lab 1 readme indicates the MD5 hash value of the memory dump as **b9fec1a443907d870cb32b048bda9380.** Validate the hash value of the above-downloaded image before proceeding:

![](https://cdn.cyberranges.com/public/user/600577f1006f57000689cc03/68bafa0f_v11.png)

### Step 2: Identity Which Profile to Use

We use plugins available on volatility to interact and manage the image, our first interaction is to identify which profile to use by first identifying what type of image and which system:

```
# volatility -f MemoryDump_Lab1.raw imageinfo
```

Output:

![](https://cdn.cyberranges.com/public/user/600577f1006f57000689cc03/a0dc66f7_V2.png)

### Step 3: Kdgb Scan

The KDBG is a structure maintained by the Windows kernel for debugging purposes. It contains a list of the running processes and loaded kernel modules. It also contains some version information that allows you to determine if a memory dump came from a Windows XP system versus Windows 7, what Service Pack was installed, and the memory model (32-bit vs 64-bit). 

Say you have a raw image with the profile Windows 7 SP2 etc, but doesn't show any processes from Pslist (another plugin), so we proceed ahead and use the first profile suggested : (on our case we do not need KDBG) but here's how to do it anyway):

```
# volatility -f MemoryDump_Lab1.raw --profile=Win7SP1x64 kdbgscan
```

Output:

![](https://cdn.cyberranges.com/public/user/600577f1006f57000689cc03/d3535f99_v3.png)

### Step 4: List Processes Captured

Basically, as noted PSLIST shows a list of processes on the captured memory image of applications that were running on the system as per the image collection:

```
# volatility -f MemoryDump_Lab1.raw --profile=Win7SP1x64 pslist
```

Output:

![](https://cdn.cyberranges.com/public/user/600577f1006f57000689cc03/c7973759_v4.png)

### Step 5: Show Hidden and/or Unlinked Processes

Show hidden(injected) and or unlinked processes, an example on our CTF:

```
# volatility -f MemoryDump_Lab1.raw --profile=Win7SP1x64 pstree
```

Output:

![](https://cdn.cyberranges.com/public/user/600577f1006f57000689cc03/332d2093_v5.png)

So what stands out:   (most are system apps/services) so we ignore them, I suspect DumpIT.exe is not relevant for now (might be a dumping tool for the memory) but this will be last for me to run and check ...

cmd.exe                  PID  1984

mpsaint.exe            PID  2424

Winrar.exe               PID  1512

Now let's see what command launched this app in question.

### Step 6: Investigate Commands That Launched Applications

We use the PIDs from which we suspect the process seems to have been initiated:

```
volatility -f MemoryDump_Lab1.raw --profile=Win7SP1x64 cmdline -p 1984,2424,1512
```

Output:

![](https://cdn.cyberranges.com/public/user/600577f1006f57000689cc03/dc131ab6_v6.png)

Trying with the console:

```
# volatility -f MemoryDump_Lab1.raw --profile=Win7SP1x64 consoles
```

Output:        

![](https://cdn.cyberranges.com/public/user/600577f1006f57000689cc03/88a5e9f2_v7.png)

The console command shows that within the CMD console the process: **St4G3$1** was initiated with the above-bolded output (**ZmxhZ3t0aDFzXzFzX3RoM18xc3Rfc3Q0ZzMhIX0=**).