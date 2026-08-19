**Archiving** refers to the process of converting more than one file and/or directories into one single file. It is mostly used when performing backups, or when doing a file transfer.

**Compression** is a term that is often used in conjunction with archiving. It means attempting to reduce the size of a file. It can be done when doing archiving, or separately.

Linux has different commands that helps to perform archiving and compression. This tutorial shall focus on `tar`, `zip`, `gzip`, `bzip2` and `cpio`.

## **TAR COMMAND**

`tar` stands for TApe aRchive, and it is used to convert multiple files into one.

It can be used in any of these four modes:

- `c` - creates an archive from a file or directory
    
- `x` - extracts an archive
    
- `r` - appends files to an existing archive
    
- `t` - lists the contents of an existing archive
    

Other important switches to use are:

- `f` - indicates the name of the archive. Usually used as the last switch
    
- `v` - shows verbose output regarding the progress of the archiving process
    
- `z` - compresses the resultant file using `gzip`
    
- `j` - compresses the resultant file using `bzip2`
    

Assume you have a directory `files` which has the files below:

```
ubuntu@ubuntu:~/labs$ ls files/ custom.conf profile.doc report.pdf
```

### Creating an Archive

To create an archive with the three files, use the command below:

```
ubuntu@ubuntu:~/labs$ tar -cvf files.tar files/ files/ files/custom.conf files/profile.doc files/report.pdf
```

You can also specify the names of the individual files:

```
ubuntu@ubuntu:~/labs$ cd files
```

```
ubuntu@ubuntu:~/labs/files$ tar -cvf files.tar custom.conf profile.doc report.pdf
```

You can use the `-z` switch to use `gzip` compression on the archive (`*.tar.gz` filename), or the `-j` switch to use `bzip2` compression(`*.tar.bz2` filename) as shown below: `ubuntu@ubuntu:~/labs$ tar -czvf files.tar.gz files/*`

```
ubuntu@ubuntu:~/labs$ tar -czvf files.tar.bz2 files/*
```

### Extracting an Archive

To extract the archive, you use the `-x` switch. If it had been compressed with `gzip`, you add the `-z` switch. It extracts to the current location by default.

```
ubuntu@ubuntu:~/labs$ tar -xvf files.tar
```

```
ubuntu@ubuntu:~/labs$ tar -xzvf files.tar.gz
```

```
ubuntu@ubuntu:~/labs$ tar -xjvf files.tar.bz2
```

You can use the `-C` switch to indicate the destination of the extracted files.

```
ubuntu@ubuntu:~/labs$ tar -xzvf files.tar.gz -C ../another/location/
```

### Skipping Directories/Files when creating Archive

If you want to skip some files or directories, you can use the `--exclude` option.

In the example below, we will exclude the _profile.doc_ file:

```
student@cr:~/labs$ tar -cvf files.tar files/ --exclude=files/profile.doc files/ files/custom.conf files/report.pdf
```

### Listing files in an Archive without extracting

You can use the `-t` switch (Hint: t as in lis**t**) to list the contents of an archive without having to extract it.

The `-v` switch will give you more output:

```
student@cr:~/labs$ tar -tf files.tar files/ files/custom.conf files/report.pdf
```

## **ZIP COMMAND**

`zip` is used to compressed files and directories into one compressed file, usually with the `.zip` extension.

Zip files can be used easily across different operating systems. In most Linux systems, `zip` is not installed by default, and you need to install it using the installation procedure for your distribution.

### For Debian/Ubuntu

sudo apt install zip

### For Centos/Redhat

sudo yum install zip

### Create Zip Files

Use the command structure shown below to create a zip file :

```
ubuntu@ubuntu:~/labs/files$ zip archive.zip custom.conf profile.doc report.pdf adding: custom.conf (stored 0%) adding: profile.doc (stored 0%) adding: report.pdf (stored 0%)
```

By default, **zip** shows the output of the files as they are being added to the archive.

Use `-q` switch (Hint: q as in **q**uiet) to suppress the output.

### Recursively zipping folders

You can use the `-r` switch to recursively traverse through the directory and add the contents to the archive as shown below:

```
zip -r archive.zip directoryA directoryB fileC
```

### Compression of zip files

By default, zip uses the **deflate** method to compress files as it adds them to the archive.

You can specify an alternative compression method using the `-Z` switch, e.g. to use the `bzip2` method:

```
zip -r -Z bzip2 archive.zip directoryA directoryB fileC
```

With zip, you can define a compression level, from **-0** (no compression), to **-9** (maximum compression).

```
zip -7 -r archive.zip directoryA directoryB fileC
```

## **GZIP COMMAND**

`gzip` allows you to directly compress files. The command structure is:

`gzip file`

### Compressing a file

By default, the compressed file has the format of **uncompressed-file-name.gz**, and it replaces the original file.

```
ubuntu@ubuntu:~/labs/files$ ls custom.conf profile.doc report.pdf
```

```
ubuntu@ubuntu:~/labs/files$ gzip custom.conf
```

```
ubuntu@ubuntu:~/labs/files$ ls custom.conf.gz profile.doc report.pdf
```

### Decompressing a file

Use the `-d` switch (Hint: d as in **d**ecompress) command to decompress a file:

```
ubuntu@ubuntu:~/labs/files$ ls custom.conf.gz profile.doc report.pdf
```

```
ubuntu@ubuntu:~/labs/files$ gzip -d custom.conf.gz
```

```
ubuntu@ubuntu:~/labs/files$ ls custom.conf profile.doc report.pdf
```

### Keeping the original file

By default, **gzip** replaces the original file with the compressed file.

If you want to retain the original file, use the `-k` switch (Hint: k as in **k**eep):

```
ubuntu@ubuntu:~/labs/files$ ls custom.conf profile.doc report.pdf
```

```
ubuntu@ubuntu:~/labs/files$ gzip -k custom.conf
```

```
ubuntu@ubuntu:~/labs/files$ ls custom.conf custom.conf.gz profile.doc report.pdf
```

## **CPIO COMMAND**

`cpio` is a command line utility that is used for file archiving. It loosely translates to _copy in and out_, which reflects how it reads from standard input and uses standard output.

To create an archive, it takes a list of files from standard input (usually from `ls` or `find` commands) and then sends the archive to standard output.

### Creating an Archive

The `-o` switch is used to create an archive. `cpio` reads the list of files and directory paths from standard input (e.g. `ls` or `find`) and writes these to an archive on standard output.

```
ubuntu@ubuntu:~/labs/files$ ls custom.conf custom.conf.gz profile.doc report.pdf
```

```
ubuntu@ubuntu:~/labs/files$ ls | cpio -ov > files.cpio custom.conf custom.conf.gz files.cpio profile.doc report.pdf 1 block
```

```
ubuntu@ubuntu:~/labs/files$ ls custom.conf custom.conf.gz files.cpio profile.doc report.pdf
```

You can use the `-H` switch to specify the archiving format, e.g. tar, and the `-F` switch can be used to specify the name of the file.

### Extracting an Archive

You use the `-i` switch to extract files and directories from an archive to the current location.

If the archive contains directories, you need to add the `-d` switch to tell `cpio` to create directories as needed.

```
ubuntu@ubuntu:~/labs$ ls files files.tar.gz
```

```
ubuntu@ubuntu:~/labs$ cpio -iv < files/files.cpio custom.conf custom.conf.gz files.cpio profile.doc report.pdf 1 block
```

```
ubuntu@ubuntu:~/labs$ ls custom.conf custom.conf.gz files files.cpio files.tar.gz profile.doc report.pdf
```

### Listing contents of an Archive

You use the `-t` switch to display the contents of an archive without extracting it.

```
ubuntu@ubuntu:~/labs$ cpio -t < files/files.cpio custom.conf custom.conf.gz files.cpio profile.doc report.pdf 1 block
```

## **CONCLUSION**

In conclusion, we hope that this tutorial has given you a good introduction to how to create and manage archives and compression of files using Linux. Use the VM that is attached to this tutorial to practice more, and by so doing, gain an even better understanding of archives, and more advances uses of these.