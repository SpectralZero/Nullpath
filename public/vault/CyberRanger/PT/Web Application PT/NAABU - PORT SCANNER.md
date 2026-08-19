## **INTRODUCTION**

Naabu is a simple port scan tool that is written in Go Language by Project Discovery. The tool is a powerful and efficient port scanning tool suited for both beginners and experienced security professionals.

Its speed, flexibility, and integration capabilities make it a valuable asset in network security assessments.

The latest version is 2.3.1 in the time this scenario was done.

See the official [naabu](https://github.com/projectdiscovery/naabu) page on GitHub for more information.

## **Features of the Tool**

- Fast And Simple SYN/CONNECT/UDP probe-based scanning.
    
- Optimized for ease of use and lightweight on resources.
    
- DNS Port scan.
    
- Automatic IP Deduplication for DNS port scan.
    
- IPv4/IPv6 Port scan (experimental).
    
- Passive Port enumeration using Shodan [**Internetdb.**](https://internetdb.shodan.io)
    
- Host Discovery scan (experimental).
    
- NMAP integration for service discovery.
    
- Multiple input support - STDIN/HOST/IP/CIDR/ASN.
    
- Multiple output format support - JSON/TXT/STDOUT.
    

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI and SSH service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.100|rangeadmin|password_CR1|
|Target|192.168.125.70|N/A|N/A|

For VPN access steps see the Rules section.

## **Usage of Naabu**

To see the list of the options use help option **-h**:

```
naabu -h
```

To update the tool (requires internet):

```
naabu -update
```

To see the current version of the tool:

```
naabu -version
```

To disable the color output:

```
naabu -nc -host TargetIP
```

## **Port Scanning**

Since we know the target IP, we will skip host discovery options.

To scan for ports on a particular host we add the **-host** option:

```
naabu -host 192.168.125.70
```

![](https://cdn.cyberranges.com/public/user/662fa6ac8686a6001b6e6ee0/63a19ced_hostscan.png)

We've managed to get 18 open ports from our target.

If you want to scan a whole list of hosts you can use `-list` option and the name of the file you have saved with the IP of the hosts.

Since we have only 1 target we will continue with other options.

Let's add the `-top-ports` option that scans for the top 100 ports on the scan by default.

```
naabu -top-ports full -host 192.168.125.70
```

The **full** argument is for scanning full ports on the host.

![](https://cdn.cyberranges.com/public/user/662fa6ac8686a6001b6e6ee0/b3d0833c_topports.png)

The difference is that a full argument can find more ports than default.

To exclude any ports from the scan you can use **-exclude-ports** option:

```
naabu -exclude-ports 21,80 -host 192.168.125.70
```

![](https://cdn.cyberranges.com/public/user/662fa6ac8686a6001b6e6ee0/16a34218_excludeport.png)

It seems now that it has only found 16 ports opened due to the option we put to exclude ports 21 and 80.

If we want to scan only a range of ports or a specific port we have the option **-p**:

```
naabu -p 80,443,100-200 -host 192.168.125.70
```

![](https://cdn.cyberranges.com/public/user/662fa6ac8686a6001b6e6ee0/7861274e_poption.png)

The ports opened between 100-200 range is 111 and 139. The port 443 is closed since it doesn't show it here.

## **Rate Limit**

We can set the thread using the option `-c`. The default thread is 25 requests.

For request per second, you set it with the `-rate` option, by default it's 1000 packets per second.

```
naabu -host 192.168.125.70 -rate 2000 -c 10
```

![](https://cdn.cyberranges.com/public/user/662fa6ac8686a6001b6e6ee0/2500d801_ratelimit.png)

Use `-o` option to save the output in a file and `-j` option to output in JSON format. `-v` option is for verbose mode.

```
naabu -host 192.168.125.70 -v -j -o results.json
```

![](https://cdn.cyberranges.com/public/user/662fa6ac8686a6001b6e6ee0/1dfa6284_jsonoutput.png)

Open the file saved in our current working directory to see the results whenever you want. The configuration options are a lot for this tool.

If you want to see Kali machine network interfaces use `-interface-list` option:

```
naabu -interface-list
```

![](https://cdn.cyberranges.com/public/user/662fa6ac8686a6001b6e6ee0/f90a6de1_seeinterface.png)

## **Naabu Integration with Nmap**

Let's say we want to integrate Naabu with Nmap port scanning.

This will take the opened ports found from Naabu and scan them with Nmap. Use **-sV to** see the version and option `-nmap-cli` for integration with Nmap :

```
naabu -host 192.168.125.70 -nmap-cli 'nmap -sV'
```

![](https://cdn.cyberranges.com/public/user/662fa6ac8686a6001b6e6ee0/7c1ce601_nmapusage.png)

We notice that the Nmap has done its job to identify the version and services on opened ports.

> Note: If you want to use passive scan you should add `-passive` option but it requires internet so since the machines we use don't have internet, you can try it on your own system. This option uses shodan internet api to scan with passive status for open ports.

If you want to resume your scanning, let's say you have typed **ctrl+c,** and the scan stops, you can resume the scan again with `-resume` option.

## **Fast Scan**

To make a fast scan we can use the following command:

```
naabu -host 192.168.125.70 -verify -rate 9000 -retries 1
```

![](https://cdn.cyberranges.com/public/user/662fa6ac8686a6001b6e6ee0/387d31d9_fastscan.png)

The `-verify` option will validate the ports again, the `-rate` is for the requests, and the `-retries` option is for the retrying scan.

## **CONCLUSION**

We have successfully learned how to use the Naabu port scanning tool.

Go ahead and answer the questions provided.