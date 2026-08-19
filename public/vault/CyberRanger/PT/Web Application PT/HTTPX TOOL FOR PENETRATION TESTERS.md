## **INTRODUCTION**

Penetration testers can use HTTPX due to its ability to make HTTP requests and interact with web applications. The tool uses the `retryablehttp` library for running multiple probes. While HTTPX itself is not a dedicated penetration testing tool, it can still be a valuable component of a penetration tester's toolkit, especially when combined with other tools and techniques for comprehensive security testing. Its features for making HTTP requests, handling responses, and supporting async programming can be useful in various testing scenarios.

You can find the [official GitHub page for HTTPX by visiting this link](https://github.com/projectdiscovery/httpx).

### Features of the Tool

- HTTPX scans and enumerates web applications, identifying accessible endpoints/paths, and open ports.
    
- HTTPX includes features for discovering subdomains of a target domain.
    
- HTTPX analyzes HTTP headers returned by web servers to help testers identify misconfigurations and security headers.
    
- HTTPX analyzes HTTP responses for common security issues, such as server misconfigurations, information disclosure, or indications of vulnerable software versions.
    
- Handles edge cases by performing retries, backoffs, etc for handling WAFs.
    
- Supports multiple HTTP-based probings.
    
- Supports hosts, URLs, and CIDR as input.
    

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI.

|   |   |   |   |
|---|---|---|---|
|**VM**|**IP**|**Username**|**Password**|
|Kali|192.168.125.100|rangeadmin|password_CR1|
|Target 1|example.com|N/A|N/A|
|Target 2|consulting.com|N/A|N/A|

For VPN access steps see the Rules section.

### About HTTPX Tool

The tool is written in GoLang, so to use it on your system you should install GoLang version `go1.21` and above. We have already installed it on our Kali attacker machine.

For more information on how to install this tool, see its [official installation page](https://docs.projectdiscovery.io/tools/httpx/install).

The project about this tool is in active development.

### Using HTTPX

We will target two domains hosted on the Ubuntu machine with their respective subdomains (included in the file name **domains.txt**).

- [**example.com**](http://example.com)
    
- [**consulting.com**](http://consulting.com)
    

To view the usage summary of HTTPX, run the command below:

```
httpx -h
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/bc580220_helpoptions.png)

Now let's use the `--version` option to see the current version.

```
httpx --version
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/bfc04840_version.png)

The latest version at the time of writing, is `1.6.0`.

The first argument we will use is `-sc` which outputs the status code and the `-u` option for specifying the target we want to scan.

```
httpx -sc -u consulting.com
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/85b777dc_scoptions.png)

The tool outputs the status code of `200` which means it is reachable on the browser.

Instead of using the `-u` let's use the `-l` option to scan a list of domains. The **domains.txt** file is located under `/home/rangeadmin/Documents`.

```
httpx -sc -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/ea1f1b0d_loptions.png)

The output indicates successful responses (200 status codes) i.e. two domains and two subdomains.

Add the `-ct` option to show the content-type header.

```
httpx -sc -ct -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/36effdae_ctoption.png)

We can see content-type `text/html` is shown on the terminal.

Let's use the `-cl` option to display the `content-length` header.

```
httpx -sc -cl -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/8039ca20_cloption.png)

The output shows the **content-length**: `10671` and `16931` for the two domains.

Another option is `-title` which is used to display the title of the domain being scanned.

```
httpx -sc -title -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/38cc15c7_titleoption.png)

As illustrated in the screenshot above, it shows the title of the sites.

Instead of using the title option, try the `-td` option.

```
httpx -sc -td -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/ea576065_tdoption.png)

The `-td` option will show the technology used in the site based on the `wappalyzer` dataset. In our case, we get some tech used like Apache HTTP, jQuery, Bootstrap, etc.

Another helpful option is the `-server` argument.

```
httpx -sc -server -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/cf8c781e_serveroption.png)

The command above discovers the server name, version, and hosting location.

Use the `-ip` option to see the IPs of the target domains.

```
httpx -sc -ip -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/90f8eed1_ipoption.png)

We discover the IP of our target machine is `192.168.125.200`. Domains and their subdomains are hosted on the same Ubuntu machine.

Let's use 3 options, **-favicon** to show the hash of the favicon file, **-probe** for the success or failure of the connection, and **-method** to show the type of the method.

```
httpx -favicon -probe -method -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/b8e5047a_faviconprobemethodoption.png)

The output shows the probe first. It indicates **SUCCESS** for the accessible sites and **FAILED** for inaccessible sites because our attacker machine has no Internet connection. The second output is the method type, which is the GET method in our case. The third is the **favicon hash** of the accessible domains.

### HTTPX - File/Path Bruteforce

Next, we will use the **-path** file to enumerate files and URL paths.

```
httpx -sc -path /robots.txt -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/012ae814_pathoption.png)

Only **_consulting.com_** has the **_robots.txt_** file while other domains/subdomains show a 404 status code.

If we want to filter the output, use the `-mc` option for matching the code string. Add **-mc 200** on the command we just used.

```
httpx -sc -mc 200 -path /robots.txt -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/b92168d0_mcoption.png)

Now since we've added the **mc** option the output will only show the sites that have a **200** status code, i.e. **consulting.com.**

> Note: You can use different matching codes instead of mc option. Some of them are :
> 
> - -ml,
>     
> - -mfc,
>     
> - -ms,
>     
> - -mr
>     
>     Use the help option to get more info on the **Matchers** section.
>     

Next, let's add the **-body-preview** option to see what is inside the /robots.txt file.

```
httpx -sc -mc 200 -body-preview -path /robots.txt -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/59eeea0b_bodypreviewoption.png)

We can read it as you can see from the terminal output above.

### HTTPX - Port Scan

The Httpx tool utilizes the `-p` option for port scanning.

```
httpx -sc -p 21-80 -l ~/Documents/domains.txt
```

After you put the command, press ctrl + c to stop it. The tool creates a file named **_resume.cfg_** which allows us to continue later using the same command.

To resume the previous scan add the **-resume** option:

```
httpx -sc -p 21-80 -l ~/Documents/domains.txt -resume
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/8a9b1d90_resumeandportscan.png)

If you look closely at the image above, the first command found 2 sites. I then stopped it and resumed the process using the `resume` option. In the second command, the tool successfully resumed and found two more accessible sites.

> Note: Other options you can use are:
> 
> - -wc for counting words
>     
> - -nc for using the tool with no color
>     
> - -v for verbose
>     
> - -silent for silent scan.
>     

### HTPX - Screenshot

Httpx has the option to take screenshots using a headless Chrome browser. Use the **-ss** option for screenshots and the **-system-chrome** option. The tool will use the installed Chrome on Kali to make screenshots automatically of the accessible sites.

```
httpx -sc -ss -system-chrome -l ~/Documents/domains.txt
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/859e135d_screnshotoption.png)

In my case, I just opened the output folder `/home/rangeadmin/Documents/output/screenshot` where screenshots were saved. Open the **screenshot.html** file to view the screenshots from a browser.

### HTTPX - CIDR Scan

The Httpx tool can also make a CIDR scan of the whole network. This can help to see the live hosts.

```
echo 192.168.125.0/24 | httpx
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/03d76891_cidrscan.png)

The output shows 2 hosts. If we want to save the output, we can use one of these options:

The first one is `-srd`.

```
echo 192.168.125.0/24 |  httpx -srd ~/Desktop -sc
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/2398eac1_outputsrdoption.png)

You can look at the results on the folder name **_response_** in the path you have provided to be saved. In our case, the folder is located at `/home/rangeadmin/Desktop/response`.

You can give the option `-j` for output in JSON format and use the `-o` option to save the output in a file named **_results_**.

```
echo 192.168.125.0/24 | httpx -j -o ~/Desktop/jsonResults.json -sc
```

![](https://cdn.cyberranges.com/public/user/6629435c8686a6001b6e3f7b/2f70b8f9_jsonformat.png)

Additionally, you can save the output in CSV format by passing the `-csv` option.

```
echo 192.168.125.0/24 |  httpx -csv -o ~/Desktop/csvResults.csv -sc
```

### HTTPX Rate Limit & Bypass

Use the `-t` option for rate limiting and setting the number of threads to be used when scanning (default is 50).

In addition, you can add the `-random-agent` option to use a different random agent in the scan.

```
httpx -sc -t 70 -random-agent -l ~/Documents/domains.txt
```

Similarly, you can use the `-proxy` option as an alternative to the `-random-agent` option in case the site's WAF blocks your IP.

You can provide the proxy IP after the -proxy option.

## **CONCLUSION**

We have successfully learned how to use the HTTPX tool.

Go ahead and answer the questions provided.