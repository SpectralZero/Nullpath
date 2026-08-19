There are several authentication schemes that can be used on Linux systems.

The most commonly used and standard scheme is to perform authentication against the `/etc/passwd` and `/etc/shadow` files

## **UNDERSTANDING THE SHADOW FILE**

`/etc/shadow` is a text file that contains information about the system's users’ passwords. It is owned by user root and group shadow, and has 640 permissions.

### Shadow File Format

The `/etc/shadow` file contains one entry per line, each representing a user account. On the left panel, click on servers and open a web shell to the provided server.

You can view the contents of the shadow file on the machine, with a text editor or a command such as [`cat`] as shown below:

```

$ sudo cat /etc/shadow
```

Your output will look as follows:

```
root:*:17737:0:99999:7:::
daemon:*:17737:0:99999:7:::
bin:*:17737:0:99999:7:::
sys:*:17737:0:99999:7:::
sync:*:17737:0:99999:7:::
games:*:17737:0:99999:7:::
man:*:17737:0:99999:7:::
lp:*:17737:0:99999:7:::
mail:*:17737:0:99999:7:::
news:*:17737:0:99999:7:::
uucp:*:17737:0:99999:7:::
proxy:*:17737:0:99999:7:::
www-data:*:17737:0:99999:7:::
backup:*:17737:0:99999:7:::
list:*:17737:0:99999:7:::
irc:*:17737:0:99999:7:::
gnats:*:17737:0:99999:7:::
nobody:*:17737:0:99999:7:::
systemd-network:*:17737:0:99999:7:::
systemd-resolve:*:17737:0:99999:7:::
syslog:*:17737:0:99999:7:::
messagebus:*:17737:0:99999:7:::
_apt:*:17737:0:99999:7:::
lxd:*:17737:0:99999:7:::
uuidd:*:17737:0:99999:7:::
dnsmasq:*:17737:0:99999:7:::
landscape:*:17737:0:99999:7:::
pollinate:*:17737:0:99999:7:::
sshd:*:17737:0:99999:7:::
ubuntu:$6$bEvMQWgQbS53Isjn$3mkPfJBHU95Wy463342wPAp/HeICc3XXWgaw2j7S1jhTk1wx0e8vS.kk/udLTNw//HgisQ1Kav8rjiY95H2/A/:18134:0:99999:7:::
```

Typically, the first line describes the root user, followed by the system and normal user accounts. New entries are appended to the end of the file. The last line of the `/etc/shadow` file contains nine colon-separated fields:

```
ubuntu:$6$.n.:17736:0:99999:7:::
[--] [----] [---] - [---] ----
|      |      |   |   |   |||+-----------> 9. Unused
|      |      |   |   |   ||+------------> 8. Expiration date
|      |      |   |   |   |+-------------> 7. Inactivity period
|      |      |   |   |   +--------------> 6. Warning period
|      |      |   |   +------------------> 5. Maximum password age
|      |      |   +----------------------> 4. Minimum password age
|      |      +--------------------------> 3. Last password change
|      +---------------------------------> 2. Encrypted Password
+------------------ ----------------------> 1. Username
```

**1. Username:** The string you type when you log into the system. The user account that exist on the system. What is your username from the above?

**2. Encrypted Password:** The password is using the `$type$salt$hashed` format. `$type` is the method cryptographic hash algorithm and can have the following values: `$1$` – MD5 `$2a$` – Blowfish `$2y$` – Eksblowfish `$5$` – SHA-256 `$6$` – SHA-512 If the password field contains an asterisk (`*`) or exclamation point (`!`), the user will not be able to login to the system using password authentication. Other login methods like key-based authentication or switching to the user are still allowed. In older Linux systems, the user's encrypted password was stored in the `/etc/passwd` file. This is covered later in the tutorial.

**3. Last password change:** This is the date when the password was last changed. The number of days is counted since January 1, 1970 (epoch date).

**4. Minimum password age:** The number of days that must pass before the user password can be changed. Typically, it is set to zero, which means that there is no minimum password age.

**5. Maximum password age:** The number of days after the user password must be changed. By default, this number is set to `99999`.

**6. Warning period:** The number of days before the password expires, during which the user is warned that the password must be changed.

**7. Inactivity period:** The number of days after the user password expires before the user account is disabled. Typically, this field is empty.

**8. Expiration date:** The date when the account was disabled. It is represented as an epoch date.

**9. Unused:** This field is ignored. It is reserved for future use. The `/etc/shadow` file should not be edited by hand unless you know what you are doing. Always use a command that is designed for the purpose. For example, to change a user password, use the `passwd` command. You will be prompted to provide the current password as well as the new password you wish to set.

### Example Entry

Let's take a look at the following example that was generated when we checked the contents of the /etc/shadow file of our server earlier:

`ubuntu:$6$bEvMQWgQbS53Isjn$3mkPfJBHU95Wy463342wPAp/HeICc3XXWgaw2j7S1jhTk1wx0e8vS.kk/udLTNw//HgisQ1Kav8rjiY95H2/A/:18134:0:99999:7:::`

- The entry above contains information about the user "ubuntu" password:
    
- The password is encrypted with SHA-512 (the password is truncated for better readability).
    
- The password was last changed on Aug 26, 2019 - `18134`. You can also use the `chage` command as follows to view this information:
    

```

$ chage -l ubuntu 
Last password change : Aug 26, 2019 
Password expires : never 
Password inactive : never 
Account expires : never 
Minimum number of days between password change : 0 
Maximum number of days between password change : 99999 
Number of days of warning before password expires : 7
```

- There is no minimum password age.
    
- The password must be changed at least every 99999 days (this is the default).
    
- The user will receive a warning message seven days before the password expiration date.
    
- There is no account expiration date.
    

## **UNDERSTANDING THE PASSWD FILE**

`/etc/passwd` is a plain text-based database that contains information for all user accounts on the system. It is owned by root and has 644 permissions.

The file can only be modified by root or users with sudo privileges and readable by all system users. Modifying the `/etc/passwd` file by hand should be avoided unless you know what you are doing.

Always use a command that is designed for the purpose. For example, to modify a user account, use the `usermod` command, and to add a new user account, use the `useradd` command.

### Passwd File Format

The `/etc/passwd` file is a text file with one entry per line, representing a user account. On the left pane, click on servers and open a web shell to the provided server. You can view the contents of the passwd file by using the following command:

```

$ cat /etc/passwd
```

You should see output similar to the following:

```

root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
bin:x:2:2:bin:/bin:/usr/sbin/nologin
sys:x:3:3:sys:/dev:/usr/sbin/nologin
sync:x:4:65534:sync:/bin:/bin/sync
games:x:5:60:games:/usr/games:/usr/sbin/nologin
man:x:6:12:man:/var/cache/man:/usr/sbin/nologin
lp:x:7:7:lp:/var/spool/lpd:/usr/sbin/nologin
mail:x:8:8:mail:/var/mail:/usr/sbin/nologin
news:x:9:9:news:/var/spool/news:/usr/sbin/nologin
uucp:x:10:10:uucp:/var/spool/uucp:/usr/sbin/nologin
proxy:x:13:13:proxy:/bin:/usr/sbin/nologin
www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin
backup:x:34:34:backup:/var/backups:/usr/sbin/nologin
list:x:38:38:Mailing List Manager:/var/list:/usr/sbin/nologin
irc:x:39:39:ircd:/var/run/ircd:/usr/sbin/nologin
gnats:x:41:41:Gnats Bug-Reporting System (admin):/var/lib/gnats:/usr/sbin/nologin
nobody:x:65534:65534:nobody:/nonexistent:/usr/sbin/nologin
systemd-network:x:100:102:systemd Network Management,,,:/run/systemd/netif:/usr/sbin/nologin
systemd-resolve:x:101:103:systemd Resolver,,,:/run/systemd/resolve:/usr/sbin/nologin
syslog:x:102:106::/home/syslog:/usr/sbin/nologin
messagebus:x:103:107::/nonexistent:/usr/sbin/nologin
_apt:x:104:65534::/nonexistent:/usr/sbin/nologin
lxd:x:105:65534::/var/lib/lxd/:/bin/false
uuidd:x:106:110::/run/uuidd:/usr/sbin/nologin
dnsmasq:x:107:65534:dnsmasq,,,:/var/lib/misc:/usr/sbin/nologin
landscape:x:108:112::/var/lib/landscape:/usr/sbin/nologin
pollinate:x:109:1::/var/cache/pollinate:/bin/false
sshd:x:110:65534::/run/sshd:/usr/sbin/nologin
ubuntu:x:1000:1000:ubuntu:/home/ubuntu:/bin/bash
```

Each line of the `/etc/passwd` file contains seven comma-separated fields. We shall focus on the last line as it contains information for the currently logged on Ubuntu user.

**1. Username:** The string you type when you log into the system. Each username must be a unique string on the machine. The maximum length of the username is restricted to 32 characters.

**2. Password:** In older Linux systems, the user's encrypted password was stored in the `/etc/passwd` file. On most modern systems, this field is set to `x` as shown above, and the user password is stored in the `/etc/shadow` file.

**3. UID:** The user identifier is a number assigned to each user. It is used by the operating system to refer to a user.

**4. GID:** The user's group identifier number, referring to the user's primary group. When a user creates a file, the file's group is set to this group. Typically, the name of the group is the same as the name of the user. User's secondary groups are listed in the `/etc/groups` file.

**5. GECOS or the full name of the user:** This field contains a list of comma-separated values with the following information: - User's full name or the application name. - Room number. - Work phone number. - Home phone number. - Other contact information.

**6. Home directory:** The absolute path to the user's home directory. It contains the user's files and configurations. By default, the user home directories are named after the name of the user and created under the `/home` directory.

**7. Login shell:** The absolute path to the user's login shell. This is the shell that is started when the user logs into the system. On most Linux distributions, the default login shell is Bash.

## **CONCLUSION**

The `/etc/shadow` file keeps records about encrypted users’ passwords, as well as other passwords related information, while the `/etc/passwd` file keeps track of all users on the system.

This is the end of the scenario. Remember to share, rate and provide feedback to the author. See you soon.