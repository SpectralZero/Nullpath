# **BASIC LINUX COMMANDS**

## **LINUX TEE COMMAND**

The tee command basically reads from the standard input and writes to standard output and files. Following is the syntax of the command:

`tee [OPTION]... [FILE]...`

And here's how the man page explains it:

`Copy standard input to each FILE, and also to standard output.`

Suppose you are using the ping command for some reason.

`ping google.com`

```
ubuntu@ubuntu:~$ ping google.com
PING google.com (172.217.18.174) 56(84) bytes of data.
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=1 ttl=54 time=6.82 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=2 ttl=54 time=7.23 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=3 ttl=54 time=6.85 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=4 ttl=54 time=6.86 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=5 ttl=54 time=6.16 ms
```

And what you want, is that the output should also get written to a file in parallel. Then here's where you can use the tee command.

```
ping -c 5 google.com | tee output.txt
```

The following screenshot shows the output was written to the 'output.txt' file along with being written on stdout.

```
ubuntu@ubuntu:~$ ping -c 5 google.com | tee output.txt
PING google.com (172.217.18.174) 56(84) bytes of data.
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=1 ttl=54 time=7.55 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=2 ttl=54 time=7.62 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=3 ttl=54 time=6.39 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=4 ttl=54 time=6.66 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=5 ttl=54 time=6.81 ms

--- google.com ping statistics ---
5 packets transmitted, 5 received, 0% packet loss, time 4007ms
rtt min/avg/max/mdev = 6.393/7.010/7.626/0.496 ms
ubuntu@ubuntu:~$ cat output.txt 
PING google.com (172.217.18.174) 56(84) bytes of data.
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=1 ttl=54 time=7.55 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=2 ttl=54 time=7.62 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=3 ttl=54 time=6.39 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=4 ttl=54 time=6.66 ms
64 bytes from fra15s29-in-f14.1e100.net (172.217.18.174): icmp_seq=5 ttl=54 time=6.81 ms

--- google.com ping statistics ---
5 packets transmitted, 5 received, 0% packet loss, time 4007ms
rtt min/avg/max/mdev = 6.393/7.010/7.626/0.496 ms
```

So that should clear the basic usage of tee.

### Making sure tee appends information and writes to the files

By default, the tee command overwrites information in a file when used again. However, if you want, you can change this behavior by using the -a command line option.

`[command] | tee -a [file]`

So basically, the -a option forces tee to append information to the file.

That's pretty easy. You just have to mention their names.

`[command] | tee [file1] [file2] [file3]`

For example:

`ping -c 5 google.com | tee output1.txt output2.txt output3.txt`

```
ubuntu@ubuntu:~$ ping -c 5 google.com | tee output1.txt output2.txt output3.txt
PING google.com (172.217.23.110) 56(84) bytes of data.
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=1 ttl=54 time=5.87 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=2 ttl=54 time=6.74 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=3 ttl=54 time=6.89 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=4 ttl=54 time=6.80 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=5 ttl=54 time=6.83 ms

--- google.com ping statistics ---
5 packets transmitted, 5 received, 0% packet loss, time 4005ms
rtt min/avg/max/mdev = 5.879/6.632/6.898/0.383 ms
ubuntu@ubuntu:~$ cat output1.txt 
PING google.com (172.217.23.110) 56(84) bytes of data.
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=1 ttl=54 time=5.87 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=2 ttl=54 time=6.74 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=3 ttl=54 time=6.89 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=4 ttl=54 time=6.80 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=5 ttl=54 time=6.83 ms

--- google.com ping statistics ---
5 packets transmitted, 5 received, 0% packet loss, time 4005ms
rtt min/avg/max/mdev = 5.879/6.632/6.898/0.383 ms
ubuntu@ubuntu:~$ cat output2.txt 
PING google.com (172.217.23.110) 56(84) bytes of data.
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=1 ttl=54 time=5.87 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=2 ttl=54 time=6.74 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=3 ttl=54 time=6.89 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=4 ttl=54 time=6.80 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=5 ttl=54 time=6.83 ms

--- google.com ping statistics ---
5 packets transmitted, 5 received, 0% packet loss, time 4005ms
rtt min/avg/max/mdev = 5.879/6.632/6.898/0.383 ms
ubuntu@ubuntu:~$ cat output3.txt 
PING google.com (172.217.23.110) 56(84) bytes of data.
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=1 ttl=54 time=5.87 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=2 ttl=54 time=6.74 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=3 ttl=54 time=6.89 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=4 ttl=54 time=6.80 ms
64 bytes from mil04s23-in-f14.1e100.net (172.217.23.110): icmp_seq=5 ttl=54 time=6.83 ms

--- google.com ping statistics ---
5 packets transmitted, 5 received, 0% packet loss, time 4005ms
rtt min/avg/max/mdev = 5.879/6.632/6.898/0.383 ms
```

### Making tee redirect output of one command to another

You can not only use tee to simultaneously write output to files, but also to pass on the output as input to other commands. For example, the following command will not only store the filenames in 'output.txt' but also let you know - through wc - the number of entries in the output.txt file.

`ls output* | tee output.txt | wc -l`

```
ubuntu@ubuntu:~$ ls output* | tee output.txt | wc -l
4
ubuntu@ubuntu:~$ cat output.txt 
output.txt
output1.txt
output2.txt
output3.txt
```

### How to write to a file with elevated privileges using tee

Suppose you opened a file in the Vim editor, made a lot of changes, and then when you tried saving those changes, you got an error that made you realize that it's a root-owned file, meaning you need to have sudo privileges to save these changes.

```
E45: 'readonly' option is set (add ! to override)
```

In scenarios like these, you can use tee to elevate privileges on the go.

```
:w !sudo tee %
```

The aforementioned command will ask you for root password, and then let you save the changes.

### Make tee ignore interrupt

The -i command line option enables tee to ignore the interrupt signal (`SIGINT`), which is usually issued when you press the crl+c key combination.

`[command] | tee -i [file]`

This is useful when you want to kill the command with ctrl+c but want tee to exit gracefully.

## **LOCATE COMMAND**

The **locate** command is a useful alternative, as it is faster than the **find** command when performing searches. That’s because the former only scans your Linux database instead of the whole system. Furthermore, the syntax is relatively easier to write.

### Installing locate package

> **NOTE:** All packages have been installed for you, but not configured. Any install commands shown are for reference purposes only and should not be run.

By default, Linux does not come with the **locate** command pre-installed. To get the package, run the following commands one after another: **Note: In this scenario, the installation has already been done for you as the VMs don’t have internet access, any install commands shown are for reference purposes only and should not be run.** The installation can be done by running `sudo apt-get install mlocate`

### The basic syntax

You can now use the command to search for files using this syntax:

```
sudo locate [my-file]
```

The vanilla **locate** command can sometimes return files that have been deleted, if the database wasn’t updated. On the other hand, it may not find recently added files in the system. Try the following:

Create a file using the following:

```
sudo touch file1
```

Then run the locate command. You will note that the file will not be found by locate.

To find it, manually update the database by running the following:

```
sudo updatedb
```

### Using Linux locate command

We’ll share the most common applications of Linux **locate** command.

Search Exact File Name

The basic syntax only allows you to search for files that contain the search term. If you want to get the file with the exact name, you can use the **-r** option and add a dollar symbol (**$**) at the end of your search term, for example:

```
locate -r my-file$
```

Count the Number of Files

In order to tell how many files appear on your search result, insert **-c** after the locate command.

```
locate -c my-file
```

Instead of listing all the files, it will give you the total number of them.

Ignore Case Sensitive

Use **-i** on your Linux **locate** command to ignore case-sensitive files. For instance:

```
locate -i my-file
```

All the files with this name will be shown, regardless of any uppercase or lowercase symbols found.

Show Existing Files

Just like we’ve mentioned, Linux **locate** command can even show you a deleted file if you haven’t updated the database. Thankfully, you can get around this problem by using **-e** option, like this:

```
locate -e my-file
```

By doing this, you will only get files that exist at the time you perform the **locate** command.

Disable Errors While Searching

**-q** option will prevent any errors from showing up when the search is being processed. To do this, simply enter:

```
locate -q my-file
```

Limit the Number of Search Results

If you want to limit the number of search results, **-n** will do the trick. However, remember that you need to put the option at the end of the command line. Take a look at this example:

```
locate my-file n 10
```

The script will only display the first 10 files it discovers even when there are more.

## **XARGS COMMAND IN UNIX**

The `xargs` command in UNIX is a command line utility for building an execution pipeline from standard input. Whilst tools like `grep` can accept standard input as a parameter, many other tools cannot. Using `xargs` allows tools like `echo` and `rm` and `mkdir` to accept standard input as arguments.

### Using XARGS

By default, `xargs` reads items from standard input as separated by blanks and executes a command once for each argument. In the following example, standard input is piped to xargs and the `mkdir` command is run for each argument, creating three folders.

```
echo 'one two three' | xargs mkdir $ ls one two three
```

### Using XARGS with find

The most common usage of `xargs` is to use it with the `find` command. This uses `find` to search for files or directories and then uses `xargs` to operate on the results. Typical examples of this are changing the ownership of files or moving files.

`find` and `xargs` can be used together to operate on files that match certain attributes. In the following example, files older than two weeks in the temp folder are found and then piped to the xargs command which runs the `rm` command on each file and removes them.

```
find /tmp -mtime +14 | xargs rm
```

### XARGS vs EXEC

The `find` command supports the `-exec` option that allows arbitrary commands to be performed on found files. The following are equivalent.

```
find ./foo -type f -name ".txt" -exec rm {} \; find ./foo -type f -name ".txt" | xargs rm
```

So which one is faster? Let’s compare a folder with 1000 files in it.

```
time find . -type f -name "*.txt" -exec rm {} \; 0.35s user 0.11s system 99% cpu 0.467 total
```

```
time find ./foo -type f -name "*.txt" | xargs rm 0.00s user 0.01s system 75% cpu 0.016 total
```

Clearly, using xargs is far more efficient. In fact, several benchmarks suggest using `xargs` over `exec {}` is six times more efficient.

### Print commands that are executed

The -t option prints each command that will be executed to the terminal. This can be helpful when debugging scripts.

```
echo 'one two three' | xargs -t rm $ rm one two three
```

### How to view the command and prompt for execution

The `-p` command will print the command to be executed and prompt the user to run it. This can be useful for destructive operations where you really want to be sure on the command to be run.

```
echo 'one two three' | xargs -p touch
```

### Running multiple commands with XARGS

It is possible to run multiple commands with `xargs` by using the `-I` flag. This replaces occurrences of the argument with the argument passed to xargs. The following echos a string and creates a folder.

```
cat foo.txt one two three
```

```
cat foo.txt | xargs -I % sh -c 'echo %; mkdir %' one two three
```

```
ls one two three
```

That's all for this scenario.