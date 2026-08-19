## **INTRODUCTION**

In most Linux-based operating systems for doing some simple privilege escalation, you can just harvest for credentials that you may find in the system. There might be clear text passwords, hashed or encoded ones that you can find and use for escalating privileges. I will list 4 methods where we can find stored passwords and use that to our advantage.

## **LAB ACCESS GUIDELINES**

To support the completion of this scenario, you are provided with an Ubuntu VM.

Browser-based access is provided via the ssh service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|Ubuntu_Server_01|192.168.125.50|user01|password|

For VPN access steps see the Rules section.

## **BASH HISTORY**

The first thing to do after you are inside a system is getting to know what is inside the bash_history file which is saved mostly in the user home directory. We can find different things in the bash history file of every user in the system. Sometimes users log in to a service with a cleartext password in the terminal and the password may be the same as the root user password. After you have logged in to the **Ubuntu_Server_01** machine with ssh service, try to find the bash history file with the command below :

```
find / -name *_history -xdev 2> /dev/null
```

or you can list the content of the user01 directory with `ls -la` command to list more information on hidden files. You now see the **.bash_history** file there so let's cat it with the command below :

```
cat .bash_history
```

![](https://cdn.cyberranges.com/public/user/6229cc437733a30007036eec/5a9703bf_bashhistory.png)

What you see in the output is that user01 has done login to MySQL service using the password on the terminal. We see that the password for user root is **password777**. Now we just try to log into the root user. Type command below:

```
su root
```

![](https://cdn.cyberranges.com/public/user/6229cc437733a30007036eec/ba280f76_getroot1.png)

It will prompt you to input a password, so just put the password we found in the history file. Good, now we are root. This is the first method where stored passwords can be found and is the easiest one to check.

### **CONFIG FILES**

Let's go and check for the next method which is mostly focused on config files that can be found in the directory to which the user has access. Many times users let their config file readable of web applications that are installed on the system. Searching with the find command for config files is the first step. So just type the command below :

```
find / -name wp-config.php -xdev 2> /dev/null
```

Ok we see /public_html/blog/ directory found with a PHP config file inside.The next step is looking at the permissions of that file.

Type command :

```
ls -la /public_html/blog/ | grep -i wp-config.php
```

Now we can confirm that the file is readable to us so just cat it with the cat command ad below :

```
cat /public_html/blog/wp-config.php
```

![](https://cdn.cyberranges.com/public/user/6229cc437733a30007036eec/92102cb0_wpconfig.png)

On the **/** Database password */** comment field you will see the password of the database. In the image above it starts with the database name and database username so after this line you will find the database password of the web application which we can use for going into the root.

Try to use that password to log in as root. Since we know it because we found it on bash history you can just test it again to go root.

```
su root
```

![](https://cdn.cyberranges.com/public/user/6229cc437733a30007036eec/ba280f76_getroot1.png)

Ok, we got root! Type whoami and see the output to be sure. In most cases, config files can handle credentials left by the admin or user there with permission to read it.

### **BACKUP FILE**

Another place where we can find credentials or hashed passwords is backup folders/files. Look for .bak files in all the directories. Find it with the find command also as below:

```
find / -name *.bak -xdev 2> /dev/null
```

As we see a file name shadow.bak is shown and after we check the permissions with the command **ls -la /backup/shadow.bak** , we see we have the right to read it. Now cat the file shadow.bak with the cat command.

```
cat /backup/shadow.bak
```

![](https://cdn.cyberranges.com/public/user/6229cc437733a30007036eec/48513223_backupfile.png)

Ok, we see every user that has or not active shell on the system. What we want is the root encrypted password. Copy it and saved it in a txt file. Create it with nano editor using the following command :

```
nano hash.txt
```

Paste the encrypted password of the root that you got from the .bak file.

Let's be ready for a password cracking attack and try to log in with the password after has been cracked. You should crack it with John the Ripper tool. It's already installed.

The root hash is : **$6$xGajbWjm$TSkZkbah402yfk9vd0L1btFKQfgEhhh0HH.17Sbylwu8mrRVN4R9W76N82HH62bDDSTmOMFaJrZ2gFmeeqazX.**

I have put a wordlist for cracking it, called wordlist.txt and it's saved on the home directory. Use this if you want the attack to be successful. Command:

```
john hash.txt --wordlist=wordlist.txt
```

The output should be as in the image below.

![](https://cdn.cyberranges.com/public/user/6229cc437733a30007036eec/50485cdf_crackedhash.png)

After you cracked the password try logging in with the restored password.

Again command is **su root.**

We are root now again. Always remember to see the backup folder or files .bak extension. You can find very useful things there like password hashes.

### **SSH SERVICE**

The last method for stored password scenario will be searching for any ssh file that contains keys. Try to see if there is any .ssh hidden folder and if yes cd to it and see what are the contents inside. List it with **ls -la** to see permissions and now you will see that a file id_rsa is right there. Cat it to see if it is a private key or just some credentials for login to root with a password.

```
ls -la
cd .ssh
cat id_rsa
```

![](https://cdn.cyberranges.com/public/user/6229cc437733a30007036eec/99811878_sshkey.png)

Let s try to make an ssh login using the private key we found. For this use the command below :

```
ssh -i id_rsa root@localhost
```

Type yes if it asks for yes/no. Note: If it fails to log in with ssh, remove the old host known with the command below as in the image and then do the previous command again to go root.

```
ssh-keygen -f "/home/user01/.ssh/known_hosts" -R "localhost"
```

![](https://cdn.cyberranges.com/public/user/6229cc437733a30007036eec/b5ae7de1_getrootwithssh.png)

We are root now. Type **whoami** command and we confirm this. Configuring ssh service is very critical today cause a misconfig permission like this can expose your server very bad to an unknown user that has been compromised.

**The conclusion is that you can escalate privileges using this method which is simple and can give you help to get root without any big deal.**