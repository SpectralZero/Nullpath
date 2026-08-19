As this scenario is part of the Ethical Ninja course, you will be required to apply skills used in the **Ethical Ninja - Information Gathering** scenario while answering the questions.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.201|kali|hacker|

For VPN access steps see the Rules section.

## **SPECIFYING TARGETS**

Before we even begin it is important to better understand how targets can be specified in nmap. As you know there are different ways of specifying a target: 

Hostname

```
www.google.com
```

A single IP address

```
192.168.1.23
```

Slash notation

```
192.168.1.0/24
```

Hyphens, commas, and asterisks

```
192.168.1.23-24
192.168.1.23,192.168.1.24
192.168.1.0.*
192.168.1-2.*
*.*.1.5       (Almost the entire Internet address space!!)
```

## **HOST ENUMERATION**

From the previous information gathering lab, we learned how to gather the IP address block of a target organization. It is now time to find out how many IP addresses from our identified range are actually live.

This process is called host enumeration or host discovery. Nmap is very useful and it has numerous options for doing host enumeration, in this lab we are going to look at the most used and successful ones.

The following nmap commands are associated with host discovery

```
-sL			List Scan - simply list targets to scan
-sn			Ping Scan - go no further than determining if host is online
-PS [portlist]		TCP SYN discovery to given ports
-PA [portlist]		TCP ACK discovery to given ports
-PU [portlist] 		UDP discovery to given ports
-PE			ICMP Echo scan (default ping)
-PP			ICMP Timestamp scan
-PM			ICMP Netmask scan
```

> Note that without the **-sn** flag nmap will by default begin port scanning the host to identify open ports. For the purposes of host discovery we do not wish to do that. Ensure that you always use the -sn flag during host discovery.

One useful feature we will use a lot in the following labs is the nmap interaction. After we've started nmap, while waiting for it to do its scan we can press the space bar key on the keyboard to inspect the progress of the scan and how much time it is left for the it to complete.

We've seen that the target organization ethical.ninja makes use of the 192.168.125.0/24 IP range. As you work through this lab please make a note of which IP addresses are live.  
  

List Scan to begin with let's try to use the -sL option

```
root@kali:~# nmap -sL -n 192.168.125.0/24
```

Nmap still does reverse-DNS resolution on the hosts to learn their names. This process, especially when scanning a large number of hosts such as in this case, could take a very long time. However, it is often surprising how much useful information simple hostnames give out. You may, for instance, quickly find out hosts of interest on a network such as dev.target.com which may be a development web server and which may be chosen by the attacker as the first target for further probing. Other than that, the list scan is a good sanity check to ensure that you have proper IP addresses for your targets.

The -n option in the above command disables DNS resolution, without it nmap will look up the DNS name of each machine and return it to the list.  
  

> When performing DNS resolution, if it can't access a DNS server for any reason the nmap scan can appear to hang or freeze. If a scan is taking more than a minute press the space bar. If you see a message mentioning _Parallel DNS resolution_ kill the command with <ctrl>-c and restart it with the extra **-n** parameter.  
>   
> If you know the DNS server of the target organisation you can specify its IP address using **--dns-servers <ip addresses>**

### Host discovery through SYN Scans

A SYN scan is specified with the -PS command option as in the following example

```
root@kali:~# nmap -sn -n -PS 192.168.125.0/24
```

With this scan, Nmap sends an empty TCP packet with the SYN flag set with a default destination port of 80. As we will see from the TCP three-way handshake, when a host wants to open a TCP connection with another host (typically a server such as a Web server, which runs on port 80), it will reply with a TCP packet once it receives a SYN flag packet. If the host is not listening on port 80 it will send a TCP packet with the RST flag set (unless a firewall prevents it)

### Host Enumeration through UDP Scan

This particular scan is useful in those cases where the firewall may just be filtering TCP connections. It works by sending an empty UDP packet to a given port. When a host receives a UDP packet on a non-listening port it will respond with ICMP port unreachable packet in return. Once again such a response will be seen by Nmap as evidence of the fact that the host is live. By default nmap chooses, on purpose, a very high port number (eg 31338) which the target host is unlikely to be listening on.

A UDP scan is specified with the -PU command option as in the following example:

```
root@kali~# nmap -sn -n -PU 192.168.125.0/24
```

### Host Enumeration Through ICMP "ping" Scan

The ping scan or commonly referred to as ping sweep is one of the simplest host enumeration methods which effectively sends out ping messages (ICMP echo request) to hosts and wait for replies.

If the host is alive it will send back an ICMP message which is the reply to the original ping message (ICMP echo reply).

An ICMP ping scan is specified with the -PE command option as in the following example:

```
root@kali~# nmap -sn -n -PE 192.168.125.0/24
```

### Default Nmap Host Enumeration

By default, if no enumeration method is selected and only the -sn option is present at the command Nmap will by default execute all of the following types of scans to determine whether or not the host is alive:

- TCP SYN packets to ports 443 (https) and 80 (http)
    
- An ICMP Timestamp Query
    
- An ICMP Echo Request (ping)
    

This scan type is executed using the following command:

```
root@kali~# nmap -sn -n 192.168.125.0/24
```

> The latest version on nmap has a very useful feature which tells us the reason why it received a particular response. The reason command option is very useful when performing a port scan as we will see later on in one of the labs. This flag helps us understand why certain ports appear to be in a particular state without having to do detail network analysis with tools such as tcpdump. It is suggested that you use this flag in every nmap scan that you do.

Let's try now running a Ping scan on the Lab network. First, let's try a simple Ping scan  
  

```
root@kali~# nmap -sn -n 192.168.125.0/24
```

Now let's re-run the same scan only this time add the reason option as shown below

```
root@kali~# nmap -sn -n 192.168.125.0/24 --reason
```

Notice how Nmap has actually added the reason why a certain host was found to be up. It will not however tell you why a certain host was down. In actual facts, it will only list the hosts which are up!

## **PORT SCANNING**

### Nmap Scan Types

Port scanning, i.e. being able to identify which ports are actually open on target hosts in a large network, is a real art. It is so because many variables need to be taken into consideration not to mention a very good understanding of the TCP/IP protocol. Nmap is a great tool for performing port scanning but as for any type of art, it first requires one to master the craftsman skills and competencies. Only then one can creatively and artfully achieve successful port scanning. This lab series tries to address the craftsman's skills by helping you practice the many techniques used by Nmap to perform a port scan. The following scan types are covered here:  
  

```
Flag	Type
-sS	TCP SYN scan
-sT	TCP connect scan
-sU	UDP Scan
-sN     TCP NULL 
-sF     TCP FIN
-sX	TCP Xmas
-sA	TCP ACK scan
-sO	IP Protocol Scan
```

### TCP SYN scan (-sS)

A TCP SYN scan is specified with the -sS command option as in the following example:

```
root@kali~# nmap -sS -n 192.168.125.254
```

This is by far the most popular (also nmap's default) scan option. It can be performed quickly, scanning thousands of ports per second on a fast network not hampered by restrictive firewalls. SYN scan is relatively unobtrusive and stealthy since it never completes the TCP connections. In fact, this scan is also often referred to as a half-open scan, because Nmap doesn't open a full TCP connection. A SYN packet is sent and if a SYN/ACK packet is received it means that the port is listening (open) and nmap does not complete the connection handshake by sending a further ACK packet; if a RST (reset) packet is received instead it means that the port is a non-listener (closed). If no response is received after several re-transmissions by nmap, the port is marked as filtered. The port is also marked filtered if an ICMP unreachable error is received.

### TCP connect scan (-sT)

A TCP connect scan is specified with the -sT command option as in the following example:  
  

```
root@kali~# nmap -sT -n 192.168.125.254
```

Compared to the SYN scan, the connect scan DOES complete the three-way handshake with the target host, after which Nmap closes the connection without sending data! Compared to the SYN scan, the TCP connect scan has the following characteristics:

- It takes longer (it has to perform a full connection)
    
- It requires more packets to obtain the same information (two packets sent instead of one)
    
- It leaves more traces behind. The target machines are more likely to log the connection. A decent IDS will catch either the SYN and connect scan, but most machines have no such alarm system. Many services on your average Unix system will add a note to syslog, and sometimes a cryptic error message.
    

TCP connect scan is the default TCP scan type when SYN scan is not an option. However, if SYN scan is available, it is usually a better choice than the TCP connect scan! The decision between the two lies in the network defenses present in the target network. If the network has an IDS system that detects half-open connections then a TCP connect scan is advised.

### UDP scans (-sU)

A UDP scan is specified with the -sU command option as in the following example:

```
root@kali~# nmap -sU -n 192.168.125.254
```

UDP scanning is where things get a little bit more complicated. Compared to TCP scanning (either SYN or TCP connect) the only way to be sure that a target is actually listening on a UDP port is to receive some packet back, either a protocol-specific response or an ICMP-type packet. If we do not receive any response it does not mean that the target port is a non-listener because UDP is unreliable and the response packet may have been dropped or lost in transit  
  

UDP scan works by sending an empty (no data) UDP header to every targeted port. The following four response scenarios are possible from a UDP scan

1. A service will respond with a UDP packet, proving that it is open (this is grace!)
    
2. If an ICMP port unreachable error is returned, the port is closed.
    
3. Other ICMP unreachable errors mark the port as filtered. Occasionally, If no response is received after retransmissions, the port is classified as open|filtered. This means that the port could be open, or perhaps packet filters are blocking the communication. Version detection (-sV) can be used to help differentiate the truly open ports from the filtered ones (more on this later)
    

A big challenge with UDP scanning is doing it quickly. Open and filtered ports rarely send any response, leaving Nmap to time out and then conduct re-transmissions just in case the probe or response were lost. Closed ports are often an even bigger problem. They usually send back an ICMP port unreachable error. But unlike the RST packets sent by closed TCP ports in response to a SYN or connect scan, many hosts rate limit ICMP port unreachable messages by default. Nmap detects rate limiting and slows down accordingly to avoid flooding the network with useless packets that the target machine will drop.

Let's try to re-run the above scan and try to figure that out! 

```
root@kali~#nmap -sU -n 192.168.125.0/24 -p 8080 --reason
```

###  TCP NULL (-sN), FIN (-sF), and Xmas scans (-X)

These three scan types exploit a subtle loophole in the TCP RFC 793 to differentiate between open and closed ports. When scanning systems compliant with this RFC text, any packet not containing SYN, RST, or ACK bits will result in a returned RST if the port is closed and no response at all if the port is open. As long as none of those three bits are included, any combination of the other three (FIN, PSH, and URG) are OK. Nmap exploits this with three scan types:

- Null scan (-sN) - Does not set any flag bits (TCP flag header is 0)
    
- FIN scan (-sF) - Sets just the TCP FIN bit.
    
- Xmas scan (-sX) - Sets the FIN, PSH, and URG flags, lighting the packet up like a Christmas tree.
    

These three scan types are exactly the same in behavior except for the TCP flags set in probe packets. If a RST packet is received, the port is considered closed, while no response means it is open|filtered.

The port is marked filtered if an ICMP unreachable error is received.

The key advantage to these scan types is that they can sneak through certain non-stateful firewalls and packet filtering routers. Another advantage is that these scan types are a little more stealthy than even a SYN scan.

As an example, in your terminal window execute the following scans in the Core Lab network.

```
root@kali~# nmap -sN 192.168.125.0/24
root@kali~# nmap -sF 192.168.125.0/24
root@kali~# nmap -sX 192.168.125.0/24
```

### TCP ACK scan (-sA)

This scan is different than the others discussed so far in that it never determines open (or even open|filtered) ports. It is used to map out firewall rulesets, determining whether they are stateful or not and which ports are filtered.

As we saw when we discussed host discovery, the ACK scan probe packet has only the ACK flag set. When scanning unfiltered systems, open and closed ports will both return a RST packet.

Nmap then labels them as unfiltered, meaning that they are reachable by the ACK packet, but whether they are open or closed is undetermined. Ports that don't respond, or send certain ICMP error messages back are labelled filtered.

### IP protocol scan (-sO)

The last scan type are going to address is the IP protocol scan which allows you to determine which IP protocols (TCP, ICMP, IGMP, etc.) are supported by target machines. This isn't technically a port scan, since it cycles through IP protocol numbers rather than TCP or UDP port numbers.

Yet it still uses the -p option to select scanned protocol numbers, reports its results within the normal port table format, and even uses the same underlying scan engine as the true port scanning methods. So it is close enough to a port scan that it belongs here.

Protocol scan works in a similar fashion to UDP scan. Instead of iterating through the port number field of a UDP packet, it sends IP packet headers and iterates through the eight-bit IP protocol field. The headers are usually empty, containing no data and not even the proper header for the claimed protocol. Instead of watching for ICMP port unreachable messages, protocol scan is on the lookout for ICMP protocol unreachable messages. If Nmap receives any response in any protocol from the target host, Nmap marks that protocol as open.  
  

## **SERVICE AND VERSION DETECTION**

After TCP and/or UDP ports are discovered using one of the available scan methods, version detection interrogates those ports to determine more about what is actually running.

The nmap-service-probes database contains probes for querying various services and match expressions to recognize and parse responses.

Nmap tries to determine the service protocol (e.g. FTP, SSH, Telnet, HTTP), the application name (e.g. ISC BIND, Apache httpd, Solaris telnetd), the version number, hostname, device type (e.g. printer, router), the OS family (e.g. Windows, Linux) and sometimes miscellaneous details like whether an X server is open to connections, the SSH protocol version, or the KaZaA user name).

When Nmap receives responses from a service but cannot match them to its database, it prints out a special fingerprint and a URL for you to submit if to if you know for sure what is running on the port. Useful options to be used for Version detection are the following:

```
Flag	            Description
-sV	            Enables version detection as discussed above

--version-          Version detection is done through a series of probes, each of which is assigned a rarity value between one and nine.         
intensity <value>   The higher the number, the more likely it is the service will be correctly identified. However,
                    high intensity scans take longer. The intensity must be between 0 and 9. The default is 7.

--version-all	    A shortcut to version-intensity 9 which includes all scan probes for version detection

--version-trace	    Show detailed debug information about the version scan activity. This might reveal information about the service       
                    that nmap did not anticipate or does not know about
```

### Nmap Timing

Now that we have understood how we can do systems and service enumeration with nmap (the scanning) let's look at some of the timing options that can be used to change the speed at which a network scan is performed. To begin with let's try doing a scan of the network using different timing options  
  

```
 root@kali~# nmap -T5 192.168.125.0/24
```

How long did the scan take Repeat the above with the -T4 and -T3 options and note down how long the scanning takes. Let's now move onto what nmap calls the polite, sneaky and paranoid scans. In order to appreciate the time taken by each of these scan we have to use the nmap interactive feature (pressing the bar on the keyboard)  
  

First, let's run a polite scan

```
 root@kali~# nmap -T2 192.168.125.0/24
```

As you can see nmap will not complete the scan in the blink of an eye anymore but it will more like sit there doing its own things, sending specially crafted packets etc. But there is a way to find out what nmap is doing and how long the scan is likely to take. Press the bar on the keyboard and nmap will display some information regarding the current scan status.

What percentage of the scan has nmap completed?

How long more will nmap take to complete the scan?

Finally you can run a paranoid scan as follows:

```
 root@kali~# nmap -T0 192.168.125.0/24
```

### Nmap Scripts

The nmap scripting engine is a facility in nmap that allows scriptable programs to be executed along side a scan. These programs (or plugins) extend the functionality of nmap by providing additional capabilities that are able to provide more information about the scanned systems. Some of these scripts are able to provide some form of vulnerability scanning and validation during our scan.

The nmap script execution flags are the following

```
Flag	                        Description
-sC	                        equivalent to --script=default. Executes the default nmap scripts
--script=<script name>	        A comma separated list of directories, script files or script categories to execute
--script-args=<n1=v1>	        A comma separated values for scripts that receive arguments.
--script-trace	                Print out script debug information
--script-updatedb	        Update the scripts database
--script-help=<script name>	Show help about the specified script(s)
```

In your default Kali Linux distribution you can find Nmap scripts under the following path:  
  

```
/user/share/nmap/scripts
```

For our first example, we will run the default scripts against the DNS server from the Core Lab network which we already know is running bind, ssh and a whois server. Issue the following command to run the scan which will also result in the output given below  
  

```
root@en:~# nmap -sC 192.168.125.254

Starting Nmap 7.00 ( https://nmap.org ) at 2016-01-20 10:38 EST
Nmap scan report for 192.168.125.254
Host is up (0.11s latency).
Not shown: 997 filtered ports
PORT   STATE SERVICE
22/tcp open  ssh
| ssh-hostkey: 
|   1024 20:66:d5:67:27:4a:63:2a:9e:1a:92:46:24:f1:3d:31 (DSA)
|   2048 9f:d3:d5:e3:db:36:80:d8:36:d2:f2:92:61:55:47:72 (RSA)
|_  256 73:9a:b1:4c:f7:71:1c:fc:50:b6:3f:75:bb:a4:a8:69 (ECDSA)
43/tcp open  whois
53/tcp open  domain
| dns-nsid: 
|_  bind.version: 9.9.5-3ubuntu0.6-Ubuntu

Nmap done: 1 IP address (1 host up) scanned in 19.72 seconds
```

The next most common way of executing nmap is to specify the scripts or script categories that you wish to execute by using the script flag as shown below:  
  

```
root@en:~# nmap --script=default,brute,vuln,version 192.168.125.254
Starting Nmap 7.00 ( https://nmap.org ) at 2016-01-20 11:18 EST
Nmap scan report for 192.168.125.254
Host is up (0.11s latency).
Not shown: 997 filtered ports
PORT   STATE SERVICE
22/tcp open  ssh
| ssh-hostkey: 
|   1024 20:66:d5:67:27:4a:63:2a:9e:1a:92:46:24:f1:3d:31 (DSA)
|   2048 9f:d3:d5:e3:db:36:80:d8:36:d2:f2:92:61:55:47:72 (RSA)
|_  256 73:9a:b1:4c:f7:71:1c:fc:50:b6:3f:75:bb:a4:a8:69 (ECDSA)
43/tcp open  whois
53/tcp open  domain
| dns-nsid: 
|_  bind.version: 9.9.5-3ubuntu0.6-Ubuntu
Nmap done: 1 IP address (1 host up) scanned in 42.25 seconds
```

You should take the following things into consideration when running nmap scripts

- Destructive capabilities of scripts (some scripts might lead to crashing a system or service)
    
- Disruption of your network connection
    
- The arguments required by scripts
    

Note that you can also use wildchars when executing scripts. for example the following nmap commands are valid:

```
Command	                        Description
nmap --script=*	                Execute all scripts
nmap --script=dns-*,http-*	Execute all scripts whose filename begins with dns- or http-
```

## **LAB OBJECTIVE**

Answer questions provided.