## **INTRODUCTION**

In this Scenario, we will be reviewing various command line tools and their uses in aiding T1 Analysts activities.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser based access is provided via the web service for GUI and ssh service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|analyst|192.168.125.50|silensec|password|

For VPN access steps, see the Rules section.

## **UTILITIES**

- **dig**
    
- **ping**
    
- **whois**
    
- **strings**
    
- **file**
    
- **curl**
    
- **wget**
    

These are among the common Linux command line utilities that can be used by T1 Analysts

## 1. **DIG**

### Introduction to `dig` command

The `dig` command in Linux is used to gather DNS information. It stands for Domain Information Groper, and it collects data about Domain Name Servers. It is used for verifying and troubleshooting DNS problems and to perform DNS lookups. Dig command replaces older tools such as **nslookup** and the **host**.

DiG is preinstalled in most Linux distributions.

```
silensec@analyst:~$ dig -h
Usage:  dig [@global-server] [domain] [q-type] [q-class] {q-opt}
            {global-d-opt} host [@local-server] {local-d-opt}
            [ host [@local-server] {local-d-opt} [...]]
Where:  domain    is in the Domain Name System
        q-class  is one of (in,hs,ch,...) [default: in]
        q-type   is one of (a,any,mx,ns,soa,hinfo,axfr,txt,...) [default:a]
                 (Use ixfr=version for type ixfr)
        q-opt    is one of:
                 -4                  (use IPv4 query transport only)
                 -6                  (use IPv6 query transport only)
                 -b address[#port]   (bind to source address/port)
                 -c class            (specify query class)
                 -f filename         (batch mode)
                 -k keyfile          (specify tsig key file)
                 -m                  (enable memory usage debugging)
                 -p port             (specify port number)
                 -q name             (specify query name)
                 -r                  (do not read ~/.digrc)
                 -t type             (specify query type)
                 -u                  (display times in usec instead of msec)The most important section is the ANSWER section:
The first column lists the name of the server that was queried

The second column is the Time to Live, a set timeframe after which the record is refreshed

The third column shows the class of query – in this case, “IN” stands for Internet

The fourth column displays the type of query – in this case, “A” stands for an A (address) record

 The final column displays the IP address associated with the domain name
                 -x dot-notation     (shortcut for reverse lookups)
                 -y [hmac:]name:key  (specify named base64 tsig key)
        d-opt    is of the form +keyword[=value], where keyword is:
                 +[no]aaflag         (Set AA flag in query (+[no]aaflag))
                 +[no]aaonly         (Set AA flag in query (+[no]aaflag))
                 +[no]additional     (Control display of additional section)
                 +[no]adflag         (Set AD flag in query (default on))
                 +[no]all            (Set or clear all display flags)
                 +[no]answer         (Control display of answer section)
                 +[no]authority      (Control display of authority section)
                 +[no]badcookie      (Retry BADCOOKIE responses)
                 +[no]besteffort     (Try to parse even illegal messages)
                 +bufsize=###        (Set EDNS0 Max UDP packet size)
                 +[no]cdflag         (Set checking disabled flag in query)
                 +[no]class          (Control display of class in records)
                 +[no]cmd            (Control display of command line -
                                      global option)
                 +[no]comments       (Control display of packet header
                                      and section name comments)
                 +[no]cookie         (Add a COOKIE option to the request)
                 +[no]crypto         (Control display of cryptographic
                                      fields in records)
                 +[no]defname        (Use search list (+[no]search))
                 +[no]dnssec         (Request DNSSEC records)
                 +domain=###         (Set default domainname)
                 +[no]dscp[=###]     (Set the DSCP value to ### [0..63])
                 +[no]edns[=###]     (Set EDNS version) [0]
                 +ednsflags=###      (Set EDNS flag bits)
                 +[no]ednsnegotiation (Set EDNS version negotiation)
                 +ednsopt=###[:value] (Send specified EDNS option)
                 +noednsopt          (Clear list of +ednsopt options)
                 +[no]expandaaaa     (Expand AAAA records)
                 +[no]expire         (Request time to expire)
                 +[no]fail           (Don't try next server on SERVFAIL)
                 +[no]header-only    (Send query without a question section)
                 +[no]identify       (ID responders in short answers)
                 +[no]idnin          (Parse IDN names [default=on on tty])
                 +[no]idnout         (Convert IDN response [default=on on tty])
                 +[no]ignore         (Don't revert to TCP for TC responses.)
                 +[no]keepalive      (Request EDIntroduction to ping commandNS TCP keepalive)
                 +[no]keepopen       (Keep the TCP socket open between queries)
                 +[no]mapped         (Allow mapped IPv4 over IPv6)
                 +[no]multiline      (Print records in an expanded format)
                 +ndots=###          (Set search NDOTS value)
                 +[no]nsid           (Request Name Server ID)
                 +[no]nssearch       (Search all authoritative nameservers)
                 +[no]onesoa         (AXFR prints only one soa record)
                 +[no]opcode=###     (Set the opcode of the request)
                 +padding=###        (Set padding block size [0])
                 +[no]qr             (Print question before sending)
                 +[no]question       (Control display of question section)
                 +[no]raflag         (Set RA flag in query (+[no]raflag))
                 +[no]rdflag         (Recursive mode (+[no]recurse))
                 +[no]recurse        (Recursive mode (+[no]rdflag))
                 +retry=###          (Set number of UDP retries) [2]
                 +[no]rrcomments     (Control display of per-record comments)
                 +[no]search         (Set whether to use searchlist)
                 +[no]short          (Display nothing except short
                                      form of answers - global option)
                 +[no]showsearch     (Search with intermediate results)
                 +[no]split=##       (Split hex/base64 fields into chunks)
                 +[no]stats          (Control display of statistics)
                 +subnet=addr        (Set edns-client-subnet option)
                 +[no]tcflag         (Set TC flag in query (+[no]tcflag))
                 +[no]tcp            (TCP mode (+[no]vc))
                 +timeo                 +[no]tcp            (TCP mode (+[no]vc))

                 +timeout=###        (Set query timeout) [5]

                 +[no]trace          (Trace delegation down from root [+dnssec])

                 +tries=###          (Set number of UDP attempts) [3]

                 +[no]ttlid          (Control display of ttls in records)

                 +[no]ttlunits       (Display TTLs in human-readable units)

                 +[no]unexpected     (Print replies from unexpected sources

                                      default=off)

                 +[no]unknownformat  (Print RDATA in RFC 3597 "unknown" format)

                 +[no]vc             (TCP mode (+[no]tcp))￼


                 +[no]yaml           (PrThe most important section is the ANSWER section:

The first column lists the name of the server that was queried
The second column is the Time to Live, a set timeframe after which the record is refreshed
The third column shows the class of query – in this case, “IN” stands for Internet
The fourth column displays the type of query – in this case, “A” stands for an A (address) record
 The final column displays the IP address associated with the domain nameesent the results as YAML)

                 +[no]zflag          (Set Z flag in query)

        global d-opts and servers (before host name) affect all queries.

        local d-opts and servers (after host name) affect only that lookup.

        -h                           (print help and exit)

        -v                           (print version and exitut=###        (Set query timeout) [5]
                 +[no]trace          (Trace delegation down from root [+dnssec])
                 +tries=###          (Set number of UDP attempts) [3]
                 +[no]ttlid          (Control display of ttls in records)
                 +[no]ttlunits       (Display TTLs in human-readable units)
                 +[no]unexpected     (Print replies from unexpected sources
                                      default=off)
                 +[no]unknownformat  (Print RDATA in RFC 3597 "unknown" format)
                 +[no]vc             (TCP mode (+[no]tcp))
                 +[no]yaml           (Present the results as YAML)
                 +[no]zflag          (Set Z flag in query)
        global d-opts and servers (before host name) affect all queries.
        local d-opts and servers (after host name) affect only that lookup.
        -h                           (print help and exit)
        -v                           (print version and exit
```

### (i) Dig Syntax

dig can be used as follows

```
silensec@analyst:~$ dig [server] [name] [type]
```

`[server]` – The hostname or IP address the query is directed to  
  
`[name]` – The DNS (Domain Name Server) of the server to query  
  
`[type]` – The type of DNS record to retrieve. By default, `dig` uses the A record type

**Common DNS record types:**

- A – Address record which directly maps a hostname to an IP address
    
- MX – Mail Exchange, which maps message transfer agents for the domain
    
- SIG – Signature record which is used in encryption protocols
    

## **USING DiG**

### DNS Lookup

```
silensec@analyst:~$ dig cyberranges.com
```

This command causes dig to look up the “A” record for the domain name “cyberranges.com”.

A record refers to IPV4 IP.   
  
Similarly, if record type is set as “AAAA”, this would return IPV6 IP.  

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/4d05d043_silensec-analyst-.png)

The most important section is the **ANSWER** section:

- The first column lists the name of the server that was queried
    
- The second column is the **Time to Live**, a set timeframe after which the record is refreshed
    
- The third column shows the class of query – in this case, “IN” stands for Internet
    
- The fourth column displays the type of query – in this case, “A” stands for an A (address) record
    
-  The final column displays the IP address associated with the domain name
    

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/98bddb1d_Asection.png)

Other lines can be translated as follows:

The **first line** displays the version of the `dig` command.

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/24ee11de_header.png)

The **HEADER** section shows the information it received from the server. Flags refer to the answer format.

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/c44d0b0e_header2.png)

The **OPT PSEUDOSECTION** displays advanced data:

- EDNS – Extension system for DNS, if used
    
- Flags – blank because no flags were specified
    
- UDP – UDP packet size
    

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/249bfc6f_opt.png)

The **QUESTION** section displays the query data that was sent:

- First column is the domain name queried
    
- Second column is the type (IN = Internet) of query
    
- Third column specifies the record (A = Address), unless otherwise specified
    

The **STATISTICS** section shows metadata about the query:

- Query time – The amount of time it took for a response
    
- SERVER – The IP address and port of the responding DNS server. You may notice a loopback address in this line – this refers to a local setting that translates DNS addresses
    
- WHEN – Timestamp when the command was run
    
- MSG SIZE rcvd – The size of the reply from the DNS server
    

### To query domain “A” record with **+short**

```
silensec@analyst:~$ dig cyberranges.com +short
```

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/d8327e2a_short.png)

By default, dig is verbose and by using “+short” option we can reduce output to the bare minimum.

### To remove comment lines

```
silensec@analyst:~$ dig cyberranges.com +nocomments|
```

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/429fc9c1_nocomments.png)

This command makes a request and excludes the comment lines

### To query all DNS record types

```
silensec@analyst:~$ dig google.com ANY
```

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/e79eed94_google.png)

We use “ANY” option to query all the available DNS record types associated with a domain. It will include all the available record types in the output.

### Use to T1 Analysts

- For reverse DNS lookup
    
- For lookup for any record
    
- Lookup for an SOA record
    
- Lookup for an ns record
    
- Lookup for an MX record
    
- Lookup for a txt record
    

## **2. PING COMMAND**

### Introduction to `ping` command

ping (**P**acket **In**ternet **G**roper) is a command-line utility in Linux to check the network connectivity between host and host/server. It also helps to test, diagnose, and troubleshoot network connectivity issues. With the ping command, you can know if a server is up and running. The ping sends ICMP (Internet Control Message Protocol) ECHO_REQUEST messages to the specified host and waits for the reply. If the host is available, it sends an ICMP echo reply message (ECHO_RESPONSE). If ping does not receive any reply packets, it will exit with code 1.

### Syntax to use ping command

The syntax for the `ping` command is:

```
silensec@analyst:~$ ping [option] destination
```

Some options available in the `ping` command are given below.

```
silensec@analyst:~$ ping -h

Usage
  ping [options] <destination>

Options:
  <destination>      dns name or ip address
  -a                 use audible ping
  -A                 use adaptive ping
  -B                 sticky source address
  -c <count>         stop after <count> replies
  -D                 print timestamps
  -d                 use SO_DEBUG socket option
  -f                 flood ping
  -h                 print help and exit
  -I <interface>     either interface name or address
  -i <interval>      seconds between sending each packet
  -L                 suppress loopback of multicast packets
  -l <preload>       send <preload> number of packages while waiting replies
  -m <mark>          tag the packets going out
  -M <pmtud opt>     define mtu discovery, can be one of <do|dont|want>
  -n                 no dns name resolution
  -O                 report silensec@analyst:~$outstanding replies
  -p <pattern>       contents of padding byte
  -q                 quiet output
  -Q <tclass>        use quality of service <tclass> bits
  -s <size>          use <size> as number of data bytes to be sent
  -S <size>          use <size> as SO_SNDBUF socket option value
  -t <ttl>           define time to live
  -U                 print user-to-user latency
  -v                 verbose output
  -V                 print version and exit
  -w <deadline>      reply wait <deadline> in seconds
  -W <timeout>       time to wait for response

IPv4 options:
  -4                 use IPv4
  -b                 allow pinging broadcast
  -R                 record route
  -T <timestamp>     define timestamp, can be one of <tsonly|tsandaddr|tsprespec>

IPv6 options:
  -6                 use IPv6
  -F <flowlabel>     define flow label, default is random
  -N <nodeinfo opt>  use icmp6 node info query, try <help> as argument

For more details see ping(8).
```

### Different examples to use ping command in Linux

### Ping command to check the network connectivity of target host

You can run the `ping` command without any option to check if the server of the target host is up and running. For example, to test our website, you can use the website name or IP address.

```
$ ping cyberranges.com
```

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/c3ade3d3_ping.png)

You need to press **Ctrl+C** to stop the ping, otherwise it will keep sending the packets infinitely.

### Specify the number of pings to be performed with ping command

When you specify the count T, the ping command stops sending the packets after N replies. You do not have to stop the ping with Ctrl+C.

```
$ ping count T destination
```

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/dc38c466_count.png)

### Check localhost network with ping command

You can ping localhost to check if you have a network connection.

```
silensec@analyst:~$ ping localhost
```

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/78c7a71f_localhost.png)

### Set interval seconds between sending each packet with ping command

The `-i` option set interval time in seconds to wait before sending each packet. The default is to wait for one second between each packet, or not to wait in flood mode.

```
$ ping -i T destination
```

![](https://cdn.cyberranges.com/public/user/6278bcbb574e500007cc0ffb/536e20c6_intervals.png)

### Use to T1 Analysts  
  

- checking website availability
    
- basic network troubleshooting
    

## **3. WHOIS COMMAND**

### The WHOIS System

The WHOIS system is a listing of records that contains details about both the ownership of domains and the owners. The Internet Corporation for Assigned Names and Numbers (ICANN) regulates domain name registration and ownership, but the list of records is held by many companies, known as registries.

Anyone can query the list of records. When you do, one of the registries will handle your request and send you details from the appropriate WHOIS record.

Before we go any further, it’s important that you’re familiar with the following terms:

- **Registry:** A company that manages a list containing a set of domain names (there are many of these).
    
- **Registrant:** The legal owner of the domain; it’s registered to this person.
    
- **Registrar:** A registrant uses a registrar to make his or her registration.
    

A WHOIS record contains all the contact information associated with the person, company, or other entity that registered the domain name. Some registrations contain more information than others, and some registries return differing amounts of information.

A typical WHOIS record will contain the following information:

- **The name and contact information of the registrant:** The owner of the domain.
    
- **The name and contact information of the registrar:** The organization that registered the domain name.
    
- **The registration dates.**
    
- **When the information was last updated.**
    
- **The expiration dates.**
    

###   
  
What is the WHOIS command

WHOIS as a package provides a command line client for the WHOIS (RFC 3912) protocol, which queries online servers for information such as contact details for domains and IP address assignments. It can intelligently select the appropriate WHOIS server for most queries.

### Downloading and installing the WHOIS command on Linux

While in most Linux distributions the WHOIS command will be installed by default, someone will have to install it manually

For Debian based Distributions, one can install WHOIS by running the following command and hitting enter

```
silensec@analyst:~$ sudo apt install whois 
```

  
  
For Red Hat and CentOS based Distributions, one can install WHOIS through the following command.  
  

```
silensec@analyst:~$ sudo yum install whois -y
```

Some options available in the `whois` command are given below.

```
silensec@analyst:~$ whois -h
whois: option requires an argument -- 'h'
Usage: whois [OPTION]... OBJECT...

-h HOST, --host HOST   connect to server HOST
-p PORT, --port PORT   connect to PORT
-I                     query whois.iana.org and follow its referral
-H                     hide legal disclaimers
      --verbose        explain what is being done
      --help           display this help and exit
      --version        output version information and exit

These flags are supported by whois.ripe.net and some RIPE-like servers:
-l                     find the one level less specific match
-L                     find all levels less specific matches
-m                     find all one level more specific matches
-M                     find all levels of more specific matches
-c                     find the smallest match containing a mnt-irt attribute
-x                     exact match
-b                     return brief IP address ranges with abuse contact
-B                     turn off object filtering (show email addresses)
-G                     turn off grouping of associated objects
-d                     return DNS reverse delegation objects too
-i ATTR[,ATTR]...      do an inverse look-up for specified ATTRibutes
-T TYPE[,TYPE]...      only look for objects of TYPE
-K                     only primary keys are returned
-r                     turn off recursive look-ups for contact information
-R                     force to show local copy of the domain object even
                       if it contains referral
-a                     also search all the mirrored databases
-s SOURCE[,SOURCE]...  search the database mirrored from SOURCE
-g SOURCE:FIRST-LAST   find updates from SOURCE from serial FIRST to LAST
-t TYPE                request template for object of TYPE
-v TYPE                request verbose template for object of TYPE
-q [version|sources|types]  query specified server info
```

### Different Examples of WHOIS on Linux

Querying website or IP WHOIS info

```
silensec@analyst:~$ whois cyberranges.com
   Domain Name: CYBERRANGES.COM
   Registry Domain ID: 2131799772_DOMAIN_COM-VRSN
   Registrar WHOIS Server: whois.godaddy.com
   Registrar URL: http://www.godaddy.com
   Updated Date: 2022-02-25T21:39:08Z
   Creation Date: 2017-06-07T19:59:22Z
   Registry Expiry Date: 2023-06-07T19:59:22Z
   Registrar: GoDaddy.com, LLC
   Registrar IANA ID: 146
   Registrar Abuse Contact Email: abuse@godaddy.com
   Registrar Abuse Contact Phone: 480-624-2505
   Domain Status: clientDeleteProhibited https://icann.org/epp#clientDeleteProhibited
   Domain Status: clientRenewProhibited https://icann.org/epp#clientRenewProhibited
   Domain Status: clientTransferProhibited https://icann.org/epp#clientTransferProhibited
   Domain Status: clientUpdateProhibited https://icann.org/epp#clientUpdateProhibited
   Name Server: NS15.DOMAINCONTROL.COM
   Name Server: NS16.DOMAINCONTROL.COM
   DNSSEC: unsigned
   URL of the ICANN Whois Inaccuracy Complaint Form: https://www.icann.org/wicf/
>>> Last update of whois database: 2022-05-11T06:43:52Z <<<

For more information on Whois status codes, please visit https://icann.org/epp

NOTICE: The expiration date displayed in this record is the date the
registrar's sponsorship of the domain name registration in the registry is
currently set to expire. This date does not necessarily reflect the expiration
date of the domain name registrant's agreement with the sponsoring
registrar.  Users may consult the sponsoring registrar's Whois database to
view the registrar's reported date of expiration for this registration.

TERMS OF USE: You are not authorized to access or query our Whois
database through the use of electronic processes that are high-volume and
automated except as reasonably necessary to register domain names or
modify existing registrations; the Data in VeriSign Global Registry
Services' ("VeriSign") Whois database is provided by VeriSign for
information purposes only, and to assist persons in obtaining information
about or related to a domain name registration record. VeriSign does not
guarantee its accuracy. By submitting a Whois query, you agree to abide
by the following terms of use: You agree that you may use this Data only
for lawful purposes and that under no circumstances will you use this Data
to: (1) allow, enable, or otherwise support the transmission of mass
unsolicited, commercial advertising or solicitations via e-mail, telephone,
or facsimile; or (2) enable high volume, automated, electronic processes
that apply to VeriSign (or its computer systems). The compilation,
repackaging, dissemination or other use of this Data is expressly
prohibited without the prior written consent of VeriSign. You agree not to
use electronic processes that are automated and high-volume to access or
query the Whois database except as reasonably necessary to register
domain names or modify existing registrations. VeriSign reserves the right
to restrict your access to the Whois database in its sole discretion to ensure
operational stability.  VeriSign may restrict or terminate your access to the
Whois database for failure to abide by these terms of use. VeriSign
reserves the right to modify these terms at any time.

The Registry database contains ONLY .COM, .NET, .EDU domains and
Registrars.
Domain Name: cyberranges.com
Registry Domain ID: 2131799772_DOMAIN_COM-VRSN
Registrar WHOIS Server: whois.godaddy.com
Registrar URL: https://www.godaddy.com
Updated Date: 2021-06-07T09:22:59Z
Creation Date: 2017-06-07T14:59:22Z
Registrar Registration Expiration Date: 2023-06-07T14:59:22Z
Registrar: GoDaddy.com, LLC
Registrar IANA ID: 146
Registrar Abuse Contact Email: abuse@godaddy.com
Registrar Abuse Contact Phone: +1.4806242505
Domain Status: clientTransferProhibited https://icann.org/epp#clientTransferProhibited
Domain Status: clientUpdateProhibited https://icann.org/epp#clientUpdateProhibited
Domain Status: clientRenewProhibited https://icann.org/epp#clientRenewProhibited
Domain Status: clientDeleteProhibited https://icann.org/epp#clientDeleteProhibited
Registrant Organization: Silensec
Registrant State/Province: 
Registrant Country: CY
Registrant Email: Select Contact Domain Holder link at https://www.godaddy.com/whois/results.aspx?domain=cyberranges.com
Tech Email: Select Contact Domain Holder link at https://www.godaddy.com/whois/results.aspx?domain=cyberranges.com
Admin Email: Select Contact Domain Holder link at https://www.godaddy.com/whois/results.aspx?domain=cyberranges.com
Name Server: NS15.DOMAINCONTROL.COM
Name Server: NS16.DOMAINCONTROL.COM
DNSSEC: unsigned
URL of the ICANN WHOIS Data Problem Reporting System: http://wdprs.internic.net/
>>> Last update of WHOIS database: 2022-05-11T06:44:10Z <<<
For more information on Whois status codes, please visit https://icann.org/epp

TERMS OF USE: The data contained in this registrar's Whois database, while believed by the
registrar to be reliable, is provided "as is" with no guarantee or warranties regarding its
accuracy. This information is provided for the sole purpose of assisting you in obtaining
information about domain name registration records. Any use of this data for any other purpose
is expressly forbidden without the prior written permission of this registrar. By submitting
an inquiry, you agree to these terms and limitations of warranty. In particular, you agree not
to use this data to allow, enable, or otherwise support the dissemination or collection of this
data, in part or in its entirety, for any purpose, such as transmission by e-mail, telephone,
postal mail, facsimile or other means of mass unsolicited, commercial advertising or solicitations
of any kind, including spam. You further agree not to use this data to enable high volume, automated
or robotic electronic processes designed to collect or compile this data for any purpose, including
mining this data for your own personal or commercial purposes. Failure to comply with these terms
may result in termination of access to the Whois database. These terms may be subject to modification
at any time without notice.
```

The output shows that the domain was registered through a company called GoDaddy (the registrar) on 2017-06-07. The domain expires on 2023-06-07 and was last updated on 2022-02-25. There is also contact information for the administrative and technical staff, which are the same.

The registrars usually contain information not only about the domains registered with the registrar itself but with other registrars as well. But sometimes this is not the case and we must ask a different registrar for additional information if some information isn’t available. In such cases we would have to ask different WHOIS servers for additional information. To do that we would need to use the -h option to specify which WHOIS server to ask for information about the domain.

The WHOIS usually returns the following attributes about a domain:

- **inetnum:** the IP range the address falls under.
    
- **route:** The address prefix to be routed.
    
- **descr:** A short description related to the domain, including the organization responsible for the route object.
    
- **origin:** The AS number used to route the address prefix. The AS number must be registered in the APNIC WHOIS database before it can be referenced in the route object.
    
- **mnt-by:** Lists a registered mntner used to authorize and authenticate changes to this object. A mntner object is a database object used to authorize updates to the APNIC database. If the database is protected by the mntner user, then only he or she can change the details.
    
- **changed:** The email address of who last updated the database object and the date it occurred. This address shouldn’t be used as a contact address.
    
- **source:** The database where the object is registered.
    

Optional attributes are:

- **country:** Two letter code of the country where the admin-c is located.
    
- **holes:** Lists address prefixes that are not reachable through the route.
    
- **member of:** Identifies a route-set object of which you with this route are a member.
    
- **inject:** Specifies which routers perform the aggregation and when the routers should perform the aggregation.
    
- **aggr-mtd:** Specifies how the route aggregate is generated.
    
- **aggr-bndry:** TA set of AS which form the aggregation boundary.
    
- **export-comps:** The RPSL filter that matches the more specific routes that need to be exported outside the aggregation boundary.
    
- **components:** The component routes used to form the aggregate.
    
- **remarks:** General remarks related to the role object.
    
- **notify:** The email address to which notifications of changes to this object should be sent.
    
- **mnt-lower:** If the mnt-routes attribute is included, the registered mntnet object specified in the mnt-lower attribute is used to control the creation of more specific route objects.
    
- **mnt-routes:** The identifier of a registered mntner object used to control the creation of route objects more specific than this route object.
    

We can search the WHOIS database by the use of primary keys, lookup key and inverse keys:

- Primary Key: distinguishes an object from all other objects in the database. Primary keys are: **route**, **origin**.
    
- Lookup Key: Attribute can be queried in the database to return the object. Lookup key is: **route**.
    
- Inverse Key: Attribute can be used when performing an inverse query using the -i flag. Inverse keys are: **origin**, **member-of**, **notify**, **mnt-lower**, **mnt-routes**, **mnt-by**. This allows us to search for results using various attributes, and not just IP address.
    

### Usage by T1 analysts

- It is used by Network Administrators in order to identify and fix DNS or domain-related issues.
    
- It is used to check the availability of domain names.
    
- It is used to identify trademark infringement.
    
- It could even be used to track down the registrants of the Fraud domain.
    

## **4. STRINGS COMMAND**

`strings` is a linux command utility that comes preinstalled in most modern linux distributions.

`strings` print the sequences of printable characters in files

however if not installed one can install it through

```
silensec@analyst:~$ sudo apt update && sudo apt install binutils
```

once installed you can confirm installation through

`strings -h`

```
silensec@analyst:~$ strings -h
Usage: strings [option(s)] [file(s)]
 Display printable strings in [file(s)] (stdin by default)
 The options are:
  -a - --all                Scan the entire file, not just the data section [default]
  -d --data                 Only scan the data sections in the file
  -f --print-file-name      Print the name of the file before each string
  -n --bytes=[number]       Locate & print any NUL-terminated sequence of at
  -<number>                   least [number] characters (default 4).
  -t --radix={o,d,x}        Print the location of the string in base 8, 10 or 16
  -w --include-all-whitespace Include all whitespace as valid string characters
  -o                        An alias for --radix=o
  -T --target=<BFDNAME>     Specify the binary file format
  -e --encoding={s,S,b,l,B,L} Select character size and endianness:
                            s = 7-bit, S = 8-bit, {b,l} = 16-bit, {B,L} = 32-bit
  -s --output-separator=<string> String used to separate strings in output.
  @<file>                   Read options from <file>
  -h --help                 Display this information
  -v -V --version           Print the program's version number
strings: supported targets: elf64-x86-64 elf32-i386 elf32-iamcu elf32-x86-64 pei-i386 pei-x86-64 elf64-l1om elf64-k1om elf64-little elf64-big elf32-little elf32-big pe-x86-64 pe-bigobj-x86-64 pe-i386 srec symbo
lsrec verilog tekhex binary ihex plugin
Report bugs to <http://www.sourceware.org/bugzilla/>
```

### Using the strings Command

We provide the name of the file we wish `strings` to search through on the command line.

Here, we going to use strings on a binary file—an executable file—called “free_real_estate” We type `strings`, a space, “free_real_estate” and then press Enter.

`strings free_real_estate`

```
silensec@analyst:~/Lab$ strings free_real_estate 
/lib64/ld-linux-x86-64.so.2
mgUa
libc.so.6
exit
__isoc99_scanf
puts
__stack_chk_fail
stdin
printf
fgets
getchar
strcspn
stdout
malloc
getline
__cxa_finalize
setbuf
__libc_start_main
free
GLIBC_2.7
GLIBC_2.4
GLIBC_2.2.5
_ITM_deregisterTMCloneTable
__gmon_start__
_ITM_registerTMCloneTable
u+UH
<yu9H
<yu9H
[]A\A]A^A_
Failed to allocate memory for the property
Enter the house number: 
What is the length of the street name: 
Failed to allocate memory for the street name
Enter the street name: 
What is the price of the property?: 
Would you like to add a comment for this property? [y/n]: 
What is the length of the comment?: 
Failed to allocate memory for the comment
Enter the comment: 
Would you like to change the house number? [y/n]: 
Enter the new house number: 
Would you like to change the street? [y/n]: 
Enter the new street name length: 
Enter the new street name: 
Would you like to change the price of the property? [y/n]: 
What is the new price of the property?: 
Would you like to change the comment? [y/n]: 
Enter the new comment length: 
Failed to allocate memroy for the comment
Enter the new comment: 
Would you like to add a comment? [y/n]: 
Your property info:
House number: %d
Street name: %s
Price: $%0.2f
No comment for the property.


<snipped for readability>
```

### Setting the Minimum String Length

By default, strings will search for strings that are four characters or longer. To set a longer or shorter minimum length, use the `-n` (minimum length) option.

Note that the shorter the minimum length, the higher the chances you will see more junk.

Some binary values have the same numerical value as the value that represents a printable character. If two of those numerical values happen to be side by side in the file and you specify a minimum length of two, those bytes will be reported as though they were a string.

To query `strings` to use five as the minimum length, use the following command.

```
silensec@analyst:~/Lab$ strings -n 5 free_real_estate 
/lib64/ld-linux-x86-64.so.2
libc.so.6
__isoc99_scanf
__stack_chk_fail
stdin
printf
fgets
getchar
strcspn
stdout
malloc
getline
__cxa_finalize
setbuf
__libc_start_main
GLIBC_2.7
GLIBC_2.4
GLIBC_2.2.5
_ITM_deregisterTMCloneTable
__gmon_start__
_ITM_registerTMCloneTable
<yu9H
<yu9H
[]A\A]A^A_
Failed to allocate memory for the property
Enter the house number: 
What is the length of the street name: 
Failed to allocate memory for the street name
Enter the street name: 
What is the price of the property?: 
Would you like to add a comment for this property? [y/n]: 
What is the length of the comment?: 
Failed to allocate memory for the comment
Enter the comment: 
Would you like to change the house number? [y/n]: 
Enter the new house number: 
Would you like to change the street? [y/n]: 
Enter the new street name length: 
Enter the new street name: 
Would you like to change the price of the property? [y/n]: 
What is the new price of the property?: 
Would you like to change the comment? [y/n]: 
Enter the new comment length: 
Failed to allocate memroy for the comment
Enter the new comment: 
Would you like to add a comment? [y/n]: 
Your property info:
House number: %d
Street name: %s
Price: $%0.2f
No comment for the property.
Comment: %s
What is the length of your new name?: 
Failed to allocate memory
Enter your new name: 
[1] Show property
[2] Add property
[3] Remove property
[4] Edit property
[5] Change name
[6] Exit
```

### Searching in Specific Areas in the File

Compiled programs have different areas within themselves that are used to store text. By default, `strings` searches the entire file looking for text. This is just as though you had used the `-a` (all) option. To have strings search only in initialized, loaded data sections in the file, use the `-d` (data) option.

```
silensec@analyst:~$ strings -d free_real_estate | less
/lib64/ld-linux-x86-64.so.2
mgUa
libc.so.6
exit
__isoc99_scanf
puts
__stack_chk_fail
stdin
printf
fgets
getchar
strcspn
stdout
malloc
getline
__cxa_finalize
setbuf
__libc_start_main
free
GLIBC_2.7
GLIBC_2.4
GLIBC_2.2.5
_ITM_deregisterTMCloneTable
```

### Printing the String Offset

We can have `strings` print the offset from the start of the file at which each string is located. To do this, use the `-o` (offset) option.

```
silensec@analyst:~$ strings -o free_real_estate | less
1430 /lib64/ld-linux-x86-64.so.2
   1713 mgUa
   2661 libc.so.6
   2673 exit
   2700 __isoc99_scanf
   2717 putsUntitled Question 1652336962740
   2724 __stack_chk_fail
   2745 stdin
   2753 printf
   2762 fgets
   2770 getchar
   3000 strcspn
   3010 stdout
   3017 malloc
   3026 getline
   3036 __cxa_finalize
   3055 setbuf
   3064 __libc_start_main
   3106 free
   3113 GLIBC_2.7
   3125 GLIBC_2.4
   3137 GLIBC_2.2.5
   3153 _ITM_deregisterTMCloneTable
```

To have the offset displayed in a different numerical base, such as decimal or hexadecimal, use the `-t` (radix) option. The radix option must be followed by `d` (decimal), `x` (hexadecimal), or `o` (Octal). Using `-t o` is the same as using `-o`.

```
silensec@analyst:-$ strings -t d free_real_estate | less

    792 /lib64/ld-linux-x86-64.so.2
    971 mgUa
   1457 libc.so.6
   1467 exit
   1472 __isoc99_scanf
   1487 puts
   1492 __stack_chk_fail
   1509 stdin
   1515 printf
   1522 fgets
   1528 getchar
   1536 strcspn
   1544 stdout
   1551 malloc
   1558 getline
   1566 __cxa_finalize
   1581 setbuf
   1588 __libc_start_main
   1606 free
   1611 GLIBC_2.7
   1621 GLIBC_2.4
   1631 GLIBC_2.2.5
   1643 _ITM_deregisterTMCloneTable
```

The offsets are now printed in decimal.

```
silensec@analyst:-$ strings -t x free_real_estate | less
318 /lib64/ld-linux-x86-64.so.2
    3cb mgUa
    5b1 libc.so.6
    5bb exit
    5c0 __isoc99_scanf
    5cf puts
    5d4 __stack_chk_fail
    5e5 stdin
    5eb printf
    5f2 fgets
    5f8 getchar
    600 strcspn
    608 stdout
    60f malloc
    616 getline
    61e __cxa_finalize
    62d setbuf
    634 __libc_start_main
    646 free
    64b GLIBC_2.7
    655 GLIBC_2.4
    65f GLIBC_2.2.5
    66b _ITM_deregisterTMCloneTable
```

### Usage by T1 Analsyts

- strings can be used for static binary analysis
    
- using strings one can be able to identify some IOCs e,g btc addresses, payloads etc
    

## **5. FILE COMMAND**

The Linux `file` command displays the type of a file. It’s helpful when you have to find out the type of file you’ve never seen before or the file does not have a file extension.

### Linux File Command Syntax

```
silensec@analyst:~$ file -h
Usage: file [-bcCdEhikLlNnprsSvzZ0] [--apple] [--extension] [--mime-encoding]
            [--mime-type] [-e <testname>] [-F <separator>]  [-f <namefile>]
            [-m <magicfiles>] [-P <parameter=value>] <file> ...
       file -C [-m <magicfiles>]
       file [--help]
```

The syntax for the Linux `file` command is as follows:

```
file [OPTION] [FILE]
```

It can take one or more file names as its arguments.

### How to Use the file Command to Find the File Type

The `file` command classifies files based on a series of tests and determines the file type based on the first successful test.

In its simplest form when used without any option, the `file` command will display the file name along with the file type:

```
silensec@analyst:~$ file /etc/passwd
/etc/passwd: ASCII text
```

To show just the file type use the `-b` (`--brief`) option:

```
silensec@analyst:~$ file -b /etc/passwd
ASCII text
```

As you can see from the output above the `/etc/passwd` file is a text file.

### How to Find the File Type of Multiple Files

You can pass more than one files to the `file` command:

```
silensec@analyst:~$ file /bin/bash ~/Lab/free_real_estate
/bin/bash:                           ELF 64-bit LSB shared object, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, BuildID[sha1]=2a9f157890930ced4c3ad0e74fc1b1b84aad71e6, for GNU/Linux 3.2.0, stripped
/home/silensec/Lab/free_real_estate: ELF 64-bit LSB shared object, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, BuildID[sha1]=caa5596d6200d59362a4ce580212777dad2f715f, for GNU/Linux 3.2.0, not stripped
```

The command will print the type of each file on a separate file:

It also accepts wildcard characters. For example, to find the type of each `.log` files in the `/var/log` you would run:

```
silensec@analyst:/var/log$ file *.log
alternatives.log:      ASCII text, with very long lines
auth.log:              regular file, no read permission
cloud-init-output.log: ASCII text
cloud-init.log:        ASCII text, with very long lines
dpkg.log:              ASCII text
heat-provision.log:    regular file, no read permission
kern.log:              regular file, no read permission
part-handler.log:      CSV text
```

### How to View the Mime Type of a File

Use the `-i` (`--mime`) option to determine the mime type of a file:

```
silensec@analyst:~$ file -i /var/www/index.html
/var/www/index.html: text/html; charset=us-ascii
```

## **6.CURL COMMAND**

`curl` is a command-line utility for transferring data from or to a server designed to work without user interaction. With `curl`, you can download or upload data using one of the supported protocols including HTTP, HTTPS, SCP , SFTP , and FTP . `curl` provides a number of options allowing you to resume transfers, limit the bandwidth, proxy support, user authentication, etc.

### Curl command syntax

The syntax for the `curl` command is as follows:

```
silensec@analyst:~$ curl [options] [URL...]
```

In its simplest form, when invoked without any option, `curl` displays the specified resource to the standard output.

For example, to retrieve the `cyberranges.com` homepage you would run:

```
silensec@analyst:~$ curl cyberranges.com
```

The command will print the source code of `cyberranges.com` homepage in your terminal window.

If no protocol is specified, `curl` tries to guess the protocol you want to use, and it will default to `HTTP`.

### Save the Output to a File

To save the result of the `curl` command, use either the `-o` or `-O` option.

Lowercase `-o` saves the file with a predefined filename, which in the example below is `vue-v2.6.10.js`:

```
silensec@analyst:~$ curl -o vue-v2.6.10.js https://cdn.jsdelivr.net/npm/vue/dist/vue.js
```

Uppercase `-O` saves the file with its original filename:

```
silensec@analyst:~$ curl -O https://cdn.jsdelivr.net/npm/vue/dist/vue.js
```

### Download Multiple files

To download multiple files at once, use multiple `-O` options, followed by the URL to the file you want to download.

In the following example we are downloading the Arch Linux and Debian iso files:

```
silensec@analyst:~$ curl -O http://mirrors.edge.kernel.org/archlinux/iso/2018.06.01/archlinux-2018.06.01-x86_64.iso  \     -O https://cdimage.debian.org/debian-cd/current/amd64/iso-cd/debian-9.4.0-amd64-netinst.iso
```

### Resume a Download

You can resume a download by using the `-C -` option. This is useful if your connection drops during the download of a large file, and instead of starting the download from scratch, you can continue the previous one.

For example, if you are downloading the Ubuntu 18.04 iso file using the following command:

```
silensec@analyst:~$ curl -O http://releases.ubuntu.com/18.04/ubuntu-18.04-live-server-amd64.iso
```

and suddenly your connection drops you can resume the download with:

```
silensec@analyst:~$ curl -C - -O http://releases.ubuntu.com/18.04/ubuntu-18.04-live-server-amd64.iso
```

### Get the HTTP Headers of a URL

HTTP headers are colon-separated key-value pairs containing information such as user agent, content type, and encoding. Headers are passed between the client and the server with the request or the response.

Use the `-I` option to fetch only the HTTP headers of the specified resource:

```
silensec@analyst:~$ curl -I --http2 https://www.ubuntu.com/
```

### Follow Redirects

By default, `curl` doesn’t follow the HTTP Location headers.

If you try to retrieve the non-www version of `google.com`, you will notice that instead of getting the source of the page you’ll be redirected to the www version:

```
silensec@analyst:~$ curl google.com
```

The `-L` option instructs `curl` to follow any redirect until it reaches the final destination:

```
silensec@analyst:~$ curl -L google.com
```

### Change the User-Agent

Sometimes when downloading a file, the remote server may be set to block the Curl User-Agent or to return different contents depending on the visitor device and browser.

In situations like this to emulate a different browser, use the `-A` option.

For example to emulates Firefox 60 you would use:

```
silensec@analyst:~$ curl -A "Mozilla/5.0 (X11; Linux x86_64; rv:60.0) Gecko/20100101 Firefox/60.0" https://getfedora.org/
```

### Specify a Maximum Transfer Rate

The `--limit-rate` option allows you to limit the data transfer rate. The value can be expressed in bytes, kilobytes with the `k` suffix, megabytes with the `m` suffix, and gigabytes with the `g` suffix.

In the following example `curl` will download the Go binary and limit the download speed to 1 mb:

```
silensec@analyst:~$ curl --limit-rate 1m -O https://dl.google.com/go/go1.10.3.linux-amd64.tar.gz
```

This option is useful to prevent `curl` consuming all the available bandwidth.

### Transfer Files via FTP

To access a protected FTP server with `curl`, use the `-u` option and specify the username and password as shown below:

```
silensec@analyst:~$ curl -u FTP_USERNAME:FTP_PASSWORD ftp://ftp.example.com/
```

Once logged in, the command lists all files and directories in the user’s home directory.

You can download a single file from the FTP server using the following syntax:

```
silensec@analyst:~$ curl -u FTP_USERNAME:FTP_PASSWORD ftp://ftp.example.com/file.tar.gz
```

To upload a file to the FTP server, use the `-T` followed by the name of the file you want to upload:

```
silensec@analyst:~$ curl -T newfile.tar.gz -u FTP_USERNAME:FTP_PASSWORD ftp://ftp.example.com/
```

### Send Cookies

Sometimes you may need to make an HTTP request with specific cookies to access a remote resource or to debug an issue.

By default, when requesting a resource with `curl`, no cookies are sent or stored.

To send cookies to the server, use the `-b` switch followed by a filename containing the cookies or a string.

For example, to download the Oracle Java JDK rpm file `jdk-10.0.2_linux-x64_bin.rpm` you’ll need to pass a cookie named `oraclelicense` with value `a`:

```
silensec@analyst:~$ curl -L -b "oraclelicense=a" -O http://download.oracle.com/otn-pub/java/jdk/10.0.2+13/19aef61b38124481863b1413dce1855f/jdk-10.0.2_linux-x64_bin.rpm
```

### Using Proxies

`curl` supports different types of proxies, including HTTP, HTTPS and SOCKS. To transfer data through a proxy server, use the `-x` (`--proxy`) option, followed by the proxy URL.

The following command downloads the specified resource using a proxy on `192.168.44.1` port `8888`:

```
silensec@analyst:~$ curl -x 192.168.44.1:8888 http://linux.com/
```

If the proxy server requires authentication, use the `-U` (`--proxy-user`) option followed by the user name and password separated by a colon (`user:password`):

```
silensec@analyst:~$ curl -U username:password -x 192.168.44.1:8888 http://linux.com/￼
```

## **7. WGET COMMAND**

GNU Wget is a command-line utility for downloading files from the web. With Wget, you can download files using HTTP, HTTPS, and FTP protocols. Wget provides a number of options allowing you to download multiple files, resume downloads, limit the bandwidth, recursive downloads, download in the background, mirror a website, and much more.

### Installing Wget

The wget package is pre-installed on most Linux distributions today.

To check whether the Wget package is installed on your system, open up your console, type `wget`, and press enter. If you have wget installed, the system will print `wget: missing URL`. Otherwise, it will print `wget command not found`.

If `wget` is not installed, you can easily install it using the package manager of your distro.

### Installing Wget on Ubuntu and Debian

```
silensec@analyst:~$ sudo apt install wget
```

### Installing Wget on CentOS and Fedora

```
sudo yum install wget
```

### Wget Command Syntax

Before going into how to use the `wget` command, let’s start by reviewing the basic syntax.

The `wget` utility expressions take the following form:

```
silensec@analyst:~$ wget [options] [url]
```

- `options` - The Wget options
    
- `url` - URL of the file or directory you want to download or synchronize.
    

### How to Download a File with `wget`

In its simplest form, when used without any option, `wget` will download the resource specified in the [url] to the current directory.

In the following example, we are downloading the Linux kernel tar archive:

```
silensec@analyst:~$ wget https://cdn.kernel.org/pub/linux/kernel/v4.x/linux-4.17.2.tar.xz
```

As you can see from the image above, `wget` starts by resolving the domain’s IP address, then connects to the remote server and starts the transfer.

During the download, `wget` shows the progress bar alongside the file name, file size, download speed, and the estimated time to complete the download. Once the download is complete, you can find the downloaded file in your current working directory .

To turn off the output, use the `-q` option.

If the file already exists, `wget` will add `.N` (number) at the end of the file name.

### Saving the Downloaded File Under Different Name

To save the downloaded file under a different name, pass the `-O` option followed by the chosen name:

```
silensec@analyst:~$ wget -O latest-hugo.zip https://github.com/gohugoio/hugo/archive/master.zip
```

The command above will save the latest hugo zip file from GitHub as `latest-hugo.zip` instead of its original name.

### Downloading a File to a Specific Directory

By default, `wget` will save the downloaded file in the current working directory. To save the file to a specific location, use the `-P` option:

```
silensec@analyst:~$ wget -P /mnt/iso http://mirrors.mit.edu/centos/7/isos/x86_64/CentOS-7-x86_64-Minimal-1804.iso
```

The command above tells `wget` to save the CentOS 7 iso file to the `/mnt/iso` directory.

### Limiting the Download Speed

To limit the download speed, use the `--limit-rate` option. By default, the speed is measured in bytes/second. Append `k` for kilobytes, `m` for megabytes, and `g` for gigabytes.

The following command will download the Go binary and limit the download speed to 1MB:

```
silensec@analyst:~$ wget --limit-rate=1m https://dl.google.com/go/go1.10.3.linux-amd64.tar.gz
```

Untitled Question 1652362125267This option is useful when you don’t want `wget` to consume all the available bandwidth.

### Resuming a Download

You can resume a download using the `-c` option. This is useful if your connection drops during a download of a large file, and instead of starting the download from scratch, you can continue the previous one.

In the following example, we are resuming the download of the Ubuntu 18.04 iso file:

```
silensec@analyst:~$ wget -c http://releases.ubuntu.com/18.04/ubuntu-18.04-live-server-amd64.iso
```

If the remote server does not support resuming downloads, `wget` will start the download from the beginning and overwrite the existing file.

### Downloading in Background

To download in the background, use the `-b` option. In the following example, we are downloading the OpenSuse iso file in the background:

```
silensec@analyst:~$ wget -b https://download.opensuse.org/tumbleweed/iso/openSUSE-Tumbleweed-DVD-x86_64-Current.iso
```

By default, the output is redirected to `wget-log` file in the current directory. To watch the status of the download, use the `tail` command:

```
silensec@analyst:~$ tail -f wget-log
```

### Changing the Wget User-Agent

Sometimes when downloading a file, the remote server may be set to block the Wget User-Agent. In situations like this, to emulate a different browser, pass the `-U` option.

```
silensec@analyst:~$ wget --user-agent="Mozilla/5.0 (X11; Linux x86_64; rv:60.0) Gecko/20100101 Firefox/60.0" http://wget-forbidden.com/
```

The command above will emulate Firefox 60 requesting the page from `wget-forbidden.com`

### Downloading Multiple Files

If you want to download multiple files at once, use the `-i` option followed by the path to a local or external file containing a list of the URLs to be downloaded. Each URL needs to be on a separate line.

The following example shows how to download the Arch Linux, Debian, and Fedora iso files using the URLs specified in the `linux-distros.txt` file:

```
silensec@analyst:~$ wget -i linux-distros.txt
```

linux-distros.txt

```
http://mirrors.edge.kernel.org/archlinux/iso/2018.06.01/archlinux-2018.06.01-x86_64.iso
https://cdimage.debian.org/debian-cd/current/amd64/iso-cd/debian-9.4.0-amd64-netinst.iso
https://download.fedoraproject.org/pub/fedora/linux/releases/28/Server/x86_64/iso/Fedora-Server-dvd-x86_64-28-1.1.iso
```

If you specify `-` as a filename, URLs will be read from the standard input.

### Downloading via FTP

To download a file from a password-protected FTP server, specify the username and password as shown below:

```
silensec@analyst:~$ wget --ftp-user=FTP_USERNAME --ftp-password=FTP_PASSWORD ftp://ftp.example.com/filename.tar.gz
```

### Creating a Mirror of a Website

To create a mirror of a website with `wget`, use the `-m` option. This will create a complete local copy of the website by following and downloading all internal links as well as the website resources (JavaScript, CSS, Images).

```
silensec@analyst:~$ wget -m https://example.com
```

If you want to use the downloaded website for local browsing, you will need to pass a few extra arguments to the command above.

```
silensec@analyst:~$ wget -m -k -p https://example.com
```

The `-k` option will cause `wget` to convert the links in the downloaded documents to make them suitable for local viewing. The `-p` option will tell `wget` to download all necessary files for displaying the HTML page.

### Skipping Certificate Check

If you want to download a file over HTTPS from a host that has an invalid SSL certificate, use the `--no-check-certificate` option:

```
silensec@analyst:~$ wget --no-check-certificate https://domain-with-invalid-ss.com
```

### Downloading to the Standard Output #

In the following example, `wget` will quietly ( flag `-q`) download and output the latest WordPress version to stdout ( flag `-O -`) and pipe it to the `tar` utility, which will extract the archive to the `/var/www` directory.

```
silensec@analyst:~$ wget -q -O - "http://wordpress.org/latest.tar.gz" | tar -xzf - -C /var/www
```

in the above scenario we have gone through multiple command utilities and their essence to T1 analysts.

we do hope you enjoyed the scenario.