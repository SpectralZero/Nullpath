## **INTRODUCTION**

This scenario provides a foundational walkthrough of the Windows Command Line Interface (CLI). Officially known as the Windows Command Processor (CMD), this tool is critical for cybersecurity operations where direct system interaction is required, often bypassing the limitations or unavailability of the graphical Windows environment. Mastering the command prompt enables rapid file system navigation, granular administrative control, and the execution of network diagnostics essential for incident response and forensics. You will utilize a Windows 10 VM to practice file manipulation and networking commands, ensuring you can operate effectively in headless or compromised environments.

## LAB ACCESS GUIDELINES

To support completion of this scenario, you are provided with a Windows 10 VM that can be used for receiving reverse connections.

Browser based access is provided via the web service for GUI using guacamole.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Windows 10|192.168.125.100|admin|p_assword7|

For VPN access steps, see the Rules section.

## **OPEN THE COMMAND PROMPT IN WINDOWS 10**

Accessing the command interface is a prerequisite for executing system-level tasks that GUI restrictions may hide. Security practitioners must often toggle between standard and administrative privileges to perform actions such as log analysis or registry modification.

There are several methods of opening or accessing command prompt. These methods are illustrated below;

- You can also access it by pressing Win + R to open the Run box, then type "cmd" and hit Enter to open it.
    
- Press Win + X (or right-click the Start button) and choose Search and type "command prompt" or cmd, then hit 'Enter' to open it.
    

All these methods will open command prompt as shown below;

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/8eaee4a2_Selection_018.png)

You can either run the commands as a standard user or as administrator.

> |   |   |
> |---|---|
> ||**Key Point: Check Privileges**|
> 
> In a security context, always verify your privilege level. Many forensic and administrative commands require an Elevated Command Prompt (Administrator) to access raw sockets or protected system directories. Standard user prompts may return incomplete datasets without warning.

With the interface active and privileges established, the next step is understanding how to retrieve syntax information natively before executing operations.

## **BASIC COMMAND PROMPT COMMANDS**

### Getting Help

Effective command line usage requires understanding syntax without relying on external documentation, which may be inaccessible during a network isolation event. Using native help features allows for immediate syntax verification.

For you to get help, run the command `help` on the commandline as shown below;

```
C:\Users\admin>help
```

This command line will display all available commands and their usage as shown below;

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/f1578cb1_Selection_023.png)

You can also check the usage of a specific command using help. This can be achieved by adding the name of the command after help, i.e "help <command_name>". For example, to get more information about the usage of the command DATE type the command as shown below;

```
C:\Users\admin>help DATE
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/dbf8c87d_Selection_027.png)

Having mastered the retrieval of command syntax, the focus shifts to utilizing these commands for navigating the file system hierarchy and managing artifacts.

## **WORKING WITH FILES AND DIRECTORIES**

File system navigation and manipulation are essential skills when operating on headless servers (like Windows Server Core) or when the graphical interface is compromised or unstable.

### Directory Management

The `dir` command is used to list the contents of the folder that you are currently in. dir is the short form of directory. To use this command, type dir and enter.

```
C:\Users\admin> dir
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/1479e371_Selection_024.png)

The cd command is used to change the directories. For example, to go to Documents folder type `cd Documents` and click enter as shown below;

```
C:\Users\admin> cd Documents
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/814b83f2_Selection_025.png)

You can go back to the previous folder by typing cd with two dots (cd ..) as shown below;

```
C:\Users\admin> cd ..
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/b0f6149e_Selection_026.png)

The `mkdir` command is used to create folders. To create a folder, run the command mkdir with folder name. For example, to create a folder 'test' run the mkdir command as shown below;

```
C:\Users\admin> mkdir test
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/89ab7926_Selection_028.png)

### File Manipulation and Content

We have several commands for creating and interacting with files via cmd.

**Creating Files**

This includes `nul` and `echo`. The `nul` command is similar to touch command on Linux, this command creates an empty file. The echo command is used to input data into a file, for example; To create a file cyber.txt with the message "I love Cyber Ranges Platform", run the echo command as follows;

```
C:\Users\admin> echo "I love Cyber Ranges"  > cyber.txt
```

**Reading Files**

You can now open or read the file created using `more` command as shown below;

```
C:\Users\admin> more cyber.txt
```

The output will be as shown below;

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/df610123_Selection_033.png)

**Deleting Artifacts**

The command `del` is used to delete folders and files. To delete a folder or a file, run the command as follows; del <folder/file_name>. For example, we would like to delete our folder Finals you will run the command as shown below;

```
C:\Users\admin> del Finals
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/32c100a8_Selection_030.png)

> |   |   |
> |---|---|
> ||**Watch out for this: Permanent Deletion**|
> 
> Files deleted via the Command Prompt do not go to the Recycle Bin. They are permanently marked for deletion. When working on a live system, ensure you have verified the target path to avoid destroying critical evidence or system files.

You can also search for file using `dir` command. For example, to search for the file Cyber.txt, run the command as follows;

```
C:\Users\admin> dir Cyber.txt /s
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/7a74096c_Selection_045.png)

> |   |   |
> |---|---|
> ||**Reflection Point: Why CLI?**|
> 
> Why is the ability to create and manipulate files via CLI (using `echo` or `type`) often preferred over GUI editors during a remote incident response or penetration test?

_Model Answer: CLI tools allow for scriptable, repeatable actions and function on headless servers (like Server Core). Furthermore, opening a GUI editor often creates temporary cache files and interacts with the Desktop Window Manager, potentially altering the forensic footprint more significantly than a command-line stream._

Once local file management and navigation are understood, the scope expands to network enumeration to assess connectivity, interface configurations, and communication paths.

## **NETWORKING COMMANDS**

Rapid network enumeration is critical during the initial phases of an investigation to identify active interfaces, routing anomalies, or suspicious connections indicating lateral movement.

### Connectivity and Diagnostics

_Tools used to verify reachability and analyze network paths._

**Ping**

The `ping` command is used to test the reachability of a device on a network. For example, to ping the host 192.168.125.100. Run the command as shown below;

```
C:\Users\admin> ping 192.168.125.100
```

The pinging host will return four packets if the host is reachable, as the shown on the screenshot below;

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/4b0c3501_Selection_034.png)

When the host is not reachable, the packets will not be returned as shown below;

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/79006967_Selection_035.png)

> |   |   |
> |---|---|
> ||**Reflection Point: Request Timed Out**|
> 
> If you receive a "Request Timed Out" message when pinging a target IP, can you definitively conclude the host is offline? Why or why not?

_Model Answer: No. A timeout simply indicates the machine did not reply to ICMP Echo Requests. The host may be up but configured to drop ICMP packets via a firewall (like Windows Defender Firewall), or an intermediate network device may be filtering the traffic. Further enumeration (such as ARP requests or TCP port checks) is required to confirm status._

The `ping` command has several options, on your cmd type `help ping` to learn more about other ping options.

**Tracert**

The `tracert` command will trace the route a data packet takes before reaching its destination, displaying information on each hop along the route. Each hop of the route will display the latency between your device and that particular hop and the IP address of the hop, as shown below;

```
C:\Users\admin> tracert cyberranges.com
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/289ef922_Selection_040.png)

The `tracert` command has several parameters, on your cmd type `tracert /?` to learn more about other parameters.

**Pathping**

The `PathPing` command is a combination of the ping command with the tracert command. It displays information about network latency and network loss at intermediate hops between a source and destination, as shown below;

```
C:\Users\admin> pathping cyberranges.com
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/84537d85_Selection_043.png)

> |   |   |
> |---|---|
> ||**Easy to Confuse: Tracert vs Pathping**|
> 
> While `tracert` and `pathping` both map the route to a host, they differ in execution time and depth. `Tracert` is fast and shows the path. `Pathping` takes significantly longer as it pings each hop multiple times to calculate packet loss percentages, making it better for diagnosing link quality rather than just routing.

The `pathping` command has several parameters, on your cmd type `pathping` to learn more about other parameters.

### Interface and System Information

_Tools used to gather local host identifiers and configuration._

**Ipconfig**

The `ipconfig` command displays basic IP address configuration information for the Windows device you are working on. It will display information for every network adapter that has ever been installed on your Windows device, as shown below;

```
C:\Users\admin> ping
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/391b3e9f_Selection_036.png)

**Getmac**

The `getmac` command is used to get the MAC address of your device as shown below;

```
C:\Users\admin> getmac
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/911bb70b_Selection_037.png)

**Hostname**

The `hostname` command will display the current name of your device as shown below;

```
C:\Users\admin> hostname
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/2fc5e035_Selection_038.png)

**SystemInfo**

This command displays a detailed list of configuration information about your device, as shown below;

```
C:\Users\admin> systeminfo
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/c3df2281_Selection_044.png)

The `systeminfo` command has several parameters, on your cmd type `help systeminfo` to learn more about other parameters.

### Network State and Resolution

_Tools used to inspect active connections and resolve addresses._

**Nslookup**

Using `NSLookUp` without a parameter will show the DNS server your PC is currently using to resolve domain names into IP addresses as shown below;

```
C:\Users\admin> nslookup
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/59282b9b_Selection_039.png)

**Netstat**

The `Netstat` command displays active TCP connections, ports on which the computer is listening, Ethernet statistics, the IP routing table, IPv4 statistics, and IPv6 statistics. When used without parameters, this command displays active TCP connections as shown below;

```
C:\Users\admin> netstat
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/f1870aca_Selection_041.png)

The `netstat` command has several parameters, on your cmd type `netstat /?` to learn more about other parameters.

**Arp**

The `Arp` command displays entries in the Address Resolution Protocol (ARP) cache, which contains one or more tables that are used to store IP addresses and their resolved Ethernet physical addresses. The arp command with parameter -a displays all current protocol data as shown below;

```
arp -a
```

![](https://cdn.cyberranges.com/public/user/62790cdb574e500007cc14de/8c7e2c67_Selection_042.png)

The `arp` command has several parameters, on your cmd type `arp /?` to learn more about other parameters.

## **CONCLUSION**

You have now navigated the Windows file system, manipulated artifacts, and performed essential network reconnaissance using only the command line. These skills are not merely administrative; they are the bedrock of effective incident response and forensic analysis. By mastering these native tools, you ensure operational capability even in compromised or headless environments where graphical interfaces are unavailable. As you progress, these fundamental commands will serve as the building blocks for advanced scripting and automated system defense.

**NOTE:** Always ensure you have permission to scan or probe a network. Unauthorized enumeration can be classified as a hostile act.