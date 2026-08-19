## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM to follow along with the techniques demonstrated in this scenario.

Browser-based access is provided via the ssh service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.10|kali|hacker|

For VPN access steps, see the Rules section.

Some sections of this scenario may not be completed in the provided VM as internet access is restricted.

# **NMAP SCAN TIMING & PERFORMANCE**

When performing host discovery and port scanning during a penetration test, you will need to have the ability to speed up or slow down your Nmap scans in order to evade detection or speed up scans to reduce scan times. This will ultimately depend on the network infrastructure you are performing the scans on.

For example, running an aggressive scan on a network with older, less capable networking equipment that cannot adequately handle the network traffic being sent by Nmap will ultimately lead to an unintended DoS. This is something to avoid.

Always be cognizant of the network bandwidth limitations of the hardware/infrastructure you are performing your scans on and what it can handle with regards to large amounts of traffic, furthermore, some networks will contain IDS/IPS systems or packet rate limiting rules that are able to detect Nmap scans and consequently block them.

As a result, you must also be able to slow down your scans with the aim of evading or avoiding detection. Fortunately, Nmap provides you with the ability to configure the speed of a scan depending on your requirements.

The scan timing and performance options can be found under the "TIMING AND PERFORMANCE" section in the Nmap help menu as shown in the screenshot below.

![](https://cdn.cyberranges.com/public/user/621cd2527733a30007fe4c79/a539f80c_NmapScanTimingperformanceoptions.png)

# **NMAP TIMING TEMPLATES**

Nmap provides you with the following timing templates that you can use to specify how slow or fast you want your scan to be (Higher is faster).

1. T0 (Paranoid) - Used for IDS evasion.
    
2. T1 (Sneaky) - Used for IDS evasion.
    
3. T2 (Polite) - Slows down the scan and reduces network traffic.
    
4. T3 (Normal) - Normal timing template.
    
5. T4 (Aggressive) - Speeds up the scan (Assumes the network can handle a large amount of traffic).
    
6. T5 (Insane) - Fastest timing template (Assumes that you are on a considerably fast network, this timing template will sacrifice accuracy of results for speed).
    

These timing templates provide you with fine-grained control of the speed of your Nmap scan.

A timing template can be specified when performing a scan by using the -T(0-5) option. For example, if we wanted to use the T1 (Sneaky) timing template when performing a service scan on the target on port 445, we can run the following command:

```
sudo nmap -Pn -sV -p 445 -T1 192.168.125.80
```

As shown in the following screenshot, using the T1 timing template will slow down the scan consequently making the scan take longer to complete.(Very useful when trying to evade intrusion detection systems). Take note of the time taken to complete the scan.

![](https://cdn.cyberranges.com/public/user/621cd2527733a30007fe4c79/cbc7fb58_NmapT1.png)

To test the efficacy of the timing templates, we can perform the previous scan with the T4 (Aggressive) timing template to speed up the scan and measure the difference in time taken to complete both scans. This can be done by running the following command:

```
sudo nmap -Pn -sV -p 445 -T4 192.168.125.80
```

As shown in the following screenshot, using the T4 timing template speeds up the scan significantly consequently making the scan take up a less amount of time when compared to the previous scan.

![](https://cdn.cyberranges.com/public/user/621cd2527733a30007fe4c79/b679b188_NmapT4.png)

When working on modern, capable networks, the T4 timing template is the preferred option as it provides you with a balance of performance and accuracy. In instances where you need to slow down your scans to evade IDS detection the T1 and T2 timing templates are preferred.

While it may be tempting to use the T5 (Insane) timing template to speed up scans, it is important to note that when using the T5 template to scan certain networks and hosts, it may provide you with inaccurate results.

Feel free to test out all of the timing templates to get an idea of how they work and how they differ from one another.

The timing templates afforded to you by Nmap are very useful, however, in certain cases you may require the ability to customize additional scan performance parameters like the ability to increase/decrease the scan parallelism and the ability to specify a custom host timeout.

# **PARALLELISM**

**Parallelism or parallel computing is a computational technique that is used to increase the number of processes that can be run by a program simultaneously. This functionality is typically incorporated in to programs that are required to execute a large amount of commands/code, whereby the execution of commands/code is broken down in to smaller processes consequently making the program more performance efficient.**

Nmap provides you with the ability to customize the number of parallel operations running during a scan, this can be used to increase or reduce the number of probes sent by Nmap depending on your scan performance requirements.

Nmap utilizes scan parallelism in cases where probes must be sent to multiple hosts or a large number of hosts to increase the efficiency of the scan. (it is much more efficient to scan multiple hosts simultaneously as opposed to scanning one host at a time.)

By default, Nmap detects the ideal scan parallelism based on network performance. If Nmap detects an increase in dropped packets, the minimum scan parallelism is reduced.

As a practical example, we can perform a simple service detection scan on the target system and specify the minimum scan parallelism to 10 in order to increase the number of probes sent by Nmap consequently speeding up this scan. This can be done by running the following command:

```
sudo nmap -Pn -sV -F --min-parallelism 10 192.168.125.80
```

![](https://cdn.cyberranges.com/public/user/621cd2527733a30007fe4c79/5eb28060_NmapParallelism10.png)

As shown in the preceding screenshot, the scan takes roughly 95 seconds to complete. We can slow down the scan by setting the maximum scan parallelism to 2. This can be done by running the following command:

```
sudo nmap -Pn -sV -F --max-parallelism 2 192.168.125.80
```

As shown in the following screenshot, limiting the maximum scan parallelism to 2 slows down the scan significantly.

![](https://cdn.cyberranges.com/public/user/621cd2527733a30007fe4c79/27fcbad0_NmapParallelism2.png)

The ability to customize scan parallelism is very useful in instances where a large number of hosts need to be scanned in an efficient and timely manner.

# **HOST TIMEOUT**

When performing Nmap scans you may encounter instances where a specific host(s) take an unusually long time to respond to Nmap probes. This can be caused by a plethora of issues like the presence of a firewall or packet rate limiting, the result being that the Nmap scan will take longer to complete.

In these types of cases, you may want to specify a custom host timeout duration to avoid scanning unresponsive hosts that are taking too long to respond or do not respond at all. It is important to note that this functionality should be used wisely as you may unintentionally skip or avoid scanning hosts on the target network.

As an example, we can perform a quick service detection scan on the port range 1-200 on all active hosts on the target network and set the host timeout duration to 5 seconds. This can be done by running the following command:

```
sudo nmap -Pn -sV -v -p1-200 192.168.125.0/24 --host-timeout 5s
```

As shown in the following screenshot, based on the host timeout duration we specified, Nmap will skip scanning any port on a host that does not respond in under 5 seconds.

![](https://cdn.cyberranges.com/public/user/621cd2527733a30007fe4c79/806cca26_HostTimeout.png)

Setting a custom host timeout can be very useful when performing quick scans to identify active hosts and the open ports on these hosts. It is always recommended to perform a comprehensive scan without skipping any active hosts on a network. This scan option also allows you to identify the hosts that are unresponsive so that they can be scanned later.

**Note: When specifying durations pertinent to the Nmap performance options, you can switch between milliseconds, seconds, minutes and hours (30s, 30m, 2h).**

# **SCAN DELAY**

In certain cases you may be faced with hosts or networks that have some form of rate limiting. In order to tackle this issue, Nmap provides you with the ability to specify a scan delay duration allowing you to specify a duration of time between each probe that is sent to a host or hosts.

As an example, we can utilize the scan delay option when performing a scan to send probes after every 5 seconds. This can be done by running the following command:

```
sudo nmap -Pn -sV --scan-delay 5s
```

Specifying a scan delay duration will slow down a scan making it take relatively longer, however, this comes with the added advantage of maneuvering around rate limiting or intrusion detection system.

## **CONCLUSION**

In this scenario, we have explored the process of how to speed up and slow down Nmap scan with the goal of reducing scan times, evading detection by intrusion detection systems and maneuvering around packet rate limiting.