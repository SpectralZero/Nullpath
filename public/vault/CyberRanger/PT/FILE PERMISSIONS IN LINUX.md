## **INTRODUCTION**

Permissions are a major security component in a Linux system, defining who can access files and directories and what actions they can perform. In a multi-user system like Linux, well-defined permissions are crucial to prevent exposure and unauthorized modifications or attacks.

In such a scenario, ensuring authorized users can only view or change what's relevant to their tasks is crucial. In our scenario, we will delve into two ways Linux achieves this: ownership and permissions. Understanding both is crucial for mastering Linux security. Let's first explore ownership before we delve into permissions.

# **LAB ACCESS GUIDELINES**

You can access the servers via the webshell for SSH access.

|**VM**|**IP**|**Username**|**Password**|
|---|---|---|---|
|ubuntu_server|192.168.125.20|ubuntu|password|
|server001|192.168.125.161|admin|pas|

For VPN access steps see the Rules section.

### OWNERSHIP

Linux uses three types of owners, all of which will have permissions attached to them:

- **User** - this is usually the user who created the file or directory.
    
- **Group** - many users can be added to a group so that all users have the same set of permissions.
    
- **Others** - this refers to any other user not in the previous two categories, i.e. they neither created the file nor are they in the group the file belongs to.
    

### PERMISSIONS

As indicated above a set of permissions is attached to every owner. Linux uses three permissions:

1. **Read [r]** - When used on a file, it allows one to view the contents of the file. When used on a directory, it allows one to list the contents of that directory.

2. **Write [w]** - When used on a file, it allows one to modify the contents of a file. When used on a directory, it allows one to add, remove or rename files on that directory.

3. **Execute [x]** - When used on file, it allows one to run the file as if it were a program. When used on a directory, it allows you to cd into the directory.

The presence of the above permissions is indicated using their abbreviation indicated in square brackets. Where no permission has been granted, there will be a hyphen (-) instead. To view the permissions, run the `ls -l` command on a directory. This lists the contents of that directory, with the 3 groups of permissions respectively: the owner, the group, and then others.

```
student@cr:~ ls -l 
total 8 
drwxrwxr-x 2 student student 4096 Sep 4 12:51 continents 
-rw-rw-r-- 1 student student 39 Sep 4 12:50 states.txt 
-rw-rw-r-- 1 student student 0 Sep 4 12:52 users 
```

Let's study the anatomy of the output on the third line:

- `-` - shows it is a normal file. The other possible values are
    
    - `d` (a directory, like the output on the first line),
        
    - `l` (a symbolic link), or `p` (a pipe).
        

- `rw-` - shows that the owner/user has `read` and `write` but **no** `execute` permissions on the file.
    
- `rw-` - shows that the users (in the group called `user` ) have `read` and `write` but no `execute` permissions on the file.
    
- `r--` - shows that others can only `read` but not `write` or `execute` the file.
    
- `1` - shows the directory counter, which indicates the number of subdirectories the file has. It is always `1` for files, and a minimum of `2` for directories i.e. the `.` (current) and `..` (parent) directories.
    
- `student` - the file is owned by the user `student` (who has `rw-` permissions on it)
    
- `student` - the file belongs to the group `student` (with the `rw-` permissions on it)
    
- Others: size of the file, timestamp and name of the file.
    

In most distributions, when a user creates a file or directory, they become the owner, and it belongs to a group with the same name as theirs (as we have seen in user `student` and group `student` above). These, however, can be changed as we shall see later. Therefore, to see the permissions on a file or directory, use the long listing command `ls -l`.

### CHANGING FILE AND DIRECTORY OWNERSHIP

To change the ownership of a file or directory, use the `chown` command. With the `chown` command, you indicate the new user and group (separated using `:`) and the path to the file or directory you are changing. To change file ownership, you need to run the command as `sudo`.

In the example below, we retain `student` as the owner of _states.txt_ and change the group to `www-data`

> The www-data group is used by the Apache web server process on Debian systems.

```
student@cr:~/labs$ ls -l 
total 4 
-rw-rw-r-- 1 student student 39 Sep 4 13:13 states.txt 
student@cr:~/labs$ sudo chown student:www-data states.txt 
student@cr:~/labs$ ls -l 
total 4 -rw-rw-r-- 1 
student www-data 39 Sep 4 13:13 states.txt 
```

Sometimes you want to change ownership recursively, e.g. in a directory and all its subdirectories. You use the `-R` switch:

```
student@cr:~/test$ ls -l 
drwxrwxr-x 2 student student 4096 Sep 4 12:51 continents 
student@cr:~/test$ ls -l continents 
-rw-rw-r-- 1 student student 0 Sep 4 12:51 Africa 
-rw-rw-r-- 1 student student 0 Sep 4 12:51 America 
-rw-rw-r-- 1 student student 0 Sep 4 12:51 Europe 
student@cr:~/test$ sudo chown -R student:www-data continents 
student@cr:~/test$ ls -l 
drwxrwxr-x 2 student www-data 4096 Sep 4 12:51 continents 
student@cr:~/test$ ls -l continents 
-rw-rw-r-- 1 student www-data 0 Sep 4 12:51 Africa 
-rw-rw-r-- 1 student www-data 0 Sep 4 12:51 America 
-rw-rw-r-- 1 student www-data 0 Sep 4 12:51 Europe 
```

As you can see above, both the continents' directory and all the files in it now belong to the `www-data` group. If we did not use the `-R` option, ownership would have only changed in the continents' directory, but not its files or subdirectories. You can use the `chown user-name file` command if you want to change the user only or the `chgrp group-name file` command if you want to change the group.

### CHANGING FILE AND DIRECTORY PERMISSIONS

We use the `chmod` command to change permissions to a file or directory in Linux. Similar to the `chown` command, we can use the `-R` switch to make the changes recursively. With this command, we can set the permissions for the owner, group, or the world (others) on a file or directory, in whichever combination we would want.

To change permissions, we can use the **Absolute mode** or the **symbolic mode_._**

**Absolute Mode**

All the 3 permissions have a numerical value attached to them:

- read (4)
    
- write (2)
    
- execute (1)
    

The sum of this gives us a total of 7. If we consider the example below:

```
-rw-rw-r-- 1 student www-data 39 Sep 4 13:13 myfile 
```

We can compute the numerical value for the permissions as shown below:

- Owner - `rw-` (4+2) = 6
    
- Group - `rw-` (4+2) = 6
    

- Others - `r--` (4) = 4
    

Therefore, the permissions for that file can be represented in a 3-digit octal number _664_. To set permissions, you compute the 3-digit octal representation, then use it with `chmod`.

For example, let's say in the above example, you want to grant the owner all permissions, read and write permissions to the group, and only read permissions to others.

Compute the octal as below:

- Owner: `rwx` (4+2+1) = 7
    
- Group: `rw-` (4+2) = 6
    
- Owner: `r--` (4) = 4
    

So, the octal number is _764_.

To set the permission:

```
student@cr:/labs$ ls -l 
-rw-rw-r-- 1 student www-data 39 Sep 4 13:13 my-file 
student@cr:/labs$ sudo chmod 764 states.txt 
student@cr:~/labs$ ls -l 
-rwxrw-r-- 1 student www-data 39 Sep 4 13:13 my-file
```

**Symbolic Mode**

The symbolic mode allows you to specify the owner you are setting the permissions for, as opposed to the absolute mode, where you change permissions for the three owners at the same time. In the symbolic mode, you specify :

- **The owner:** `u`[user],`g`[group],`o`[others],`a`[all the three]
    
- **The operation on the permission:** `+`[add permission], `-`[remove permission] or `=`[overwrite permissions with the ones you specify]
    
- **The permission:** `r`[read], `w` [write], or `x`[execute]
    

For example, consider the file permissions below:

```
 -rw-rw-r-- 1 student www-data 39 Sep 4 13:13 my-file 
```

We shall use symbolic mode to add execute to the owner, set the group to read permission alone, and remove the read permission from others.

```
student@cr:~/labs$ ls -l 
-rw-rw-r-- 1 student www-data 39 Sep 4 13:13 my-file 
student@cr:~/labs$ sudo chmod u+x,g=r,o-r my-file 
student@cr:~/labs$ ls -l 
-rwxr----- 1 student www-data 39 Sep 4 13:13 my-file 
```

As demonstrated above, symbolic mode helps one to see exactly what they are doing on the permissions, and it is easier to use for users who are still mastering Linux.

## **CONCLUSION**

This scenario was a basic introduction to file permissions in Linux. It does not cover everything on this topic but it serves as a good introduction. With more practice, you will be able to proceed to more advanced tutorials such as umask, SUID, GUID, and Sticky Bit among others.