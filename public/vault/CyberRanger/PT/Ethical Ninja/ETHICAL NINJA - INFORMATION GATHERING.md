## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.150|kali|hacker|
|ns1|192.168.125.254|N/A|N/A|
|ns2|192.168.125.253|N/A|N/A|

For VPN access steps see the Rules section.

> ### **Please Note:** Some of the command provided may not work as internet access is restricted on CYBER RANGES.

## **WHOIS**

The starting point of any ethical hacking activity is information gathering. In this lab, we are going to see how we can use the powerful **WHOIS** tool to gather information about a target. WHOIS (who is???) is a basic network service that allows two particular types of queries to be made:

- **Domain** whois query types are used to look up the owner information of a given target domain name.
    
- **IP address** whois query types are used to look up the owner information of given IP addresses on the Internet.
    
- **Autonomous System (AS)** whois query types are used to lookup owner information about an Autonomous System.
    

A **domain name** is a string representing a humanly readable and memorable location of a system which would eventually be translated into an IP address. A domain is an autonomous entity managed by organizations or individuals.

An **IP address** is a numerical value representing the address of a system on the internet or the local network (note that local network IP addresses are listed in whois databases as private). They are usually managed by organizations such as ISP providers or corporations who have explicitly bought them.

An **Autonomous System (AS)** is a collection of inter-connected IP addresses under the control of a single administrative entity. Usually, ISP providers register their own AS systems thus giving them complete control of what goes in or out of that system. Larger organizations such as Banks usually register their own AS systems for security and redundancy reasons.

Let's begin with a domain whois:

### Domain Whois Query:

Whois servers are responsible for storing information about internet domains. The companies that sell domains (the registrars) are responsible for seeing to it that all of this information is collected in the whois databases that they maintain. Performing a Domain Whois query you can generally get information like the following about a given domain:

- The name of the registrant (the person or entity that owns the domain).
    
- Postal address and telephone numbers for the registrant.
    
- One or more e-mail addresses for correspondence with the registrant (including abuse contacts).
    
- The status, inception date, and expiration date of the domain registration.
    
- The DNS hosts that are listed as authoritative name servers for the domain (if the domain is currently up and running).
    

Let's begin our example using a cyberranges.com  
  

```
root@kali~# whois cyberranges.com   
   Domain Name: CYBERRANGES.COM
   Registry Domain ID: 2131799772_DOMAIN_COM-VRSN
   Registrar WHOIS Server: whois.godaddy.com
   Registrar URL: http://www.godaddy.com
   Updated Date: 2019-06-12T14:45:40Z
   Creation Date: 2017-06-07T19:59:22Z
   Registry Expiry Date: 2021-06-07T19:59:22Z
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
>>> Last update of whois database: 2020-10-06T12:37:27Z <<<
----------------snip-----------------------
The Registry database contains ONLY .COM, .NET, .EDU domains and
Registrars.
Domain Name: cyberranges.com
Registry Domain ID: 2131799772_DOMAIN_COM-VRSN
Registrar WHOIS Server: whois.godaddy.com
Registrar URL: http://www.godaddy.com
Updated Date: 2019-06-12T14:45:38Z
Creation Date: 2017-06-07T19:59:22Z
Registrar Registration Expiration Date: 2021-06-07T19:59:22Z
Registrar: GoDaddy.com, LLC
Registrar IANA ID: 146
Registrar Abuse Contact Email: abuse@godaddy.com
Registrar Abuse Contact Phone: +1.4806242505
Domain Status: clientTransferProhibited http://www.icann.org/epp#clientTransferProhibited
Domain Status: clientUpdateProhibited http://www.icann.org/epp#clientUpdateProhibited
Domain Status: clientRenewProhibited http://www.icann.org/epp#clientRenewProhibited
Domain Status: clientDeleteProhibited http://www.icann.org/epp#clientDeleteProhibited
Registrant Organization: Silensec
Registrant State/Province:
Registrant Country: CY
Registrant Email: Select Contact Domain Holder link at https://www.godaddy.com/whois/results.aspx?domain=cyberranges.com
Admin Email: Select Contact Domain Holder link at https://www.godaddy.com/whois/results.aspx?domain=cyberranges.com
Tech Email: Select Contact Domain Holder link at https://www.godaddy.com/whois/results.aspx?domain=cyberranges.com
Name Server: NS15.DOMAINCONTROL.COM
Name Server: NS16.DOMAINCONTROL.COM
DNSSEC: unsigned
URL of the ICANN WHOIS Data Problem Reporting System: http://wdprs.internic.net/
>>> Last update of WHOIS database: 2020-10-06T12:00:00Z <<<
-----------------snip--------------------
```

The example above shows how the whois query was immediately and automatically redirected to the appropriate whois server (whois.godaddy.com, in this case) that held the relevant records. This redirection seems to work better these days than in years past, but the chances are still pretty fair that you won't get the data you seek with a single basic whois lookup particularly if the domain doesn't belong to the perennially-popular .com, .net, and .org top-level domains, or if the domain is very new (as is often the case with spam domains). This is because there are now many private companies that provide domain registry services, and their whois databases aren't always synchronized and linked together as effectively as one might want. Frequently, a basic whois lookup will give you nothing more than some sketchy information and may not even give you a referral to another whois server.

### IP Address Whois

In order to identify the owner of a given IP address or IP block range, we need to execute an IP address whois query. Usually, the starting point may be a simple URL such as www.target.com or an email received by the target. How do we know which IP address(es) to use to perform a whois IP address query? The simplest way (but not the most accurate one) is to use ping to find out the IP address of the target website like in the following example:

```

root@kali~# ping www.google.com
PING www.google.com (172.217.21.36) 56(84) bytes of data.
64 bytes from fra07s30-in-f36.1e100.net (172.217.21.36): icmp_seq=1 ttl=115 time=151 ms
64 bytes from fra07s30-in-f36.1e100.net (172.217.21.36): icmp_seq=2 ttl=115 time=204 ms
64 bytes from fra07s30-in-f36.1e100.net (172.217.21.36): icmp_seq=3 ttl=115 time=227 ms
64 bytes from fra07s30-in-f36.1e100.net (172.217.21.36): icmp_seq=4 ttl=115 time=249 ms
```

We now have an IP address and we can use whois to find out who is the related owner like in the example that follows:

```

root@kali~# whois 172.217.21.36
#
# ARIN WHOIS data and services are subject to the Terms of Use
# available at: https://www.arin.net/resources/registry/whois/tou/
#
# If you see inaccuracies in the results, please report at
# https://www.arin.net/resources/registry/whois/inaccuracy_reporting/
#
# Copyright 1997-2020, American Registry for Internet Numbers, Ltd.
#

NetRange:       172.217.0.0 - 172.217.255.255
CIDR:           172.217.0.0/16
NetName:        GOOGLE
NetHandle:      NET-172-217-0-0-1
Parent:         NET172 (NET-172-0-0-0-0)
NetType:        Direct Allocation
OriginAS:       AS15169
Organization:   Google LLC (GOGL)
RegDate:        2012-04-16
Updated:        2012-04-16
Ref:            https://rdap.arin.net/registry/ip/172.217.0.0



OrgName:        Google LLC
OrgId:          GOGL
Address:        1600 Amphitheatre Parkway
City:           Mountain View
StateProv:      CA
PostalCode:     94043
Country:        US
RegDate:        2000-03-30
Updated:        2019-10-31
Comment:        Please note that the recommended way to file abuse complaints are located in the following links.
Comment:
Comment:        To report abuse and illegal activity: https://www.google.com/contact/
Comment:
Comment:        For legal requests: http://support.google.com/legal
Comment:
Comment:        Regards,
Comment:        The Google Team
Ref:            https://rdap.arin.net/registry/entity/GOGL


OrgAbuseHandle: ABUSE5250-ARIN
OrgAbuseName:   Abuse
OrgAbusePhone:  +1-650-253-0000
OrgAbuseEmail:  network-abuse@google.com
OrgAbuseRef:    https://rdap.arin.net/registry/entity/ABUSE5250-ARIN

OrgTechHandle: ZG39-ARIN
OrgTechName:   Google LLC
OrgTechPhone:  +1-650-253-0000
OrgTechEmail:  arin-contact@google.com
OrgTechRef:    https://rdap.arin.net/registry/entity/ZG39-ARIN


#
# ARIN WHOIS data and services are subject to the Terms of Use
# available at: https://www.arin.net/resources/registry/whois/tou/
#
# If you see inaccuracies in the results, please report at
# https://www.arin.net/resources/registry/whois/inaccuracy_reporting/
#
# Copyright 1997-2020, American Registry for Internet Numbers, Ltd.
#
```

As we can see from the information returned by whois, the queried IP belongs to the network range 172.217.0.0 - 172.217.255.255, which in turn belongs to Google Inc. Whois also gives us the CIDR representation of the address space (CIDR: 172.217.0.0/16 ). 

## **DNS with DIG**

Dig (domain information groper) is a flexible tool for interrogating DNS name servers. Most DNS administrators also use dig to troubleshoot DNS problems given its flexibility and ease of use. Dig is the de facto tool for talking to DNS servers. The simplified dig syntax is as follows:  
  

```
dig [@dns-server] [name] [options] [query-type]
```

Dig query types:

```
A	IP address(es) associated with [name] (must be a host name or alias).
MX	name(s) of the mail exchanger hosts for [name] (must be a bare domain name)
NS	name(s) of the authoritative name server(s) for [name] (must be a bare domain name).
CNAME 	"canonical' name for [name] (must be a host name or alias).
PTR	the host name formally associated with [name], where [name] is the IP address (in an altered form).
ANY	all information that the DNS server has on [name] (may be a domain name, host name, or alias)
```

When executing dig with no query it defaults to performing a query of type A and it will simply return the IP address of the specified target. For instance,

```
root@kali~# dig google.com
```

is equivalent to

```
root@kali~#dig google.com A
; <<>> DiG 9.16.1-Ubuntu <<>> A google.com
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 34798
;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1
;; OPT PSEUDOSECTION:
; EDNS: version: 0, flags:; udp: 65494
;; QUESTION SECTION:
;google.com.                    IN      A
;; ANSWER SECTION:
google.com.             201     IN      A       172.217.19.14
;; Query time: 176 msec
;; SERVER: 127.0.0.53#53(127.0.0.53)
;; WHEN: Tue Oct 06 16:25:50 EAT 2020
;; MSG SIZE  rcvd: 55
```

By default, dig will use the locally configured DNS server. If you ask your local DNS server for a specific record DNS record, the server will get the answer from the authoritative DNS server and cache the answer. If we ask for the same DNS record again before the cache expires, our local DNS server will give us the answer from the cache instead of from the authoritative server. With dig, however, we can decide to query directly the authoritative DNS server, or any DNS server we like using the @ character followed by the nameserver we want to query. The following example shows how to query the google nameserver.

```
root@kali~# dig @ns1.google.com www.google.com
```

### Email Servers

Using the MX query option we can now look for email servers:  
  

```
root@kali~# dig google.com MX
; <<>> DiG 9.16.1-Ubuntu <<>> google.com MX
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 17247
;; flags: qr rd ra; QUERY: 1, ANSWER: 5, AUTHORITY: 0, ADDITIONAL: 1
;; OPT PSEUDOSECTION:
; EDNS: version: 0, flags:; udp: 65494
;; QUESTION SECTION:
;google.com.                    IN      MX
;; ANSWER SECTION:
google.com.             27      IN      MX      20 alt1.aspmx.l.google.com.
google.com.             27      IN      MX      10 aspmx.l.google.com.
google.com.             27      IN      MX      40 alt3.aspmx.l.google.com.
google.com.             27      IN      MX      50 alt4.aspmx.l.google.com.
google.com.             27      IN      MX      30 alt2.aspmx.l.google.com.
;; Query time: 164 msec
;; SERVER: 127.0.0.53#53(127.0.0.53)
;; WHEN: Tue Oct 06 16:30:58 EAT 2020
;; MSG SIZE  rcvd: 147
```

Looking at the MX section of the answer we can see that each mail server comes with two numbers. The first one defines the Time To Live (TTL) which tells the remote DNS server the amount of time the record is to be kept in the cache. The number right before the email server name is the priority number. The lower the number the higher the priority.

### CNAME and PTR Records

When using PTR type you must specify the IP address in dotted-decimal notation, for example, the IP address 1.2.3.4 becomes 4.3.2.1.in-addr.arpa.

Pay attention to the final dot **'.'** character which isn't mandatory but is the correct syntax. An alternative way of performing a PTR query is to use the -x option which allows to specify the IP address in the normal format instead.

Example:

```
root@kali~# dig 187.10.125.75.in-addr.arpa PTR
```

is the same as:

```

root@kali~# dig -x 75.125.10.187 PTR
; <<>> DiG 9.16.1-Ubuntu <<>> -x 75.125.10.187 PTR
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 61946
;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1
;; OPT PSEUDOSECTION:
; EDNS: version: 0, flags:; udp: 65494
;; QUESTION SECTION:
;187.10.125.75.in-addr.arpa.    IN      PTR
;; ANSWER SECTION:
187.10.125.75.in-addr.arpa. 7019 IN     PTR     ns8.zoneedit.com.
;; Query time: 0 msec
;; SERVER: 127.0.0.53#53(127.0.0.53)
;; WHEN: Tue Oct 06 16:37:36 EAT 2020
;; MSG SIZE  rcvd: 85
```

### DNS Zone Transfer

Zone transfers tend to be more and more infrequent these days but it is always worth a try. A zone transfer, if successful, will potentially show a lot of confidential information about the target company such as the IP addresses and domain names of internal company hosts.

A full zone transfer can be tested with dig as follows:

```
root@kali~#dig www.mycompany.com axfr
```

The following is an example of a zone transfer taken from the site zonetransfer.me (an example domain that illustrates the issues of allowing zone transfers). Read through the zone file and see how many different machines, networks, email addresses, and other pieces of important information are released.

```

root@kali~#dig axfr @nsztm1.digi.ninja zonetransfer.me

; <<>> DiG 9.16.1-Ubuntu <<>> axfr @nsztm1.digi.ninja zonetransfer.me
; (1 server found)
;; global options: +cmd
zonetransfer.me.        7200    IN      SOA     nsztm1.digi.ninja. robin.digi.ninja. 2019100801 172800 900 1209600 3600
zonetransfer.me.        300     IN      HINFO   "Casio fx-700G" "Windows XP"
zonetransfer.me.        301     IN      TXT     "google-site-verification=tyP28J7JAUHA9fw2sHXMgcCC0I6XBmmoVi04VlMewxA"
zonetransfer.me.        7200    IN      MX      0 ASPMX.L.GOOGLE.COM.
zonetransfer.me.        7200    IN      MX      10 ALT1.ASPMX.L.GOOGLE.COM.
zonetransfer.me.        7200    IN      MX      10 ALT2.ASPMX.L.GOOGLE.COM.
zonetransfer.me.        7200    IN      MX      20 ASPMX2.GOOGLEMAIL.COM.
zonetransfer.me.        7200    IN      MX      20 ASPMX3.GOOGLEMAIL.COM.
zonetransfer.me.        7200    IN      MX      20 ASPMX4.GOOGLEMAIL.COM.
zonetransfer.me.        7200    IN      MX      20 ASPMX5.GOOGLEMAIL.COM.
zonetransfer.me.        7200    IN      A       5.196.105.14
zonetransfer.me.        7200    IN      NS      nsztm1.digi.ninja.
zonetransfer.me.        7200    IN      NS      nsztm2.digi.ninja.
_acme-challenge.zonetransfer.me. 301 IN TXT     "6Oa05hbUJ9xSsvYy7pApQvwCUSSGgxvrbdizjePEsZI"
_sip._tcp.zonetransfer.me. 14000 IN     SRV     0 0 5060 www.zonetransfer.me.
14.105.196.5.IN-ADDR.ARPA.zonetransfer.me. 7200 IN PTR www.zonetransfer.me.
asfdbauthdns.zonetransfer.me. 7900 IN   AFSDB   1 asfdbbox.zonetransfer.me.
asfdbbox.zonetransfer.me. 7200  IN      A       127.0.0.1
asfdbvolume.zonetransfer.me. 7800 IN    AFSDB   1 asfdbbox.zonetransfer.me.
canberra-office.zonetransfer.me. 7200 IN A      202.14.81.230
cmdexec.zonetransfer.me. 300    IN      TXT     "; ls"
contact.zonetransfer.me. 2592000 IN     TXT     "Remember to call or email Pippa on +44 123 4567890 or pippa@zonetransfer.me when making DNS changes"
dc-office.zonetransfer.me. 7200 IN      A       143.228.181.132
deadbeef.zonetransfer.me. 7201  IN      AAAA    dead:beaf::
dr.zonetransfer.me.     300     IN      LOC     53 20 56.558 N 1 38 33.526 W 0.00m 1m 10000m 10m
DZC.zonetransfer.me.    7200    IN      TXT     "AbCdEfG"
email.zonetransfer.me.  2222    IN      NAPTR   1 1 "P" "E2U+email" "" email.zonetransfer.me.zonetransfer.me.
email.zonetransfer.me.  7200    IN      A       74.125.206.26
Hello.zonetransfer.me.  7200    IN      TXT     "Hi to Josh and all his class"
home.zonetransfer.me.   7200    IN      A       127.0.0.1
Info.zonetransfer.me.   7200    IN      TXT     "ZoneTransfer.me service provided by Robin Wood - robin@digi.ninja. See http://digi.ninja/projects/zonetransferme.php for more information."
internal.zonetransfer.me. 300   IN      NS      intns1.zonetransfer.me.
internal.zonetransfer.me. 300   IN      NS      intns2.zonetransfer.me.
intns1.zonetransfer.me. 300     IN      A       81.4.108.41
intns2.zonetransfer.me. 300     IN      A       167.88.42.94
office.zonetransfer.me. 7200    IN      A       4.23.39.254
ipv6actnow.org.zonetransfer.me. 7200 IN AAAA    2001:67c:2e8:11::c100:1332
owa.zonetransfer.me.    7200    IN      A       207.46.197.32
robinwood.zonetransfer.me. 302  IN      TXT     "Robin Wood"
rp.zonetransfer.me.     321     IN      RP      robin.zonetransfer.me. robinwood.zonetransfer.me.
sip.zonetransfer.me.    3333    IN      NAPTR   2 3 "P" "E2U+sip" "!^.*$!sip:customer-service@zonetransfer.me!" .
sqli.zonetransfer.me.   300     IN      TXT     "' or 1=1 --"
sshock.zonetransfer.me. 7200    IN      TXT     "() { :]}; echo ShellShocked"
staging.zonetransfer.me. 7200   IN      CNAME   www.sydneyoperahouse.com.
alltcpportsopen.firewall.test.zonetransfer.me. 301 IN A 127.0.0.1
testing.zonetransfer.me. 301    IN      CNAME   www.zonetransfer.me.
vpn.zonetransfer.me.    4000    IN      A       174.36.59.154
www.zonetransfer.me.    7200    IN      A       5.196.105.14
xss.zonetransfer.me.    300     IN      TXT     "'><script>alert('Boo')</script>"
zonetransfer.me.        7200    IN      SOA     nsztm1.digi.ninja. robin.digi.ninja. 2019100801 172800 900 1209600 3600
;; Query time: 408 msec
;; SERVER: 81.4.108.41#53(81.4.108.41)
;; WHEN: Tue Oct 06 17:18:15 EAT 2020
;; XFR size: 50 records (messages 1, bytes 1994)
```

### Digs Tips and Tricks

The following is a list of examples of how to limit the information displayed by dig. In order to only display certain information, we have to first clear all the answers with the +noall option and then specify which information we want by specifying one of the possible options. For instance:

Only display the ANSWER section

```
root@kali~#dig www.google.com +noall +answer
```

Only display the AUTHORITY section

```
root@kali~#dig www.google.com +noall +authority
```

Only display the ADDITIONAL section

```
root@kali~#dig www.google.com +noall +additional
```

### Reverse DNS Enumeration

Once we've found the authoritative name server, we can start digging? First, we would like to resolve all the IP addresses in the assigned address block and find out what their domain name is. This process is called reverse DNS resolution.

If the authoritative nameserver for our domain is ns.example.com, we can easily find out the domain name (reverse DNS lookup)

```
root@kali~# host 192.168.0.34 ns.example.com
```

### DNS Enumeration

Reverse DNS will not return all the available information as not all IP addresses have an associated domain name i.e. a PTR record for that IP address does not exist. However, the target organization may also have numerous other websites running internally for production or testing purposes.

Some of these websites will have an associated domain name but no PTR record has been configured in the DNS and it is not possible to find it through reverse DNS resolution.

When doing DNS enumeration it is good practice to use more than one tool to make sure we get as many results as possible. DNS enumeration tools work in slightly different ways and may generate also slightly different results and we increase our chances of finding more domain names!

Try the below tools against the lab and analyze the different outputs they provide.

Tools:

- dnsenum
    
- dnsmap
    
- dnsrecon
    

## **LAB OBJECTIVE**

Answer questions provided in the question section.

**Important Hint:**

In order to access the WHOIS server inside the Core Lab Network execute the whois application by specifying the server to query as shown below:  
  

```
whois -h 192.168.125.254 domain
```