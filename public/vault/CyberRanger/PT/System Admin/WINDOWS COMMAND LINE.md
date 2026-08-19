## **INTRODUCTION**

This scenario will walk you through an introduction to windows hardware commands. The **cmd** is installed by default in all recent versions of Windows which is the input field in a text-based user interface screen, which provides direct interaction between the user and the OS or application. **cmd** was majorly built-in windows to serve as one framework to automate most system tasks.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Windows 10 VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI using guacamole.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Windows_10_Workstation|192.168.125.50|admin|p_assword7|
|Windows_Workstation|192.168.125.51|admin|p_assword7|

For VPN access steps, see the Rules section.

## **TO ACCESS CMD**

> Note: Launch cmd on **Windows_10_Workstation** workstation

### Non-Privilegde accesss

To access Run the dialog box **_WIN+R_** and enter **_cmd_** into the command-line interface as shown below and hit `enter` , this will be able to open a **GUI, cmd** interface which will be displaying basic information about your current Windows version

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/87699e13_cmd.png)

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/98dfb622_cmd1.png)

### Access as Administrator(Privileged access)

- Press the Windows Start button at the bottom left.
    
- Type in "Command Prompt".
    
- Right-click on Command Prompt and click "Run as administrator".
    
- Click Yes if the Windows 10 User Account Control prompt is displayed.
    
- The Command Prompt should appear.
    

## **BASIC HARDWARE CMD COMMANDS FOR CHECKING HARDWARE INFORMATION**

As we've seen that **cmd** was majorly built to automate most system tasks, we will be looking at some basic commands run on **cmd**.

Below I have outlined some of these commands and further instructions on how to find information on all the available commands  
  

### Checking Installed Drivers

Drivers are very important in your PC, there are the main reasons why your PC is running at optimal performance. Missing an important driver can hinder your computer's performance. Getting a list of installed drivers on your computer, will help you find the missing driver and act on it to enhance the performance of your PC, Run

```
driverquery
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/269c69f6_driverquery.png)

> To get a detailed information about installed drivers, run the following command

```
driverquery -v
driverquery /v
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/93b6ab38_driverqueryv.png)

The -v, /v switch is for verbose, which specifies that you want detailed information about installed drivers. When you compare the output information for the commands above, you can clearly distinguish the two commands from each other.

### Checking Hardware Information

Run;

```
 systeminfo 
```

this will help you to know very basic information about your PC's hardware; motherboard, processor, the brand of network card you have, processor details, or the exact version of your Windows OS

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/3bbd5885_systeminfo.png)

### Check Disk

When checking for the integrity of system files, we use the SFC command, but you can use the `chkdsk` command to scan an entire drive.

The command to check the C: drive and repair any problems,

> Note: When running this Command, Ensure you run **cmd** as **Administrator**

```
chkdsk
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/5184277a_chkdsk.png)

This command checks:

- File fragmentation
    
- Bad sectors
    
- Disk errors
    

The command is able to fix any disk errors. You’ll see the status of the scan and what actions were taken when the command is complete,

### powercfg

This command is used for managing and tracking how the computer uses energy or power.  
  
Run;

```
​powercfg /a
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/1bbd6dc1_powercfga.png)

### Serial Number

Using `wmic` commands which stand for **Windows Management Interface command**. We can be able to fetch a lot of information in regard to our hardware, for instance, the serial number of our bios as shown below

```
wmic bios get serialnumber
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/83cfd6da_wmicbiosgetserialnumber.png)

### CPU

This command below helps us gather all information about a CPU which includes; name, device ID, number of cores, max clock speed, and figuring out our CPU specs at large

```
wmic cpu
```

We can also send attributes to get the specific details of a CPU we are particularly interested in, i.e.

```
wmic cpu get caption, name, deviceid, numberofcores, maxclockspeed, status
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/37cb563f_wmiccpugetcaptionnamedeviceidnumberofcoresmaxclockspeedstatus.png)

### RAM

It's of great need to know the RAM size of a machine. The command below will helps us to get the total size of the RAM in the number of bytes that we can convert into our preferences

```
wmic computersystem get totalphysicalmemory
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/68ed126e_RAM.png)

### Partitions

We need to know the size of the disc as well as the partition of our disk. Here is the command to get the details of the partition of the disc. Here also, just like in CPU, we can get the specific detail of the disc, for instance getting the name or size or type or getting everything in one command

```
wmic partition get name,size,type
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/7da5b8c1_Partion.png)

### Process

Use `wmic process list` which can help us to get the list of all processes running in our PC's background. It is very useful to get to know what tasks are running on your machine.

```
wmic process list
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/a68bf6c0_wmicprocesslist.png)

We can terminate these tasks by using the command: 

```
wmic process where name="name_of_process" call terminate
```

> **Note:** the name of the ‘.exe file’ should be, in place of “name_of_process” 

### Remote Command Execution

We can use `wmic` to run commands remotely on a different workstation, we will use the command below from a host Workstation for this case we will run this command from **Windows_10_Workstation**.

```
WMIC /node:ComputerName process call create “cmd.exe /c GPUpdate.exe”
```

> Please note that you will be prompted to type a **password** when executing comands remotely, for this scenario kindly use credentials provided above under **LAB ACCESS GUIDLINES**

Running `GPUpdate.exe` on a remote computer (**Windows_Workstation)**, means we are refreshing the GPO settings of Windows_Wrkstation remotely from **Windows_10_Worskstation**. The command creates a process on the remote computer to execute `“cmd.exe /c GPUpdate.exe”`

To demonstrate this, run this command:

```
wmic /node:192.168.125.51 /user:admin process call create "cmd.exe /c GPUpdate.exe"
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/ac97d501_cmdrem.png)

### Running `ipconfig` Remotely

```
wmic /node:192.168.125.51 /user:admin process call create "cmd.exe /c ipconfig"
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/6f974bd7_cmdrem1.png)

Since the commands above ones executed we only get successful feedback, making it hard to ascertain that we actually run the command on a target machine remotely from a different Host, we are going to run a `ipconfig` command and then the output is extracted in a text file which can be easily accessed when you log in to the target workstation. To achieve this run;

```
wmic /node:192.168.125.51 /user:admin process call create "cmd.exe /c ipconfig >> C:\Users\admin\Desktop\MyTests\ipconfig.txt"
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/e80bd2d1_cmdrem2.png)

Login to the **Windows_Workstation** machine, under `C:\Users\admin\Desktop\MyTests` You will be able to see a file named **ipconfig**. To further verify this, you can run the `ipconfig` command on **cmd** from the same target workstation and compare the output against what is in the text file.

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/388c7419_cmdrem3.png)

### Clear Screen (CLS)

To clear the existing commands in prompts, type **_cls_** and hit Enter.

```
cls
```

### Shutdown

The shutdown command is a command that lets you switch off your PC.

To control the behavior of the shutdown command, we can run the following command to schedule tasks to a computer system to initiate a shutdown, but it’ll be upon a GUI to give the user more options on whether to restart or do a full shutdown.

```
shutdown /i 
```

![](https://cdn.cyberranges.com/public/user/634a568ac0ce0f00078afd60/3dd992aa_shutdowni.png)

To shut down the local machine without any prompt, you can run the command below:

```
shutdown /s
```

## **CONCLUSION**

This brings us to the end of the Windows Command Line Scenario.