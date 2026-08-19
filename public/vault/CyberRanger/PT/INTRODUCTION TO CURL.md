Curl is a wonderful tool available by default in UNIX based systems. It is a command line utility and a library. It is very useful while troubleshooting URL accesses and for downloading files. Curl supports a wide variety of protocols including HTTP, HTTPS, FTP, FTPS, SFTP etc. If you haven't specified any protocols explicitly, it will default to HTTP. Curl is powered by libcurl for all transfer-related features. Curl offers a lot of useful tricks such as proxy support, user authentication, FTP upload, HTTP post, SSL connections, cookies, file transfer resume, Metalink, and more. In this tutorial, we will discuss how to use curl command and download files using curl options on Linux. The curl package is pre-installed on most Linux distributions today. The -V or --version options will return the version, and also the supported protocols and features in your current version. You can access the web shell of the server we shall be using by navigating to the _Servers_ menu on the left pane. On the server, click on _Services_ then _Web Shell_. On the shell that loads, run the following command:

```
$ curl -V
```

You should see output as follows:

```
$ curl -V
curl 7.29.0 (x86_64-redhat-linux-gnu) libcurl/7.29.0 NSS/3.36 zlib/1.2.7 libidn/1.28 libssh2/1.4.3
Protocols: dict file ftp ftps gopher http https imap imaps ldap ldaps pop3 pop3s rtsp scp sftp smtp smtps telnet tftp 
Features: AsynchDNS GSS-Negotiate IDN IPv6 Largefile NTLM NTLM_WB SSL libz unix-sockets
```

You already have curl installed. If it's not present, it can be installed with the command `$ sudo apt install curl` on Ubuntu/Debian systems and the command `$ sudo yum install curl` on CentOS/Fedora systems.

## **HOW TO USE CURL COMMAND**

The curl command allows you to download as well as upload data using CLI (the command line) in Linux. This is its syntax:

```
$ curl [options] [URL]
```

- options - The Curl options starting with one or two dashes.
    
- URL - URL of the remote server.
    

The simplest form in which curl can be used is without any option; It will display the resource specified in the [url] to the standard output. In our example, we will be retrieving the 'about-us/careers' page from Silensec.com which has been downloaded locally for you to use. If you don't specify the protocol, curl will try to guess the protocol you want to use, which will default to HTTP. Run the command as follows:

```
$ curl 192.168.125.66/about-us/careers
```

You will see output as follows with information from that particular page:

```
$ curl 192.168.125.66/about-us/careers 
<!DOCTYPE html>
<html prefix="og: http://ogp.me/ns#" lang="en-gb">
<head>
    <base href="" />
  <meta http-equiv="content-type" content="text/html; charset=utf-8" />
  <meta name="keywords" content="careers, information security" />
  <meta name="rights" content="All Content on this site is owned and copyrighted by Silensec Group" />
  <meta name="description" content="Silensec Careers" />
  <meta name="generator" content="Silensec Group" />
  <title>Silensec - Careers</title>
  <link rel="stylesheet" href="https://silensec.com/plugins/system/yt/includes/site/css/style.css" type="text/css" />
  <link rel="stylesheet" href="https://silensec.com/components/com_k2/css/k2.css" type="text/css" />
  <link rel="stylesheet" href="https://silensec.com/media/system/css/modal.css" type="text/css" />
  <link rel="stylesheet" href="https://silensec.com/components/com_rsform/assets/calendar/calendar.css" type="text/css" />
  <link rel="stylesheet" href="https://silensec.com/components/com_rsform/assets/css/front.css" type="text/css" />
  <link rel="stylesheet" href="https://silensec.com/templates/system/css/general.css" type="text/css" />
  <link rel="stylesheet" href="https://silensec.com/templates/system/css/system.css" type="text/css" />
  <link rel="stylesheet" href="../yt-assets/developing/templates^hued_theme^asset^bootstrap^less^bootstrap.css" type="text/css" />
  <link rel="stylesheet" href="../yt-assets/developing/templates^hued_theme^asset^animate^animate.css" type="text/css" />
  <link rel="stylesheet" href="../yt-assets/developing/templates^hued_theme^asset^fonts^awesome^less^font-awesome.css" type="text/css" />
  <link rel="stylesheet" href="../yt-assets/developing/templates^hued_theme^asset^fonts^socialico^font-socialico.css" type="text/css" />
  <link rel="stylesheet" href="../yt-assets/developing/templates^hued_theme^less^template.css" type="text/css" />
  <link rel="stylesheet" href="../yt-assets/developing/templates^hued_theme^less^bonus-page.css" type="text/css" />
  <link rel="stylesheet" href="../yt-assets/developing/templates^hued_theme^less^your_css.css" type="text/css" />
  <link rel="stylesheet" href="../yt-assets/developing/templates^hued_theme^less^pattern.css" type="text/css" />
  <link rel="stylesheet" href="../yt-assets/developing/templates^hued_theme^asset^bootstrap^less^responsive.css" type="text/css" />
  <link rel="stylesheet" href="../yt-assets/developing/templates^hued_theme^less^responsive.css" type="text/css" />
  <link rel="stylesheet" href="http://fonts.googleapis.com/css?family=Titillium+Web" type="text/css" />
  <link rel="stylesheet" href="../yt-assets/developing/plugins^system^ytshortcodes^assets^less^awesome^font-awesome.css" type="text/css" />
  <link rel="stylesheet" href="https://silensec.com/plugins/system/ytshortcodes/assets/css/awesome/glyphicon.css" type="text/css" />
```

Alternatively, you can pass the URL as input to the curl command and redirect the output to a file as follows:

```
$ curl 192.168.125.66/about-us/careers > careers.html
```

You can view the contents of the file using the `cat` command as follows:

```
$ cat careers.html
```

You should see output similar to the one you got above.

The URL syntax is protocol dependent and multiple URLs can be written as sets as follows:

```
$ curl http://website.{one, two, three}.com
```

## **DOWNLOAD A FILE WITH SAME NAME**

You can force curl to use the same name of the file being downloaded as the local file name. This can be done using the -O command line option. We are going to download a PDF from our local Silensec website as follows:

```
$ curl -O http://192.168.125.66/images/images/nyuki_user_guide-6.pdf
```

When you run the command, you will see the progress of the download as follows:

```
% Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100 2570k  100 2570k    0     0  3811k      0 --:--:-- --:--:-- --:--:-- 3814k
```

Do a listing in your current directory, and you will see your downloaded file as follows:

```
$ ls
nyuki_user_guide-6.pdf
```

## **DOWNLOAD MULTIPLE FILES**

To download multiple files at once, you can use multiple -O flags followed by the URL of the files you want to download as follows:

```
$ curl -O [URL1] -O [URL2] -O [URL3] ...
```

Use the above command to download the files `http://192.168.125.66/downloads-menu/software/aprocdump` & `http://192.168.125.66/images/images/nyuki_user_guide-6.pdf`. Be sure to list contents in your current directory after you are done to confirm the files have been downloaded.

URLs with numeric sequence series can be written as:

```
$ curl example.com/file[1-30].jpeg
```

If you want to **save multiple files using different names**, you can do it with nested -o option as follows:

```
$ curl -o file1 http://192.168.125.66/downloads-menu/software/aprocdump -o file2 http://192.168.125.66/images/images/nyuki_user_guide-6.pdf
  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100 36909  100 36909    0     0  16.1M      0 --:--:-- --:--:-- --:--:-- 35.1M
100   234  100   234    0     0  50150      0 --:--:-- --:--:-- --:--:-- 50150
```

Do a listing and you should see our file1 and file2 downloaded as follows:

```
$ ls
aprocdump  file1  file2  nyuki_user_guide-6.pdf
```

## **DISPLAY PROGRESS BAR TO CURL OUTPUT**

Curl displays a progress meter during the file download to indicate the transfer rate, amount of data transferred, time left, etc. as shown below:

```
$ curl -O  http://192.168.125.66/images/images/nyuki_user_guide-6.pdf
  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100   234  100   234    0     0  45622      0 --:--:-- --:--:-- --:--:-- 58500
```

If you prefer a progress bar, add the `-#` option to curl as follows:

```
$ curl -# -O  http://192.168.125.66/images/images/nyuki_user_guide-6.pdf
######################################################################## 100.0%
```

If you prefer to disable it completely, use the `-silent` option as shown below:

```
$ curl -O -silent  http://192.168.125.66/images/images/nyuki_user_guide-6.pdf
```

If you want to **see the time taken for the file download,** you can add time command as follows:

```
$ time curl -O  http://192.168.125.66/images/images/nyuki_user_guide-6.pdf
  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100   234  100   234    0     0  40421      0 --:--:-- --:--:-- --:--:-- 46800

real    0m0.015s
user    0m0.006s
sys 0m0.004s
```

## **CURL TO GET HTTP HEADERS OF A URL**

To fetch the HTTP headers of the specified website, use the -I flag as shown below:

```
$ curl -I 192.168.125.66
HTTP/1.1 302 Found
Date: Tue, 03 Dec 2019 12:35:07 GMT
Server: Apache
Location: https://www.silensec.com//
Content-Type: text/html; charset=iso-8859-1
```

Sometimes you may come across a URL that gets errors like "Moved" or "Moved Permanently". This usually happens when the URL redirects to some other URL. For instance, the silensec.com/blog redirects to another URL, and you will get the following error when you try to curl it:

```
$ curl 192.168.125.66/blog
<!DOCTYPE HTML PUBLIC "-//IETF//DTD HTML 2.0//EN">
<html><head>
<title>301 Moved Permanently</title>
</head><body>
<h1>Moved Permanently</h1>
<p>The document has moved <a href="http://192.168.125.66/blog/">here</a>.</p>
</body></html>
```

To tell curl to follow the redirect, use the -L command line option instead, as shown below:

```
$ curl -L 192.168.125.66/blog
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 3.2 Final//EN">
<html>
 <head>
  <title>Index of /blog</title>
 </head>
 <body>
<h1>Index of /blog</h1>
  <table>
   <tr><th valign="top"><img src="/icons/blank.gif" alt="[ICO]"></th><th><a href="?C=N;O=D">Name</a></th><th><a href="?C=M;O=A">Last modified</a></th><th><a href="?C=S;O=A">Size</a></th><th><a href="?C=D;O=A">Description</a></th></tr>
   <tr><th colspan="5"><hr></th></tr>
<tr><td valign="top"><img src="/icons/back.gif" alt="[PARENTDIR]"></td><td><a href="/">Parent Directory</a>       </td><td>&nbsp;</td><td align="right">  - </td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/unknown.gif" alt="[   ]"></td><td><a href="archive.1">archive.1</a>              </td><td align="right">2019-12-03 04:54  </td><td align="right"> 45K</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/folder.gif" alt="[DIR]"></td><td><a href="archive/">archive/</a>               </td><td align="right">2019-12-03 04:54  </td><td align="right">  - </td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/text.gif" alt="[TXT]"></td><td><a href="archive%3fformat=feed&amp;type=atom">archive?format=feed&amp;..&gt;</a></td><td align="right">2019-12-03 04:43  </td><td align="right">1.1K</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/text.gif" alt="[TXT]"></td><td><a href="archive%3fformat=feed&amp;type=rss">archive?format=feed&amp;..&gt;</a></td><td align="right">2019-12-03 04:43  </td><td align="right">1.1K</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/text.gif" alt="[TXT]"></td><td><a href="archive%3flimitstart=0">archive?limitstart=0</a>   </td><td align="right">2019-12-03 04:54  </td><td align="right"> 45K</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/text.gif" alt="[TXT]"></td><td><a href="archive%3fstart=5">archive?start=5</a>        </td><td align="right">2019-12-03 04:55  </td><td align="right"> 45K</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/text.gif" alt="[TXT]"></td><td><a href="archive%3fstart=10">archive?start=10</a>       </td><td align="right">2019-12-03 04:55  </td><td align="right"> 44K</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/folder.gif" alt="[DIR]"></td><td><a href="blogger/">blogger/</a>               </td><td align="right">2019-12-03 04:43  </td><td align="right">  - </td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/folder.gif" alt="[DIR]"></td><td><a href="categories/">categories/</a>            </td><td align="right">2019-12-03 04:43  </td><td align="right">  - </td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/folder.gif" alt="[DIR]"></td><td><a href="entry/">entry/</a>                 </td><td align="right">2019-12-03 04:43  </td><td align="right">  - </td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/folder.gif" alt="[DIR]"></td><td><a href="latest/">latest/</a>                </td><td align="right">2019-12-03 04:38  </td><td align="right">  - </td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/text.gif" alt="[TXT]"></td><td><a href="latest%3fformat=feed&amp;type=atom">latest?format=feed&amp;t..&gt;</a></td><td align="right">2019-12-03 04:38  </td><td align="right">188K</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/text.gif" alt="[TXT]"></td><td><a href="latest%3fformat=feed&amp;type=rss">latest?format=feed&amp;t..&gt;</a></td><td align="right">2019-12-03 04:38  </td><td align="right"> 85K</td><td>&nbsp;</td></tr>
<tr><td valign="top"><img src="/icons/folder.gif" alt="[DIR]"></td><td><a href="tags/">tags/</a>                  </td><td align="right">2019-12-03 04:42  </td><td align="right">  - </td><td>&nbsp;</td></tr>
   <tr><th colspan="5"><hr></th></tr>
</table>
</body></html>
```

If the URL from where you are trying to download the files has any 301 redirect, you may not get the file downloaded. For example, if the URL has http to https redirection, you have to use the option -L to follow the redirect and download.

## **HOW TO LIMIT THE MAXIMUM TRANSFER RATE**

The command for limiting data transfer rate is:

```
$ curl --limit-rate [value] [URL]
```

The value can be expressed in bytes, kilobytes with the k suffix, megabytes with the m suffix and gigabytes with the g suffix. The following command will limit the download speed to 1 MB:

```
$ curl --limit-rate 1m -O 192.168.125.66/images/images/nyuki_user_guide-6.pdf
  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100   234  100   234    0     0  41393      0 --:--:-- --:--:-- --:--:-- 46800
```

## **DOWNLOAD FILES FROM, OR UPLOAD FILES TO A FTP SERVER WITH OR WITHOUT AUTHENTICATION**

To access a protected FTP server with the curl command, you need to use the -u flag with a username and password.  
  
The following command will list all the files and directories in the user’s home directory from a website called test.com.

> **The following command is for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design.**
> 
> ```
> $ curl -u USERNAME:PASSWORD ftp://ftp.test.com/
> ```

To download a zipped file called file1, you would use:

> **The following command is for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design.**
> 
> $ curl -u USERNAME:PASSWORD ftp://ftp.test.com/file1.tar.gz

To upload a zipped file called file1 to the server above, you would use the -T flag as shown below:

> **The following command is for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design.**
> 
> ```
> $ curl -T file1.tar.gz -u USERNAME:PASSWORD ftp://ftp.test.com/
> ```

**NOTE**: If the FTP server allows anonymous logins, you don't need to use _-u username:password_

## **RESUME AN INTERRUPTED DOWNLOAD**

If a download was interrupted for some reason, you can resume it using the -C to resume the download beginning where it left off. Assuming our download of the file `nyuki_user_guide-6.pdf` had failed for whatever reason, we can resume the download as follows:

```
$ curl -C - -O http://192.168.125.66/images/images/nyuki_user_guide-6.pdf
```

## **MANAGING SSL CERTS IN CURL**

If the URL that you use in curl give SSL error, you can skip the SSL using -k option as shown below:

> **The following command is for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design.**
> 
> $ curl -o -k https://www.test.com

If you want to verify your self-signed cert in curl, you can use --cacert option as shown below:

> **The following command is for reference purposes only and should not be executed in this scenario as the VM lacks internet access by design.**
> 
> $ curl --cacert myssl.crt -O https://test.com/file.tgz

## **SPOOFING USERAGENT IN CURL**

If the URL that you use blocks curl due to lack of proper useragent, you can spoof the useragent using the option "-A" in curl to mimic the browser experience as follows:

```
$ curl -A "Mozilla/5.0 (iPhone; U; CPU iPhone OS 4_3_3 like Mac OS X; en-us) AppleWebKit/533.17.9 (KHTML, like Gecko) Version/5.0.2 Mobile/8J2 Safari/6533.18.5" -O http://192.168.125.66/images/images/nyuki_user_guide-6.pdf
  % Total    % Received % Xferd  Average Speed   Time    Time     Time  Current
                                 Dload  Upload   Total   Spent    Left  Speed
100   234  100   234    0     0   159k      0 --:--:-- --:--:-- --:--:--  228k
```

## **HTTP POST URLS WITH CURL**

You can send data with POST in curl using the -X option as shown below:

```
$ curl -d "param1=value1&param2=value2" -H "Content-Type: application/x-www-form-urlencoded" -X POST
```

## **CONCLUSION**

In this tutorial, we learned how to use curl command and download files in Linux. This brings us to the end of our scenario. Remember to share, rate and provide feedback to the author. See you soon.