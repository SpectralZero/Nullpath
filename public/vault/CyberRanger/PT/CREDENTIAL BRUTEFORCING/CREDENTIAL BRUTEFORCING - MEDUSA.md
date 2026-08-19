## **INTRODUCTION**

**Medusa** is a fast credential bruteforcing tool. It supports more than 21 protocols. The home page of this tool is here: http://foofus.net/?page_id=51. Github Link: https://github.com/jmk-foofus/medusa

The tool itself has 3 important features that make it special.

- The first is **Thread-based parallel testing,** which means that can run against multiple hosts to bruteforce users and passwords.
    
- The second is **Flexible user input, which** means that the information that the user will input like host, password, and user can be specified in different ways.
    
- The third is **Modular design**, which means that each service module is special and independent.
    

Example: If we want to bruteforce an FTP service, Medusa has a module for this called ftp.mod and so on, with ssh it is ssh.mod.

### Features of Medusa

- Username/Password bruteforcing
    
- Ability to specify port
    
- Saves the logs
    
- Verbose Mode
    
- Stops on successful credential bruteforce
    
- Brute force multiple hosts at the same time
    
- Using Combo entries
    

## **OBJECTIVE**

Find all the flags for each of the services that we will bruteforce. In total**,** we have 4 flags.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with a Kali VM that can be used for receiving reverse connections.

Browser-based access is provided via the web service for GUI and ssh service for web shell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Kali|192.168.125.200|kali|password|
|Ubuntu|192.168.125.170|N/A|N/A|

For VPN access steps see the Rules section.

## **MEDUSA BASIC USAGE**

|Option|Description|Medusa Example|
|---|---|---|
|-help|shows help options|medusa -help|
|-V|shows the version of the tool|medusa -V|
|-d|dumps all the modules|medusa -d|
|-h|specifies target hostname|medusa -h targetIP|
|-H|specifies a file with multi hosts|medusa -H hosts.txt|
|-u|specifies the username that you want to test|medusa -h targetIP -u username|
|-U|specifies a file containing usernames|medusa -h targetIP -U usernames.txt|
|-p|specifies a single password to test|medusa -h targetIP -p password|
|-P|specifies a file containing passwords|medusa -h targetIP -P passwords.txt|
|-M|specifies the module|medusa -h targetIP -u username -P wordlist.txt -M ssh|
|-O|saves logs in a file|medusa -h targetIP -u username -P wordlist.txt -M ssh -O logs.txt|
|-T|total number of hosts to be tested concurrently|medusa -H hosts.txt -u username -P wordlist.txt -M ssh -T 1|
|-t|total number of logins to be tested concurrently|medusa -h targetIP -u username -P password.txt -M ssh -t 4|
|-n|specifies the port if you want to not use the default port of ssh (22)|medusa -h targetIP -u username -P wordlist.txt -M ssh -n 550|

Another useful option in some cases is **-e ns, which** means that it will check for null passwords **(n),** and **(s)** means checking if the password is the same as the username that you are using in attacking the service.

Option **-Z** [TEXT] resumes the attack from a previously stopped process.

## **BRUTEFORCING FTP**

We have FTP running on the target system whose IP is **192.168.125.170.** The module for attacking FTP is named ftp.mod. The user of this system that has FTP access is called **ubuntu** on the target IP.

We will use a wordlist file that contains passwords inside and the location is on the home directory.

Launch ssh web shell on kali and execute the below command.

```
medusa -h 192.168.125.170 -u ubuntu -P wordlist.txt -M ftp
```

After you start the attack, wait some seconds until it cracks successfully as in the image below.

![](https://cdn.cyberranges.com/public/user/62792568574e500007cc16ca/40e96b3a_ftpcracked.png)

Now that we have the FTP user's password, we can log in as this FTP user. The command for that is `ftp 192.168.125.170` . Enter the password you cracked to login with the user ubuntu

Change the directory to desktop `cd Desktop` and list the contents there with the `ls` command.

We see a flag file named ftp_flag.txt so use the get command to download it to your kali machine.

```
get ftp_flag.txt
```

Exit from the FTP terminal with the exit or bye command.

On your directory in kali, you should see a file named **ftp_flag.txt** so cat it with the cat command.

```
cat ftp_flag.txt
```

![](https://cdn.cyberranges.com/public/user/62792568574e500007cc16ca/74d73e21_getftpflag.png)

## **BRUTEFORCING SSH**

Similar to FTP we'll bruteforce the ssh service, the account here is **lorin** and the target IP is the same.

The command for bruteforcing ssh is as below:

```
medusa -h 192.168.125.170 -u lorin -P wordlist.txt -M ssh -O cracked.txt
```

So the option **-O** will save the cracked password in a file. After it's cracked, cat the file that has the information inside saved.

![](https://cdn.cyberranges.com/public/user/62792568574e500007cc16ca/793cfafa_sshcracked.png)

Good, now we have the password for ssh user lorin and now we can find the flag.

Follow the commands below:

```
ssh lorin@192.168.125.170
```

```
ls -la
```

```
cat ssh_flag.txt
```

Note: If the ssh session refuses to log, do the command : `ssh-keygen -f "/home/kali/.ssh/known_hosts" -R "192.168.125.170"`

and then try again login to user lorin.

![](https://cdn.cyberranges.com/public/user/62792568574e500007cc16ca/2be19154_sshflag.png)

## **BRUTEFORCING SAMBA**

Samba is a communication protocol that Microsoft created for providing shared access to files and printers across nodes on a network. It also provides authenticated process so the user can log in and access the shared files. The user that has access to the shared folder is named **aladin** and the shared folder is named **sambashare**.

We will bruteforce the password for the smb user and then log in to the shared folder to get the flag.

The command is a below:

```
medusa -h 192.168.125.170 -u aladin -P wordlist.txt -M smbnt -F
```

I have added option **-F** so it means whenever it will find the login password it will stop the brute force process immediately.

![](https://cdn.cyberranges.com/public/user/62792568574e500007cc16ca/36308f3f_smbcracked.png)

After it has been cracked, we will use a tool named **smbclient** to log in to this smb user.

The command to log in with smbclient :

```
smbclient //192.168.125.170/sambashare -U aladin
```

It will ask for the password, so just put the password you cracked. You are logged in now.

![](https://cdn.cyberranges.com/public/user/62792568574e500007cc16ca/9ae30687_smbflag.png)

Now list the contents with **the ls** command and you will see a flag file named **samba_flag.txt** as in the image above.

With get command download it to the kali machine.

```
get samba_flag.txt
```

Exit from the samba session with `exit` command and cat the flag that is now on your kali directory.

```
cat samba_flag.txt
```

This is the third flag that we found! We have one more to go.

## **POP3 CRACKING**

Let's bruteforce the pop3 service mail**. POP3** is a mail protocol used to retrieve mail from a remote server to a local email client. The target user is named **gold.** So after we get the password of the user, we will log in to the dovecot server as this user and read the email because there is a flag.

```
medusa -h 192.168.125.170 -u gold -P wordlist.txt -M pop3 -b -v 7
```

I have added option **-b** for removing the banner when the attack begins. The option **-v** stands for verbose and the argument after it means how high is the level of verbose which will output the attack process in the terminal.

![](https://cdn.cyberranges.com/public/user/62792568574e500007cc16ca/727d07f5_pop3cracked.png)

Now to login to the dovecot server with this user follow the below commands:

```
telnet 192.168.125.170 pop3 
```

We are using the telnet client utility to log in while specifying the pop3 protocol in the end.

Then just put this now : `USER gold`

Then : `PASS password you cracked`

It will display a message that you are logged in if you put the credentials correctly.

Then go with the command : `LIST`

It will list all the messages in the inbox of this user. To read a message we will use the command : `RETR 1`

This will specify the message number 1 that you saw when you listed all the messages.

![](https://cdn.cyberranges.com/public/user/62792568574e500007cc16ca/605ccf4a_pop3flag.png)

We can read the email message now and we have found the flag.

You can quit with command `QUIT`

## **IMAP CRACKING**

For this protocol we will bruteforce the account for the user **sims.**

```
medusa -h 192.168.125.170 -u sims -P wordlist.txt -M imap -w 01
```

I have added an option **w** which stands for debug error messages that can happen when doing the crack. The table below shows different error message numbers you can use. The default is 5.

|Error Level|Description|
|---|---|
|0|Fatal|
|01|Alert|
|02|Critical|
|03|Error|
|04|Warning|
|05|Notice|
|06|Info|
|07|Debug|
|08|Debug-Audit|
|09|Debug-Server|
|010|Debug-Module|

![](https://cdn.cyberranges.com/public/user/62792568574e500007cc16ca/6c675d35_imapcracked.png)

Good, we have recovered the password on IMAP.

You can also attack the protocol using combos entries.

The command to do that when adding the **-C** option :

```
medusa -M ssh -C combo.txt
```

The format of the combo file should be like this: **host:user:password.**

## **CONCLUSION**

We have looked at brute-forcing several services with medusa and successfully got access to accounts with weak credentials.