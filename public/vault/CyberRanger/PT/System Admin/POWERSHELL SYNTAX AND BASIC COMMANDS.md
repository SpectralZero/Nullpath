## INTRODUCTION

PowerShell is a cross-platform command-line shell and scripting language built for task automation and configuration management. This scenario establishes the fundamentals of PowerShell, the object-oriented automation engine essential for managing Windows environments. Unlike traditional text-based shells, PowerShell interacts directly with .NET objects, granting you control over system internals and configuration APIs.

Most systems used within a corporate environment are Windows, which reinforces the relevance of learning PowerShell for security operations, including forensic analysis, incident response, and hardening system configurations.

## Lab Access Guidelines

For this tutorial, you are provided with a Windows virtual machine. Access to the server will be browser-based.

> |   |   |
> |---|---|
> ||**Key:** Please note that you need to have pop-ups enabled on your browser to load the browser-based VM.|

## OBJECTIVE

You'll use the Windows VM to access PowerShell. By the end, you’ll have a clear understanding of how to use PowerShell and its features effectively. This gives you a practical look at how this tool works in a controlled setting.

## GETTING STARTED

PowerShell is made up of 2 parts - a command-line shell and a scripting language. The command line shell is installed by default in all recent versions of Windows, and is recently available on Linux and macOS via PowerShell Core. Together with the scripting language, they serve as one framework to automate most system tasks.

To open PowerShell in Windows, enter PowerShell in the Start menu and click on the first option. This should open a blue terminal as below:

![](https://cdn.cyberranges.com/public/user/620b44e716e4af0007fdbd69/7264d31c_powershell-run-as-administrator4.png)

**NOTE:** For many administrative tasks, you may need to right-click the PowerShell icon and select "Run as Administrator" to ensure you have the necessary permissions.

The file path on the prompt indicates your current system location.

## POWERSHELL FEATURES

PowerShell includes several features designed to streamline the user experience and improve efficiency at the command line.

### Aliasing

Aliases are alternate commands that can be used to represent and run other commands. PowerShell supports DOS Commands such as ls, cd, and dir as aliases. The Get-Alias command reveals a list of alias commands.

```
Get-Alias
```

![](https://cdn.cyberranges.com/public/user/620b44e716e4af0007fdbd69/baaa7738_Screenshotfrom2022-02-1511-46-20.png)

> |   |   |
> |---|---|
> ||**Easy to Confuse: Aliases vs. Binaries**<br><br>While commands like `ls` work in PowerShell, they are aliases for PowerShell cmdlets (e.g., `Get-ChildItem`), not the native Linux binaries. This means they may not accept the same switches or arguments (like `ls -la`) that you are used to in Bash.|

### Pipelines

In traditional shells, pipelines are used to run commands sequentially, where the output of one command is passed to another command. In PowerShell, this concept relies on objects rather than text, which will be seen in the future.

> |   |   |
> |---|---|
> ||**Key Point: The Power of Objects**<br><br>Unlike Bash, which passes text streams, PowerShell passes full .NET objects. This allows you to access properties and methods of the data directly in the next step of the pipeline without complex text parsing.|

### Help

The help system in PowerShell provides information about a command, just like in traditional shells.

### Tab Expansion

The tab expansion is an implementation of auto-completion, which can complete cmdlets, properties, and parameter names by pressing the tab key once.

> |   |   |
> |---|---|
> ||**Reflection Point:**<br><br>Why might passing an Object through a pipeline be more secure or efficient than passing raw text when automating security tasks?|

_Model Answer: Passing objects ensures that data structure is preserved. You don't have to write complex Regex to "guess" where the data is, reducing the risk of parsing errors or data corruption during automation._

## ERROR HANDLING

While features like tab expansion assist in writing commands, managing command failures is equally critical. Windows PowerShell provides the error-handling mechanism through the Try{ }, Catch { }, and Finally {} blocks.

## CMDLETS

Cmdlets are native PowerShell commands. They are collected into PowerShell modules that can be loaded on demand. Unlike other scripting languages and shell environments, the output of a cmdlet is called an object.

PowerShell uses a verb-noun name pair to name cmdlets. e.g. Get-Command is the cmdlet used to get all available commands in your current session.

Running a cmdlet allows you to perform specific actions on an output object from another cmdlet.

### Object Manipulation

Retrieving data is only the first step; the power of PowerShell lies in refining that output. Raw data is rarely in the desired format for analysis; manipulation allows for granular data extraction.

In the cmdlets section, we have seen that every cmdlet produces an output called an object, unlike other programming languages, which produce text. This object can be manipulated as follows:

- Passing the object to other cmdlets
    
- Using specific object cmdlets to extract information
    

The pipeline operator "|" is used to pass an object from one cmdlet to another. Like objects in object-oriented programming, an object will contain properties, methods. To view these details, pass the output of a cmdlet to the Get-Member cmdlet.

```
Get-Service | Get-Member
```

![](https://cdn.cyberranges.com/public/user/620b44e716e4af0007fdbd69/bfe16262_Screenshotfrom2022-02-1516-01-39.png)

You can use Select-Object to pull out properties from an object.

```
Get-Service | Select-Object Name
```

![](https://cdn.cyberranges.com/public/user/620b44e716e4af0007fdbd69/aa4aaba6_Screenshotfrom2022-02-1516-08-47.png)

You can also filter objects using Where-Object using the following format: Verb-Noun | Where-Object {$_.PropertyName -operator Value}

```
Get-Service | Where-Object {$_.Status -eq 'Running'}
```

![](https://cdn.cyberranges.com/public/user/620b44e716e4af0007fdbd69/a9783030_Screenshotfrom2022-02-1514-52-28.png)

> |   |   |
> |---|---|
> ||**Easy to Confuse: Selecting vs. Filtering**<br><br>It is easy to confuse `Select-Object` and `Where-Object`. Think of it like a database or spreadsheet: `Select-Object` picks the **Columns** (properties) you want to see, while `Where-Object` filters the **Rows** (items) based on specific criteria.|

## OPERATORS

Operators are characters that can be used in commands or expressions in PowerShell to connect logic or perform calculations. There are various categories of operators in PowerShell:

|   |   |   |
|---|---|---|
|Operator Type|Function|Examples|
|Arithmetic Operators|Used to calculate values in a command|+, -, *, /, %|
|Assignment Operators|Used to assign, change or append values to variables|=, +=, -=, *=, /=, %=|
|Comparison Operators|Used to compare values and test conditions|-eq, -ne, -gt, -lt, -le, -ge|
|Logical Operators|Used to connect conditional statements into a single complex conditional|-and, -or, -xor, -not, !|
|Redirection Operators|Used to send the output of a command or expression to a text file. Works like the Out-File cmdlet|>, >>, 2>, 2>>, 2>&1|
|Split and Join Operators|Divides and combines substrings|-split, -join|

> |   |   |
> |---|---|
> ||**Watch out for this: Comparison Syntax**<br><br>A common mistake for those knowing C/C++ or Python is using `=` or `==` for comparison. In PowerShell, `=` is for assignment (setting a value). You must use `-eq` for equality checks, or your scripts will fail silently or behave unexpectedly.|

## BASIC POWERSHELL CMDLETS

The following section outlines essential PowerShell commands used to retrieve system information, configure security settings, and perform basic reporting.

### Get-Command

This cmdlet retrieves all commands available for use in the current session.

```
Get-Command
```

![](https://cdn.cyberranges.com/public/user/620b44e716e4af0007fdbd69/374532f7_Screenshotfrom2022-02-1512-30-45.png)

The Get-Command utility can be used for pattern matching and finding commands e.g `Get-Command Verb-*` or `Get-Command *-Noun`.

```
Get-Command New-*
```

![](https://cdn.cyberranges.com/public/user/620b44e716e4af0007fdbd69/5600d41f_Screenshotfrom2022-02-1512-57-50.png)

### Get-Help

Retrieves help information about a particular cmdlet.

```
Get-Help Get-Command -Examples
```

![](https://cdn.cyberranges.com/public/user/620b44e716e4af0007fdbd69/0c0e619e_Get-Helppng)

### Set-ExecutionPolicy

Microsoft disables scripting by default to prevent malicious scripts from executing in the PowerShell environment. Using this command, you can set the level of security surrounding PowerShell scripts. 4 levels exist:

1. **Restricted:** Default level, which blocks PowerShell scripts from running. In this level, you can only enter commands interactively.
    
2. **All signed:** This level allows scripts to run only if they are signed by a trustworthy publisher.
    
3. **Remote signed:** This level allows any scripts that were created locally to run. Scripts created remotely are permitted to run only if they have been signed by a reputable publisher.
    
4. **Unrestricted:** This levels allows any scripts, whether local or remote to run.
    

> |   |   |
> |---|---|
> ||**Reflection Point:**<br><br>From a security perspective, why is "Unrestricted" execution policy dangerous on a workstation, and which policy offers the best balance for a developer machine?|

_Model Answer: "Unrestricted" allows any script, even those downloaded from the internet, to run without warning, making it a prime target for malware. "RemoteSigned" is generally the best balance, requiring downloaded scripts to be signed while allowing locally written scripts to run._

### Get-Service

Lists the services that are installed on the system.

### Get-Process

Gives a list of running processes. It can be used in conjunction with the `Stop-Process` cmdlet to identify and terminate running processes.

### Where-Object

A very important cmdlet to know, it allows you to take an object and pass it further down a pipeline for filtering.

In the screenshot below, the command `Get-Service` returns an object which consists of information regarding services (status, name, and displayName). `Where-Object` can be used to parse that information i.e filter out the object according to the Status attribute whose value is equal to 'Running'.

```
Get-Service | Where-Object {$_.Status -eq 'Running'}
```

![](https://cdn.cyberranges.com/public/user/620b44e716e4af0007fdbd69/a9783030_Screenshotfrom2022-02-1514-52-28.png)

### ForEach-Object

Much like forEach in JavaScript, the ForEach-Object cmdlet performs an operation against every item in a specified group of input objects.

For example, if you wanted to display a list of service names and you wanted to render each service in color red, you could do as follows:

```
Get-Service | ForEach-Object {Write-Host $_.name -foregroundcolor red}
```

![](https://cdn.cyberranges.com/public/user/620b44e716e4af0007fdbd69/5b32c995_Screenshotfrom2022-02-1515-09-36.png)

Get-Service will give us the list of services; the foreach cmdlet will iterate through each service, applying the write-host cmdlet to change the color of that text.

## CONCLUSION

This introduction is meant to give you an overview of the basic commands used in PowerShell.

You have now navigated the shell structure, executed object-oriented commands, and filtered results. This information is sufficient to give you an idea of how to complete the assessment questions.