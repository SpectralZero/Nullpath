## **INTRODUCTION**

In this scenario, we will go through how weak file permissions on the shadow and passwd file can lead to privilege escalation.

### **Quick Primer**

Before we dive into the privilege escalation techniques, let's revisit linux file permissions as well as the shadow and passwd files.

**Linux File Permissions**

We have 3 types of permissions on files in linux: **read**, **write**, **execute**. For each file, this permission types are assigned to permission groups: **user**, **group** and **other(all users)**.

On the linux command line the permissions are represented as below, and they are grouped in 3s for each of the permission groups. Where there is a dash it means the permission is denied.

```
-rw-r--r--
```

A file with the above permissions set allows the following:

- Read and Write permissions for the user who owns the file (**rw-**), the last dash (**-**) indicates execute permissions are denied.
    
- Read permissions on the group that owns the file, and write and execute permissions are denied for the group (**r--**).
    
- Read permissions for all other users on the file system and write and execute permissions are denied (**r--**)
    

**Shadow File**

The shadow file is a file that contains password information for all local accounts on the linux system. You can find it under the path /etc/shadow.

Among other password information found in this file, one of the most important, if not the most important, is the storage of the encrypted password of users.

**Passwd File**

The passwd file contains user information for all local accounts on the Linux system. The information includes login name, user id, group id etc.

## **LAB ACCESS GUIDELINES**

To support completion of this scenario, you are provided with an Ubuntu VM.

Browser based access is provided via the ssh service for webshell.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|UbuntuServer|192.168.125.10|kate|password|

For VPN access steps, see the Rules section.

## **PRIVILEGE ESCALATION**

To demonstrate privilege escalation, we'll look at several scenarios that if the permissions on the above files are tampered with and misconfigured, it could lead

to the privilege escalation to gaining root privileges.

### **1. World Readable Shadow File**

By default, the permissions on the shadow file are as follows:

```
-rw-r----- 1 root shadow 1055 Apr  5 12:24 /etc/shadow
```

- Read and Write permission to the root user
    
- Read permissions to the shadow group
    

As you can see, by default, only privileged users can access the shadow file. If the shadow file is configured to be world readable than any user

could gain access to the encrypted password of all users on the linux system.

By gaining access to the encrypted password, it would be possible to run this hash through a password cracking tool such as hashcat to try and recover

the plain text password.

Therefore, for this misconfiguration to successfully lead to privilege escalation a high privilege user would have to set a weak password that would be easily recovered which

is a likely occurrence as people set weak passwords all the time.

In our case, we log in to the provided VM as the user **kate**. By running ls -la on the shadow file, we notice it is world readable.

![](https://cdn.cyberranges.com/public/user/617aa86c8e0b2b0007fc123d/34d68a99_readable-shadow.png)

We can then read the contents.

![](https://cdn.cyberranges.com/public/user/617aa86c8e0b2b0007fc123d/c44cb721_shadow.png)

From this we see a user john and the corresponding hash. We can then take this and crack it using john the ripper.

Copy the full line of the john user and save it in a hash.txt file as we can see below.

![](https://cdn.cyberranges.com/public/user/617aa86c8e0b2b0007fc123d/7cf09ff5_hash.png)

We can then crack the hash and recover the password using the already provided wordlist as below.

```
john --wordlist=2020-200_most_used_passwords.txt hash.txt
```

![](https://cdn.cyberranges.com/public/user/617aa86c8e0b2b0007fc123d/334062e4_john.png)

With the recovered password, we can switch to the john user and escalate our privileges. The john user is actually part of the sudo group which gives us root access to this server.

```
id john
```

![](https://cdn.cyberranges.com/public/user/617aa86c8e0b2b0007fc123d/f8113abf_id.png)

```
su - john
sudo su
```

![](https://cdn.cyberranges.com/public/user/617aa86c8e0b2b0007fc123d/10f01a86_root-shadow.png)

### **2. World Writable Shadow File**

Another misconfiguration that would allow us to escalate our privileges is world writable shadow file.

![](https://cdn.cyberranges.com/public/user/617aa86c8e0b2b0007fc123d/f28ac0e2_write-shadow.png)

Now that we see the shadow file is writable by any user, we can modify it to change the root user's password or any other account we identified to have sudo privileges.

First we need to create a hashed version of a password of our choice, in this case I am using **hacked.**

```
openssl passwd -6 hacked
```

![](https://cdn.cyberranges.com/public/user/617aa86c8e0b2b0007fc123d/8fef8f7a_newpass.png)

On generating the hash we can then edit the shadow file with our editor of choice and replace the root user's hash with the one generated above. Once done we can switch user

to root and successfully escalate our privileges.

![](https://cdn.cyberranges.com/public/user/617aa86c8e0b2b0007fc123d/1b02d943_root-shell.png)

### **3. World Writeable Passwd File**

By default, the permissions on the passwd file are as follows:

```
-rw-r--r-- 1 root root 1838 Apr 12 15:18 /etc/passwd
```

- Read and Write permission to the root user
    
- Read permissions to the root group
    
- Read permissions to all other users on the system
    

In this final case, the passwd file is world writeable.

![](https://cdn.cyberranges.com/public/user/617aa86c8e0b2b0007fc123d/6e9501f4_passwd.png)

To abuse this, we can use the similar strategy as the previous section. We create a hash of a password of our choice, then use it. The only difference here is that with the passwd

file we can add a custom user and do not need to edit an existing account.

Let's do this escalation by adding a new account. Using the same hash as the previous shadow section, we can add the below line to the end of the passwd file.

```
hacked:$6$1BFl4GEWvzCDTQow$6AHjG4lb7yzceCTUuKs1Mcvz8uPgdOR2Zgs85py9EO0ivohx8l85BZLsvTf5/wvFHBYlzRFmdHYU3Vvgcq1xh1:0:0::/:/bin/bash
```

The above will add a new user by the name hacked and set the uid and guid to 0 which are similar to the root account uid and guid.

```
hacked:$6$1BFl4GEWvzCDTQow$6AHjG4lb7yzceCTUuKs1Mcvz8uPgdOR2Zgs85py9EO0ivohx8l85BZLsvTf5/wvFHBYlzRFmdHYU3Vvgcq1xh1:0:0::/:/bin/bash >> /etc/passwd
```

![](https://cdn.cyberranges.com/public/user/617aa86c8e0b2b0007fc123d/44c5ac2c_hacked-acc.png)

By supplying the password as **hacked,** we now get access root access.

Incase you're confused as to why this worked. From the man pages regarding the passwd file, the second field is for an optional password.

> **From man pages:**
> 
> If the password field is a lower-case “x”, then the encrypted password is actually stored in the shadow(5) file instead; there must be a corresponding line in the /etc/shadow file, or else the user account is invalid.

## **CONCLUSION**

Now that we have seen the different ways file permissions can be abused in the case modification is done to the shadow and passwd, we can be more careful when making permissions

modifications. Be weary of tutorials suggesting setting the permissions to 777.