## INTRODUCTION

Ncrack is a high-speed parallel cracking tool designed for penetration testers requiring a dynamic engine that adapts to network feedback. Unlike generic brute-forcing tools, Ncrack uses a modular architecture to support a wide range of protocols, including SSH, RDP, FTP, Telnet, HTTP(S), SMB, and Database services (MySQL, MongoDB, etc.). This adaptability allows for rapid, large-scale auditing of multiple hosts while balancing thoroughness with the stealth required to avoid service disruption. In this scenario, you will utilize Ncrack to identify weak credentials across four distinct services, demonstrating the tool's capability to handle both cleartext and encrypted protocols efficiently.

> |   |   |
> |---|---|
> ||**Key Point: Modular Architecture**|
> 
> Ncrack's modular nature allows security professionals to strictly target the protocols relevant to their environment (e.g., RDP for Windows, SSH for Linux), avoiding unnecessary noise on the network.

## LAB ACCESS GUIDELINES

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser based access is provided via the web service for GUI and ssh service for webshell.

|   |   |   |   |
|---|---|---|---|
|VM|IP|Username|Password|
|Attacker Machine|192.168.125.20|kali|password|
|Windows Server|192.168.125.80|||
|Web Server|192.168.125.100|||

For VPN access steps see the Rules section.

## INSTALLING NCRACK

While Ncrack is often pre-packaged with security distributions, understanding the manual compilation process ensures access to the latest protocol modules and patches not yet available in standard repositories.

Ncrack is available for platforms like Linux, BSD, Windows, and Mac OS X. It comes pre-installed on Kali Linux but if you would like to install manually when needed, you can follow the steps below:

The first step would be to pull the compressed installation folder by running the command below:

```
wget https://nmap.org/ncrack/dist/ncrack-0.7.tar.gz
```

The next step would be to decompress the folder by running the command below:

```
tar -xzf ncrack-0.7.tar.gz
```

Change your current working directory to the folder and type the command below:

```
./configure
```

After this command has run successfully, run the following commands to finish setting up:

```
Make # builds the code
su root # switch to the root user
make install # compile the install file
```

After this, you can test if the tool is successfully installed by typing $(which ncrack). If the installation was successful, it should display a path.

> |   |   |
> |---|---|
> ||**Reflection Point: Source vs. Package**|
> 
> _Why might a penetration tester choose to compile Ncrack from the source rather than using the version pre-installed on a distribution like Kali Linux?_

_Model Answer: Compiling from source ensures you have the absolute latest version of the tool, including the newest modules, performance improvements, and bug fixes that may not yet have been pushed to the package repositories._

## NCRACK USAGE

Mastering the command-line syntax is essential for fine-tuning the attack intensity and targeting specific non-standard ports, which reduces network noise during an engagement.

To see all usage options, you can use the command, ncrack -h, as shown below:

```
Ncrack 0.7 ( http://ncrack.org )
Usage: ncrack [Options] {target and service specification}
TARGET SPECIFICATION:
Can pass hostnames, IP addresses, networks, etc.
Ex: scanme.nmap.org, microsoft.com/24, 192.168.0.1; 10.0.0-255.1-254
-iX <inputfilename>: Input from Nmap's -oX XML output format
-iN <inputfilename>: Input from Nmap's -oN Normal output format
-iL <inputfilename>: Input from list of hosts/networks
--exclude <host1[,host2][,host3],...>: Exclude hosts/networks
--excludefile <exclude_file>: Exclude list from file
SERVICE SPECIFICATION:
Can pass target specific services in <service>://target (standard) notation or
using -p which will be applied to all hosts in non-standard notation.
Service arguments can be specified to be host-specific, type of service-specific
(-m) or global (-g). Ex: ssh://10.0.0.10,at=10,cl=30 -m ssh:at=50 -g cd=3000
Ex2: ncrack -p ssh,ftp:3500,25 10.0.0.10 scanme.nmap.org google.com:80,ssl
-p <service-list>: services will be applied to all non-standard notation hosts
-m <service>:<options>: options will be applied to all services of this type
-g <options>: options will be applied to every service globally
Misc options:
ssl: enable SSL over this service
path <name>: used in modules like HTTP ('=' needs escaping if used)
db <name>: used in modules like MongoDB to specify the database
domain <name>: used in modules like WinRM to specify the domain


-------snip-------

MODULES:
SSH, RDP, FTP, Telnet, HTTP(S), Wordpress, POP3(S), IMAP, CVS, SMB, VNC, SIP, Redis, PostgreSQL, MQTT, MySQL, MSSQL, MongoDB, Cassandra, WinRM, OWA, DICOM
EXAMPLES:
ncrack -v --user root localhost:22
ncrack -v -T5 https://192.168.0.1
ncrack -v -iX ~/nmap.xml -g CL=5 ,to=1h
SEE THE MAN PAGE (http://nmap.org/ncrack/man.html) FOR MORE OPTIONS AND EXAMPLES
```

The most common command syntax that you will mostly use is displayed below.

```
ncrack -U <userlist> -P <passlist> <IP> -p <protocol>
```

- -U: provides the name of the wordlist which has usernames inside.
    
- -P: provides password wordlist.
    
- IP: the IP to attack.
    
- -p: stands for service
    

> |   |   |
> |---|---|
> ||**Easy to Confuse: Case Sensitivity in Flags**|

In Ncrack (and Nmap), flag case sensitivity is critical. It is easy to confuse **-p** (lowercase) which is used to specify the **protocol/service**, with **-P** (uppercase) which is used to specify the **password list**.

> |   |   |
> |---|---|
> ||**Key Point: Non-Standard Ports**|
> 
> In any case the service is running on a non-standard port, you would need to specify the port after IP Address. For example, `ncrack -U <userlist> -P <passlist> <IP:port> -p <protocol>`

You will now learn how to brute force four different services using ncrack.

## FTP

The first service to look at will be an FTP server and the goal is to retrieve a set of valid FTP credentials. File Transfer Protocol is a standard communication protocol used for the transfer of computer files from a server to a client on a computer network.

FTP is built on a client-server model architecture, using separate control and data connections between the client and the server. By default, the FTP port is 21 so we know what to type on the terminal.

In this case, the username wordlist ( user.txt ) has the right username inside, so let's go directly to the command.

Open the terminal in the kali machine and make sure you are in the same directory as the wordlists locations are, which in this case is the desktop.

Run the following command:

```
ncrack -U user.txt -P pass.txt ftp://192.168.125.100
```

> |   |   |
> |---|---|
> ||**Key Point: URI Syntax**|
> 
> Notice the syntax used above `ftp://` instead of using `-p ftp`. It’s an alternative to the former syntax and allows you to specify the target similarly to how you would in a web browser.

After executing the command, you will discover a valid username and password combination.

The password is hidden from the screenshot, as it is supposed to be submitted to the provided questions.

![](https://cdn.cyberranges.com/public/user/61baf7cd16e4af0007602f58/164d135c_ftp-ncrack.png)

## SSH

While FTP transmits credentials in cleartext, SSH is designed for encrypted communication, yet it remains vulnerable to brute-force attacks if weak passwords are used. Ncrack handles the SSL negotiation automatically, requiring only a slight adjustment to the target protocol.

The Secure Shell Protocol (SSH) is a cryptographic network protocol for operating network services securely over an unsecured network. Its most notable applications are remote login and command-line execution.

Run the command below:

```
ncrack -vv -u kali -P pass.txt 192.168.125.100 -p ssh
```

**NOTE:** The option **-vv** means that you are on verbose mode, which essentially means that you want the tool to display more information on what it is doing. The **-u** lowercase means only test the provided username, which in our case it's the kali username.

> |   |   |
> |---|---|
> ||**Watch out for this: Account Lockouts**|
> 
> Aggressive brute-forcing, particularly on SSH, can trigger account lockouts or automated defense mechanisms like Fail2Ban. When auditing production systems, you must ensure your testing parameters (timing and intensity) do not cause a denial of service for legitimate users.

![](https://cdn.cyberranges.com/public/user/61baf7cd16e4af0007602f58/011ba15f_ssh-ncrack.png)

## TELNET

Having tested modern encrypted remote access, we will now target Telnet, a legacy protocol often found on older infrastructure that lacks the security features of SSH.

Telnet is an application protocol used on the Internet or local area network to provide a bidirectional interactive text-oriented communication facility using a virtual terminal connection.

The command for cracking will be with a few different keywords from above, run the command below:

```
ncrack -vv -U user.txt -P telnetpass.txt 192.168.125.100 -p telnet
```

You have used another wordlist called telnetpass.txt which contains a list of potential passwords.

The output should give us the password and discovered credentials on the terminal console, as shown below.

![](https://cdn.cyberranges.com/public/user/61baf7cd16e4af0007602f58/e13b7318_telnet-ncrack.png)

> |   |   |
> |---|---|
> ||**Reflection Point: Protocol Security**|
> 
> _Why is discovering a Telnet service running in a modern production environment considered a critical finding during a penetration test?_

_Model Answer: Telnet transmits all data, including usernames and passwords, in cleartext. This allows an attacker on the same network to easily sniff credentials using tools like Wireshark, unlike SSH which encrypts the entire session._

## SMB

Moving from Linux-based services, we will now target the Server Message Block (SMB) protocol to audit credentials within a Windows environment.

In computer networking, SMB, which was also known as Common Internet File System, is a communication protocol for providing shared access to files and printers between nodes on a network. It also provides an authenticated inter-process communication mechanism. This service is installed on a Windows Server and let's find out the password for the user 'winadmin'. Type the command below:

```
ncrack -vv -U user.txt -P pass.txt 192.168.125.80 -p smb
```

You will get a similar output as shown below.

![](https://cdn.cyberranges.com/public/user/61baf7cd16e4af0007602f58/5eda91ea_smb-ncrack.png)

> |   |   |
> |---|---|
> ||**Reflection Point: Knowledge Check**|
> 
> _Can you recall the common Ncrack syntax that you would use to brute force the password of a certain user?_

_Model Answer: ncrack -U <userlist> -P <passlist> IP -p protocol:port_

## CONCLUSION

You have effectively utilized Ncrack to audit credentials across FTP, SSH, Telnet, and SMB protocols. By adapting the syntax to target specific services and analyzing the verbose output, you have demonstrated the ability to identify authentication weaknesses in both Linux and Windows environments. These techniques are critical for assessing network security postures and validating that strong password policies are enforced across all accessible services.