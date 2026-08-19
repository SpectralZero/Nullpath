In this lab we are going to cover some UNIX based commands which can be used to simplify the important daily and frequent intrusion detection activities such as performing traffic analysis, reviewing and analyzing logs and more.

Specifically, we will look at the following tools:

- find
    
- grep
    
- ngrep
    
- awk
    

We have covered most of these tools on different scenarios. For more details, check on the Library category.

## **FIND**

The **find** command is used to search files and directories. You can search for files based on several criteria such as permission, modification/creation time, size, type etc. The syntax of the find command is as follows: `find [path...] [expression]`

If you enter the path value . (the single dot), find will perform the search in the current directory.

**Find** supports a number of expressions, and some frequently used are given below with examples.

### **SEARCH FOR A GIVEN FILE**

You can search for a file containing a keyword using option, **-name**

```
cd /home/labs/day5
find . -name pass
./pass
```

In the above command **.** means **look in the current directory** and **-name pass** looks for the files and directories that exactly matches the keyword 'pass' (if there is any file called pass2 or pass3 will be ignored).

You can replace the . with full path and the result will be the same:

```
find /home/labs/day5/ -name pass
/home/labs/day5/pass 
```

In the day5 directory, there is also a file called pass3. We can locate both the pass and pass3 files using the * character, as shown below:

```
[root@redbundi admin]# find /home/labs/day5 -name "pass*"
/home/labs/day5/pass
/home/labs/day5/pass3
[root@redbundi admin]#
```

Execute the following command and see the results.

```
find /var -name mes*s
```

### **LOCATING DIRECTORIES**

By using the 'type' option, you can search for directories.

```
find /usr/ -type d -name "lib"
```

The commonly used 'type' are:

- **type f** (default, no need to specify f)
    
- **type d** (search for directory)
    
- **type p** (search for named pipe FIFO)
    
- **type l** (search for symbolic link)
    
- **type s** (search for socket)
    

Using the printf option

The default find output is to display the results (files/folders) with path next them. However, you can customize the output using printf. Valid options that can be used with printf are:

- **%f** - just print file name
    
- **%p** - display the full path to the file (default output)
    
- **%m** - display permission
    
- **%g** - print group
    
- **%u** - print user
    
- **%h** - just print the directory (no file name will be displayed)
    

Some examples are:

```
find /etc -name iptables -printf %f\\n
iptables iptables
find /etc -name iptables -printf %p\\n
/etc/rc.d/init.d/iptables /etc/sysconfig/iptables
find /etc -name iptables -printf %m\\n
755 600
find /etc -name iptables -printf %g\\n
root root
find /etc -name iptables -printf %h\\n
/etc/rc.d/init.d /etc/sysconfig
find /etc -name iptables -printf %u\\n 
root root
```

### **FIND FILES BASED ON TIME**

Syntax: `-timetype timeperiod` Some timetypes are:

- **amin n** : file was last accessed n minute ago
    
- **atime n** : file was last accessed n days (n*24 hours) ago
    
- **cmin n** : changes to the file (permission change....) in n minutes ago
    
- **ctime n** : changes to the file (permission change....) in n days ago
    
- **mmin n** : changes to the file (data) n minutes ago
    
- **mtime n** : changes to the file (data) n days ago
    

Examples include: Note that you might not get the exact output as shown below.

> Note that you might not get the exact output as shown below. You can simulate the required actions by running these commands:
> 
> ```
> echo " " /var/log/boot.log 
> chown admin:admin /home/labs/day5/pass
> ```

```
find /var/log -mmin -20
/var/log
/var/log/boot.log
/var/log/boot.log-20211019
/var/log/cron-20211019
/var/log/cron
/var/log/maillog
/var/log/messages
/var/log/secure
/var/log/yum.log
/var/log/btmp
/var/log/spooler
find . -cmin -3 ./pass
```

```
find . -cmin -3 
./pass
```

### **FIND FILES BASED ON SIZE**

Syntax: `-size size` You can specify the size in one of the following formats:

- c = bytes
    
- w = 2 byte words
    
- k = kilobytes
    
- b = 512-byte blocks
    

Sample examples are:

```
find /var/log -size 3k 
/var/log/httpd/access_log.2 
/var/log/btmp /var/log/maillog.2
```

### Find and send the output to next command

The **-exec** option used to send the output to next command.

```
find /var/log -name messages -exec grep kernel {} \;
Sep 20 09:52:59 ids-1 kernel: device eth0 entered promiscuous mode 
Sep 20 09:53:01 ids-1 kernel: device eth0 left promiscuous mode 
```

In the above command, we use find to locate a file named messages in the /var/log folder. Once we find the file, we grep the file for the pattern kernel.

For the complete list of options, look at the man page of find (man find).

## **GREP**

grep searches the input files for lines containing a match to a given pattern list. When it finds a match in a line, it prints the line to standard output (by default), or whatever other sort of output you have specified.

How it can help to analyze logs?

- You can filter specific alert from snort alerts
    
- Extract failed login attempts from secure/syslog
    
- Analyze httpd logs (search for 403 error code …)
    
- Redirect output to file or to another command
    
- You can use regular expressions with grep to filter specific pattern in the above-mentioned log files and/or any other files
    

Syntax:

`grep options pattern filename/filepath`

Some options are:

- **-i** : ignore case-sensitive
    
- **-v** : invert match
    
- **-n** : prefix line number with output
    
- **-h** : do not display file name
    
- **-r** : recursive search
    
- **-l** : just list the file names (matched line will not be printed)
    
- **-e** regex : specified pattern is regular expression format
    

Examples:

Let's filter all alerts that contain a word called 'portscan'.

```

cd /home/labs/day5 
grep portscan snort.alerts

02/24-03:47:29.139058 [**] [122:1:0] (portscan) TCP Portscan [**] [Priority: 3] {PROTO:255} 203.81.161.226 -> 192.168.1.2 
02/24-07:07:31.590462 [**] [122:1:0] (portscan) TCP Portscan [**] [Priority: 3] {PROTO:255} 203.81.161.195 -> 192.168.1.2 
........... ........... 
```

Next, say you want to display all alerts that generated at a specific time, (03:00 am).

```

grep '02:58' snort.alerts
02/23-06:02:58.539673 [**] [1:1852:4] WEB-MISC robots.txt access [**] [Classification: access to a potentially vulnerable web application] [Priority: 2] {TCP} 193.47.80.44:37651 -> 192.168.1.2:80
```

Print successful login attempts from /var/log/secure.

```

[root@redbundi day5]# grep -i accepted /var/log/secure
Oct 20 01:03:22 redbundi sshd[3694]: Accepted password for admin from 10.2.0.5 port 52554 ssh2
Oct 20 01:07:19 redbundi sshd[3742]: Accepted password for admin from 10.2.0.4 port 1114 ssh2
Jan  4 01:17:54 redbundi sshd[3739]: Accepted password for admin from 10.2.0.5 port 38400 ssh2
```

Using a simple regular expression to print alerts that belongs to 'MySQL and MYSQL'

`grep -i -e 'M.SQL' snort.alerts`

What if we need to know the number of events matched? We can pipe the above commands output to wc command.

```

[root@redbundi day5]# grep -i -e 'M.SQL' snort.alerts | wc -l
486
```

### Redirecting grep/Nested grep

It is sometimes very useful to run grep on the output of another grep to filter data from a filtered output! In the following example, we are looking for a specific snort alert from a specific IP address. First we use grep to search for the specific alert (M.SQL), then we look for a specific IP (59.173.87.189).

```

grep -i -e 'M.SQL' snort.alerts | grep 59.173.87.189
03/10-19:46:54.189656 [**] [1:2010935:2] ET POLICY Suspicious inbound to MSSQL port 1433 [**] [Classification: Potentially Bad Traffic] [Priority: 2] {TCP} 59.173.87.189:6000 -> 192.168.1.2:1433 
03/10-19:46:54.191533 [**] [1:2010935:2] ET POLICY Suspicious inbound to MSSQL port 1433 [**] [Classification: Potentially Bad Traffic] [Priority: 2] {TCP} 59.173.87.189:6000 -> 192.168.1.2:1433
```

Redirecting grep to a file, You can also store the output of grep to a file for further analysis later using other tools.

```

grep -i -e 'M.SQL' snort.alerts > sqlalerts
grep -i -e 'M.SQL' snort.alerts | grep 59.173.87.189 > sqlattempsfrom-59.173.87.189.txt
```

## **NGREP**

ngrep (network grep), is similar to grep, but it is used to search inside pcap files or through a live packet capture. We can search by specifying simple alphanumeric patters, regular expressions or even hexadecimal patterns.

Syntax: `ngrep [options] pattern [filter]` Options:

Most of the options are similar to tcpdump options, and you can use the expressions (bpf filters) with ngrep command.

- -w word : match the given regular expression as 'word’
    
- -i : ignore case
    
- -x : dump packets in ASCII and hex
    
- -d iface : specify interface to listen on
    
- -n number : capture/display number of packets and exit
    
- -F file : read the BPF filter from the file
    
- -v pattern : invert match, do not match the given pattern
    
- -s snaplen : specify the number of bytes to capture (default 65536 bytes)
    
- -I file : load pcap from ‘file’
    
- -O file : write pcap format into ‘file’
    
- -W : format of payload output
    
- -W normal : standard output
    
- -W byline : line by line output
    
- -W none : single line output
    
- -X pattern : consider the pattern as hexadecimal
    
- -p : do not run in promiscuous mode
    
- -t : print time stamp
    
- -q : quite mode, print only header and payload
    

For the complete list of available options, look at the man page of ngrep.

### **NGREP EXAMPLES**

Open another terminal using the webshell and run the following commands.

Print all udp packets.

```
ngrep -q udp
```

Print packets that contain word yahoo. On a new terminal, type curl yahoo.com

```
[root@redbundi day5]# curl yahoo.com
```

```
[root@redbundi day5]# ngrep -w yahoo -q -x
interface: eth0 (192.168.125.0/255.255.255.0)
filter: ((ip || ip6) || (vlan && (ip || ip6)))
match: ((^yahoo\W)|(\Wyahoo$)|(\Wyahoo\W))

U 192.168.125.100:57718 -> 8.8.8.8:53 #245
  2c f3 01 00 00 01 00 00    00 00 00 00 05 79 61 68    ,............yah
  6f 6f 03 63 6f 6d 00 00    01 00 01                   oo.com..... 
```

Monitor the email traffic and display sender and recipients using regular expressions;

```
[root@redbundi admin]# ngrep -iq 'rcpt to|mail from' tcp port 25 
```

Identify the user agents which have been used to access our webserver.

On a new terminal, type curl 192.168.125.100

> Note that the webserver needs to be started and port 80 allowed via the firewall as shown below
> 
> ```
> systemctl start httpd
> firewall-cmd --zone=public --add-port=80/tcp --permanent
> firewall-cmd --reload
> ```

```
root@redbundi day5]# curl 192.168.125.100
root@redbundi day5]# ngrep -iq 'user-agent' tcp port 80
interface: eth0 (192.168.125.0/255.255.255.0)
filter: ( tcp port 80 ) and ((ip || ip6) || (vlan && (ip || ip6)))
match: user-agent

T 10.2.0.4:57583 -> 192.168.125.100:80 [AP] #21
  GET / HTTP/1.1..Host: 192.168.125.100..User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:95.0) Ge
  cko/20100101 Firefox/95.0..Accept: text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,imag
  e/webp,*/*;q=0.8..Accept-Language: en-US,en;q=0.5..Accept-Encoding: gzip, deflate..Connection: keep-aliv
  e..Upgrade-Insecure-Requests: 1..DNT: 1..Sec-GPC: 1....                                                 
```

Listen on specific interface.

```
[root@redbundi admin]# ngrep -d eth0 
```

Filter http requests that are not using GET or POST methods.

```
[root@redbundi admin]# ngrep -q -t '!(GET|POST)' dst host webserver and dst port 80
```

Capture MySQL traffic and store in a file called mysql.pcap.

```
[root@redbundi admin]# ngrep -q -t dst port 3306 -O /home/labs/mysql.pcap
```

You can connect to mysql database to simulate the traffic. Once done, stop the capture for the mysql.pcap file to be populated.

```
[root@redbundi admin]# mysql -u root -p 
Enter password: 
ERROR 1045 (28000): Access denied for user 'root'@'localhost' (using password: YES)  
```

```
[root@redbundi admin]# ls -lh /home/labs/
total 4.0K
-rw-r--r--  1 root root 24 Jan  4 02:18 mysql.pcap
```

## **AWK**

The basic function of **awk** is to search files for lines (or other units of text) that contain certain patterns. AWK is an excellent tool for processing these rows and columns, and is easy to use. awk is extremely powerful, but in this lab we will be looking only at the field separators, which is the most commonly used feature.

awk's basic syntax is as follows:

`awk options pattern {action}`

Let's take a look at the first two rows from the snort.alerts file to explain some awk usages.

```
cd /home/labs/day5
head -2 snort.alerts
02/21-13:10:27.138826 [**] [1:2010937:2] ET POLICY Suspicious inbound to mySQL port 3306 [**] [Classification: Potentially Bad Traffic] [Priority: 2] {TCP} 222.73.236.65:54907 -> 192.168.1.2:3306
02/21-13:10:28.198750 [**] [1:2010937:2] ET POLICY Suspicious inbound to mySQL port 3306 [**] [Classification: Potentially Bad Traffic] [Priority: 2] {TCP} 222.73.236.65:54927 -> 192.168.1.2:3306
```

By default, awk splits a row into a number of fields, using space as a field separator. Each field can be referenced through the $ character followed by the field number. For instance, in order to print the first field from every row, we can do as follows:

```
awk '{print $1}' snort.alerts | head -2
02/21-13:10:27.138826
02/21-13:10:28.198750
```

The above command also uses the useful head command, which allows displaying only a given number of the first line (the number of lines to be displayed is the parameter 2 in this case). While printing fields using awk, the print command and fields ($n) must be enclosed within '{…..}' .

awk also provides an option called -F to customize the field separator. For instance, let's use the colon : as a field separator and print the first field from our snort.alerts file.

```
awk -F: '{print $1}' snort.alerts | head -2 
02/21-13 
02/21-13
```

The following command will print 2 fields using the field separator is :

```
awk -F: '{print $1,$2}' snort.alerts | head -2 
02/21-13 10 
02/21-13 10
```

### **CHALLENGE QUIZ**

Try the following commands and understand the differences between each output.

```
awk -F: '{print $1$2}' snort.alerts | head -2
awk -F: '{print $1" hello "$2}' snort.alerts | head -2
awk -F: '{print $1,$2,$3,$4}' snort.alerts | head -2
```

Another example of using field separator.

```
awk 'BEGIN { FS = "[**]" } { print $3 }' snort.alerts | head -2
] [1:2010937:2] ET POLICY Suspicious inbound to mySQL port 3306 [ ] [1:2010937:2] ET POLICY Suspicious inbound to mySQL port 3306 [
```

Searching for specific pattern using '/pattern/'

```
awk '/Portsweep/' snort.alerts | head -2
02/24-09:31:06.559733 [**] [122:3:0] (portscan) TCP Portsweep [**] [Priority: 3] {PROTO:255} 203.81.166.6 -> 192.168.1.2 
02/24-09:34:34.180686 [**] [122:3:0] (portscan) TCP Portsweep [**] [Priority: 3] {PROTO:255} 203.81.166.6 -> 192.168.1.2
```

```
awk '/Portsweep/ {print $11,$13}' snort.alerts | head -2
203.81.166.6
192.168.1.2
203.81.166.6
192.168.1.2
```

That concludes our scenario on basic command for scripting analysis.