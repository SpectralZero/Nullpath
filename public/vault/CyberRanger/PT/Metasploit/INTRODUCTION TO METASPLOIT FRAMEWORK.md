## INTRODUCTION

Metasploit is an essential tool for strengthening security postures across diverse environments. Its primary function is to help organizations understand and mitigate risks by allowing security professionals to ‘hack with permission’. As one of the most widely used free security auditing tools, the Metasploit Framework supports all phases of a penetration testing engagement, from information gathering to post-exploitation.

Written in Ruby and maintained by Rapid7, the framework consists of modules and plugins that drive these operations. Understanding the underlying architecture presented here is the first step toward moving beyond basic usage to mastering advanced deployment and customization.

Metasploit Framework is available in two options:

- A free open-source version
    
- A pro commercial version
    

## METASPLOIT ARCHITECTURE

Understanding the structural components of Metasploit is prerequisite to effective troubleshooting and custom module development. This section breaks down the theoretical architecture before we apply each component in practical scenarios.

![](https://cdn.cyberranges.com//public/user/6926d7e5dabdba0ee85a1efd/37b575b3_metasploitArchitecture.png)

The above image is courtesy of UpGuard: https://assets-global.website-files.com/5efc3ccdb72aaa7480ec8179/61ede195222006f6c54b1f20_Metasploit%20Framework%20Architecture.png

As illustrated above, the framework consists of:

- Interfaces
    
- Libraries
    
- Modules
    
- Tools
    
- Plugins
    

### Interfaces

Having identified the core architectural components, the next step is determining the most appropriate method for interaction based on the engagement requirements.

Metasploit supports four primary interfaces:

1. **MSFConsole:** The most common command-line interactive interface, allowing users to access the full Metasploit Framework capabilities.
    
2. **Msfweb & Armitage GUI:** Msfweb is a browser-based interface (REST API is available in the Pro version). Armitage is a graphical cyber attack management tool that visualizes targets, recommends exploits, and exposes advanced framework capabilities.
    
3. **RPC (Remote Procedure Call):** Allows users to programmatically drive the Framework using HTTP-based RPC services. This supports operations through languages other than Ruby, such as Java, Python, and C.
    
4. **MSFCLI:** _Deprecated._ This allowed specifying all options on a single line without entering an interactive session.
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Scripting vs Interactive Mode**|
> 
> While **MSFCLI** is deprecated, many legacy scripts still reference it. To achieve similar "one-line" functionality without entering the interactive shell, use the **-x** option with **msfconsole** (e.g., `msfconsole -x "use exploit/target; run"`).

### Metasploit Libraries

Navigating the filesystem and libraries allows for efficient modification of core functionalities and rapid retrieval of assets during an engagement.

#### - Rex

Rex (Ruby Extension Library) is a collection of classes and modules used to integrate tools into the MSF.

Features:

- Serves as the basic library for most tasks.
    
- Handles sockets, protocols, text transformations, SSL, SMB, HTTP, XOR, Base64, and Unicode.
    

#### - Msf(Core)

The framework core provides the basic API and manages subsystems such as module management, session management, and event dispatching.

#### - Msf(Base)

The framework base is built on top of the core, providing easier-to-use interfaces for interacting with the core subsystems.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is the distinction between Rex (Ruby Extension) and Msf::Core important for a security researcher developing a new tool?|
> 
> _Model Answer: Rex handles low-level protocols and data manipulation (like HTTP or Base64) which are generic, while Msf::Core handles framework-specific logic (like session management). Knowing this allows a developer to use Rex libraries in standalone Ruby scripts outside of Metasploit, or properly integrate a module into the Core without reinventing the wheel for protocol handling._

### Modules and Locations

While libraries provide the foundation, the framework uses specialized modules to execute specific operational tasks like scanning and exploitation.

**Primary Locations:**

- Standard Store: `/usr/share/metasploit-framework/modules/`
    
- Custom/User Store: `~/.msf4/modules/`
    

> |   |   |
> |---|---|
> ||**Key Point: Persistence**|
> 
> Always store your custom modules in `~/.msf4/modules/`. The standard store in `/usr/share/` is often overwritten during system updates, which could result in the loss of your custom work.

Modules can be loaded at runtime using the `-m` option:

```
msfconsole -m ~/example-modules/
```

The main module types include:

|   |   |
|---|---|
|Module|Description|
|Exploits|Modules that use payloads and execute commands to leverage system weaknesses and gain access to target systems.|
|Auxiliary|Information gathering tools such as port scanners, fuzzers, and sniffers. These are effectively exploits without a payload.|
|Payloads|Code or shellcode intended to run on the target after a successful exploit, often used to open Meterpreter or command shells.|
|Encoders & Nops|**Encoders:** Obfuscate payloads to evade detection.  <br>**Nops:** Keep payload sizes consistent and create randomized byte sequences to bypass IDS/IPS.|
|Metasploit Mixins|Classes included in other modules to share common methods or override existing class methods.|

### Plugins

Plugins extend the framework's functionality by working directly with the API. Note that plugins generally only work within the **msfconsole** environment.

**Key Capabilities:**

- Manipulate the framework and hook into the event subsystem.
    
- Automate specific tasks and add new console commands.
    

Examples include the `pattern_create` tool for exploit development and the `pentest` plugin for common engagement tasks.

## METASPLOIT OBJECT MODEL

Metasploit relies on a modular architecture where every component is treated as a Ruby class, ensuring consistency across development.

**Class Inheritance**

- Modules inherit from a type-specific class.
    
- The type-specific class inherits from the `Msf::Module` class.
    
- A standard API is shared between modules.
    

**Payload Assembly**

- Payloads are dynamically created at runtime.
    
- The framework glues together "stagers" (delivery) with "stages" (execution).
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Stagers vs Stages**|
> 
> It is common to confuse these two payload components.  
> A **Stager** is a small, compact code responsible for establishing the connection (e.g., `reverse_tcp`).  
> The **Stage** is the larger payload downloaded by the stager that provides the full functionality (e.g., `Meterpreter`).

## METASPLOIT FILESYSTEM

While the object model defines runtime behavior, the filesystem dictates where these resources physically reside on the disk.

> |   |   |
> |---|---|
> ||**Watch out for this: Editing Core Files**|
> 
> Avoid editing files directly in the `/usr/share/metasploit-framework/` directory. System updates (via apt or other package managers) will overwrite these files, discarding your changes and potentially breaking the installation. Always use the `~/.msf4` directory for customization.

### Data

Contains editable files used by Metasploit, including binaries for exploits, wordlists, and images.

![](https://cdn.cyberranges.com/public/user/63106335a85b73000733e834/10a3ca6b_data.png)

### Documentation

Stores the framework's documentation files.

![](https://cdn.cyberranges.com/public/user/63106335a85b73000733e834/1ed69620_documentation.png)

### Lib

Contains the core code base of the framework (libraries discussed previously).

![](https://cdn.cyberranges.com/public/user/63106335a85b73000733e834/1477bbb1_lib.png)

### Modules

The repository for the actual MSF modules: exploits, auxiliary, post, payloads, encoders, and nops.

![](https://cdn.cyberranges.com/public/user/63106335a85b73000733e834/d0749338_modules.png)

### Plugins

The storage location for the plugins available to the framework.

![](https://cdn.cyberranges.com/public/user/63106335a85b73000733e834/65763620_plugins.png)

### Scripts

Contains Meterpreter scripts and other external scripts.

![](https://cdn.cyberranges.com/public/user/63106335a85b73000733e834/c9ecd9ef_scripts.png)

### Tools

Holds various useful command-line utilities for development and auxiliary tasks.

![](https://cdn.cyberranges.com/public/user/63106335a85b73000733e834/22903c23_tools.png)

## INTERACTING WITH METASPLOIT

As mentioned in the interfaces section, most interaction in the free version occurs via the **msfconsole**. To begin an interactive session, execute the following command in the terminal:

```
msfconsole
```

Below is a reference of common commands used to navigate and control the console.

|   |   |
|---|---|
|Command|Description|
|help|List and describe all available commands.|
|banner|Display a random banner (similar to the launch screen).|
|color|Toggle output color (true, false, or auto).|
|connect|Connect to a remote host (similar to Netcat or Telnet).|
|exit|Exit the msfconsole.|
|grep|Match a pattern in the output of another command (e.g., `grep http search apache`).|
|jobs|List and terminate background jobs.|
|load|Load a plugin from the directory (Arguments passed as key=val).|
|unload|Unload a plugin and remove extended commands.|
|sessions|List, interact with, and kill spawned sessions (Shells, Meterpreter, VNC).|
|sessions -l|List active sessions.|
|sessions -i [ID]|Interact with a specific session ID.|
|show auxiliary|List available auxiliary modules (scanners, fuzzers, DoS).|
|show exploits|List all exploit modules.|
|show payloads|List payloads available in the current context.|
|show encoders|List all encoders.|
|show nops|List all NOP Generators.|
|clear|Clear the text in msfconsole.|
|history|View command history.|
|search|Identify modules by keywords.|

> |   |   |
> |---|---|
> ||**Reflection Point:** When would you use the `grep` command in conjunction with `search`, and how does this differ from just searching?|

Model Answer: The search command queries the Metasploit database for modules matching a term. The grep command filters the text output of the search. For example, if you search for 'apache', you might get hundreds of results. Using 'grep "exploit" search apache' helps you see only the exploit modules from that list, removing auxiliary or post modules from the view.

> |   |   |
> |---|---|
> ||Reflection Points**:** What do you Remember? Take a moment to pause and think about what we've covered:  <br>* What have we done so far?|

_Answer: is in the conclusion_

## CONCLUSION

We've explored the foundational components of the Metasploit Framework and its core architecture. Specifically, we analyzed the relationship between the **filesystem hierarchy**, the **libraries** (such as Rex and Msf::Core), and the **modular object model**.

Mastering these structural elements provides the context necessary to troubleshoot module failures, navigate the console efficiently, and prepare for custom exploitation tasks. This technical baseline is the critical starting point as we delve into specific scenarios and demonstrate how these individual elements work together to perform a complete penetration test.

Go ahead and answer the questions.