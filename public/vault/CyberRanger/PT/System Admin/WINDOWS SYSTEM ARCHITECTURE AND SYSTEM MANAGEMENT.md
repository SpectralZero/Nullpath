## **INTRODUCTION**

The Windows operating system makes it possible to complete all types of everyday tasks on your computer. The system architecture is comprised of a **hybrid kernel** that operates in kernel mode. The kernel sits between the Hardware Abstraction Layer and the Executive and provides thread and interrupt scheduling, multiprocessor synchronization and trap handling. It is also responsible for initialising device drivers during the boot process, which are necessary to get the OS up and running.

The kernel also interfaces with the process manager. To manage a windows operating system, two programs are critical for major configurations and settings; the registry and group policy editor. In this scenario, you are provided with an overview of how the windows architecture operates and how to manage the system using the registry and group policy editor.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Windows VM to assist you through the scenario.

Browser-based access is provided via the web service for GUI.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Windows 10|192.168.125.108|admin|p_assword7|

For VPN access steps see the Rules section.

## **WINDOWS SYSTEM ARCHITECTURE**

The windows operating system architecture is built on top of the Windows kernel, which is crucial for windows functioning. The kernel is always the first program to boot after the bootloader. After it loads, its primary function is to control and coordinate every program and its process. Therefore, it acts as a bridge between the user and the hardware by translating the user’s instructions to the hardware. The Windows kernel is a hybrid kernel, which means that it sets out to combine the features and benefits of performance from monolithic kernels and the stability that microkernel architectures offer.

### Windows System Components

There are two processor modes in a Windows OS:

1. User-mode
    
2. Kernel-mode
    

Depending on the operating system code, the processor switches between the two modes. Programs run in user mode, while core system components and most system drivers run in kernel mode.

### **USER-MODE**

When a user starts an application, the Windows OS assigns a process to the program. The process then assigns a virtual address space and a private handler table to the application. By design, one process’s virtual address cannot alter data for another application process, which is crucial for security. Each application process is isolated and if it crashes, the crash is limited only to that application. There are 3 crucial user-mode components in a Windows OS; Environment subsystems, DLLs and user executables and Service processes.

### Environment subsystems

Environment subsystems provide different OS personalities/environments. The supported Windows subsystems are Win32/WinFX and POSIX.  Each subsystem includes a subsystem process shared among all programs using the subsystem and DLLs. This converts the user application calls to LPC calls on the subsystem process, and/or native windows calls.

### DLLs

DLLs are a key aspect in the design of the user-mode kernel component. They are made up of code that is linked to executables at runtime rather than at compile time. An example is the system ntdll.dll, which is loaded into every process. DLLs keep the system efficient by:

- Sharing common code among processes
    
- Reducing program load-time from disk by keeping most of the commonly used code in memory
    
- Increasing the ease to service of the system by allowing OS library code to be updated without recompiling or re-linking the programs that use it.
    

DLLs also introduce a problem of versioning and increase the complexity of the system because changes introduced into a shared library to assist a particular program could cause a security bug in other linked applications.

### Service processes

This includes the print spooler, the event logger, various network services and device drivers. Services are used by the Windows OS to extend functionalities and run background user mode activity.

### **KERNEL-MODE**

All code that runs in kernel-mode shares one virtual address space, which means that a kernel-mode driver is not isolated from other drivers and the operating system itself. If a kernel-mode driver writes to a wrong virtual address, the operating system’s data can be corrupted and cause a system crash. Some basic kernel mode components include:

### Hardware abstraction Layer (HAL) 

It isolates the kernel and device drivers from issues that are specific to the platform.

### Kernel

In charge of functionalities such as thread scheduling, interrupt and exception dispatching, multiprocessor support and synchronization primitives.

### Device drivers

These are loadable kernel modules that handle I/O requests from hardware components and buses.

### Executive

Contains the base OS services such as; memory management process, thread management, security, I/O and interprocess communication.

### Windows and graphic system

The graphic system implements the graphic user interface functions, such as windows visuals, user-interface controls and drawing.

## **WINDOWS PROCESSES**

The Windows OS contains a lot of system processes that are present every time the OS boots.  These processes are responsible for a range of functionalities, from initializing and creating the user interface(UI) to loading the necessary DLLs and drivers. Each process in windows is assigned a unique decimal number called the process identifier or (PID) which can be used to attach the respective process to a debugger. The task manager is used to monitor processes on Windows.

### Viewing the process tree

As previously mentioned, the task manager is an application provided by the Windows OS to help a user investigate different processes running in their Windows system. In this section, we are going to cover the step-by-step process of viewing processes in a Windows OS.

There are different ways that a user can open the task manager; by holding the key combinations Ctrl+Alt+Delete and then selecting task manager, opening the run window by pressing Windows+R and typing “taskmgr” and then clicking “OK” or using the taskmgr command in the command prompt. 

For this practical, we are going to use the run window method.

First, press Windows+R to open the run window as shown below. Type in **taskmgr**

![](https://cdn.cyberranges.com/public/user/62dfd4be24b42e00074ae129/a1643bac_windows-R.png)

Click or tap on more details if the task manager starts in compact view, then click on the Details tab to view a list of running processes.

![](https://cdn.cyberranges.com/public/user/62dfd4be24b42e00074ae129/39efe47d_details-tab.png)

To access more details for a specific process, right-click or press-and-hold on the processes tab and then click on “Go to details” to open the details tab.

![](https://cdn.cyberranges.com/public/user/62dfd4be24b42e00074ae129/fe68b193_go-to-details.png)

As shown below, you can see more details on the Windows File explorer process in the details tab:

![](https://cdn.cyberranges.com/public/user/62dfd4be24b42e00074ae129/940366f4_explorer-more-details.png)

The same steps can be followed for the services tab. More details on a service can be accessed by right-clicking on any running service and then tapping on “Go to details".

The task manager holds a lot of information about processes, services, and CPU usage. Therefore, to learn more about managing processes and inspecting the execution time of the CPU in user mode and kernel mode processes, it is important for you to engage the task manager tabs intrinsically.

##   
  
**REGISTRY**

The **_Windows registry_** stores information and settings for programs, hardware components, user preferences and operating system configurations.

When a new user logs on to a Windows computer, a hive – a logical group of keys, subkeys and values in the registry – is created for that user with a separate file for the user profile. This file is known as the user profile hive. 

User profile hives are stored under the registry root key HKEY_USERS.

The registry editor program is pre-installed with the Windows OS. The editor is the face of the registry and provides an easy way to manage different registry keys and values. However, it's not the registry itself. Most registry files are stored in the system32 folder, i.e., SAM, SECURITY, SOFTWARE, SYSTEM, and DEFAULT. 

For this scenario, we will attempt to check the Windows system information such as Version and build from the registry.

### Inspecting the Registry

To access the registry, open the run windows by clicking Windows+R, type “regedit” then hit enter. A registry editor window will open as shown below:

![](https://cdn.cyberranges.com/public/user/62dfd4be24b42e00074ae129/be0ceb01_reg-windows.png)

On the left side, the pane displays a list of root keys that contain all the registry values. For this scenario, we will focus on the root key HKEY_LOCAL_MACHINE, which holds the path to version and build information in a Windows OS. 

Navigate to the following path under the HKEY_LOCAL_MACHINE root key; \Software\Microsoft\Windows NT\CurrentVersion as shown below:

![](https://cdn.cyberranges.com/public/user/62dfd4be24b42e00074ae129/8a1950ab_regedit-path.png)

On the right side, all the build numbers, and version numbers are shown.

![](https://cdn.cyberranges.com/public/user/62dfd4be24b42e00074ae129/6d406a5e_build-editor.png)

It is important that you research the various values contained in each of the keys to getting a better perspective on how to configure different applications and processes from the registry.

## **GROUP POLICY**

The **_group policy editor_** is a utility that allows a user to configure group Policy Settings for a Windows PC or a group of PCs. The Group policy aims to define how a group of people can use a Windows machine, allowing and restricting functionalities as the user desires.

The editor is a Microsoft management console app with the filename gpedit.msc,  and can be found in the C:\Windows\System32 folder.

It is critical to note that in the Windows 10 OS version, the group policy only ships with the Windows 10 Pro or Windows 10 Enterprise. However, it is not available in Windows 10 Home.

A computer system's group policies in part regulate what users are allowed and not allowed to do. Group Policy, for instance, can be used to;

- Enforce a password complexity policy that forbids users from selecting a password that is too easy.
    
- Deciding whether to permit or prohibit unauthorized users from distant machines from connecting to a network share.
    

The following order is used to process Group Policy Objects: (from top to bottom).

- **Local**: any local policy settings on the PC.
    
- **Site**: any Group Policies connected to the computer's home Active Directory site.
    
- **Domain**: any Group Policies connected to the Windows domain that the computer is a member of.
    
- **Organizational Unit**: group policies assigned to the computer's or user's Active Directory organizational unit (OU).
    

In a hierarchical system, a policy setting is typically passed down from parent to child, then from child to grandchild, and so on. We refer to this as **inheritance**.

Using the group policy editor, we will attempt to moderate access to the control panel to enhance security.

### Restricting Access to the Control Panel using Group Policy Editor

Once again, using windows+R, type "gpedit.msc" on the box and hit enter; a group policy editor window will open as shown below:

![](https://cdn.cyberranges.com/public/user/62dfd4be24b42e00074ae129/2cb35daf_gpedit-window.png)

  
  
Navigate to "User Configuration" "Administrative templates "Control panel" as shown below:

![](https://cdn.cyberranges.com/public/user/62dfd4be24b42e00074ae129/f1efd992_prohibit-access.png)

On the right-pane, as shown above, double click the "Prohibit access to control panel and PC settings" policy in to open its properties.

Click on "Enabled" from the three options provided as shown below:

![](https://cdn.cyberranges.com/public/user/62dfd4be24b42e00074ae129/1f1a95bb_enabled.png)

From the description under "Enabled", you can observe that setting the "prohibit access to control panel" to enabled will prevent the control.exe and SystemSettings.exe from starting. Therefore, the user will be unable to change any settings in the machine.

Tap "Apply" and "OK" to save the settings. We have now prohibited access to the control panel and PC settings for the device.

## **CONCLUSION**

This marks the end of the Windows system architecture and system management scenario. To understand more about the windows management settings and system architecture, it is important to engage with the registry hives and group policy editor by altering different settings to achieve different results.