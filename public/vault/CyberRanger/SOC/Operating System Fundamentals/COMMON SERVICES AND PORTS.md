## **INTRODUCTION**

Understanding network services and their associated ports is fundamental for network configuration, troubleshooting, and security monitoring. This scenario covers the identification of privileged and common ports, the distinction between TCP and UDP services, and the practical application of diagnostic tools. You will utilize Linux (WSL) and Windows utilities—including netstat, telnet, and PowerShell—to inspect active connections, modify port configurations, and map services to their underlying protocols.

## LAB ACCESS GUIDELINES

To support the completion of this scenario, you are provided with a Windows VM that can be used for receiving reverse connections.

The Windows VM has been configured with an Ubuntu subsystem using WSL and can be accessed as shown:

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/1234d9bb_common11.png)

You will be presented with terminal access as shown

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/99342695_common12.png)

Browser-based access is provided via the web service for GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|windows_10|192.168.125.18|admin|p_assword7|
|DESKTOP-1T43HO0|192.168.125.18|rangeadmin|password_CR1|

For VPN access steps, see the Rules section.

## **DEFINITIONS AND BASIC CONCEPTS**

Before analyzing traffic, it is necessary to establish the standard logical structures used by operating systems to manage network requests.

A port can be defined as a logical entity or an addressable network location in an operating system that can be used to access a service. Service in this case could be a program running in the background, carrying out a specific task, or waiting to be utilized.

Ports are identified by numbers that range from 0-65535 and are divided into 3 network ranges:

1. **1-1023** - referred to as system ports or common well-known ports. These port ranges are reserved for running privileges in a system
    
2. **1024-49151** - referred to as registered ports and are used by vendors for their applications. They are available for registration at IANA - the authority that oversees global IP address allocation
    
3. **49151-65535 -** referred to as dynamic ports and are mostly used by customized services. They cannot be registered with IANA
    

> |   |   |
> |---|---|
> ||**Key Point: Privileged Ports and Security**|
> 
> The "System Ports" (1-1023) are significant because, on Unix-like systems, only the root user can bind a service to them. If you see a service running on port 80 or 443, it indicates the process was started with administrative privileges, which is a key factor when assessing potential attack surfaces.

### Binding 

Binding is a process when a running service wants to associate its input and output file descriptors with an IP address and port number, e.g. When Apache service is running it could bind to the localhost IP and port 80 i.e 127.0.0.1:80.

> |   |   |
> |---|---|
> ||**Easy to Confuse: Binding Interfaces**|
> 
> Binding to **127.0.0.1** (Localhost) makes a service accessible _only_ from within the machine itself. Binding to **0.0.0.0** makes the service accessible from _any_ network interface (and potentially the internet). Misconfiguring this is a common security error.

Having defined the logical addresses, we must now examine the rules that govern how data is actually transmitted between these points.

## **TRANSPORT PROTOCOLS**

The choice of transport protocol dictates the reliability and speed of the service, influencing how applications communicate directly. There are 2 types:

1. TCP - TCP (Transmission Control Protocol) is a connection-oriented protocol, which means you first establish a connection to use it. It guarantees no errors in the delivery of data, making it ideal for sending images, web page data, videos, etc
    
2. UDP - UDP (User Datagram Protocol) is a connection-less protocol, much simpler and faster than TCP as it does not require an established connection, and It does not include error-checking
    

Different ports and services rely on the different transport protocols that we have listed above. e.g. HTTP runs over the TCP protocol.

> |   |   |
> |---|---|
> ||**Reflection Point:** Why would a service like a live video stream prioritize UDP over TCP, despite the lack of error checking?|

_Model Answer: In live streaming, speed and real-time delivery are more critical than perfect accuracy. Waiting for TCP to retransmit a lost packet would cause buffering or lag, whereas UDP simply ignores the lost packet and continues playing the newest data._

With a solid understanding of protocols and standard assignments, we can now look at specific standard implementations. Recognizing these default assignments enables rapid identification of potential misconfigurations or unauthorized services.

## **COMMONLY USED PORTS AND SERVICES**

Common services such as HTTP, FTP, and SSH use specially reserved port numbers to carry out any communication. We will categorize these into Web, File Transfer, Remote Access, Mail, and Infrastructure services.

![](https://cdn.cyberranges.com//public/user/6930678fdabdba0ee85a34c3/ae8af2c7_Gemini_Generated_Image_ng6272ng6272ng62.jpg)

> |   |   |
> |---|---|
> ||**Watch out for this: Non-Standard Ports**|
> 
> Never assume a service based solely on its port number. While port 80 is the standard for HTTP, malware or legitimate administrators may run services on non-standard ports (e.g., SSH on 2222 or a web server on 8080) to evade basic detection filters.

> |   |   |
> |---|---|
> ||**Reflection Point:** If you needed to secure a legacy server running Telnet (port 23), which modern protocol should you replace it with and why?|

_Model Answer: You should replace Telnet with SSH (Secure Shell) on port 22. Telnet sends data in cleartext (including passwords), while SSH encrypts the entire session._

Knowledge of standard ports is essential, but security professionals must be able to verify these on live systems. We will now move from theory to practice by interacting with these ports directly.

### Viewing active connections information

In this section, we will look at the different commands that can be used to view session information for the different services running on the different ports in a system. Analyzing active connections allows you to distinguish between legitimate traffic and potential unauthorized backdoors.

We will explore the netstat command, which can be used to interact with active connections in both a Windows and Linux system

**NOTE:** The commands used in the Linux system shown below are for demonstration purposes and should not be run in the WSL terminal since it relies on Windows to make any connections.

To view the summary for running TCP connections in a Linux system:

```
 netstat -st | more
```

We can also view the listening TCP, and UDP ports as shown:

```
netstat -tupln
        
```

The options used with netstat are :

- t: TCP connection
    
- u: UDP connection
    
- p: display PID/program name
    
- l: display listening programs
    
- n: display numerical addresses
    

We can view the same information on Windows as well, displaying the closed or open ports

**NOTE:** Some switches in the netstat command require admin privileges on a Windows system. You will need to start Powershell as an administrator to use them.

The command below does not require elevated privileges

```
netstat -a
```

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/659c3775_Common18.png)

The command below requires administrator privileges.

```
netstat -ab
```

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/0271a832_common14.png)

The output is shown below:

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/fe32f1ac_Common14.png)

The options used with netstat are:

- a: View all listening connections
    
- b: Display the executable involved in creating the connections
    

> |   |   |
> |---|---|
> ||**Watch out for this: WSL vs Host Networking**|
> 
> WSL often has its own network namespace, so `netstat` inside WSL might not show ports listening on the main Windows host.

> |   |   |
> |---|---|
> ||**Reflection Point:** When analyzing the output of `netstat -a`, what is the practical difference between a connection state of `LISTENING` and `ESTABLISHED`?|

_Model Answer: LISTENING means the computer is waiting for an incoming connection on that port. ESTABLISHED means there is an active, open session with another computer._

### The /etc/services file

The /etc/services file is used by applications to translate human-readable service names into port numbers when connecting to a machine across a network.

On Linux, the file is located in the `/etc/services` directory.

You can view it as shown:

```
rangeadmin@DESKTOP-1T43HO0:~$ less /etc/services
```

You will get the following output.

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/9fef83c1_common15.png)

On Windows, the file is located in the `C:\Windows\System32\drivers\etc\services` directory

You can view the file as shown:

```
PS C:\WINDOWS\system32> more C:\Windows\System32\drivers\etc\services
```

The output is shown below:

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/e8c6612c_common1.png)

**NOTE:** Editing the `/etc/services` file does not change the port a service actually listens on; it only changes how the system maps names to numbers for display purposes.

### Testing connections to ports using telnet

Telnet can be used to test whether a TCP port is open or closed on both Linux and Windows

The command is `telnet <host> <port>`

When a connection succeeds, you will get the following output on Linux

```
telnet localhost 8080
```

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/9ff5fe0b_Common16.png)

The same can be done on Windows. In this case, when the connection does not exist, and we get the error shown

```
telnet localhost 12
```

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/74f4df34_Common17.png)

### Increasing local port range

If your system opens a lot of outgoing connections due to several running services, it is advisable to increase your local port range. By default, the local port range of 1-1023 is small. Heavy network traffic servers e.g. load balancers require this operation.

Begin by finding your current port range

**NOTE:** Running the above command in the ubuntu subsystem will not give you any listening ports. The listening ports will only be displayed on the main Windows host as the Ubuntu VM is just a virtualized subsystem.

```
cat /proc/sys/net/ipv4/ip_local_port_range
```

Or alternatively, 

```
sysctl net.ipv4.ip_local_port_range
```

Proceed to set the new local port range

```
echo 1024 65535 > /proc/sys/net/ipv4/ip_local_port_range
```

1024 is the first number that defines the start of the new local port range while 65535 is the last number in the port range

It is advisable to use 2 numbers that have different parity (one is odd, and the other is even).

The same can be done on Windows

Showing the port ranges

```
PS C:\WINDOWS\system32> netsh int ipv4 show dynamic tcp
```

The output is as shown:

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/3fade330_Common12.png)

Change the port range

```
netsh int ipv4 set dynamicport tcp start=10000 num=1000
```

The output is as shown:

![](https://cdn.cyberranges.com/public/user/636b8903c0ce0f000793711a/e4266f56_Common13.png)

The command sets the dynamic port range to start at port, 10000 and to end at port 10999 (1000 ports)

## **CONCLUSION**

We have come to the end of this scenario, covering the common services and ports. You have successfully identified common TCP and UDP services, analyzed active connections using netstat, and manipulated local port ranges. Mastery of these fundamental networking concepts allows for more effective firewall policy creation, incident response analysis, and system hardening.