## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM.

Browser-based access is provided via the ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.150|kali|hacker|

For VPN access steps see the Rules section.

## **ONLINE PASSWORD ATTACKS**

In this lab, we shall go through the process of performing online password attacks on a number of services that are commonly found on remote servers and machines. The steps we are going to follow, in order, are:

- Guessing simple passwords
    
- Using standard dictionary files
    
- Creating custom dictionary files
    

### Simple Credential Attempts

What many people often neglect or forget to do is trying to break into a service by using trying simple username/password combinations such as admin/admin or admin/password. This is a very quick check which could turn out to be successful and allow us to break into a target without breaking any sweat or wasting much time.

Vulnerability Scanners like Nessus and some nmap scripts will also attempt to log in using the default credentials of known services. They will not however attempt to brute-force unknown services such as web application administrative portals (at least until someone writes a script for them).

### Creating Dictionaries with CeWL

Sometimes, it is advantageous to attack online services that require a password using credentials that are specific to the target.

CeWL can assist us in creating wordlists by harvesting strings residing on websites. This allows us to build a more personalized wordlist that specifically targets the organization.

Before we can begin performing online password attacks we must create two dictionaries:  
  

```
Dictionary	       Description
User List	       A list of usernames which will be used when attacking the service. For the purposes of this lab the list will 
                       contain the email accounts we are targeting
Password Dictionary    A list of words that will be used for attempting to break into the above accounts. We will generate this   
                       dictionary using CeWL and apply some common mangling rules to predict any modifications users might make to    
                       their password 
```

CeWL is a ruby script that automates the process of generating custom dictionary files by spidering/crawling a target website. 

To get a list of parameters you need to run CeWL with the --help parameter:  
  

```
root@kali:~# cewl --help
CeWL 5.4.3 (Arkanoid) Robin Wood (robin@digi.ninja) (https://digi.ninja/)
Usage: cewl [OPTIONS] ... <url>

    OPTIONS:
        -h, --help: Show help.
        -k, --keep: Keep the downloaded file.
        -d <x>,--depth <x>: Depth to spider to, default 2.
        -m, --min_word_length: Minimum word length, default 3.
        -o, --offsite: Let the spider visit other sites.
        -w, --write: Write the output to the file.
        -u, --ua <agent>: User agent to send.
        -n, --no-words: Don't output the wordlist.
        --with-numbers: Accept words with numbers in as well as just letters
        -a, --meta: include meta data.
        --meta_file file: Output file for meta data.
        -e, --email: Include email addresses.
        --email_file <file>: Output file for email addresses.
        --meta-temp-dir <dir>: The temporary directory used by exiftool when parsing files, default /tmp.
        -c, --count: Show the count for each word found.
        -v, --verbose: Verbose.
        --debug: Extra debug information.

        Authentication
        --auth_type: Digest or basic.
        --auth_user: Authentication username.
        --auth_pass: Authentication password.

        Proxy Support
        --proxy_host: Proxy host.
        --proxy_port: Proxy port, default 8080.
        --proxy_username: Username for proxy, if required.
        --proxy_password: Password for proxy, if required.

        Headers
        --header, -H: In format name:value - can pass multiple.

    <url>: The site to spider.
```

Execute the following command to create a wordlist for the www.ethical.ninja website.

```
root@kali:# cewl --write ethical.ninja.lst http://www.ethical.ninja --depth 1 --min_word_length 8 -v
```

In order to see the newly generated custom dictionary, use your favourite editors to edit the wordlist.txt file or simply the less command as shown in the example below:

```
root@kali:~# less ethical.ninja.lst
```

By default, the depth the spider will run to is 2 levels deep. We can also increase the depth level using the **-d or - -depth** parameter but then we might be worrying about the spider going to other websites. We can control whether the spider goes off the target site or not by using the **- -offsite** parameter. This way we will increase the depth of the crawling without hitting too many external sites. If you want to see what is going on while the spider is running you can add -v parameter for verbose mode. Let's now increase the depth to 4 and change the name of the wordlist file we are going to generate.

```
root@kali:~# cewl -w ethical.ninja.2.lst -d 4 -v http://www.ethical.ninja
```

A extra feature in CeWL, which helps with brute force attacks, is its ability to pick up email addresses and usernames while spidering the site. It does this by recognising any email addresses used in anchor tags, e.g.

```
<a href="mailto:robin@silensec.com">Robin Wood</a>
```

We can grab these email addresses with the --email parameter

```
root@kali:~# cewl -w ethical.ninja.3.lst -e --email_file users.txt http://www.ethical.ninja
```

The -e option allows us to specify the file where cewl will save the emails found. We can now view those emails.

```
root@kali:~# less users.txt
```

This way not only we will have a custom dictionary but also a possible list of users to try it with! For the purposes of this lab, we will not yet use any of the email accounts we scraped off the website.

### Mangling Dictionaries

Besides using a fixed list of dictionary words that most likely do not contain any actual of the passwords you may also apply a number of pre-defined rules to mangle/transform the passwords into a new dictionary that would contain common password techniques people use to increase their complexity (eg appending 123 at the end of the password)  
  

There are various applications that allow you to apply some common mangling techniques to passwords, some of them are:  
  

```
Application	               Description

rsmangler	               Applies most common mangling techniques users add to their passwords. This application is mostly   
                               automated and has a pre-defined set or rules
john (John the Ripper)	       Allows you to apply a number of rules (that you may also define) in order to mangle a list of passwords

PACK (Password Analysis        A set of tools that can analyse and detect patterns in known (valid) password wordlists then generate and Cracking Kit )                 mangling rules which can be fed into password cracking tools.
	
```

For the purposes of this lab we shall make use of the rsmangler tool which mangles passwords using a pre-defined set of rules. With this program we can generate derivatives of the words we generated from the www.ethical.ninja website. By default rsmangler will apply all transformation rules to the wordlist we specify.  
  

```
root@kali:~# rsmangler -h
rsmangler v 1.5 Robin Wood (robin@digi.ninja) <https://digi.ninja>

Basic usage:

        rsmangler --file wordlist.txt

To pass the initial words in on standard in do:

        cat wordlist.txt | rsmangler

To send the output to a file:

        rsmangler --file wordlist.txt --output mangled.txt

        All options are ON by default, these parameters turn them OFF

        Usage: rsmangler [OPTION]
        --help, -h: show help
        --file, -f: the input file, use - for STDIN
        --output, -o: the output file, use - for STDOUT
        --max, -x: maximum word length
        --min, -m: minimum word length
        --perms, -p: permutate all the words
        --double, -d: double each word
        --reverse, -r: reverser the word
        --leet, -t: l33t speak the word
        --full-leet, -T: all posibilities l33t
        --capital, -c: capitalise the word
        --upper, -u: uppercase the word
        --lower, -l: lowercase the word
        --swap, -s: swap the case of the word
        --ed, -e: add ed to the end of the word
        --ing, -i: add ing to the end of the word
        --punctuation: add common punctuation to the end of the word
        --years, -y: add all years from 1990 to current year to start and end
        --acronym, -a: create an acronym based on all the words entered in order and add to word list
        --common, -C: add the following words to start and end: admin, sys, pw, pwd
        --pna: add 01 - 09 to the end of the word
        --pnb: add 01 - 09 to the beginning of the word
        --na: add 1 - 123 to the end of the word
        --nb: add 1 - 123 to the beginning of the word
        --force: don't check output size
        --space: add spaces between words
        --allow-duplicates: allow duplicates in the output list
```

To generate the mangled wordlist for this exercise run the following command:

```
rsmangler -pdrtTculseiyaC --punctuation --pna --pnb --nb --min 11 --max 11  --file ethical.ninja.lst > ethical.ninja.lst.mangled
```

Again, for the purposes of this lab, the number of generated mangled passwords will require a lot of time to complete. Therefore execute the command below to limit the dictionary.

```
grep -i "password" ethical.ninja.lst.mangled > ethical.ninja.attack.lst
```

The above command will print out any lines that contain the word password (case insensitive) and output them to the ethical.ninja.attack.lst file. We will treat this file as the dictionary of the password candidates that we wish to use in order to gain access to the email account.

### Hydra

Hydra is one of the best speedy, massively parallel, modular, login brute-forcer. To see the available options just open a new console and simply type hydra.

```
root@kali:~# hydra -h
Hydra v8.8 (c) 2019 by van Hauser/THC - Please do not use in military or secret service organizations, or for illegal purposes.
Syntax: hydra [[[-l LOGIN|-L FILE] [-p PASS|-P FILE]] | [-C FILE]] [-e nsr] [-o FILE] [-t TASKS] [-M FILE [-T TASKS]] [-w TIME] [-W TIME] [-f] [-s PORT] [-x MIN:MAX:CHARSET] [-c TIME] [-ISOuvVd46] [service://server[:PORT][/OPT]]
Options:
  -R        restore a previous aborted/crashed session
  -I        ignore an existing restore file (don't wait 10 seconds)
  -S        perform an SSL connect
  -s PORT   if the service is on a different default port, define it here
  -l LOGIN or -L FILE  login with LOGIN name, or load several logins from FILE
  -p PASS  or -P FILE  try password PASS, or load several passwords from FILE
  -x MIN:MAX:CHARSET  password bruteforce generation, type "-x -h" to get help
  -y        disable use of symbols in bruteforce, see above
  -e nsr    try "n" null password, "s" login as pass and/or "r" reversed login
  -u        loop around users, not passwords (effective! implied with -x)
  -C FILE   colon separated "login:pass" format, instead of -L/-P options
  -M FILE   list of servers to attack, one entry per line, ':' to specify port
  -o FILE   write found login/password pairs to FILE instead of stdout
  -b FORMAT specify the format for the -o FILE: text(default), json, jsonv1
  -f / -F   exit when a login/pass pair is found (-M: -f per host, -F global)
  -t TASKS  run TASKS number of connects in parallel per target (default: 16)
  -T TASKS  run TASKS connects in parallel overall (for -M, default: 64)
  -w / -W TIME  wait time for a response (32) / between connects per thread (0)
  -c TIME   wait time per login attempt over all threads (enforces -t 1)
  -4 / -6   use IPv4 (default) / IPv6 addresses (put always in [] also in -M)
  -v / -V / -d  verbose mode / show login+pass for each attempt / debug mode
  -O        use old SSL v2 and v3
  -q        do not print messages about connection errors
  -U        service module usage details
  -h        more command line options (COMPLETE HELP)
  server    the target: DNS, IP or 192.168.0.0/24 (this OR the -M option)
  service   the service to crack (see below for supported protocols)
  OPT       some service modules support additional input (-U for module help)
Supported services: adam6500 asterisk cisco cisco-enable cvs firebird ftp ftps http[s]-{head|get|post} http[s]-{get|post}-form http-proxy http-proxy-urlenum icq imap[s] irc ldap2[s] ldap3[-{cram|digest}md5][s] mssql mysql nntp oracle-listener oracle-sid pcanywhere pcnfs pop3[s] postgres radmin2 rdp redis rexec rlogin rpcap rsh rtsp s7-300 sip smb smtp[s] smtp-enum snmp socks5 ssh sshkey svn teamspeak telnet[s] vmauthd vnc xmpp
Hydra is a tool to guess/crack valid login/password pairs. Licensed under AGPL
v3.0. The newest version is always available at https://github.com/vanhauser-thc/thc-hydra
Don't use in military or secret service organizations, or for illegal purposes.
These services were not compiled in: afp ncp oracle sapr3.
Use HYDRA_PROXY_HTTP or HYDRA_PROXY environment variables for a proxy setup.
E.g. % export HYDRA_PROXY=socks5://l:p@127.0.0.1:9150 (or: socks4:// connect://)
     % export HYDRA_PROXY=connect_and_socks_proxylist.txt  (up to 64 entries)
     % export HYDRA_PROXY_HTTP=http://login:pass@proxy:8080
     % export HYDRA_PROXY_HTTP=proxylist.txt  (up to 64 entries)
Examples:
  hydra -l user -P passlist.txt ftp://192.168.0.1
  hydra -L userlist.txt -p defaultpw imap://192.168.0.1/PLAIN
  hydra -C defaults.txt -6 pop3s://[2001:db8::1]:143/TLS:DIGEST-MD5
  hydra -l admin -p password ftp://[192.168.0.0/24]/
  hydra -L logins.txt -P pws.txt -M targets.txt ssh
```

To summarize the above output, let's imagine that we want to test a specific protocol such as SSH. This is what we need to do to use Hydra:

1. Identify if hydra provides a module for testing the specific target protocol (in this case SSH)
    
2. Understand any parameters that can be specified by that module
    
3. Run hydra with the specific module and appropriate parameters against the target host (or list of targets)
    

To begin with we are going to illustrate an example against a fictional SSH server. The first step is to check if the module is available and how it is named. This can be found in the Supported services section of the hydra usage output shown above. The next step is to identify if we need any additional arguments to run the module. We can do that by executing the following command:

```
root@kali:~# hydra ssh -U
Hydra v8.8 (c) 2019 by van Hauser/THC - Please do not use in military or secret service organizations, or for illegal purposes.
Hydra (https://github.com/vanhauser-thc/thc-hydra) starting at 2020-10-09 05:00:18
Help for module ssh:
============================================================================
The Module ssh does not need or support optional parameters
```

As we can see from the above output, the SSH module does not support any additional parameters. If it did the above output would have illustrated how we might be able to specify them in our command line.  
  

Let's begin by illustrating how you can attack a single user/password (myusername/mypassword) combination:  
  

```
root@kali:~# hydra -l myusername -p mypassword ssh://<ip address>
```

Where:

1. myusername is the username we are trying to login as
    
2. mypassword is the associated password we want to test
    
3. <ip address> is the IP address of the host we wish to attack
    

## **OFFLINE PASSWORD ATTACKS**

### Cracking Passwords with John the Ripper

### Cracking Modes

John the Ripper uses different modes to crack a password and they are:

1. Single Mode
    
2. Wordlist Mode
    
3. Incremental Mode
    

For the purposes of learning John's cracking modes, we are going to use the following password file passwords1.txt(Download from assets tab or find it in /home/kali/files in the Kali VM). Let us assume that this file was extracted from a compromised Linux machine during one of our pentests. It contains the list of Linux usernames along with the respective hash value of the password. This file has no affiliation with the Lab but you might need to use the techniques shown here in later challenges. Download the file and go through the exercises below.  
  

John the Ripper is in the environment PATH variable for your Kali Linux user, so it can be run from anywhere.

### Single

With the single mode John runs through a set of simple rules with a basic word list. In order to run John in single mode you can just type  
  

```
root@kali:~# john --single passwords1.txt
```

Using the single crack mode is recommended as the first mode as it will break all the weak passwords. This attack type is simple and could provide a quick enumeration of usernames and passwords within the crack file.

### Wordlist

With the WordList mode John performs a dictionary attack. As such, in order to use the WordList mode you need to supply John with a dictionary of passwords to try and the attack will only be as good as the dictionary you use. A word list of 2megs is recommended. More on generating appropriate dictionary later. A default dictionary is already installed in john directory /usr/share/john/password.lst. In order to use John in WordList mode just type  
  

```
root@kali:~# john --wordlist=/usr/share/john/password.lst passwords1.txt
```

If John was not that successful, you may want to try with a different dictionary. It is generally good practice to not just use any dictionary. For instance, all the passwords may be in the Italian language and if you use a standard dictionary of English words you won't be that successful. A custom made dictionary is the most effective but it also requires time to build. So for now we can just try with other dictionaries (for the purposes of this lab you can assume that all the passwords are in English). Run again John in Wordlist mode with this a bigger dictionary located under the following path in your Kali Linux distribution:  
  

```
/usr/share/sqlmap/txt/wordlist.txt
```

### WordList with rules

Besides specifying a dictionary of possible passwords, you can also tell John to process the passwords in the dictionary file with a number of predefined rules (i.e. transformations). The process is also called password mangling and to apply it to the dictionary you just need to specify the --rules option:  
  

```
root@kali:~# cp /usr/share/john/password.lst dictionary
```

However, when performing password mangling, especially on large dictionaries, it may happen that John will generate the same candidate passwords more than once. In order to eliminate any duplicate candidate passwords, and thus speed up the cracking process, it is a good practice to use the Linux **_uniq_** utility to filter out duplicate passwords in the following way:  
  

```
root@kali:~# john --wordlist=dictionary --rules --stdout | uniq > mangled.lst
root@kali:~# john --wordlist=mangled.lst passwords1.txt
```

### Incremental  
  

It is time now to crack the strongest passwords. Based on the previous attempts and depending on the quality of the dictionary used, you may have already cracked quite a good percentage of passwords. With the incremental mode John will perform a bruteforce attack trying all possible password combinations of given length from a given character set. What John really does under the hood is to use something called 2nd order Markov models to guess passwords which look like human generated words. For instance, below are the first 10 guesses that John will create when running a brute force attack against passwords made of only a lower alpha charset:

```
 1. bara
 2. sandy
 3. shanda
 4. sandall
 5. starless
 6. dog
 7. bony
 8. bool
 9. boon
10. stark
```

As you can see John does not really perform a true brute-force attack to begin with (it does in the end though..if you wait long enough). John incremental mode can be launched using the following command **(do not execute the command below)**:

```
root@kali:~#john --incremental passwords1
```

When run like above, John will use the default incremental mode parameters, which are defined in the john.conf file (in your distribution the file is located under /etc/john/john.conf ). John comes by default with a number of predefined character set and password length modes. The most common modes are shown in the table below  
  

```
Option	Usage	                        Password length	  Num of Chars	Description
ASCII	john --incremental=ascii <file>	     0-13	  95	        All ASCII printable characters, equivalent to All
Alpha	john --incremental=alpha <file>	     1-13	  52	        All alpha characters
Digits	john --incremental=digits <file      1-20         10	        All numerical digits
Alnum	john --incremental=alnum <file>	     1-13	  62	        All Alpha-numeric characters (excluding space)
LanMan	john --incremental=lanman <file>     0-7	  132	        All LM characters for all encoding
```

For the purposes of this lab we are going to assume that one of the users has a number of passwords, which can be any random combination of 8 numbers. In this case, we can tell John only to use the Digits character set in the following way:

```
root@kali~# john --incremental=digits passwords1.txt
```

The downside of the incremental mode is that it may take longer than you are prepared to wait (or live for!)

Cracking Modes Summary

```
Mode	        Usage
Single	        john --single <passwords file>
WordList	john --wordlist:/root/dictionary <passwords file>
WordList        with mangled passwords	john --wordlist:/root/dictionary --rules <passwords file>
Incremental	john --incremental <passwords file>
```

### Advanced John

### Customizing the Incremental Mode 

### Making a Character Set

Sometimes it may be useful to use a different character set other than the ones that come by default with John. For instance we my come to know that the password is only made up of capital letters and numbers and in such case using any of the predefined John's character set would make John check for passwords that would not be allowed on the target system. In such a case there is a need to specify a new character set!

# **SCENARIO**

The target system only allows passwords made up of capital letters and numbers

Objective:

To generate a new custom character set to be use by John in incremental mode

Steps

**Step 1:** Create a text file called john.pot in the ~/.john directory (NOTE If the a file john.pot already exists delete that one first), containing the following line (NOTE: make sure you put the : at the beginning of the line)

:ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789

You will need to first make the .john directory, do this with  
  

```
root@kali:~# mkdir ~/.john
```

The easiest way to do this is to do

```
echo ":ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789" > ~/.john/john.pot
```

**Step 2:** Generate the new character set by typing the following:

```
root@kali:~# john -make-charset:~/custom.chr
  Loaded 1 plaintext
  Generating charsets... 1 2 3 4 5 6 7 8 DONE
  Generating cracking order... DONE
  Successfully written charset file: custom.chr (36 characters)
```

Note above how John tells you how many characters you have used. Make a note of that as we are going to need it shortly

**Step 3:** Edit the /etc/john/john.conf file and scroll down till you see the incremental section (you can search for the Incremental modes string to locate it faster). John's configuration file might also have a custom mode defined at the beginning of the incremental modes section. Search for the string [Incremental:Custom]. If it exists then modify it as shown below, if not then create a new section

```
[Incremental:Custom]
File = /root/custom.chr
Minlen = 0
Maxlen = 8
CharCount = 36
```

Note how the value specified for CharCount above is exactly the same as that given out by John when creating the custom charset file. With regards to minlen and maxlen, they can be set to anything you wish. However for values of min length under 3 is almost instantaneous so you may as well make it start at 0 just in case you get lucky.

**Step 4:** You are now ready to use the custom charset in incremental mode to crack the target password. Let's apply the custom incremental mode to see if we can crack some other password from our original passwords1 file.

```
root@kali:~# john --incremental:custom passwords1.txt
```

### The john.pot file

While it tries to crack passwords, John will put its results into the file ~.john/john.pot of the local user account. Such file is not meant to be viewed with a standard editor and we need to use John itself to view its content. Often administrators will run John against their own machines and leave the john.pot file lying around. An attacker gaining access to a server where such a file exist will be able to get the cracked password without any sweat!. Attackers may also locate john.pot file on the Internet using the power of google. Finding a large john.pot left behind by a careless system administrator is a bit like finding a hash table/rainbow table with all the cracked hashes. This file makes it easier for the john application to keep track of the hashes that were already cracked. John will not spend time re-cracking those hashes which are already in the file! Here we are going to use the pot file you have created while running John up until now.

To view the cracked passwords type:

```
root@kali:~# john -show ~/passwords1
```

where passwords1 is the password file we are breaking

To check if any root accounts got cracked type

```
root@kali:~# john -show -users:0 ~/passwords1
```

To check for privileged accounts type

```
root@kali:~# john -show -groups:0,1 ~/passwords1
```

### Cracking Linux Passwords

Steps required to use John the Ripper  
  

1. Obtain the password file
    
2. Crack the password file using one of John's cracking modes
    

### Obtaining the password file

As you know most modern Unix/Linux distribution use two files for password storage and protection, called /etc/passwd and /etc/shadow. So far we have been using an unshadowed file which john is configured to interpret. Therefore, in order to crack Linux passwords the first step is to unshadow the shadow and passwd file in order to obtain a file with the list of hashes to crack. To do that we execute the following command  
  

```
root@kali:~# unshadow /etc/passwd /etc/shadow > passwdtocrack
```

You obviously need root privileges to be able to execute the above command. An attacker who has compromised a machine may well have that privilege. In this lab you are going to try and crack Linux passwords. You are going to use the following files(Download from assets tab or find it in /home/kali/files in the Kali VM):

- passwd
    
- shadow
    

Save the above files and unshadow the shadow file:  
  

```
root@kali:~ # unshadow passwd shadow > passwdtocrack
```

### Cracking Windows Passwords

Windows stores all its encrypted passwords in what's called the SAM (Security Application Manager) file, which is the equivalent of the Unix /etc/passwd file. In order to crack Windows passwords the first step is to obtain the Windows SAM file.

There are various ways of acquiring the file, including applications that take advantage of different Windows backup features or abuse windows services as well as by booting into a live system and copying the file.

Assume that we've acquired the following contents from a SAM file, copy the contents into a file in your system.

```
Administrator:500:B29DF722DCA82C00AAD3B435B51404EE:FEB47B07E4F0F0F3101C7F85D8CA4E68:Administrator::
Guest:501:AAD3B435B51404EEAAD3B435B51404EE:31D6CFE0D16AE931B73C59D7E0C089C0:Guest::
Alice:1010:E52CAC67419A9A224A3B108F3FA6CB6D:8846F7EAEE8FB117AD06BDD830B7586C:AliceB::
Bob:1011:DE2E5041A77AA6078D1DD5E7B0A360AA:CADC8509398D840E0715E030525F7F14:Bobs::
```

The first field is the username followed by the user id then the LM hash and the NTLM hash and finally a description of the user. Now that you have the hash file, you can apply what you have learned so far.

### Final Challenge

Try bruteforcing the rest of the services in the ethical ninja lab and see if you can recover some credentials. Good Luck! As well as answer questions provided.