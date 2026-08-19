The first phase of every penetration test revolves around performing both active and passive reconnaissance. Nmap will play a pivotal role during active reconnaissance as it can be used to identify active hosts, perform port scanning, enumerate services and perform vulnerability scanning.

In this scenario, you will be introduced to the process of performing host discovery on a target network with Nmap.

Host discovery is the process of identifying active hosts/devices on a target network or subnet. This is typically the first phase of active reconnaissance as it provides you with an understanding of the network configuration as well as provide you with a list of active hosts on the network.

This process helps you identify the active hosts on a network so that you avoid spending time checking each IP address on the target network.

The host discovery process will depend on the configuration of the target network, the presence of any IDS/IPS systems, and the operating systems running on the hosts.

After identifying the active hosts on a target network, we can construct an accurate network topology that can be used to get a visual understanding of the network setup and configuration, we will be putting this together after we have identified all active hosts on the target network.

## Lab Access Guidelines

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the ssh service for webshell.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Kali|192.168.125.10|kali|hacker|

For VPN access steps see the Rules section.

## **Nmap Host Discovery Techniques**

### **Ping Scan (-sn)**

The first host discovery scan we will be exploring is referred to as the "ping scan". The various host discovery scans can be found in the Nmap help menu as shown in the following screenshot.

It can be used to perform light reconnaissance of a target network without attracting much attention.

![](https://cdn.cyberranges.com/public/user/61ff39c016e4af0007dca134/5e2d5899_Nmaphostdiscoveryoptions.png)

#### How it works

The Ping Scan option is used to scan for active hosts on a network that responded to the discovery probes and does not perform a port scan on the active hosts.

- By default, the Ping Scan sends four different packets to determine if a host is online:
    
    - An ICMP echo request
        
    - A TCP SYN packet to port 443
        
    - A TCP ACK packet to port 80
        
    - An ICMP timestamp request
        
- When the Ping Scan is run by an **unprivileged (non-root) user**, only SYN packets are sent to ports 80 and 443 on the target.
    
- When the Ping Scan is run by a **privileged user** on a local ethernet network, Nmap prioritizes sending ARP requests, which is a highly reliable method for discovering local hosts.
    

> |   |   |
> |---|---|
> ||**Key Point: Privilege Levels Matter**|
> 
> Nmap's behavior changes significantly based on your user privileges. As a privileged (root) user on a local network, Nmap will use ARP requests, which are fast and highly reliable. As an unprivileged user, it is limited to less effective methods. Always run Nmap with root privileges (`sudo`) when possible for the most accurate results.

We can use this option to identify the active hosts on the target network by running the following command in the Kali Linux system provided to you:

```
nmap -sn 192.168.125.1/24
```

The preceding Nmap scan will perform a ping scan on the entire network subnet and will display a list of active hosts as shown in the following screenshot.

![](https://cdn.cyberranges.com/public/user/61ff39c016e4af0007dca134/fce80354_NmapPingScanResults.png)

As highlighted in the preceding screenshot, we are able to discover the Kali Linux system IP address in addition to the Target-1 and Target-2 system's IP address.

In addition to specifying the entire subnet range, we can also limit the Ping Scan to scan a specific IP range by running the following command:

```
nmap -sn 192.168.125.10-120
```

In this case, we are limiting the Ping Scan to scan the IP range 192.168.125.10-120. As shown in the following screenshot, this will only display the list of active hosts scanned within the specified IP range.

![](https://cdn.cyberranges.com/public/user/61ff39c016e4af0007dca134/fe2eaae6_NmapPingScanIPRange.png)

This can be very useful if you are only trying to identify active hosts on a network that are part of a specific segment or range of IP addresses.

In addition to identifying active hosts within a specific IP range, we can also exclude specific IP addresses from being scanned by using the --exclude option. This can be done by running the following command:

```
nmap -sn 192.168.125.1/24 --exclude 192.168.125.1
```

In this case, we are excluding the IP address of the default gateway as shown in the following screenshot.

![](https://cdn.cyberranges.com/public/user/61ff39c016e4af0007dca134/91335b80_PingScanexclude.png)

Furthermore, we also have the ability to perform a Ping Scan (-sn) on specific IP addresses, this can be useful if you have been provided with the IP addresses of target systems that you should be targeting. This can be done by running the following command:

```
nmap -sn 192.168.125.80 192.168.125.112
```

![](https://cdn.cyberranges.com/public/user/61ff39c016e4af0007dca134/9ff4f3ea_PingScanSpoecificIP.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** In a real-world pentest, what might you conclude if a Ping Scan (`-sn`) of a known live subnet returns zero hosts?|

_Model Answer: It would likely indicate the presence of a network firewall or host-based firewalls that are configured to block the specific probes used by Nmap's default scan (ICMP, TCP packets to ports 80/443). This would force a change in strategy toward using more specialized or stealthy scan types._

While the Ping Scan is effective for simply confirming which hosts are online, reconnaissance can often be made more efficient by gathering additional information, like open ports, at the same time. The next scan type allows for this.

### **TCP SYN PING (-PS)**

The TCP SYN Ping is often chosen because it is much faster than a typical Ping Scan (-sn) and provides the added benefit of identifying any open ports on the active hosts that are discovered.

#### How it works

- This scan sends a TCP packet with only the SYN (Synchronize) flag set to a specific port (port 80 by default).
    
- If the port is open, the target host will respond with a SYN/ACK (Synchronize/Acknowledge) packet, confirming it is online.
    
- If the port is closed, the target will respond with a RST (Reset) packet.
    
- In either case, receiving a response tells Nmap that the host is active. Nmap sends a RST packet to tear down the connection immediately after receiving a response.
    

You can perform a TCP SYN Ping by running the following command on the Kali Linux system:

```
nmap -PS 192.168.125.1/24
```

![](https://cdn.cyberranges.com/public/user/61ff39c016e4af0007dca134/f44b650c_TCPSYNPing.png)

As shown in the preceding screenshot, the TCP SYN Ping scan displays the active hosts in addition to the open ports on the active hosts.

### **TCP ACK PING (-PA)**

The TCP ACK ping is quite similar to the SYN ping (-PS), but it is primarily used to bypass certain types of firewalls. Some stateless firewalls are configured to block incoming SYN packets to prevent new connections, but they may allow ACK packets through, assuming they are part of an existing connection.

#### How it works

This technique sends a packet with only the TCP ACK (Acknowledge) flag set. Since there is no existing connection, a compliant host should always respond with a RST (Reset) packet. Receiving this RST proves the host is online.

> |   |   |
> |---|---|
> ||**Key Point: Firewall Evasion**|
> 
> The primary reason to use a TCP ACK Ping (`-PA`) over a TCP SYN Ping (`-PS`) is to get past stateless firewall rules. If a firewall is configured to block all incoming SYN packets (to prevent new connections) but allows ACK packets (assuming they belong to established connections), a `-PA` scan can successfully identify hosts that a `-PS` scan would miss.

> |   |   |
> |---|---|
> ||**Easy to Confuse: -PS vs. -PA**|
> 
> The `-PS` (SYN Ping) and `-PA` (ACK Ping) flags are easy to mix up. Remember that `-PS` is a general-purpose scan used to find live hosts and open ports by initiating a connection. In contrast, `-PA` is a specialized scan used to bypass firewalls by sending an unexpected ACK packet. Use `-PS` first, and switch to `-PA` only if you suspect a firewall is blocking your initial scan.

You can perform a TCP ACK Ping by running the following command on the Kali Linux system:

```
nmap -PA 192.168.125.1/24
```

![](https://cdn.cyberranges.com/public/user/61ff39c016e4af0007dca134/f44b650c_TCPSYNPing.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** How would you interpret a situation where a TCP SYN Ping (`-PS`) to a host fails, but a subsequent TCP ACK Ping (`-PA`) to the same host gets a response?|

_Model Answer: This is a strong indicator of a stateless firewall or access control list (ACL) between you and the target. The device is likely configured to drop incoming packets that try to initiate a new TCP connection (those with the SYN flag set) but allows packets that appear to be part of an existing connection (like those with the ACK flag set)._

### **ICMP ECHO Ping (-PE)**

This is the classic "ping" that many network administrators use. It sends a standard ICMP echo request and waits for an echo reply to confirm a host is active. While direct, it is often unreliable in penetration tests because many modern firewalls and IDS/IPS solutions are configured to block these requests.

> |   |   |
> |---|---|
> ||**Watch out for this: Root Privileges Required**|
> 
> The ICMP ECHO Ping (`-PE`) requires the ability to create raw sockets, which is a privileged operation on most operating systems. If you run this scan without `sudo`, it will fail with an error message. Always remember to use `sudo` for scans like `-PE`.

> |   |   |
> |---|---|
> ||**Easy to Confuse: -sn vs. -PE**|
> 
> A standard Ping Scan (`-sn`) *includes* an ICMP echo request as one of its four default probes. The `-PE` flag, however, *exclusively* uses an ICMP echo request. Use `-sn` for a general-purpose discovery scan. Use `-PE` only when you specifically want to test ICMP reachability and nothing else.

You can perform an ICMP ECHO Ping on an entire network subnet by running the following command on the Kali Linux system:

```
sudo nmap -PE 192.168.125.1/24
```

![](https://cdn.cyberranges.com/public/user/61ff39c016e4af0007dca134/9ebcf0d0_NmapICMPEchoPingresults.png)

The host discovery scans shown so far include a port scan by default. However, in some situations, a purely stealthy host discovery scan is required. The next section explains how to disable this behavior.

## **Disabling Port Scans When Performing Host Discovery**

Nmap provides you with the ability to disable port scans when running the various host discovery pings and scans, this can be done by combining a host discover ping scan with the Ping Scan (-sn).

For example, you can perform an ICMP ECHO ping scan without performing a port scan by running the following command:

```
sudo nmap -sn -PE 192.168.125.1/24
```

As shown in the following screenshot, combining the Ping Scan (-sn) with the ICMP Echo ping disables port scanning and only displays the active hosts on the target network.

![](https://cdn.cyberranges.com/public/user/61ff39c016e4af0007dca134/8ca3d290_DisablingPortScan.png)

> |   |   |
> |---|---|
> ||**Reflection Point:** Why would a penetration tester intentionally *disable* port scanning during the initial host discovery phase?|

_Model Answer: The primary reason is stealth. A host discovery scan (`-sn`) sends only a few packets per host, whereas a port scan can send thousands. By disabling port scanning, the tester reduces the amount of "noise" they generate on the network, making it less likely that they will be detected by an Intrusion Detection System (IDS) or a vigilant network administrator._

## **DNS Resolution (-R/-n)**

Nmap also provides you with the ability to enable/disable DNS resolution, this can be very useful if you are trying to resolve a domain to an IP address and vice versa.

> |   |   |
> |---|---|
> ||**Watch out for this: DNS Resolution Can Be "Noisy"**|
> 
> While enabling DNS resolution (`-R`) can provide valuable context by revealing hostnames, be aware that it can also significantly slow down a scan, especially on a large network. Furthermore, a large number of reverse DNS lookups originating from your IP address could trigger alerts on network monitoring systems. By default, Nmap only performs reverse DNS lookups for hosts that are found to be online. The `-n` flag is a good option for stealthier or faster scans.

For example, we can run a simple Ping Scan (-sn) on Target-1 and enable DNS resolution in order to resolve to the IP address to the hostname/domain name. This can be done by running the following command:

```
nmap -sn -R 192.168.125.80
```

You can also disable DNS resolution by running the following command:

```
nmap -sn -n 192.168.125.80
```

## **CONCLUSION**

In this lab, you have performed the critical first step of any network penetration test: host discovery. You have used several of Nmap's most important scanning techniques, from the simple **Ping Scan (`-sn`)** to more specialized probes like the **TCP SYN (`-PS`)**, **TCP ACK (`-PA`)**, and **ICMP Echo (`-PE`)** scans. The key takeaway is that no single method works in all environments; choosing the right scan depends on network defenses, user privilege levels, and the need for stealth. With a reliable list of active hosts, you are now prepared to move on to the next phases of reconnaissance, such as port scanning and service enumeration, to identify potential attack vectors.