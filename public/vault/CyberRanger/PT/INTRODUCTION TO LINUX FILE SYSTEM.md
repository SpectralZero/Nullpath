The arrangement of directories in Linux systems follows a generally standardized approach, which is defined by the File System Hierarchy Standard (FHS). This standard defines the names, locations and purposes of different files and directories, though, it leaves a number of things as customizable. For this reason, you will find some degree of variation in the file hierarchy between the distributions, but they will exhibit some general similarity.

In this tutorial, we shall cover some of the folders and locations whose purpose is usually standardized.

## **LAB SETUP**

For this tutorial, you are provided with two virtual machines. One is an Ubuntu server and the other is a CentOS server so as to show that the different distros have a very similar file structure.

Access to the machines will be via browser based shell access. Under the servers tab, you can see the ssh service for each provided VM.

Please note, you need to have popups enabled on your browser to load the browser based shell.

## **USEFUL COMMANDS**

- `ls` - lists the contents of the current directory, or the directory you specify. Has many other switches e.g. `ls -l` will give the long listing format, which shows more details
    
- `cd` - changes the directory to the one you specify, or to youy home folder if you do not specify any location. `cd ..` takes you up one level in the directory structure, i.e. to the parent directory
    
- `pwd` - (print current/present working directory) - shows the path to your current location
    

## **NOTABLE SYMBOLS**

It is important to point out some symbols that you may find useful as you navigate directories in Linux. They can be used in conjunction with different commands such as `cd`, `ls` among others:

- `/` means the root, i.e. the base level, of the directory structure. All other directories stem from it
    
- `~` takes you to your home folder
    
- `..` means "go back one level in the directory structure"
    
- `.` means "my current location"
    

## **TREE STRUCTURE**

To view the tree structure in which the folders are organised:

```

$ ls -l / 
total 20 
lrwxrwxrwx.  1 root root 7 Jul 31 21:07 bin -> usr/bin 
dr-xr-xr-x.  5 root root 4096 Jul 31 21:17 boot 
drwxr-xr-x  18 root root 3000 Sep 11 05:34 dev 
drwxr-xr-x. 75 root root 8192 Sep 11 05:34 etc 
drwxr-xr-x.  5 root root 48 Aug 1 02:05 home 
lrwxrwxrwx.  1 root root 7 Jul 31 21:07 lib -> usr/lib 
lrwxrwxrwx.  1 root root 9 Jul 31 21:07 lib64 -> usr/lib64 
drwxr-xr-x.  2 root root 6 Apr 11 2018 media 
drwxr-xr-x.  2 root root 6 Apr 11 2018 mnt 
drwxr-xr-x.  2 root root 6 Apr 11 2018 opt 
dr-xr-xr-x 103 root root 0 Sep 11 05:34 proc
dr-xr-x---.  4 root root 161 Aug 1 07:06 root 
drwxr-xr-x  24 root root 680 Sep 11 05:35 run 
lrwxrwxrwx.  1 root root 8 Jul 31 21:07 sbin -> usr/sbin 
drwxr-xr-x.  2 root root 6 Apr 11 2018 srv 
dr-xr-xr-x  13 root root 0 Sep 11 05:34 sys 
drwxrwxrwt. 24 root root 4096 Sep 11 05:35 tmp 
drwxr-xr-x. 13 root root 155 Jul 31 21:07 usr 
drwxr-xr-x. 19 root root 267 Jul 31 21:13 var
```

### /bin

This directory contains the binaries i.e. the applications you use on your system. Many of the commands you find on your system will have their binaries in this folder, or other folders which also contain binaries.

In the above example, we can see that `/bin` is a symbolic link that points to the `/usr/bin` folder.

**Hint:** you can use the `whereis [COMMAND]` command to view where the binaries of a command and its man page are located.

### /boot

This contains files that are required by the system when it is booting up. You clearly should not mess up with this directory.

### /dev

This directory contains the device files. If you plug in a device to your computer, you will most likely see it generating a file for itself in this folder.

### /etc

This folder contains configuration files. When an application is installed on the system, it will most often save its configuration files in this folder.

That said, messing up with the configuration files in this folder can cause the system to behave in an unintended way.

### /home

This contains the home folders for the users in the system, except the **_root_** user, whose home folder is `/root`. For example, the user `analyst` has their home folder as `/home/analyst`.

In Linux, the `~` means the user's home folder.

```

$ cd ~ 
$ pwd 
/home/analyst
$
```

### /lib

These folders contain the libraries that are needed to execute the binaries in the `/bin` and other binary locations. Libraries may also be stored in other locations.

### /media

Removable devices such as USB storage disks, CD-ROMs are mounted on subdirectories in the `/media/` directory when you attach them. These subdirectories are usually created automatically, but you may also mount the devices physically.

### /mnt

The `/mnt` directory is being abandoned, in favour of the `/media` directory. However, its intended purpose is to mount removable devices and temporary file systems.

### /opt

This directory is used to hold data about packages that you compile in your system. It will have a subdirectory that shows the name of the program, and may further have subdirectories, for example,

to hold libraries (`/opt/my-package/lib`) or binaries (`/opt/my-package/bin`) that are provided by your custom package. Additionally, applications do not have to be stored in this location, as there are other possible locations such as the `/usr/local` as we shall see.

### /proc

The `/proc` is a virtual directory, just like `/dev`. It contains a lot of information about the Linux system, such as the kernel, CPU, mounts and a host of a lot of information.

Below is some of the information that we can find from this directory:

- **/proc/cpuinfo** - Identifies type of processor used by the system
    
- **/proc/meminfo** - Shows the RAM-related information from the system
    
- **/proc/mounts** - Shows a list of all mounts in the system
    

You are encouraged to dig into the `/proc` folder to see what other information you can mine.

### /root

This is the home folder of the root user. Note that it is in its own separate location from the home holders of the other users (`/home/`).

### /run

Running applications may store data here for their own temporary use while they are running. It will be lost on reboot.

### /sbin

This contains the executables that are meant to be used by the root user, especially in the administration of system related tasks.

### /usr

In days long gone, this folder used to contain the home directories of users, a functionality which is has long-lost to `/home` as seen above.

Now, the folder is used for a number of things.

- **/usr/local** is used to store applications which have been installed locally.
    
- **/usr/bin** - in many distributions, which is where binaries are actually stored, and other binary-locations such as `/bin` only act as links to this directory.
    

### /var

This is used for storing variable data files. For example:

- **/var/log** is used to store logs by different applications.
    
- **/var/spool** - used by the printer for spooling
    

Below is an image from Linux which gives a pictorial breakdown of the directory structure.

![](https://cdn.cyberranges.com/public/user/5d7a2bf0960f032a8cfb371f/9b64bf65_standard-unix-filesystem-hierarchy.png)

Source: https://www.linux.com/tutorials/linux-filesystem-explained

## **CONCLUSION**

We believe that this tutorial has given you a basic understanding of the Linux File System, and that armed with this information, nor only shall you be able to learn more on your own, but you shall also know what you can modify and what you shouldn't touch in the system.