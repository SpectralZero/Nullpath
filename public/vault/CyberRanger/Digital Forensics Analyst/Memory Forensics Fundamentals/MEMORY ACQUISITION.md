A memory dump (also known as a core dump or system dump) is a snapshot capture of computer memory data from a specific instant. A memory dump can contain valuable forensics data about the state of the system before an incident, such as a crash or security compromise. Memory dumps contain RAM data that can be used to identify the cause of an incident and other key details about what happen. Memory acquisition (i.e., capturing, dumping, and sampling) involves copying the contents of volatile memory to non-volatile storage.

This is arguably one of the most important and precarious steps in the memory forensics process.

## **FACTORS TO CONSIDER BEFORE ACQUIRING MEMORY**

![](https://cdn.cyberranges.com/public/user/6221bddd7733a30007ff04c7/9e02e5fe_Screenshotfrom2022-03-1810-15-45.png)

## For This Tutorial, we will stick to Software based acquisition.

Where the factors will include :

- **Remote versus local**: Do you (or a fellow investigator) have physical access to the target system(s)? A case can quickly become complicated if the computer is located in another state or country. Also, you might encounter situations in which the target is a server with no keyboard or monitor attached, sitting in a security or network operations center. In these situations, remote acquisition (over the network) might be your only option.
    
- **Cost**: Do you have budgetary restrictions on the acquisition software you can buy? Obviously, the restriction will affect which tools are available to you.
    
- **Format**: Do you require memory in a specific file format?
    
- **CLI versus GUI**: Do you prefer command-line or graphical user interface (GUI) tools? There is a common bias that GUI tools leave a larger footprint on the target and have a larger attack surface area, so they’re bad for forensic acquisitions. However, a well-written GUI produces far less noise than a poorly written command-line tool. Also, you might not have console access or Virtual Network Computing (VNC)/ Remote Desktop Protocol (RDP) services on which to run GUI applications.
    
- **Acquisition versus runtime interrogation**: Do you need a full physical memory dump or just the ability to determine the running processes, network connections, and so on? Do you need to continuously poll the system for changes? In corporate
    
    environments with hundreds or thousands of systems, it’s not practical to acquire full memory dumps just to check for the existence of a particular indicator. Instead, you can perform a quick sweep throughout the enterprise, checking a few specific areas of memory on each machine.
    

## **WINDOWS MEMORY ACQUISITION**

Obtaining a memory capture from machines can be done in numerous ways, however, the easiest method will often vary depending on what you're working with. For example, live machines (turned on) can have their memory captured with one of the following tools:

- FTK Imager (GUI)
    
- Redline (GUI)
    
- DumpIt.exe ( win32dd.exe / win64dd.exe )(CLI)
    
- WinPmem(CLI)
    

### **FTK IMAGER**

### Overview

FTK Imager in full stands for Forensic Toolkit Imager. This is a windows commercial GUI forensic imaging software used by law enforcement around the world.

### Features & Capabilities

- Data Preview & Imaging. FTK® Imager is a data preview and imaging tool that lets you quickly assess electronic evidence to determine if further analysis with a forensic tool such as Forensic Toolkit (FTK®) is warranted.
    
    Perfect Copies & Forensic Images.
    
- Hash Reports.
    
- Image Mounting.
    

## **REDLINE**

### Overview

Redline is a free endpoint security tool provided by FireEye, it provides host investigative capabilities to users to find signs of malicious activity through memory and file analysis.

## **DUMPIT.exe**

### Overview

DumpIt is a fusion of two trusted tools, win32dd and win64dd, combined into one executable. Provided to a non-technical user using a removable USB drive.

The person needs to simply double-click the DumpIt executable and allow the tool to run. DumpIt will then take the snapshot of the host’s physical memory and save it to the folder where the DumpIt executable was located.

## **WinPmem**

### Overview

WinPmem is an open source multi-platform a tool developed by Velocidex, the same team behind Rekall Forensics, The Tool used to reside within Rekall repositories but was later moved to a stand-alone repository to allow community contributions etc.

## Description

WinPmem is a physical memory acquisition tool with the following features:

- Open source
    
- Support for WinXP - Win 10, x86 + x64. The WDK7600 can be used to include Win XP support. As default, the provided WinPmem executables will be compiled with WDK10, supporting Win7 - Win10, and featuring more modern code.
    
- Three different independent methods to create a memory dump. One method should always work, even when faced with kernel mode rootkits.
    
- Raw memory dump image support.
    
- A read device interface is used instead of writing the image from the kernel like some other imagers. This allows us to have complex userspace imager (e.g. copy across network, hash etc), as well as run analysis on the live system (e.g. can be run directly on the device).
    

### How to use

There are two WinPmem executables: `winpmem_mini_x86.exe` and `winpmem_mini_x64_rc2.exe` Both versions contain both drivers (32 and 64 bit versions).

The mini in the binary name refers to this imager being a plain, simple imager - it can only produce images in RAW format.

In the past, we there used to be a WinPmem imager based on AFF4, but it is yet to be updated to the new driver.

In this scenario, we will use the winpmem_mini_x64_rc2.exe version.

### winpmem_mini_x64.exe (stand-alone executable)

This program is easiest to use for incident response since it requires no other dependencies than the executable itself. The program will load the correct driver (32 bit or 64 bit) automatically and is self-contained.

The winpmem_mini_x64.exe, have been downloaded and stored under Downloads folder.

When you want to find more options or help regarding winpmem_mini_x64.exe: On Servers Section, Access the Windows node named **Acquisition** and open CMD as Administrator, cd to Downloads folder by running the following command,

```
cd ..\..\Users\admin\Downloads
```

Then run the winpmem_mini_x64.exe executable.

```
winpmem_mini_x64_rc2.exe
```

Output from the above command.

```
C:\Users\admin\Downloads>winpmem_mini_x64_rc2.exe
WinPmem64
Winpmem - A memory imager for windows.
Copyright Michael Cohen (scudette@gmail.com) 2012-2014.

Version 2.0.1 Oct 13 2020
Usage:
  winpmem_mini_x64_rc2.exe [option] [output path]

Option:
  -l    Load the driver and exit.
  -u    Unload the driver and exit.
  -d [filename]
        Extract driver to this file (Default use random name).
  -h    Display this help.
  -w    Turn on write mode.
  -0    Use MmMapIoSpace method.
  -1    Use \\Device\PhysicalMemory method (Default for 32bit OS).
  -2    Use PTE remapping (AMD64 only - Default for 64bit OS).

NOTE: an output filename of - will write the image to STDOUT.

Examples:
winpmem_mini_x64_rc2.exe physmem.raw
Writes an image to physmem.raw
```

To acquire memory, run the following commands as Administrator with the file name of the dump i.e. analyst.raw as shown below;

```
winpmem_mini_x64_rc2.exe analyst.raw
```

![](https://cdn.cyberranges.com/public/user/6221bddd7733a30007ff04c7/4b7811ea_winpmem.png)

The above command writes a raw image to `analyst.raw` and saves it in the same location as the executable, using the default method of acquisition(in our case being `-2` since we are using a 64bit machine.

List the files to check whether the image file has been saved by running `dir` command.

```
dir
```

You will be able to see a raw image named analyst.raw as shown in the screenshot below;

![](https://cdn.cyberranges.com/public/user/6221bddd7733a30007ff04c7/a05e03fd_analyst.png)

By default, The driver will be automatically unloaded after the image is acquired! Hence, no need to include the parameter in our capture.

## **LINUX MEMORY ACQUISITION**

### TOOLS

Unlike on Windows, when it comes to Linux memory acquisition, there are no usable graphical memory acquisition tools.

For this scenario, we will stick to the two most commonly used Command line tools to acquire volatile memory, namely **LiME** and **AVML.** Use the node named Analyst.

## **LIVE MEMORY ACQUISITION USING LiME**

LiME (Linux Memory Extractor) is a Loadable Kernel Module (LKM) which allows for volatile memory acquisition from Linux and Linux-based devices, such as Android. This makes LiME unique, as it is the first tool that allows for full memory captures on Android devices. It also minimizes its interaction between user and kernel space processes during acquisition, which allows it to produce memory captures that are more forensically sound than those of other tools designed for Linux memory acquisition – Lime.

## Features

- Full Android memory acquisition.
    
- Acquisition over network interface.
    
- Minimal process footprint.
    
- Hash of dumped memory.
    

### **INSTALLING THE REQUIRED DEPENDENCIES**

For RHEL

Install the package dependencies by running the commands below;

> **The following commands are for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design.**

```
$ yum install kernel-headers kernel-devel gcc elfutils-libelf-dev part of the Malware Traffic analysis  series and focuses onel make git libdwarf-tools python2-devel.x86_64 -y
```

### Building LiME

Download LiME by running the following commands;

> **The following commands are for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design.**

```
git clone https://github.com/504ensicsLabs/LiME.git
```

The output will be as shown below;

![](https://cdn.cyberranges.com/public/user/6221bddd7733a30007ff04c7/ac052a20_silensec-analyst-LiME-src.png)

### Build the LiME kernel module

Access the location of the files by running the following command;

```
cd /home/silensec/LiME/src
```

Run the `make` command inside the `src` directory as shown below.

```
make
```

This creates a kernel module with a .ko extension. Ideally, the `lime.ko` file will be renamed using the format `lime-<your-kernel-version>.ko` at the end of `make` as shown below;

![](https://cdn.cyberranges.com/public/user/6221bddd7733a30007ff04c7/99a61a89_limemake.png)

Now it's time to load the kernel module to acquire the system memory. First become the root users.

```
silensec@analyst:~/LiME/src$ sudo su -
[sudo] password for silensec: 
```

Then navigate back to our directory that has LIME.

```
root@analyst:~# cd /home/silensec/LiME/src/
root@analyst:/home/silensec/LiME# 
```

Execute the following commands to load the module and acquire the memory

```
insmod lime-5.4.0-1020-kvm.ko "path=/home/silensec/analyst.mem format=lime"
```

The `insmod` command helps load the kernel module. Once loaded, the module reads the primary memory (RAM) on your system and dumps the memory's contents to the file and location provided in the `path` directory on the command line. Another important parameter is `format`; keep the format `lime`

When you list the files you will notice the analyst.mem file dumped as shown below;

```
root@analyst:/home/silensec/LiME/src# ls -lh /home/silensec/analyst.mem 
-r--r--r-- 1 silensec silensec 2.0G Jun 27 11:14 /home/silensec/analyst.mem
```

The file given to `path`gets created, and the size should be of the same size as the Physical memory size(RAM) on the target system.

If the module was already loaded, you will get an error. You can check or verify if the module has been loaded using the `lsmod` command:

```
root@analyst:/home/silensec/LiME/src# lsmod | grep lime
lime                   12288  0
```

Once done, you can remove the loaded kernel module using the `rmmod lime` command.

Since it's collected under user root, one needs to change ownership to avoid a `permission denied` error while trying to access or analyse it.

This can be done by running the command below;

```
sudo chown silensec:silensec /home/silensec/analyst.mem
```

List the file to check whether the permission has been successfully changed.

Go back to the home directory /home/silensec/ and list to check the permission of the file analyst.mem.

```
cd /home/silensec/
ls -lah
```

The output should be as shown on the screenshot below;

![](https://cdn.cyberranges.com/public/user/6221bddd7733a30007ff04c7/8017985e_chown.png)

## **LIVE MEMORY ACQUISITION USING AVML**

AVML - Acquire Volatile Memory for Linux is a Portable volatile memory acquisition tool written in Rust, developed by Brian Casewell for Microsoft.

AVML can be used to acquire memory without knowing the target OS distribution or kernel, as it doesnt require on target compilation.

## Features

- Save recorded images to external locations via Azure Blob Store or HTTP PUT.
    
- Automatic Retry (in case of network connection issues) with exponential back off for uploading to Azure Blob Store.
    
- Optional page level compression using Snappy.
    
- Uses LiME output format (when not using compression).
    

AVML tries to acquire memory from the following memory sources:

- /dev/crash
    
- /proc/kcore
    
- /dev/mem
    

In order to use it, one needs to download it from the following source;  
  
`https://github.com/microsoft/avml`

> **The following commands are for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design. The avml has already been uploaded.**

Run the following command to download it from the source

```
wget https://github.com/microsoft/avml/releases/download/v0.7.0/avml
```

When you list the files you will be able to see a file avml downloaded as shown in the screenshot below;

```
ls
```

![](https://cdn.cyberranges.com/public/user/6221bddd7733a30007ff04c7/17ba0186_fromrelease.png)

AVML is compiled binary comes as a plug and play. Using it, the user just needs to run the binary as root, and it will capture the Physical memory and dump it in a lime supported format.

Do not use the `--compress` option when acquiring memory, The compressed file cannot be analyzed using Volatility as one would have to decompress to properly analyze it.

> **The following commands are for reference purposes only. The memory location required are not available on this node.**

To acquire memory using avml:

```
root@analyst:/home/silensec# cd /home/silensec/
root@analyst:/home/silensec# ./avml output.lime
```

If avml isn't able to find the memory location, it will output this as shown below;

![](https://cdn.cyberranges.com/public/user/6221bddd7733a30007ff04c7/ada78f13_silensec-analyst-.png)

# **CONCLUSION**

After completing this scenario, you should have a good understanding of various tools to go for use when in need of acquiring volatile memory from a machine in question.