## **INTRODUCTION**

Tcpdump is a command line utility that allows you to capture and analyze network traffic going through your system. It is often used to help troubleshoot network issues, as well as a security tool. It comes with a wide range of filters that can be used to limit the traffic analysed to only what is of interest. For example, you can filter traffic by source or destination, port, protocol, among others. You can also view details of this traffic. It provides both power and simplicity in one interface

## **SCENARIO**

We have a manager called _feman_ working in Fecon limited, our company cases study. Of late he has been seeing a lot of discrepancies in the work place, more so regarding network usage and a few security problems here and there. Therefore, he has tasked you with scoping out a viable solution that works in line with the company's strategy to give value and proper monitoring on the same. That being said, the labs below are going to direct you on a path that will help you achieve this requirement.

In this lab, we are going to work with `tcpdump` to capture and analyze network traffic. Before you can run, `tcpdump` it is important to note that `tcpdump` needs to be run as root as it needs to put the network interface in promiscuous mode.

The following are the SSH credentials to access the virtual machine.

- IP: `192.168.125.100`
    
- User: `root`
    
- Password: `password`
    

## **VIEW LIVE TRAFFIC WITH TCPDUMP**

Let's begin our traffic analysis by running `tcpdump` with the `-nn` option to disable both domain and port resolution.

```
tcpdump -nn
```

Sample command output;

```
tcpdump: verbose output suppressed, use -v or -vv for full protocol decode
listening on eth0, link-type EN10MB (Ethernet), capture size 262144 bytes
10:06:08.419063 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 2417415280:2417415468, ack 1571218135, win 325, options [nop,nop,TS val 22467 ecr 762533891], length 188
10:06:08.419323 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 188:400, ack 1, win 325, options [nop,nop,TS val 22467 ecr 762533891], length 212
10:06:08.419460 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 400:596, ack 1, win 325, options [nop,nop,TS val 22467 ecr 762533891], length 196
10:06:08.419610 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 596:792, ack 1, win 325, options [nop,nop,TS val 22468 ecr 762533891], length 196
10:06:08.419750 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 792:988, ack 1, win 325, options [nop,nop,TS val 22468 ecr 762533891], length 196
10:06:08.419892 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 988:1184, ack 1, win 325, options [nop,nop,TS val 22468 ecr 762533891], length 196
10:06:08.420008 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 1184:1380, ack 1, win 325, options [nop,nop,TS val 22468 ecr 762533891], length 196
10:06:08.420120 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 1380:1576, ack 1, win 325, options [nop,nop,TS val 22468 ecr 762533891], length 196
10:06:08.420244 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 1576:1772, ack 1, win 325, options [nop,nop,TS val 22468 ecr 762533891], length 196
10:06:08.420376 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 1772:1968, ack 1, win 325, options [nop,nop,TS val 22468 ecr 762533891], length 196
10:06:08.600329 IP 10.2.0.4.49668 > 192.168.125.100.22: Flags [.], ack 188, win 501, options [nop,nop,TS val 762534135 ecr 22467], length 0
```

> **NOTE:** You can stop capturing by pressing `Ctrl-c`)

Depending on how much traffic is passing through your network, you should be seeing a lot of packets on the screen

> **NOTE**: If you do not see any traffic, it is possible that you are not connected to the network and you need to check your connectivity once more.

## **VIEW LIVE TRAFFIC ON ALL INTERFACES**

In Linux, it is however possible to monitor all the available interfaces with the `any` option. (NOTE: Windump does not support the `any` option)

```
tcpdump -nn -i any
```

```
listening on any, link-type LINUX_SLL (Linux cooked), capture size 262144 bytes
10:18:06.761801 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 2417538628:2417538824, ack 1571226411, win 431, options [nop,nop,TS val 740810 ecr 763252277], length 196
10:18:06.762024 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 196:416, ack 1, win 431, options [nop,nop,TS val 740810 ecr 763252277], length 220
10:18:06.762141 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 416:612, ack 1, win 431, options [nop,nop,TS val 740810 ecr 763252277], length 196
10:18:06.762262 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 612:808, ack 1, win 431, options [nop,nop,TS val 740810 ecr 763252277], length 196
10:18:06.762358 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 808:1004, ack 1, win 431, options [nop,nop,TS val 740810 ecr 763252277], length 196
10:18:06.762454 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 1004:1200, ack 1, win 431, options [nop,nop,TS val 740810 ecr 763252277], length 196
10:18:06.762602 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 1200:1396, ack 1, win 431, options [nop,nop,TS val 740811 ecr 763252277], length 196
10:18:06.762715 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 1396:1592, ack 1, win 431, options [nop,nop,TS val 740811 ecr 763252277], length 196
10:18:06.762983 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 1592:1788, ack 1, win 431, options [nop,nop,TS val 740811 ecr 763252277], length 196
10:18:06.942688 IP 10.2.0.4.49668 > 192.168.125.100.22: Flags [.], ack 0, win 555, options [nop,nop,TS val 763252468 ecr 740801], length 0
...
```

## **LIST NETWORK INTERFACES WITH TCPDUMP**

Notably, by default, tcpdump captures packets predominantly on the interface with the lowest number configured (eth0). Normally a system will have multiple interfaces that we can run `tcpdump` on.

To list all available interfaces, we can either type **ifconfig -a or tcpdump -D**

> **_NOTE:_** _The following output is from CentOS-7 OS. The output may differ on other Linux OS's._

```
ifconfig -a
```

```
eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1450
        inet 192.168.125.100  netmask 255.255.255.0  broadcast 192.168.125.255
        inet6 fe80::7ca5:a4cc:a1b2:763e  prefixlen 64  scopeid 0x20<link>
        ether fa:16:3e:42:12:90  txqueuelen 1000  (Ethernet)
        RX packets 598  bytes 58439 (57.0 KiB)
        RX errors 0  dropped 0  overruns 0  frame 0
        TX packets 600  bytes 144906 (141.5 KiB)
        TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0

lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536
        inet 127.0.0.1  netmask 255.0.0.0
        inet6 ::1  prefixlen 128  scopeid 0x10<host>
        loop  txqueuelen 1000  (Local Loopback)
        RX packets 0  bytes 0 (0.0 B)
        RX errors 0  dropped 0  overruns 0  frame 0
        TX packets 0  bytes 0 (0.0 B)
        TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0
```

or use the `-D` option in `tcpdump`.

```
tcpdump -D
```

```
1.eth0
2.nflog (Linux netfilter log (NFLOG) interface)
3.nfqueue (Linux netfilter queue (NFQUEUE) interface)
4.usbmon1 (USB bus number 1)
5.any (Pseudo-device that captures on all interfaces)
6.lo [Loopback]
```

## **VIEW LIVE TRAFFIC ON A SPECIFIC INTERFACE**

Once we have identified all the available interfaces, it is possible to select a specific interface with the `-i` option. That way `tcpdump` will only capture the traffic passing through the specified interface, like in the example below.

```
tcpdump -nn -i eth0
```

```
tcpdump: verbose output suppressed, use -v or -vv for full protocol decode
listening on eth0, link-type EN10MB (Ethernet), capture size 262144 bytes
10:16:08.022460 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 2417512504:2417512692, ack 1571226251, win 431, options [nop,nop,TS val 622070 ecr 763133527], length 188
10:16:08.022717 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 188:408, ack 1, win 431, options [nop,nop,TS val 622071 ecr 763133527], length 220
10:16:08.022832 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 408:604, ack 1, win 431, options [nop,nop,TS val 622071 ecr 763133527], length 196
10:16:08.022947 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 604:800, ack 1, win 431, options [nop,nop,TS val 622071 ecr 763133527], length 196
10:16:08.023060 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 800:996, ack 1, win 431, options [nop,nop,TS val 622071 ecr 763133527], length 196
10:16:08.023176 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 996:1192, ack 1, win 431, options [nop,nop,TS val 622071 ecr 763133527], length 196
10:16:08.023371 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 1192:1388, ack 1, win 431, options [nop,nop,TS val 622071 ecr 763133527], length 196
10:16:08.023510 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 1388:1584, ack 1, win 431, options [nop,nop,TS val 622071 ecr 763133527], length 196
10:16:08.023635 IP 192.168.125.100.22 > 10.2.0.4.49668: Flags [P.], seq 1584:1780, ack 1, win 431, options [nop,nop,TS val 622072 ecr 763133527], length 196
10:16:08.259877 IP 10.2.0.4.49668 > 192.168.125.100.22: Flags [.], ack 0, win 555, options [nop,nop,TS val 763133787 ecr 622050], length 0
...
```

## **TCPDUMP EXPRESSIONS AND TRAFFIC CAPTURE**

By default, without any options, `tcpdump` will display all the collected traffic onto the screen, and it will not stop until we stop it with `Ctrl-C`.

One of the most important features of `tcpdump`, which you will ALWAYS use, is tcpdump expressions.

Expressions are used in order to filter the traffic to be captured or displayed.

## **LIMITING NUMBER OF PACKETS CAPTURED**

The first option we are going to look at is very useful when we only want to inspect a few packets from a traffic capture or when reading a capture file. Tcpdump has an option (`-c`) to capture only a given number of packets and exit.

```
tcpdump -nn -i any -c 5
```

```
tcpdump: verbose output suppressed, use -v or -vv for full protocol decode
listening on any, link-type LINUX_SLL (Linux cooked), capture size 262144 bytes
03:47:31.339061 IP 192.168.125.100.22 > 10.2.0.4.55596: Flags [P.], seq 1544402946:1544403142, ack 2361352192, win 370, length 196
03:47:31.339286 IP 192.168.125.100.22 > 10.2.0.4.55596: Flags [P.], seq 196:368, ack 1, win 370, length 172
03:47:31.339398 IP 192.168.125.100.22 > 10.2.0.4.55596: Flags [P.], seq 368:516, ack 1, win 370, length 148
3 packets captured
3 packets received by filter
0 packets dropped by kernel
```

With the above option `-c 5` tcpdump captured only five packets and then stopped. You can also see that tcpdump reports the details of number of packets captured, received and dropped.

## **FILTER TRAFFIC BY SOURCE OR DESTINATION**

In the next section, we will be using tcpdump to capture live traffic as well as to read a pre-captured pcap file named _traffic2.pcap_ which is located in the _/home/labs/day1_ directory.

```
cd /home/labs/day1
```

Let's begin by using the `dst host` to filter all traffic that has a destination IP of 118.123.53.121 from traffic2.pcap.

`tcpdump -nn -r traffic2.pcap dst host 118.123.53.121`

```
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
20:55:49.280224 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [S], seq 2874093313, win 65535, options [mss 1460,nop,wscale 0,nop,nop,TS val 44 ecr 0], length 0
20:55:49.396657 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [.], ack 2823708685, win 65535, length 0
20:55:49.415140 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [P.], seq 0:176, ack 1, win 65535, length 176: HTTP
20:55:49.688224 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [.], ack 2761, win 65535, length 0
20:55:49.839259 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [.], ack 2761, win 65535, length 0
20:55:49.847128 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [.], ack 2761, win 65535, length 0
20:55:49.858122 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [.], ack 2761, win 65535, length 0
20:55:50.011403 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [.], ack 8029, win 60972, length 0
20:55:50.019523 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [.], ack 8029, win 65535, length 0
20:55:50.170306 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [.], ack 10789, win 65535, length 0
20:55:50.311097 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [.], ack 11042, win 65535, length 0
20:55:50.318842 IP 128.3.45.128.62292 &gt; 118.123.53.121.80: Flags [F.], seq 176, ack 11042, win 65535, length 0
```

And that's how simple it is to read pre captured files.

tcpdump filter expression are extremely useful to filter the information displayed on the screen during the network analysis. Let's see now how we can use the `port` expression to filter http traffic addressed to host 118.133.157.28.

```
tcpdump -nn -r traffic2.pcap 'dst host 118.133.157.28 and dst port 80'
```

```
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
20:53:13.717397 IP 128.3.44.112.1546 > 118.133.157.28.80: Flags [S], seq 2744122566, win 16384, options [mss 1260,nop,nop,sackOK], length 0
20:53:13.866182 IP 128.3.44.112.1546 > 118.133.157.28.80: Flags [.], ack 438668314, win 17640, length 0
20:53:13.875177 IP 128.3.44.112.1546 > 118.133.157.28.80: Flags [P.], seq 0:494, ack 1, win 17640, length 494: HTTP
20:53:14.039327 IP 128.3.44.112.1546 > 118.133.157.28.80: Flags [.], ack 2521, win 17640, length 0
20:53:14.360756 IP 128.3.44.112.1546 > 118.133.157.28.80: Flags [.], ack 2766, win 17395, length 0
20:58:45.669624 IP 128.3.44.112.1576 > 118.133.157.28.80: Flags [S], seq 2827743383, win 16384, options [mss 1260,nop,nop,sackOK], length 0
20:58:45.822779 IP 128.3.44.112.1576 > 118.133.157.28.80: Flags [.], ack 4275734037, win 17640, length 0
20:58:45.843021 IP 128.3.44.112.1576 > 118.133.157.28.80: Flags [P.], seq 0:494, ack 1, win 17640, length 494: HTTP
20:58:45.999672 IP 128.3.44.112.1576 > 118.133.157.28.80: Flags [.], ack 2521, win 17640, length 0
20:58:46.295492 IP 128.3.44.112.1576 > 118.133.157.28.80: Flags [.], ack 2765, win 17396, length 0
```

Now, let's filter some traffic from source 128.3.100.204 to destination 118.160.89.230.

```
tcpdump -nn -r traffic2.pcap 'src 128.3.100.204 and dst 118.160.89.230'
```

```
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
20:50:38.079240 IP 128.3.100.204.500 > 118.160.89.230.500: [|isakmp]
20:51:42.102276 IP 128.3.100.204.500 > 118.160.89.230.500: [|isakmp]
20:51:52.106064 IP 128.3.100.204.500 > 118.160.89.230.500: [|isakmp]
20:52:00.108693 IP 128.3.100.204.500 > 118.160.89.230.500: [|isakmp]
20:52:16.114453 IP 128.3.100.204.500 > 118.160.89.230.500: [|isakmp]
20:52:48.125973 IP 128.3.100.204.500 > 118.160.89.230.500: [|isakmp]
20:53:52.149133 IP 128.3.100.204.500 > 118.160.89.230.500: [|isakmp]
```

It looks like the above traffic is related to IPSec communication between two VPN servers and based on the source and destination ports we can also understand that the traffic is related to the IPSec 'key exchange' judging from the isakmp values.

## **FINDING TOTAL NUMBER OF PACKETS**

In some cases you may need to find out the number of packets to or from a given host, for instance to find out how many packets have been sent by a suspect system or to a compromised machine. While tcpdump does not provide any option for this, we can use one of the linux native commands `wc` (word count) like in the following example.

```
[root@redbundi day1]# tcpdump -nn -r traffic2.pcap src 128.3.189.248 | wc -l
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
26923
```

## **FILTER TRAFFIC BY PORT**

Let's now analyze our traffic capture to see if there is evidence of any syslog server. Syslog uses port 514 to communicate with another syslog server, so let's apply the following expression.

```
[root@redbundi day1]# tcpdump -nn -r traffic2.pcap src or dst port 514
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
20:50:39.330357 IP 128.3.47.46.514 > 128.3.212.208.514: [|syslog]
20:50:39.330497 IP 128.3.47.46.514 > 128.3.212.208.514: [|syslog]
20:50:51.909449 IP 128.3.47.46.514 > 128.3.212.208.514: [|syslog]
20:50:51.909574 IP 128.3.47.46.514 > 128.3.212.208.514: [|syslog]
20:50:51.919942 IP 128.3.46.51.514 > 128.3.212.208.514: [|syslog]
20:51:01.578688 IP 128.3.44.242.514 > 128.3.212.208.514: [|syslog]
20:51:41.852560 IP 128.3.47.46.514 > 128.3.212.208.514: [|syslog]
20:51:41.852684 IP 128.3.47.46.514 > 128.3.212.208.514: [|syslog]
20:51:42.102531 IP 128.3.47.46.514 > 128.3.212.208.514: [|syslog]
20:51:42.102776 IP 128.3.47.46.514 > 128.3.212.208.514: [|syslog]
20:51:49.482910 IP 128.3.44.90.514 > 128.3.212.208.514: [|syslog]
..........
```

## **FILTER TRAFFIC BY A RANGE OF PORTS**

You can also use the `portrange` keyword to filter traffic for the given range of ports, like in the following example.

```
[root@redbundi day1]# tcpdump -nn -r traffic2.pcap portrange 1-30
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
20:56:05.334577 IP 128.3.45.7.32944 > 128.3.96.157.22: Flags [S], seq 3682174088, win 5840, options [mss 1392,sackOK,TS val 1 ecr 0,nop,wscale 0], length 0
20:56:05.334816 IP 128.3.96.157.22 > 128.3.45.7.32944: Flags [S.], seq 1323739040, ack 3682174089, win 5792, options [mss 1460,sackOK,TS val 1 ecr 1,nop,wscale 0], length 0
20:56:05.350950 IP 128.3.45.7.32944 > 128.3.96.157.22: Flags [.], ack 1, win 5840, options [nop,nop,TS val 2 ecr 1], length 0
20:56:05.352054 IP 128.3.96.157.22 > 128.3.45.7.32944: Flags [P.], seq 1:26, ack 1, win 5792, options [nop,nop,TS val 2 ecr 2], length 25
20:56:05.371430 IP 128.3.45.7.32944 > 128.3.96.157.22: Flags [.], ack 26, win 5840, options [nop,nop,TS val 3 ecr 2], length 0
20:56:05.374303 IP 128.3.45.7.32944 > 128.3.96.157.22: Flags [P.], seq 1:25, ack 26, win 5840, options [nop,nop,TS val 3 ecr 2], length 24
20:56:05.374540 IP 128.3.96.157.22 > 128.3.45.7.32944: Flags [.], ack 25, win 5792, options [nop,nop,TS val 3 ecr 3], length 0
20:56:05.375914 IP 128.3.96.157.22 > 128.3.45.7.32944: Flags [P.], seq 26:570, ack 25, win 5792, options [nop,nop,TS val 3 ecr 3], length 544
20:56:05.408670 IP 128.3.45.7.32944 > 128.3.96.157.22: Flags [P.], seq 25:633, ack 26, win 5840, options [nop,nop,TS val 4 ecr 3], length 608
........
```

The above command will print all the traffic that contains ports between 1 and 30. You will be seeing thousands of packets on the screen. However, as you may notice, the tcpdump output also contains packets with a port number different from the specified range. This is because we did not specify whether we were interested in src or dst ports.

Let's narrow our search by adding the `dst` keyword.

```
[root@redbundi day1]#  tcpdump -nn -r traffic2.pcap dst portrange 1-30
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
20:56:05.334577 IP 128.3.45.7.32944 > 128.3.96.157.22: Flags [S], seq 3682174088, win 5840, options [mss 1392,sackOK,TS val 1 ecr 0,nop,wscale 0], length 0
20:56:05.350950 IP 128.3.45.7.32944 > 128.3.96.157.22: Flags [.], ack 1323739041, win 5840, options [nop,nop,TS val 2 ecr 1], length 0
20:56:05.371430 IP 128.3.45.7.32944 > 128.3.96.157.22: Flags [.], ack 26, win 5840, options [nop,nop,TS val 3 ecr 2], length 0
20:56:05.374303 IP 128.3.45.7.32944 > 128.3.96.157.22: Flags [P.], seq 0:24, ack 26, win 5840, options [nop,nop,TS val 3 ecr 2], length 24
20:56:05.408670 IP 128.3.45.7.32944 > 128.3.96.157.22: Flags [P.], seq 24:632, ack 26, win 5840, options [nop,nop,TS val 4 ecr 3], length 608
20:56:05.428521 IP 128.3.45.7.32944 > 128.3.96.157.22: Flags [.], ack 570, win 6528, options [nop,nop,TS val 5 ecr 3], length 0
```

We have applied the `dst` keyword to filter packets with a destination port between 1 and 30 (in our case, it is mostly 'ssh' packets). It's possible to use more than one portrange expression in a single command. The following command can be used to identify packets related to DNS, IPSec, Syslog, BOOTP and etc…

```
[root@redbundi day1]# tcpdump -nn -r traffic2.pcap src or dst portrange 50-70 or src or dst portrange 500-515
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
20:50:21.968670 IP 128.3.100.81.500 > 57.172.228.116.500: [|isakmp]
20:50:21.991281 IP 128.3.100.81.500 > 57.172.228.116.500: [|isakmp]
20:50:22.013774 IP 128.3.100.81.500 > 57.172.228.116.500: [|isakmp]
20:50:22.036754 IP 128.3.100.81.500 > 57.172.228.116.500: [|isakmp]
20:50:22.056741 IP 128.3.100.81.500 > 57.172.228.116.500: [|isakmp]
20:50:22.940579 IP 128.3.45.164.1027 > 128.3.97.204.53: [|domain]
20:50:22.941441 IP 128.3.97.204.53 > 128.3.45.164.1027: [|domain]
20:50:27.886570 IP 128.3.45.10.2121 > 128.3.97.204.53: [|domain]
```

## **USING LOGICAL OPERATORS**

Next, execute the following commands and spot the difference between using the 'and' and 'or' logical expressions.

```
[root@redbundi day1]#  tcpdump -nn -r traffic2.pcap src or dst portrange 1-30 
```

```
[root@redbundi day1]#  tcpdump -nn -r traffic2.pcap src and dst portrange 1-30 
```

## **FILTERING USING PROTOCOL**

Let's now move onto filtering packets based on protocol. As you know, tcpdump allows to filter protocols by using specific protocol keywords. For instance, to filter all arp traffic you can use the `arp keyword as in the example below.

```
[root@redbundi day1]# tcpdump -nn -r traffic2.pcap arp
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
20:51:14.623755 ARP, Request who-has 128.3.96.230 tell 128.3.46.146, length 50
20:51:20.422970 ARP, Request who-has 128.3.162.146 tell 128.3.46.146, length 50
20:52:08.523947 ARP, Request who-has 128.3.212.21 tell 128.3.46.146, length 50
20:52:10.577343 ARP, Request who-has 128.3.212.21 tell 128.3.46.146, length 50
20:52:33.800814 ARP, Request who-has 128.3.96.230 tell 128.3.46.146, length 50
........
```

You can also try the following commands to filter different protocols.

```
# tcpdump -nn -r traffic2.pcap tcp
# tcpdump -nn -r traffic2.pcap udp
# tcpdump -nn -r traffic2.pcap icmp
```

Like for other expressions, it is also possible to combine protocol filter with logical expressions. For instance, to print all arp and snmp related packets from traffic.pcap we can use the following expression:

```
[root@redbundi day1]# tcpdump -nn -r traffic2.pcap 'arp or udp dst port 161'
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
21:50:46.145960 IP 128.3.45.225.1059 > 128.3.70.147.161:  [|snmp]
21:50:46.188062 IP 128.3.45.225.1059 > 128.3.71.140.161:  [|snmp]
21:50:46.224413 IP 128.3.45.225.1059 > 172.16.34.231.161:  [|snmp]
...........
...........
```

## **FILTER TRAFFIC BY NETWORK**

In many cases, it is useful to filter traffic based on specific networks. We can do that by using the 'net' expression. The following example filters all the traffic related to the 128.3.189.0 class C network.

```
[root@redbundi day1]# tcpdump -n -r traffic2.pcap net 128.3.189.0/24 -c 5
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
21:50:21.081591 IP 128.3.44.26.ehome-ms > 128.3.189.248.netbios-ssn: Flags [P.], seq 4275989784:4275989860, ack 3566912922, win 65150, length 76[|SMB]
21:50:21.117439 IP 128.3.44.26.ehome-ms > 128.3.189.248.netbios-ssn: Flags [P.], seq 76:196, ack 105, win 65046, length 120[|SMB]
21:50:21.118926 IP 128.3.189.248.netbios-ssn > 128.3.44.26.ehome-ms: Flags [P.], seq 105:169, ack 196, win 8453, length 64[|SMB]
21:50:21.119049 IP 128.3.189.248.netbios-ssn > 128.3.44.26.ehome-ms: Flags [P.], seq 169:245, ack 196, win 8453, length 76[|SMB]
21:50:21.148169 IP 128.3.47.183.stat-cc > 128.3.189.248.netbios-ssn: Flags [P.], seq 256872861:256873171, ack 2118703692, win 64736, length 310[|SMB]
[root@redbundi day1]#
```

You can also try the above command with the 'not' logical expression to filter all the traffic which is NOT related to the specified network.

```
[root@redbundi day1]# tcpdump -nn -r traffic2.pcap net not 128.3.189.0/24 -c 5
reading from file traffic2.pcap, link-type EN10MB (Ethernet)
21:50:21.086838 IP 128.3.44.112.1525 > 118.132.250.187.443: Flags [.], ack 3288318452, win 17518, options [nop,nop,sack 1 {1261:1494}], length 0
21:50:21.094829 IP 128.3.44.112.1525 > 118.132.250.187.443: Flags [.], ack 1494, win 17640, length 0
21:50:21.968670 IP 128.3.100.81.500 > 57.172.228.116.500: [|isakmp]
21:50:21.991281 IP 128.3.100.81.500 > 57.172.228.116.500: [|isakmp]
21:50:22.013774 IP 128.3.100.81.500 > 57.172.228.116.500: [|isakmp]
[root@redbundi day1]#
```

## **WRITE/READ PACKET CAPTURE TO/FROM FILE**

So far we've been able to see all this traffic on the console, but what if we still want the traffic but have no time to view it at the time of capture? Exactly, console display is not always the best option, especially for high bandwidth network where it is practically impossible to make sense of the tcpdump output. Tcpdump is capable of writing the captured packets into a pcap format file that can be read offline by tcpdump and any other libpcap (or WinPcap) based tools, such as Wireshark. Next, we will write the captured packets into a file called 'capture.pcap' using the `-w` option.

```
[root@redbundi day1]# tcpdump -nn -w capture1.pcap
tcpdump: listening on eth0, link-type EN10MB (Ethernet), capture size 96 bytes
xx packets captured
xx packets received by filter
0 packets dropped by kernel
[root@redbundi day1]#
```

As you may see, you will not be able to view the packets being captured as they are being written into the capture1.pcap file. In order to stop capturing, press _ctrl c_ and you will get the prompt back. Tcpdump has now created a file in the current directory called 'capture1.pcap' which stores all the captured packets. Also, it's not necessary to give the file name the .pcap extension. It is just best practice to be reminded at a later stage about the content of the file and to more easily locate pcap files. If you do not use the .pcap extension you can still use the Linux `file` command to find out the file type(text, db, binary, tcpdump ….). Try running the file command on the file you just generated.

```
[root@redbundi day1]# file capture1.pcap
capture1.pcap: tcpdump capture file (little-endian) - version 2.4 (Ethernet, capture length 96)
[root@redbundi day1]#
```

You can read pcap format file using `-r` option (Note: the output of capture1 file will be different from what is given below here).

```
[root@redbundi day1]# tcpdump -nn -r capture1.pcap
reading from file capture1.pcap, link-type EN10MB (Ethernet)
03:45:57.986650 IP 192.168.99.224.22 > 192.168.99.1.44164: Flags [P.], seq 3571467204:3571467328, ack 841622947, win 312, options [nop,nop,TS val 324267 ecr 2080632215], length 124
03:45:57.986844 IP 192.168.99.1.44164 > 192.168.99.224.22: Flags [.], ack 124, win 1444, options [nop,nop,TS val 2080632361 ecr 324267], length 0
03:45:59.259850 STP 802.1d, Config, Flags [none], bridge-id 8000.52:54:00:9d:1c:5f.8005, length 35
....
....
....
```

You can also, use the `-c count` option with `-r` to limit the number of records to display from the file.

> **NOTE:** While using this file read option tcpdump will not accept `-i interface` option. Even if you specify an interface tcpdump will simply ignore it.

## **TCPDUMP DISPLAY OPTIONS**

### **ASCII FORMAT**

Tcpdump provides a number of options to change the amount of information is displayed to the user and its format. The first option we are going to look at is the `-A` option to print the captured packets in 'ASCII' format.

```
[root@redbundi day1]# tcpdump -nn -A -r capture1.pcap -c 2
reading from file capture1.pcap, link-type EN10MB (Ethernet)
10:41:35.047267 IP 192.168.125.100.22 > 10.2.31.203.44372: Flags [P.], seq 4145634139:4145634283, ack 2031001001, win 431, options [nop,nop,TS val 863183 ecr 2249765971], length 144
E...X.@.@.y...}d
......T..[[y.......h......
..+....S...4O......(...*{.....).........}}....\....xs....lwt...)...3..\...u.:._*........]...L.F.l.?.}$.1-c.;M..~.XfB......#F...O        [.....yV..#........e...
10:41:35.047440 IP 192.168.125.100.22 > 10.2.31.203.44372: Flags [P.], seq 0:144, ack 1, win 431, options [nop,nop,TS val 863183 ecr 2249765971], length 144
E...X.@.?.z...}d
......T..[[y.......h......
..+....S...4O......(...*{.....).........}}....\....xs....lwt...)...3..\...u.:._*........]...L.F.l.?.}$.1-c.;M..~.XfB......#F...O        [.....yV..#........e...
[root@redbundi day1]#
```

### **LINK-LEVEL HEADERS**

Next we are going to use the `-e` option to also print the 'link level headers'. This is useful if we want to find out the MAC addresses of certain hosts.

```
[root@redbundi day1]# tcpdump -nn -r capture1.pcap -c 2 -e
reading from file capture1.pcap, link-type EN10MB (Ethernet)
10:41:35.047267 fa:16:3e:ce:b4:e8 > fa:16:3e:c8:76:14, ethertype IPv4 (0x0800), length 210: 192.168.125.100.22 > 10.2.31.203.44372: Flags [P.], seq 4145634139:4145634283, ack 2031001001, win 431, options [nop,nop,TS val 863183 ecr 2249765971], length 144
10:41:35.047440 fa:16:3e:c8:76:14 > fa:16:3e:ca:b8:a3, ethertype IPv4 (0x0800), length 210: 192.168.125.100.22 > 10.2.31.203.44372: Flags [P.], seq 0:144, ack 1, win 431, options [nop,nop,TS val 863183 ecr 2249765971], length 144
[root@

redbundi day1]#
```

### **SHOWING MORE DETAILS**

Being able to inspect TCP/IP headers is very important in order to perform an in-depth traffic analysis. In order to get tcpdump to display more details about the captured traffic, we can set the output to be verbose with the `-v` option. Let's print only one packet with TCP/IP headers and let's see what additional information is displayed.

For this purpose, you can use a pcap called _traffic1.pcap_ file that's available at _/home/labs/day1_ directory.

```
[root@redbundi day1]# tcpdump -nn -r traffic1.pcap -c 1 -v
reading from file traffic1.pcap, link-type EN10MB (Ethernet)
06:59:50.994726 IP (tos 0x0, ttl 128, id 28976, offset 0, flags [DF], proto TCP (6), length 48)
    192.168.1.250.12764 > 192.168.1.11.21: Flags [S], cksum 0x63f1 (correct), seq 2092878888, win 8192, options [mss 1460,nop,nop,sackOK], length 0
[root@redbundi day1]#
```

As you can see, the output contains much more details than previously shown by tcpdump. It now displays the tos, ttl, IP Identification number and some other fields (we will examine more fields in other exercises). By using the `-vv` or even `-vvv` options, it is possible to see additional fields in the tcpdump out. However, for the majority of cases the `-v` option is the best one to use.

### **SHOW PAYLOAD IN HEX**

None of the display options we have seen so far show us any real data (payload) or very detailed information about protocol headers (e.g. for TCP, UDP, IP, ICMP etc.). Tcpdump supports an option `-x` to display captured payload and TCP/IP headers in 'Hex' format (it will not display link layer details though).

```
[root@redbundi day1]# tcpdump -nn -r traffic1.pcap -c 5 -x
reading from file /home/labs/day1/traffic1.pcap, link-type EN10MB (Ethernet)
06:59:50.994726 IP 192.168.1.250.12764 > 192.168.1.11.21: Flags [S], seq 2092878888, win 8192, options [mss 1460,nop,nop,sackOK], length 0
    0x0000:  4500 0030 7130 4000 8006 0542 c0a8 01fa
    0x0010:  c0a8 010b 31dc 0015 7cbe cc28 0000 0000
    0x0020:  7002 2000 63f1 0000 0204 05b4 0101 0402
06:59:50.994726 IP 192.168.1.11.21 > 192.168.1.250.12764: Flags [S.], seq 4206047100, ack 2092878889, win 5840, options [mss 1460,nop,nop,sackOK], length 0
    0x0000:  4500 0030 0000 4000 4006 b672 c0a8 010b
    0x0010:  c0a8 01fa 0015 31dc fab3 2f7c 7cbe cc29
    0x0020:  7012 16d0 42e0 0000 0204 05b4 0101 0402
06:59:50.994726 IP 192.168.1.250.12764 > 192.168.1.11.21: Flags [.], ack 1, win 8192, length 0
    0x0000:  4500 0028 7131 4000 8006 0549 c0a8 01fa
    0x0010:  c0a8 010b 31dc 0015 7cbe cc29 fab3 2f7d
    0x0020:  5010 2000 6674 0000 0000 0000 0000
06:59:50.994726 IP 192.168.1.11.21 > 192.168.1.250.12764: Flags [P.], seq 1:21, ack 1, win 5840, length 20: FTP: 220 (vsFTPd 2.0.5)
    0x0000:  4500 003c f6e7 4000 4006 bf7e c0a8 010b
    0x0010:  c0a8 01fa 0015 31dc fab3 2f7d 7cbe cc29
    0x0020:  5018 16d0 1479 0000 3232 3020 2876 7346
    0x0030:  5450 6420 322e 302e 3529 0d0a
06:59:50.994726 IP 192.168.1.250.12764 > 192.168.1.11.21: Flags [.], ack 21, win 8172, length 0
    0x0000:  4500 0028 7132 4000 8006 0548 c0a8 01fa
    0x0010:  c0a8 010b 31dc 0015 7cbe cc29 fab3 2f91
    0x0020:  5010 1fec 6674 0000 0000 0000 0000
[root@redbundi day1]#
```

From the theory, you should be able to understand the above output. Let's break down the first packet into its inner parts. The IP headers is shown below:

```
    0x0000:  4500 0030 7130 4000 8006 0542 c0a8 01fa
    0x0010:  c0a8 010b
```

Following the IP header, we have the TCP header:

```
    31dc 0015 7cbe cc28 0000 0000
    0x0020:  7002 2000 63f1 0000
```

Finally, we have the content of the TCP packet.

```
    0x0020:                      0204 05b4 0101 0402
```

As it is a SYN packet (you can see the 'S' next to 192.168.1.11.ftp), it is only a small packet. Also, as mentioned earlier, this output doesn't contain link layer headers. You can display it by using `-xx` option. Try it out!.

### **SHOW PAYLOAD IN ASCII AND HEX**

Now, use tcpdump with '-X' option to display TCP/IP headers and data in both ASCII and Hex. (just display 4 packets).

```
[root@redbundi day1]# tcpdump -nn -r traffic1.pcap -c 4 -X
```

Let's consider the fourth packet, you should see similar like below.

```
    0x0000:  4500 003c f6e7 4000 4006 bf7e c0a8 010b  E..<..@.@..~....
    0x0010:  c0a8 01fa 0015 31dc fab3 2f7d 7cbe cc29  ......1.../}|..)
    0x0020:  5018 16d0 1479 0000 3232 3020 2876 7346  P....y..220.(vsF
    0x0030:  5450 6420 322e 302e 3529 0d0a            TPd.2.0.5)..
```

Note that the content in plain text '220.(vsFTPd.2.0.5)' which is equal to the hex value '3232 3020 2876 7346 5450 6420 322e 302e 3529 0d0a'. Typically, the last executed command '-X -c 4' is the data that involved in the following ftp transaction.

```
# ftp ip.of.local.ftp.server
Connected to ftp.server
220 (vsFTPd 2.0.5)
```

> You can use an online translator to perform hex/ascii/binary conversions, such as: http://home2.paulschou.net/tools/xlate/, http://www.mathsisfun.com/binary-decimal-hexadecimal-converter.html

If you want the link level header along with hex and ASCII use '-XX' option and print the results.

Most of the time, when performing traffic analysis, we are not interested in showing the timestamp information as that takes up quite a lot of space. The `-t` allows us to disable the timestamp from the output.

```
[root@redbundi day1]# tcpdump -nn -r traffic1.pcap -t -c 3
reading from file traffic1.pcap, link-type EN10MB (Ethernet)
IP 192.168.1.250.12764 > 192.168.1.11.21: Flags [S], seq 2092878888, win 8192, options [mss 1460,nop,nop,sackOK], length 0
IP 192.168.1.11.21 > 192.168.1.250.12764: Flags [S.], seq 4206047100, ack 2092878889, win 5840, options [mss 1460,nop,nop,sackOK], length 0
IP 192.168.1.250.12764 > 192.168.1.11.21: Flags [.], ack 1, win 8192, length 0
[root@redbundi day1]#
```

Well, examining tcpflags are important in packet analysis. The default tcpdump output or the above command line options doesn't show you the flags associated with a packet. It can be printed with using '-v' option (verbose mode).

For this purpose, you can use a pcap called 'traffic1.pcap' file that's available at _/home/labs/day1_ directory.

```
[root@redbundi day1]# tcpdump -nn -r traffic1.pcap -v -c 3
reading from file traffic1.pcap, link-type EN10MB (Ethernet)
06:59:50.994726 IP (tos 0x0, ttl 128, id 28976, offset 0, flags [DF], proto: TCP (6), length: 48) 192.168.1.250.12764 > 192.168.1.11.ftp: S, 
cksum 0x63f1 (correct), 2092878888:2092878888(0) win 8192 <mss 1460,nop,nop,sackOK>
06:59:50.996268 IP (tos 0x0, ttl  64, id 0, offset 0, flags [DF], proto: TCP (6), length: 48) 192.168.1.11.ftp > 192.168.1.250.12764: S, 
cksum 0x42e0 (correct), 4206047100:4206047100(0) ack 2092878889 win 5840 <mss 1460,nop,nop,sackOK>
06:59:50.996271 IP (tos 0x0, ttl 128, id 28977, offset 0, flags [DF], proto: TCP (6), length: 40) 192.168.1.250.12764 > 192.168.1.11.ftp: ., 
cksum 0x6674 (correct), ack 1 win 8192
[root@redbundi day1]#
```

You will notice that the output contains more details in relation to the previous options. The tcpflags are shown next to destination host:port addresses, in the above output first packet contains 'SYN' and second contains 'SYN/ACK' and the last packet is only 'ACK' flag set. This option also displays tos, ttl, IP ID and some other information, we will examine some of those fields more closely in the following exercises.

By using '-vv' option you should be able to see additional fields are printed from NFS reply packets, and SMB packets are fully decoded.

To display more verbose messages, you can try with '-vvv' options.

## **ADVANCED TCPDUMP USAGE**

### **PACKET ANALYSIS USING BINARY METHOD**

In this section, we shall cover advanced packet analysis using TCPDUMP binary method. This method allows us to have access to any **bit** (literally) within the IP packet.

We will begin by writing expressions to filter out packets with specific **TCP flag** combination. Tcp flags are located at **13th byte offset** in tcp header (**this means the 14th byte**). It is 8 bits (1 byte) in length.

As an example;

Let's write a filter to capture all the packets which have only the 'SYN' flag set. We will be working on the file /home/labs/day2/ftplogin.pcap.

```
cd /home/labs/day2/
```

First, we need to identify the location of the TCP flags field inside the TCP header, which is at offset 13. Therefore, the filter expression will be 'tcp[13]'.

Next, we need to establish the value of the flags' field when only the SYN flag is set.

`   ECE CWR URG ACK PSH RST SYN FIN`

`0 0 0 0 0 0 1 0 ---> 00000010 == 2 (decimal) or 02 (hexadecimal)`

As we can see, if the byte at the 13th offset of the TCP header (i.e. the 14th byte) contains the decimal value '2' (or hexadecimal 0x02) then the packet has only the SYN flag set.

Let's apply the filter.

```
tcpdump -nn -r ftplogin.pcap 'tcp[13] == 2'
```

Running tcpdump with the above filter should give you something like the following:

```
[root@redbundi day2]# tcpdump -nn -r ftplogin.pcap 'tcp[13] == 2'
reading from file ftplogin.pcap, link-type EN10MB (Ethernet)
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [S], seq 1015540195, win 5840, options [mss 1460,sackOK,TS val 397467576 ecr 0,nop,wscale 7], length 0
```

You can also use the hexadecimal equivalent of the number '2' which is written as '0x02'.

```
[root@redbundi day2]# tcpdump -nn -r ftplogin.pcap 'tcp[13] == 0x02'
reading from file ftplogin.pcap, link-type EN10MB (Ethernet)
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [S], seq 1015540195, win 5840, options [mss 1460,sackOK,TS val 397467576 ecr 0,nop,wscale 7], length 0
```

As we can see, ONLY packets with the 'SYN' flag set are displayed. There are no packets where other flags are set besides the SYN flag. This is because our filter looks for the value of 2 in the **entire 14th byte**.

Let's now write a filter to display all the packets with the SYN flag set, regardless of which other flags are also set.

In this case, our filter should also return packets where both the SYN and the ACK flags are set (but not only those).

Like in the previous step, we are still accessing the byte at the 13th offset, 'tcp[13]'.

Next, we need to look at ONLY the SYN bit. We can do that by applying the bitmask 00000010 which is equivalent to 0x02 in hexadecimal or simply 2 in decimal.

To apply the bitmask, we can use the filter expression `tcp[13] & 2` or `tcp[13] & 0x02`.

Finally, we need to look for those packets for which the value of the SYN bit is equal to 1, which given the position of the SYN bit in the flags' field, means that the overall value of the flags field must be 00000010 or 2 in decimal.

We can put everything together and apply the final filter expression as follows:

```
[root@redbundi day2]# tcpdump -nn -r ftplogin.pcap 'tcp[13] & 2 == 2'
reading from file ftplogin.pcap, link-type EN10MB (Ethernet)
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [S], seq 1015540195, win 5840, options [mss 1460,sackOK,TS val 397467576 ecr 0,nop,wscale 7], length 0
06:36:06.811534 IP 192.168.1.244.21 > 192.168.1.11.54504: Flags [S.], seq 1362358767, ack 1015540196, win 5792, options [mss 1460,sackOK,TS val 7118965 ecr 397467576,nop,wscale 9], length 0
```

Next, let's filter only packets with the ACK bit set.`

`ECE CWR URG ACK PSH RST SYN FIN`

`0 0 0 1 0 0 0 0 ---> 00010000 == 16 (decimal) or 0x10 (hexa decimal)`

So the filter would be written as:

```
[root@redbundi day2]# tcpdump -nn -r ftplogin.pcap 'tcp[13] == 16'
reading from file ftplogin.pcap, link-type EN10MB (Ethernet)
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [.], ack 1362358768, win 46, options [nop,nop,TS val 397467580 ecr 7118965], length 0
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [.], ack 21, win 46, options [nop,nop,TS val 397467591 ecr 7118975], length 0
06:36:06.811534 IP 192.168.1.244.21 > 192.168.1.11.54504: Flags [.], ack 13, win 12, options [nop,nop,TS val 7118979 ecr 397467592], length 0
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [.], ack 97, win 46, options [nop,nop,TS val 397467642 ecr 7118984], length 0
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [.], ack 131, win 46, options [nop,nop,TS val 397474156 ecr 7124504], length 0
......
```

Next, just modify the above filter to display packets that contain 'ACK', regardless of which other flags are set.

```
[root@redbundi day2]# tcpdump -nn -r ftplogin.pcap 'tcp[13] & 16 == 16'
reading from file ftplogin.pcap, link-type EN10MB (Ethernet)
06:36:06.811534 IP 192.168.1.244.21 > 192.168.1.11.54504: Flags [S.], seq 1362358767, ack 1015540196, win 5792, options [mss 1460,sackOK,TS val 7118965 ecr 397467576,nop,wscale 9], length 0
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [.], ack 1, win 46, options [nop,nop,TS val 397467580 ecr 7118965], length 0
06:36:06.811534 IP 192.168.1.244.21 > 192.168.1.11.54504: Flags [P.], seq 1:21, ack 1, win 12, options [nop,nop,TS val 7118975 ecr 397467580], length 20: FTP: 220 (vsFTPd 2.0.5)
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [.], ack 21, win 46, options [nop,nop,TS val 397467591 ecr 7118975], length 0
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [P.], seq 1:14, ack 21, win 46, options [nop,nop,TS val 397467592 ecr 7118975], length 13: FTP: AUTH GSSAPI
......
```

Next we are going to filter packets which have BOTH the PUSH and ACK flags set.

Before we continue, why would you want to view packets with the PSH flag

Well, we first need to understand how TCP buffers data. Remember, it operates on layer four, and it presents to the upper layers a socket which can be read from and written to.

In order for applications to read and write into this socket, buffers are implemented on both sides of the connection. This leverages efficient transmission of data exceeding more than one MSS worth of size.

While this may seem like a good thing, the harm is illustrated when dealing with real-time apps that require instant transmission and response. For instance telnet, if TCP had to wait till there was enough data to fill a packet before it could send it, you would have to write a thousand words before you can send anything. Very inefficient! This is where PSH flag comes in.

For that session, tcp allows you to write to this application with option of “pushing data”. In short, most real time applications will have the PSH flag in their packets.

```
[root@redbundi day2]# tcpdump -nn -r ftplogin.pcap 'tcp[13] & 24 == 24'
reading from file ftplogin.pcap, link-type EN10MB (Ethernet)
06:36:06.811534 IP 192.168.1.244.21 > 192.168.1.11.54504: Flags [P.], seq 1362358768:1362358788, ack 1015540196, win 12, options [nop,nop,TS val 7118975 ecr 397467580], length 20: FTP: 220 (vsFTPd 2.0.5)
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [P.], seq 1:14, ack 20, win 46, options [nop,nop,TS val 397467592 ecr 7118975], length 13: FTP: AUTH GSSAPI
06:36:06.811534 IP 192.168.1.244.21 > 192.168.1.11.54504: Flags [P.], seq 20:58, ack 14, win 12, options [nop,nop,TS val 7118980 ecr 397467592], length 38: FTP: 530 Please login with USER and[!ftp]
06:36:06.811534 IP 192.168.1.11.54504 > 192.168.1.244.21: Flags [P.], seq 14:32, ack 58, win 46, options [nop,nop,TS val 397467599 ecr 7118980], length 18: FTP: AUTH KERBEROS_V4
......
```

## **CONCLUSION**

That was a tutorial on how to use `tcdump` to capture and analyse network traffic on the terminal. With this knowledge, you will be able to do even more advanced packet analysis using `tcpdump` and any other GUI-based packet analysis tools such as Wireshark. Most of the filters that you used on `tcpdump` can also be used on Wireshark directly. Have fun.