This section explains how to find the profile of a Windows/Linux memory dump with Volatility. The process differs according to the operating system (Windows, Linux, MacOSX).

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with an Analyst VM with the needed files under `/home/silensec/Lab/` with the Windows Demo File in `/home/silensec/Lab/Demo/`

and the Challenges in `/home/silensec/Lab/Windows` and `/home/silensec/Lab/Linux`

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|analyst|192.168.125.133|silensec|password|

###   
  
PROFILE

A profile is a collection of the VTypes, overlays, and object classes for a specific operating system version and hardware architecture (x86, x64, ARM). In addition to these components, a profile also includes the following:

- **Metadata**: Data such as the operating system’s name (i.e., “windows”, “mac”, or “Linux”), the kernel version, and build numbers
    
- **System call information**: Indexes and names of system calls
    
- **Constant values**: Global variables that can be found at hard-coded addresses, in some operating systems
    
- **Native types**: Low-level types for native languages (usually C), including the sizes for integers, longs e.t.c.
    
- **System map**: Addresses of critical global variables and functions (Linux and Mac only)
    

Each profile has a unique name, usually derived from the operating system’s name, version, service pack, and architecture. For example, Win7SP1x64 is the name of the profile for a 64-bit Windows 7 Service Pack 1 system.

### IDENTIFY THE PROFILE FOR WINDOWS ON VOLATILITY2

Access the Windows Demo file in the following file path: `/home/silensec/Lab/Demo/`

```
$ cd /home/silensec/Lab/Demo/
```

Run the following command to get the suggested profiles of the image.

```
vol.py -f wcry.raw imageinfo
```

```
silensec@analyst:~/Lab/Demo$ vol.py -f wcry.raw imageinfo
Volatility Foundation Volatility Framework 2.6.1
INFO    : volatility.debug    : Determining profile based on KDBG search...
          Suggested Profile(s) : WinXPSP2x86, WinXPSP3x86 (Instantiated with WinXPSP2x86)
                     AS Layer1 : IA32PagedMemory (Kernel AS)
                     AS Layer2 : FileAddressSpace (/home/silensec/wcry.raw)
                      PAE type : No PAE
                           DTB : 0x39000L
                          KDBG : 0x8054cf60L
          Number of Processors : 1
     Image Type (Service Pack) : 3
                KPCR for CPU 0 : 0xffdff000L
             KUSER_SHARED_DATA : 0xffdf0000L
           Image date and time : 2017-05-12 21:26:32 UTC+0000
     Image local date and time : 2017-05-13 02:56:32 +0530
```

### IMAGEINFO COMMAND

Most often this command is used to identify the operating system, service pack, and hardware architecture (32 or 64-bit), but it also contains other useful information such as the DTB address and time the sample was collected.

The `imageinfo` output tells you the suggested profile that you should pass as the parameter to `--profile=PROFILE`when using other plugins. There may be more than one profile suggestion if profiles are closely related. It also prints the address of the KDBG (short for `KDDEBUGGERDATA64`) structure that will be used by plugins like pslist and modules to find the process and module list heads, respectively. In some cases, especially larger memory samples, there may be multiple KDBG structures. Similarly, if there are multiple processors, you'll see the KPCR address and CPU number for each one.

Plugins automatically scan for the KPCR and KDBG values when they need them. However, you can specify the values directly for any plugin by providing `--kpcr=ADDRESS` or `--kdbg=ADDRESS`. By supplying the profile and KDBG (or failing that, KPCR) to other Volatility commands, you'll get the most accurate and fastest results possible.

### KDBGSCAN COMMAND

As opposed to, `imageinfo` which simply provides profile suggestions, `kdbgscan` is designed to positively identify the correct profile and the correct KDBG address (if there happen to be multiple). This plugin scans for the `KDBGHeader` signatures linked to Volatility profiles and applies sanity checks to reduce false positives. When we run the command as shown below, we will be able to get the KDBG address and the profile.

```
vol.py -f wcry.raw kdbgscan
```

```
silensec@analyst:~/Lab/Demo$ vol.py -f wcry.raw kdbgscan
Volatility Foundation Volatility Framework 2.6.1
**************************************************
Instantiating KDBG using: Kernel AS WinXPSP2x86 (5.1.0 32bit)
Offset (V)                    : 0x8054cf60
Offset (P)                    : 0x54cf60
KDBG owner tag check          : True
Profile suggestion (KDBGHeader): WinXPSP3x86
Version64                     : 0x8054cf38 (Major: 15, Minor: 2600)
Service Pack (CmNtCSDVersion) : 3
Build string (NtBuildLab)     : 2600.xpsp_sp3_qfe.130704-0421
PsActiveProcessHead           : 0x805614d8 (20 processes)
PsLoadedModuleList            : 0x8055b340 (101 modules)
KernelBase                    : 0x804d7000 (Matches MZ: True)
Major (OptionalHeader)        : 5
Minor (OptionalHeader)        : 1
KPCR                          : 0xffdff000 (CPU 0)

**************************************************
Instantiating KDBG using: Kernel AS WinXPSP2x86 (5.1.0 32bit)
Offset (V)                    : 0x8054cf60
Offset (P)                    : 0x54cf60
KDBG owner tag check          : True
Profile suggestion (KDBGHeader): WinXPSP2x86
Version64                     : 0x8054cf38 (Major: 15, Minor: 2600)
Service Pack (CmNtCSDVersion) : 3
Build string (NtBuildLab)     : 2600.xpsp_sp3_qfe.130704-0421
PsActiveProcessHead           : 0x805614d8 (20 processes)
PsLoadedModuleList            : 0x8055b340 (101 modules)
KernelBase                    : 0x804d7000 (Matches MZ: True)
Major (OptionalHeader)        : 5
Minor (OptionalHeader)        : 1
KPCR                          : 0xffdff000 (CPU 0)
```

  
  
The verbosity of the output and number of sanity checks that can be performed depends on whether Volatility can find a DTB, so if you already know the correct profile (or if you have a profile suggestion from imageinfo), then make sure you use it.

### IDENTIFY THE PROFILE FOR WINDOWS USING VOLATILITY 3

In volatility3 `profiles` have been replaced with symbols and the `imageinfo` command has also been replaced with `windows.info`

For example, we can run the below command to check the symbol for the same image we used with volatility2 under `/home/silensec/Lab/Demo`

```
vol -f wcry.raw windows.info
```

```
silensec@analyst:~/Lab/Demo$ vol -f wcry.raw windows.info
Volatility 3 Framework 2.0.3
Progress:  100.00               PDB scanning finished                                                                                              
Variable        Value

Kernel Base     0x804d7000
DTB     0x39000
Symbols file:///home/silensec/.local/lib/python3.8/site-packages/volatility3/symbols/windows/ntoskrnl.pdb/423320282DB842E7BA2B0BFC86A84D75-2.json.xz
Is64Bit False
IsPAE   False
layer_name      0 WindowsIntel
memory_layer    1 FileLayer
KdDebuggerDataBlock     0x8054cf60
NTBuildLab      2600.xpsp_sp3_qfe.130704-0421
CSDVersion      3
KdVersionBlock  0x8054cf38
Major/Minor     15.2600
MachineType     332
KeNumberProcessors      1
SystemTime      2017-05-12 21:26:32
NtSystemRoot    C:\WINDOWS
NtProductType   NtProductWinNt
NtMajorVersion  5
NtMinorVersion  1
PE MajorOperatingSystemVersion  5
PE MinorOperatingSystemVersion  1
PE Machine      332
PE TimeDateStamp        Thu Jul  4 02:58:58 2013
```

While the output has greatly changed due to the variation of the commands, we can still see some similarities between the two commands.

### IDENTIFY THE PROFILE FOR LINUX

> **Note: For this tutorial, a memory dump of the analyst machine has already been taken and can be found under the /home/silensec/Lab directory. This was collected via LiME tool.**

Unlike in Windows memory forensics with volatility, Volatility does not support a wide range of Linux profiles and often: analysts have to create custom profiles and import them to volatility so that they can proceed with analysis.

In our case, we have collected a memory dump of the analyst machine that we will use to demonstrate how an analyst can create and use a Linux profile.

This memory dump file can be accessed under `/home/silensec/Lab/`

Navigate to the file location, then identify the profile by running the command as shown in the screenshot below;

```
$ cd /home/silensec/Lab/
silensec@analyst:~/Lab$ strings analyst.lime | grep -1 'Linux version' | uniq
```

![](https://cdn.cyberranges.com/public/user/620b524516e4af0007fdbdca/d0938c49_capturedd.png)

### CREATING A VOLATILITY2 PROFILE FOR LINUX FROM A VM

> **The following commands are for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design.**

A Linux Profile is essentially a zip file with information on the kernel's data structures and debug symbols, used by Volatility to locate critical information and how to parse it once found.

Profile creation is a simple process, and consists of a few steps:

Get an updated copy of Volatility.

```
silensec@analyst:~$ git clone https://github.com/volatilityfoundation/volatility.git
silensec@analyst:~$ cd volatility/tools/linux
```

As a root user, create `module.dwarf` (the kernel's data structures), using the specific tool provided by Volatility framework:

```
silensec@analyst:~/Lab/volatility/tools/linux$ make
```

![](https://cdn.cyberranges.com/public/user/620b524516e4af0007fdbdca/3bcfdfc7_dwarfdump.png)

Go back to the Labs directory.

```
cd /home/silensec/Lab
```

As a root user, make a zip containing `module.dwarf` and debug symbols in the system map of the running kernel:

```
# zip $(lsb_release -i -s)_$(uname -r)_profile.zip ./volatility/tools/linux/module.dwarf /boot/System.map-$(uname -r)
```

![](https://cdn.cyberranges.com/public/user/620b524516e4af0007fdbdca/84250395_zippedprofile.png)

Finally, as a standard user, copy the zip file into the Volatility plugin path on your forensic workstation, usually on `volatility/volatility/plugins/overlays/linux`  
  
for our local installation, we need to move it to `~/.local/lib/python2.7/site-packages/volatility/plugins/overlays/linux`

```
cd /home/silensec/Lab
mv Ubuntu_5.4.0-1020-kvm_profile.zip ~/.local/lib/python2.7/site-packages/volatility/plugins/overlays/linux
```

Once moved, we can confirm the profile detection in volatility.

```
ls 
vol.py --info | grep "Ubuntu"
```

![](https://cdn.cyberranges.com/public/user/620b524516e4af0007fdbdca/63f9c077_profile.png)

Having created a profile for our `analyst.lime` file, we can confirm its workability by running 2 test plugins.

`linux_banner` and `linux_pslist` respectively.

```
vol.py -f analyst.lime --profile=LinuxUbuntu_5_4_0-1020-kvm_profilex64 linux_banner
vol.py -f analyst.lime --profile=LinuxUbuntu_5_4_0-1020-kvm_profilex64 linux_pslist
```

![](https://cdn.cyberranges.com/public/user/620b524516e4af0007fdbdca/12b2f0ed_confirmation.png)

This can be wrapped in a simple bash script

> **The following commands are for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design.**

```
#!/bin/bash
git clone https://github.com/volatiflityfoundation/volatility.git
cd volatility/tools/linux/ && make
cd ../../../
zip $(lsb_release -i -s)_$(uname -r)_profile.zip ./volatility/tools/linux/module.dwarf /boot/System.map-$(uname -r)
rm -rf ./volatility
```

## **CONCLUSION**

After completing this scenario, you should have a good understanding of how to determine the appropriate profile to use with volatility and also create profiles for Linux images.