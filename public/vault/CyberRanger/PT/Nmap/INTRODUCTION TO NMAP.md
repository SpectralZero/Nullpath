Attackers can’t breach what they can’t find, and neither can you defend what you can’t find. Unknown devices and unexpected services on a network create blind spots that attackers exploit for initial access and persistent footholds, at times spending weeks in the network undetected because no one knew what was running. In this playlist you'll learn to discover and map network assets, using Nmap. In this scenario you’ll learn what Nmap is, how it works, features, installation, and basic usage.

## **WHAT IS NMAP?**

Nmap (Network Mapper) is an open-source, cross-platform network scanning and security auditing utility that provides valuable information about hosts on a network. It is mainly used for detecting live hosts, testing firewalls, and enumerating services on both TCP and UDP ports.

## **HOW DOES IT WORK?**

Nmap works by sending specially crafted packets on a network to determine what hosts are active, what OS they are running, what services are running, and whether a stateful firewall is present.

This information helps penetration testers identify vulnerabilities and misconfigurations so that they can be patched or mitigated.

> |   |   |
> |---|---|
> ||**Key Point: Nmap is an Active Scanner**|
> 
> Unlike passive traffic monitors, Nmap actively sends probes to target systems. This means its activity is visible and can be logged by firewalls and intrusion detection systems (IDS). Always ensure you have proper authorization before scanning any network.

Now that you understand the basic principle of how Nmap operates, let's explore the specific features that make it such a powerful tool.

## **NMAP FEATURES**

![](https://cdn.cyberranges.com/public/user/6205120716e4af0007f47b7a/40aeb6ee_NmapFeatures.png)

Nmap offers capabilities that security professionals rely on daily:

- **Network mapping and host discovery** help you identify which devices are active on a network segment.
    
- **Port scanning** reveals which network services are accessible on target systems.
    
- **Operating system detection** can determine what platform a device is running.
    
- **Service version detection** identifies the specific software and versions listening on open ports.
    
- The **Nmap Scripting Engine** extends these capabilities, allowing you to enumerate services in detail and check for known vulnerabilities.
    
- When testing security controls, **firewall detection and evasion techniques** such as packet fragmentation and decoy scanning help evaluate how well defensive measures perform under different conditions.
    

> |   |   |
> |---|---|
> ||**Reflection Point:** Based on the features described, how might Nmap be used differently by a network administrator versus a penetration tester?|
> 
> _Model Answer: A network administrator might use Nmap for asset inventory, verifying that only authorized services are running, and checking for configuration errors. A penetration tester would use the same features to find potential attack vectors, such as identifying outdated service versions with known exploits or discovering misconfigured firewalls._

To put these features into practice, you will use a provided lab environment. Here are the details for accessing it.

## Lab Access Guidelines

To support completion of this scenario, you are provided with a Kali VM to follow along with the techniques demonstrated in this scenario.

Browser based access is provided via the ssh service for webshell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Kali|192.168.125.10|kali|hacker|

For VPN access steps, see the Rules section.

**NOTE:** Some sections of this scenario may not be completed in the provided VM as internet access is restricted.

## **INSTALLING NMAP**

Nmap is available on Linux, Windows, macOS, and BSD, with a GUI version called Zenmap for user-friendly scanning.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Nmap vs. Zenmap**|
> 
> Nmap is the core command-line engine that performs the scans. Zenmap is the official graphical user interface (GUI) that provides a front-end to the Nmap engine. Both use the same underlying scanning technology, but Zenmap offers visual tools, scan profiles, and easier results management, which can be helpful for complex scans or for those less comfortable with the command line.

## INSTALLING NMAP ON LINUX

You can install Nmap on most major Linux distributions using the appropriate package manager. On the provided Kali VM, which is Debian-based, you can use the following command:

```
sudo apt-get update && sudo apt-get install nmap -y
```

For other common distributions, the commands are as follows:

- **Fedora:** `sudo dnf install nmap`
    
- **RHEL/CentOS:** `sudo dnf install nmap`
    
- **Arch Linux:** `sudo pacman -S nmap`
    

### Installing Zenmap on Debian Based Distributions

By default, Nmap does not maintain the Zenmap package for Debian-based distributions. The recommended method is to convert the official RPM package to a Debian package using a tool called `alien`, which is often faster and more straightforward than compiling from source. The process is as follows:

1. **Install Alien:** First, install the conversion utility. The Kali Linux system you have been provided access to already has the Zenmap RPM package downloaded in the download directory.
    
    ```
    sudo apt-get install alien -y
    ```
    
2. **Convert the RPM Package:** After downloading the Zenmap RPM package (if not already present), navigate to its location and run the following command to convert it to a Debian (.deb) package.
    
    ```
    alien zenmap-7.80-2.noarch.rpm
    ```
    
    > |   |   |
    > |---|---|
    > ||**Watch out for this: Version-Specific Filenames**|
    > 
    > The filename `zenmap-7.80-2.noarch.rpm` is version-specific. When you download the latest version from the Nmap website, you must substitute the filename in the `alien` and `chmod` commands with the exact name of the file you downloaded, or the commands will fail.
    
    ![](https://cdn.cyberranges.com/public/user/6205120716e4af0007f47b7a/aa5f66ce_AlienZenmap.png)
3. **Set Execute Permissions:** Make the newly created Debian package executable.
    
    ```
    chmod +x zenmap_7.80-2.all.deb
    ```
    
4. **Install the Debian Package:** Finally, install the Zenmap package using the Debian Package Management Utility (`dpkg`).
    
    ```
    sudo dpkg -i zenmap_7.80-2.all.deb
    ```
    
    **NOTE:** dpkg is used to install, remove and manage Debian packages
    
    ![](https://cdn.cyberranges.com/public/user/6205120716e4af0007f47b7a/87a49439_ZenmapInstallation.png)

You can now launch Zenmap by opening your application tray and searching for Zenmap as shown in the following screenshot.

![](https://cdn.cyberranges.com/public/user/6205120716e4af0007f47b7a/09bc2567_ZenmapKaliAppTray.png)

This will open up a Zenmap instance, Zenmap will provide you with a GUI front-end for Nmap that functions similarly to the command line interface with a few helpful scan templates as highlighted in the following image.

![](https://cdn.cyberranges.com/public/user/6205120716e4af0007f47b7a/1a403624_ZenmapKaliLinux.png)

### INSTALLING NMAP ON WINDOWS

In order to install Nmap on Windows, you will need to download the Nmap setup from: https://nmap.org/download.html

The Nmap Windows setup file can be downloaded under the Microsoft Windows binaries section, as highlighted in the following image.

**NOTE:** The Nmap self-installer for Windows comes pre-packaged with both the standard Nmap command-line interface as well as Zenmap.

![](https://cdn.cyberranges.com/public/user/6205120716e4af0007f47b7a/c19f2f8e_NmapWindows.png)

After downloading the Nmap setup and running it, you will be prompted with a standard installation wizard as shown in the following image.

![](https://cdn.cyberranges.com/public/user/6205120716e4af0007f47b7a/48e35cc7_NmapWindowsInstallation.png)

Ensure to select all components to be installed as highlighted in the preceding image.

During the course of the installation, you will also be prompted to install Npcap as shown in the following image.

![](https://cdn.cyberranges.com/public/user/6205120716e4af0007f47b7a/431b38f8_NmapWindowsNpcap.png)

After installing Npcap, the installer will complete and Nmap will be accessible in two ways:

- Nmap from the command line (Standard interface for using Nmap)
    
- Zenmap - GUI implementation of Nmap.
    

After the installation, you can access Nmap from the Windows command line by running the following command:

```
nmap
```

If the installation was successful, running the preceding command should display the Nmap help menu as shown in the following image.

![](https://cdn.cyberranges.com/public/user/6205120716e4af0007f47b7a/598aed27_NmapWindowsDocumentation.png)

You can also access Zenmap on Windows by clicking on the Zenmap shortcut created upon successful installation of Nmap.

Zenmap will provide you with a GUI front-end for Nmap that functions similarly to the command line interface with a few helpful scan templates as highlighted in the following image.

![](https://cdn.cyberranges.com/public/user/6205120716e4af0007f47b7a/1bfd5989_ZenmapWindows.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why is it significant that Nmap is a cross-platform tool, available on Linux, Windows, and macOS?|

_Model Answer: Its cross-platform nature means that security professionals can use a consistent, powerful toolset regardless of their own operating system or the environment they are assessing. It ensures that skills learned on one platform are directly transferable to another, making it a universally valuable tool in the industry._

With Nmap successfully installed on your system, you are now ready to perform your first scan.

## **NMAP BASIC USAGE**

> |   |   |
> |---|---|
> ||**Watch out for this: Unauthorized Scanning is Illegal**|
> 
> Never run Nmap against hosts or networks without explicit, written permission from the owner. Unauthorized scanning can be perceived as a hostile act and may have serious legal and professional consequences. All scans in this lab should be directed only at the provided target VMs or `localhost`.

You can access the Nmap help menu across all supported platforms by running the following command:

```
nmap
```

A good first scan is to check your own machine. By running `nmap -A -T4 localhost`, you're telling Nmap to perform an aggressive scan (`-A`) which enables OS detection, version detection, script scanning, and traceroute. The `-T4` sets the timing template to "aggressive," making the scan faster. The target is `localhost`, which is your own machine.

We can perform an advanced Nmap scan with the timing template -T4 on localhost by running the following command:

```
nmap -A -T4 localhost
```

> |   |   |
> |---|---|
> ||**Key Point: The Power of -A**|
> 
> The `-A` option is a convenient shortcut that enables OS detection (`-O`), version detection (`-sV`), script scanning (`-sC`), and traceroute (`--traceroute`). While powerful for comprehensive enumeration, it is also one of the most intrusive and easily detectable scan types.

```
$ nmap -A -T4 localhost
Starting Nmap 7.91 ( https://nmap.org ) at 2022-03-31 21:40 EDT
Nmap scan report for localhost (127.0.0.1)
Host is up (0.00011s latency).
Other addresses for localhost (not scanned): ::1
Not shown: 999 closed ports
PORT STATE SERVICE VERSION
22/tcp open ssh OpenSSH 8.7p1 Debian 4 (protocol 2.0)
| ssh-hostkey:
| 3072 b5:b5:fb:a3:7f:e0:04:95:39:d3:04:2d:e8:19:7e:d3 (RSA)
| 256 ec:64:79:63:2f:01:fd:e3:a9:da:17:fc:42:f1:99:57 (ECDSA)
|_ 256 83:e3:12:c7:4a:e4:af:64:ba:c4:0f:b4:2a:77:e4:4a (ED25519)
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel
Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
Nmap done: 1 IP address (1 host up) scanned in 0.92 seconds
```

The output is easy to read. You'll see the Port number and protocol (like 22/tcp), its State (open, closed, or filtered), the Service running on it (like ssh), and often the Version of that service. This detailed information is exactly what a penetration tester needs to start looking for potential vulnerabilities.

As shown in the preceding output, the results of a Nmap scan are sorted into columns:

- Port - TCP/UDP Port.
    
- State - State of the port (open, closed, filtered).
    
- Service - Service running on a specific port.
    
- Version - Service version of the service running on a specific port.
    

In this instance, we have been able to discover that the Kali Linux system only has TCP port 22 open. This port is typically used by the SSH protocol to facilitate communication between an SSH server and clients.

> |   |   |
> |---|---|
> ||**Reflection Point:** The scan of `localhost` revealed an OpenSSH service on port 22. What would your next step be if you were assessing this machine for vulnerabilities?|

_Model Answer: A logical next step would be to research the specific version of OpenSSH (8.7p1 Debian 4) for any known public vulnerabilities (CVEs). You could also use Nmap's Scripting Engine (NSE) with scripts in the `ssh` and `vuln` categories to actively check for misconfigurations or weaknesses, such as weak credentials or outdated cryptographic algorithms._

## **CONCLUSION**

In this scenario, you learned what Nmap is, its core features, and how to install it on various operating systems. You performed a basic scan to identify open ports and services on your local machine, interpreting the results to understand the system's network footprint. The key takeaways are that Nmap is a powerful active scanner used for network discovery, and even a simple scan can provide critical information for both network administration and security auditing. Proper authorization is crucial before scanning any network.